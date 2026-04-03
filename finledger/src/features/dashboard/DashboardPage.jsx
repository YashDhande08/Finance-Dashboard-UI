/**
 * DashboardPage
 * Overview of balance, income, expenses, charts, and a small recent-transactions preview.
 */

import { useApp } from "../../context/AppContext";
import { useBreakpoint } from "../../hooks/useBreakpoint";
import { THEME, fmt, fmtDate, CAT_COLORS } from "../../utils/theme";
import { StatCard, Card, Badge } from "../../components/ui/Card";
import TrendChart from "../../components/charts/TrendChart";
import DonutChart from "../../components/charts/DonutChart";

function BalanceIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>
  </svg>;
}
function IncomeIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
    <polyline points="17 6 23 6 23 12"/>
  </svg>;
}
function ExpenseIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/>
    <polyline points="17 18 23 18 23 12"/>
  </svg>;
}

export default function DashboardPage() {
  const { stats, transactions, darkMode } = useApp();
  const t = darkMode ? THEME.dark : THEME.light;
  const stack = useBreakpoint(900);
  const compactList = useBreakpoint(640);

  // For now we treat June as the "current" period for the overview strip
  const recent = transactions.filter(tx => tx.date.startsWith("2024-06")).slice(0, 5);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: stack ? "1fr" : "repeat(3, 1fr)", gap: 16 }}>
        <StatCard
          label="Total Balance"
          value={fmt(stats.balance)}
          icon={<BalanceIcon/>}
          color={t.accent}
          colorSoft={t.accentSoft}
          delta={12.4}
          deltaLabel="vs last month"
        />
        <StatCard
          label="Total Income"
          value={fmt(stats.income)}
          icon={<IncomeIcon/>}
          color={t.green}
          colorSoft={t.greenSoft}
          delta={8.1}
          deltaLabel="vs last month"
        />
        <StatCard
          label="Total Expenses"
          value={fmt(stats.expense)}
          icon={<ExpenseIcon/>}
          color={t.red}
          colorSoft={t.redSoft}
          delta={-3.2}
          deltaLabel="vs last month"
        />
      </div>

      {/* Charts row */}
      <div style={{ display: "grid", gridTemplateColumns: stack ? "1fr" : "1.6fr 1fr", gap: 16 }}>
        <Card style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: t.text, fontFamily: "'Sora', sans-serif" }}>Balance Trend</div>
              <div style={{ fontSize: 12, color: t.textMuted, fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>Jan – Jun 2024</div>
            </div>
          </div>
          <TrendChart/>
        </Card>

        <Card style={{ padding: 24 }}>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: t.text, fontFamily: "'Sora', sans-serif" }}>Spending Breakdown</div>
            <div style={{ fontSize: 12, color: t.textMuted, fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>By category</div>
          </div>
          <DonutChart/>
        </Card>
      </div>

      {/* Recent transactions */}
      <Card style={{ padding: 24 }}>
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: t.text, fontFamily: "'Sora', sans-serif" }}>Recent Transactions</div>
          <div style={{ fontSize: 12, color: t.textMuted, fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>June 2024</div>
        </div>
        {recent.length === 0 ? (
          <div style={{ padding: 40, textAlign: "center" }}>
            <div style={{ fontSize: 28, marginBottom: 10 }}>📋</div>
            <div style={{ fontSize: 14, color: t.text, fontWeight: 600, fontFamily: "'Sora', sans-serif", marginBottom: 6 }}>No recent transactions</div>
            <div style={{ fontSize: 13, color: t.textMuted, fontFamily: "'DM Sans', sans-serif" }}>No June 2024 transactions in the dataset yet.</div>
          </div>
        ) : compactList ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {recent.map(tx => (
              <div key={tx.id} style={{
                padding: "10px 12px",
                borderRadius: 10,
                border: `1px solid ${t.borderDim}`,
                background: darkMode ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.9)",
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: t.text, fontFamily: "'DM Sans', sans-serif" }}>
                    {tx.description}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: tx.type === "income" ? t.green : t.red, whiteSpace: "nowrap" }}>
                    {tx.type === "income" ? "+" : "–"}{fmt(tx.amount)}
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <Badge color={CAT_COLORS[tx.category] || t.textMuted} bg={`${CAT_COLORS[tx.category] || t.textMuted}18`}>
                      {tx.category}
                    </Badge>
                  </div>
                  <div style={{ fontSize: 12, color: t.textMuted, fontFamily: "'DM Sans', sans-serif", whiteSpace: "nowrap" }}>
                    {fmtDate(tx.date)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 600 }}>
              <thead>
                <tr>
                  {["Description", "Category", "Date", "Amount"].map(h => (
                    <th key={h} style={{ textAlign: h === "Amount" ? "right" : "left", padding: "0 12px 10px", fontSize: 11, fontWeight: 600, color: t.textMuted, fontFamily: "'DM Sans', sans-serif", borderBottom: `1px solid ${t.border}`, letterSpacing: 0.3 }}>
                      {h.toUpperCase()}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recent.map(tx => (
                  <tr key={tx.id}
                    style={{ transition: "background 0.12s", cursor: "default" }}
                    onMouseEnter={e => e.currentTarget.style.background = darkMode ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                  >
                    <td style={{ padding: "12px", fontSize: 13, color: t.text, fontFamily: "'DM Sans', sans-serif", borderBottom: `1px solid ${t.borderDim}` }}>
                      {tx.description}
                    </td>
                    <td style={{ padding: "12px", borderBottom: `1px solid ${t.borderDim}` }}>
                      <Badge color={CAT_COLORS[tx.category] || t.textMuted} bg={`${CAT_COLORS[tx.category] || t.textMuted}18`}>
                        {tx.category}
                      </Badge>
                    </td>
                    <td style={{ padding: "12px", fontSize: 13, color: t.textMuted, fontFamily: "'DM Sans', sans-serif", borderBottom: `1px solid ${t.borderDim}` }}>
                      {fmtDate(tx.date)}
                    </td>
                    <td style={{ padding: "12px", fontSize: 13, fontWeight: 600, color: tx.type === "income" ? t.green : t.red, fontFamily: "'DM Sans', sans-serif", textAlign: "right", borderBottom: `1px solid ${t.borderDim}` }}>
                      {tx.type === "income" ? "+" : "–"}{fmt(tx.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
