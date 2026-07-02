from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import initialize_database
from app.routes import diagnostics, incidents, knowledge_base, maintenance_orders, recurrence, reports

app = FastAPI(
    title="E3I Industrial Copilot API",
    version="0.1.0",
    description="API academica para suporte a diagnostico e manutencao industrial com dados mockados.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(incidents.router, prefix="/api/incidents", tags=["incidents"])
app.include_router(diagnostics.router, prefix="/api/diagnostics", tags=["diagnostics"])
app.include_router(recurrence.router, prefix="/api/recurrence", tags=["recurrence"])
app.include_router(maintenance_orders.router, prefix="/api/maintenance-orders", tags=["maintenance-orders"])
app.include_router(reports.router, prefix="/api/reports", tags=["reports"])
app.include_router(knowledge_base.router, prefix="/api/knowledge-base", tags=["knowledge-base"])


@app.on_event("startup")
def startup_event() -> None:
    initialize_database()


@app.get("/api/health")
def health_check() -> dict[str, str]:
    return {
        "status": "ok",
        "service": "E3I Industrial Copilot API",
        "mode": "mocked-ai-placeholders",
    }


@app.get("/")
def root() -> dict[str, str]:
    return {"message": "E3I Industrial Copilot API", "health": "/api/health"}
