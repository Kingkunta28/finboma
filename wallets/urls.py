from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import WalletViewSet, SubAccountViewSet

router = DefaultRouter()
router.register('wallets', WalletViewSet, basename='wallet')
router.register('subaccounts', SubAccountViewSet, basename='subaccount')

urlpatterns = [
    path('', include(router.urls)),
]
