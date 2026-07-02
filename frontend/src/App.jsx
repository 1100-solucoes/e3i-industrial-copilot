import { useEffect, useState } from 'react';

import { Sidebar } from './components/Sidebar';
import { DashboardPage } from './pages/DashboardPage';
import { getHealth } from './services/api';

const styles = `
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #eef2f4; color: #172026; }
  a { color: inherit; text-decoration: none; }
  .app-shell { display: grid; grid-template-columns: 280px 1fr; min-height: 100vh; }
  .sidebar { background: #172026; color: #f5f7f8; padding: 24px 18px; }
  .brand { display: flex; gap: 12px; align-items: center; padding-bottom: 24px; border-bottom: 1px solid rgba(255,255,255,.14); }
  .brand strong, .brand span { display: block; }
  .brand span { color: #b8c2c8; font-size: .9rem; }
  nav { display: grid; gap: 8px; margin-top: 24px; }
  nav a { display: flex; gap: 10px; align-items: center; min-height: 42px; padding: 10px 12px; border-radius: 8px; color: #d7dee2; }
  nav a.active, nav a:hover { background: #25414f; color: #fff; }
  .content { padding: 40px; }
  .hero { max-width: 840px; margin-bottom: 30px; }
  .hero p { margin: 0 0 8px; color: #28724f; font-size: .8rem; font-weight: 700; text-transform: uppercase; }
  .hero h1 { margin: 0; font-size: 2.5rem; line-height: 1.1; }
  .hero span { display: block; margin-top: 12px; color: #53616b; }
  .indicator-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; margin-bottom: 24px; }
  .indicator-card, .panel { border: 1px solid #d7dde0; border-radius: 8px; background: #fff; box-shadow: 0 10px 30px rgba(23,32,38,.08); }
  .indicator-card { padding: 18px; }
  .indicator-card span { display: block; color: #61707a; font-size: .84rem; }
  .indicator-card strong { display: block; margin-top: 8px; font-size: 1.8rem; }
  .panel { padding: 22px; }
  .panel h2 { margin: 0 0 16px; font-size: 1.2rem; }
  .status-ok, .status-warning { display: flex; gap: 10px; align-items: center; }
  .status-ok { color: #28724f; }
  .status-warning { color: #8a4a00; }
  @media (max-width: 900px) { .app-shell { grid-template-columns: 1fr; } .indicator-grid { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 560px) { .content { padding: 24px; } .indicator-grid { grid-template-columns: 1fr; } .hero h1 { font-size: 2rem; } }
`;

export default function App() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getHealth()
      .then(setHealth)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <>
      <style>{styles}</style>
      <div className="app-shell">
        <Sidebar />
        <DashboardPage health={health} error={error} />
      </div>
    </>
  );
}
