from rest_framework import serializers
from .models import Favorite, SavedSearch
from properties.serializers import PropertySerializer

class FavoriteSerializer(serializers.ModelSerializer):
    property_detail = PropertySerializer(source='property', read_only=True)

    class Meta:
        model = Favorite
        fields = ('id', 'user', 'property', 'property_detail', 'created_at')
        read_only_fields = ('id', 'user', 'created_at')

class SavedSearchSerializer(serializers.ModelSerializer):
    class Meta:
        model = SavedSearch
        fields = '__all__'
        read_only_fields = ('id', 'user', 'created_at')
