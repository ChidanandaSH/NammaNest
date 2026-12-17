"""
Comprehensive seed data management command for NammaNest.
Creates demo users, localities, amenities, and 20+ properties.
Usage: python manage.py seed_data
"""
import random
from decimal import Decimal
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from localities.models import Locality
from properties.models import Property, Amenity
from accounts.models import AgentProfile, OwnerProfile, BuyerProfile

User = get_user_model()

DEMO_PASSWORD = 'Demo@1234'


LOCALITIES_DATA = [
    {'name': 'Whitefield', 'area_code': 'WF', 'lat': 12.9698, 'lng': 77.7499, 'description': 'Thriving IT hub with premium apartments and villas.', 'zone': 'EAST'},
    {'name': 'Koramangala', 'area_code': 'KM', 'lat': 12.9352, 'lng': 77.6245, 'description': 'Vibrant startup and cafe culture hub.', 'zone': 'SOUTH'},
    {'name': 'HSR Layout', 'area_code': 'HSR', 'lat': 12.9116, 'lng': 77.6389, 'description': 'Planned township popular with tech professionals.', 'zone': 'SOUTH'},
    {'name': 'Indiranagar', 'area_code': 'IND', 'lat': 12.9719, 'lng': 77.6412, 'description': 'Metro-connected upscale residential and commercial.', 'zone': 'EAST'},
    {'name': 'Electronic City', 'area_code': 'EC', 'lat': 12.8399, 'lng': 77.6770, 'description': 'Dedicated IT zone with affordable housing.', 'zone': 'SOUTH'},
    {'name': 'Bellandur', 'area_code': 'BL', 'lat': 12.9259, 'lng': 77.6762, 'description': 'Growing IT corridor with lake-view apartments.', 'zone': 'EAST'},
    {'name': 'Hebbal', 'area_code': 'HB', 'lat': 13.0358, 'lng': 77.5970, 'description': 'Airport proximity with upcoming premium projects.', 'zone': 'NORTH'},
    {'name': 'Marathahalli', 'area_code': 'MH', 'lat': 12.9591, 'lng': 77.7001, 'description': 'Busy retail and residential hub.', 'zone': 'EAST'},
    {'name': 'JP Nagar', 'area_code': 'JPN', 'lat': 12.9077, 'lng': 77.5906, 'description': 'Well-planned residential area with parks.', 'zone': 'SOUTH'},
    {'name': 'Bannerghatta Road', 'area_code': 'BGR', 'lat': 12.8916, 'lng': 77.5972, 'description': 'Green corridor with spacious villas.', 'zone': 'SOUTH'},
    {'name': 'Yelahanka', 'area_code': 'YL', 'lat': 13.1011, 'lng': 77.5944, 'description': 'North Bengaluru satellite town with planned layouts.', 'zone': 'NORTH'},
    {'name': 'Sarjapur Road', 'area_code': 'SR', 'lat': 12.9077, 'lng': 77.6877, 'description': 'IT corridor with rapid residential development.', 'zone': 'EAST'},
    {'name': 'BTM Layout', 'area_code': 'BTM', 'lat': 12.9165, 'lng': 77.6101, 'description': 'Affordable PG and apartment destination.', 'zone': 'SOUTH'},
    {'name': 'Jayanagar', 'area_code': 'JYN', 'lat': 12.9308, 'lng': 77.5838, 'description': 'Old-city charm with shopping complexes.', 'zone': 'SOUTH'},
    {'name': 'Rajajinagar', 'area_code': 'RJN', 'lat': 12.9915, 'lng': 77.5522, 'description': 'West Bengaluru established residential zone.', 'zone': 'WEST'},
]

AMENITIES_DATA = [
    'Swimming Pool', 'Gym', 'Clubhouse', 'Children\'s Play Area', 'Power Backup',
    'Security', '24/7 Water Supply', 'Parking', 'Garden', 'Jogging Track',
    'Indoor Games Room', 'Library', 'Yoga Deck', 'EV Charging', 'Concierge Service',
    'Rooftop Terrace', 'Smart Home', 'Visitor Parking', 'Cricket Pitch', 'Basketball Court',
]

