# actions/serializers.py
from rest_framework import serializers
from .models import SustainabilityAction

class SustainabilityActionSerializer(serializers.ModelSerializer):
    """Serializer for SustainabilityAction model with validation"""
    
    class Meta:
        model = SustainabilityAction
        fields = ['id', 'action', 'date', 'points']
    
    def validate_action(self, value):
        """Validate action field"""
        if not value or not value.strip():
            raise serializers.ValidationError("Action description cannot be empty.")
        return value.strip()
    
    def validate_points(self, value):
        """Validate points field"""
        if value < 0:
            raise serializers.ValidationError("Points cannot be negative.")
        return value
    
    def validate_date(self, value):
        """Validate date field"""
        from datetime import date
        if value > date.today():
            raise serializers.ValidationError("Date cannot be in the future.")
        return value

