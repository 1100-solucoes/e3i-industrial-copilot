import { useState } from 'react';

import { Badge, PageHeader, SimulationNotice } from '../components/Ui';

export function MaintenanceOrderPage({ incidents, onCreateOrder }) {
  const [incidentId, setIncidentId] = useState(incidents[0]?.id || 1);
  const [order, setOrder] = useState(null);

  async function generate() {
    const result = await onCreateOrder({ incident_id: Number(incidentId), requested_by: 'Supervisor de manutencao' });
    setOrder(result.order);
  }

  return (
    <main className="content">
      <PageHeader eyebrow="Planejamento" title="Ordem de manutencao" description="Gere uma ordem mockada a partir de uma falha registrada e visualize o checklist de inspecao." />
      <section className="panel action-panel">
        <label>Falha origem<select value={incidentId} onChange={(e) => setIncidentId(e.target.value)}>{incidents.map((item) => <option key={item.id} value={item.id}>#{item.id} - {item.equipment_name}</option>)}</select></label>
        <button className="primary-button" type="button" onClick={generate}>Gerar ordem mockada</button>
      </section>
      {order ? (
        <section className="panel report-card">
          <SimulationNotice />
          <div className="panel-title"><h2>OM #{order.id}</h2><Badge tone="danger">{order.priority}</Badge></div>
          <p><b>Equipe:</b> {order.assigned_team}</p>
          <p><b>Status:</b> {order.status}</p>
          <div className="result-grid">
            <div><h3>Checklist de inspecao</h3><ul>{order.tasks.map((item) => <li key={item}><input type="checkbox" readOnly /> {item}</li>)}</ul></div>
            <div><h3>Pecas e recursos</h3><ul>{order.required_parts.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div><h3>Seguranca</h3><ul>{order.safety_notes.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div><h3>Tempo estimado</h3><strong className="metric-large">{order.estimated_time_minutes} min</strong></div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