PROPERTY_TEMPLATES = [
    {
        'title': 'Luxurious 3 BHK Apartment with Pool View',
        'property_type': 'APARTMENT', 'listing_type': 'SALE', 'bedrooms': 3, 'bathrooms': 3,
        'area_sqft': 1800, 'price': 9500000, 'furnishing': 'SEMI_FURNISHED',
        'floor_number': 8, 'total_floors': 15,
        'description': 'Stunning 3 BHK apartment with panoramic city views. Features premium Italian marble flooring, modular kitchen, and a world-class clubhouse. Located in the heart of Whitefield with excellent connectivity to tech parks.',
        'facing': 'East', 'parking': True, 'gated_community': True, 'power_backup': True,
    },
    {
        'title': 'Modern 2 BHK Apartment near Metro Station',
        'property_type': 'APARTMENT', 'listing_type': 'RENT', 'bedrooms': 2, 'bathrooms': 2,
        'area_sqft': 1100, 'monthly_rent': 32000, 'security_deposit': 64000, 'furnishing': 'FULLY_FURNISHED',
        'floor_number': 4, 'total_floors': 10,
        'description': 'Beautifully furnished 2 BHK, walking distance from Indiranagar metro. Fully equipped kitchen, AC in all rooms, fast WiFi included. Ideal for IT professionals.',
        'facing': 'North', 'parking': True, 'gated_community': True, 'power_backup': True, 'pet_friendly': True,
    },
    {
        'title': '4 BHK Independent Villa with Private Garden',
        'property_type': 'VILLA', 'listing_type': 'SALE', 'bedrooms': 4, 'bathrooms': 4,
        'area_sqft': 3200, 'price': 28000000, 'furnishing': 'UNFURNISHED',
        'floor_number': 0, 'total_floors': 2,
        'description': 'Sprawling 4 BHK independent villa in a premium gated community. Featuring a 1200 sq.ft private garden, home theatre room, and servant quarters. Vastu-compliant with RERA certification.',
        'facing': 'North-East', 'parking': True, 'gated_community': True, 'power_backup': True, 'pet_friendly': True,
    },
    {
        'title': '1 BHK Furnished Apartment for Rent',
        'property_type': 'APARTMENT', 'listing_type': 'RENT', 'bedrooms': 1, 'bathrooms': 1,
        'area_sqft': 600, 'monthly_rent': 18000, 'security_deposit': 54000, 'furnishing': 'FULLY_FURNISHED',
        'floor_number': 2, 'total_floors': 6,
        'description': 'Cozy 1 BHK perfect for single professionals. Fully furnished with bed, wardrobe, sofa, and kitchen appliances. Fibre internet ready. Zero brokerage.',
        'facing': 'West', 'parking': False, 'gated_community': False, 'power_backup': True,
    },
    {
        'title': 'Premium 3 BHK Villa in Gated Community',
        'property_type': 'VILLA', 'listing_type': 'RENT', 'bedrooms': 3, 'bathrooms': 3,
        'area_sqft': 2400, 'monthly_rent': 75000, 'security_deposit': 225000, 'furnishing': 'SEMI_FURNISHED',
        'floor_number': 0, 'total_floors': 2,
        'description': 'Elegant villa with dedicated parking for 3 cars, staff quarters, and landscaped garden. Premium clubhouse with 25m pool. Perfect for families.',
        'facing': 'South', 'parking': True, 'gated_community': True, 'power_backup': True, 'pet_friendly': True,
    },
    {
        'title': 'Ready-to-Move 2 BHK Flat Near IT Park',
        'property_type': 'APARTMENT', 'listing_type': 'SALE', 'bedrooms': 2, 'bathrooms': 2,
        'area_sqft': 1200, 'price': 6800000, 'furnishing': 'SEMI_FURNISHED',
        'floor_number': 5, 'total_floors': 12,
        'description': '2 BHK ready to move. 5 minutes from Manyata Tech Park. Vitrified tiles, modular kitchen, 2 covered parking. BBMP approved, RERA registered. Bank loan facilitated.',
        'facing': 'East', 'parking': True, 'gated_community': True, 'power_backup': True,
    },
    {
        'title': 'Spacious 3 BHK Flat with Balcony View',
        'property_type': 'APARTMENT', 'listing_type': 'RENT', 'bedrooms': 3, 'bathrooms': 2,
        'area_sqft': 1600, 'monthly_rent': 45000, 'security_deposit': 90000, 'furnishing': 'SEMI_FURNISHED',
        'floor_number': 7, 'total_floors': 18,
        'description': '3 BHK with stunning views from the 7th floor. Large balcony, modular kitchen, 2 bathrooms + 1 guest. Close to HSR BDA complex. Family-preferred society.',
        'facing': 'North', 'parking': True, 'gated_community': True, 'power_backup': True,
    },
    {
        'title': 'Affordable 2 BHK near Electronic City Phase 2',
        'property_type': 'APARTMENT', 'listing_type': 'SALE', 'bedrooms': 2, 'bathrooms': 2,
        'area_sqft': 1050, 'price': 4500000, 'furnishing': 'UNFURNISHED',
        'floor_number': 3, 'total_floors': 8,
        'description': 'Budget-friendly 2 BHK in a well-maintained society near Electronic City Phase 2. 2-wheeler and 4-wheeler parking. Good rental demand — investment opportunity.',
        'facing': 'South-East', 'parking': True, 'gated_community': True, 'power_backup': False,
    },
    {
        'title': 'Studio Apartment Ideal for Working Professional',
        'property_type': 'APARTMENT', 'listing_type': 'RENT', 'bedrooms': 0, 'bathrooms': 1,
        'area_sqft': 350, 'monthly_rent': 12000, 'security_deposit': 24000, 'furnishing': 'FULLY_FURNISHED',
        'floor_number': 1, 'total_floors': 4,
        'description': 'Compact and smart studio apartment. Kitchenette, wardrobe, AC, cable TV included. Best for solo professionals. Bills included in rent.',
        'facing': 'East', 'parking': False, 'gated_community': False, 'power_backup': False,
    },
    {
        'title': 'Ultra-Luxury 5 BHK Penthouse with Rooftop',
        'property_type': 'APARTMENT', 'listing_type': 'SALE', 'bedrooms': 5, 'bathrooms': 5,
        'area_sqft': 5500, 'price': 85000000, 'furnishing': 'FULLY_FURNISHED',
        'floor_number': 22, 'total_floors': 22,
        'description': 'Ultra-luxury duplex penthouse with private rooftop terrace and jacuzzi. 360-degree city view. Private lift lobby, Italian marble, Miele appliances, Kohler fittings. Concierge service 24/7.',
        'facing': 'All sides', 'parking': True, 'gated_community': True, 'power_backup': True, 'pet_friendly': True,
        'is_featured': True,
    },
    {
        'title': '2 BHK Duplex in Peaceful Residential Area',
        'property_type': 'INDEPENDENT_HOUSE', 'listing_type': 'RENT', 'bedrooms': 2, 'bathrooms': 2,
        'area_sqft': 1300, 'monthly_rent': 28000, 'security_deposit': 56000, 'furnishing': 'SEMI_FURNISHED',
        'floor_number': 0, 'total_floors': 2,
        'description': '2 BHK duplex in a quiet lane. Separate entrance, terrace access, dedicated parking. Walking distance to Jayanagar shopping complex and metro.',
        'facing': 'West', 'parking': True, 'gated_community': False, 'power_backup': False, 'pet_friendly': True,
    },
    {
        'title': 'Office Space with Premium Fit-Out in CBD',
        'property_type': 'COMMERCIAL', 'listing_type': 'RENT', 'bedrooms': 0, 'bathrooms': 3,
        'area_sqft': 3000, 'monthly_rent': 150000, 'security_deposit': 450000, 'furnishing': 'FULLY_FURNISHED',
        'floor_number': 9, 'total_floors': 20,
        'description': '3000 sq.ft premium office space with glass cabin, open workstations, board room, server room, and pantry. CCTV, access control, HVAC included. Grade-A building.',
        'facing': 'North', 'parking': True, 'gated_community': True, 'power_backup': True,
    },
    {
        'title': '3 BHK New Launch Apartment with Metro View',
        'property_type': 'APARTMENT', 'listing_type': 'SALE', 'bedrooms': 3, 'bathrooms': 3,
        'area_sqft': 1750, 'price': 11500000, 'furnishing': 'UNFURNISHED',
        'floor_number': 12, 'total_floors': 24,
        'description': 'Pre-launch price for this stunning 3 BHK directly above metro corridor. RERA registered. OC expected in 18 months. Premium amenities: rooftop infinity pool, sky lounge, concierge.',
        'facing': 'East', 'parking': True, 'gated_community': True, 'power_backup': True,
        'is_featured': True,
    },
    {
        'title': 'Residential Plot 1200 sqft in Prime Location',
        'property_type': 'PLOT', 'listing_type': 'SALE', 'bedrooms': 0, 'bathrooms': 0,
        'area_sqft': 1200, 'price': 8000000, 'furnishing': 'UNFURNISHED',
        'description': '30x40 BBMP-approved BDA-allotted plot in a developing layout. All utilities — electricity, water, roads available. Clear title. Ideal for self-construction.',
        'facing': 'East', 'parking': False, 'gated_community': False, 'power_backup': False,
    },
    {
        'title': 'Spacious PG for Girls near Marathahalli Bridge',
        'property_type': 'PG', 'listing_type': 'RENT', 'bedrooms': 1, 'bathrooms': 1,
        'area_sqft': 180, 'monthly_rent': 9500, 'security_deposit': 9500, 'furnishing': 'FULLY_FURNISHED',
        'description': 'Triple-sharing PG room for girls. Includes 3 meals, WiFi, laundry, RO water. AC rooms available at ₹12,000/month. CCTV security. Biometric entry.',
        'facing': 'North', 'parking': False, 'gated_community': True, 'power_backup': True,
    },
    {
        'title': '4 BHK Villa with Swimming Pool in Sarjapur',
        'property_type': 'VILLA', 'listing_type': 'SALE', 'bedrooms': 4, 'bathrooms': 4,
        'area_sqft': 4000, 'price': 45000000, 'furnishing': 'SEMI_FURNISHED',
        'floor_number': 0, 'total_floors': 3,
        'description': 'Luxurious 4 BHK villa with private 30-foot swimming pool. Home automation, solar panels, rainwater harvesting. 2 servant quarters, 3-car garage. RERA certified.',
        'facing': 'North-East', 'parking': True, 'gated_community': True, 'power_backup': True, 'pet_friendly': True,
        'is_featured': True,
    },
    {
        'title': '1 BHK Apartment near IT Corridor',
        'property_type': 'APARTMENT', 'listing_type': 'RENT', 'bedrooms': 1, 'bathrooms': 1,
        'area_sqft': 650, 'monthly_rent': 20000, 'security_deposit': 40000, 'furnishing': 'SEMI_FURNISHED',
        'floor_number': 3, 'total_floors': 7,
        'description': 'Well-maintained 1 BHK in a residential complex. Modular kitchen, balcony, covered parking. Close to Manyata Tech Park and Kirloskar Business Park.',
        'facing': 'West', 'parking': True, 'gated_community': True, 'power_backup': True,
    },
    {
        'title': '2 BHK Premium Apartment with City View',
        'property_type': 'APARTMENT', 'listing_type': 'SALE', 'bedrooms': 2, 'bathrooms': 2,
        'area_sqft': 1350, 'price': 7500000, 'furnishing': 'SEMI_FURNISHED',
        'floor_number': 14, 'total_floors': 20,
        'description': 'Premium 2 BHK on high floor with magnificent city views. Modern amenities including gym, pool, and kids play area. Walking distance to metro and shopping mall.',
        'facing': 'South', 'parking': True, 'gated_community': True, 'power_backup': True,
        'is_featured': True,
    },
    {
        'title': '3 BHK Independent House with Terrace',
        'property_type': 'INDEPENDENT_HOUSE', 'listing_type': 'SALE', 'bedrooms': 3, 'bathrooms': 3,
        'area_sqft': 2100, 'price': 15000000, 'furnishing': 'UNFURNISHED',
        'floor_number': 0, 'total_floors': 3,
        'description': '3-storey independent house with 700 sq.ft rooftop terrace. Ground floor commercial potential. Separate meters for each floor. Corner plot with 40ft road access.',
        'facing': 'North', 'parking': True, 'gated_community': False, 'power_backup': False,
    },
    {
        'title': 'Budget 2 BHK for Rent with AC & WiFi',
        'property_type': 'APARTMENT', 'listing_type': 'RENT', 'bedrooms': 2, 'bathrooms': 1,
        'area_sqft': 900, 'monthly_rent': 22000, 'security_deposit': 44000, 'furnishing': 'SEMI_FURNISHED',
        'floor_number': 1, 'total_floors': 4,
        'description': 'Budget 2 BHK in a calm residential colony. Includes AC in master bedroom, WiFi broadband, covered parking. Near good schools and hospitals.',
        'facing': 'East', 'parking': True, 'gated_community': False, 'power_backup': False, 'pet_friendly': True,
    },
]

