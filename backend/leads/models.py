from django.db import models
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
