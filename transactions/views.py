from rest_framework import viewsets, permissions, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db import models
from .models import Transaction
from .serializers import TransactionSerializer, TransactionCreateSerializer
from django_filters.rest_framework import DjangoFilterBackend


class TransactionViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    queryset = Transaction.objects.select_related('sender', 'receiver').all()
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['type', 'status', 'sender', 'receiver']
    search_fields = ['uuid', 'metadata']
    ordering_fields = ['created_at', 'amount']

    def get_serializer_class(self):
        if self.action == 'create':
            return TransactionCreateSerializer
        return TransactionSerializer

    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated and user.role == 'admin':
            return Transaction.objects.select_related('sender', 'receiver').all()
        return Transaction.objects.select_related('sender', 'receiver').filter(models.Q(sender=user) | models.Q(receiver=user))

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        transaction = serializer.save()
        return Response(TransactionSerializer(transaction).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAdminUser])
    def approve(self, request, pk=None):
        tx = self.get_object()
        if tx.status != 'flagged':
            return Response({'detail': 'Transaction is not flagged.'}, status=status.HTTP_400_BAD_REQUEST)
        tx.status = 'completed'
        tx.save(update_fields=['status'])
        return Response({'status': tx.status})
