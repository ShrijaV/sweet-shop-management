from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Sweet
from .serializers import SweetSerializer

@api_view(['GET', 'POST'])
def sweet_list_create(request):
    if request.method == 'GET':
        sweets = Sweet.objects.all()
        serializer = SweetSerializer(sweets, many=True)
        return Response(serializer.data)
    if request.method == 'POST':
        serializer = SweetSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data,status=201)
        
@api_view(['POST'])
def purchase_sweet(request, id):
    sweet = Sweet.objects.get(id=id)
    qty = int(request.data["quantity"])
    sweet.quantity -= qty
    sweet.save()
    return Response({"message": "Purchased"})

@api_view(['POST'])
def restock_sweet(request, id):
    sweet = Sweet.objects.get(id=id)
    sweet.quantity += int(request.data["quantity"])
    sweet.save()
    return Response({"message": "Restocked"})


