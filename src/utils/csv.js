function escapeCsvField(value) {
  const stringValue = String(value ?? '');
  if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }
  return stringValue;
}

export function downloadTransactionsCsv(transactions) {
  const headers = ['id', 'date', 'amount', 'category', 'type'];
  const rows = transactions.map((transaction) =>
    headers.map((header) => escapeCsvField(transaction[header])).join(',')
  );

  const csv = [headers.join(','), ...rows].join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.setAttribute('download', `transactions-${new Date().toISOString().slice(0, 10)}.csv`);
  link.click();

  URL.revokeObjectURL(url);
}
