from django.contrib import admin
from .models import Transaction


@admin.register(Transaction)
class TransactionAdmin(admin.ModelAdmin):
    list_display = ('uuid', 'type', 'amount', 'status', 'created_at')
    list_filter = ('type', 'status')
    search_fields = ('uuid',)
