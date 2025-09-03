# actions/views.py
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.decorators import api_view
from django.http import JsonResponse
from .models import SustainabilityAction
from .serializers import SustainabilityActionSerializer
import json

class SustainabilityActionListCreateView(generics.ListCreateAPIView):
    """
    GET: Retrieve all sustainability actions
    POST: Create a new sustainability action
    """
    queryset = SustainabilityAction.objects.all()
    serializer_class = SustainabilityActionSerializer
    
    def create(self, request, *args, **kwargs):
        """Handle POST requests with proper JSON validation"""
        try:
            # Validate JSON payload
            if not isinstance(request.data, dict):
                return Response(
                    {"error": "Invalid JSON payload"}, 
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            # Check required fields
            required_fields = ['action', 'date', 'points']
            for field in required_fields:
                if field not in request.data:
                    return Response(
                        {"error": f"Missing required field: {field}"}, 
                        status=status.HTTP_400_BAD_REQUEST
                    )
            
            serializer = self.get_serializer(data=request.data)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data, status=status.HTTP_201_CREATED)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
            
        except json.JSONDecodeError:
            return Response(
                {"error": "Invalid JSON format"}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        except Exception as e:
            return Response(
                {"error": f"Server error: {str(e)}"}, 
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

class SustainabilityActionDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    GET: Retrieve a specific action
    PUT/PATCH: Update an existing action
    DELETE: Delete an action
    """
    queryset = SustainabilityAction.objects.all()
    serializer_class = SustainabilityActionSerializer
    
    def update(self, request, *args, **kwargs):
        """Handle PUT/PATCH requests with validation"""
        try:
            partial = kwargs.pop('partial', False)
            instance = self.get_object()
            serializer = self.get_serializer(instance, data=request.data, partial=partial)
            
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
            
        except Exception as e:
            return Response(
                {"error": f"Server error: {str(e)}"}, 
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
    
    def destroy(self, request, *args, **kwargs):
        """Handle DELETE requests"""
        try:
            instance = self.get_object()
            instance.delete()
            return Response(status=status.HTTP_204_NO_CONTENT)
        except Exception as e:
            return Response(
                {"error": f"Server error: {str(e)}"}, 
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

@api_view(['GET'])
def json_data_view(request):
    """Endpoint to view the current JSON file contents"""
    try:
        data = SustainabilityAction.load_from_json()
        return JsonResponse({"json_data": data}, safe=False)
    except Exception as e:
        return JsonResponse({"error": str(e)}, status=500)
