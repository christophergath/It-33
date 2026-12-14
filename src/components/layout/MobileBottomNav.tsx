import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Binary,
  BookMarked,
  BookOpen,
  Calculator,
  ClipboardCheck,
  Flame,
  Flower2,
  Gamepad2,
  GraduationCap,
  HardDrive,
  Joystick,
  Layers,
  LayoutDashboard,
  Menu,
  Network,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import type { AppView } from '../../types/core';
import type { GameLaunchConfig } from '../../store/useGameStore';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import { isCardDue } from '../../engine/sm2Engine';
import { ARCADE_GAMES } from '../../engine/arcadeCatalog';
import { audioEngine } from '../../engine/audioEngine';
import { EASE_OUT_EXPO } from '../../config/motion';

interface MobileBottomNavProps {
  trainingSheetOpen: boolean;
  onToggleTrainingSheet: () => void;
  onCloseTrainingSheet: () => void;
  onOpenMenuDrawer: () => void;
}

export function MobileBottomNav({
  trainingSheetOpen,
  onToggleTrainingSheet,
  onCloseTrainingSheet,
  onOpenMenuDrawer,
}: MobileBottomNavProps) {
  const { state, activeView, setActiveView, launchGame } = useGameStore();
  const { t, language } = useTranslation();

  const dueCount = Object.values(state.sm2Cards).filter((c) => isCardDue(c)).length;

  useEffect(() => {
    if (!trainingSheetOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseTrainingSheet();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [trainingSheetOpen, onCloseTrainingSheet]);

  const navigatePrimary = (view: AppView) => {
    audioEngine.playClick();
    onCloseTrainingSheet();
    setActiveView(view);
  };

  const launchMode = (view: AppView, config?: GameLaunchConfig) => {
    onCloseTrainingSheet();
    launchGame(view, config ?? { examTrack: state.settings.studyTrack });
  };

  const isTrainingActive =
    trainingSheetOpen ||
    activeView === 'game-hub' ||
    activeView.startsWith('game-') ||
    activeView.startsWith('arcade-') ||
    activeView === 'calc-lab';

  const sheetTrainingModes: {
    id: AppView;
    label: string;
    hint: string;
    icon: typeof Zap;
    accentAmber?: boolean;
    count?: number;
    config?: GameLaunchConfig;
  }[] = [
    {
      id: 'game-rapid-quiz',
      label: t('modeRapidQuiz'),
      hint: language === 'de' ? 'Theorie · AP1/AP2' : 'Theory · AP1/AP2',
      icon: Zap,
      config: { moduleId: 'MIXED', taskKind: 'THEORY', examTrack: state.settings.studyTrack },
    },
    {
      id: 'game-flashcard-forge',
      label: t('modeFlashcardForge'),
      hint: language === 'de' ? 'SM-2 Lernkarten' : 'SM-2 Flashcards',
      icon: BookMarked,
      count: dueCount > 0 ? dueCount : undefined,
    },
    {
      id: 'game-incident-terminal',
      label: t('modeIncidentTerminal'),
      hint: language === 'de' ? '30 Praxis-Tickets' : '30 NOC Tickets',
      icon: Terminal,
    },
    {
      id: 'game-exam-simulator',
      label: language === 'de' ? 'Prüfungssim.' : 'Exam Sim',
      hint: 'AP1 · AP2 · WiSo',
      icon: ClipboardCheck,
    },
    {
      id: 'game-osi-port',
      label: 'OSI & Ports',
      hint: 'Layer 1–7',
      icon: Layers,
    },
    {
      id: 'game-weekly-boss',
      label: language === 'de' ? 'Wochen-Boss' : 'Weekly Boss',
      hint: language === 'de' ? 'P1-Störung' : 'P1 Outage',
      icon: Flame,
    },
    {
      id: 'calc-lab',
      label: t('navCalcLab'),
      hint: language === 'de' ? 'IHK-Rechnen' : 'IHK Math',
      icon: Calculator,
      accentAmber: true,
    },
    {
      id: 'game-subnet-blitz',
      label: t('modeSubnetBlitz'),
      hint: 'IPv4 / CIDR',
      icon: Network,
      accentAmber: true,
    },
    {
      id: 'game-raid-architect',
      label: t('modeRaidArchitect'),
      hint: language === 'de' ? 'RAID · USV' : 'RAID · UPS',
      icon: HardDrive,
      accentAmber: true,
    },
    {
      id: 'game-binary-hex',
      label: t('modeBinaryHex'),
      hint: language === 'de' ? 'Binär · Hex' : 'Binary · Hex',
      icon: Binary,
      accentAmber: true,
    },
  ];

  const userHandle = `@${state.profile.displayName.trim() || 'IT-33'}`;

  const tabs = [
    {
      id: 'dashboard',
      label: userHandle,
      icon: LayoutDashboard,
      active: activeView === 'dashboard' && !trainingSheetOpen,
      onClick: () => navigatePrimary('dashboard'),
    },
    {
      id: 'lessons',
      label: language === 'de' ? 'Unterricht' : 'Lessons',
      icon: GraduationCap,
      active: activeView === 'lessons' && !trainingSheetOpen,
      onClick: () => navigatePrimary('lessons'),
    },
    {
      id: 'training',
      label: language === 'de' ? 'Training' : 'Train',
      icon: Gamepad2,
      active: isTrainingActive,
      badge: dueCount > 0 ? dueCount : undefined,
      onClick: () => {
        audioEngine.playClick();
        onToggleTrainingSheet();
      },
    },
    {
      id: 'cheat-sheets',
      label: language === 'de' ? 'Formeln' : 'Formulas',
      icon: BookOpen,
      active: activeView === 'cheat-sheets' && !trainingSheetOpen,
      onClick: () => navigatePrimary('cheat-sheets'),
    },
    {
      id: 'menu',
      label: language === 'de' ? 'Menü' : 'Menu',
      icon: Menu,
      active: false,
      onClick: () => {
        audioEngine.playClick();
        onCloseTrainingSheet();
        onOpenMenuDrawer();
      },
    },
  ];

  return (
    <>
      {/* Slide-Up Training Modes Bottom Sheet (Mobile & Tablet only) */}
      <AnimatePresence>
        {trainingSheetOpen && (
          <div className="lg:hidden fixed inset-0 z-40">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={onCloseTrainingSheet}
              aria-hidden="true"
              className="absolute inset-0 bg-slate-900/40 dark:bg-black/65 backdrop-blur-xs"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={language === 'de' ? 'Trainingsmodi wählen' : 'Choose training mode'}
              data-testid="mobile-training-sheet"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              className="absolute bottom-0 inset-x-0 max-h-[82vh] flex flex-col rounded-t-3xl chrome-sidebar border-t border-slate-200 dark:border-white/[0.12] shadow-2xl pb-safe"
            >
              {/* Drag Handle & Sheet Header */}
              <div className="pt-2.5 pb-3 px-5 border-b border-slate-200/80 dark:border-white/[0.08] shrink-0">
                <div className="w-10 h-1.5 rounded-full bg-slate-300 dark:bg-white/[0.2] mx-auto mb-3" />
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-50 leading-tight">
                      {language === 'de' ? 'Trainingsmodi' : 'Training Modes'}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {language === 'de'
                        ? 'Direkt einsteigen oder komplette Übersicht öffnen'
                        : 'Jump straight in or open the full training hub'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onCloseTrainingSheet}
                    aria-label={t('closeMenu')}
                    className="h-11 w-11 rounded-xl border border-slate-200 dark:border-white/[0.1] bg-slate-100/80 dark:bg-white/[0.05] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Scrollable 2-Column Touch Grid */}
              <div className="overflow-y-auto overscroll-contain p-4 space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {sheetTrainingModes.map((mode) => {
                    const Icon = mode.icon;
                    const isCurrent = activeView === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() =>
                          mode.id === 'calc-lab'
                            ? navigatePrimary('calc-lab')
                            : launchMode(mode.id, mode.config)
                        }
                        className={`min-h-[68px] p-3 rounded-2xl border text-left transition-all flex flex-col justify-between gap-2 cursor-pointer active:scale-[0.98] ${
                          isCurrent
                            ? 'bg-[color:var(--accent-soft)] border-[color:var(--accent-border)]'
                            : 'surface-inset hover:border-slate-300 dark:hover:border-white/[0.16]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <Icon
                            className="w-4 h-4 shrink-0"
                            style={{
                              color: mode.accentAmber ? '#D97706' : 'var(--accent-primary)',
                            }}
                          />
                          {mode.count !== undefined && (
                            <span className="font-mono text-[11px] font-bold text-amber-600 dark:text-amber-300 tabular-nums">
                              {mode.count}
                            </span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="text-[13px] font-bold text-slate-900 dark:text-slate-100 leading-tight truncate">
                            {mode.label}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            {mode.hint}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Quick Secondary Links: Games Arcade, Affirmationen & Trainings-Hub */}
                <div className="space-y-2.5 pt-1 pb-2">
                  <button
                    type="button"
                    onClick={() => navigatePrimary('arcade-hub')}
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl btn-accent text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Joystick className="w-4 h-4 shrink-0" />
                    <span>
                      {language === 'de'
                        ? `Games Arcade (${ARCADE_GAMES.length} Lernspiele)`
                        : `Games Arcade (${ARCADE_GAMES.length} Games)`}
                    </span>
                  </button>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => navigatePrimary('affirmations')}
                      className="min-h-[44px] px-3.5 py-2 rounded-2xl btn-secondary text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Flower2 className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
                      <span className="truncate">{t('navAffirmations')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigatePrimary('game-hub')}
                      className="min-h-[44px] px-3.5 py-2 rounded-2xl btn-secondary text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Gamepad2 className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
                      <span className="truncate">
                        {language === 'de' ? 'Alle im Hub' : 'Open Hub'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Fixed Bottom Tab Bar (Mobile & Tablet < lg only — compact 58px height) */}
      <nav
        aria-label={language === 'de' ? 'Schnellnavigation' : 'Quick navigation'}
        data-testid="mobile-bottom-nav"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 chrome-topbar backdrop-blur-xl border-t border-slate-200/90 dark:border-white/[0.1] pb-safe"
      >
        <div className="grid grid-cols-5 items-center h-[58px] max-w-2xl mx-auto px-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                data-testid={`bottom-nav-${tab.id}`}
                onClick={tab.onClick}
                aria-current={tab.active ? 'page' : undefined}
                className={`relative h-full min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 ${
                  tab.active
                    ? 'text-slate-900 dark:text-slate-50'
                    : 'text-slate-500 dark:text-slate-400 active:text-slate-900 dark:active:text-slate-100'
                }`}
              >
                {tab.active && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[3px] rounded-b-full"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  />
                )}
                <span className="relative">
                  <Icon
                    className="w-[20px] h-[20px]"
                    style={tab.active ? { color: 'var(--accent-primary)' } : undefined}
                  />
                  {tab.badge !== undefined && (
                    <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-amber-400 text-slate-950 font-mono text-[9.5px] font-bold flex items-center justify-center tabular-nums">
                      {tab.badge > 99 ? '99+' : tab.badge}
                    </span>
                  )}
                </span>
                <span
                  className={`text-[10.5px] leading-none tracking-tight truncate max-w-full ${
                    tab.active
                      ? 'text-slate-900 dark:text-slate-50 font-bold'
                      : 'text-slate-500 dark:text-slate-400 font-medium'
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
