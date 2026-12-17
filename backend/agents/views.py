from rest_framework import viewsets, permissions, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import Review
from .serializers import ReviewSerializer, AgentDirectorySerializer
from accounts.models import User

class ReviewViewSet(viewsets.ModelViewSet):
    serializer_class = ReviewSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    queryset = Review.objects.all().order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(reviewer=self.request.user)

class AgentDirectoryViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = AgentDirectorySerializer
    permission_classes = [permissions.AllowAny]
    queryset = User.objects.filter(role='AGENT', is_active=True).select_related('agent_profile').order_by('-created_at')
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'email', 'agent_profile__agency_name', 'agent_profile__specialization']
