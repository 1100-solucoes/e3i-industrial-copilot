from fastapi import APIRouter, HTTPException, status

from app.mock_data import MOCK_EQUIPMENT, MOCK_INCIDENTS, get_next_id, utc_now_iso
from app.schemas import IncidentCreate, IncidentResponse

router = APIRouter()


@router.get("", response_model=list[IncidentResponse])
def list_incidents() -> list[dict]:
    return MOCK_INCIDENTS


@router.post("", response_model=IncidentResponse, status_code=status.HTTP_201_CREATED)
def create_incident(payload: IncidentCreate) -> dict:
    equipment = next((item for item in MOCK_EQUIPMENT if item["id"] == payload.equipment_id), None)
    if equipment is None:
        raise HTTPException(status_code=404, detail="Equipamento nao encontrado.")

    now = utc_now_iso()
    incident = {
        "id": get_next_id(MOCK_INCIDENTS),
        "equipment_id": equipment["id"],
        "equipment_code": equipment["code"],
        "equipment_name": equipment["name"],
        "sector": payload.sector,
        "failure_type": payload.failure_type,
        "severity": payload.severity,
        "status": "aberta",
        "symptoms": payload.symptoms,
        "description": payload.description,
        "reported_by": payload.reported_by,
        "downtime_minutes": payload.downtime_minutes,
        "production_impact": payload.production_impact,
        "created_at": now,
        "updated_at": now,
    }
    MOCK_INCIDENTS.append(incident)
    return incident


@router.get("/{incident_id}", response_model=IncidentResponse)
def get_incident(incident_id: int) -> dict:
    incident = next((item for item in MOCK_INCIDENTS if item["id"] == incident_id), None)
    if incident is None:
        raise HTTPException(status_code=404, detail="Incidente nao encontrado.")
    return incident
