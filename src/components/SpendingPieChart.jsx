import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { formatCurrency } from '../utils/formatters';

const COLORS = ['#0ea5e9', '#0f766e', '#f97316', '#22c55e', '#e11d48', '#a16207', '#0284c7'];

function SpendingPieChart({ data }) {
  if (!data.length) {
    return (
      <section className="card p-6">
        <h3 className="text-base font-bold">Spending Breakdown</h3>
        <p className="mt-4 text-sm text-text-muted">No expense data available for category analysis.</p>
      </section>
    );
  }

  return (
    <section className="card p-4 sm:p-5">
      <h3 className="text-base font-bold">Spending Breakdown</h3>
      <p className="mt-1 text-sm text-text-muted">Expense distribution by category.</p>

      <div className="mt-4 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={95}
              innerRadius={54}
              paddingAngle={3}
            >
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => formatCurrency(value)} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-1 grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
        {data.map((item, index) => (
          <div key={item.name} className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
            <span className="truncate text-text-muted">{item.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SpendingPieChart;
