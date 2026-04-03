import { TRANSACTIONS } from "../data/transactions";

const DELAY_MS = 450;

/**
 * Simulates loading transactions from a remote API (mock).
 * Returns a fresh copy of the seed dataset after a short delay.
 */
export function fetchTransactions() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(TRANSACTIONS.map((t) => ({ ...t })));
    }, DELAY_MS);
  });
}
