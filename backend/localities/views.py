from rest_framework import viewsets
from .models import Locality
from .serializers import LocalitySerializer
from rest_framework.permissions import AllowAny

class LocalityViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Locality.objects.filter(is_active=True).order_by('name')
    serializer_class = LocalitySerializer
    permission_classes = [AllowAny]
