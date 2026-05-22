from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework import status
from decimal import Decimal, InvalidOperation
from django.db import transaction
from .models import Wallet, SubAccount
from .serializers import WalletSerializer, SubAccountSerializer


class WalletViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = WalletSerializer

    def get_queryset(self):
        return Wallet.objects.filter(owner=self.request.user).prefetch_related('subaccounts')

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

    @action(detail=True, methods=['post'])
    def deposit(self, request, pk=None):
        wallet = self.get_object()
        try:
            amount = Decimal(str(request.data.get('amount', '0')))
        except (InvalidOperation, TypeError):
            return Response({'detail': 'Invalid amount.'}, status=status.HTTP_400_BAD_REQUEST)
        if amount <= 0:
            return Response({'detail': 'Amount must be greater than zero.'}, status=status.HTTP_400_BAD_REQUEST)
        wallet.deposit(amount)
        return Response(WalletSerializer(wallet).data, status=status.HTTP_200_OK)

    @action(detail=True, methods=['post'])
    def withdraw(self, request, pk=None):
        wallet = self.get_object()
        try:
            amount = Decimal(str(request.data.get('amount', '0')))
        except (InvalidOperation, TypeError):
            return Response({'detail': 'Invalid amount.'}, status=status.HTTP_400_BAD_REQUEST)
        if amount <= 0:
            return Response({'detail': 'Amount must be greater than zero.'}, status=status.HTTP_400_BAD_REQUEST)
        try:
            wallet.withdraw(amount)
        except ValueError as exc:
            return Response({'detail': str(exc)}, status=status.HTTP_400_BAD_REQUEST)
        return Response(WalletSerializer(wallet).data, status=status.HTTP_200_OK)

    @action(detail=False, methods=['post'])
    def transfer(self, request):
        from_wallet_id = request.data.get('from_wallet_id')
        to_wallet_id = request.data.get('to_wallet_id')
        try:
            amount = Decimal(str(request.data.get('amount', '0')))
        except (InvalidOperation, TypeError):
            return Response({'detail': 'Invalid amount.'}, status=status.HTTP_400_BAD_REQUEST)

        if amount <= 0:
            return Response({'detail': 'Amount must be greater than zero.'}, status=status.HTTP_400_BAD_REQUEST)
        if not from_wallet_id or not to_wallet_id:
            return Response({'detail': 'Both source and destination wallets are required.'}, status=status.HTTP_400_BAD_REQUEST)
        if str(from_wallet_id) == str(to_wallet_id):
            return Response({'detail': 'Source and destination wallets must be different.'}, status=status.HTTP_400_BAD_REQUEST)

        from_wallet = Wallet.objects.filter(id=from_wallet_id, owner=request.user).first()
        to_wallet = Wallet.objects.filter(id=to_wallet_id, owner=request.user).first()
        if not from_wallet or not to_wallet:
            return Response({'detail': 'Wallet not found.'}, status=status.HTTP_404_NOT_FOUND)

        try:
            with transaction.atomic():
                from_wallet.withdraw(amount)
                to_wallet.deposit(amount)
        except ValueError as exc:
            return Response({'detail': str(exc)}, status=status.HTTP_400_BAD_REQUEST)

        return Response({
            'from_wallet': WalletSerializer(from_wallet).data,
            'to_wallet': WalletSerializer(to_wallet).data,
        }, status=status.HTTP_200_OK)


class SubAccountViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = SubAccountSerializer

    def get_queryset(self):
        return SubAccount.objects.filter(wallet__owner=self.request.user).select_related('wallet')
