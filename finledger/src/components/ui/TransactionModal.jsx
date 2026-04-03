/**
 * TransactionModal
 * Modal form for creating or editing a single transaction with basic validation.
 */

import { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { THEME, CAT_COLORS } from "../../utils/theme";
import { CATEGORIES } from "../../data/transactions";
import { Button } from "./Card";

export default function TransactionModal({ mode, transaction, onClose }) {
  const { addTransaction, updateTransaction, darkMode } = useApp();
  const t = darkMode ? THEME.dark : THEME.light;
  const isEdit = mode === "edit";

  const empty = { date: "", description: "", category: "Software", amount: "", type: "expense" };
  const [form, setForm] = useState(isEdit && transaction ? { ...transaction, amount: Math.abs(transaction.amount) } : empty);
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    // Basic client-side checks to keep the payload consistent
    const e = {};
    if (!form.date) e.date = "Required";
    if (!form.description.trim()) e.description = "Required";
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) e.amount = "Enter a positive number";
    return e;
  };

  const handleSave = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    // Expenses stored as negative amounts to simplify aggregations
    const amount = form.type === "expense" ? -Math.abs(Number(form.amount)) : Math.abs(Number(form.amount));
    if (isEdit) updateTransaction({ ...form, amount });
    else addTransaction({ ...form, amount });
    onClose();
  };

  const inputStyle = (err) => ({
    width: "100%", boxSizing: "border-box",
    background: t.bg, border: `1px solid ${err ? t.red : t.border}`,
    borderRadius: 8, padding: "9px 12px",
    color: t.text, fontFamily: "'DM Sans', sans-serif", fontSize: 13,
    outline: "none",
  });

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
      backdropFilter: "blur(3px)",
    }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div style={{
        background: t.bgCard, border: `1px solid ${t.border}`,
        borderRadius: 20, padding: 28, width: 420, maxWidth: "92vw",
        boxShadow: t.shadowMd,
        animation: "slideUp 0.2s ease",
      }}>
        <style>{`@keyframes slideUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }`}</style>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: t.text, fontFamily: "'Sora', sans-serif" }}>
            {isEdit ? "Edit Transaction" : "New Transaction"}
          </h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: t.textMuted, fontSize: 22 }}>×</button>
        </div>

        {/* Type toggle */}
        <div style={{ display: "flex", gap: 6, marginBottom: 18, background: t.bg, borderRadius: 10, padding: 4 }}>
          {["expense", "income"].map(tp => (
            <button key={tp} onClick={() => set("type", tp)} style={{
              flex: 1, padding: "7px", borderRadius: 8, border: "none",
              background: form.type === tp ? (tp === "income" ? t.green : t.red) : "transparent",
              color: form.type === tp ? "#fff" : t.textMuted,
              fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600,
              cursor: "pointer", transition: "all 0.15s", textTransform: "capitalize",
            }}>
              {tp}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Field label="Description" error={errors.description}>
            <input value={form.description} onChange={e => set("description", e.target.value)} placeholder="e.g. AWS Services" style={inputStyle(errors.description)} />
          </Field>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <Field label="Date" error={errors.date}>
              <input type="date" value={form.date} onChange={e => set("date", e.target.value)} style={inputStyle(errors.date)} />
            </Field>
            <Field label="Amount (USD)" error={errors.amount}>
              <input type="number" value={form.amount} onChange={e => set("amount", e.target.value)} placeholder="0" style={inputStyle(errors.amount)} />
            </Field>
          </div>
          <Field label="Category">
            <select value={form.category} onChange={e => set("category", e.target.value)} style={inputStyle()}>
              {CATEGORIES.filter(c => c !== "Income").map(c => <option key={c}>{c}</option>)}
            </select>
          </Field>
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
          <Button variant="outline" onClick={onClose} style={{ flex: 1, justifyContent: "center" }}>Cancel</Button>
          <Button variant="primary" onClick={handleSave} style={{ flex: 1, justifyContent: "center" }}>
            {isEdit ? "Save Changes" : "Add Transaction"}
          </Button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, error, children }) {
  const { darkMode } = useApp();
  const t = darkMode ? THEME.dark : THEME.light;
  return (
    <div>
      <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: t.textMuted, marginBottom: 5, fontFamily: "'DM Sans', sans-serif" }}>
        {label}
      </label>
      {children}
      {error && <div style={{ fontSize: 11, color: t.red, marginTop: 3 }}>{error}</div>}
    </div>
  );
}
