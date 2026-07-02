import { Activity, BarChart3, BookOpen, ClipboardList, FileText, Gauge, Info, PlusCircle, Stethoscope, Wrench } from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Gauge },
  { id: 'new-incident', label: 'Nova ocorrencia', icon: PlusCircle },
  { id: 'diagnostics', label: 'Diagnostico', icon: Stethoscope },
  { id: 'history', label: 'Historico', icon: ClipboardList },
  { id: 'recurrence', label: 'Recorrencia', icon: BarChart3 },
  { id: 'maintenance', label: 'Ordem', icon: Wrench },
  { id: 'knowledge', label: 'Base tecnica', icon: BookOpen },
  { id: 'reports', label: 'Relatorio', icon: FileText },
  { id: 'about', label: 'Sobre', icon: Info },
];

export function Sidebar({ currentPage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <Activity size={30} />
        <div>
          <strong>E3I</strong>
          <span>Industrial Copilot</span>
        </div>
      </div>
      <nav className="nav-list">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
              key={item.id}
              onClick={() => onNavigate(item.id)}
              type="button"
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      <div className="sidebar-note">
        <strong>Modo academico</strong>
        <span>Nenhuma IA real integrada.</span>
      </div>
    </aside>
  );
}
