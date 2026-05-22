import uuid
from decimal import Decimal
from django.db import transaction as db_transaction
from django.contrib.auth import get_user_model
from django.utils import timezone
from wallets.models import Wallet
from .models import Transaction
from notifications.models import Notification
from analytics.models import ActivityLog


User = get_user_model()


def generate_transaction_uuid():
    return uuid.uuid4().hex


def is_fraudulent(amount, sender, receiver):
    if amount > Decimal('5000'):
        return True
    if sender == receiver:
        return False
    if sender.role != 'admin' and receiver.role == 'admin' and amount > Decimal('10000'):
        return True
    return False


def create_transaction(sender, receiver, amount, tx_type, metadata=None):
    metadata = metadata or {}
    if amount <= 0:
        raise ValueError('Amount must be positive')

    with db_transaction.atomic():
        sender_wallet = Wallet.objects.filter(owner=sender).order_by('created_at').first()
        receiver_wallet = Wallet.objects.filter(owner=receiver).order_by('created_at').first()

        if tx_type == 'transfer':
            if sender_wallet is None or receiver_wallet is None:
                raise ValueError('Sender or receiver wallet not found')
            sender_wallet.withdraw(amount)
            receiver_wallet.deposit(amount)
        elif tx_type == 'deposit':
            if receiver_wallet is None:
                raise ValueError('Receiver wallet not found')
            receiver_wallet.deposit(amount)
        elif tx_type == 'withdraw':
            if sender_wallet is None:
                raise ValueError('Sender wallet not found')
            sender_wallet.withdraw(amount)
        else:
            raise ValueError('Unsupported transaction type')

        flagged = is_fraudulent(amount, sender, receiver)
        status = 'flagged' if flagged else 'completed'
        transaction = Transaction.objects.create(
            uuid=generate_transaction_uuid(),
            sender=sender,
            receiver=receiver,
            amount=amount,
            type=tx_type,
            status=status,
            metadata=metadata,
        )

        Notification.objects.create(
            user=receiver,
            title='Transaction received',
            body=f'{sender.username} sent {amount} to your account.',
        )
        if sender != receiver:
            Notification.objects.create(
                user=sender,
                title='Transaction processed',
                body=f'Your transaction of {amount} to {receiver.username} was processed.',
            )

        ActivityLog.objects.create(
            actor=sender.username,
            action=f'{tx_type} {amount} from {sender.username} to {receiver.username} at {timezone.now()}',
        )

        return transaction
