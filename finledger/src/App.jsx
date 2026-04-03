/**
 * App
 * Root shell that wires global context, layout chrome, routing between pages, and responsive behavior.
 */

import { useState, useEffect } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { useBreakpoint } from "./hooks/useBreakpoint";
import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import DashboardPage from "./features/dashboard/DashboardPage";
import TransactionsPage from "./features/transactions/TransactionsPage";
import InsightsPage from "./features/insights/InsightsPage";
import { THEME } from "./utils/theme";

function LoadingScreen() {
  const { darkMode } = useApp();
  const t = darkMode ? THEME.dark : THEME.light;
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
      background: t.bg,
      flexDirection: "column",
      gap: 16,
      fontFamily: "'DM Sans', sans-serif",
    }}>
      <div style={{
        width: 40,
        height: 40,
        border: `3px solid ${t.border}`,
        borderTopColor: t.accent,
        borderRadius: "50%",
        animation: "spin 0.7s linear infinite",
      }} />
      <div style={{ color: t.textMuted, fontSize: 14 }}>Loading transactions…</div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

function AppShell() {
  const { activeNav, darkMode, dataReady } = useApp();
  const t = darkMode ? THEME.dark : THEME.light;
  const [collapsed, setCollapsed] = useState(false);
  const narrow = useBreakpoint(640);

  useEffect(() => {
    if (narrow) setCollapsed(true);
  }, [narrow]);

  const PAGES = {
    dashboard:    <DashboardPage />,
    transactions: <TransactionsPage />,
    insights:     <InsightsPage />,
  };

  if (!dataReady) {
    return <LoadingScreen />;
  }

  return (
    <div style={{
      display: "flex",
      height: "100vh",
      background: t.bg,
      overflow: "hidden",
      fontFamily: "'DM Sans', sans-serif",
      transition: "background 0.25s",
    }}>
      <Sidebar collapsed={collapsed}/>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <Topbar onToggleSidebar={() => setCollapsed(c => !c)}/>
        <main style={{
          flex: 1,
          overflowY: "auto",
          padding: narrow ? "16px 14px" : "24px",
        }}>
          <div style={{
            maxWidth: 1200,
            margin: "0 auto",
            animation: "fadeIn 0.2s ease",
          }}>
            {PAGES[activeNav]}
          </div>
        </main>
      </div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&family=DM+Sans:wght@400;500;600&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${t.borderDim}; border-radius: 4px; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        select option { background: ${t.bgCard}; }
      `}</style>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell/>
    </AppProvider>
  );
}
