/**
 * AppContext
 * Central source of truth for transactions, filters, role-based behavior, and UI preferences.
 */

import {
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
  useEffect,
} from "react";
import { TRANSACTIONS } from "../data/transactions";
import { fetchTransactions } from "../api/mockTransactionsApi";
import { loadStoredTransactions, saveTransactionsToStorage } from "../utils/persist";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    const stored = loadStoredTransactions();
    return stored !== null ? stored : [];
  });
  const [dataReady, setDataReady] = useState(() => loadStoredTransactions() !== null);
  const [role, setRole] = useState("admin");
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sortKey, setSortKey] = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [activeNav, setActiveNav] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Only fetch seed data when there is no cached snapshot in localStorage
    if (dataReady) return;
    let cancelled = false;
    (async () => {
      try {
        const data = await fetchTransactions();
        if (!cancelled) {
          setTransactions(data);
          setDataReady(true);
        }
      } catch {
        if (!cancelled) {
          setTransactions([...TRANSACTIONS]);
          setDataReady(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [dataReady]);

  useEffect(() => {
    // Persist transactions so subsequent visits can skip the mock API
    if (!dataReady) return;
    saveTransactionsToStorage(transactions);
  }, [transactions, dataReady]);

  const stats = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + t.amount, 0);
    const expense = transactions
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + Math.abs(t.amount), 0);
    return { income, expense, balance: income - expense };
  }, [transactions]);

  const categoryTotals = useMemo(() => {
    const map = {};
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + Math.abs(t.amount);
      });
    return Object.entries(map)
      .map(([name, amount]) => ({ name, amount }))
      .sort((a, b) => b.amount - a.amount);
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    let list = [...transactions];
    if (search) {
      list = list.filter(
        (t) =>
          t.description.toLowerCase().includes(search.toLowerCase()) ||
          t.category.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (filterType !== "all") list = list.filter((t) => t.type === filterType);
    if (filterCategory !== "all") {
      list = list.filter((t) => t.category === filterCategory);
    }
    if (dateFrom) list = list.filter((t) => t.date >= dateFrom);
    if (dateTo) list = list.filter((t) => t.date <= dateTo);
    // Stable sort used by the transactions table and exports
    list.sort((a, b) => {
      const av = sortKey === "amount" ? Math.abs(a.amount) : a[sortKey];
      const bv = sortKey === "amount" ? Math.abs(b.amount) : b[sortKey];
      return sortDir === "asc" ? (av > bv ? 1 : -1) : av < bv ? 1 : -1;
    });
    return list;
  }, [
    transactions,
    search,
    filterType,
    filterCategory,
    dateFrom,
    dateTo,
    sortKey,
    sortDir,
  ]);

  const addTransaction = useCallback(
    (tx) => {
      if (role !== "admin") return;
      setTransactions((prev) => [{ ...tx, id: Date.now() }, ...prev]);
    },
    [role]
  );

  const updateTransaction = useCallback(
    (tx) => {
      if (role !== "admin") return;
      setTransactions((prev) => prev.map((t) => (t.id === tx.id ? tx : t)));
    },
    [role]
  );

  const deleteTransaction = useCallback(
    (id) => {
      if (role !== "admin") return;
      setTransactions((prev) => prev.filter((t) => t.id !== id));
    },
    [role]
  );

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  return (
    <AppContext.Provider
      value={{
        transactions,
        dataReady,
        stats,
        categoryTotals,
        filteredTransactions,
        role,
        setRole,
        search,
        setSearch,
        filterType,
        setFilterType,
        filterCategory,
        setFilterCategory,
        dateFrom,
        setDateFrom,
        dateTo,
        setDateTo,
        sortKey,
        sortDir,
        toggleSort,
        activeNav,
        setActiveNav,
        darkMode,
        setDarkMode,
        addTransaction,
        updateTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
