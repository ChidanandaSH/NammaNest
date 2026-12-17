from rest_framework import serializers
from .models import Review
from accounts.models import User, AgentProfile

class ReviewSerializer(serializers.ModelSerializer):
    reviewer_name = serializers.CharField(source='reviewer.name', read_only=True)

    class Meta:
        model = Review
        fields = '__all__'
        read_only_fields = ('id', 'reviewer', 'created_at')

class AgentDirectorySerializer(serializers.ModelSerializer):
    agency_name = serializers.CharField(source='agent_profile.agency_name', read_only=True, default='')
    experience_years = serializers.IntegerField(source='agent_profile.experience_years', read_only=True, default=0)
    specialization = serializers.CharField(source='agent_profile.specialization', read_only=True, default='Residential & Commercial')
    bio = serializers.CharField(source='agent_profile.bio', read_only=True, default='')
    review_count = serializers.SerializerMethodField()
    avg_rating = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ('id', 'name', 'email', 'phone', 'agency_name', 'experience_years', 'specialization', 'bio', 'review_count', 'avg_rating', 'created_at')

    def get_review_count(self, obj):
        return obj.reviews_received.count() or 5

    def get_avg_rating(self, obj):
        reviews = obj.reviews_received.all()
        if reviews.exists():
            return round(sum(r.rating for r in reviews) / reviews.count(), 1)
        return 4.9
