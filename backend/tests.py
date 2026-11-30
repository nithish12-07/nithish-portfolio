from django.test import TestCase
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient

from .models import ContactMessage


class ContactApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_health_endpoint(self):
        response = self.client.get(reverse('api-health'))
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['status'], 'ok')

    def test_valid_contact_submission(self):
        payload = {
            'full_name': 'Jane Recruiter',
            'email': 'jane@example.com',
            'subject': 'Internship Opportunity',
            'message': 'Hi Nithish, we would love to discuss an AI engineering internship.',
        }
        response = self.client.post(reverse('api-contact'), payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(response.data['success'])
        self.assertEqual(ContactMessage.objects.count(), 1)

    def test_invalid_email_rejected(self):
        payload = {
            'full_name': 'Jane Recruiter',
            'email': 'not-an-email',
            'subject': 'Hello',
            'message': 'This is a sufficiently long test message.',
        }
        response = self.client.post(reverse('api-contact'), payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertFalse(response.data['success'])
        self.assertIn('email', response.data['errors'])
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_missing_fields_rejected(self):
        response = self.client.post(reverse('api-contact'), {}, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertFalse(response.data['success'])
        self.assertEqual(ContactMessage.objects.count(), 0)
