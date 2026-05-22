from django.db import models
from django.conf import settings


class Wallet(models.Model):
    CURRENCY_CHOICES = (
        ('USD', 'US Dollar (USD)'),
        ('EUR', 'Euro (EUR)'),
        ('GBP', 'British Pound (GBP)'),
        ('KES', 'Kenyan Shilling (KES)'),
        ('NGN', 'Nigerian Naira (NGN)'),
        ('TZS', 'Tanzanian Shilling (TZS)'),
    )

    owner = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='wallets')
    name = models.CharField(max_length=120)
    currency = models.CharField(max_length=3, choices=CURRENCY_CHOICES, default='USD')
    balance = models.DecimalField(max_digits=18, decimal_places=2, default=0)
    is_frozen = models.BooleanField(default=False)
    daily_limit = models.DecimalField(max_digits=18, decimal_places=2, default=1000)
    created_at = models.DateTimeField(auto_now_add=True)

    def deposit(self, amount):
        self.balance = self.balance + amount
        self.save(update_fields=['balance'])

    def withdraw(self, amount):
        if self.is_frozen:
            raise ValueError('Wallet is frozen')
        if amount > self.daily_limit:
            raise ValueError('Amount exceeds daily spending limit')
        if amount > self.balance:
            raise ValueError('Insufficient balance')
        self.balance = self.balance - amount
        self.save(update_fields=['balance'])

    def __str__(self):
        return f"{self.owner.username} - {self.name}"

    class Meta:
        indexes = [
            models.Index(fields=['owner', 'created_at']),
            models.Index(fields=['owner', 'currency']),
        ]


class SubAccount(models.Model):
    wallet = models.ForeignKey(Wallet, on_delete=models.CASCADE, related_name='subaccounts')
    name = models.CharField(max_length=120)
    balance = models.DecimalField(max_digits=18, decimal_places=2, default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.wallet} / {self.name}"

    class Meta:
        indexes = [
            models.Index(fields=['wallet', 'created_at']),
        ]
