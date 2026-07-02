from fastapi import APIRouter, HTTPException

from app.mock_data import MOCK_INCIDENTS, MOCK_RECURRENCE_GROUPS, utc_now_iso

router = APIRouter()


@router.get("/executive/{incident_id}")
def get_executive_report(incident_id: int) -> dict:
    incident = next((item for item in MOCK_INCIDENTS if item["id"] == incident_id), None)
    if incident is None:
        raise HTTPException(status_code=404, detail="Incidente nao encontrado.")

    related_recurrence = [
        group for group in MOCK_RECURRENCE_GROUPS if group["equipment_code"] == incident["equipment_code"]
    ]

    return {
        "report_id": f"EXEC-{incident_id:04d}",
        "generated_at": utc_now_iso(),
        "mode": "mock",
        "disclaimer": "Relatorio executivo simulado. Nenhum modelo de IA real foi utilizado.",
        "incident": incident,
        "executive_summary": (
            f"O incidente no equipamento {incident['equipment_name']} apresenta severidade {incident['severity']} "
            f"e impacto produtivo descrito como: {incident['production_impact']}."
        ),
        "operational_impact": {
            "downtime_minutes": incident["downtime_minutes"],
            "sector": incident["sector"],
            "status": incident["status"],
        },
        "recurrence_context": related_recurrence,
        "recommendations": [
            "priorizar avaliacao de seguranca",
            "validar recorrencia no historico do equipamento",
            "gerar ordem de manutencao quando aplicavel",
        ],
    }
