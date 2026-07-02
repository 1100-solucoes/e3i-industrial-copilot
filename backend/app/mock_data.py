from datetime import datetime

MOCK_EQUIPMENT = [
    {
        "id": 1,
        "code": "CP-300",
        "name": "Compressor CP-300",
        "sector": "Utilidades",
        "manufacturer": "Atlas Copco",
        "model": "GA-75",
        "criticality": "alta",
        "status": "em alerta",
    },
    {
        "id": 2,
        "code": "BH-07",
        "name": "Bomba Hidraulica BH-07",
        "sector": "Prensas",
        "manufacturer": "Rexroth",
        "model": "A10VSO",
        "criticality": "critica",
        "status": "parada parcial",
    },
    {
        "id": 3,
        "code": "TR-12",
        "name": "Esteira Transportadora TR-12",
        "sector": "Envase",
        "manufacturer": "SEW Eurodrive",
        "model": "Movimot 2.2kW",
        "criticality": "media",
        "status": "operacional",
    },
    {
        "id": 4,
        "code": "MP-02",
        "name": "Motor Principal MP-02",
        "sector": "Mistura",
        "manufacturer": "WEG",
        "model": "W22 150CV",
        "criticality": "alta",
        "status": "operacional",
    },
]

MOCK_TECHNICIANS = [
    {"id": 1, "name": "Ana Ribeiro", "specialty": "mecanica"},
    {"id": 2, "name": "Carlos Mendes", "specialty": "eletrica"},
    {"id": 3, "name": "Marina Costa", "specialty": "hidraulica"},
]

MOCK_SECTORS = ["Utilidades", "Prensas", "Envase", "Mistura", "Fornos"]

MOCK_FAILURE_TYPES = [
    "mecanica",
    "eletrica",
    "hidraulica",
    "pneumatica",
    "instrumentacao",
    "automacao",
]

MOCK_SYMPTOMS = [
    "vibracao anormal",
    "aumento de temperatura",
    "ruido metalico",
    "perda de pressao",
    "vazamento de oleo",
    "intermitencia eletrica",
    "queda de rendimento",
    "parada inesperada",
]

MOCK_INCIDENTS = [
    {
        "id": 1,
        "equipment_id": 1,
        "equipment_code": "CP-300",
        "equipment_name": "Compressor CP-300",
        "sector": "Utilidades",
        "failure_type": "mecanica",
        "severity": "alta",
        "status": "em diagnostico",
        "symptoms": ["vibracao anormal", "aumento de temperatura"],
        "description": "Compressor apresentou vibracao acima do padrao e elevacao gradual de temperatura no mancal lado acoplamento.",
        "reported_by": "Ana Ribeiro",
        "downtime_minutes": 90,
        "production_impact": "risco de reducao de ar comprimido para linhas de envase",
        "created_at": "2026-07-02T09:20:00",
        "updated_at": "2026-07-02T10:05:00",
    },
    {
        "id": 2,
        "equipment_id": 2,
        "equipment_code": "BH-07",
        "equipment_name": "Bomba Hidraulica BH-07",
        "sector": "Prensas",
        "failure_type": "hidraulica",
        "severity": "critica",
        "status": "aberta",
        "symptoms": ["perda de pressao", "vazamento de oleo"],
        "description": "Queda abrupta de pressao no circuito principal com vazamento visivel proximo ao bloco de valvulas.",
        "reported_by": "Marina Costa",
        "downtime_minutes": 180,
        "production_impact": "prensa P-04 operando com capacidade reduzida",
        "created_at": "2026-07-01T15:45:00",
        "updated_at": "2026-07-01T16:10:00",
    },
    {
        "id": 3,
        "equipment_id": 3,
        "equipment_code": "TR-12",
        "equipment_name": "Esteira Transportadora TR-12",
        "sector": "Envase",
        "failure_type": "eletrica",
        "severity": "media",
        "status": "resolvida",
        "symptoms": ["intermitencia eletrica", "parada inesperada"],
        "description": "Esteira interrompia o movimento de forma intermitente durante partida em carga.",
        "reported_by": "Carlos Mendes",
        "downtime_minutes": 45,
        "production_impact": "microparadas na linha 2 de envase",
        "created_at": "2026-06-28T11:30:00",
        "updated_at": "2026-06-28T13:15:00",
    },
]

