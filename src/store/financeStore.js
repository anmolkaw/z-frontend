import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { initialTransactions } from '../data/transactions';
import { mockCreateTransaction, mockDeleteTransaction, mockUpdateTransaction } from '../utils/mockApi';

function generateTransactionId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  return `tx-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export const useFinanceStore = create(
  persist(
    (set, get) => ({
      role: 'viewer',
      isDarkMode: false,
      transactions: initialTransactions,
      isMutating: false,
      mutationType: null,
      mutationTargetId: null,
      searchTerm: '',
      filterType: 'all',
      sortBy: 'date-desc',

      setRole: (role) => set({ role }),
      toggleDarkMode: () => set({ isDarkMode: !get().isDarkMode }),

      setSearchTerm: (searchTerm) => set({ searchTerm }),
      setFilterType: (filterType) => set({ filterType }),
      setSortBy: (sortBy) => set({ sortBy }),
      resetFilters: () =>
        set({
          searchTerm: '',
          filterType: 'all',
          sortBy: 'date-desc'
        }),

      addTransaction: (transaction) =>
        set({
          transactions: [{ ...transaction, id: generateTransactionId() }, ...get().transactions]
        }),

      updateTransaction: (id, updates) =>
        set({
          transactions: get().transactions.map((transaction) =>
            transaction.id === id ? { ...transaction, ...updates } : transaction
          )
        }),

      deleteTransaction: (id) =>
        set({
          transactions: get().transactions.filter((transaction) => transaction.id !== id)
        }),

      addTransactionAsync: async (transaction) => {
        set({ isMutating: true, mutationType: 'add', mutationTargetId: null });

        try {
          const created = await mockCreateTransaction(transaction);
          const createdTransaction = { ...created, id: generateTransactionId() };

          set({
            transactions: [createdTransaction, ...get().transactions],
            isMutating: false,
            mutationType: null,
            mutationTargetId: null
          });

          return createdTransaction;
        } catch (error) {
          set({ isMutating: false, mutationType: null, mutationTargetId: null });
          throw error;
        }
      },

      updateTransactionAsync: async (id, updates) => {
        set({ isMutating: true, mutationType: 'update', mutationTargetId: id });

        try {
          await mockUpdateTransaction(id, updates);

          set({
            transactions: get().transactions.map((transaction) =>
              transaction.id === id ? { ...transaction, ...updates } : transaction
            ),
            isMutating: false,
            mutationType: null,
            mutationTargetId: null
          });

          return { id, ...updates };
        } catch (error) {
          set({ isMutating: false, mutationType: null, mutationTargetId: null });
          throw error;
        }
      },

      deleteTransactionAsync: async (id) => {
        set({ isMutating: true, mutationType: 'delete', mutationTargetId: id });

        try {
          await mockDeleteTransaction(id);

          set({
            transactions: get().transactions.filter((transaction) => transaction.id !== id),
            isMutating: false,
            mutationType: null,
            mutationTargetId: null
          });

          return id;
        } catch (error) {
          set({ isMutating: false, mutationType: null, mutationTargetId: null });
          throw error;
        }
      }
    }),
    {
      name: 'finance-dashboard-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        role: state.role,
        isDarkMode: state.isDarkMode,
        transactions: state.transactions,
        searchTerm: state.searchTerm,
        filterType: state.filterType,
        sortBy: state.sortBy
      })
    }
  )
);
