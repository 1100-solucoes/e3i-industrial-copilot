import { Activity, BarChart3, BookOpen, ClipboardList, FileText, Gauge, Info, PlusCircle, Stethoscope, Wrench } from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', group: 'Operacao', icon: Gauge },
  { id: 'new-incident', label: 'Nova ocorrencia', group: 'Operacao', icon: PlusCircle },
  { id: 'diagnostics', label: 'Diagnostico', group: 'Analise', icon: Stethoscope },
  { id: 'history', label: 'Historico', group: 'Analise', icon: ClipboardList },
  { id: 'recurrence', label: 'Recorrencia', group: 'Analise', icon: BarChart3 },
  { id: 'maintenance', label: 'Ordem de manutencao', group: 'Execucao', icon: Wrench },
  { id: 'knowledge', label: 'Base tecnica', group: 'Execucao', icon: BookOpen },
  { id: 'reports', label: 'Relatorio executivo', group: 'Gestao', icon: FileText },
  { id: 'about', label: 'Sobre', group: 'Gestao', icon: Info },
];

export function Sidebar({ currentPage, onNavigate }) {
  const groups = [...new Set(navItems.map((item) => item.group))];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><Activity size={24} /></div>
        <div>
          <strong>E3I</strong>
          <span>Industrial Copilot</span>
        </div>
      </div>

      <nav className="nav-list" aria-label="Navegacao principal">
        {groups.map((group) => (
          <div className="nav-group" key={group}>
            <span className="nav-group-label">{group}</span>
            {navItems.filter((item) => item.group === group).map((item) => {
              const Icon = item.icon;
              return (
                <button
                  className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  type="button"
                >
                  <Icon size={17} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="sidebar-note">
        <strong>Modo demonstracao</strong>
        <span>Dados industriais mockados. Nenhuma IA real integrada.</span>
      </div>
    </aside>
  );
}
