import { useState } from 'react';

import { Badge, PageHeader, SimulationNotice } from '../components/Ui';

export function DiagnosticsPage({ incidents, onGenerateDiagnostic }) {
  const [incidentId, setIncidentId] = useState(incidents[0]?.id || 1);
  const [result, setResult] = useState(null);

  async function generate() {
    setResult(await onGenerateDiagnostic({ incident_id: Number(incidentId) }));
  }

  const diagnostic = result?.diagnostic;

  return (
    <main className="content">
      <PageHeader eyebrow="Analise preliminar" title="Diagnostico simulado" description="Gera uma leitura tecnica mockada a partir da ocorrencia selecionada." />
      <section className="panel action-panel">
        <label>Ocorrencia<select value={incidentId} onChange={(e) => setIncidentId(e.target.value)}>{incidents.map((item) => <option key={item.id} value={item.id}>#{item.id} - {item.equipment_name}</option>)}</select></label>
        <button className="primary-button" onClick={generate} type="button">Gerar diagnostico preliminar</button>
      </section>
      {diagnostic ? (
        <section className="panel report-card">
          <SimulationNotice />
          <div className="panel-title"><h2>Resultado tecnico</h2><Badge tone="danger">risco {diagnostic.risk_level}</Badge></div>
          <div className="result-grid">
            <div><h3>Causas provaveis</h3><ul>{diagnostic.probable_causes.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div><h3>Acoes recomendadas</h3><ul>{diagnostic.recommended_actions.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div><h3>Pecas afetadas</h3><ul>{(diagnostic.affected_parts || ['mancal', 'rolamento', 'acoplamento']).map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div><h3>Criticidade</h3><p>Confianca simulada: {Math.round((diagnostic.mock_confidence || 0.78) * 100)}%</p><p>Parada recomendada: {diagnostic.requires_shutdown ? 'sim' : 'nao'}</p></div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
