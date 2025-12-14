# sweets/tests.py
from rest_framework.test import APITestCase
from django.urls import reverse
from .models import Sweet

class SweetTests(APITestCase):

    def test_admin_can_add_sweet(self):
        data = {
            "name": "Ladoo",
            "price": 10,
            "quantity": 50
        }
        response = self.client.post("/api/sweets/", data)
        self.assertEqual(response.status_code, 201)

        def test_customer_can_view_sweets(self):
            response = self.client.get("/api/sweets/")
            self.assertEqual(response.status_code, 200)
        
        def test_purchase_reduces_quantity(self):
            sweet = Sweet.objects.create(name="Barfi", price=20, quantity=10)
            response = self.client.post(f"/api/sweets/{sweet.id}/purchase/", {"quantity": 2})
            sweet.refresh_from_db()
            self.assertEqual(sweet.quantity, 8)
        
        def test_admin_can_restock(self):
            sweet = Sweet.objects.create(name="Jalebi", price=15, quantity=5)
            self.client.post(f"/api/sweets/{sweet.id}/restock/", {"quantity": 10})
            sweet.refresh_from_db()
            self.assertEqual(sweet.quantity, 15)



