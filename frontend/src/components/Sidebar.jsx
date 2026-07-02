import { Activity, Factory, FileText, Wrench } from 'lucide-react';

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <Factory size={28} />
        <div>
          <strong>E3I</strong>
          <span>Industrial Copilot</span>
        </div>
      </div>
      <nav>
        <a className="active" href="#dashboard"><Activity size={18} /> Dashboard</a>
        <a href="#maintenance"><Wrench size={18} /> Manutencao</a>
        <a href="#reports"><FileText size={18} /> Relatorios</a>
      </nav>
    </aside>
  );
}
