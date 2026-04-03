import { useApp } from "../../context/AppContext";
import { THEME, fmt } from "../../utils/theme";
import { MONTHLY_DATA } from "../../data/transactions";
import { useState } from "react";

export default function TrendChart() {
  const { darkMode } = useApp();
  const t = darkMode ? THEME.dark : THEME.light;
  const [hoverIdx, setHoverIdx] = useState(null);

  const data = MONTHLY_DATA.map(d => ({ ...d, net: d.income - d.expense }));
  const maxNet = Math.max(...data.map(d => d.income));
  const minNet = 0;
  const range = maxNet - minNet || 1;

  const W = 560, H = 160, PAD = { t: 16, r: 16, b: 32, l: 52 };
  const chartW = W - PAD.l - PAD.r;
  const chartH = H - PAD.t - PAD.b;

  const px = (i) => PAD.l + (i / (data.length - 1)) * chartW;
  const py = (v) => PAD.t + chartH - ((v - minNet) / range) * chartH;

  const incomePoints = data.map((d, i) => `${px(i)},${py(d.income)}`).join(" ");
  const netPoints    = data.map((d, i) => `${px(i)},${py(d.net)}`).join(" ");

  const areaIncome = `M ${px(0)},${py(data[0].income)} ` +
    data.map((d, i) => `L ${px(i)},${py(d.income)}`).slice(1).join(" ") +
    ` L ${px(data.length - 1)},${PAD.t + chartH} L ${PAD.l},${PAD.t + chartH} Z`;
  const areaNet = `M ${px(0)},${py(data[0].net)} ` +
    data.map((d, i) => `L ${px(i)},${py(d.net)}`).slice(1).join(" ") +
    ` L ${px(data.length - 1)},${PAD.t + chartH} L ${PAD.l},${PAD.t + chartH} Z`;

  const gridLines = [0, 0.25, 0.5, 0.75, 1].map(f => ({
    y: PAD.t + chartH * (1 - f),
    label: fmt(minNet + f * range),
  }));

  return (
    <div style={{ width: "100%", overflowX: "auto" }}>
      <div style={{ display: "flex", gap: 16, marginBottom: 16, flexWrap: "wrap" }}>
        {[
          { color: t.accent, label: "Income" },
          { color: t.green,  label: "Net Savings" },
        ].map(({ color, label }) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: t.textMuted, fontFamily: "'DM Sans', sans-serif" }}>
            <div style={{ width: 24, height: 2, background: color, borderRadius: 1 }} />
            {label}
          </div>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: W, display: "block" }}>
        <defs>
          <linearGradient id="gradIncome" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={t.accent} stopOpacity="0.15"/>
            <stop offset="100%" stopColor={t.accent} stopOpacity="0"/>
          </linearGradient>
          <linearGradient id="gradNet" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={t.green} stopOpacity="0.12"/>
            <stop offset="100%" stopColor={t.green} stopOpacity="0"/>
          </linearGradient>
        </defs>

        {/* Grid */}
        {gridLines.map((g, i) => (
          <g key={i}>
            <line x1={PAD.l} y1={g.y} x2={W - PAD.r} y2={g.y}
              stroke={t.border} strokeWidth="0.75" strokeDasharray="4,4"/>
            <text x={PAD.l - 6} y={g.y + 4} textAnchor="end"
              fontSize="9" fill={t.textDim} fontFamily="'DM Sans',sans-serif">{g.label}</text>
          </g>
        ))}

        {/* Month labels */}
        {data.map((d, i) => (
          <text key={i} x={px(i)} y={H - 4} textAnchor="middle"
            fontSize="10" fill={t.textMuted} fontFamily="'DM Sans',sans-serif">{d.month}</text>
        ))}

        {/* Area fills */}
        <path d={areaIncome} fill="url(#gradIncome)"/>
        <path d={areaNet} fill="url(#gradNet)"/>

        {/* Lines */}
        <polyline points={incomePoints} fill="none" stroke={t.accent} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"/>
        <polyline points={netPoints} fill="none" stroke={t.green} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"/>

        {/* Hover targets + dots */}
        {data.map((d, i) => (
          <g key={i}
            onMouseEnter={() => setHoverIdx(i)}
            onMouseLeave={() => setHoverIdx(null)}
          >
            <rect x={px(i) - 24} y={PAD.t} width={48} height={chartH} fill="transparent"/>
            {hoverIdx === i && (
              <>
                <line x1={px(i)} y1={PAD.t} x2={px(i)} y2={PAD.t + chartH}
                  stroke={t.borderDim} strokeWidth="1" strokeDasharray="3,3"/>
                <circle cx={px(i)} cy={py(d.income)} r="4" fill={t.bgCard} stroke={t.accent} strokeWidth="2"/>
                <circle cx={px(i)} cy={py(d.net)} r="4" fill={t.bgCard} stroke={t.green} strokeWidth="2"/>
                {/* Tooltip */}
                <rect x={px(i) - 60} y={PAD.t - 2} width={120} height={46} rx="6" fill={t.bgCard} stroke={t.border} strokeWidth="1"/>
                <text x={px(i)} y={PAD.t + 13} textAnchor="middle" fontSize="10" fontWeight="600" fill={t.text} fontFamily="'DM Sans',sans-serif">{d.month} 2024</text>
                <text x={px(i) - 8} y={PAD.t + 28} textAnchor="end" fontSize="9" fill={t.accent} fontFamily="'DM Sans',sans-serif">{fmt(d.income)}</text>
                <text x={px(i) + 8} y={PAD.t + 28} textAnchor="start" fontSize="9" fill={t.green} fontFamily="'DM Sans',sans-serif">{fmt(d.net)}</text>
              </>
            )}
            {hoverIdx !== i && (
              <>
                <circle cx={px(i)} cy={py(d.income)} r="3" fill={t.accent}/>
                <circle cx={px(i)} cy={py(d.net)} r="3" fill={t.green}/>
              </>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
