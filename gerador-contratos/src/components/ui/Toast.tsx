import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import type { Toast as ToastType } from '../../hooks/useToast';

interface ToastContainerProps {
  toasts: ToastType[];
  onDismiss: (id: number) => void;
}

const icons = {
  success: <CheckCircle size={16} className="text-[var(--success)]" />,
  error: <XCircle size={16} className="text-[var(--error)]" />,
  info: <Info size={16} className="text-[var(--info)]" />,
};

const borderColors = {
  success: 'border-[var(--success)]/20',
  error: 'border-[var(--error)]/20',
  info: 'border-[var(--info)]/20',
};

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center gap-3 bg-[var(--bg-surface)] border ${borderColors[toast.type]} rounded-xl px-4 py-3 shadow-2xl min-w-[300px] animate-slide-up backdrop-blur-md`}
        >
          {icons[toast.type]}
          <span className="text-sm text-[var(--text-primary)] flex-1">
            {toast.message}
          </span>
          <button
            onClick={() => onDismiss(toast.id)}
            className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
