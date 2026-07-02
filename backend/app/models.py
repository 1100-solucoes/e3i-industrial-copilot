from dataclasses import dataclass


@dataclass
class Incident:
    id: int
    machine: str
    sector: str
    severity: str
    status: str
    symptom: str
    created_at: str
