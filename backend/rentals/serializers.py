from rest_framework import serializers
from .models import RentalApplication

class RentalApplicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = RentalApplication
        fields = '__all__'
