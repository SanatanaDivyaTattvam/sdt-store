'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastItem {
  id: string;
  type: ToastType;
  message: string;
}

interface ToastContextValue {
  showToast: (message: string, type?: ToastType, durationMs?: number) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastType = 'info', durationMs = 3500) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, type, message }]);
      window.setTimeout(() => dismiss(id), durationMs);
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed top-20 right-3 sm:right-5 z-[100] flex flex-col gap-2 max-w-[92vw] sm:max-w-sm pointer-events-none"
      >
        {toasts.map((t) => {
          const style =
            t.type === 'success'
              ? 'bg-[#F0FAF2] border-[#2D5A36] text-[#1D4025]'
              : t.type === 'error'
                ? 'bg-[#FFF1F2] border-[#9E0000] text-[#6E1818]'
                : 'bg-[#FCF8F0] border-[#B8862D] text-[#3D1409]';
          return (
            <div
              key={t.id}
              role="status"
              className={`pointer-events-auto flex items-start gap-2.5 rounded-xl border-2 px-4 py-3 shadow-lg text-sm font-semibold ${style}`}
            >
              {t.type === 'success' && <CheckCircle2 className="w-5 h-5 shrink-0 text-[#2D5A36] mt-0.5" />}
              {t.type === 'error' && <AlertTriangle className="w-5 h-5 shrink-0 text-[#9E0000] mt-0.5" />}
              {t.type === 'info' && <Info className="w-5 h-5 shrink-0 text-[#B8862D] mt-0.5" />}
              <span className="flex-1 leading-snug">{t.message}</span>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                aria-label="Dismiss notification"
                className="p-0.5 rounded hover:bg-black/5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return { showToast: () => {} };
  }
  return ctx;
}
