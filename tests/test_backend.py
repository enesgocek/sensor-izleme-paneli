import pytest
import json
import csv
import os
from fastapi.testclient import TestClient
from api import app
from simulator import load_grouped_telemetry

client = TestClient(app)

def test_api_health_endpoint():
    """Test health check endpoint for 24/7 monitoring."""
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert "status" in data
    assert data["status"] in ["ok", "uyari", "hata"]

def test_api_live_data_structure():
    """Test live data API response schema."""
    response = client.get("/api/canli-veri")
    assert response.status_code == 200
    data = response.json()
    assert "veriler" in data
    assert isinstance(data["veriler"], list)

def test_csv_telemetry_schema():
    """Test PdM_telemetry.csv format and required columns."""
    csv_file = "PdM_telemetry.csv"
    assert os.path.exists(csv_file), f"{csv_file} must exist"
    
    with open(csv_file, mode='r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        first_row = next(reader)
        required_keys = ['datetime', 'machineID', 'volt', 'rotate', 'pressure', 'vibration']
        for key in required_keys:
            assert key in first_row, f"Missing required column {key} in CSV"
            
        # Validate data types
        assert int(first_row['machineID']) > 0
        assert float(first_row['vibration']) >= 0.0
        assert float(first_row['pressure']) >= 0.0

def test_grouped_telemetry_simulation():
    """Test grouped telemetry loading for concurrent factory simulation."""
    batches = load_grouped_telemetry()
    assert len(batches) > 0, "Grouped batches must not be empty"
    first_timestamp, first_batch = batches[0]
    assert isinstance(first_timestamp, str)
    assert len(first_batch) > 0, "Timestamp batch must contain machine payloads"
    assert "machineID" in first_batch[0]
    assert "vibration" in first_batch[0]

def test_risk_rule_logic():
    """Test predictive maintenance risk categorization rule logic."""
    def evaluate_risk(vibration, pressure):
        if vibration > 50 or pressure > 115:
            return "YUKSEK RISK (KIRMIZI)"
        elif vibration > 45 or pressure > 105:
            return "UYARI (SARI)"
        return "SAĞLIKLI (YEŞİL)"

    # Test cases
    assert evaluate_risk(55.0, 100.0) == "YUKSEK RISK (KIRMIZI)"
    assert evaluate_risk(30.0, 120.0) == "YUKSEK RISK (KIRMIZI)"
    assert evaluate_risk(48.0, 100.0) == "UYARI (SARI)"
    assert evaluate_risk(30.0, 108.0) == "UYARI (SARI)"
    assert evaluate_risk(35.0, 95.0) == "SAĞLIKLI (YEŞİL)"
