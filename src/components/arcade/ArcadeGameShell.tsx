import type { ReactNode } from 'react';
import { ArrowLeft, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { audioEngine } from '../../engine/audioEngine';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';

interface ArcadeGameShellProps {
  title: string;
  subtitle?: string;
  hud?: ReactNode;
  paused?: boolean;
  onTogglePause?: () => void;
  onRestart?: () => void;
  maxWidthClass?: string;
  children: ReactNode;
}

export function ArcadeGameShell({
  title,
  subtitle,
  hud,
  paused,
  onTogglePause,
  onRestart,
  maxWidthClass = 'max-w-5xl',
  children,
}: ArcadeGameShellProps) {
  const { state, setActiveView, updateSettings } = useGameStore();
  const { language } = useTranslation();
  const isDe = language === 'de';

  const handleBack = () => {
    audioEngine.playClick();
    setActiveView('arcade-hub');
  };

  const toggleSfx = () => {
    const next = !state.settings.sfxEnabled;
    updateSettings({ sfxEnabled: next });
    if (next) audioEngine.playArcadePop(2);
  };

  return (
    <div className={`${maxWidthClass} mx-auto space-y-5`}>
      {/* Compact Unobtrusive Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-1.5 min-h-[40px] lg:min-h-0 px-2.5 py-1.5 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-50 hover:bg-slate-100/80 dark:hover:bg-white/[0.06] transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Games</span>
          </button>

          <div className="min-w-0">
            <h1 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-50 truncate leading-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {hud && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
              {hud}
            </div>
          )}

          <div className="flex items-center gap-1.5">
            {onTogglePause && (
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onTogglePause();
                }}
                aria-label={paused ? (isDe ? 'Fortsetzen' : 'Resume') : (isDe ? 'Pause' : 'Pause')}
                className="h-9 px-3 rounded-xl btn-secondary text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">
                  {paused ? (isDe ? 'Weiter' : 'Resume') : 'Pause'}
                </span>
              </button>
            )}

            {onRestart && (
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onRestart();
                }}
                aria-label={isDe ? 'Neu starten' : 'Restart'}
                className="h-9 px-3 rounded-xl btn-secondary text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{isDe ? 'Neu' : 'Restart'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={toggleSfx}
              aria-label={isDe ? 'Spiel-Sound umschalten' : 'Toggle game sound'}
              className="h-9 w-9 rounded-xl btn-secondary inline-flex items-center justify-center cursor-pointer"
              title={
                state.settings.sfxEnabled
                  ? isDe
                    ? 'Sound an'
                    : 'Sound on'
                  : isDe
                    ? 'Sound aus'
                    : 'Sound muted'
              }
            >
              {state.settings.sfxEnabled ? (
                <Volume2 className="w-4 h-4 text-[var(--accent-primary)]" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" />
              )}
            </button>
          </div>
        </div>
      </div>

      {children}
    </div>
  );
}
