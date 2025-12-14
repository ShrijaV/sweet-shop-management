from django.urls import path
from .views import sweet_list_create

urlpatterns = [
    path("sweets/", sweet_list_create),
]
