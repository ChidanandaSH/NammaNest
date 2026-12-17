from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ReviewViewSet, AgentDirectoryViewSet

router = DefaultRouter()
router.register(r'agents', AgentDirectoryViewSet, basename='agent-directory')
router.register(r'', ReviewViewSet, basename='review')

urlpatterns = [
    path('', include(router.urls)),
]
