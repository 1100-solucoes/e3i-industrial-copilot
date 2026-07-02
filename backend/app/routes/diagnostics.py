from fastapi import APIRouter, HTTPException

from app.mock_data import MOCK_INCIDENTS, utc_now_iso
from app.schemas import DiagnosticMockRequest

router = APIRouter()


def build_mock_diagnostic(symptoms: list[str], failure_type: str | None) -> dict:
    normalized = " ".join(symptoms).lower()

    if "vibracao" in normalized or failure_type == "mecanica":
        causes = ["desalinhamento", "rolamento desgastado", "lubrificacao insuficiente"]
        actions = ["medir vibracao", "inspecionar acoplamento", "verificar temperatura dos mancais"]
        risk_level = "alto" if "temperatura" in normalized else "medio"
    elif "pressao" in normalized or "vazamento" in normalized or failure_type == "hidraulica":
        causes = ["vedacao comprometida", "mangueira danificada", "contaminacao do fluido"]
        actions = ["despressurizar circuito", "inspecionar conexoes", "testar pressao apos reparo"]
        risk_level = "alto"
    elif "eletrica" in normalized or "intermitencia" in normalized or failure_type == "eletrica":
        causes = ["mau contato", "sensor instavel", "falha no inversor de frequencia"]
        actions = ["verificar bornes", "consultar alarmes do inversor", "testar sensores"]
        risk_level = "medio"
    else:
        causes = ["causa nao determinada no mock", "necessidade de inspecao tecnica"]
        actions = ["coletar mais sintomas", "consultar historico do equipamento", "abrir ordem de manutencao"]
        risk_level = "baixo"

    return {
        "generated_at": utc_now_iso(),
        "mode": "mock",
        "disclaimer": "Diagnostico simulado. Nenhum modelo de IA real foi utilizado.",
        "risk_level": risk_level,
        "mock_confidence": 0.78,
        "probable_causes": causes,
        "recommended_actions": actions,
        "requires_shutdown": risk_level == "alto",
        "estimated_repair_time_minutes": 120 if risk_level == "alto" else 60,
    }


@router.post("/mock")
def create_mock_diagnostic(payload: DiagnosticMockRequest) -> dict:
    incident = None
    symptoms = payload.symptoms
    failure_type = payload.failure_type

    if payload.incident_id is not None:
        incident = next((item for item in MOCK_INCIDENTS if item["id"] == payload.incident_id), None)
        if incident is None:
            raise HTTPException(status_code=404, detail="Incidente nao encontrado.")
        symptoms = incident["symptoms"]
        failure_type = incident["failure_type"]

    diagnostic = build_mock_diagnostic(symptoms, failure_type)
    return {
        "incident_id": payload.incident_id,
        "incident": incident,
        "diagnostic": diagnostic,
    }
