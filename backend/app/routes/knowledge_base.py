from fastapi import APIRouter

from app.mock_data import MOCK_KNOWLEDGE_BASE

router = APIRouter()


@router.get("")
def list_knowledge_articles() -> list[dict]:
    return MOCK_KNOWLEDGE_BASE
