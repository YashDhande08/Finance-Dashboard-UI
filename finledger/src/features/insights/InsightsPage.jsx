/**
 * InsightsPage
 * Derives higher-level insights from transactions and monthly aggregates (top categories, trends, narratives).
 */

import { useApp } from "../../context/AppContext";
import { useBreakpoint } from "../../hooks/useBreakpoint";
import { THEME, fmt, CAT_COLORS } from "../../utils/theme";
import { Card } from "../../components/ui/Card";
import { MONTHLY_DATA } from "../../data/transactions";

function InsightCard({ icon, title, value, sub, color, colorSoft }) {
  const { darkMode } = useApp();
  const t = darkMode ? THEME.dark : THEME.light;
  return (
    <Card hoverable style={{ padding: "20px 22px", display: "flex", gap: 16, alignItems: "flex-start" }}>
      <div style={{
        width: 44, height: 44, borderRadius: 12, flexShrink: 0,
        background: colorSoft, color,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: 12, color: t.textMuted, fontFamily: "'DM Sans', sans-serif", marginBottom: 5 }}>{title}</div>
        <div style={{ fontSize: 20, fontWeight: 700, color, fontFamily: "'Sora', sans-serif" }}>{value}</div>
        {sub && <div style={{ fontSize: 12, color: t.textMuted, fontFamily: "'DM Sans', sans-serif", marginTop: 4 }}>{sub}</div>}
      </div>
    </Card>
  );
}

