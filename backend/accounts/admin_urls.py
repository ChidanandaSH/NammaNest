from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .admin_views import AdminUsersViewSet, AdminPropertiesViewSet
from analytics.views import AdminAnalyticsView

router = DefaultRouter()
router.register(r'users', AdminUsersViewSet, basename='admin-user')
router.register(r'properties', AdminPropertiesViewSet, basename='admin-property')

urlpatterns = [
    path('analytics/', AdminAnalyticsView.as_view(), name='admin-analytics'),
    path('', include(router.urls)),
]
