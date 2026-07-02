import { useState } from 'react';

import { Badge, PageHeader, SimulationNotice } from '../components/Ui';

export function ReportsPage({ incidents, onGenerateReport }) {
  const [incidentId, setIncidentId] = useState(incidents[0]?.id || 1);
  const [report, setReport] = useState(null);

  async function generate() {
    setReport(await onGenerateReport(Number(incidentId)));
  }

  return (
    <main className="content">
      <PageHeader eyebrow="Supervisao" title="Relatorio executivo" description="Relatorio simulado com separacao entre leitura executiva e tecnica para demonstracao." />
      <section className="panel action-panel">
        <label>Ocorrencia<select value={incidentId} onChange={(e) => setIncidentId(e.target.value)}>{incidents.map((item) => <option key={item.id} value={item.id}>#{item.id} - {item.equipment_name}</option>)}</select></label>
        <button className="primary-button" type="button" onClick={generate}>Gerar relatorio simulado</button>
      </section>
      {report ? (
        <section className="panel report-card">
          <SimulationNotice />
          <div className="panel-title"><h2>{report.report_id}</h2><Badge tone="success">executivo</Badge></div>
          <div className="result-grid">
            <div><h3>Visao executiva</h3><p>{report.executive_summary}</p><p><b>Setor:</b> {report.operational_impact?.sector}</p></div>
            <div><h3>Visao tecnica</h3><p><b>Status:</b> {report.operational_impact?.status}</p><p><b>Tempo parado:</b> {report.operational_impact?.downtime_minutes} min</p></div>
            <div className="span-2"><h3>Recomendacoes</h3><ul>{report.recommendations.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
