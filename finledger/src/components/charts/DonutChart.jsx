import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { THEME, fmt, CAT_COLORS } from "../../utils/theme";

export default function DonutChart() {
  const { categoryTotals, darkMode } = useApp();
  const t = darkMode ? THEME.dark : THEME.light;
  const [active, setActive] = useState(null);

  const top = categoryTotals.slice(0, 6);
  const total = top.reduce((s, c) => s + c.amount, 0);

  if (total === 0 || top.length === 0) {
    return (
      <div style={{
        padding: "40px 24px",
        textAlign: "center",
        color: t.textMuted,
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 13,
        lineHeight: 1.5,
      }}>
        <div style={{ fontSize: 28, marginBottom: 8 }}>📊</div>
        <div style={{ color: t.text, fontWeight: 600, marginBottom: 4, fontFamily: "'Sora', sans-serif" }}>No spending data</div>
        <div>Add expense transactions to see spending by category.</div>
      </div>
    );
  }

  const CX = 90, CY = 90, R = 72, IR = 48;
  let cumulative = 0;
  const segments = top.map((c, i) => {
    const pct = c.amount / total;
    const startAngle = cumulative * 2 * Math.PI - Math.PI / 2;
    cumulative += pct;
    const endAngle = cumulative * 2 * Math.PI - Math.PI / 2;
    const x1 = CX + R * Math.cos(startAngle), y1 = CY + R * Math.sin(startAngle);
    const x2 = CX + R * Math.cos(endAngle),   y2 = CY + R * Math.sin(endAngle);
    const xi1 = CX + IR * Math.cos(startAngle), yi1 = CY + IR * Math.sin(startAngle);
    const xi2 = CX + IR * Math.cos(endAngle),   yi2 = CY + IR * Math.sin(endAngle);
    const large = pct > 0.5 ? 1 : 0;
    return {
      ...c, pct, color: CAT_COLORS[c.name] || t.textDim,
      path: `M ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2} L ${xi2} ${yi2} A ${IR} ${IR} 0 ${large} 0 ${xi1} ${yi1} Z`,
    };
  });

  const activeData = active !== null ? segments[active] : null;

  return (
    <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
      <svg width={180} height={180} viewBox="0 0 180 180" style={{ flexShrink: 0 }}>
        {segments.map((s, i) => (
          <path
            key={i} d={s.path}
            fill={s.color}
            opacity={active === null ? 0.88 : active === i ? 1 : 0.35}
            style={{ cursor: "pointer", transition: "opacity 0.2s, transform 0.2s", transformOrigin: `${CX}px ${CY}px` }}
            transform={active === i ? "scale(1.04)" : "scale(1)"}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
          />
        ))}
        {/* Inner circle */}
        <circle cx={CX} cy={CY} r={IR - 2} fill={t.bgCard}/>
        {activeData ? (
          <>
            <text x={CX} y={CY - 8} textAnchor="middle" fontSize="10" fill={t.textMuted} fontFamily="'DM Sans',sans-serif">{activeData.name}</text>
            <text x={CX} y={CY + 8} textAnchor="middle" fontSize="13" fontWeight="700" fill={activeData.color} fontFamily="'Sora',sans-serif">{(activeData.pct * 100).toFixed(1)}%</text>
            <text x={CX} y={CY + 22} textAnchor="middle" fontSize="9" fill={t.textMuted} fontFamily="'DM Sans',sans-serif">{fmt(activeData.amount)}</text>
          </>
        ) : (
          <>
            <text x={CX} y={CY - 6} textAnchor="middle" fontSize="10" fill={t.textMuted} fontFamily="'DM Sans',sans-serif">Total</text>
            <text x={CX} y={CY + 12} textAnchor="middle" fontSize="14" fontWeight="700" fill={t.text} fontFamily="'Sora',sans-serif">{fmt(total)}</text>
          </>
        )}
      </svg>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10, minWidth: 140 }}>
        {segments.map((s, i) => (
          <div key={i}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            style={{
              display: "flex", alignItems: "center", gap: 10, cursor: "default",
              opacity: active === null ? 1 : active === i ? 1 : 0.4,
              transition: "opacity 0.2s",
            }}
          >
            <div style={{ width: 8, height: 8, borderRadius: 2, background: s.color, flexShrink: 0 }}/>
            <span style={{ fontSize: 13, color: t.text, fontFamily: "'DM Sans', sans-serif", flex: 1 }}>{s.name}</span>
            <span style={{ fontSize: 12, color: t.textMuted, fontFamily: "'DM Sans', sans-serif" }}>
              {(s.pct * 100).toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
