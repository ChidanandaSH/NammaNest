from rest_framework import viewsets, permissions
from .models import SiteVisit
from .serializers import SiteVisitSerializer

class SiteVisitViewSet(viewsets.ModelViewSet):
    serializer_class = SiteVisitSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return SiteVisit.objects.filter(user=self.request.user)
