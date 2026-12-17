from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import LocalityViewSet

router = DefaultRouter()
router.register(r'', LocalityViewSet, basename='locality')

urlpatterns = [
    path('', include(router.urls)),
]
