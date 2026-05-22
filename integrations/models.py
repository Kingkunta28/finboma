from django.db import models
from django.conf import settings


class BankIntegration(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='bank_integrations')
    provider = models.CharField(max_length=150)
    account_number = models.CharField(max_length=64)
    iban = models.CharField(max_length=34, blank=True)
    connected_at = models.DateTimeField(auto_now_add=True)
    last_sync = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ['-connected_at']


class MobileMoneyIntegration(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='mobile_money_integrations')
    carrier = models.CharField(max_length=100)
    phone_number = models.CharField(max_length=20)
    last_status = models.CharField(max_length=80, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
