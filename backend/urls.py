from django.urls import path

from .views import ContactMessageCreateView, health_check

urlpatterns = [
    path('health/', health_check, name='api-health'),
    path('contact/', ContactMessageCreateView.as_view(), name='api-contact'),
]
