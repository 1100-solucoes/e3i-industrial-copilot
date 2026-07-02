# E3I Industrial Copilot

Aplicacao academica de suporte a diagnostico e gestao de manutencao industrial.

## Stack

- Backend: FastAPI
- Frontend: React + Vite
- Banco local: SQLite
- API: REST

## Regra central

Este projeto nao integra nenhum modelo real de IA, LLM, API externa de IA, LangChain ou tecnologia equivalente. Funcionalidades associadas a IA generativa serao representadas por mocks/placeholders.

## Execucao inicial

Backend:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Frontend:

```powershell
cd frontend
npm install
npm run dev
```

Health check:

```text
http://127.0.0.1:8000/api/health
```
