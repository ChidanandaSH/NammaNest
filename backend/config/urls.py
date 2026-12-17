from django.contrib import admin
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
    path('api/admin/', include('accounts.admin_urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
