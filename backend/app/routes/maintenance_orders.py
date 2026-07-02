from fastapi import APIRouter

router = APIRouter()


@router.get("")
def list_maintenance_orders() -> list[dict]:
    return [
        {
            "id": 1,
            "machine": "Bomba Hidraulica BH-07",
            "priority": "alta",
            "status": "planejada",
            "team": "Manutencao mecanica",
        }
    ]
