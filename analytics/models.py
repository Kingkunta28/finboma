from django.db import models


class ActivityLog(models.Model):
    actor = models.CharField(max_length=200)
    action = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
