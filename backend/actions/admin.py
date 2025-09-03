# actions/admin.py
from django.contrib import admin
from .models import SustainabilityAction

@admin.register(SustainabilityAction)
class SustainabilityActionAdmin(admin.ModelAdmin):
    """Admin interface for SustainabilityAction"""
    list_display = ['id', 'action', 'date', 'points']
    list_filter = ['date', 'points']
    search_fields = ['action']
    ordering = ['-date', '-id']



