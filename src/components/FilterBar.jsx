import { Search, SlidersHorizontal } from 'lucide-react';

function FilterBar({
  searchTerm,
  filterType,
  sortBy,
  onSearchChange,
  onFilterTypeChange,
  onSortByChange,
  onReset
}) {
  return (
    <div className="card p-4">
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-text-muted">
        <SlidersHorizontal size={15} />
        Filters
      </div>

      <div className="grid gap-3 md:grid-cols-4">
        <label className="md:col-span-2">
          <span className="label">Search</span>
          <div className="relative">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              className="input-base pl-9"
              type="text"
              value={searchTerm}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search category, date, type"
            />
          </div>
        </label>

        <label>
          <span className="label">Type</span>
          <select
            className="input-base"
            value={filterType}
            onChange={(event) => onFilterTypeChange(event.target.value)}
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>

        <label>
          <span className="label">Sort</span>
          <select className="input-base" value={sortBy} onChange={(event) => onSortByChange(event.target.value)}>
            <option value="date-desc">Date (Newest)</option>
            <option value="date-asc">Date (Oldest)</option>
            <option value="amount-desc">Amount (High-Low)</option>
            <option value="amount-asc">Amount (Low-High)</option>
          </select>
        </label>
      </div>

      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={onReset}
          className="rounded-lg border border-canvas-border px-3 py-1.5 text-sm font-semibold transition hover:bg-canvas"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default FilterBar;
