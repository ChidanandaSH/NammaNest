from rest_framework import viewsets, permissions, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Q
from django.utils.text import slugify
from django_filters.rest_framework import DjangoFilterBackend
import random

from .models import Property, PropertyImage, Amenity
from .serializers import PropertySerializer, AmenitySerializer, PropertyImageSerializer

class PropertyViewSet(viewsets.ModelViewSet):
    serializer_class = PropertySerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['listing_type', 'locality', 'property_type', 'bedrooms', 'furnishing', 'status', 'is_featured']
    search_fields = ['title', 'description', 'address', 'locality__name']
    ordering_fields = ['price', 'monthly_rent', 'area_sqft', 'created_at', 'views_count']

    def get_queryset(self):
        user = self.request.user
        queryset = Property.objects.all().select_related('locality', 'owner', 'agent').prefetch_related('images', 'amenities')

        # Check for my_properties query param
        if self.request.query_params.get('my_properties') == 'true':
            if user.is_authenticated:
                return queryset.filter(owner=user).order_by('-created_at')
            return queryset.none()

        # Admin or staff can see everything if requested
        if user.is_authenticated and (user.is_staff or getattr(user, 'role', '') == 'ADMIN'):
            # Allow status filter override, otherwise return all
            status_param = self.request.query_params.get('status')
            if status_param:
                queryset = queryset.filter(status=status_param)
            return queryset.order_by('-created_at')

        # By default, public search only shows ACTIVE properties
        # However, for retrieve/update/delete by owner, allow access
        if self.action in ['retrieve', 'update', 'partial_update', 'destroy'] and user.is_authenticated:
            return queryset.filter(Q(status='ACTIVE') | Q(owner=user))

        # Default public listing
        queryset = queryset.filter(status='ACTIVE')

        # Custom price filters
        min_price = self.request.query_params.get('min_price')
        max_price = self.request.query_params.get('max_price')
        if min_price:
            queryset = queryset.filter(Q(price__gte=min_price) | Q(monthly_rent__gte=min_price))
        if max_price:
            queryset = queryset.filter(Q(price__lte=max_price) | Q(monthly_rent__lte=max_price))

        # Custom area filters
        min_area = self.request.query_params.get('min_area')
        max_area = self.request.query_params.get('max_area')
        if min_area:
            queryset = queryset.filter(area_sqft__gte=min_area)
        if max_area:
            queryset = queryset.filter(area_sqft__lte=max_area)

        # BHK filter
        bhk = self.request.query_params.get('bhk')
        if bhk:
            try:
                queryset = queryset.filter(bedrooms=int(bhk))
            except ValueError:
                pass

        return queryset.order_by('-is_featured', '-created_at')

    def perform_create(self, serializer):
        title = serializer.validated_data.get('title', 'Property')
        base_slug = slugify(title)
        slug = f"{base_slug}-{random.randint(1000, 9999)}"
        serializer.save(owner=self.request.user, slug=slug)

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.views_count += 1
        instance.save(update_fields=['views_count'])
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def map(self, request):
        """Returns map-optimized lightweight property list within bounding box"""
        queryset = Property.objects.filter(status='ACTIVE', latitude__isnull=False, longitude__isnull=False)

        north = request.query_params.get('north')
        south = request.query_params.get('south')
        east = request.query_params.get('east')
        west = request.query_params.get('west')

        if north and south and east and west:
            try:
                queryset = queryset.filter(
                    latitude__lte=float(north),
                    latitude__gte=float(south),
                    longitude__lte=float(east),
                    longitude__gte=float(west)
                )
            except ValueError:
                pass

        # Optional filters
        listing_type = request.query_params.get('listing_type')
        if listing_type:
            queryset = queryset.filter(listing_type=listing_type)

        serializer = self.get_serializer(queryset[:100], many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['get'])
    def similar(self, request, pk=None):
        """Returns up to 4 similar properties in same locality or same type"""
        current_property = self.get_object()
        similar_qs = Property.objects.filter(
            status='ACTIVE'
        ).exclude(id=current_property.id)

        # First priority: same locality and same listing_type
        matches = list(similar_qs.filter(
            locality=current_property.locality,
            listing_type=current_property.listing_type
        )[:4])

        # If not enough, fill with same property type
        if len(matches) < 4:
            extra = list(similar_qs.filter(
                property_type=current_property.property_type,
                listing_type=current_property.listing_type
            ).exclude(id__in=[p.id for p in matches])[:4 - len(matches)])
            matches.extend(extra)

        # If still not enough, grab latest active
        if len(matches) < 4:
            fallback = list(similar_qs.exclude(id__in=[p.id for p in matches])[:4 - len(matches)])
            matches.extend(fallback)

        serializer = self.get_serializer(matches, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['post'], url_path='images')
    def upload_image(self, request, pk=None):
        """Upload an image for this property"""
        prop = self.get_object()
        if prop.owner != request.user and not request.user.is_staff:
            return Response({'detail': 'Not authorized'}, status=status.HTTP_403_FORBIDDEN)

        image_file = request.FILES.get('image')
        if not image_file:
            return Response({'detail': 'No image provided'}, status=status.HTTP_400_BAD_REQUEST)

        is_primary = request.data.get('is_primary', 'false').lower() == 'true'
        category = request.data.get('category', 'OTHER')

        img = PropertyImage.objects.create(
            property=prop,
            image=image_file,
            is_primary=is_primary,
            category=category
        )
        return Response(PropertyImageSerializer(img).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=['delete'], url_path=r'images/(?P<image_id>[^/.]+)')
    def delete_image(self, request, pk=None, image_id=None):
        prop = self.get_object()
        if prop.owner != request.user and not request.user.is_staff:
            return Response({'detail': 'Not authorized'}, status=status.HTTP_403_FORBIDDEN)

        try:
            img = PropertyImage.objects.get(id=image_id, property=prop)
            img.delete()
            return Response(status=status.HTTP_204_NO_CONTENT)
        except PropertyImage.DoesNotExist:
            return Response({'detail': 'Image not found'}, status=status.HTTP_404_NOT_FOUND)

class AmenityViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Amenity.objects.all()
    serializer_class = AmenitySerializer
    permission_classes = [permissions.AllowAny]
    pagination_class = None
