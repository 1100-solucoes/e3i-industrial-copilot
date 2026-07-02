import { Badge, PageHeader, SimulationNotice } from '../components/Ui';

export function RecurrencePage({ recurrence }) {
  const groups = recurrence.groups || [];
  return (
    <main className="content">
      <PageHeader eyebrow="Padroes de falha" title="Analise de recorrencia" description="Agrupamento mockado de falhas semelhantes por equipamento, sintoma e criticidade." />
      <SimulationNotice />
      <section className="card-grid">
        {groups.map((group) => (
          <article className="panel recurrence-card" key={group.id}>
            <div className="panel-title"><h2>{group.equipment_name}</h2><Badge tone={group.risk_level === 'alto' ? 'danger' : 'warning'}>{group.risk_level}</Badge></div>
            <strong className="metric-large">{group.occurrences_count}</strong>
            <span>ocorrencias semelhantes</span>
            <p><b>Sintoma recorrente:</b> {group.symptom_cluster.join(', ')}</p>
            <p>{group.mock_insight}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
