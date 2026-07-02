import { useState } from 'react';

import { Badge, PageHeader, SimulationNotice } from '../components/Ui';

export function ReportsPage({ incidents, onGenerateReport }) {
  const [incidentId, setIncidentId] = useState(incidents[0]?.id || 1);
  const [report, setReport] = useState(null);
  const incident = incidents.find((item) => item.id === Number(incidentId));

  async function generate() {
    setReport(await onGenerateReport(Number(incidentId)));
  }

  return (
    <main className="content">
      <PageHeader eyebrow="Comunicacao gerencial" title="Relatorio executivo" description="Resumo simulado para supervisores, separando impacto de negocio e detalhes tecnicos de manutencao." />

      <section className="panel action-panel report-action">
        <label>Ocorrencia<select value={incidentId} onChange={(e) => setIncidentId(e.target.value)}>{incidents.map((item) => <option key={item.id} value={item.id}>#{item.id} - {item.equipment_name}</option>)}</select></label>
        <div className="selected-context"><strong>{incident?.equipment_name}</strong><span>{incident?.sector} - {incident?.severity} - {incident?.status}</span></div>
        <button className="primary-button" type="button" onClick={generate}>Gerar relatorio simulado</button>
      </section>

      {report ? (
        <section className="panel report-card executive-report">
          <SimulationNotice />
          <div className="report-cover">
            <div><span>Relatorio</span><h2>{report.report_id}</h2></div>
            <Badge tone="success">executivo</Badge>
          </div>
          <div className="result-grid">
            <div className="result-section executive-block"><h3>Visao executiva</h3><p>{report.executive_summary}</p><p><b>Setor afetado:</b> {report.operational_impact?.sector}</p></div>
            <div className="result-section"><h3>Visao tecnica</h3><p><b>Status:</b> {report.operational_impact?.status}</p><p><b>Tempo parado:</b> {report.operational_impact?.downtime_minutes} min</p><p><b>Origem:</b> dados mockados locais/API</p></div>
            <div className="result-section span-2"><h3>Recomendacoes para supervisao</h3><ul>{report.recommendations.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </div>
        </section>
      ) : (
        <section className="empty-panel panel"><strong>Relatorio ainda nao gerado</strong><span>Escolha uma ocorrencia para produzir uma leitura executiva simulada.</span></section>
      )}
    </main>
  );
}
