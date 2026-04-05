import { formatMonthLabel } from './formatters';

function toTimestamp(dateValue) {
  return new Date(dateValue).getTime();
}

function sortByDate(transactions, direction = 'desc') {
  const multiplier = direction === 'asc' ? 1 : -1;
  return [...transactions].sort((a, b) => multiplier * (toTimestamp(a.date) - toTimestamp(b.date)));
}

export function getProcessedTransactions(transactions, { searchTerm, filterType, sortBy }) {
  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filtered = transactions.filter((transaction) => {
    const matchesType = filterType === 'all' || transaction.type === filterType;
    const searchable = `${transaction.category} ${transaction.type} ${transaction.date}`.toLowerCase();
    const matchesSearch = !normalizedSearch || searchable.includes(normalizedSearch);
    return matchesType && matchesSearch;
  });

  switch (sortBy) {
    case 'date-asc':
      return sortByDate(filtered, 'asc');
    case 'date-desc':
      return sortByDate(filtered, 'desc');
    case 'amount-asc':
      return [...filtered].sort((a, b) => a.amount - b.amount);
    case 'amount-desc':
      return [...filtered].sort((a, b) => b.amount - a.amount);
    default:
      return sortByDate(filtered, 'desc');
  }
}

export function getSummaryStats(transactions) {
  return transactions.reduce(
    (accumulator, transaction) => {
      if (transaction.type === 'income') {
        accumulator.totalIncome += transaction.amount;
      } else {
        accumulator.totalExpenses += transaction.amount;
      }

      return accumulator;
    },
    {
      totalIncome: 0,
      totalExpenses: 0
    }
  );
}

export function getBalanceTrendData(transactions) {
  const sorted = sortByDate(transactions, 'asc');
  let runningBalance = 0;

  return sorted.map((transaction) => {
    runningBalance += transaction.type === 'income' ? transaction.amount : -transaction.amount;

    return {
      date: formatMonthLabel(transaction.date),
      balance: runningBalance
    };
  });
}

export function getExpenseCategoryData(transactions) {
  const expenses = transactions.filter((transaction) => transaction.type === 'expense');

  const grouped = expenses.reduce((accumulator, transaction) => {
    const categoryTotal = accumulator.get(transaction.category) || 0;
    accumulator.set(transaction.category, categoryTotal + transaction.amount);
    return accumulator;
  }, new Map());

  return Array.from(grouped.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

export function getInsights(transactions) {
  const expenseData = getExpenseCategoryData(transactions);
  const highestSpendingCategory = expenseData[0] || null;

  const now = new Date();
  const currentMonthKey = `${now.getFullYear()}-${now.getMonth()}`;
  const previousMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const previousMonthKey = `${previousMonth.getFullYear()}-${previousMonth.getMonth()}`;

  const monthlyTotals = transactions.reduce(
    (accumulator, transaction) => {
      if (transaction.type !== 'expense') {
        return accumulator;
      }

      const date = new Date(transaction.date);
      const key = `${date.getFullYear()}-${date.getMonth()}`;

      if (key === currentMonthKey) {
        accumulator.current += transaction.amount;
      }

      if (key === previousMonthKey) {
        accumulator.previous += transaction.amount;
      }

      return accumulator;
    },
    { current: 0, previous: 0 }
  );

  const { totalIncome, totalExpenses } = getSummaryStats(transactions);
  const net = totalIncome - totalExpenses;

  const largestTransaction = [...transactions].sort((a, b) => b.amount - a.amount)[0] || null;

  return {
    highestSpendingCategory,
    monthlyTotals,
    net,
    largestTransaction
  };
}
