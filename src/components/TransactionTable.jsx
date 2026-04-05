import { Pencil, Trash2 } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/formatters';

function TypeBadge({ type }) {
  const className =
    type === 'income'
      ? 'bg-success/15 text-success border-success/30'
      : 'bg-danger/15 text-danger border-danger/30';

  return (
    <span className={`inline-flex rounded-full border px-2 py-0.5 text-xs font-semibold uppercase ${className}`}>
      {type}
    </span>
  );
}

function TransactionTable({
  transactions,
  role,
  onEdit,
  onDelete,
  isMutating = false,
  mutationType = null,
  mutationTargetId = null
}) {
  if (!transactions.length) {
    return (
      <div className="card p-8 text-center">
        <p className="text-lg font-semibold">No transactions found</p>
        <p className="mt-1 text-sm text-text-muted">Try adjusting filters or add a new transaction as admin.</p>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <div className="hidden overflow-x-auto md:block">
        <table className="min-w-full text-sm">
          <thead className="bg-canvas/70 text-left text-xs uppercase tracking-wide text-text-muted">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3 text-right">Amount</th>
              {role === 'admin' && <th className="px-4 py-3 text-right">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => {
              const isRowDeleting = mutationType === 'delete' && mutationTargetId === transaction.id;
              const isRowUpdating = mutationType === 'update' && mutationTargetId === transaction.id;

              return (
                <tr key={transaction.id} className="border-t border-canvas-border/80">
                  <td className="px-4 py-3">{formatDate(transaction.date)}</td>
                  <td className="px-4 py-3 font-semibold">{transaction.category}</td>
                  <td className="px-4 py-3">
                    <TypeBadge type={transaction.type} />
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-semibold ${
                      transaction.type === 'income' ? 'text-success' : 'text-danger'
                    }`}
                  >
                    {transaction.type === 'income' ? '+' : '-'}
                    {formatCurrency(transaction.amount)}
                  </td>
                  {role === 'admin' && (
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => onEdit(transaction)}
                          disabled={isMutating}
                          className="inline-flex rounded-lg border border-canvas-border p-2 transition hover:bg-canvas disabled:cursor-not-allowed disabled:opacity-50"
                          aria-label={`Edit ${transaction.category}`}
                          title={isRowUpdating ? 'Saving...' : 'Edit'}
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(transaction.id)}
                          disabled={isMutating}
                          className="inline-flex rounded-lg border border-danger/40 p-2 text-danger transition hover:bg-danger/10 disabled:cursor-not-allowed disabled:opacity-50"
                          aria-label={`Delete ${transaction.category}`}
                          title={isRowDeleting ? 'Deleting...' : 'Delete'}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 p-4 md:hidden">
        {transactions.map((transaction) => {
          const isRowDeleting = mutationType === 'delete' && mutationTargetId === transaction.id;
          const isRowUpdating = mutationType === 'update' && mutationTargetId === transaction.id;

          return (
            <article key={transaction.id} className="rounded-xl border border-canvas-border p-3">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-text-muted">{formatDate(transaction.date)}</p>
                  <h4 className="text-base font-bold">{transaction.category}</h4>
                </div>
                <TypeBadge type={transaction.type} />
              </div>

              <p
                className={`mt-2 text-lg font-bold ${
                  transaction.type === 'income' ? 'text-success' : 'text-danger'
                }`}
              >
                {transaction.type === 'income' ? '+' : '-'}
                {formatCurrency(transaction.amount)}
              </p>

              {role === 'admin' && (
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(transaction)}
                    disabled={isMutating}
                    className="flex-1 rounded-lg border border-canvas-border px-3 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isRowUpdating ? 'Saving...' : 'Edit'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(transaction.id)}
                    disabled={isMutating}
                    className="flex-1 rounded-lg border border-danger/40 px-3 py-2 text-sm font-semibold text-danger disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isRowDeleting ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default TransactionTable;
