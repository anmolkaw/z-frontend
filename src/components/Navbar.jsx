import { Download, Moon, Sun } from 'lucide-react';
import { useFinanceStore } from '../store/financeStore';

function Navbar({ onExport }) {
  const role = useFinanceStore((state) => state.role);
  const setRole = useFinanceStore((state) => state.setRole);
  const isDarkMode = useFinanceStore((state) => state.isDarkMode);
  const toggleDarkMode = useFinanceStore((state) => state.toggleDarkMode);

  return (
    <header className="sticky top-0 z-20 border-b border-canvas-border/70 bg-canvas/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">Finance Dashboard</h1>
            <p className="text-sm text-text-muted">Track balance, monitor spending, and act on insights.</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onExport}
              className="inline-flex items-center gap-2 rounded-xl border border-canvas-border bg-canvas-card px-3 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow"
            >
              <Download size={16} />
              Export CSV
            </button>

            <button
              type="button"
              onClick={toggleDarkMode}
              className="inline-flex items-center gap-2 rounded-xl border border-canvas-border bg-canvas-card px-3 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
              {isDarkMode ? 'Light' : 'Dark'}
            </button>

            <label className="inline-flex items-center gap-2 rounded-xl border border-canvas-border bg-canvas-card px-3 py-2 text-sm font-semibold">
              Role
              <select
                className="bg-transparent text-sm outline-none"
                value={role}
                onChange={(event) => setRole(event.target.value)}
              >
                <option value="viewer">Viewer</option>
                <option value="admin">Admin</option>
              </select>
            </label>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
