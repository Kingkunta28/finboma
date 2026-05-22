from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Transaction
from .services import create_transaction


User = get_user_model()


class TransactionSerializer(serializers.ModelSerializer):
    sender_email = serializers.EmailField(source='sender.email', read_only=True)
    receiver_email = serializers.EmailField(source='receiver.email', read_only=True)

    class Meta:
        model = Transaction
        fields = ('id', 'uuid', 'sender', 'sender_email', 'receiver', 'receiver_email', 'amount', 'type', 'status', 'metadata', 'created_at')
        read_only_fields = ('status', 'uuid', 'created_at', 'sender_email', 'receiver_email')


class TransactionCreateSerializer(serializers.Serializer):
    receiver = serializers.PrimaryKeyRelatedField(queryset=User.objects.all())
    amount = serializers.DecimalField(max_digits=18, decimal_places=2)
    type = serializers.ChoiceField(choices=Transaction.TYPE_CHOICES)
    metadata = serializers.JSONField(required=False)

    def create(self, validated_data):
        sender = self.context['request'].user
        receiver = validated_data['receiver']
        amount = validated_data['amount']
        tx_type = validated_data['type']
        metadata = validated_data.get('metadata', {})
        return create_transaction(sender, receiver, amount, tx_type, metadata)

    def validate(self, attrs):
        if attrs['receiver'] == self.context['request'].user and attrs['type'] == 'transfer':
            raise serializers.ValidationError('Cannot transfer to yourself.')
        return attrs
