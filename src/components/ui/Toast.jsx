import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiCheck, FiAlertCircle, FiX } from 'react-icons/fi';

const ToastContext = createContext(null);

let idCounter = 0;

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  const push = useCallback(
    (toast) => {
      const id = ++idCounter;
      const t = { id, duration: 4000, type: 'success', ...toast };
      setToasts((list) => [...list, t]);
      if (t.duration) setTimeout(() => dismiss(id), t.duration);
      return id;
    },
    [dismiss],
  );

  const value = useMemo(
    () => ({
      success: (message, opts) => push({ ...opts, type: 'success', message }),
      error: (message, opts) => push({ ...opts, type: 'error', message }),
      dismiss,
    }),
    [push, dismiss],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed bottom-6 right-6 z-[100] flex w-full max-w-sm flex-col gap-2">
        <AnimatePresence initial={false}>
          {toasts.map((t) => {
            const Icon = t.type === 'error' ? FiAlertCircle : FiCheck;
            const tag = t.type === 'error' ? '[ ERR ]' : '[ OK  ]';
            const color = t.type === 'error' ? 'text-red-400 border-red-400/40' : 'text-accent border-accent/40';
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, x: 30, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 30, scale: 0.96 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className={`pointer-events-auto flex items-start gap-3 border bg-term-panel/95 p-3.5 font-mono text-xs shadow-term-soft backdrop-blur-md ${color}`}
              >
                <Icon className="mt-0.5 h-4 w-4 shrink-0" />
                <div className="flex-1 leading-relaxed text-term-text">
                  <span className="mr-2 text-[10px] tracking-wider opacity-70">{tag}</span>
                  {t.message}
                </div>
                <button
                  onClick={() => dismiss(t.id)}
                  aria-label="Dismiss"
                  className="text-term-muted transition hover:text-accent"
                >
                  <FiX className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
  return ctx;
};
