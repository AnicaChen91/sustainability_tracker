# actions/urls.py
from django.urls import path
from .views import (
    SustainabilityActionListCreateView,
    SustainabilityActionDetailView,
    json_data_view
)

urlpatterns = [
    path('actions/', SustainabilityActionListCreateView.as_view(), name='action-list-create'),
    path('actions/<int:pk>/', SustainabilityActionDetailView.as_view(), name='action-detail'),
    path('json-data/', json_data_view, name='json-data'),  # Bonus endpoint to view JSON file
]
