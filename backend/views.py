import logging

from django.conf import settings
from django.core.mail import send_mail
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.views import APIView

from .serializers import ContactMessageSerializer

logger = logging.getLogger(__name__)


@api_view(['GET'])
def health_check(request):
    """Lightweight health endpoint so the frontend can verify backend availability."""
    return Response({'status': 'ok', 'service': 'nithish-portfolio-api'})


class ContactMessageCreateView(APIView):
    """Accepts, validates, persists, and notifies on contact form submissions."""

    def post(self, request):
        serializer = ContactMessageSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(
                {
                    'success': False,
                    'message': 'Please check the highlighted fields and try again.',
                    'errors': serializer.errors,
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        contact_msg = serializer.save()

        # Send email notification if an email backend is configured; persistence already succeeded.
        recipient = getattr(settings, 'PORTFOLIO_CONTACT_EMAIL', 'sflowersnraja@gmail.com')
        from_email = getattr(settings, 'DEFAULT_FROM_EMAIL', 'noreply@nithishportfolio.local')
        email_sent = False
        try:
            send_mail(
                subject=f'[Portfolio Contact] {contact_msg.subject}',
                message=(
                    f'From: {contact_msg.full_name} <{contact_msg.email}>\n'
                    f'Subject: {contact_msg.subject}\n\n'
                    f'{contact_msg.message}'
                ),
                from_email=from_email,
                recipient_list=[recipient],
                fail_silently=False,
            )
            email_sent = True
        except Exception as exc:
            logger.warning('Contact message #%s saved, but email dispatch failed: %s', contact_msg.id, exc)

        return Response(
            {
                'success': True,
                'message': 'Thank you for reaching out! Your message has been received.',
                'id': contact_msg.id,
                'email_dispatched': email_sent,
            },
            status=status.HTTP_201_CREATED,
        )
