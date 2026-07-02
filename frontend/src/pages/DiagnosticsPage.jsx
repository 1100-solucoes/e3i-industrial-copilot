import { useState } from 'react';

import { Badge, PageHeader, SimulationNotice } from '../components/Ui';

function riskTone(value) {
  if (value === 'alto') return 'danger';
  if (value === 'medio') return 'warning';
  return 'success';
}

export function DiagnosticsPage({ incidents, onGenerateDiagnostic }) {
  const [incidentId, setIncidentId] = useState(incidents[0]?.id || 1);
  const [result, setResult] = useState(null);
  const selectedIncident = incidents.find((item) => item.id === Number(incidentId));

  async function generate() {
    setResult(await onGenerateDiagnostic({ incident_id: Number(incidentId) }));
  }

  const diagnostic = result?.diagnostic;

  return (
    <main className="content">
      <PageHeader eyebrow="Triagem tecnica" title="Diagnostico simulado" description="Transforma uma ocorrencia em uma leitura preliminar estruturada para orientar a manutencao." />

      <section className="panel action-panel diagnostic-action">
        <label>Ocorrencia<select value={incidentId} onChange={(e) => setIncidentId(e.target.value)}>{incidents.map((item) => <option key={item.id} value={item.id}>#{item.id} - {item.equipment_name}</option>)}</select></label>
        <div className="selected-context">
          <strong>{selectedIncident?.equipment_name}</strong>
          <span>{selectedIncident?.sector} - {selectedIncident?.symptoms?.join(', ')}</span>
        </div>
        <button className="primary-button" onClick={generate} type="button">Gerar diagnostico preliminar</button>
      </section>

      {diagnostic ? (
        <section className="panel report-card diagnostic-result">
          <SimulationNotice />
          <div className="diagnostic-summary">
            <div><span>Risco operacional</span><Badge tone={riskTone(diagnostic.risk_level)}>risco {diagnostic.risk_level}</Badge></div>
            <div><span>Confianca simulada</span><strong>{Math.round((diagnostic.mock_confidence || 0.78) * 100)}%</strong></div>
            <div><span>Parada recomendada</span><strong>{diagnostic.requires_shutdown ? 'Sim' : 'Nao'}</strong></div>
            <div><span>Tempo estimado</span><strong>{diagnostic.estimated_repair_time_minutes} min</strong></div>
          </div>
          <div className="result-grid">
            <div className="result-section"><h3>Causas provaveis</h3><ul>{diagnostic.probable_causes.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div className="result-section"><h3>Acoes recomendadas</h3><ul>{diagnostic.recommended_actions.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div className="result-section"><h3>Pecas afetadas</h3><ul>{(diagnostic.affected_parts || ['mancal', 'rolamento', 'acoplamento']).map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div className="result-section"><h3>Proximo passo</h3><p>Gerar ordem de manutencao mockada e validar seguranca antes da intervencao.</p></div>
          </div>
        </section>
      ) : (
        <section className="empty-panel panel"><strong>Pronto para diagnostico</strong><span>Selecione uma ocorrencia e gere uma analise preliminar simulada.</span></section>
      )}
    </main>
  );
}
