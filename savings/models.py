from django.db import models
from django.conf import settings


class SavingsAccount(models.Model):
    owner = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='savings')
    name = models.CharField(max_length=150)
    target_amount = models.DecimalField(max_digits=18, decimal_places=2)
    current_amount = models.DecimalField(max_digits=18, decimal_places=2, default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def progress(self):
        if not self.target_amount:
            return 0
        return float(self.current_amount) / float(self.target_amount) * 100

    def __str__(self):
        return f"{self.owner.username} - {self.name}"
