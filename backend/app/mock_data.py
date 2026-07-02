MOCK_INCIDENTS = [
    {
        "id": 1,
        "machine": "Compressor CP-300",
        "sector": "Utilidades",
        "severity": "alta",
        "status": "em diagnostico",
        "symptom": "vibracao anormal e aumento de temperatura",
        "created_at": "2026-07-02T09:20:00",
    },
    {
        "id": 2,
        "machine": "Bomba Hidraulica BH-07",
        "sector": "Prensas",
        "severity": "critica",
        "status": "aberta",
        "symptom": "perda de pressao e vazamento de oleo",
        "created_at": "2026-07-01T15:45:00",
    },
]

MOCK_KNOWLEDGE_BASE = [
    {
        "id": 1,
        "title": "Diagnostico de vibracao em motores industriais",
        "category": "mecanica",
        "summary": "Verificar alinhamento, rolamentos, base de fixacao e historico de lubrificacao.",
    },
    {
        "id": 2,
        "title": "Falhas comuns em sistemas hidraulicos",
        "category": "hidraulica",
        "summary": "Avaliar vedacoes, mangueiras, pressao de trabalho e contaminacao do fluido.",
    },
]
