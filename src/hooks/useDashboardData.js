import { useMemo } from 'react';
import { useFinanceStore } from '../store/financeStore';
import {
  getBalanceTrendData,
  getExpenseCategoryData,
  getInsights,
  getProcessedTransactions,
  getSummaryStats
} from '../utils/transactionUtils';

export function useDashboardData() {
  const transactions = useFinanceStore((state) => state.transactions);
  const searchTerm = useFinanceStore((state) => state.searchTerm);
  const filterType = useFinanceStore((state) => state.filterType);
  const sortBy = useFinanceStore((state) => state.sortBy);

  return useMemo(() => {
    const processedTransactions = getProcessedTransactions(transactions, {
      searchTerm,
      filterType,
      sortBy
    });

    const summaryStats = getSummaryStats(transactions);

    return {
      processedTransactions,
      summary: {
        ...summaryStats,
        totalBalance: summaryStats.totalIncome - summaryStats.totalExpenses
      },
      balanceTrendData: getBalanceTrendData(transactions),
      expenseCategoryData: getExpenseCategoryData(transactions),
      insights: getInsights(transactions)
    };
  }, [transactions, searchTerm, filterType, sortBy]);
}
