import React from 'react';
import { Award, Sparkles, Trophy, X, Zap } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const CelebrationToast: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-20 right-4 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto glass-card rounded-xl p-3.5 border border-cyan-500/40 shadow-xl shadow-blue-950/40 flex items-start gap-3 animate-pop-in"
        >
          <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
              toast.type === 'level'
                ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950'
                : toast.type === 'badge'
                ? 'bg-gradient-to-br from-violet-500 to-pink-500 text-white'
                : 'bg-gradient-to-br from-blue-500 to-cyan-400 text-white'
            }`}
          >
            {toast.type === 'level' ? (
              <Trophy className="w-5 h-5" />
            ) : toast.type === 'badge' ? (
              <Award className="w-5 h-5" />
            ) : toast.type === 'xp' ? (
              <Zap className="w-5 h-5" />
            ) : (
              <Sparkles className="w-5 h-5" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">{toast.title}</p>
            {toast.subtitle && (
              <p className="text-xs text-slate-300 mt-0.5 line-clamp-2">{toast.subtitle}</p>
            )}
          </div>
          <button
            onClick={() => dismissToast(toast.id)}
            className="text-slate-400 hover:text-white transition cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
