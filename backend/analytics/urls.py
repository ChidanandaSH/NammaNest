from django.urls import path
from .views import SellerAnalyticsView, AgentAnalyticsView

urlpatterns = [
    path('seller/', SellerAnalyticsView.as_view(), name='seller-analytics'),
    path('agent/', AgentAnalyticsView.as_view(), name='agent-analytics'),
]
