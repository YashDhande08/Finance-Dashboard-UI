import { useApp } from "../../context/AppContext";
import { THEME } from "../../utils/theme";

const NAV_ITEMS = [
  { id: "dashboard",    label: "Dashboard",     icon: GridIcon },
  { id: "transactions", label: "Transactions",  icon: ListIcon },
  { id: "insights",     label: "Insights",      icon: ChartIcon },
];

function GridIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  );
}
function ListIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/>
      <line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
    </svg>
  );
}
function ChartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/>
    </svg>
  );
}

export default function Sidebar({ collapsed }) {
  const { activeNav, setActiveNav, darkMode } = useApp();
  const t = darkMode ? THEME.dark : THEME.light;

  return (
    <aside style={{
      width: collapsed ? 64 : 220,
      background: t.bgSidebar,
      display: "flex",
      flexDirection: "column",
      padding: collapsed ? "24px 12px" : "24px 16px",
      gap: 4,
      transition: "width 0.25s ease",
      flexShrink: 0,
      overflow: "hidden",
    }}>
      {/* Logo navigates back to Dashboard */}
      <button
        type="button"
        onClick={() => setActiveNav("dashboard")}
        style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "4px 8px 20px",
          borderBottom: `1px solid rgba(255,255,255,0.07)`,
          marginBottom: 8,
          border: "none",
          background: "transparent",
          cursor: "pointer",
        }}
      >
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: `linear-gradient(135deg, #3E6BF5, #7B5CF0)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
            <polyline points="16 7 22 7 22 13"/>
          </svg>
        </div>
        {!collapsed && (
          <span style={{ color: "#FFFFFF", fontFamily: "'Sora', sans-serif", fontSize: 16, fontWeight: 700, letterSpacing: -0.3 }}>
            FinLedger
          </span>
        )}
      </button>

      {/* Nav items */}
      {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
        const active = activeNav === id;
        return (
          <button
            key={id}
            onClick={() => setActiveNav(id)}
            style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: collapsed ? "10px" : "10px 12px",
              borderRadius: 10,
              border: "none",
              background: active ? "rgba(62,107,245,0.18)" : "transparent",
              color: active ? "#5B8DEF" : t.textInvMuted,
              cursor: "pointer",
              textAlign: "left",
              width: "100%",
              transition: "all 0.15s",
              justifyContent: collapsed ? "center" : "flex-start",
            }}
            onMouseEnter={e => { if (!active) e.currentTarget.style.background = t.bgSidebarHov; }}
            onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}
          >
            <span style={{ flexShrink: 0 }}><Icon /></span>
            {!collapsed && (
              <span style={{ fontSize: 14, fontWeight: active ? 600 : 400, fontFamily: "'DM Sans', sans-serif", whiteSpace: "nowrap" }}>
                {label}
              </span>
            )}
            {active && !collapsed && (
              <div style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: "50%", background: "#5B8DEF" }} />
            )}
          </button>
        );
      })}

      {/* Bottom spacer + version */}
      <div style={{ marginTop: "auto", padding: "16px 8px 0", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
        {!collapsed && (
          <span style={{ fontSize: 11, color: t.textInvMuted, fontFamily: "'DM Sans', sans-serif" }}>
            v1.0.0 · Finance Dashboard
          </span>
        )}
      </div>
    </aside>
  );
}
