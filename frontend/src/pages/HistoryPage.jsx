import { useMemo, useState } from 'react';

import { Badge, PageHeader } from '../components/Ui';

function tone(value) {
  if (value === 'critica' || value === 'alta') return 'danger';
  if (value === 'media') return 'warning';
  if (value === 'resolvida') return 'success';
  return 'neutral';
}

export function HistoryPage({ incidents }) {
  const [filters, setFilters] = useState({ sector: '', equipment: '', severity: '', status: '' });
  const filtered = useMemo(() => incidents.filter((item) => (
    (!filters.sector || item.sector === filters.sector) &&
    (!filters.equipment || item.equipment_name === filters.equipment) &&
    (!filters.severity || item.severity === filters.severity) &&
    (!filters.status || item.status === filters.status)
  )), [filters, incidents]);

  const unique = (field) => [...new Set(incidents.map((item) => item[field]))];

  return (
    <main className="content">
      <PageHeader eyebrow="Historico operacional" title="Historico de falhas" description="Tabela filtravel para localizar falhas por setor, equipamento, criticidade e status." />
      <section className="filters panel">
        {['sector', 'equipment_name', 'severity', 'status'].map((field) => (
          <label key={field}>{field.replace('_name', '').replace('sector', 'setor').replace('severity', 'criticidade')}
            <select value={filters[field === 'equipment_name' ? 'equipment' : field] || ''} onChange={(e) => setFilters((current) => ({ ...current, [field === 'equipment_name' ? 'equipment' : field]: e.target.value }))}>
              <option value="">Todos</option>
              {unique(field).map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        ))}
      </section>
      <section className="panel table-panel">
        <table><thead><tr><th>ID</th><th>Equipamento</th><th>Setor</th><th>Sintomas</th><th>Criticidade</th><th>Status</th><th>Parada</th></tr></thead>
          <tbody>{filtered.map((item) => <tr key={item.id}><td>#{item.id}</td><td>{item.equipment_name}</td><td>{item.sector}</td><td>{item.symptoms.join(', ')}</td><td><Badge tone={tone(item.severity)}>{item.severity}</Badge></td><td><Badge tone={tone(item.status)}>{item.status}</Badge></td><td>{item.downtime_minutes} min</td></tr>)}</tbody></table>
      </section>
    </main>
  );
}
