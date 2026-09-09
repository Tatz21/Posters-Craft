import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../lib/theme';
import {
  CheckCircle2,
  AlertCircle,
  Info,
  X,
  Sparkles,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';

export type ToastType = 'success' | 'info' | 'warning' | 'error';

export interface ToastAction {
  label: string;
  onClick?: () => void;
  href?: string;
  icon?: React.ReactNode;
}

export interface ToastItem {
  id: string;
  type?: ToastType;
  title: string;
  description?: string;
  duration?: number;
  action?: ToastAction;
}

interface ToastContextType {
  toast: (options: Omit<ToastItem, 'id'>) => string;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    ({ type = 'success', title, description, duration = 6000, action }: Omit<ToastItem, 'id'>) => {
      const id = 'toast-' + Math.random().toString(36).substring(2, 9);
      const newToast: ToastItem = { id, type, title, description, duration, action };

      setToasts((prev) => [...prev.slice(-3), newToast]); // Keep up to 4 toasts visible at once

      if (duration > 0) {
        setTimeout(() => {
          dismissToast(id);
        }, duration);
      }

      return id;
    },
    [dismissToast]
  );

  return (
    <ToastContext.Provider value={{ toast, dismissToast }}>
      {children}

      {/* Floating Toast Notification Container (Bottom-Right) */}
      <div
        className="fixed bottom-5 right-5 z-[9990] flex flex-col gap-3 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
        role="region"
        aria-label="Notification Toasts"
      >
        <AnimatePresence mode="sync">
          {toasts.map((t) => (
            <ToastCard key={t.id} item={t} onDismiss={() => dismissToast(t.id)} />
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

const ToastCard: React.FC<{ item: ToastItem; onDismiss: () => void }> = ({ item, onDismiss }) => {
  const [progress, setProgress] = useState(100);
  const { theme } = useTheme();
  const isLight = theme === 'light';

  useEffect(() => {
    if (!item.duration || item.duration <= 0) return;
    const intervalTime = 40;
    const step = (intervalTime / item.duration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev - step;
        return next <= 0 ? 0 : next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [item.duration]);

  const getIcon = () => {
    switch (item.type) {
      case 'info':
        return <Info className="w-5 h-5 text-sky-400" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-amber-500" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-rose-500" />;
      case 'success':
      default:
        return <CheckCircle2 className="w-5 h-5 text-[#F27D26]" />;
    }
  };

  const getBorderColor = () => {
    if (isLight) {
      switch (item.type) {
        case 'info':
          return 'border-sky-300 shadow-[0_10px_30px_rgba(56,189,248,0.15)]';
        case 'warning':
          return 'border-amber-300 shadow-[0_10px_30px_rgba(245,158,11,0.15)]';
        case 'error':
          return 'border-rose-300 shadow-[0_10px_30px_rgba(244,63,94,0.15)]';
        case 'success':
        default:
          return 'border-[#F27D26]/40 shadow-[0_12px_32px_rgba(0,0,0,0.1),0_0_20px_rgba(242,125,38,0.12)]';
      }
    }
    switch (item.type) {
      case 'info':
        return 'border-sky-500/30 shadow-[0_0_20px_rgba(56,189,248,0.12)]';
      case 'warning':
        return 'border-amber-500/30 shadow-[0_0_20px_rgba(245,158,11,0.12)]';
      case 'error':
        return 'border-rose-500/30 shadow-[0_0_20px_rgba(244,63,94,0.12)]';
      case 'success':
      default:
        return 'border-[#F27D26]/35 shadow-[0_10px_35px_rgba(0,0,0,0.6),0_0_25px_rgba(242,125,38,0.18)]';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.18 } }}
      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
      className={`pointer-events-auto relative overflow-hidden rounded-2xl backdrop-blur-2xl border ${getBorderColor()} p-4 transition-colors ${
        isLight
          ? 'bg-white/98 text-neutral-900 shadow-xl'
          : 'bg-[#111111]/95 text-[#F5F5F0]'
      }`}
      role="status"
      aria-live="polite"
    >
      {/* Top Subtle Brand Highlight Shimmer */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#F27D26] to-transparent opacity-80" />

      <div className="flex items-start gap-3.5">
        {/* Leading Status Icon */}
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 border ${
          isLight ? 'bg-neutral-100 border-neutral-200' : 'bg-white/5 border-white/10'
        }`}>
          {getIcon()}
        </div>

        {/* Text Content */}
        <div className="flex-1 min-w-0 pr-1">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-mono font-bold tracking-wider text-[#F27D26] uppercase">
              PostersCraft
            </span>
            <span className={`text-xs ${isLight ? 'text-neutral-400' : 'text-white/30'}`}>•</span>
            <span className={`text-[10px] font-mono ${isLight ? 'text-neutral-500' : 'text-white/45'}`}>Just now</span>
          </div>

          <h4 className={`text-sm font-bold mt-0.5 leading-snug tracking-tight ${
            isLight ? 'text-neutral-900' : 'text-[#F5F5F0]'
          }`}>
            {item.title}
          </h4>

          {item.description && (
            <p className={`text-xs mt-1 leading-relaxed line-clamp-3 font-normal ${
              isLight ? 'text-neutral-600' : 'text-white/65'
            }`}>
              {item.description}
            </p>
          )}

          {/* Optional Action Button */}
          {item.action && (
            <div className={`mt-3 pt-2.5 border-t flex items-center gap-2 ${
              isLight ? 'border-neutral-200' : 'border-white/10'
            }`}>
              {item.action.href ? (
                <a
                  href={item.action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F27D26] text-white hover:bg-[#ff8e3d] text-xs font-bold transition-all shadow-sm"
                >
                  {item.action.icon || <ExternalLink className="w-3.5 h-3.5" />}
                  <span>{item.action.label}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={item.action.onClick}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F27D26] text-white hover:bg-[#ff8e3d] text-xs font-bold transition-all shadow-sm"
                >
                  {item.action.icon}
                  <span>{item.action.label}</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Manual Dismiss Button */}
        <button
          type="button"
          onClick={onDismiss}
          className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
            isLight
              ? 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100'
              : 'text-white/40 hover:text-white hover:bg-white/10'
          }`}
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Countdown Progress Bar */}
      {item.duration && item.duration > 0 && (
        <div className={`absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden ${
          isLight ? 'bg-neutral-100' : 'bg-white/5'
        }`}>
          <div
            className="h-full bg-gradient-to-r from-[#F27D26] to-[#ff914d] transition-all duration-75 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </motion.div>
  );
};