MOCK_RECURRENCE_GROUPS = [
    {
        "id": 1,
        "group_key": "BH-07-hidraulica-perda-pressao",
        "equipment_code": "BH-07",
        "equipment_name": "Bomba Hidraulica BH-07",
        "failure_type": "hidraulica",
        "symptom_cluster": ["perda de pressao", "vazamento de oleo"],
        "occurrences_count": 4,
        "last_occurrence_at": "2026-07-01T15:45:00",
        "risk_level": "alto",
        "mock_insight": "Recorrencia sugere verificar vedacoes, conexoes e contaminacao do fluido hidraulico.",
    },
    {
        "id": 2,
        "group_key": "CP-300-mecanica-vibracao",
        "equipment_code": "CP-300",
        "equipment_name": "Compressor CP-300",
        "failure_type": "mecanica",
        "symptom_cluster": ["vibracao anormal", "aumento de temperatura"],
        "occurrences_count": 3,
        "last_occurrence_at": "2026-07-02T09:20:00",
        "risk_level": "medio",
        "mock_insight": "Padrao compativel com desalinhamento, rolamento desgastado ou lubrificacao inadequada.",
    },
]

MOCK_KNOWLEDGE_BASE = [
    {
        "id": 1,
        "title": "Diagnostico de vibracao em motores e compressores industriais",
        "category": "mecanica",
        "related_symptoms": ["vibracao anormal", "ruido metalico", "aumento de temperatura"],
        "summary": "Verificar alinhamento, rolamentos, base de fixacao, balanceamento e historico de lubrificacao.",
        "recommended_actions": [
            "medir vibracao nos mancais",
            "inspecionar acoplamento",
            "verificar folgas mecanicas",
        ],
        "safety_notes": ["aplicar bloqueio e etiquetagem antes da inspecao mecanica"],
    },
    {
        "id": 2,
        "title": "Falhas comuns em sistemas hidraulicos de prensas",
        "category": "hidraulica",
        "related_symptoms": ["perda de pressao", "vazamento de oleo", "queda de rendimento"],
        "summary": "Avaliar vedacoes, mangueiras, pressao de trabalho, contaminacao do fluido e bloco de valvulas.",
        "recommended_actions": [
            "inspecionar mangueiras e conexoes",
            "coletar amostra de fluido",
            "validar pressao de ajuste da valvula de alivio",
        ],
        "safety_notes": ["despressurizar o circuito antes de qualquer intervencao"],
    },
    {
        "id": 3,
        "title": "Intermitencia eletrica em transportadores industriais",
        "category": "eletrica",
        "related_symptoms": ["intermitencia eletrica", "parada inesperada"],
        "summary": "Investigar bornes frouxos, sensores instaveis, inversor de frequencia e protecoes termicas.",
        "recommended_actions": [
            "reapertar bornes do painel",
            "analisar alarmes do inversor",
            "testar sensores de presenca",
        ],
        "safety_notes": ["confirmar ausencia de tensao antes da abertura do painel"],
    },
]

MOCK_MAINTENANCE_ORDERS = [
    {
        "id": 1,
        "incident_id": 2,
        "equipment_code": "BH-07",
        "priority": "alta",
        "status": "planejada",
        "assigned_team": "Manutencao hidraulica",
        "tasks": ["isolar equipamento", "substituir vedacao", "testar pressao operacional"],
        "required_parts": ["kit de vedacao", "oleo hidraulico ISO VG 46"],
        "estimated_time_minutes": 150,
        "safety_notes": ["despressurizar linha hidraulica", "usar bandeja de contencao"],
        "created_at": "2026-07-01T16:25:00",
    }
]


def get_next_id(items: list[dict]) -> int:
    return max((item["id"] for item in items), default=0) + 1


def utc_now_iso() -> str:
    return datetime.utcnow().replace(microsecond=0).isoformat()
