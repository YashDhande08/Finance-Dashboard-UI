function escapeCsvCell(value) {
  const s = String(value ?? "");
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function downloadBlob(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportTransactionsCsv(transactions, filenameBase = "finledger-transactions") {
  const headers = ["id", "date", "description", "category", "type", "amount"];
  const lines = [headers.join(",")];
  for (const t of transactions) {
    lines.push(
      [
        escapeCsvCell(t.id),
        escapeCsvCell(t.date),
        escapeCsvCell(t.description),
        escapeCsvCell(t.category),
        escapeCsvCell(t.type),
        escapeCsvCell(t.amount),
      ].join(",")
    );
  }
  const stamp = new Date().toISOString().slice(0, 10);
  downloadBlob(`${filenameBase}-${stamp}.csv`, lines.join("\r\n"), "text/csv;charset=utf-8");
}

export function exportTransactionsJson(transactions, filenameBase = "finledger-transactions") {
  const stamp = new Date().toISOString().slice(0, 10);
  const body = JSON.stringify(transactions, null, 2);
  downloadBlob(`${filenameBase}-${stamp}.json`, body, "application/json;charset=utf-8");
}
