import { useApp } from "../../context/AppContext";
import { useBreakpoint } from "../../hooks/useBreakpoint";
import { THEME } from "../../utils/theme";

export default function Topbar({ onToggleSidebar }) {
  const { role, setRole, darkMode, setDarkMode, activeNav, search, setSearch } = useApp();
  const t = darkMode ? THEME.dark : THEME.light;
  const compactTopbar = useBreakpoint(640);

  const PAGE_TITLES = {
    dashboard: "Dashboard",
    transactions: "Transactions",
    insights: "Insights",
  };

  return (
    <header style={{
      height: 60,
      background: t.bgCard,
      borderBottom: `1px solid ${t.border}`,
      display: "flex",
      alignItems: "center",
      padding: "0 24px",
      gap: 16,
      flexShrink: 0,
    }}>
      {/* Hamburger */}
      <button
        onClick={onToggleSidebar}
        style={{ background: "none", border: "none", cursor: "pointer", color: t.textMuted, padding: 4, borderRadius: 6, display: "flex" }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>

      {/* Page title */}
      <h1 style={{ fontSize: 16, fontWeight: 600, color: t.text, fontFamily: "'Sora', sans-serif", margin: 0 }}>
        {PAGE_TITLES[activeNav]}
      </h1>

      {/* Search — only relevant on the Transactions screen */}
      {!compactTopbar && activeNav === "transactions" && (
        <div style={{ position: "relative", marginLeft: 12 }}>
          <svg style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: t.textMuted }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search transactions..."
            style={{
              paddingLeft: 32, paddingRight: 12, height: 36,
              background: t.bg, border: `1px solid ${t.border}`,
              borderRadius: 8, color: t.text,
              fontFamily: "'DM Sans', sans-serif", fontSize: 13,
              width: 220, outline: "none",
            }}
          />
        </div>
      )}

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Dark mode */}
      <button
        onClick={() => setDarkMode(d => !d)}
        title={darkMode ? "Light mode" : "Dark mode"}
        style={{
          width: 36, height: 36, borderRadius: 8,
          background: t.bg, border: `1px solid ${t.border}`,
          cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
          color: t.textMuted,
        }}
      >
        {darkMode ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="5"/>
            <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
            <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
        )}
      </button>

      {/* Role switcher */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 12, color: t.textMuted, fontFamily: "'DM Sans', sans-serif" }}>Role:</span>
        <select
          value={role}
          onChange={e => setRole(e.target.value)}
          style={{
            background: t.bg, border: `1px solid ${t.border}`,
            borderRadius: 8, padding: "6px 10px",
            color: t.text, fontFamily: "'DM Sans', sans-serif", fontSize: 13,
            cursor: "pointer", outline: "none",
          }}
        >
          <option value="admin">Admin</option>
          <option value="viewer">Viewer</option>
        </select>
      </div>

      {/* Avatar */}
      <div style={{
        width: 34, height: 34, borderRadius: "50%",
        background: "linear-gradient(135deg, #3E6BF5, #7B5CF0)",
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "white", fontFamily: "'Sora', sans-serif", fontSize: 13, fontWeight: 700,
      }}>
        AL
      </div>
    </header>
  );
}
