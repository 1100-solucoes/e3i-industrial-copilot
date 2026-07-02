from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    status: str
    service: str
    mode: str


class IncidentCreate(BaseModel):
    equipment_id: int = Field(..., examples=[1])
    sector: str = Field(..., examples=["Utilidades"])
    failure_type: str = Field(..., examples=["mecanica"])
    severity: str = Field(..., examples=["alta"])
    symptoms: list[str] = Field(..., examples=[["vibracao anormal", "aumento de temperatura"]])
    description: str = Field(..., examples=["Vibracao acima do padrao no mancal do compressor."])
    reported_by: str = Field(..., examples=["Ana Ribeiro"])
    downtime_minutes: int = Field(default=0, ge=0, examples=[60])
    production_impact: str = Field(default="impacto em avaliacao", examples=["risco de parada da linha"])


class IncidentResponse(BaseModel):
    id: int
    equipment_id: int
    equipment_code: str
    equipment_name: str
    sector: str
    failure_type: str
    severity: str
    status: str
    symptoms: list[str]
    description: str
    reported_by: str
    downtime_minutes: int
    production_impact: str
    created_at: str
    updated_at: str


class DiagnosticMockRequest(BaseModel):
    incident_id: int | None = Field(default=None, examples=[1])
    symptoms: list[str] = Field(default_factory=list, examples=[["vibracao anormal", "ruido metalico"]])
    failure_type: str | None = Field(default=None, examples=["mecanica"])


class MaintenanceOrderMockRequest(BaseModel):
    incident_id: int = Field(..., examples=[1])
    requested_by: str = Field(default="Sistema E3I", examples=["Ana Ribeiro"])
