from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Sweet
from .serializers import SweetSerializer

@api_view(['POST'])
def sweet_list_create(request):
    serializer = SweetSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)
