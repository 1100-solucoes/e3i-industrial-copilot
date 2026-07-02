export function Badge({ children, tone = 'neutral' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

export function SimulationNotice() {
  return (
    <div className="simulation-notice">
      Resultado simulado. Futuramente esta analise podera ser gerada por IA generativa.
    </div>
  );
}

export function KpiCard({ label, value, detail }) {
  return (
    <article className="kpi-card">
      <span>{label}</span>
      <strong>{value}</strong>
      {detail ? <small>{detail}</small> : null}
    </article>
  );
}

export function PageHeader({ eyebrow, title, description }) {
  return (
    <header className="page-header">
      <p>{eyebrow}</p>
      <h1>{title}</h1>
      <span>{description}</span>
    </header>
  );
}
