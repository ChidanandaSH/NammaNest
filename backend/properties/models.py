from django.db import models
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
