# Backend - E3I Industrial Copilot

API FastAPI academica para suporte a diagnostico e manutencao industrial.

## Regras

- Nao integra LLM ou API externa de IA.
- Funcionalidades de IA sao representadas por mocks/placeholders.
- Nenhuma chave de API e necessaria.
- Nenhum servico externo e chamado em runtime.
- Banco local SQLite preparado em `e3i_industrial_copilot.sqlite3`.

## Execucao

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Swagger:

```text
http://127.0.0.1:8000/docs
```

## Endpoints principais

- `GET /api/health`
- `GET /api/dashboard`
- `GET /api/incidents`
- `POST /api/incidents`
- `GET /api/incidents/{incident_id}`
- `POST /api/diagnostics/mock`
- `GET /api/recurrence/groups`
- `POST /api/maintenance-orders/mock`
- `GET /api/reports/executive/{incident_id}`
- `GET /api/knowledge-base`

## Exemplo de diagnostico mockado

```json
{
  "incident_id": 1
}
```

## Exemplo de ordem de manutencao mockada

```json
{
  "incident_id": 1,
  "requested_by": "Ana Ribeiro"
}
```
