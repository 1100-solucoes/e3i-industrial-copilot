import { AlertTriangle, CheckCircle2 } from 'lucide-react';

import { dashboardIndicators } from '../data/dashboardData';

export function DashboardPage({ health, error }) {
  return (
    <main className="content" id="dashboard">
      <header className="hero">
        <p>Ambiente industrial simulado</p>
        <h1>E3I Industrial Copilot</h1>
        <span>Base inicial para diagnostico, recorrencia e gestao de manutencao.</span>
      </header>

      <section className="indicator-grid">
        {dashboardIndicators.map((item) => (
          <article className="indicator-card" key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </article>
        ))}
      </section>

      <section className="panel">
        <h2>Status da API</h2>
        {health ? (
          <div className="status-ok"><CheckCircle2 size={20} /> {health.service} online</div>
        ) : (
          <div className="status-warning"><AlertTriangle size={20} /> {error || 'Consultando API...'}</div>
        )}
      </section>
    </main>
  );
}
