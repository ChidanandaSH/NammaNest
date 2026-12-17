from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import RentalApplicationViewSet

router = DefaultRouter()
router.register(r'applications', RentalApplicationViewSet, basename='rental-application')

urlpatterns = [
    path('', include(router.urls)),
]
