import { AnimatePresence, motion } from 'motion/react';
import { Award, CheckCircle2, Info, ShieldAlert, Sparkles, X } from 'lucide-react';
import { useToasts } from '../../store/useGameStore';
import { EASE_SMOOTH } from '../../config/motion';

export function ToastSystem() {
  const { toasts, dismissToast } = useToasts();

  return (
    <div
      className="fixed bottom-[74px] inset-x-3 sm:left-auto sm:right-5 sm:w-80 lg:bottom-5 z-50 flex flex-col gap-2.5 pointer-events-none"
      aria-live="polite"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const iconMap = {
            info: <Info className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />,
            success: <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />,
            warning: <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />,
            achievement: <Award className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" />,
            levelup: <Sparkles className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />,
          };

          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 24, scale: 0.96 }}
              transition={{ duration: 0.22, ease: EASE_SMOOTH }}
              className="pointer-events-auto flex items-start justify-between gap-3 p-3.5 rounded-2xl surface-card border-slate-200 dark:border-white/[0.14] shadow-xl"
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <div className="mt-0.5">{iconMap[toast.type]}</div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">
                    {toast.title}
                  </div>
                  {toast.message && (
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                      {toast.message}
                    </div>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-0.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
