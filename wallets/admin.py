from django.contrib import admin
from .models import Wallet, SubAccount


@admin.register(Wallet)
class WalletAdmin(admin.ModelAdmin):
    list_display = ('owner', 'name', 'balance', 'is_frozen', 'daily_limit')


@admin.register(SubAccount)
class SubAccountAdmin(admin.ModelAdmin):
    list_display = ('wallet', 'name', 'balance')
