import { useApp } from "../../context/AppContext";
import { THEME } from "../../utils/theme";

export function Card({ children, style = {}, hoverable = false }) {
  const { darkMode } = useApp();
  const t = darkMode ? THEME.dark : THEME.light;

  return (
    <div
      style={{
        background: t.bgCard,
        border: `1px solid ${t.border}`,
        borderRadius: 16,
        boxShadow: t.shadow,
        transition: hoverable ? "box-shadow 0.2s, transform 0.2s" : undefined,
        ...style,
      }}
      onMouseEnter={hoverable ? e => {
        e.currentTarget.style.boxShadow = t.shadowMd;
        e.currentTarget.style.transform = "translateY(-1px)";
      } : undefined}
      onMouseLeave={hoverable ? e => {
        e.currentTarget.style.boxShadow = t.shadow;
        e.currentTarget.style.transform = "translateY(0)";
      } : undefined}
    >
      {children}
    </div>
  );
}

export function StatCard({ label, value, icon, color, colorSoft, delta, deltaLabel }) {
  const { darkMode } = useApp();
  const t = darkMode ? THEME.dark : THEME.light;

  return (
    <Card hoverable style={{ padding: "20px 24px" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 12, color: t.textMuted, fontFamily: "'DM Sans', sans-serif", marginBottom: 8, letterSpacing: 0.3 }}>
            {label}
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, color: t.text, fontFamily: "'Sora', sans-serif", letterSpacing: -0.5 }}>
            {value}
          </div>
          {(delta !== undefined) && (
            <div style={{ fontSize: 12, color: delta >= 0 ? t.green : t.red, marginTop: 6, fontFamily: "'DM Sans', sans-serif" }}>
              {delta >= 0 ? "↑" : "↓"} {Math.abs(delta)}% {deltaLabel}
            </div>
          )}
        </div>
        <div style={{
          width: 44, height: 44, borderRadius: 12,
          background: colorSoft,
          display: "flex", alignItems: "center", justifyContent: "center",
          color,
        }}>
          {icon}
        </div>
      </div>
    </Card>
  );
}

export function Badge({ children, color, bg }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center",
      padding: "3px 9px", borderRadius: 20,
      fontSize: 11, fontWeight: 600,
      fontFamily: "'DM Sans', sans-serif",
      letterSpacing: 0.3,
      background: bg, color,
    }}>
      {children}
    </span>
  );
}

export function Button({ children, variant = "primary", onClick, style = {}, disabled }) {
  const { darkMode } = useApp();
  const t = darkMode ? THEME.dark : THEME.light;

  const styles = {
    primary: {
      background: t.accent, color: "#fff", border: "none",
    },
    outline: {
      background: "transparent", color: t.text, border: `1px solid ${t.border}`,
    },
    ghost: {
      background: "transparent", color: t.textMuted, border: `1px solid ${t.borderDim}`,
    },
    danger: {
      background: t.redSoft, color: t.red, border: `1px solid ${t.red}22`,
    },
  };

  return (
    <button
      disabled={disabled}
      onClick={onClick}
      style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        padding: "8px 14px", borderRadius: 8,
        fontSize: 13, fontWeight: 500,
        fontFamily: "'DM Sans', sans-serif",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "opacity 0.15s, transform 0.1s",
        ...styles[variant],
        ...style,
      }}
      onMouseEnter={e => !disabled && (e.currentTarget.style.opacity = "0.85")}
      onMouseLeave={e => !disabled && (e.currentTarget.style.opacity = "1")}
    >
      {children}
    </button>
  );
}
