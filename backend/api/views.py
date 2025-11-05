from rest_framework.decorators import api_view
from rest_framework.response import Response


@api_view(['GET'])
def hello_world(request):
    """Simple test endpoint."""
    return Response({
        'message': 'Hello from Django!',
        'status': 'Backend is running'
    })
