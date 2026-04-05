import { useEffect, useMemo, useState } from 'react';
import { Landmark, TrendingDown, TrendingUp } from 'lucide-react';
import Navbar from '../components/Navbar';
import SummaryCard from '../components/SummaryCard';
import BalanceLineChart from '../components/BalanceLineChart';
import SpendingPieChart from '../components/SpendingPieChart';
import FilterBar from '../components/FilterBar';
import TransactionTable from '../components/TransactionTable';
import TransactionForm from '../components/TransactionForm';
import InsightsPanel from '../components/InsightsPanel';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ToastStack from '../components/ToastStack';
import { useDashboardData } from '../hooks/useDashboardData';
import { useMockLoading } from '../hooks/useMockLoading';
import { useFinanceStore } from '../store/financeStore';
import { useToastStore } from '../store/toastStore';
import { downloadTransactionsCsv } from '../utils/csv';
import { formatCurrency } from '../utils/formatters';

function DashboardPage() {
  const role = useFinanceStore((state) => state.role);
  const transactions = useFinanceStore((state) => state.transactions);
  const searchTerm = useFinanceStore((state) => state.searchTerm);
  const filterType = useFinanceStore((state) => state.filterType);
  const sortBy = useFinanceStore((state) => state.sortBy);
  const isMutating = useFinanceStore((state) => state.isMutating);
  const mutationType = useFinanceStore((state) => state.mutationType);
  const mutationTargetId = useFinanceStore((state) => state.mutationTargetId);

  const setSearchTerm = useFinanceStore((state) => state.setSearchTerm);
  const setFilterType = useFinanceStore((state) => state.setFilterType);
  const setSortBy = useFinanceStore((state) => state.setSortBy);
  const resetFilters = useFinanceStore((state) => state.resetFilters);

  const addTransactionAsync = useFinanceStore((state) => state.addTransactionAsync);
  const updateTransactionAsync = useFinanceStore((state) => state.updateTransactionAsync);
  const deleteTransactionAsync = useFinanceStore((state) => state.deleteTransactionAsync);
  const showToast = useToastStore((state) => state.showToast);

  const { processedTransactions, summary, balanceTrendData, expenseCategoryData, insights } = useDashboardData();
  const isLoading = useMockLoading();
  const [editingTransactionId, setEditingTransactionId] = useState(null);

  const editingTransaction = useMemo(
    () => transactions.find((transaction) => transaction.id === editingTransactionId) || null,
    [transactions, editingTransactionId]
  );

  useEffect(() => {
    if (role !== 'admin') {
      setEditingTransactionId(null);
    }
  }, [role]);

  useEffect(() => {
    if (editingTransactionId && !editingTransaction) {
      setEditingTransactionId(null);
    }
  }, [editingTransactionId, editingTransaction]);

  const handleStartEdit = (transaction) => {
    if (role !== 'admin' || isMutating) return;
    setEditingTransactionId(transaction.id);
  };

  const handleStopEdit = () => {
    setEditingTransactionId(null);
  };

  const handleSubmitTransaction = async (payload) => {
    if (role !== 'admin' || isMutating) return false;

    try {
      if (editingTransactionId) {
        await updateTransactionAsync(editingTransactionId, payload);
        setEditingTransactionId(null);
        showToast({
          type: 'success',
          title: 'Transaction updated',
          message: `${payload.category} has been updated.`
        });
        return true;
      }

      await addTransactionAsync(payload);
      showToast({
        type: 'success',
        title: 'Transaction added',
        message: `${payload.category} has been added.`
      });
      return true;
    } catch (error) {
      showToast({
        type: 'error',
        title: 'Unable to save transaction',
        message: 'Please try again.'
      });
      return false;
    }
  };

  const handleDelete = async (id) => {
    if (role !== 'admin' || isMutating) return;
    const transaction = transactions.find((item) => item.id === id);

    if (id === editingTransactionId) {
      setEditingTransactionId(null);
    }

    try {
      await deleteTransactionAsync(id);
      showToast({
        type: 'success',
        title: 'Transaction deleted',
        message: transaction ? `${transaction.category} has been removed.` : 'Selected transaction was removed.'
      });
    } catch (error) {
      showToast({
        type: 'error',
        title: 'Unable to delete transaction',
        message: 'Please try again.'
      });
    }
  };

  const handleExport = () => {
    downloadTransactionsCsv(processedTransactions);
  };

  const categories = transactions.map((transaction) => transaction.category);

  return (
    <div className="min-h-screen">
      <Navbar onExport={handleExport} />

      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {isLoading ? (
          <LoadingSkeleton />
        ) : (
          <div className="space-y-6">
            <section className="grid gap-4 md:grid-cols-3">
              <SummaryCard title="Total Balance" value={formatCurrency(summary.totalBalance)} icon={Landmark} tone="neutral" />
              <SummaryCard title="Total Income" value={formatCurrency(summary.totalIncome)} icon={TrendingUp} tone="success" />
              <SummaryCard title="Total Expenses" value={formatCurrency(summary.totalExpenses)} icon={TrendingDown} tone="danger" />
            </section>

            <section className="grid gap-4 lg:grid-cols-2">
              <BalanceLineChart data={balanceTrendData} />
              <SpendingPieChart data={expenseCategoryData} />
            </section>

            <section className="grid gap-4 xl:grid-cols-[2fr_1fr]">
              <div className="space-y-4">
                <FilterBar
                  searchTerm={searchTerm}
                  filterType={filterType}
                  sortBy={sortBy}
                  onSearchChange={setSearchTerm}
                  onFilterTypeChange={setFilterType}
                  onSortByChange={setSortBy}
                  onReset={resetFilters}
                />

                <TransactionTable
                  transactions={processedTransactions}
                  role={role}
                  onEdit={handleStartEdit}
                  onDelete={handleDelete}
                  isMutating={isMutating}
                  mutationType={mutationType}
                  mutationTargetId={mutationTargetId}
                />
              </div>

              <div className="space-y-4">
                <InsightsPanel insights={insights} />
                {role === 'admin' && (
                  <TransactionForm
                    initialTransaction={editingTransaction}
                    onSubmit={handleSubmitTransaction}
                    onCancel={handleStopEdit}
                    categories={categories}
                    isSubmitting={isMutating && (mutationType === 'add' || mutationType === 'update')}
                  />
                )}
              </div>
            </section>
          </div>
        )}
      </main>
      <ToastStack />
    </div>
  );
}

export default DashboardPage;
