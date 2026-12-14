import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  Award,
  Binary,
  BookMarked,
  BookOpen,
  Calculator,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  // Coins, // Coins system paused for now
  Compass,
  Flame,
  Flower2,
  Gamepad2,
  GraduationCap,
  HardDrive,
  Joystick,
  Layers,
  LayoutDashboard,
  Network,
  Settings,
  ShieldAlert,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import type { AppView } from '../../types/core';
import type { GameLaunchConfig } from '../../store/useGameStore';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import { getRankForXp } from '../../config/ranks';
import { isCardDue } from '../../engine/sm2Engine';
import { ARCADE_GAMES } from '../../engine/arcadeCatalog';
import { EXAM_PRESETS } from '../../engine/examGrader';
import { audioEngine } from '../../engine/audioEngine';
import { SPRING_TACTILE } from '../../config/motion';
import { FoxAppLogo } from '../shared/StudyBuddyMascot';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const { state, activeView, launchConfig, setActiveView, launchGame } = useGameStore();
  const { t, language } = useTranslation();

  const dueCount = Object.values(state.sm2Cards).filter((c) => isCardDue(c)).length;
  const mistakeCount = state.mistakeVault.length;
  const rank = getRankForXp(state.profile.xp);
  const displayNameTrimmed = state.profile.displayName.trim();
  const userHandle = `@${displayNameTrimmed || 'IT-33'}`;
  const userInitial = (displayNameTrimmed || 'I').charAt(0).toUpperCase();

  const isExamView = activeView === 'game-exam-simulator';
  const isGameSubView =
    (activeView.startsWith('game-') &&
      activeView !== 'game-hub' &&
      activeView !== 'game-exam-simulator') ||
    activeView === 'calc-lab';
  const isArcadeSubView = activeView.startsWith('arcade-') && activeView !== 'arcade-hub';
  const [examMenuOpen, setExamMenuOpen] = useState(true);
  const [trainingMenuOpen, setTrainingMenuOpen] = useState(isGameSubView);
  const [arcadeMenuOpen, setArcadeMenuOpen] = useState(isArcadeSubView);

  useEffect(() => {
    if (isExamView) {
      setExamMenuOpen(true);
    }
    if (isGameSubView) {
      setTrainingMenuOpen(true);
    }
    if (isArcadeSubView) {
      setArcadeMenuOpen(true);
    }
  }, [isExamView, isGameSubView, isArcadeSubView]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen, onCloseMobile]);

  const trainingSubItems: {
    id: AppView;
    label: string;
    icon: typeof Zap;
    count?: number;
    accentAmber?: boolean;
    dividerBefore?: boolean;
    isSectionLead?: boolean;
    launchConfig?: GameLaunchConfig;
  }[] = [
    {
      id: 'game-rapid-quiz',
      label: t('modeRapidQuiz'),
      icon: Zap,
      launchConfig: {
        moduleId: 'MIXED',
        taskKind: 'THEORY',
        examTrack: state.settings.studyTrack,
      },
    },
    {
      id: 'game-flashcard-forge',
      label: t('modeFlashcardForge'),
      icon: BookMarked,
      count: dueCount > 0 ? dueCount : undefined,
    },
    {
      id: 'game-incident-terminal',
      label: t('modeIncidentTerminal'),
      icon: Terminal,
    },
    {
      id: 'game-osi-port',
      label: language === 'de' ? 'OSI & Ports' : 'OSI & Ports',
      icon: Layers,
    },
    {
      id: 'game-weekly-boss',
      label: language === 'de' ? 'Wochen-Boss' : 'Weekly Boss',
      icon: Flame,
    },
    {
      id: 'calc-lab',
      label: t('navCalcLab'),
      icon: Calculator,
      accentAmber: true,
      dividerBefore: true,
      isSectionLead: true,
    },
    {
      id: 'game-subnet-blitz',
      label: t('modeSubnetBlitz'),
      icon: Network,
      accentAmber: true,
    },
    {
      id: 'game-raid-architect',
      label: t('modeRaidArchitect'),
      icon: HardDrive,
      accentAmber: true,
    },
    {
      id: 'game-binary-hex',
      label: t('modeBinaryHex'),
      icon: Binary,
      accentAmber: true,
    },
  ];

  const navGroups: {
    label: string;
    items: {
      id: AppView;
      label: string;
      icon: typeof LayoutDashboard;
      count?: number;
    }[];
  }[] = [
    {
      label: t('navSectionTraining'),
      items: [
        { id: 'guide', label: t('navGuide'), icon: Compass },
        { id: 'affirmations', label: t('navAffirmations'), icon: Flower2 },
        { id: 'lessons', label: t('navLessons'), icon: GraduationCap },
        {
          id: 'game-hub',
          label: t('navGameHub'),
          icon: Gamepad2,
          count: !trainingMenuOpen && dueCount > 0 ? dueCount : undefined,
        },
        {
          id: 'mistake-vault',
          label: t('navMistakeVault'),
          icon: ShieldAlert,
          count: mistakeCount > 0 ? mistakeCount : undefined,
        },
      ],
    },
    {
      label: t('navSectionGames'),
      items: [
        {
          id: 'arcade-hub',
          label: t('navGames'),
          icon: Joystick,
          count: ARCADE_GAMES.length,
        },
      ],
    },
    {
      label: t('navSectionReference'),
      items: [
        { id: 'cheat-sheets', label: t('navCheatSheets'), icon: BookOpen },
        { id: 'analytics', label: t('navAnalytics'), icon: Activity },
      ],
    },
    {
      label: t('navSectionSystem'),
      items: [
        { id: 'achievements', label: t('navAchievements'), icon: Award },
        { id: 'settings', label: t('navSettings'), icon: Settings },
      ],
    },
  ];

  const effectiveCollapsed = collapsed && !mobileOpen;

  const handleNavigate = (view: AppView) => {
    audioEngine.playClick();
    setActiveView(view);
    onCloseMobile();
  };

  const handleLaunchTrainingMode = (view: AppView, config?: GameLaunchConfig) => {
    launchGame(view, config ?? { examTrack: state.settings.studyTrack });
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            aria-hidden="true"
            onClick={onCloseMobile}
            className="fixed inset-0 z-30 bg-slate-900/40 dark:bg-black/65 backdrop-blur-xs lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside
        data-testid="app-sidebar"
        className={`fixed top-0 left-0 bottom-0 z-40 flex flex-col chrome-sidebar border-r transition-[transform,width] duration-200 pb-safe lg:pb-0 ${
          mobileOpen ? 'translate-x-0 w-[min(312px,86vw)] shadow-2xl' : '-translate-x-full lg:translate-x-0'
        } ${effectiveCollapsed ? 'lg:w-[72px]' : 'lg:w-[260px]'}`}
      >
        {/* Brand Lockup with Cute Fox Companion Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200/80 dark:border-white/[0.07] shrink-0">
          <button
            type="button"
            onClick={() => handleNavigate('dashboard')}
            className="group flex items-center gap-3 text-left overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 rounded-xl cursor-pointer"
          >
            <FoxAppLogo size={38} className="group-hover:scale-105" />
            {!effectiveCollapsed && (
              <div className="min-w-0">
                <div className="font-display text-[15px] font-extrabold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap truncate leading-tight">
                  {t('appTitle')}
                </div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap mt-0.5">
                  FISI · IHK AP1 &amp; AP2
                </div>
              </div>
            )}
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label={t('closeMenu')}
            className="lg:hidden h-10 w-10 rounded-xl border border-slate-200 dark:border-white/[0.1] bg-slate-100/80 dark:bg-white/[0.05] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Compact Mobile / Tablet Stats Strip: Streak Flame (Coins paused for now) */}
        {!effectiveCollapsed && (
          <div className="xl:hidden px-3 py-2.5 border-b border-slate-200/80 dark:border-white/[0.07]">
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-2xl border border-amber-200/90 dark:border-amber-500/25 bg-amber-50/90 dark:bg-amber-500/[0.08]">
              <span className="w-7 h-7 rounded-xl bg-amber-100 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-400/25 flex items-center justify-center shrink-0">
                <Flame className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
              </span>
              <div className="min-w-0 leading-none flex items-baseline gap-1.5">
                <span className="font-display text-sm font-extrabold text-amber-800 dark:text-amber-300 tabular-nums">
                  {state.profile.streakDays}
                </span>
                <span className="text-[11px] font-medium text-amber-700/85 dark:text-amber-200/80 truncate">
                  {state.profile.streakDays === 1
                    ? language === 'de'
                      ? 'Tag Serie'
                      : 'Day Streak'
                    : language === 'de'
                      ? 'Tage Serie'
                      : 'Days Streak'}
                </span>
              </div>
            </div>

            {/* Coins (TC) paused for now:
            <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-2xl border border-emerald-200/90 dark:border-emerald-500/25 bg-emerald-50/90 dark:bg-emerald-500/[0.08]">
              <span className="w-7 h-7 rounded-xl bg-emerald-100 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-400/25 flex items-center justify-center shrink-0">
                <Coins className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              </span>
              <div className="min-w-0 leading-none">
                <div className="font-display text-xs font-extrabold text-emerald-800 dark:text-emerald-300 tabular-nums truncate">
                  {state.profile.credits.toLocaleString()}
                </div>
                <div className="text-[10.5px] font-semibold text-emerald-700/80 dark:text-emerald-200/75 mt-0.5">
                  TC
                </div>
              </div>
            </div>
            */}
          </div>
        )}

        {/* Grouped Navigation */}
        <nav aria-label="Main navigation" className="flex-1 overflow-y-auto overscroll-contain py-3.5 px-3 space-y-5">
          {/* Visually Elevated Personal @Username Overview Card */}
          <div>
            <button
              type="button"
              data-testid="nav-dashboard"
              onClick={() => handleNavigate('dashboard')}
              aria-current={activeView === 'dashboard' ? 'page' : undefined}
              title={effectiveCollapsed ? userHandle : undefined}
              className={`relative w-full flex items-center gap-3 rounded-2xl border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 ${
                effectiveCollapsed ? 'justify-center p-2' : 'px-3 py-2.5'
              } ${
                activeView === 'dashboard'
                  ? 'border-[color:var(--accent-border)] text-slate-900 dark:text-slate-50 shadow-sm'
                  : 'border-slate-200/90 dark:border-white/[0.1] text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/[0.18]'
              }`}
              style={{
                background:
                  activeView === 'dashboard'
                    ? 'linear-gradient(135deg, var(--accent-soft-strong) 0%, var(--accent-soft) 100%)'
                    : 'var(--bg-inset)',
              }}
            >
              {activeView === 'dashboard' && (
                <motion.span
                  layoutId="sidebar-active-rail"
                  transition={SPRING_TACTILE}
                  className="absolute left-0 top-2.5 bottom-2.5 w-[3.5px] rounded-full"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
                  aria-hidden="true"
                />
              )}
              <span
                className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 font-display text-sm font-extrabold border"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--accent-ink)',
                  borderColor: 'var(--accent-border)',
                }}
                aria-hidden="true"
              >
                {userInitial}
              </span>
              {!effectiveCollapsed && (
                <span className="min-w-0 flex-1 text-left">
                  <span className="block font-display text-[14px] font-extrabold text-slate-900 dark:text-slate-50 truncate leading-tight">
                    {userHandle}
                  </span>
                  <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate mt-0.5 tabular-nums">
                    {language === 'de' ? 'Übersicht' : 'Overview'} · Level {rank.level}
                  </span>
                </span>
              )}
            </button>
          </div>

          {/* Flagship Top-Level Entry: IHK Prüfungssimulator (above Training) */}
          <div className="space-y-1">
            {!effectiveCollapsed && (
              <div className="px-3 mb-1.5 text-[11px] font-bold tracking-tight text-slate-400 dark:text-slate-500">
                {language === 'de' ? 'Prüfungszentrum' : 'Exam Center'}
              </div>
            )}
            <div className="relative flex items-center">
              <button
                type="button"
                data-testid="nav-game-exam-simulator"
                onClick={() => {
                  launchGame('game-exam-simulator', {
                    examPresetId: undefined,
                    examTab: 'exams',
                  });
                  onCloseMobile();
                }}
                aria-current={isExamView && !launchConfig.examPresetId ? 'page' : undefined}
                title={
                  effectiveCollapsed
                    ? language === 'de'
                      ? 'IHK Prüfungssimulator'
                      : 'IHK Exam Simulator'
                    : undefined
                }
                className={`relative flex-1 flex items-center gap-3 rounded-2xl border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 ${
                  effectiveCollapsed ? 'justify-center p-2.5' : 'px-3 py-3 pr-11 lg:pr-9'
                } ${
                  isExamView
                    ? 'border-[color:var(--accent-border)] text-slate-900 dark:text-slate-50 shadow-sm'
                    : 'border-slate-200/90 dark:border-white/[0.1] text-slate-800 dark:text-slate-100 hover:border-slate-300 dark:hover:border-white/[0.2]'
                }`}
                style={{
                  background: isExamView
                    ? 'linear-gradient(135deg, var(--accent-soft-strong) 0%, var(--accent-soft) 100%)'
                    : 'var(--bg-inset)',
                }}
              >
                {isExamView && !launchConfig.examPresetId && (
                  <motion.span
                    layoutId="sidebar-active-rail"
                    transition={SPRING_TACTILE}
                    className="absolute left-0 top-2.5 bottom-2.5 w-[3.5px] rounded-full"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                    aria-hidden="true"
                  />
                )}
                <span
                  className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border"
                  style={{
                    backgroundColor: isExamView
                      ? 'var(--accent-primary)'
                      : 'var(--accent-soft)',
                    color: isExamView ? 'var(--accent-ink)' : 'var(--accent-primary)',
                    borderColor: 'var(--accent-border)',
                  }}
                >
                  <ClipboardCheck className="w-[17px] h-[17px]" />
                </span>
                {!effectiveCollapsed && (
                  <span className="min-w-0 flex-1 text-left">
                    <span className="block font-display text-[14px] font-extrabold text-slate-900 dark:text-slate-50 truncate leading-tight">
                      {language === 'de' ? 'IHK Prüfungssimulator' : 'IHK Exam Simulator'}
                    </span>
                    <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {language === 'de'
                        ? 'AO 2020 · AP1 · AP2 · WiSo'
                        : 'AO 2020 · AP1 · AP2 · WiSo'}
                    </span>
                  </span>
                )}
              </button>

              {!effectiveCollapsed && (
                <button
                  type="button"
                  data-testid="nav-exam-dropdown-toggle"
                  onClick={(e) => {
                    e.stopPropagation();
                    audioEngine.playClick();
                    setExamMenuOpen((prev) => !prev);
                  }}
                  aria-expanded={examMenuOpen}
                  aria-label={
                    language === 'de'
                      ? 'IHK-Prüfungen ein- oder ausklappen'
                      : 'Toggle IHK exams list'
                  }
                  className="absolute right-1.5 z-20 h-9 w-9 lg:h-7 lg:w-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/70 dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
                >
                  <ChevronDown
                    className={`w-4 h-4 lg:w-3.5 lg:h-3.5 transition-transform duration-200 ${
                      examMenuOpen ? 'rotate-180 text-slate-700 dark:text-slate-200' : ''
                    }`}
                  />
                </button>
              )}
            </div>

            {!effectiveCollapsed && (
              <AnimatePresence initial={false}>
                {examMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div
                      className="ml-[21px] pl-3 mt-1 mb-1 border-l border-slate-200 dark:border-white/[0.1] space-y-0.5"
                      role="group"
                      aria-label={
                        language === 'de' ? 'Direktwahl IHK-Prüfungen' : 'Direct IHK exams'
                      }
                    >
                      {EXAM_PRESETS.map((preset) => {
                        const subActive =
                          isExamView && launchConfig.examPresetId === preset.id;
                        const shortLabel = preset.shortTitle
                          ? language === 'de'
                            ? preset.shortTitle.de
                            : preset.shortTitle.en
                          : language === 'de'
                            ? preset.title.de
                            : preset.title.en;
                        const weightText =
                          language === 'de' ? preset.weightLabel.de : preset.weightLabel.en;

                        return (
                          <button
                            key={preset.id}
                            type="button"
                            data-testid={`nav-exam-${preset.id}`}
                            onClick={() => {
                              launchGame('game-exam-simulator', {
                                examPresetId: preset.id,
                                examTab: 'exams',
                              });
                              onCloseMobile();
                            }}
                            aria-current={subActive ? 'page' : undefined}
                            className={`relative w-full flex items-center justify-between gap-2 px-2.5 py-2 lg:py-1.5 rounded-xl text-[13px] lg:text-[12.5px] font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 ${
                              subActive
                                ? 'text-slate-900 dark:text-slate-50 font-semibold'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/80 dark:hover:bg-white/[0.04]'
                            }`}
                          >
                            {subActive && (
                              <>
                                <motion.span
                                  layoutId="sidebar-active-bg"
                                  transition={SPRING_TACTILE}
                                  className="absolute inset-0 rounded-xl"
                                  style={{ backgroundColor: 'var(--accent-soft)' }}
                                  aria-hidden="true"
                                />
                                <motion.span
                                  layoutId="sidebar-active-rail"
                                  transition={SPRING_TACTILE}
                                  className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-full"
                                  style={{ backgroundColor: 'var(--accent-primary)' }}
                                  aria-hidden="true"
                                />
                              </>
                            )}
                            <span className="relative z-10 whitespace-nowrap truncate">
                              {shortLabel}
                            </span>
                            <span className="relative z-10 font-mono text-[10.5px] tabular-nums text-slate-400 dark:text-slate-500 shrink-0">
                              {weightText}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>

          {navGroups.map((group) => (
            <div key={group.label}>
              {!effectiveCollapsed && (
                <div className="px-3 mb-1.5 text-[11px] font-bold tracking-tight text-slate-400 dark:text-slate-500">
                  {group.label}
                </div>
              )}
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isGameHubItem = item.id === 'game-hub';
                  const isArcadeHubItem = item.id === 'arcade-hub';
                  const showSubMenu = isGameHubItem && trainingMenuOpen && !effectiveCollapsed;
                  const showArcadeSubMenu = isArcadeHubItem && arcadeMenuOpen && !effectiveCollapsed;
                  const active =
                    activeView === item.id ||
                    (isGameHubItem && isGameSubView && !showSubMenu) ||
                    (isArcadeHubItem && isArcadeSubView && !showArcadeSubMenu);
                  const isParentOfActiveSub =
                    (isGameHubItem && isGameSubView && showSubMenu) ||
                    (isArcadeHubItem && isArcadeSubView && showArcadeSubMenu);

                  return (
                    <div key={item.id}>
                      <div className="relative flex items-center">
                        <button
                          type="button"
                          data-testid={`nav-${item.id}`}
                          onClick={() => handleNavigate(item.id)}
                          aria-current={active ? 'page' : undefined}
                          title={effectiveCollapsed ? item.label : undefined}
                          className={`relative flex-1 flex items-center justify-between gap-2.5 px-3 py-3 lg:py-2.5 rounded-xl text-[14px] lg:text-[13.5px] font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 ${
                            (isGameHubItem || isArcadeHubItem) && !effectiveCollapsed ? 'pr-11 lg:pr-9' : ''
                          } ${
                            active
                              ? 'text-slate-900 dark:text-slate-50'
                              : isParentOfActiveSub
                                ? 'text-slate-800 dark:text-slate-100 hover:bg-slate-100/80 dark:hover:bg-white/[0.04]'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/80 dark:hover:bg-white/[0.04]'
                          }`}
                        >
                          {active && (
                            <>
                              <motion.span
                                layoutId="sidebar-active-bg"
                                transition={SPRING_TACTILE}
                                className="absolute inset-0 rounded-xl"
                                style={{ backgroundColor: 'var(--accent-soft)' }}
                                aria-hidden="true"
                              />
                              <motion.span
                                layoutId="sidebar-active-rail"
                                transition={SPRING_TACTILE}
                                className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full"
                                style={{ backgroundColor: 'var(--accent-primary)' }}
                                aria-hidden="true"
                              />
                            </>
                          )}
                          <span className="relative z-10 flex items-center gap-3 min-w-0">
                            <Icon
                              className="w-[17px] h-[17px] shrink-0 transition-colors"
                              style={
                                active || isParentOfActiveSub
                                  ? { color: 'var(--accent-primary)' }
                                  : undefined
                              }
                            />
                            {!effectiveCollapsed && (
                              <span className="whitespace-nowrap truncate">{item.label}</span>
                            )}
                          </span>
                          {!effectiveCollapsed && item.count !== undefined && (
                            <span className="relative z-10 font-mono text-[11px] font-semibold tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                              {item.count}
                            </span>
                          )}
                        </button>

                        {isGameHubItem && !effectiveCollapsed && (
                          <button
                            type="button"
                            data-testid="nav-training-modes-toggle"
                            onClick={(e) => {
                              e.stopPropagation();
                              audioEngine.playClick();
                              setTrainingMenuOpen((prev) => !prev);
                            }}
                            aria-expanded={trainingMenuOpen}
                            aria-label={
                              language === 'de'
                                ? 'Trainingsmodi ein- oder ausklappen'
                                : 'Toggle training modes'
                            }
                            className="absolute right-1 lg:right-1.5 z-20 h-9 w-9 lg:h-7 lg:w-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                          >
                            <ChevronDown
                              className={`w-4 h-4 lg:w-3.5 lg:h-3.5 transition-transform duration-200 ${
                                trainingMenuOpen ? 'rotate-180 text-slate-600 dark:text-slate-300' : ''
                              }`}
                            />
                          </button>
                        )}

                        {isArcadeHubItem && !effectiveCollapsed && (
                          <button
                            type="button"
                            data-testid="nav-arcade-games-toggle"
                            onClick={(e) => {
                              e.stopPropagation();
                              audioEngine.playClick();
                              setArcadeMenuOpen((prev) => !prev);
                            }}
                            aria-expanded={arcadeMenuOpen}
                            aria-label={
                              language === 'de'
                                ? 'Spiele-Liste ein- oder ausklappen'
                                : 'Toggle arcade games list'
                            }
                            className="absolute right-1 lg:right-1.5 z-20 h-9 w-9 lg:h-7 lg:w-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                          >
                            <ChevronDown
                              className={`w-4 h-4 lg:w-3.5 lg:h-3.5 transition-transform duration-200 ${
                                arcadeMenuOpen ? 'rotate-180 text-slate-600 dark:text-slate-300' : ''
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      {/* Nested Collapsible Games Arcade Tree */}
                      {isArcadeHubItem && !effectiveCollapsed && (
                        <AnimatePresence initial={false}>
                          {arcadeMenuOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <div
                                className="ml-[21px] pl-3 mt-1 mb-1.5 border-l border-slate-200 dark:border-white/[0.08] space-y-0.5"
                                role="group"
                                aria-label={language === 'de' ? 'Direktwahl Spiele' : 'Direct arcade games'}
                              >
                                {ARCADE_GAMES.map((game) => {
                                  const subActive = activeView === game.view;
                                  return (
                                    <button
                                      key={game.id}
                                      type="button"
                                      data-testid={`nav-${game.view}`}
                                      onClick={() => handleNavigate(game.view)}
                                      aria-current={subActive ? 'page' : undefined}
                                      className={`relative w-full flex items-center justify-between gap-2 px-2.5 py-2 lg:py-1.5 rounded-xl text-[13px] lg:text-[12.5px] font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 ${
                                        subActive
                                          ? 'text-slate-900 dark:text-slate-50 font-semibold'
                                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/80 dark:hover:bg-white/[0.04]'
                                      }`}
                                    >
                                      {subActive && (
                                        <>
                                          <motion.span
                                            layoutId="sidebar-active-bg"
                                            transition={SPRING_TACTILE}
                                            className="absolute inset-0 rounded-xl"
                                            style={{ backgroundColor: 'var(--accent-soft)' }}
                                            aria-hidden="true"
                                          />
                                          <motion.span
                                            layoutId="sidebar-active-rail"
                                            transition={SPRING_TACTILE}
                                            className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-full"
                                            style={{ backgroundColor: game.accentHex }}
                                            aria-hidden="true"
                                          />
                                        </>
                                      )}
                                      <span className="relative z-10 flex items-center gap-2 min-w-0">
                                        <span className="font-mono text-[10.5px] opacity-65 shrink-0">
                                          {game.num}
                                        </span>
                                        <span className="whitespace-nowrap truncate">
                                          {language === 'de' ? game.title.de : game.title.en}
                                        </span>
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      )}

                      {/* Nested Collapsible Training Modes Tree */}
                      {isGameHubItem && !effectiveCollapsed && (
                        <AnimatePresence initial={false}>
                          {trainingMenuOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <div
                                className="ml-[21px] pl-3 mt-1 mb-1.5 border-l border-slate-200 dark:border-white/[0.08] space-y-0.5"
                                role="group"
                                aria-label={
                                  language === 'de' ? 'Direktwahl Trainingsmodi' : 'Direct training modes'
                                }
                              >
                                {trainingSubItems.map((sub) => {
                                  const SubIcon = sub.icon;
                                  const subActive = activeView === sub.id;
                                  return (
                                    <div key={sub.id}>
                                      {sub.dividerBefore && (
                                        <div
                                          className="my-1.5 border-t border-slate-200/80 dark:border-white/[0.06]"
                                          aria-hidden="true"
                                        />
                                      )}
                                      <button
                                        type="button"
                                        data-testid={`nav-${sub.id}`}
                                        onClick={() =>
                                          sub.id === 'calc-lab'
                                            ? handleNavigate('calc-lab')
                                            : handleLaunchTrainingMode(sub.id, sub.launchConfig)
                                        }
                                        aria-current={subActive ? 'page' : undefined}
                                        className={`relative w-full flex items-center justify-between gap-2 px-2.5 py-2.5 lg:py-1.5 rounded-xl text-[13.5px] lg:text-[12.5px] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 ${
                                          subActive
                                            ? 'text-slate-900 dark:text-slate-50 font-semibold'
                                            : sub.isSectionLead
                                              ? 'text-slate-800 dark:text-slate-100 font-semibold hover:bg-slate-100/80 dark:hover:bg-white/[0.04]'
                                              : 'text-slate-600 dark:text-slate-400 font-medium hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/80 dark:hover:bg-white/[0.04]'
                                        }`}
                                      >
                                        {subActive && (
                                          <>
                                            <motion.span
                                              layoutId="sidebar-active-bg"
                                              transition={SPRING_TACTILE}
                                              className="absolute inset-0 rounded-xl"
                                              style={{ backgroundColor: 'var(--accent-soft)' }}
                                              aria-hidden="true"
                                            />
                                            <motion.span
                                              layoutId="sidebar-active-rail"
                                              transition={SPRING_TACTILE}
                                              className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-full"
                                              style={{
                                                backgroundColor: sub.accentAmber
                                                  ? '#D97706'
                                                  : 'var(--accent-primary)',
                                              }}
                                              aria-hidden="true"
                                            />
                                          </>
                                        )}
                                        <span className="relative z-10 flex items-center gap-2.5 min-w-0">
                                          <SubIcon
                                            className="w-[14px] h-[14px] shrink-0 transition-colors"
                                            style={
                                              subActive
                                                ? {
                                                    color: sub.accentAmber
                                                      ? '#D97706'
                                                      : 'var(--accent-primary)',
                                                  }
                                                : sub.accentAmber
                                                  ? { color: '#D97706' }
                                                  : undefined
                                            }
                                          />
                                          <span className="whitespace-nowrap truncate">
                                            {sub.label}
                                          </span>
                                        </span>
                                        {sub.count !== undefined && (
                                          <span className="relative z-10 font-mono text-[10.5px] tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                                            {sub.count}
                                          </span>
                                        )}
                                      </button>
                                    </div>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Desktop Collapse Toggle */}
        <div className="hidden lg:block p-3 border-t border-slate-200/80 dark:border-white/[0.07] shrink-0">
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onToggleCollapse();
            }}
            aria-label={collapsed ? t('expandSidebar') : t('collapseSidebar')}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/[0.05] transition-colors cursor-pointer"
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <>
                <ChevronLeft className="w-4 h-4" />
                <span className="whitespace-nowrap">{t('collapseSidebar')}</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
