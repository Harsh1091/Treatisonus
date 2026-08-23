"""Regression tests for the public health and enquiry API."""
import os
import uuid

import pytest
import requests


BASE_URL = os.environ.get("REACT_APP_BACKEND_URL")
if not BASE_URL:
    pytest.skip("REACT_APP_BACKEND_URL is required for public API tests", allow_module_level=True)
BASE_URL = BASE_URL.rstrip("/")


def test_api_root_returns_brand_message():
    response = requests.get(f"{BASE_URL}/api/", timeout=15)
    assert response.status_code == 200
    assert response.json() == {"message": "Treatisonus API is ready"}


def test_enquiry_create_returns_id():
    payload = {
        "name": f"TEST Celebration {uuid.uuid4().hex[:8]}",
        "phone": "+919876543210",
        "celebration": "Birthday",
        "date": "2030-05-18",
        "guests": "12",
        "notes": "Please include a chocolate cake",
    }
    response = requests.post(f"{BASE_URL}/api/enquiries", json=payload, timeout=15)
    assert response.status_code == 200
    data = response.json()
    assert data["ok"] is True
    assert isinstance(data["id"], str) and data["id"]


@pytest.mark.parametrize("field", ["name", "phone", "celebration", "date", "guests"])
def test_enquiry_required_fields_are_validated(field):
    payload = {
        "name": "TEST Missing field",
        "phone": "+919876543210",
        "celebration": "Birthday",
        "date": "2030-05-18",
        "guests": "12",
    }
    payload.pop(field)
    response = requests.post(f"{BASE_URL}/api/enquiries", json=payload, timeout=15)
    assert response.status_code == 422