/**
 * TransactionsPage
 * High-level container for the transactions view: filters, table/cards, exports, and role-based actions.
 */

import { useState, useMemo, Fragment } from "react";
import { useApp } from "../../context/AppContext";
import { THEME, fmt, fmtDate, CAT_COLORS } from "../../utils/theme";
import { Card, Badge, Button } from "../../components/ui/Card";
import TransactionModal from "../../components/ui/TransactionModal";
import { CATEGORIES } from "../../data/transactions";
import { exportTransactionsCsv, exportTransactionsJson } from "../../utils/exportTransactions";
import { useBreakpoint } from "../../hooks/useBreakpoint";

function SortIcon({ active, dir }) {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ opacity: active ? 1 : 0.3, marginLeft: 4 }}>
      {active && dir === "asc"
        ? <polyline points="18 15 12 9 6 15"/>
        : <polyline points="6 9 12 15 18 9"/>}
    </svg>
  );
}

function monthHeading(ym) {
  const [y, mo] = ym.split("-");
  const d = new Date(Number(y), Number(mo) - 1, 1);
  return d.toLocaleString("en-US", { month: "long", year: "numeric" });
}

export default function TransactionsPage() {
  const {
    filteredTransactions, role, darkMode,
    search, setSearch,
    filterType, setFilterType,
    filterCategory, setFilterCategory,
    dateFrom, setDateFrom,
    dateTo, setDateTo,
    sortKey, sortDir, toggleSort,
    deleteTransaction,
  } = useApp();
  const t = darkMode ? THEME.dark : THEME.light;

  const [modal, setModal] = useState(null);
  const [groupByMonth, setGroupByMonth] = useState(false);

  const isAdmin = role === "admin";
  const compact = useBreakpoint(640);

  const groupedByMonth = useMemo(() => {
    // Group rows by YYYY-MM so we can optionally render month headers
    const m = new Map();
    for (const tx of filteredTransactions) {
      const k = tx.date.slice(0, 7);
      if (!m.has(k)) m.set(k, []);
      m.get(k).push(tx);
    }
    return Array.from(m.entries()).sort((a, b) => b[0].localeCompare(a[0]));
  }, [filteredTransactions]);

  const COLS = [
    { key: "description", label: "Description",  sortable: false },
    { key: "category",    label: "Category",     sortable: false },
    { key: "date",        label: "Date",          sortable: true  },
    { key: "type",        label: "Type",          sortable: false },
    { key: "amount",      label: "Amount",        sortable: true  },
    ...(isAdmin ? [{ key: "actions", label: "", sortable: false }] : []),
  ];

  const colSpan = isAdmin ? 6 : 5;

  const renderRow = (tx) => (
    <tr key={tx.id}
      style={{ transition: "background 0.12s" }}
      onMouseEnter={e => e.currentTarget.style.background = darkMode ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.018)"}
      onMouseLeave={e => e.currentTarget.style.background = "transparent"}
    >
      <td style={tdStyle(t)}>{tx.description}</td>
      <td style={tdStyle(t)}>
        <Badge color={CAT_COLORS[tx.category] || t.textMuted} bg={`${CAT_COLORS[tx.category] || t.textMuted}18`}>
          {tx.category}
        </Badge>
      </td>
      <td style={{ ...tdStyle(t), color: t.textMuted }}>{fmtDate(tx.date)}</td>
      <td style={tdStyle(t)}>
        <Badge
          color={tx.type === "income" ? t.green : t.red}
          bg={tx.type === "income" ? t.greenSoft : t.redSoft}
        >
          {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)}
        </Badge>
      </td>
      <td style={{ ...tdStyle(t), textAlign: "right", fontWeight: 600, color: tx.type === "income" ? t.green : t.red }}>
        {tx.type === "income" ? "+" : "–"}{fmt(tx.amount)}
      </td>
      {isAdmin && (
        <td style={{ ...tdStyle(t), textAlign: "right" }}>
          <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
            <button
              onClick={() => setModal({ mode: "edit", transaction: tx })}
              style={actionBtn(t, false)}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
            </button>
            <button
              onClick={() => { if (window.confirm("Delete this transaction?")) deleteTransaction(tx.id); }}
              style={actionBtn(t, true)}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/>
                <path d="M10 11v6"/><path d="M14 11v6"/>
                <path d="M9 6V4h6v2"/>
              </svg>
            </button>
          </div>
        </td>
      )}
    </tr>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {modal && (
        <TransactionModal
          mode={modal.mode}
          transaction={modal.transaction}
          onClose={() => setModal(null)}
        />
      )}

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
          <svg style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: t.textMuted }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search transactions..."
            style={{
              width: "100%", boxSizing: "border-box",
              paddingLeft: 32, paddingRight: 12, height: 38,
              background: t.bgCard, border: `1px solid ${t.border}`,
              borderRadius: 9, color: t.text,
              fontFamily: "'DM Sans', sans-serif", fontSize: 13, outline: "none",
            }}
          />
        </div>

        <select value={filterType} onChange={e => setFilterType(e.target.value)} style={selStyle(t)}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)} style={selStyle(t)}>
          <option value="all">All Categories</option>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>

        <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: t.textMuted, cursor: "pointer", userSelect: "none" }}>
          <input
            type="checkbox"
            checked={groupByMonth}
            onChange={e => setGroupByMonth(e.target.checked)}
            style={{ accentColor: t.accent }}
          />
          Group by month
        </label>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <Button
            variant="ghost"
            onClick={() => exportTransactionsCsv(filteredTransactions)}
            disabled={filteredTransactions.length === 0}
          >
            Export CSV
          </Button>
          <Button
            variant="ghost"
            onClick={() => exportTransactionsJson(filteredTransactions)}
            disabled={filteredTransactions.length === 0}
          >
            Export JSON
          </Button>
        </div>

        {isAdmin && (
          <Button variant="primary" onClick={() => setModal({ mode: "add" })}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add Transaction
          </Button>
        )}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
        <span style={{ fontSize: 12, color: t.textMuted, fontFamily: "'DM Sans', sans-serif" }}>Date range:</span>
        <input
          type="date"
          value={dateFrom}
          onChange={e => setDateFrom(e.target.value)}
          style={dateInputStyle(t)}
        />
        <span style={{ color: t.textMuted, fontSize: 13 }}>to</span>
        <input
          type="date"
          value={dateTo}
          onChange={e => setDateTo(e.target.value)}
          style={dateInputStyle(t)}
        />
        {(dateFrom || dateTo) && (
          <button
            type="button"
            onClick={() => { setDateFrom(""); setDateTo(""); }}
            style={{
              background: "none",
              border: "none",
              color: t.accent,
              cursor: "pointer",
              fontSize: 13,
              fontFamily: "'DM Sans', sans-serif",
              textDecoration: "underline",
            }}
          >
            Clear dates
          </button>
        )}
      </div>

      <div style={{ fontSize: 13, color: t.textMuted, fontFamily: "'DM Sans', sans-serif" }}>
        {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? "s" : ""}
        {groupByMonth && ` · ${groupedByMonth.length} month${groupedByMonth.length !== 1 ? "s" : ""}`}
        {!isAdmin && (
          <span style={{
            marginLeft: 8, fontSize: 11, padding: "2px 8px", borderRadius: 20,
            background: t.amberSoft, color: t.amber, fontWeight: 600,
          }}>
            View only
          </span>
        )}
      </div>

      <Card>
        {filteredTransactions.length === 0 ? (
          <div style={{ padding: 60, textAlign: "center" }}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>🔍</div>
            <div style={{ fontSize: 15, color: t.text, fontWeight: 600, fontFamily: "'Sora', sans-serif", marginBottom: 6 }}>No transactions found</div>
            <div style={{ fontSize: 13, color: t.textMuted, fontFamily: "'DM Sans', sans-serif" }}>Try adjusting your filters or search query.</div>
          </div>
        ) : (
          <>
            {compact ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {filteredTransactions.map(tx => (
                  <div key={tx.id} style={{
                    padding: "10px 12px",
                    borderBottom: `1px solid ${t.borderDim}`,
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
                      <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                        <Badge color={CAT_COLORS[tx.category] || t.textMuted} bg={`${CAT_COLORS[tx.category] || t.textMuted}18`}>
                          {tx.category}
                        </Badge>
                        <Badge
                          color={tx.type === "income" ? t.green : t.red}
                          bg={tx.type === "income" ? t.greenSoft : t.redSoft}
                        >
                          {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)}
                        </Badge>
                      </div>
                      <div style={{ fontSize: 12, color: t.textMuted, fontFamily: "'DM Sans', sans-serif", whiteSpace: "nowrap" }}>
                        {fmtDate(tx.date)}
                      </div>
                    </div>
                    {isAdmin && (
                      <div style={{ marginTop: 6, display: "flex", gap: 6, justifyContent: "flex-end" }}>
                        <button
                          onClick={() => setModal({ mode: "edit", transaction: tx })}
                          style={actionBtn(t, false)}
                        >
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                          </svg>
                        </button>
                        <button
                          onClick={() => { if (window.confirm("Delete this transaction?")) deleteTransaction(tx.id); }}
                          style={actionBtn(t, true)}
                        >
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/>
                            <path d="M10 11v6"/><path d="M14 11v6"/>
                            <path d="M9 6V4h6v2"/>
                          </svg>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 600 }}>
                  <thead>
                    <tr>
                      {COLS.map(col => (
                        <th key={col.key}
                          onClick={col.sortable ? () => toggleSort(col.key) : undefined}
                          style={{
                            padding: "12px 16px", textAlign: col.key === "amount" ? "right" : "left",
                            fontSize: 11, fontWeight: 600, letterSpacing: 0.4,
                            color: sortKey === col.key ? t.accent : t.textMuted,
                            fontFamily: "'DM Sans', sans-serif",
                            borderBottom: `1px solid ${t.border}`,
                            cursor: col.sortable ? "pointer" : "default",
                            whiteSpace: "nowrap",
                            userSelect: "none",
                          }}
                        >
                          <span style={{ display: "inline-flex", alignItems: "center" }}>
                            {col.label.toUpperCase()}
                            {col.sortable && <SortIcon active={sortKey === col.key} dir={sortDir}/>}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {groupByMonth
                      ? groupedByMonth.map(([ym, rows]) => (
                        <Fragment key={ym}>
                          <tr>
                            <td
                              colSpan={colSpan}
                              style={{
                                padding: "10px 16px 8px",
                                fontSize: 12,
                                fontWeight: 700,
                                fontFamily: "'Sora', sans-serif",
                                color: t.accent,
                                background: darkMode ? "rgba(62,107,245,0.08)" : "rgba(62,107,245,0.06)",
                                borderBottom: `1px solid ${t.borderDim}`,
                              }}
                            >
                              {monthHeading(ym)}
                            </td>
                          </tr>
                          {rows.map(renderRow)}
                        </Fragment>
                      ))
                      : filteredTransactions.map(renderRow)}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </Card>
    </div>
  );
}

const tdStyle = (t) => ({
  padding: "13px 16px",
  fontSize: 13,
  color: t.text,
  fontFamily: "'DM Sans', sans-serif",
  borderBottom: `1px solid ${t.borderDim}`,
  verticalAlign: "middle",
});

const selStyle = (t) => ({
  height: 38, padding: "0 10px",
  background: t.bgCard, border: `1px solid ${t.border}`,
  borderRadius: 9, color: t.text,
  fontFamily: "'DM Sans', sans-serif", fontSize: 13, outline: "none",
  cursor: "pointer",
});

const dateInputStyle = (t) => ({
  height: 36,
  padding: "0 10px",
  background: t.bgCard,
  border: `1px solid ${t.border}`,
  borderRadius: 9,
  color: t.text,
  fontFamily: "'DM Sans', sans-serif",
  fontSize: 13,
  outline: "none",
});

const actionBtn = (t, isDanger) => ({
  width: 28, height: 28, borderRadius: 6, border: `1px solid ${t.border}`,
  background: "transparent", cursor: "pointer",
  display: "inline-flex", alignItems: "center", justifyContent: "center",
  color: isDanger ? t.red : t.textMuted,
  transition: "background 0.12s, color 0.12s",
});
