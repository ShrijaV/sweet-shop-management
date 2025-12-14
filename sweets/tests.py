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

        def test_admin_can_delete_sweet(self):
            sweet = Sweet.objects.create(
                name="Kaju Katli",
                price=50,
                quantity=10
            )

            response = self.client.delete(f"/api/sweets/{sweet.id}/")

            self.assertEqual(response.status_code, 204)
            self.assertEqual(Sweet.objects.count(), 0)

        def test_admin_can_update_sweet_details(self):
            sweet = Sweet.objects.create(
                name="Rasgulla",
                price=20,
                quantity=30
            )

            updated_data = {
                "name": "Rasgulla Special",
                "price": 25,
                "quantity": 40
            }

            response = self.client.put(
                f"/api/sweets/{sweet.id}/",
                updated_data,
                format="json"
            )

            self.assertEqual(response.status_code, 200)

            sweet.refresh_from_db()
            self.assertEqual(sweet.name, "Rasgulla Special")
            self.assertEqual(sweet.price, 25)
            self.assertEqual(sweet.quantity, 40)

        def test_search_sweet_by_name(self):
            Sweet.objects.create(name="Kaju Katli", price=50, quantity=10)
            Sweet.objects.create(name="Ladoo", price=30, quantity=20)

            response = self.client.get("/api/sweets/search/?name=kaju")

            self.assertEqual(response.status_code, 200)
            self.assertEqual(len(response.data), 1)
            self.assertEqual(response.data[0]["name"], "Kaju Katli")




