from rest_framework import viewsets, permissions, status
from rest_framework.views import APIView
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import filters
from accounts.models import User
from accounts.serializers import UserSerializer
from properties.models import Property
from properties.serializers import PropertySerializer
from analytics.views import AdminAnalyticsView

class IsPlatformAdmin(permissions.BasePermission):
    def has_permission(self, request, view):
        return bool(
            request.user and
            request.user.is_authenticated and
            (request.user.is_staff or getattr(request.user, 'role', '') == 'ADMIN')
        )

class AdminUsersViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all().order_by('-created_at')
    serializer_class = UserSerializer
    permission_classes = [IsPlatformAdmin]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['role', 'is_active', 'is_verified']
    search_fields = ['name', 'email', 'phone']
    ordering_fields = ['created_at', 'name', 'role']

class AdminPropertiesViewSet(viewsets.ModelViewSet):
    queryset = Property.objects.all().select_related('locality', 'owner').prefetch_related('images', 'amenities').order_by('-created_at')
    serializer_class = PropertySerializer
    permission_classes = [IsPlatformAdmin]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['status', 'verification_status', 'listing_type', 'property_type', 'locality']
    search_fields = ['title', 'address', 'locality__name', 'owner__name', 'owner__email']
    ordering_fields = ['created_at', 'price', 'views_count']
