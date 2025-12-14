from django.urls import path
from .views import sweet_list_create,purchase_sweet,restock_sweet,sweet_detail,search_sweets

urlpatterns = [
    path("sweets/", sweet_list_create),
    path("sweets/<int:id>/purchase/",purchase_sweet),
    path("sweets/<int:id>/restock/",restock_sweet),
    path("sweets/<int:id>/", sweet_detail),
    path("sweets/search/",search_sweets),
]
