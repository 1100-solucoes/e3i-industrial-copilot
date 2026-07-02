from pydantic import BaseModel


class IncidentResponse(BaseModel):
    id: int
    machine: str
    sector: str
    severity: str
    status: str
    symptom: str
    created_at: str


class HealthResponse(BaseModel):
    status: str
    service: str
    mode: str
