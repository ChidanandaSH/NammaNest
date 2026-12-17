from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import FavoriteViewSet, SavedSearchViewSet

router = DefaultRouter()
router.register(r'saved-searches', SavedSearchViewSet, basename='saved-search')
router.register(r'', FavoriteViewSet, basename='favorite')

urlpatterns = [
    path('', include(router.urls)),
]