USERS_DATA = [
    {'email': 'admin@demo.com', 'name': 'Ravi Kumar Admin', 'phone': '9900000001', 'role': 'ADMIN', 'is_staff': True, 'is_superuser': True},
    {'email': 'agent@demo.com', 'name': 'Priya Agents', 'phone': '9900000002', 'role': 'AGENT'},
    {'email': 'seller@demo.com', 'name': 'Suresh Sharma Owner', 'phone': '9900000003', 'role': 'SELLER'},
    {'email': 'buyer@demo.com', 'name': 'Ananya Buyer', 'phone': '9900000004', 'role': 'BUYER'},
    {'email': 'tenant@demo.com', 'name': 'Kiran Tenant', 'phone': '9900000005', 'role': 'TENANT'},
]


class Command(BaseCommand):
    help = 'Seed the database with demo data for NammaNest'

    def add_arguments(self, parser):
        parser.add_argument('--flush', action='store_true', help='Clear existing data before seeding')

    def handle(self, *args, **options):
        if options['flush']:
            self.stdout.write('Flushing existing data...')
            Property.objects.all().delete()
            Locality.objects.all().delete()
            User.objects.filter(is_superuser=False).delete()

        self.stdout.write(self.style.SUCCESS('Starting NammaNest seed data...'))

        # 1. Create users
        users = {}
        for ud in USERS_DATA:
            user, created = User.objects.get_or_create(
                email=ud['email'],
                defaults={
                    'name': ud['name'],
                    'phone': ud['phone'],
                    'role': ud['role'],
                    'is_staff': ud.get('is_staff', False),
                    'is_superuser': ud.get('is_superuser', False),
                    'is_active': True,
                    'is_verified': True,
                }
            )
            if created:
                user.set_password(DEMO_PASSWORD)
                user.save()
                self.stdout.write(f'  [OK] Created user: {user.email}')
            else:
                self.stdout.write(f'  [--] Exists: {user.email}')
            users[ud['role']] = user

        # Create agent profile
        agent_user = users.get('AGENT')
        if agent_user:
            AgentProfile.objects.get_or_create(
                user=agent_user,
                defaults={
                    'agency_name': 'Prime Properties Bengaluru',
                    'experience_years': 8,
                    'specialization': 'Residential, Commercial, Luxury',
                    'bio': 'Top-rated real estate agent in Bengaluru with 8+ years of experience.',
                }
            )

        # 2. Create localities
        localities = {}
        for ld in LOCALITIES_DATA:
            try:
                from django.utils.text import slugify
                slug = slugify(ld['name'])
                locality, created = Locality.objects.get_or_create(
                    name=ld['name'],
                    defaults={
                        'slug': slug,
                        'latitude': Decimal(str(ld['lat'])),
                        'longitude': Decimal(str(ld['lng'])),
                        'description': ld['description'],
                        'city': 'Bengaluru',
                        'state': 'Karnataka',
                        'is_active': True,
                    }
                )
                localities[ld['name']] = locality
                if created:
                    self.stdout.write(f'  [OK] Locality: {locality.name}')
            except Exception as e:
                self.stdout.write(self.style.WARNING(f'  [WARN] Locality {ld["name"]}: {e}'))

        # 3. Create amenities
        amenities = {}
        for aname in AMENITIES_DATA:
            a, _ = Amenity.objects.get_or_create(name=aname, defaults={'icon': '*'})
            amenities[aname] = a

        # 4. Create properties
        seller_user = users.get('SELLER')
        locality_list = list(localities.values())
        amenity_list = list(amenities.values())

        if not locality_list:
            self.stdout.write(self.style.ERROR('No localities created! Cannot create properties.'))
            return

        created_count = 0
        for i, pt in enumerate(PROPERTY_TEMPLATES):
            locality = locality_list[i % len(locality_list)]

            # Add small random offset to coordinates
            lat_offset = random.uniform(-0.01, 0.01)
            lng_offset = random.uniform(-0.01, 0.01)

            try:
                from django.utils.text import slugify
                base_slug = slugify(pt['title'])
                # Make slug unique by appending index
                slug = f'{base_slug}-{i}'

                prop_data = {
                    'title': pt['title'],
                    'slug': slug,
                    'description': pt['description'],
                    'property_type': pt['property_type'],
                    'listing_type': pt['listing_type'],
                    'status': 'ACTIVE',
                    'verification_status': 'VERIFIED',
                    'locality': locality,
                    'address': f'#{random.randint(1, 500)}, {locality.name}, Bengaluru',
                    'pincode': '560001',
                    'latitude': Decimal(str(round(float(locality.latitude) + lat_offset, 6))) if locality.latitude else None,
                    'longitude': Decimal(str(round(float(locality.longitude) + lng_offset, 6))) if locality.longitude else None,
                    'bedrooms': pt.get('bedrooms', 0),
                    'bathrooms': pt.get('bathrooms', 1),
                    'area_sqft': pt.get('area_sqft', 1000),
                    'furnishing': pt.get('furnishing', 'UNFURNISHED'),
                    'floor_number': pt.get('floor_number', 1),
                    'total_floors': pt.get('total_floors', 10),
                    'parking': pt.get('parking', False),
                    'parking_count': 1 if pt.get('parking') else 0,
                    'gated_community': pt.get('gated_community', False),
                    'power_backup': pt.get('power_backup', False),
                    'pet_friendly': pt.get('pet_friendly', False),
                    'facing': pt.get('facing', 'East'),
                    'views_count': random.randint(50, 2000),
                    'is_featured': pt.get('is_featured', False),
                    'owner': seller_user,
                }

                # Add price fields based on listing type
                if pt['listing_type'] == 'SALE':
                    prop_data['price'] = Decimal(str(pt.get('price', 5000000)))
                else:
                    prop_data['monthly_rent'] = Decimal(str(pt.get('monthly_rent', 20000)))
                    prop_data['security_deposit'] = Decimal(str(pt.get('security_deposit', 40000)))
                    prop_data['maintenance_charge'] = Decimal(str(random.randint(1000, 5000)))

                prop, created = Property.objects.get_or_create(
                    title=pt['title'],
                    defaults=prop_data
                )

                if created:
                    # Add random amenities
                    selected = random.sample(amenity_list, min(random.randint(3, 8), len(amenity_list)))
                    prop.amenities.set(selected)
                    created_count += 1
                    self.stdout.write(f'  [OK] Property: {prop.title[:55]}')

            except Exception as e:
                self.stdout.write(self.style.WARNING(f'  [WARN] Property "{pt["title"][:40]}": {e}'))

        self.stdout.write('')
        self.stdout.write(self.style.SUCCESS(f'Seed complete!'))
        self.stdout.write(self.style.SUCCESS(f'   Users: {len(USERS_DATA)}'))
        self.stdout.write(self.style.SUCCESS(f'   Localities: {len(locality_list)}'))
        self.stdout.write(self.style.SUCCESS(f'   Amenities: {len(amenity_list)}'))
        self.stdout.write(self.style.SUCCESS(f'   Properties created: {created_count}'))
        self.stdout.write('')
        self.stdout.write('Demo credentials:')
        for ud in USERS_DATA:
            self.stdout.write(f'  {ud["role"].ljust(8)} -> {ud["email"]} / {DEMO_PASSWORD}')
        self.stdout.write('')
        self.stdout.write(f'Admin panel: http://localhost:8000/admin/')
        self.stdout.write(f'API root:    http://localhost:8000/api/')
        self.stdout.write(f'Frontend:    http://localhost:5173/')
