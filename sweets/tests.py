# sweets/tests.py
from rest_framework.test import APITestCase
from django.urls import reverse

class SweetTests(APITestCase):

    def test_admin_can_add_sweet(self):
        data = {
            "name": "Ladoo",
            "price": 10,
            "quantity": 50
        }
        response = self.client.post("/api/sweets/", data)
        self.assertEqual(response.status_code, 201)
