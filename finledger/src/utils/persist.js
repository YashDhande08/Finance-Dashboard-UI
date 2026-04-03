const STORAGE_KEY = "finledger_transactions_v1";

function isValidTransaction(t) {
  return (
    t &&
    typeof t.id === "number" &&
    typeof t.date === "string" &&
    typeof t.description === "string" &&
    typeof t.category === "string" &&
    typeof t.amount === "number" &&
    (t.type === "income" || t.type === "expense")
  );
}

export function loadStoredTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    if (!parsed.every(isValidTransaction)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveTransactionsToStorage(transactions) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch {
    /* quota / private mode */
  }
}

export function clearStoredTransactions() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}
