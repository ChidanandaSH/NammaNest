from rest_framework import viewsets, permissions
from .models import RentalApplication
from .serializers import RentalApplicationSerializer

class RentalApplicationViewSet(viewsets.ModelViewSet):
    serializer_class = RentalApplicationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return RentalApplication.objects.filter(tenant=self.request.user)
