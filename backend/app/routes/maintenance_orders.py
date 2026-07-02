from fastapi import APIRouter, HTTPException, status

from app.mock_data import MOCK_INCIDENTS, MOCK_MAINTENANCE_ORDERS, get_next_id, utc_now_iso
from app.schemas import MaintenanceOrderMockRequest

router = APIRouter()


@router.get("")
def list_maintenance_orders() -> dict:
    return {"total": len(MOCK_MAINTENANCE_ORDERS), "orders": MOCK_MAINTENANCE_ORDERS}


@router.post("/mock", status_code=status.HTTP_201_CREATED)
def create_mock_maintenance_order(payload: MaintenanceOrderMockRequest) -> dict:
    incident = next((item for item in MOCK_INCIDENTS if item["id"] == payload.incident_id), None)
    if incident is None:
        raise HTTPException(status_code=404, detail="Incidente nao encontrado.")

    is_high_risk = incident["severity"] in ["alta", "critica"]
    order = {
        "id": get_next_id(MOCK_MAINTENANCE_ORDERS),
        "incident_id": incident["id"],
        "equipment_code": incident["equipment_code"],
        "equipment_name": incident["equipment_name"],
        "priority": "alta" if is_high_risk else "media",
        "status": "gerada",
        "assigned_team": f"Manutencao {incident['failure_type']}",
        "tasks": [
            "bloquear e sinalizar equipamento",
            "confirmar sintomas informados",
            "executar inspecao direcionada",
            "registrar causa raiz preliminar",
        ],
        "required_parts": ["kit de inspecao", "instrumentos de medicao"],
        "estimated_time_minutes": 150 if is_high_risk else 90,
        "safety_notes": ["seguir procedimento de bloqueio e etiquetagem", "validar energia zero antes da intervencao"],
        "requested_by": payload.requested_by,
        "created_at": utc_now_iso(),
        "disclaimer": "Ordem simulada gerada por regras mockadas, sem IA real.",
    }
    MOCK_MAINTENANCE_ORDERS.append(order)
    return {"order": order}
