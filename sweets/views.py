from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Sweet
from .serializers import SweetSerializer
from rest_framework import status

@api_view(['GET', 'POST'])
def sweet_list_create(request):
    if request.method == 'GET':
        sweets = Sweet.objects.all()

        # 🔍 SEARCH LOGIC (ADDED)
        name = request.query_params.get('name')
        price = request.query_params.get('price')

        if name:
            sweets = sweets.filter(name__icontains=name)

        if price:
            sweets = sweets.filter(price=price)

        serializer = SweetSerializer(sweets, many=True)
        return Response(serializer.data)

    if request.method == 'POST':
        serializer = SweetSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# @api_view(['GET', 'POST'])
# def sweet_list_create(request):
#     if request.method == 'GET':
#         sweets = Sweet.objects.all()
#         name = request.query_params.get('name')
#         price = request.query_params.get('price')
#         if name:
#             sweets = sweets.filter(name__icontains=name)
#         if price:
#             sweets = sweets.filter(price=price)
#         serializer = SweetSerializer(sweets, many=True)
#         return Response(serializer.data)
#     if request.method == 'POST':
#         serializer = SweetSerializer(data=request.data)
#         if serializer.is_valid():
#             serializer.save()
#             return Response(serializer.data,status=status.HTTP_201_CREATED)
#         return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        
@api_view(['POST'])
def purchase_sweet(request, id):
    sweet = Sweet.objects.get(id=id)
    qty = int(request.data["quantity"])
    if sweet.quantity<qty:
        return Response({"error":"Insufficient stock"}, status=400)
    sweet.quantity -= qty
    sweet.save()
    return Response({"message": "Purchased"})

@api_view(['POST'])
def restock_sweet(request, id):
    sweet = Sweet.objects.get(id=id)
    sweet.quantity += int(request.data["quantity"])
    sweet.save()
    return Response({"message": "Restocked"})

@api_view(['GET', 'PUT', 'PATCH', 'DELETE'])
def sweet_detail(request, id):
    try:
        sweet = Sweet.objects.get(id=id)
    except Sweet.DoesNotExist:
        return Response({"error": "Sweet not found"}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        serializer = SweetSerializer(sweet)
        return Response(serializer.data)

    if request.method == 'PUT':
        serializer = SweetSerializer(sweet, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    if request.method == 'PATCH':
        serializer = SweetSerializer(sweet, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    if request.method == 'DELETE':
        sweet.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

@api_view(['GET'])
def search_sweets(request):
    name = request.query_params.get('name')
    price = request.query_params.get('price')

    sweets = Sweet.objects.all()

    if name:
        sweets = sweets.filter(name__icontains=name)

    if price:
        sweets = sweets.filter(price=price)

    serializer = SweetSerializer(sweets, many=True)
    return Response(serializer.data)
