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
      <div className="min-h-screen bg-[#0D0F1A] text-[#E8E8F0]">
        <Navbar />
        <main className="max-w-7xl mx-auto px-6 py-8">
          <Outlet />
        </main>
        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </div>
    </ToastContext.Provider>
  );
}
