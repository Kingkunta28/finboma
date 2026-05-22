from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, DeviceLogin


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    fieldsets = BaseUserAdmin.fieldsets + (
        (None, {'fields': ('is_verified', 'role')}),
    )


@admin.register(DeviceLogin)
class DeviceLoginAdmin(admin.ModelAdmin):
    list_display = ('user', 'device', 'ip_address', 'created_at')
