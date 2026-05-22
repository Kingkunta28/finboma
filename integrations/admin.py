from django.contrib import admin
from .models import BankIntegration, MobileMoneyIntegration


@admin.register(BankIntegration)
class BankIntegrationAdmin(admin.ModelAdmin):
    list_display = ('user', 'provider', 'account_number', 'connected_at', 'last_sync')
    search_fields = ('user__username', 'provider', 'account_number')


@admin.register(MobileMoneyIntegration)
class MobileMoneyIntegrationAdmin(admin.ModelAdmin):
    list_display = ('user', 'carrier', 'phone_number', 'last_status', 'created_at')
    search_fields = ('user__username', 'carrier', 'phone_number')
