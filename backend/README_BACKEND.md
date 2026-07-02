# Backend - E3I Industrial Copilot

API FastAPI academica para suporte a diagnostico e manutencao industrial.

## Regras

- Nao integra LLM ou API externa de IA.
- Funcionalidades de IA sao representadas por mocks/placeholders.
- Banco local SQLite preparado em `e3i_industrial_copilot.sqlite3`.

## Execucao

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Health check:

```text
http://127.0.0.1:8000/api/health
```
