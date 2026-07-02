from fastapi import APIRouter

from app.mock_data import MOCK_INCIDENTS

router = APIRouter()


@router.get("")
def list_incidents() -> list[dict]:
    return MOCK_INCIDENTS
