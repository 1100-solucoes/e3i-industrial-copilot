import { useEffect, useMemo, useState } from 'react';

import { Sidebar } from './components/Sidebar';
import { AboutPage } from './pages/AboutPage';
import { DashboardPage } from './pages/DashboardPage';
import { DiagnosticsPage } from './pages/DiagnosticsPage';
import { HistoryPage } from './pages/HistoryPage';
import { KnowledgeBasePage } from './pages/KnowledgeBasePage';
import { MaintenanceOrderPage } from './pages/MaintenanceOrderPage';
import { NewIncidentPage } from './pages/NewIncidentPage';
import { RecurrencePage } from './pages/RecurrencePage';
import { ReportsPage } from './pages/ReportsPage';
import {
  createIncident,
  createMaintenanceOrder,
  generateDiagnostic,
  getDashboard,
  getExecutiveReport,
  getHealth,
  getIncidents,
  getKnowledgeBase,
  getRecurrenceGroups,
} from './services/api';
import { fallbackData } from './data/mockData';

const styles = `
  * { box-sizing: border-box; }
  :root { color: #172026; background: #eef2f4; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
  body { margin: 0; min-width: 320px; min-height: 100vh; }
  button, input, select, textarea { font: inherit; }
  button { cursor: pointer; }
  .app-shell { display: grid; grid-template-columns: 280px 1fr; min-height: 100vh; }
  .sidebar { background: #172026; color: #f5f7f8; padding: 24px 18px; display: flex; flex-direction: column; }
  .brand { display: flex; gap: 12px; align-items: center; padding-bottom: 22px; border-bottom: 1px solid rgba(255,255,255,.14); }
  .brand strong, .brand span { display: block; } .brand span { color: #b8c2c8; font-size: .9rem; }
  .nav-list { display: grid; gap: 7px; margin-top: 22px; }
  .nav-item { display: flex; gap: 10px; align-items: center; width: 100%; min-height: 42px; padding: 10px 12px; border: 0; border-radius: 8px; background: transparent; color: #d7dee2; text-align: left; }
  .nav-item.active, .nav-item:hover { background: #25414f; color: #fff; }
  .sidebar-note { margin-top: auto; padding: 14px; border: 1px solid rgba(255,255,255,.14); border-radius: 8px; color: #dce6ea; }
  .sidebar-note strong, .sidebar-note span { display: block; } .sidebar-note span { margin-top: 4px; color: #aebbc2; font-size: .86rem; }
  .content { padding: 34px; max-width: 1320px; width: 100%; }
  .page-header { margin-bottom: 24px; max-width: 860px; }
  .page-header p { margin: 0 0 7px; color: #28724f; font-size: .78rem; font-weight: 800; text-transform: uppercase; }
  .page-header h1 { margin: 0; font-size: 2.35rem; line-height: 1.08; letter-spacing: 0; }
  .page-header span { display: block; margin-top: 10px; color: #53616b; line-height: 1.5; }
  .kpi-grid, .card-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; margin-bottom: 20px; }
  .dashboard-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 16px; }
  .panel, .kpi-card { border: 1px solid #d7dde0; border-radius: 8px; background: #fff; box-shadow: 0 10px 30px rgba(23,32,38,.08); }
  .panel { padding: 20px; } .wide { min-height: 260px; }
  .kpi-card { padding: 18px; } .kpi-card span { display: block; color: #61707a; font-size: .84rem; } .kpi-card strong { display: block; margin-top: 8px; font-size: 1.8rem; } .kpi-card small { display: block; margin-top: 4px; color: #6a7880; }
  .panel-title { display: flex; gap: 12px; align-items: center; justify-content: space-between; margin-bottom: 14px; }
  h2, h3 { margin: 0; } h2 { font-size: 1.1rem; } h3 { margin-bottom: 8px; font-size: .95rem; }
  .badge { display: inline-flex; align-items: center; min-height: 24px; padding: 3px 9px; border-radius: 999px; font-size: .78rem; font-weight: 800; text-transform: uppercase; }
  .badge-neutral { background: #e8edf0; color: #3a4650; } .badge-success { background: #dff3e7; color: #17643d; } .badge-warning { background: #fff0cf; color: #895a00; } .badge-danger { background: #ffe0df; color: #9f2e28; }
  .bar-list { display: grid; gap: 16px; margin-top: 20px; } .bar-row { display: grid; grid-template-columns: 110px 1fr 44px; gap: 12px; align-items: center; }
  .bar-row div { height: 11px; border-radius: 999px; background: #e4eaed; overflow: hidden; } .bar-row i { display: block; height: 100%; background: #28724f; border-radius: inherit; }
  .stack-list { display: grid; gap: 12px; } .list-item { display: flex; gap: 12px; align-items: center; justify-content: space-between; padding: 12px; border: 1px solid #e2e7ea; border-radius: 8px; }
  .list-item strong, .list-item span { display: block; } .list-item span { color: #61707a; font-size: .86rem; margin-top: 4px; }
  .form-grid, .filters { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; align-items: end; }
  label { display: grid; gap: 7px; color: #47545d; font-size: .88rem; font-weight: 700; text-transform: capitalize; }
  input, select, textarea { width: 100%; border: 1px solid #cfd7dc; border-radius: 8px; padding: 10px 11px; background: #fff; color: #172026; }
  textarea { min-height: 110px; resize: vertical; } .span-2 { grid-column: span 2; }
  .primary-button { min-height: 42px; border: 0; border-radius: 8px; padding: 10px 16px; background: #28724f; color: #fff; font-weight: 800; }
  .save-result { display: flex; gap: 10px; align-items: center; color: #28724f; }
  .action-panel { display: flex; gap: 14px; align-items: end; justify-content: space-between; margin-bottom: 18px; }
  .action-panel label { min-width: 320px; }
  .simulation-notice { margin-bottom: 16px; border-left: 4px solid #28724f; border-radius: 6px; padding: 12px 14px; background: #e6f3ec; color: #1b5b3c; font-weight: 700; }
  .report-card { margin-top: 16px; } .result-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; } ul { margin: 8px 0 0; padding-left: 20px; } li { margin: 6px 0; }
  .table-panel { overflow-x: auto; } table { width: 100%; border-collapse: collapse; min-width: 860px; } th, td { padding: 12px; border-bottom: 1px solid #e4eaed; text-align: left; vertical-align: top; } th { color: #61707a; font-size: .8rem; text-transform: uppercase; }
  .metric-large { display: block; margin: 8px 0; font-size: 2.2rem; color: #172026; } .recurrence-card, .knowledge-card { min-height: 240px; } .knowledge-card h2 { margin: 12px 0; }
  .about-panel { max-width: 900px; line-height: 1.6; } .about-panel h2 { margin-top: 18px; }
  .top-status { position: sticky; top: 0; z-index: 5; display: flex; justify-content: flex-end; padding: 12px 34px 0; pointer-events: none; } .top-status span { pointer-events: auto; }
  @media (max-width: 1050px) { .app-shell { grid-template-columns: 1fr; } .sidebar { position: static; } .nav-list { grid-template-columns: repeat(3, minmax(0, 1fr)); } .dashboard-grid, .kpi-grid, .card-grid { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 700px) { .content { padding: 22px; } .page-header h1 { font-size: 1.9rem; } .kpi-grid, .card-grid, .dashboard-grid, .form-grid, .filters, .result-grid { grid-template-columns: 1fr; } .span-2 { grid-column: auto; } .action-panel { display: grid; } .action-panel label { min-width: 0; } .nav-list { grid-template-columns: 1fr; } .bar-row { grid-template-columns: 88px 1fr 38px; } }
`;

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [apiSource, setApiSource] = useState('fallback');
  const [health, setHealth] = useState(fallbackData.health);
  const [dashboard, setDashboard] = useState(fallbackData.dashboard);
  const [incidents, setIncidents] = useState(fallbackData.incidents);
  const [recurrence, setRecurrence] = useState(fallbackData.recurrence);
  const [knowledge, setKnowledge] = useState(fallbackData.knowledge);

  useEffect(() => {
    async function load() {
      const [healthResult, dashboardResult, incidentsResult, recurrenceResult, knowledgeResult] = await Promise.all([
        getHealth(), getDashboard(), getIncidents(), getRecurrenceGroups(), getKnowledgeBase(),
      ]);
      setHealth(healthResult.data);
      setDashboard(dashboardResult.data);
      setIncidents(Array.isArray(incidentsResult.data) ? incidentsResult.data : fallbackData.incidents);
      setRecurrence(recurrenceResult.data);
      setKnowledge(knowledgeResult.data);
      setApiSource(healthResult.source === 'api' ? 'api' : 'fallback');
    }
    load();
  }, []);

  async function handleCreateIncident(payload) {
    const result = await createIncident(payload);
    setIncidents((current) => [result.data, ...current]);
    return result.data;
  }

  const pages = useMemo(() => ({
    dashboard: <DashboardPage dashboard={dashboard} apiSource={apiSource} />,
    'new-incident': <NewIncidentPage onCreateIncident={handleCreateIncident} />,
    diagnostics: <DiagnosticsPage incidents={incidents} onGenerateDiagnostic={async (payload) => (await generateDiagnostic(payload)).data} />,
    history: <HistoryPage incidents={incidents} />,
    recurrence: <RecurrencePage recurrence={recurrence} />,
    maintenance: <MaintenanceOrderPage incidents={incidents} onCreateOrder={async (payload) => (await createMaintenanceOrder(payload)).data} />,
    knowledge: <KnowledgeBasePage knowledge={knowledge} />,
    reports: <ReportsPage incidents={incidents} onGenerateReport={async (id) => (await getExecutiveReport(id)).data} />,
    about: <AboutPage />,
  }), [apiSource, dashboard, incidents, knowledge, recurrence]);

  return (
    <>
      <style>{styles}</style>
      <div className="app-shell">
        <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
        <div>
          <div className="top-status"><span className={`badge ${apiSource === 'api' ? 'badge-success' : 'badge-warning'}`}>{health.status} - {apiSource}</span></div>
          {pages[currentPage]}
        </div>
      </div>
    </>
  );
}
