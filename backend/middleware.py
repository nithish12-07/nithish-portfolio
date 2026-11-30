from django.conf import settings
from django.http import HttpResponse


class SimpleCorsMiddleware:
    """Adds CORS headers for configured frontend development/production origins."""

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        allowed_origins = getattr(
            settings,
            'CORS_ALLOWED_ORIGINS',
            ['http://localhost:5173', 'http://127.0.0.1:5173'],
        )
        origin = request.headers.get('Origin', '')

        if request.method == 'OPTIONS':
            response = HttpResponse(status=204)
        else:
            response = self.get_response(request)

        if origin in allowed_origins:
            response['Access-Control-Allow-Origin'] = origin
            response['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS'
            response['Access-Control-Allow-Headers'] = 'Content-Type, Authorization, X-CSRFToken'
            response['Vary'] = 'Origin'

        return response
