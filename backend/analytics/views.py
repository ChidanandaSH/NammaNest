from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions, status
from django.utils import timezone
from datetime import timedelta
from properties.models import Property
from accounts.models import User
from inquiries.models import Inquiry
from leads.models import Lead
from visits.models import SiteVisit
from reports.models import Report

class SellerAnalyticsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, *args, **kwargs):
        properties = Property.objects.filter(owner=request.user)
        total_properties = properties.count()
        active_properties = properties.filter(status='ACTIVE').count()
        total_views = sum(p.views_count for p in properties)
        total_enquiries = Inquiry.objects.filter(property__owner=request.user).count()

        return Response({
            'total_properties': total_properties,
            'active_properties': active_properties,
            'total_views': total_views,
            'total_enquiries': total_enquiries,
        })

class AgentAnalyticsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, *args, **kwargs):
        leads = Lead.objects.filter(agent=request.user)
        total_leads = leads.count()
        new_leads = leads.filter(status='NEW').count()
        visits_scheduled = SiteVisit.objects.filter(agent=request.user, status__in=['PENDING', 'CONFIRMED']).count()
        closed_deals = leads.filter(status='CLOSED').count()

        return Response({
            'total_leads': total_leads,
            'new_leads': new_leads,
            'visits_scheduled': visits_scheduled,
            'closed_deals': closed_deals,
        })

class AdminAnalyticsView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def get(self, request, *args, **kwargs):
        now = timezone.now()
        thirty_days_ago = now - timedelta(days=30)

        total_users = User.objects.count()
        total_properties = Property.objects.count()
        active_properties = Property.objects.filter(status='ACTIVE').count()
        pending_properties = Property.objects.filter(status='PENDING_REVIEW').count()
        verified_properties = Property.objects.filter(verification_status='VERIFIED').count()
        total_agents = User.objects.filter(role='AGENT').count()
        open_reports = Report.objects.filter(status='PENDING').count()
        new_users_30d = User.objects.filter(created_at__gte=thirty_days_ago).count()

        return Response({
            'total_users': total_users,
            'total_properties': total_properties,
            'active_properties': active_properties,
            'pending_properties': pending_properties,
            'verified_properties': verified_properties,
            'total_agents': total_agents,
            'open_reports': open_reports,
            'new_users_30d': new_users_30d,
        })
