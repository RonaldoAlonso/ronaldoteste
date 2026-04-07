import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import type { Toast as ToastType } from '../../hooks/useToast';

interface ToastContainerProps {
  toasts: ToastType[];
  onDismiss: (id: number) => void;
}

const icons = {
  success: <CheckCircle size={18} className="text-emerald-400" />,
  error: <XCircle size={18} className="text-red-400" />,
  info: <Info size={18} className="text-blue-400" />,
};

const borderColors = {
  success: 'border-emerald-500/30',
  error: 'border-red-500/30',
  info: 'border-blue-500/30',
};

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center gap-3 bg-[#161830] border ${borderColors[toast.type]} rounded-xl px-4 py-3 shadow-xl min-w-[300px] animate-slide-up`}
        >
          {icons[toast.type]}
          <span className="text-sm text-[#E8E8F0] flex-1">
            {toast.message}
          </span>
          <button
            onClick={() => onDismiss(toast.id)}
            className="text-[#8B8DA3] hover:text-[#E8E8F0] transition-colors cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
