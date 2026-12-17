from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import SiteVisitViewSet

router = DefaultRouter()
router.register(r'', SiteVisitViewSet, basename='visit')

urlpatterns = [
    path('', include(router.urls)),
]
