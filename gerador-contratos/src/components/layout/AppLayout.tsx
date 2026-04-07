import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { ToastContainer } from '../ui/Toast';
import { useToast } from '../../hooks/useToast';
import { createContext, useContext } from 'react';

type ToastFn = (message: string, type?: 'success' | 'error' | 'info') => void;
const ToastContext = createContext<ToastFn>(() => {});

export function useToastContext() {
  return useContext(ToastContext);
}

export function AppLayout() {
  const { toasts, showToast, dismissToast } = useToast();

  return (
    <ToastContext.Provider value={showToast}>
      <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
        {/* Subtle radial glow at top */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[var(--accent)]/[0.03] rounded-full blur-[120px] pointer-events-none" />
        <Navbar />
        <main className="max-w-7xl mx-auto px-6 py-10 relative">
          <Outlet />
        </main>
        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </div>
    </ToastContext.Provider>
  );
}
