from fastapi import APIRouter

router = APIRouter()


@router.get("/mock")
def get_mock_diagnostic() -> dict:
    return {
        "disclaimer": "Diagnostico simulado. Nenhum modelo de IA real foi utilizado.",
        "probable_causes": ["desalinhamento", "rolamento desgastado", "lubrificacao insuficiente"],
        "recommended_actions": ["inspecionar rolamentos", "verificar alinhamento", "avaliar temperatura operacional"],
        "confidence": "simulada",
    }
