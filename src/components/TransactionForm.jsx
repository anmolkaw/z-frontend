import { useEffect, useMemo, useState } from 'react';

const emptyForm = {
  date: new Date().toISOString().slice(0, 10),
  amount: '',
  category: '',
  type: 'expense'
};

function TransactionForm({ initialTransaction, onSubmit, onCancel, categories, isSubmitting = false }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initialTransaction) {
      setForm({
        date: initialTransaction.date,
        amount: String(initialTransaction.amount),
        category: initialTransaction.category,
        type: initialTransaction.type
      });
      return;
    }

    setForm(emptyForm);
  }, [initialTransaction]);

  const formTitle = initialTransaction ? 'Edit Transaction' : 'Add New Transaction';

  const uniqueCategories = useMemo(() => Array.from(new Set(categories)).sort(), [categories]);

  const handleChange = (field) => (event) => {
    setForm((current) => ({
      ...current,
      [field]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const amount = Number(form.amount);
    if (!form.category.trim() || !form.date || Number.isNaN(amount) || amount <= 0) {
      return;
    }

    const didSucceed = await onSubmit({
      date: form.date,
      amount,
      category: form.category.trim(),
      type: form.type
    });

    if (didSucceed && !initialTransaction) {
      setForm(emptyForm);
    }
  };

  return (
    <section className="card p-4">
      <h3 className="text-base font-bold">{formTitle}</h3>
      <p className="mt-1 text-sm text-text-muted">
        {initialTransaction ? 'Update details and save changes.' : 'Create a transaction entry for your dashboard.'}
      </p>

      <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
        <label>
          <span className="label">Date</span>
          <input
            className="input-base"
            type="date"
            value={form.date}
            onChange={handleChange('date')}
            required
            disabled={isSubmitting}
          />
        </label>

        <label>
          <span className="label">Amount</span>
          <input
            className="input-base"
            type="number"
            value={form.amount}
            onChange={handleChange('amount')}
            min="0"
            step="0.01"
            placeholder="0.00"
            required
            disabled={isSubmitting}
          />
        </label>

        <label>
          <span className="label">Category</span>
          <input
            className="input-base"
            type="text"
            value={form.category}
            onChange={handleChange('category')}
            list="category-suggestions"
            placeholder="e.g. Groceries"
            required
            disabled={isSubmitting}
          />
          <datalist id="category-suggestions">
            {uniqueCategories.map((category) => (
              <option key={category} value={category} />
            ))}
          </datalist>
        </label>

        <label>
          <span className="label">Type</span>
          <select className="input-base" value={form.type} onChange={handleChange('type')} disabled={isSubmitting}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </label>

        <div className="flex gap-2 pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 rounded-xl bg-brand-primary px-3 py-2 text-sm font-bold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Saving...' : initialTransaction ? 'Save Changes' : 'Add Transaction'}
          </button>

          {initialTransaction && (
            <button
              type="button"
              onClick={onCancel}
              disabled={isSubmitting}
              className="rounded-xl border border-canvas-border px-3 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default TransactionForm;
