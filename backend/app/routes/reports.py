from fastapi import APIRouter

router = APIRouter()


@router.get("/executive-summary")
def get_executive_summary() -> dict:
    return {
        "period": "mock",
        "summary": "Relatorio simulado para consolidacao futura de falhas, recorrencias e manutencoes.",
    }
