from rest_framework import serializers
from .models import BankIntegration, MobileMoneyIntegration


class BankIntegrationSerializer(serializers.ModelSerializer):
    class Meta:
        model = BankIntegration
        fields = ('id', 'provider', 'account_number', 'iban', 'connected_at', 'last_sync')


class MobileMoneyIntegrationSerializer(serializers.ModelSerializer):
    class Meta:
        model = MobileMoneyIntegration
        fields = ('id', 'carrier', 'phone_number', 'last_status', 'created_at')
