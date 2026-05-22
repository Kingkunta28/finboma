from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import BankIntegrationViewSet, MobileMoneyIntegrationViewSet

router = DefaultRouter()
router.register('bank-integrations', BankIntegrationViewSet, basename='bankintegration')
router.register('mobile-money-integrations', MobileMoneyIntegrationViewSet, basename='mobilemoneyintegration')

urlpatterns = [
    path('', include(router.urls)),
]
