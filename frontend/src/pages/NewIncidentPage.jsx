import { useState } from 'react';

import { equipmentOptions, sectors, symptoms, technicians } from '../data/mockData';
import { Badge, PageHeader } from '../components/Ui';

export function NewIncidentPage({ onCreateIncident }) {
  const [saved, setSaved] = useState(null);
  const [form, setForm] = useState({
    equipment_id: 1,
    sector: 'Utilidades',
    failure_type: 'mecanica',
    severity: 'alta',
    symptoms: ['vibracao anormal'],
    description: '',
    reported_by: 'Ana Ribeiro',
    downtime_minutes: 30,
    production_impact: 'impacto em avaliacao',
  });

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    const equipment = equipmentOptions.find((item) => item.id === Number(form.equipment_id));
    const result = await onCreateIncident({ ...form, equipment_id: Number(form.equipment_id), equipment_name: equipment?.name });
    setSaved(result);
  }

  return (
    <main className="content">
      <PageHeader eyebrow="Registro tecnico" title="Nova ocorrencia" description="Cadastro estruturado de sintomas, impacto e contexto operacional da falha." />
      <form className="form-grid panel" onSubmit={submit}>
        <label>Equipamento<select value={form.equipment_id} onChange={(e) => update('equipment_id', e.target.value)}>{equipmentOptions.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
        <label>Setor<select value={form.sector} onChange={(e) => update('sector', e.target.value)}>{sectors.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>Sintoma principal<select value={form.symptoms[0]} onChange={(e) => update('symptoms', [e.target.value])}>{symptoms.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>Prioridade<select value={form.severity} onChange={(e) => update('severity', e.target.value)}><option>baixa</option><option>media</option><option>alta</option><option>critica</option></select></label>
        <label>Tecnico<select value={form.reported_by} onChange={(e) => update('reported_by', e.target.value)}>{technicians.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>Tempo parado (min)<input type="number" min="0" value={form.downtime_minutes} onChange={(e) => update('downtime_minutes', e.target.value)} /></label>
        <label className="span-2">Impacto produtivo<input value={form.production_impact} onChange={(e) => update('production_impact', e.target.value)} /></label>
        <label className="span-2">Descricao<textarea value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="Descreva o comportamento observado, condicoes de operacao e sinais fisicos." /></label>
        <button className="primary-button" type="submit">Salvar ocorrencia</button>
        {saved ? <div className="save-result"><Badge tone="success">salvo</Badge> Ocorrencia #{saved.id} registrada em {saved.sector}.</div> : null}
      </form>
    </main>
  );
}
