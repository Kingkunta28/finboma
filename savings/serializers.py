from rest_framework import serializers
from .models import SavingsAccount


class SavingsAccountSerializer(serializers.ModelSerializer):
    progress = serializers.SerializerMethodField()

    class Meta:
        model = SavingsAccount
        fields = ('id', 'name', 'target_amount', 'current_amount', 'is_active', 'created_at', 'progress')

    def get_progress(self, obj):
        return obj.progress()
