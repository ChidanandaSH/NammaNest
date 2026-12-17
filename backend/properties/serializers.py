from rest_framework import serializers
from .models import Property, PropertyImage, Amenity
from accounts.models import User, AgentProfile

DEFAULT_PROPERTY_IMAGES = {
    'APARTMENT': 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
    'VILLA': 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80',
    'INDEPENDENT_HOUSE': 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
    'COMMERCIAL': 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    'PLOT': 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
    'PG': 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80',
}

class AmenitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Amenity
        fields = '__all__'

class PropertyImageSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    class Meta:
        model = PropertyImage
        fields = '__all__'

    def get_image(self, obj):
        if not obj.image:
            return None
        img_str = str(obj.image)
        if img_str.startswith('http://') or img_str.startswith('https://'):
            return img_str
        request = self.context.get('request')
        if request:
            return request.build_absolute_uri(obj.image.url)
        return obj.image.url if hasattr(obj.image, 'url') else img_str

class PropertySerializer(serializers.ModelSerializer):
    images = PropertyImageSerializer(many=True, read_only=True)
    primary_image = serializers.SerializerMethodField()
    amenities = AmenitySerializer(many=True, read_only=True)
    amenity_ids = serializers.PrimaryKeyRelatedField(
        many=True, queryset=Amenity.objects.all(), write_only=True, required=False, source='amenities'
    )
    locality_name = serializers.CharField(source='locality.name', read_only=True)
    locality_details = serializers.SerializerMethodField()
    owner_name = serializers.CharField(source='owner.name', read_only=True)
    owner_phone = serializers.CharField(source='owner.phone', read_only=True)
    owner_email = serializers.CharField(source='owner.email', read_only=True)
    agent_detail = serializers.SerializerMethodField()

    class Meta:
        model = Property
        fields = '__all__'
        read_only_fields = ('id', 'created_at', 'updated_at', 'views_count', 'enquiry_count')

    def get_primary_image(self, obj):
        primary = obj.images.filter(is_primary=True).first() or obj.images.first()
        if primary and primary.image:
            img_str = str(primary.image)
            return img_str
        return DEFAULT_PROPERTY_IMAGES.get(obj.property_type, DEFAULT_PROPERTY_IMAGES['APARTMENT'])

    def get_locality_details(self, obj):
        if obj.locality:
            return {
                'id': obj.locality.id,
                'name': obj.locality.name,
                'city': obj.locality.city,
                'state': obj.locality.state,
                'latitude': float(obj.locality.latitude) if obj.locality.latitude else None,
                'longitude': float(obj.locality.longitude) if obj.locality.longitude else None,
            }
        return None

    def get_agent_detail(self, obj):
        agent_user = obj.agent
        if not agent_user:
            return None
        profile = getattr(agent_user, 'agent_profile', None)
        return {
            'id': agent_user.id,
            'name': agent_user.name,
            'email': agent_user.email,
            'phone': agent_user.phone,
            'agency_name': profile.agency_name if profile else None,
            'experience_years': profile.experience_years if profile else 0,
            'specialization': profile.specialization if profile else None,
        }
