from rest_framework import viewsets, permissions
from .models import ActivityLog
from .serializers import ActivityLogSerializer


class ActivityLogViewSet(viewsets.ReadOnlyModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = ActivityLogSerializer

    def get_queryset(self):
        if self.request.user.role == 'admin':
            return ActivityLog.objects.all()
        return ActivityLog.objects.filter(actor=self.request.user.username)
