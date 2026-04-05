import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { formatCurrency } from '../utils/formatters';

function BalanceLineChart({ data }) {
  if (!data.length) {
    return (
      <section className="card p-6">
        <h3 className="text-base font-bold">Balance Trend</h3>
        <p className="mt-4 text-sm text-text-muted">Not enough data to build balance trend.</p>
      </section>
    );
  }

  return (
    <section className="card p-4 sm:p-5">
      <h3 className="text-base font-bold">Balance Trend</h3>
      <p className="mt-1 text-sm text-text-muted">Running balance movement over time.</p>

      <div className="mt-4 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 4" stroke="rgba(148, 163, 184, 0.25)" />
            <XAxis dataKey="date" tick={{ fontSize: 11 }} interval="preserveStartEnd" />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(value) => `$${Math.round(value)}`} />
            <Tooltip formatter={(value) => formatCurrency(value)} />
            <Line
              type="monotone"
              dataKey="balance"
              stroke="rgb(var(--color-brand-secondary))"
              strokeWidth={2.5}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default BalanceLineChart;
