from fastapi import APIRouter

from app.mock_data import MOCK_RECURRENCE_GROUPS

router = APIRouter()


@router.get("/groups")
def list_recurrence_groups() -> dict:
    return {
        "total_groups": len(MOCK_RECURRENCE_GROUPS),
        "analysis_mode": "mocked-rule-based",
        "groups": MOCK_RECURRENCE_GROUPS,
    }
