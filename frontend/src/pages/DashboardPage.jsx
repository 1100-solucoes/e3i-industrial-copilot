import { Badge, KpiCard, PageHeader } from '../components/Ui';

function criticalityTone(value) {
  if (value === 'critica' || value === 'alta') return 'danger';
  if (value === 'media') return 'warning';
  return 'success';
}

export function DashboardPage({ dashboard, apiSource }) {
  const kpis = dashboard.kpis || {};
  const equipment = dashboard.equipment_status || [];
  const critical = equipment.filter((item) => ['alta', 'critica'].includes(item.criticality));

  return (
    <main className="content">
      <PageHeader
        eyebrow="Operacao industrial"
        title="Dashboard industrial"
        description="Visao rapida de falhas, criticidade, recorrencia e manutencao para demonstracao executiva."
      />
      <section className="kpi-grid">
        <KpiCard label="Equipamentos" value={kpis.equipment_total ?? equipment.length} detail="ativos simulados" />
        <KpiCard label="Falhas abertas" value={kpis.open_incidents ?? 0} detail="aguardando acao" />
        <KpiCard label="Criticas" value={kpis.critical_incidents ?? critical.length} detail="alta prioridade" />
        <KpiCard label="Parada total" value={`${kpis.downtime_total_minutes ?? 0} min`} detail="historico mockado" />
      </section>
      <section className="dashboard-grid">
        <article className="panel wide">
          <div className="panel-title"><h2>Impacto operacional</h2><Badge tone={apiSource === 'api' ? 'success' : 'warning'}>{apiSource}</Badge></div>
          <div className="bar-list">
            {['Utilidades', 'Prensas', 'Envase', 'Mistura'].map((sector, index) => (
              <div className="bar-row" key={sector}>
                <span>{sector}</span>
                <div><i style={{ width: `${88 - index * 16}%` }} /></div>
                <strong>{88 - index * 16}%</strong>
              </div>
            ))}
          </div>
        </article>
        <article className="panel">
          <div className="panel-title"><h2>Equipamentos criticos</h2></div>
          <div className="stack-list">
            {critical.map((item) => (
              <div className="list-item" key={item.code}>
                <div><strong>{item.name}</strong><span>{item.sector} - {item.status}</span></div>
                <Badge tone={criticalityTone(item.criticality)}>{item.criticality}</Badge>
              </div>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}
