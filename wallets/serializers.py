from rest_framework import serializers
from .models import Wallet, SubAccount


class SubAccountSerializer(serializers.ModelSerializer):
    class Meta:
        model = SubAccount
        fields = ('id', 'name', 'balance', 'created_at')


class WalletSerializer(serializers.ModelSerializer):
    subaccounts = SubAccountSerializer(many=True, read_only=True)

    class Meta:
        model = Wallet
        fields = ('id', 'name', 'currency', 'balance', 'is_frozen', 'daily_limit', 'subaccounts', 'created_at')