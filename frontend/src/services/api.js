import { fallbackData } from '../data/mockData';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export async function apiGet(path) {
  const response = await fetch(`${API_BASE_URL}${path}`);

  if (!response.ok) {
    throw new Error(`Erro ao buscar dados em ${path}`);
  }

  return response.json();
}

export async function apiPost(path, payload) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Erro ao enviar dados para ${path}`);
  }

  return response.json();
}

async function withFallback(loader, fallback) {
  try {
    const data = await loader();
    return { data, source: 'api', baseUrl: API_BASE_URL };
  } catch (error) {
    return {
      data: typeof fallback === 'function' ? fallback() : fallback,
      source: 'fallback',
      baseUrl: API_BASE_URL,
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

export function getHealth() {
  return withFallback(() => apiGet('/api/health'), fallbackData.health);
}

export function getDashboard() {
  return withFallback(() => apiGet('/api/dashboard'), fallbackData.dashboard);
}

export function getIncidents() {
  return withFallback(() => apiGet('/api/incidents'), fallbackData.incidents);
}

export function createIncident(payload) {
  const fallback = () => ({
    id: Date.now(),
    equipment_id: Number(payload.equipment_id),
    equipment_code: `EQ-${payload.equipment_id}`,
    equipment_name: payload.equipment_name || 'Equipamento selecionado',
    sector: payload.sector,
    failure_type: payload.failure_type || 'mecanica',
    severity: payload.severity,
    status: 'aberta',
    symptoms: payload.symptoms,
    description: payload.description,
    reported_by: payload.reported_by,
    downtime_minutes: Number(payload.downtime_minutes || 0),
    production_impact: payload.production_impact,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  });

  return withFallback(() => apiPost('/api/incidents', payload), fallback);
}

export function generateDiagnostic(payload) {
  const fallback = () => ({
    incident_id: Number(payload.incident_id),
    diagnostic: {
      generated_at: new Date().toISOString(),
      mode: 'local-mock',
      disclaimer: 'Diagnostico simulado. Nenhum modelo de IA real foi utilizado.',
      risk_level: 'alto',
      mock_confidence: 0.78,
      probable_causes: ['desalinhamento', 'rolamento desgastado', 'lubrificacao insuficiente'],
      recommended_actions: ['medir vibracao', 'inspecionar acoplamento', 'verificar temperatura dos mancais'],
      affected_parts: ['mancal', 'rolamento', 'acoplamento'],
      requires_shutdown: true,
      estimated_repair_time_minutes: 120,
    },
  });

  return withFallback(() => apiPost('/api/diagnostics/mock', payload), fallback);
}

export function getRecurrenceGroups() {
  return withFallback(() => apiGet('/api/recurrence/groups'), fallbackData.recurrence);
}

export function createMaintenanceOrder(payload) {
  const fallback = () => ({
    order: {
      id: Date.now(),
      incident_id: Number(payload.incident_id),
      equipment_code: 'MOCK',
      equipment_name: 'Equipamento da ocorrencia',
      priority: 'alta',
      status: 'gerada',
      assigned_team: 'Manutencao mecanica',
      tasks: ['bloquear e sinalizar equipamento', 'confirmar sintomas informados', 'executar inspecao direcionada', 'registrar causa raiz preliminar'],
      required_parts: ['kit de inspecao', 'instrumentos de medicao'],
      estimated_time_minutes: 120,
      safety_notes: ['seguir procedimento de bloqueio e etiquetagem', 'validar energia zero antes da intervencao'],
      disclaimer: 'Ordem simulada gerada por regras mockadas, sem IA real.',
    },
  });

  return withFallback(() => apiPost('/api/maintenance-orders/mock', payload), fallback);
}

export function getExecutiveReport(incidentId) {
  const fallback = () => ({
    report_id: `EXEC-${String(incidentId).padStart(4, '0')}`,
    generated_at: new Date().toISOString(),
    mode: 'local-mock',
    disclaimer: 'Relatorio executivo simulado. Nenhum modelo de IA real foi utilizado.',
    executive_summary: 'Incidente com impacto operacional relevante e necessidade de acao estruturada de manutencao.',
    operational_impact: { downtime_minutes: 90, sector: 'Utilidades', status: 'em diagnostico' },
    recurrence_context: fallbackData.recurrence.groups.slice(0, 1),
    recommendations: ['priorizar avaliacao de seguranca', 'validar recorrencia no historico', 'gerar ordem de manutencao'],
  });

  return withFallback(() => apiGet(`/api/reports/executive/${incidentId}`), fallback);
}

export function getKnowledgeBase() {
  return withFallback(() => apiGet('/api/knowledge-base'), fallbackData.knowledge);
}
