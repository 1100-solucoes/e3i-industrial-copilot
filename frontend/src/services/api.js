import { fallbackData } from '../data/mockData';

export const apiBaseUrl = 'http://127.0.0.1:8000';

async function request(path, options = {}, fallback) {
  try {
    const response = await fetch(`${apiBaseUrl}${path}`, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return { data: await response.json(), source: 'api' };
  } catch (error) {
    return { data: typeof fallback === 'function' ? fallback() : fallback, source: 'fallback', error: error.message };
  }
}

export function getHealth() {
  return request('/api/health', {}, fallbackData.health);
}

export function getDashboard() {
  return request('/api/dashboard', {}, fallbackData.dashboard);
}

export function getIncidents() {
  return request('/api/incidents', {}, fallbackData.incidents);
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
  return request('/api/incidents', { method: 'POST', body: JSON.stringify(payload) }, fallback);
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
  return request('/api/diagnostics/mock', { method: 'POST', body: JSON.stringify(payload) }, fallback);
}

export function getRecurrenceGroups() {
  return request('/api/recurrence/groups', {}, fallbackData.recurrence);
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
  return request('/api/maintenance-orders/mock', { method: 'POST', body: JSON.stringify(payload) }, fallback);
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
  return request(`/api/reports/executive/${incidentId}`, {}, fallback);
}

export function getKnowledgeBase() {
  return request('/api/knowledge-base', {}, fallbackData.knowledge);
}
