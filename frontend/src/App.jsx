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
  :root {
    color: #172026;
    background: #eef2f4;
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }
  body { margin: 0; min-width: 320px; min-height: 100vh; background: #eef2f4; }
  button, input, select, textarea { font: inherit; }
  button { cursor: pointer; }
  .app-shell { display: grid; grid-template-columns: 292px 1fr; min-height: 100vh; }
  .sidebar { position: sticky; top: 0; height: 100vh; background: #172026; color: #f5f7f8; padding: 22px 16px; display: flex; flex-direction: column; border-right: 1px solid #0d151a; }
  .brand { display: flex; gap: 12px; align-items: center; padding: 4px 8px 22px; border-bottom: 1px solid rgba(255,255,255,.14); }
  .brand-mark { display: grid; place-items: center; width: 42px; height: 42px; border-radius: 8px; background: #28724f; color: #fff; }
  .brand strong, .brand span { display: block; }
  .brand strong { font-size: 1.05rem; }
  .brand span { color: #b8c2c8; font-size: .88rem; }
  .nav-list { display: grid; gap: 18px; margin-top: 22px; overflow: auto; padding-right: 2px; }
  .nav-group { display: grid; gap: 6px; }
  .nav-group-label { padding: 0 10px 3px; color: #81919a; font-size: .68rem; font-weight: 800; text-transform: uppercase; }
  .nav-item { display: flex; gap: 10px; align-items: center; width: 100%; min-height: 40px; padding: 9px 10px; border: 0; border-radius: 8px; background: transparent; color: #d7dee2; text-align: left; }
  .nav-item.active { background: #25414f; color: #fff; box-shadow: inset 3px 0 0 #69b58b; }
  .nav-item:hover { background: #203641; color: #fff; }
  .sidebar-note { margin-top: auto; padding: 14px; border: 1px solid rgba(255,255,255,.14); border-radius: 8px; background: rgba(255,255,255,.04); color: #dce6ea; }
  .sidebar-note strong, .sidebar-note span { display: block; }
  .sidebar-note span { margin-top: 5px; color: #aebbc2; font-size: .84rem; line-height: 1.45; }
  .content { padding: 24px 34px 40px; max-width: 1360px; width: 100%; }
  .page-header { margin-bottom: 22px; max-width: 920px; }
  .page-header p { margin: 0 0 7px; color: #28724f; font-size: .76rem; font-weight: 900; text-transform: uppercase; }
  .page-header h1 { margin: 0; color: #142027; font-size: 2.15rem; line-height: 1.08; letter-spacing: 0; }
  .page-header span { display: block; margin-top: 10px; color: #53616b; line-height: 1.5; }
  .kpi-grid, .card-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; margin-bottom: 18px; }
  .dashboard-grid { display: grid; grid-template-columns: minmax(0, 1.45fr) minmax(340px, .8fr); gap: 14px; margin-bottom: 14px; }
  .panel, .kpi-card { border: 1px solid #d7dde0; border-radius: 8px; background: #fff; box-shadow: 0 8px 22px rgba(23,32,38,.06); }
  .panel { padding: 18px; }
  .wide { min-height: 252px; }
  .kpi-card { position: relative; overflow: hidden; padding: 17px; min-height: 118px; }
  .kpi-card::before { content: ''; position: absolute; inset: 0 auto 0 0; width: 4px; background: #90a0a8; }
  .kpi-info::before { background: #377aa6; } .kpi-warning::before { background: #c98d18; } .kpi-danger::before { background: #b23b35; }
  .kpi-card span { display: block; color: #61707a; font-size: .82rem; font-weight: 800; text-transform: uppercase; }
  .kpi-card strong { display: block; margin-top: 9px; color: #142027; font-size: 1.9rem; line-height: 1; }
  .kpi-card small { display: block; margin-top: 9px; color: #6a7880; }
  .panel-title { display: flex; gap: 12px; align-items: flex-start; justify-content: space-between; margin-bottom: 14px; }
  .panel-title span { display: block; margin-top: 4px; color: #667680; font-size: .84rem; }
  h2, h3 { margin: 0; color: #172026; } h2 { font-size: 1.08rem; } h3 { margin-bottom: 8px; font-size: .94rem; }
  .badge { display: inline-flex; gap: 6px; align-items: center; min-height: 24px; padding: 3px 9px; border-radius: 999px; font-size: .72rem; font-weight: 900; text-transform: uppercase; white-space: nowrap; }
  .badge i { width: 6px; height: 6px; border-radius: 999px; background: currentColor; }
  .badge-neutral { background: #e8edf0; color: #3a4650; } .badge-success { background: #dff3e7; color: #17643d; } .badge-warning { background: #fff0cf; color: #895a00; } .badge-danger { background: #ffe0df; color: #9f2e28; }
  .bar-list { display: grid; gap: 16px; margin-top: 20px; } .bar-row { display: grid; grid-template-columns: 110px 1fr 44px; gap: 12px; align-items: center; }
  .bar-row span, .bar-row strong { font-size: .88rem; } .bar-row div { height: 12px; border-radius: 999px; background: #e4eaed; overflow: hidden; } .bar-row i { display: block; height: 100%; background: #28724f; border-radius: inherit; }
  .stack-list { display: grid; gap: 10px; } .list-item { display: flex; gap: 12px; align-items: center; justify-content: space-between; padding: 12px; border: 1px solid #e2e7ea; border-radius: 8px; background: #fbfcfd; }
  .list-item strong, .list-item span { display: block; } .list-item span { color: #61707a; font-size: .84rem; margin-top: 4px; }
  .form-grid, .filters { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; align-items: end; }
  label { display: grid; gap: 7px; color: #47545d; font-size: .83rem; font-weight: 800; text-transform: capitalize; }
  input, select, textarea { width: 100%; border: 1px solid #cfd7dc; border-radius: 8px; padding: 10px 11px; background: #fff; color: #172026; outline: none; }
  input:focus, select:focus, textarea:focus { border-color: #28724f; box-shadow: 0 0 0 3px rgba(40,114,79,.12); }
  textarea { min-height: 118px; resize: vertical; } .span-2 { grid-column: span 2; }
  .primary-button { min-height: 42px; border: 0; border-radius: 8px; padding: 10px 16px; background: #28724f; color: #fff; font-weight: 900; box-shadow: 0 8px 18px rgba(40,114,79,.2); }
  .primary-button:hover { background: #1f5f40; }
  .save-result { display: flex; gap: 10px; align-items: center; color: #28724f; }
  .action-panel { display: grid; grid-template-columns: minmax(260px, 420px) 1fr auto; gap: 14px; align-items: end; margin-bottom: 18px; }
  .selected-context { align-self: stretch; display: grid; align-content: center; gap: 4px; min-height: 62px; padding: 11px 13px; border: 1px solid #e0e6e9; border-radius: 8px; background: #f8fafb; }
  .selected-context strong, .selected-context span { display: block; } .selected-context span { color: #64737d; font-size: .86rem; }
  .simulation-notice { margin-bottom: 16px; border-left: 4px solid #28724f; border-radius: 6px; padding: 12px 14px; background: #e6f3ec; color: #1b5b3c; font-weight: 800; }
  .report-card { margin-top: 16px; } .result-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; } ul { margin: 8px 0 0; padding-left: 20px; } li { margin: 6px 0; }
  .result-section { border: 1px solid #e3e8eb; border-radius: 8px; padding: 14px; background: #fbfcfd; }
  .diagnostic-summary { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-bottom: 16px; }
  .diagnostic-summary div { padding: 14px; border: 1px solid #e1e7ea; border-radius: 8px; background: #f8fafb; }
  .diagnostic-summary span { display: block; margin-bottom: 8px; color: #667680; font-size: .78rem; font-weight: 800; text-transform: uppercase; }
  .diagnostic-summary strong { font-size: 1.15rem; }
  .report-cover { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; padding: 16px; border-radius: 8px; background: #172026; color: #fff; }
  .report-cover h2 { color: #fff; font-size: 1.5rem; } .report-cover span { color: #bac7ce; font-size: .8rem; text-transform: uppercase; }
  .executive-block { background: #f3f8f5; border-color: #cfe4d7; }
  .empty-panel { display: grid; gap: 5px; color: #64737d; } .empty-panel strong { color: #172026; }
  .table-panel { overflow-x: auto; } .dashboard-table { margin-top: 14px; } table { width: 100%; border-collapse: collapse; min-width: 860px; } th, td { padding: 11px 12px; border-bottom: 1px solid #e4eaed; text-align: left; vertical-align: top; } th { background: #f8fafb; color: #61707a; font-size: .76rem; text-transform: uppercase; } tbody tr:hover { background: #f8fbf9; }
  .metric-large { display: block; margin: 8px 0; font-size: 2.1rem; color: #172026; } .recurrence-card, .knowledge-card { min-height: 230px; } .knowledge-card h2 { margin: 12px 0; }
  .about-panel { max-width: 900px; line-height: 1.6; } .about-panel h2 { margin-top: 18px; }
  .top-status { position: sticky; top: 0; z-index: 5; display: flex; justify-content: flex-end; padding: 12px 34px 0; pointer-events: none; } .top-status span { pointer-events: auto; box-shadow: 0 5px 16px rgba(23,32,38,.08); }
  @media (max-width: 1100px) { .app-shell { grid-template-columns: 1fr; } .sidebar { position: static; height: auto; } .nav-list { grid-template-columns: repeat(2, minmax(0, 1fr)); } .dashboard-grid, .kpi-grid, .card-grid, .diagnostic-summary { grid-template-columns: 1fr 1fr; } .action-panel { grid-template-columns: 1fr; } }
  @media (max-width: 700px) { .content { padding: 20px; } .page-header h1 { font-size: 1.8rem; } .kpi-grid, .card-grid, .dashboard-grid, .form-grid, .filters, .result-grid, .diagnostic-summary { grid-template-columns: 1fr; } .span-2 { grid-column: auto; } .nav-list { grid-template-columns: 1fr; } .bar-row { grid-template-columns: 88px 1fr 38px; } }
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

