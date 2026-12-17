import os

BASE_DIR = r"c:\Users\LENOVO\OneDrive\Desktop\PROJECT\RealEstate\nammanest\backend"

files = {
    "requirements.txt": """Django==4.2.16
djangorestframework==3.15.2
djangorestframework-simplejwt==5.3.1
django-cors-headers==4.4.0
django-filter==24.3
Pillow==10.4.0
python-decouple==3.8
psycopg2-binary==2.9.9
""",

    ".env.example": """SECRET_KEY=your-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

DATABASE_NAME=nammanest_db
DATABASE_USER=postgres
DATABASE_PASSWORD=your-db-password
DATABASE_HOST=localhost
DATABASE_PORT=5432

USE_POSTGIS=False

JWT_ACCESS_TOKEN_LIFETIME_MINUTES=60
JWT_REFRESH_TOKEN_LIFETIME_DAYS=7

FRONTEND_URL=http://localhost:5173
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000

MEDIA_URL=/media/
MEDIA_ROOT=media/
""",

    "manage.py": """#!/usr/bin/env python
import os
import sys

def main():
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
    try:
        from django.core.management import execute_from_command_line
    except ImportError as exc:
        raise ImportError(
            "Couldn't import Django. Are you sure it's installed and "
            "available on your PYTHONPATH environment variable? Did you "
            "forget to activate a virtual environment?"
        ) from exc
    execute_from_command_line(sys.argv)

if __name__ == '__main__':
    main()
""",

    "config/__init__.py": "",
    
    "config/settings.py": """import os
from pathlib import Path
from datetime import timedelta
from decouple import config, Csv

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = config('SECRET_KEY', default='unsafe-secret-key')
DEBUG = config('DEBUG', default=True, cast=bool)
ALLOWED_HOSTS = config('ALLOWED_HOSTS', default='localhost,127.0.0.1', cast=Csv())

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    
    # Third party
    'rest_framework',
    'rest_framework_simplejwt',
    'corsheaders',
    'django_filters',
    
    # Local
    'accounts',
    'localities',
    'properties',
    'inquiries',
    'favorites',
    'visits',
    'leads',
    'notifications',
    'rentals',
    'reports',
    'agents',
    'analytics',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'config.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'config.wsgi.application'

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}

AUTH_USER_MODEL = 'accounts.User'

AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator',},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator',},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator',},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator',},
]

LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'Asia/Kolkata'
USE_I18N = True
USE_TZ = True

STATIC_URL = 'static/'
MEDIA_URL = config('MEDIA_URL', default='/media/')
MEDIA_ROOT = os.path.join(BASE_DIR, config('MEDIA_ROOT', default='media/'))

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': (
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ),
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 20,
    'DEFAULT_FILTER_BACKENDS': ['django_filters.rest_framework.DjangoFilterBackend'],
}

SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(minutes=config('JWT_ACCESS_TOKEN_LIFETIME_MINUTES', default=60, cast=int)),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=config('JWT_REFRESH_TOKEN_LIFETIME_DAYS', default=7, cast=int)),
}

CORS_ALLOWED_ORIGINS = config('CORS_ALLOWED_ORIGINS', default='http://localhost:5173,http://localhost:3000', cast=Csv())
""",

    "config/urls.py": """from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('accounts.urls')),
    path('api/properties/', include('properties.urls')),
    path('api/localities/', include('localities.urls')),
    path('api/inquiries/', include('inquiries.urls')),
    path('api/favorites/', include('favorites.urls')),
    path('api/visits/', include('visits.urls')),
    path('api/leads/', include('leads.urls')),
    path('api/notifications/', include('notifications.urls')),
    path('api/rentals/', include('rentals.urls')),
    path('api/reports/', include('reports.urls')),
    path('api/reviews/', include('agents.urls')),
    path('api/analytics/', include('analytics.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
""",

    "config/wsgi.py": """import os
from django.core.wsgi import get_wsgi_application
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
application = get_wsgi_application()
""",

    "config/asgi.py": """import os
from django.core.asgi import get_asgi_application
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
application = get_asgi_application()
""",

    "accounts/__init__.py": "",
    "accounts/apps.py": """from django.apps import AppConfig
class AccountsConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'accounts'
""",
    "accounts/models.py": """from django.db import models
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin

class UserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError('Email is required')
        email = self.normalize_email(email)
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('role', 'ADMIN')
        return self.create_user(email, password, **extra_fields)

class User(AbstractBaseUser, PermissionsMixin):
    ROLE_CHOICES = (
        ('BUYER', 'Buyer'),
        ('TENANT', 'Tenant'),
        ('SELLER', 'Seller'),
        ('OWNER', 'Owner'),
        ('AGENT', 'Agent'),
        ('ADMIN', 'Admin'),
    )
    name = models.CharField(max_length=255)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20, blank=True, null=True)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='BUYER')
    profile_photo = models.ImageField(upload_to='profiles/', null=True, blank=True)
    
    is_verified = models.BooleanField(default=False)
    is_email_verified = models.BooleanField(default=False)
    is_phone_verified = models.BooleanField(default=False)
    
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    objects = UserManager()

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['name']

    def __str__(self):
        return self.email

class BuyerProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='buyer_profile')
    preferred_locations = models.JSONField(default=list, blank=True)
    budget_min = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    budget_max = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    preferred_bhk = models.JSONField(default=list, blank=True)
    property_type = models.JSONField(default=list, blank=True)

class AgentProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='agent_profile')
    agency_name = models.CharField(max_length=255, blank=True, null=True)
    experience_years = models.IntegerField(default=0)
    areas_served = models.JSONField(default=list, blank=True)
    specialization = models.CharField(max_length=255, blank=True, null=True)
    languages = models.JSONField(default=list, blank=True)
    bio = models.TextField(blank=True, null=True)

class OwnerProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='owner_profile')
    business_name = models.CharField(max_length=255, blank=True, null=True)
    total_properties = models.IntegerField(default=0)
""",
    "accounts/serializers.py": """from rest_framework import serializers
from .models import User, BuyerProfile, AgentProfile, OwnerProfile
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'name', 'email', 'phone', 'role', 'profile_photo', 'is_verified', 'created_at')
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)

class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate(self, data):
        user = authenticate(**data)
        if user and user.is_active:
            return user
        raise serializers.ValidationError("Incorrect Credentials")
""",
    "accounts/views.py": """from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from .models import User
from .serializers import UserSerializer, LoginSerializer

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = (permissions.AllowAny,)

class LoginView(APIView):
    permission_classes = (permissions.AllowAny,)

    def post(self, request, *args, **kwargs):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data
        refresh = RefreshToken.for_user(user)
        return Response({
            'user': UserSerializer(user).data,
            'refresh': str(refresh),
            'access': str(refresh.access_token),
        })

class ProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = (permissions.IsAuthenticated,)

    def get_object(self):
        return self.request.user
""",
    "accounts/urls.py": """from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import RegisterView, LoginView, ProfileView

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('profile/', ProfileView.as_view(), name='profile'),
]
""",

    "localities/__init__.py": "",
    "localities/apps.py": """from django.apps import AppConfig
class LocalitiesConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'localities'
""",
    "localities/models.py": """from django.db import models

class Locality(models.Model):
    name = models.CharField(max_length=255)
    slug = models.SlugField(unique=True)
    city = models.CharField(max_length=100, default='Bengaluru')
    state = models.CharField(max_length=100, default='Karnataka')
    description = models.TextField(blank=True, null=True)
    latitude = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    longitude = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name}, {self.city}"
""",
    "localities/serializers.py": """from rest_framework import serializers
from .models import Locality

class LocalitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Locality
        fields = '__all__'
""",
    "localities/views.py": """from rest_framework import viewsets
from .models import Locality
from .serializers import LocalitySerializer
from rest_framework.permissions import AllowAny

class LocalityViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Locality.objects.filter(is_active=True).order_by('name')
    serializer_class = LocalitySerializer
    permission_classes = [AllowAny]
""",
    "localities/urls.py": """from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import LocalityViewSet

router = DefaultRouter()
router.register(r'', LocalityViewSet, basename='locality')

urlpatterns = [
    path('', include(router.urls)),
]
""",

    "properties/__init__.py": "",
    "properties/apps.py": """from django.apps import AppConfig
class PropertiesConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'properties'
""",
    "properties/models.py": """from django.db import models
from django.contrib.auth import get_user_model
from localities.models import Locality

User = get_user_model()

class Amenity(models.Model):
    CATEGORY_CHOICES = (
        ('BASIC', 'Basic'),
        ('SECURITY', 'Security'),
        ('RECREATION', 'Recreation'),
        ('UTILITIES', 'Utilities'),
        ('OTHER', 'Other'),
    )
    name = models.CharField(max_length=100)
    icon = models.CharField(max_length=100, blank=True, null=True)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='BASIC')

    def __str__(self):
        return self.name

class Property(models.Model):
    LISTING_TYPES = (('SALE', 'Sale'), ('RENT', 'Rent'))
    PROPERTY_TYPES = (
        ('APARTMENT', 'Apartment'),
        ('VILLA', 'Villa'),
        ('INDEPENDENT_HOUSE', 'Independent House'),
        ('PLOT', 'Plot'),
        ('PG', 'PG'),
        ('COMMERCIAL', 'Commercial'),
    )
    FURNISHING = (('FULLY_FURNISHED', 'Fully Furnished'), ('SEMI_FURNISHED', 'Semi Furnished'), ('UNFURNISHED', 'Unfurnished'))
    STATUS = (
        ('DRAFT', 'Draft'), ('PENDING_REVIEW', 'Pending Review'), 
        ('ACTIVE', 'Active'), ('RESERVED', 'Reserved'), 
        ('UNDER_NEGOTIATION', 'Under Negotiation'), ('RENTED', 'Rented'), 
        ('SOLD', 'Sold'), ('INACTIVE', 'Inactive'), ('REJECTED', 'Rejected')
    )

    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name='owned_properties')
    agent = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='managed_properties')
    title = models.CharField(max_length=255)
    slug = models.SlugField(unique=True, max_length=255)
    description = models.TextField()
    listing_type = models.CharField(max_length=10, choices=LISTING_TYPES)
    property_type = models.CharField(max_length=20, choices=PROPERTY_TYPES)
    locality = models.ForeignKey(Locality, on_delete=models.CASCADE)
    address = models.TextField()
    pincode = models.CharField(max_length=10)
    latitude = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    longitude = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    
    price = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    monthly_rent = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    security_deposit = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    maintenance_charge = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True, default=0)
    
    area_sqft = models.DecimalField(max_digits=10, decimal_places=2)
    carpet_area_sqft = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    built_up_area_sqft = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    
    bedrooms = models.IntegerField(default=0)
    bathrooms = models.IntegerField(default=0)
    balconies = models.IntegerField(default=0)
    floor_number = models.IntegerField(default=0)
    total_floors = models.IntegerField(default=0)
    property_age = models.IntegerField(default=0)
    
    furnishing = models.CharField(max_length=20, choices=FURNISHING, default='UNFURNISHED')
    facing = models.CharField(max_length=50, blank=True, null=True)
    parking = models.BooleanField(default=False)
    parking_count = models.IntegerField(default=0)
    
    availability_date = models.DateField(null=True, blank=True)
    possession_status = models.CharField(max_length=50, blank=True, null=True)
    construction_status = models.CharField(max_length=50, blank=True, null=True)
    
    water_source = models.CharField(max_length=100, blank=True, null=True)
    power_backup = models.BooleanField(default=False)
    gated_community = models.BooleanField(default=False)
    pet_friendly = models.BooleanField(default=False)
    
    rera_number = models.CharField(max_length=100, blank=True, null=True)
    rera_status = models.CharField(max_length=20, default='NOT_SUBMITTED')
    verification_status = models.CharField(max_length=20, default='NOT_SUBMITTED')
    status = models.CharField(max_length=20, choices=STATUS, default='DRAFT')
    
    is_featured = models.BooleanField(default=False)
    views_count = models.IntegerField(default=0)
    enquiry_count = models.IntegerField(default=0)
    
    amenities = models.ManyToManyField(Amenity, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title

class PropertyImage(models.Model):
    property = models.ForeignKey(Property, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='properties/')
    category = models.CharField(max_length=20, default='OTHER')
    order = models.IntegerField(default=0)
    is_primary = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

class NearbyPlace(models.Model):
    locality = models.ForeignKey(Locality, on_delete=models.CASCADE)
    name = models.CharField(max_length=255)
    place_type = models.CharField(max_length=50)
    latitude = models.DecimalField(max_digits=9, decimal_places=6)
    longitude = models.DecimalField(max_digits=9, decimal_places=6)
""",
    "properties/serializers.py": """from rest_framework import serializers
from .models import Property, PropertyImage, Amenity

class AmenitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Amenity
        fields = '__all__'

class PropertyImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = PropertyImage
        fields = '__all__'

class PropertySerializer(serializers.ModelSerializer):
    images = PropertyImageSerializer(many=True, read_only=True)
    amenities = AmenitySerializer(many=True, read_only=True)

    class Meta:
        model = Property
        fields = '__all__'
""",
    "properties/views.py": """from rest_framework import viewsets, permissions, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import Property, Amenity
from .serializers import PropertySerializer, AmenitySerializer

class PropertyViewSet(viewsets.ModelViewSet):
    queryset = Property.objects.filter(status='ACTIVE')
    serializer_class = PropertySerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['listing_type', 'locality', 'property_type', 'bedrooms', 'furnishing']
    search_fields = ['title', 'address', 'locality__name']
    ordering_fields = ['price', 'monthly_rent', 'area_sqft', 'created_at']

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.views_count += 1
        instance.save()
        return super().retrieve(request, *args, **kwargs)

class AmenityViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Amenity.objects.all()
    serializer_class = AmenitySerializer
    permission_classes = [permissions.AllowAny]
""",
    "properties/urls.py": """from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PropertyViewSet, AmenityViewSet

router = DefaultRouter()
router.register(r'amenities', AmenityViewSet, basename='amenity')
router.register(r'', PropertyViewSet, basename='property')

urlpatterns = [
    path('', include(router.urls)),
]
""",

    "inquiries/__init__.py": "",
    "inquiries/apps.py": """from django.apps import AppConfig
class InquiriesConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'inquiries'
""",
    "inquiries/models.py": """from django.db import models
from django.contrib.auth import get_user_model
from properties.models import Property

User = get_user_model()

class Inquiry(models.Model):
    STATUS_CHOICES = (
        ('NEW', 'New'),
        ('CONTACTED', 'Contacted'),
        ('CLOSED', 'Closed'),
    )
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    property = models.ForeignKey(Property, on_delete=models.CASCADE)
    message = models.TextField()
    phone = models.CharField(max_length=20)
    email = models.EmailField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='NEW')
    created_at = models.DateTimeField(auto_now_add=True)
""",
    "inquiries/serializers.py": """from rest_framework import serializers
from .models import Inquiry

class InquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = Inquiry
        fields = '__all__'
""",
    "inquiries/views.py": """from rest_framework import viewsets, permissions
from .models import Inquiry
from .serializers import InquirySerializer

class InquiryViewSet(viewsets.ModelViewSet):
    queryset = Inquiry.objects.all()
    serializer_class = InquirySerializer
    permission_classes = [permissions.AllowAny]
""",
    "inquiries/urls.py": """from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import InquiryViewSet

router = DefaultRouter()
router.register(r'', InquiryViewSet, basename='inquiry')

urlpatterns = [
    path('', include(router.urls)),
]
""",

    "favorites/__init__.py": "",
    "favorites/apps.py": """from django.apps import AppConfig
class FavoritesConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'favorites'
""",
    "favorites/models.py": """from django.db import models
from django.contrib.auth import get_user_model
from properties.models import Property

User = get_user_model()

class Favorite(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    property = models.ForeignKey(Property, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'property')

class SavedSearch(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    name = models.CharField(max_length=255)
    filters = models.JSONField(default=dict)
    created_at = models.DateTimeField(auto_now_add=True)
""",
    "favorites/serializers.py": """from rest_framework import serializers
from .models import Favorite, SavedSearch

class FavoriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Favorite
        fields = '__all__'
""",
    "favorites/views.py": """from rest_framework import viewsets, permissions
from .models import Favorite
from .serializers import FavoriteSerializer

class FavoriteViewSet(viewsets.ModelViewSet):
    serializer_class = FavoriteSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Favorite.objects.filter(user=self.request.user)
""",
    "favorites/urls.py": """from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import FavoriteViewSet

router = DefaultRouter()
router.register(r'', FavoriteViewSet, basename='favorite')

urlpatterns = [
    path('', include(router.urls)),
]
""",

    "visits/__init__.py": "",
    "visits/apps.py": """from django.apps import AppConfig
class VisitsConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'visits'
""",
    "visits/models.py": """from django.db import models
from django.contrib.auth import get_user_model
from properties.models import Property

User = get_user_model()

class SiteVisit(models.Model):
    STATUS_CHOICES = (
        ('PENDING', 'Pending'), ('CONFIRMED', 'Confirmed'), 
        ('RESCHEDULED', 'Rescheduled'), ('COMPLETED', 'Completed'), ('CANCELLED', 'Cancelled')
    )
    property = models.ForeignKey(Property, on_delete=models.CASCADE)
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='visits')
    agent = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='assigned_visits')
    preferred_date = models.DateField()
    preferred_time = models.TimeField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING')
    notes = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
""",
    "visits/serializers.py": """from rest_framework import serializers
from .models import SiteVisit

class SiteVisitSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteVisit
        fields = '__all__'
""",
    "visits/views.py": """from rest_framework import viewsets, permissions
from .models import SiteVisit
from .serializers import SiteVisitSerializer

class SiteVisitViewSet(viewsets.ModelViewSet):
    serializer_class = SiteVisitSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return SiteVisit.objects.filter(user=self.request.user)
""",
    "visits/urls.py": """from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import SiteVisitViewSet

router = DefaultRouter()
router.register(r'', SiteVisitViewSet, basename='visit')

urlpatterns = [
    path('', include(router.urls)),
]
""",

    "leads/__init__.py": "",
    "leads/apps.py": """from django.apps import AppConfig
class LeadsConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'leads'
""",
    "leads/models.py": """from django.db import models
from django.contrib.auth import get_user_model
from properties.models import Property

User = get_user_model()

class Lead(models.Model):
    buyer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='leads_as_buyer')
    property = models.ForeignKey(Property, on_delete=models.CASCADE)
    agent = models.ForeignKey(User, on_delete=models.CASCADE, related_name='leads_as_agent')
    source = models.CharField(max_length=50)
    status = models.CharField(max_length=50, default='NEW')
    notes = models.TextField(blank=True, null=True)
    last_contacted_at = models.DateTimeField(null=True, blank=True)
    next_followup_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
""",
    "leads/serializers.py": """from rest_framework import serializers
from .models import Lead

class LeadSerializer(serializers.ModelSerializer):
    class Meta:
        model = Lead
        fields = '__all__'
""",
    "leads/views.py": """from rest_framework import viewsets, permissions
from .models import Lead
from .serializers import LeadSerializer

class LeadViewSet(viewsets.ModelViewSet):
    serializer_class = LeadSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Lead.objects.filter(agent=self.request.user)
""",
    "leads/urls.py": """from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import LeadViewSet

router = DefaultRouter()
router.register(r'', LeadViewSet, basename='lead')

urlpatterns = [
    path('', include(router.urls)),
]
""",

    "notifications/__init__.py": "",
    "notifications/apps.py": """from django.apps import AppConfig
class NotificationsConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'notifications'
""",
    "notifications/models.py": """from django.db import models
from django.contrib.auth import get_user_model
from properties.models import Property

User = get_user_model()

class Notification(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    notification_type = models.CharField(max_length=50)
    title = models.CharField(max_length=255)
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    related_property = models.ForeignKey(Property, on_delete=models.SET_NULL, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
""",
    "notifications/serializers.py": """from rest_framework import serializers
from .models import Notification

class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = '__all__'
""",
    "notifications/views.py": """from rest_framework import viewsets, permissions
from .models import Notification
from .serializers import NotificationSerializer

class NotificationViewSet(viewsets.ModelViewSet):
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Notification.objects.filter(user=self.request.user)
""",
    "notifications/urls.py": """from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import NotificationViewSet

router = DefaultRouter()
router.register(r'', NotificationViewSet, basename='notification')

urlpatterns = [
    path('', include(router.urls)),
]
""",

    "rentals/__init__.py": "",
    "rentals/apps.py": """from django.apps import AppConfig
class RentalsConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'rentals'
""",
    "rentals/models.py": """from django.db import models
from django.contrib.auth import get_user_model
from properties.models import Property

User = get_user_model()

class RentalApplication(models.Model):
    property = models.ForeignKey(Property, on_delete=models.CASCADE)
    tenant = models.ForeignKey(User, on_delete=models.CASCADE)
    message = models.TextField(blank=True, null=True)
    status = models.CharField(max_length=20, default='SUBMITTED')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

class RentalAgreement(models.Model):
    property = models.ForeignKey(Property, on_delete=models.CASCADE)
    landlord = models.ForeignKey(User, on_delete=models.CASCADE, related_name='landlord_agreements')
    tenant = models.ForeignKey(User, on_delete=models.CASCADE, related_name='tenant_agreements')
    monthly_rent = models.DecimalField(max_digits=10, decimal_places=2)
    security_deposit = models.DecimalField(max_digits=10, decimal_places=2)
    start_date = models.DateField()
    end_date = models.DateField()
    notice_period_days = models.IntegerField(default=30)
    status = models.CharField(max_length=20, default='DRAFT')
    created_at = models.DateTimeField(auto_now_add=True)

class RentPayment(models.Model):
    agreement = models.ForeignKey(RentalAgreement, on_delete=models.CASCADE)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    due_date = models.DateField()
    paid_date = models.DateField(null=True, blank=True)
    status = models.CharField(max_length=20, default='PENDING')
    created_at = models.DateTimeField(auto_now_add=True)

class MaintenanceRequest(models.Model):
    property = models.ForeignKey(Property, on_delete=models.CASCADE)
    tenant = models.ForeignKey(User, on_delete=models.CASCADE)
    category = models.CharField(max_length=50)
    title = models.CharField(max_length=255)
    description = models.TextField()
    status = models.CharField(max_length=20, default='OPEN')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
""",
    "rentals/serializers.py": """from rest_framework import serializers
from .models import RentalApplication

class RentalApplicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = RentalApplication
        fields = '__all__'
""",
    "rentals/views.py": """from rest_framework import viewsets, permissions
from .models import RentalApplication
from .serializers import RentalApplicationSerializer

class RentalApplicationViewSet(viewsets.ModelViewSet):
    serializer_class = RentalApplicationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return RentalApplication.objects.filter(tenant=self.request.user)
""",
    "rentals/urls.py": """from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import RentalApplicationViewSet

router = DefaultRouter()
router.register(r'applications', RentalApplicationViewSet, basename='rental-application')

urlpatterns = [
    path('', include(router.urls)),
]
""",

    "reports/__init__.py": "",
    "reports/apps.py": """from django.apps import AppConfig
class ReportsConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'reports'
""",
    "reports/models.py": """from django.db import models
from django.contrib.auth import get_user_model
from properties.models import Property

User = get_user_model()

class Report(models.Model):
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    property = models.ForeignKey(Property, on_delete=models.CASCADE)
    reason = models.CharField(max_length=50)
    description = models.TextField(blank=True, null=True)
    status = models.CharField(max_length=20, default='PENDING')
    created_at = models.DateTimeField(auto_now_add=True)
""",
    "reports/serializers.py": """from rest_framework import serializers
from .models import Report

class ReportSerializer(serializers.ModelSerializer):
    class Meta:
        model = Report
        fields = '__all__'
""",
    "reports/views.py": """from rest_framework import viewsets, permissions
from .models import Report
from .serializers import ReportSerializer

class ReportViewSet(viewsets.ModelViewSet):
    serializer_class = ReportSerializer
    permission_classes = [permissions.AllowAny]
    queryset = Report.objects.all()
""",
    "reports/urls.py": """from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ReportViewSet

router = DefaultRouter()
router.register(r'', ReportViewSet, basename='report')

urlpatterns = [
    path('', include(router.urls)),
]
""",

    "agents/__init__.py": "",
    "agents/apps.py": """from django.apps import AppConfig
class AgentsConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'agents'
""",
    "agents/models.py": """from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()

class Review(models.Model):
    reviewer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reviews_written')
    agent = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reviews_received')
    rating = models.IntegerField()
    comment = models.TextField()
    is_approved = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
""",
    "agents/serializers.py": """from rest_framework import serializers
from .models import Review

class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = '__all__'
""",
    "agents/views.py": """from rest_framework import viewsets, permissions
from .models import Review
from .serializers import ReviewSerializer

class ReviewViewSet(viewsets.ModelViewSet):
    serializer_class = ReviewSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    queryset = Review.objects.all()
""",
    "agents/urls.py": """from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ReviewViewSet

router = DefaultRouter()
router.register(r'', ReviewViewSet, basename='review')

urlpatterns = [
    path('', include(router.urls)),
]
""",

    "analytics/__init__.py": "",
    "analytics/apps.py": """from django.apps import AppConfig
class AnalyticsConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'analytics'
""",
    "analytics/views.py": """from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions
from properties.models import Property

class SellerAnalyticsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, *args, **kwargs):
        properties = Property.objects.filter(owner=request.user)
        return Response({
            'total_properties': properties.count(),
            'total_views': sum(p.views_count for p in properties)
        })
""",
    "analytics/urls.py": """from django.urls import path
from .views import SellerAnalyticsView

urlpatterns = [
    path('seller/', SellerAnalyticsView.as_view(), name='seller-analytics'),
]
""",
    "properties/management/commands/__init__.py": "",
    "properties/management/__init__.py": "",
    "properties/management/commands/seed_data.py": """from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from localities.models import Locality
from properties.models import Amenity, Property

class Command(BaseCommand):
    help = 'Seeds the database with initial data'

    def handle(self, *args, **kwargs):
        User = get_user_model()
        
        # Create users
        admin, _ = User.objects.get_or_create(email='admin@demo.com', defaults={'name':'Admin Demo', 'role': 'ADMIN', 'is_staff': True, 'is_superuser': True})
        if _: admin.set_password('Demo@1234'); admin.save()
        
        agent, _ = User.objects.get_or_create(email='agent@demo.com', defaults={'name':'Agent Demo', 'role': 'AGENT'})
        if _: agent.set_password('Demo@1234'); agent.save()
        
        # Add basic localities and amenities
        loc, _ = Locality.objects.get_or_create(name='Indiranagar', slug='indiranagar')
        Amenity.objects.get_or_create(name='Gym')
        Amenity.objects.get_or_create(name='Swimming Pool')
        
        self.stdout.write(self.style.SUCCESS('Successfully seeded database.'))
"""
}

for filepath, content in files.items():
    full_path = os.path.join(BASE_DIR, filepath)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, 'w', encoding='utf-8') as f:
        f.write(content)
print("Done")
