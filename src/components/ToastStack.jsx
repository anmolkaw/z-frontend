import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { useToastStore } from '../store/toastStore';

function ToastCard({ toast, onClose }) {
  const config = {
    success: {
      icon: CheckCircle2,
      border: 'border-success/35',
      iconColor: 'text-success'
    },
    error: {
      icon: AlertTriangle,
      border: 'border-danger/35',
      iconColor: 'text-danger'
    },
    info: {
      icon: Info,
      border: 'border-brand-secondary/35',
      iconColor: 'text-brand-secondary'
    }
  }[toast.type] || {
    icon: Info,
    border: 'border-canvas-border',
    iconColor: 'text-brand-secondary'
  };

  const Icon = config.icon;

  return (
    <article
      className={`toast-enter pointer-events-auto w-[min(92vw,24rem)] rounded-2xl border bg-canvas-card p-3 shadow-soft ${config.border}`}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-start gap-3">
        <Icon size={18} className={`mt-0.5 ${config.iconColor}`} />

        <div className="min-w-0 flex-1">
          <h4 className="text-sm font-bold leading-tight">{toast.title}</h4>
          {toast.message && <p className="mt-1 text-sm text-text-muted">{toast.message}</p>}
        </div>

        <button
          type="button"
          onClick={() => onClose(toast.id)}
          className="rounded-lg border border-canvas-border p-1 text-text-muted transition hover:bg-canvas"
          aria-label="Dismiss notification"
        >
          <X size={14} />
        </button>
      </div>
    </article>
  );
}

function ToastStack() {
  const toasts = useToastStore((state) => state.toasts);
  const removeToast = useToastStore((state) => state.removeToast);

  if (!toasts.length) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed right-3 top-3 z-50 flex flex-col gap-2 sm:right-6 sm:top-6">
      {toasts.map((toast) => (
        <ToastCard key={toast.id} toast={toast} onClose={removeToast} />
      ))}
    </div>
  );
}

export default ToastStack;
