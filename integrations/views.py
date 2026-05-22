from rest_framework import viewsets, permissions
from .models import BankIntegration, MobileMoneyIntegration
from .serializers import BankIntegrationSerializer, MobileMoneyIntegrationSerializer


class BankIntegrationViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = BankIntegrationSerializer

    def get_queryset(self):
        return BankIntegration.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class MobileMoneyIntegrationViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = MobileMoneyIntegrationSerializer

    def get_queryset(self):
        return MobileMoneyIntegration.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
