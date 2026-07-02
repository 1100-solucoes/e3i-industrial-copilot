from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import initialize_database
from app.mock_data import MOCK_EQUIPMENT, MOCK_INCIDENTS, MOCK_MAINTENANCE_ORDERS, MOCK_RECURRENCE_GROUPS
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
        "docs": "/docs",
    }


@app.get("/api/dashboard")
def get_dashboard() -> dict:
    open_incidents = [item for item in MOCK_INCIDENTS if item["status"] != "resolvida"]
    critical_incidents = [item for item in MOCK_INCIDENTS if item["severity"] in ["alta", "critica"]]
    downtime_total = sum(item["downtime_minutes"] for item in MOCK_INCIDENTS)

    return {
        "kpis": {
            "equipment_total": len(MOCK_EQUIPMENT),
            "open_incidents": len(open_incidents),
            "critical_incidents": len(critical_incidents),
            "recurrence_groups": len(MOCK_RECURRENCE_GROUPS),
            "maintenance_orders": len(MOCK_MAINTENANCE_ORDERS),
            "downtime_total_minutes": downtime_total,
        },
        "equipment_status": MOCK_EQUIPMENT,
        "latest_incidents": sorted(MOCK_INCIDENTS, key=lambda item: item["created_at"], reverse=True)[:5],
        "critical_incidents": critical_incidents,
        "notice": "Dados simulados para avaliacao academica. Nenhum servico externo ou IA real foi utilizado.",
    }


@app.get("/")
def root() -> dict[str, str]:
    return {"message": "E3I Industrial Copilot API", "health": "/api/health", "swagger": "/docs"}
