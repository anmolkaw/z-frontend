import { create } from 'zustand';

let toastCount = 0;

function buildToastId() {
  toastCount += 1;
  return `toast-${Date.now()}-${toastCount}`;
}

export const useToastStore = create((set, get) => ({
  toasts: [],

  showToast: ({ title, message, type = 'info', duration = 3200 }) => {
    const id = buildToastId();

    set((state) => ({
      toasts: [...state.toasts, { id, title, message, type }]
    }));

    setTimeout(() => {
      get().removeToast(id);
    }, duration);

    return id;
  },

  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id)
    }))
}));
