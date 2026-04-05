import { formatCurrency } from '../utils/formatters';

function InsightsPanel({ insights }) {
  const highestCategory = insights.highestSpendingCategory;
  const current = insights.monthlyTotals.current;
  const previous = insights.monthlyTotals.previous;
  const difference = current - previous;
  const percentageChange = previous > 0 ? (difference / previous) * 100 : null;

  return (
    <aside className="card p-5">
      <h3 className="text-base font-bold">Insights</h3>
      <p className="mt-1 text-sm text-text-muted">Auto-calculated observations from current data.</p>

      <div className="mt-4 space-y-3">
        <article className="rounded-xl border border-canvas-border p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">Highest spending category</p>
          <p className="mt-1 text-base font-bold">{highestCategory ? highestCategory.name : 'N/A'}</p>
          <p className="text-sm text-text-muted">
            {highestCategory ? formatCurrency(highestCategory.value) : 'No expenses available yet.'}
          </p>
        </article>

        <article className="rounded-xl border border-canvas-border p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">Monthly comparison</p>
          <p className="mt-1 text-sm text-text-muted">Current: {formatCurrency(current)}</p>
          <p className="text-sm text-text-muted">Previous: {formatCurrency(previous)}</p>
          <p className={`mt-1 text-sm font-semibold ${difference <= 0 ? 'text-success' : 'text-warning'}`}>
            {difference <= 0 ? 'Down' : 'Up'} {formatCurrency(Math.abs(difference))}
            {percentageChange !== null ? ` (${Math.abs(percentageChange).toFixed(1)}%)` : ''}
          </p>
        </article>

        <article className="rounded-xl border border-canvas-border p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">Net position</p>
          <p className={`mt-1 text-base font-bold ${insights.net >= 0 ? 'text-success' : 'text-danger'}`}>
            {formatCurrency(insights.net)}
          </p>
          <p className="text-sm text-text-muted">
            Largest transaction:{' '}
            <span className="font-semibold text-text">
              {insights.largestTransaction
                ? `${insights.largestTransaction.category} (${formatCurrency(insights.largestTransaction.amount)})`
                : 'N/A'}
            </span>
          </p>
        </article>
      </div>
    </aside>
  );
}

export default InsightsPanel;
