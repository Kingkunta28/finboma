"""Run this script to create demo users and sample data.

Usage: python scripts/seed_demo.py
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'finboma.settings')
django.setup()

from accounts.models import User
from wallets.models import Wallet, SubAccount
from savings.models import SavingsAccount
from transactions.models import Transaction
import uuid


def run():
    if User.objects.filter(username='demo').exists():
        print('Demo data already exists')
        return

    demo = User.objects.create_user('demo', email='demo@example.com', password='demopass')
    admin = User.objects.create_superuser('admin', email='admin@example.com', password='adminpass')

    w = Wallet.objects.create(owner=demo, name='Primary', balance=1000)
    SubAccount.objects.create(wallet=w, name='Savings', balance=200)

    s = SavingsAccount.objects.create(owner=demo, name='Vacation', target_amount=2000, current_amount=200)

    Transaction.objects.create(uuid=str(uuid.uuid4()), sender=demo, receiver=admin, amount=50, type='transfer', status='completed')

    print('Seed complete')


if __name__ == '__main__':
    run()
