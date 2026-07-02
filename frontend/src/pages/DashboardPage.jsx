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
  const latest = dashboard.latest_incidents || [];

  return (
    <main className="content">
      <PageHeader
        eyebrow="Centro de controle"
        title="Dashboard industrial"
        description="Visao operacional para abrir uma demo em 1 minuto: saude dos ativos, falhas abertas, criticidade e impacto produtivo."
      />

      <section className="kpi-grid">
        <KpiCard tone="info" label="Equipamentos" value={kpis.equipment_total ?? equipment.length} detail="ativos industriais simulados" />
        <KpiCard tone="warning" label="Falhas abertas" value={kpis.open_incidents ?? 0} detail="pendentes de acao tecnica" />
        <KpiCard tone="danger" label="Criticas" value={kpis.critical_incidents ?? critical.length} detail="prioridade alta ou critica" />
        <KpiCard tone="neutral" label="Tempo parado" value={`${kpis.downtime_total_minutes ?? 0} min`} detail="historico mockado" />
      </section>

      <section className="dashboard-grid">
        <article className="panel wide">
          <div className="panel-title">
            <div><h2>Impacto por setor</h2><span>Blocos visuais para leitura executiva rapida</span></div>
            <Badge tone={apiSource === 'api' ? 'success' : 'warning'}>{apiSource}</Badge>
          </div>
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
          <div className="panel-title"><div><h2>Equipamentos criticos</h2><span>Ativos que exigem atencao imediata</span></div></div>
          <div className="stack-list">
            {critical.map((item) => (
              <div className="list-item" key={item.code}>
                <div><strong>{item.name}</strong><span>{item.code} - {item.sector} - {item.status}</span></div>
                <Badge tone={criticalityTone(item.criticality)}>{item.criticality}</Badge>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="panel table-panel dashboard-table">
        <div className="panel-title"><div><h2>Falhas recentes</h2><span>Contexto para iniciar diagnostico ou ordem de manutencao</span></div></div>
        <table>
          <thead><tr><th>ID</th><th>Equipamento</th><th>Setor</th><th>Sintomas</th><th>Criticidade</th><th>Status</th></tr></thead>
          <tbody>{latest.map((item) => <tr key={item.id}><td>#{item.id}</td><td>{item.equipment_name}</td><td>{item.sector}</td><td>{item.symptoms?.join(', ')}</td><td><Badge tone={criticalityTone(item.severity)}>{item.severity}</Badge></td><td>{item.status}</td></tr>)}</tbody>
        </table>
      </section>
    </main>
  );
}
