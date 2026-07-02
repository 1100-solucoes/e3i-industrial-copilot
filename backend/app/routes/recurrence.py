from fastapi import APIRouter

router = APIRouter()


@router.get("/summary")
def get_recurrence_summary() -> dict:
    return {
        "mode": "mock",
        "top_machine": "Bomba Hidraulica BH-07",
        "top_failure_type": "hidraulica",
        "occurrences_last_30_days": 4,
    }