export default function InsightsPage() {
  const { categoryTotals, stats, transactions, darkMode } = useApp();
  const t = darkMode ? THEME.dark : THEME.light;
  const stack = useBreakpoint(900);

  const topCat = categoryTotals[0];
  const totalExpense = categoryTotals.reduce((s, c) => s + c.amount, 0);
  const savingsRate = stats.income > 0 ? ((stats.balance / stats.income) * 100).toFixed(1) : 0;

  // Compare the latest month to the previous one to highlight expense drift
  const junExp = transactions.filter(tx => tx.type === "expense" && tx.date.startsWith("2024-06")).reduce((s, t) => s + Math.abs(t.amount), 0);
  const mayExp = transactions.filter(tx => tx.type === "expense" && tx.date.startsWith("2024-05")).reduce((s, t) => s + Math.abs(t.amount), 0);
  const momChange = mayExp > 0 ? ((junExp - mayExp) / mayExp * 100) : 0;

  const maxMonth = MONTHLY_DATA.reduce((a, b) => a.income > b.income ? a : b);
  const minExpMonth = MONTHLY_DATA.reduce((a, b) => a.expense < b.expense ? a : b);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Key insight cards */}
      <div style={{ display: "grid", gridTemplateColumns: stack ? "1fr" : "repeat(3, 1fr)", gap: 16 }}>
        <InsightCard
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>}
          title="Highest Spending Category"
          value={topCat?.name || "—"}
          sub={totalExpense > 0 && topCat
            ? `${fmt(topCat.amount)} · ${((topCat.amount / totalExpense) * 100).toFixed(1)}% of expenses`
            : "No expense transactions yet"}
          color={CAT_COLORS[topCat?.name] || t.accent}
          colorSoft={`${CAT_COLORS[topCat?.name] || t.accent}18`}
        />
        <InsightCard
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>}
          title="Month-over-Month Expenses"
          value={`${momChange >= 0 ? "+" : ""}${momChange.toFixed(1)}%`}
          sub={`Jun ${fmt(junExp)} vs May ${fmt(mayExp)}`}
          color={momChange <= 0 ? t.green : t.red}
          colorSoft={momChange <= 0 ? t.greenSoft : t.redSoft}
        />
        <InsightCard
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>}
          title="Savings Rate"
          value={`${savingsRate}%`}
          sub={`${fmt(stats.balance)} saved of ${fmt(stats.income)} earned`}
          color={t.purple}
          colorSoft={t.purpleSoft}
        />
      </div>

      {/* Monthly comparison */}
      <div style={{ display: "grid", gridTemplateColumns: stack ? "1fr" : "1.2fr 1fr", gap: 16 }}>
        <Card style={{ padding: 24 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: t.text, fontFamily: "'Sora', sans-serif", marginBottom: 4 }}>Monthly Comparison</div>
          <div style={{ fontSize: 12, color: t.textMuted, fontFamily: "'DM Sans', sans-serif", marginBottom: 20 }}>Income vs Expenses by month</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {MONTHLY_DATA.map(m => {
              const net = m.income - m.expense;
              const maxInc = Math.max(...MONTHLY_DATA.map(d => d.income));
              return (
                <div key={m.month}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <span style={{ fontSize: 13, color: t.text, fontWeight: 500, fontFamily: "'DM Sans', sans-serif" }}>{m.month}</span>
                    <div style={{ display: "flex", gap: 12, fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>
                      <span style={{ color: t.accent }}>{fmt(m.income)}</span>
                      <span style={{ color: t.red }}>–{fmt(m.expense)}</span>
                      <span style={{ fontWeight: 600, color: net > 0 ? t.green : t.red }}>{net > 0 ? "+" : ""}{fmt(net)}</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 3, height: 5 }}>
                    <div style={{ flex: m.income / maxInc, background: t.accent, borderRadius: 4, opacity: 0.7 }}/>
                    <div style={{ flex: m.expense / maxInc, background: t.red, borderRadius: 4, opacity: 0.7 }}/>
                    <div style={{ flex: (maxInc - m.income - m.expense) / maxInc }}/>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Category breakdown */}
        <Card style={{ padding: 24 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: t.text, fontFamily: "'Sora', sans-serif", marginBottom: 4 }}>Category Breakdown</div>
          <div style={{ fontSize: 12, color: t.textMuted, fontFamily: "'DM Sans', sans-serif", marginBottom: 20 }}>Spending distribution</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {categoryTotals.length === 0 ? (
              <div style={{ padding: "24px 8px", textAlign: "center", color: t.textMuted, fontFamily: "'DM Sans', sans-serif", fontSize: 13 }}>
                No categories to show — add expenses to see distribution here.
              </div>
            ) : categoryTotals.map(c => {
              const pct = totalExpense > 0 ? (c.amount / totalExpense * 100) : 0;
              const color = CAT_COLORS[c.name] || t.textMuted;
              return (
                <div key={c.name}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                      <div style={{ width: 8, height: 8, borderRadius: 2, background: color }}/>
                      <span style={{ fontSize: 13, color: t.text, fontFamily: "'DM Sans', sans-serif" }}>{c.name}</span>
                    </div>
                    <div style={{ display: "flex", gap: 10, fontSize: 12, color: t.textMuted, fontFamily: "'DM Sans', sans-serif" }}>
                      <span>{fmt(c.amount)}</span>
                      <span style={{ minWidth: 34, textAlign: "right", color, fontWeight: 600 }}>{pct.toFixed(1)}%</span>
                    </div>
                  </div>
                  <div style={{ height: 4, background: t.borderDim, borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: 4, transition: "width 0.6s ease" }}/>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Observations */}
      <Card style={{ padding: 24 }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: t.text, fontFamily: "'Sora', sans-serif", marginBottom: 16 }}>Key Observations</div>
        <div style={{ display: "grid", gridTemplateColumns: stack ? "1fr" : "repeat(3, 1fr)", gap: 14 }}>
          {[
            {
              title: "Peak Income Month",
              body: `${maxMonth.month} was your strongest month at ${fmt(maxMonth.income)}, boosted by multiple client payments and freelance work.`,
              color: t.accent, bg: t.accentSoft,
              icon: "📈",
            },
            {
              title: "Lowest Expense Month",
              body: `${minExpMonth.month} had the lowest expenses at ${fmt(minExpMonth.expense)}. This shows strong cost discipline during that period.`,
              color: t.green, bg: t.greenSoft,
              icon: "💡",
            },
            {
              title: "Software Subscription Trend",
              body: `Recurring software costs (AWS, Figma, GitHub) account for a consistent fixed expense. Consider auditing unused tools.`,
              color: t.amber, bg: t.amberSoft,
              icon: "🔧",
            },
          ].map(obs => (
            <div key={obs.title} style={{
              background: obs.bg, borderRadius: 12, padding: 18,
              border: `1px solid ${obs.color}20`,
            }}>
              <div style={{ fontSize: 22, marginBottom: 8 }}>{obs.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: obs.color, fontFamily: "'Sora', sans-serif", marginBottom: 6 }}>{obs.title}</div>
              <div style={{ fontSize: 13, color: t.textMuted, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.6 }}>{obs.body}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
