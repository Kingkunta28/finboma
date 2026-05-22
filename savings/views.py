from rest_framework import viewsets, permissions
from .models import SavingsAccount
from .serializers import SavingsAccountSerializer


class SavingsViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = SavingsAccountSerializer

    def get_queryset(self):
        return SavingsAccount.objects.filter(owner=self.request.user)

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)
