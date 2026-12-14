import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  // Coins, // Coins system paused for now
  Flame,
  Menu,
  Moon,
  Palette,
  Pause,
  Play,
  Radio,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import { getRankForXp, getXpProgressInRank } from '../../config/ranks';
import { ACCENT_TOKENS, THEME_LIST } from '../../config/theme';
import { audioEngine, LOFI_STATIONS } from '../../engine/audioEngine';
import { POPOVER_VARIANTS } from '../../config/motion';
import { LanguageFlagToggle } from '../shared/LanguageFlagToggle';
import type { AppView } from '../../types/core';

interface TopBarProps {
  sidebarCollapsed: boolean;
  onOpenMobileMenu: () => void;
}

export function TopBar({ sidebarCollapsed, onOpenMobileMenu }: TopBarProps) {
  const {
    state,
    activeView,
    setActiveView,
    updateSettings,
    setLanguage,
    setAccentColor,
    toggleColorMode,
    setLofiStation,
  } = useGameStore();
  const { t, l, language } = useTranslation();

  const [openMenu, setOpenMenu] = useState<'radio' | 'theme' | null>(null);
  const controlsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!openMenu) return;
    const handleOutside = (e: MouseEvent) => {
      if (controlsRef.current && !controlsRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [openMenu]);

  const rank = getRankForXp(state.profile.xp);
  const xpProg = getXpProgressInRank(state.profile.xp);
  const track = state.settings.studyTrack;
  const isDark = state.settings.colorMode === 'dark';
  const activeTheme = ACCENT_TOKENS[state.settings.accentColor] ?? THEME_LIST[0];
  const activeStation =
    LOFI_STATIONS.find((s) => s.id === state.settings.lofiStation) ?? LOFI_STATIONS[0];

  const userHandle = `@${state.profile.displayName.trim() || 'IT-33'}`;

  const viewTitleMap: Record<AppView, string> = {
    dashboard: userHandle,
    guide: t('navGuide'),
    affirmations: t('navAffirmations'),
    lessons: t('navLessons'),
    'calc-lab': t('navCalcLab'),
    'project-studio': t('navProjectStudio'),
    datacenter: t('navDatacenter'),
    'game-hub': t('navGameHub'),
    'mistake-vault': t('navMistakeVault'),
    'cheat-sheets': t('navCheatSheets'),
    analytics: t('navAnalytics'),
    achievements: t('navAchievements'),
    settings: t('navSettings'),
    'game-rapid-quiz': t('modeRapidQuiz'),
    'game-subnet-blitz': t('modeSubnetBlitz'),
    'game-osi-port': t('modeOsiPort'),
    'game-raid-architect': t('modeRaidArchitect'),
    'game-incident-terminal': t('modeIncidentTerminal'),
    'game-flashcard-forge': t('modeFlashcardForge'),
    'game-binary-hex': t('modeBinaryHex'),
    'game-exam-simulator': t('modeExamSimulator'),
    'game-weekly-boss': language === 'de' ? 'Wochen-Boss: P1-Störung' : 'Weekly Boss: P1 Outage',
    'arcade-hub': t('navGames'),
    'arcade-osi-clicker': 'OSI Cookie Clicker',
    'arcade-port-invaders': 'Port Invaders',
    'arcade-subnet-snake': 'Subnet Snake',
    'arcade-binary-drop': 'Binary Drop',
    'arcade-packet-breakout': 'Packet Breakout',
    'arcade-sql-kitchen': 'SQL Kitchen',
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-20 h-14 lg:h-16 chrome-topbar backdrop-blur-md border-b flex items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6 lg:px-8 transition-[left] duration-200 ${
        sidebarCollapsed ? 'lg:left-[72px]' : 'lg:left-[260px]'
      }`}
    >
      {/* Left Zone: Mobile Hamburger / Contextual Back + Active View Title */}
      <div className="flex items-center gap-2 min-w-0">
        {(activeView.startsWith('game-') && activeView !== 'game-hub') ||
        (activeView.startsWith('arcade-') && activeView !== 'arcade-hub') ? (
          <button
            type="button"
            data-testid="mobile-back-btn"
            onClick={() => {
              audioEngine.playClick();
              setActiveView(activeView.startsWith('arcade-') ? 'arcade-hub' : 'game-hub');
            }}
            aria-label={t('backToHub')}
            className="lg:hidden h-10 w-10 rounded-xl border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.05] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.09] shrink-0 cursor-pointer shadow-xs"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            data-testid="mobile-menu-btn"
            onClick={() => {
              audioEngine.playClick();
              onOpenMobileMenu();
            }}
            aria-label={t('openMenu')}
            className="lg:hidden h-10 w-10 rounded-xl border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.05] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.09] shrink-0 cursor-pointer shadow-xs"
          >
            <Menu className="w-4 h-4" />
          </button>
        )}

        <div className="flex items-baseline gap-2 min-w-0">
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setActiveView(activeView.startsWith('game-') ? 'game-hub' : activeView);
            }}
            title={language === 'de' ? 'Zurück zur Übersicht' : 'Back to overview'}
            className="font-display text-[16px] font-extrabold text-slate-900 dark:text-slate-50 hover:opacity-80 tracking-tight whitespace-nowrap truncate cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 rounded"
          >
            {viewTitleMap[activeView]}
          </button>
          {track !== 'ALL' && activeView !== 'lessons' && (
            <span
              className={`hidden sm:inline text-xs font-semibold whitespace-nowrap ${
                track === 'AP1'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-sky-600 dark:text-sky-400'
              }`}
            >
              · {track === 'AP1' ? 'IHK AP1' : 'IHK AP2'}
            </span>
          )}
        </div>
      </div>

      {/* Center Zone: Rank, XP Bar, Streak & Tech Credits */}
      <div className="hidden xl:flex items-center gap-6 text-xs">
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="flex items-center justify-end gap-1.5 whitespace-nowrap leading-none">
              <span
                className="font-display text-[11px] font-extrabold tracking-tight"
                style={{ color: 'var(--accent-primary)' }}
              >
                Level {rank.level}
              </span>
              <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {l(rank.title)}
              </span>
            </div>
            <div className="flex items-center gap-2.5 mt-1.5">
              <div className="w-24 h-1.5 bg-slate-200/90 dark:bg-white/[0.1] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-[width] duration-300"
                  style={{ width: `${xpProg.percent}%`, backgroundColor: 'var(--accent-primary)' }}
                />
              </div>
              <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums leading-none">
                {state.profile.xp.toLocaleString()} {t('xpLabel')}
              </span>
            </div>
          </div>
        </div>

        <span className="h-5 w-px bg-slate-200 dark:bg-white/[0.08]" aria-hidden="true" />

        <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200 whitespace-nowrap">
          <Flame className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" />
          <span className="font-display font-extrabold tabular-nums">{state.profile.streakDays}</span>
          <span className="text-slate-500 dark:text-slate-400">{t('streakDays')}</span>
        </div>

        {/* Coins (TC) paused for now:
        <span className="h-5 w-px bg-slate-200 dark:bg-white/[0.08]" aria-hidden="true" />

        <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200 whitespace-nowrap">
          <Coins className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span className="font-display font-extrabold tabular-nums" data-testid="topbar-credits">
            {state.profile.credits.toLocaleString()}
          </span>
          <span className="text-slate-500 dark:text-slate-400 font-semibold">{t('creditsLabel')}</span>
        </div>
        */}
      </div>

      {/* Right Zone: Light/Dark Switch, Theme Switcher, 3-Station Lo-Fi Radio, SFX & DE|EN */}
      <div ref={controlsRef} className="relative flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* 1-Click Light / Cozy Dark Mode Toggle */}
        <button
          type="button"
          data-testid="topbar-colormode-btn"
          onClick={toggleColorMode}
          aria-label={
            isDark
              ? language === 'de'
                ? 'Hellen Modus aktivieren'
                : 'Switch to light mode'
              : language === 'de'
                ? 'Gemütlichen Dark Mode aktivieren'
                : 'Switch to cozy dark mode'
          }
          title={
            isDark
              ? language === 'de'
                ? 'Hell (Tag-Modus)'
                : 'Light Mode'
              : language === 'de'
                ? 'Weich-Dunkel (Abend-Modus)'
                : 'Cozy Dark Mode'
          }
          className="h-8 w-8 rounded-xl border border-slate-200/90 dark:border-white/[0.1] bg-white dark:bg-white/[0.04] hover:border-slate-300 dark:hover:border-white/[0.2] flex items-center justify-center text-slate-600 dark:text-amber-300 transition-colors shrink-0 cursor-pointer shadow-xs"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-slate-600" />}
        </button>

        {/* Quick Theme Design Switcher (12 Friendly Styles) */}
        <div className="relative">
          <button
            type="button"
            data-testid="topbar-theme-btn"
            onClick={() => {
              audioEngine.playClick();
              setOpenMenu((prev) => (prev === 'theme' ? null : 'theme'));
            }}
            aria-label={t('switchTheme')}
            aria-expanded={openMenu === 'theme'}
            title={`${t('switchTheme')}: ${l(activeTheme.label)}`}
            className={`h-8 px-2.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs ${
              openMenu === 'theme'
                ? 'bg-slate-100 dark:bg-white/[0.1] border-slate-300 dark:border-white/[0.22] text-slate-900 dark:text-slate-50'
                : 'bg-white dark:bg-white/[0.04] border-slate-200/90 dark:border-white/[0.1] text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/[0.18]'
            }`}
          >
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: isDark ? activeTheme.darkHex : activeTheme.hex }}
            />
            <Palette className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            <span className="hidden 2xl:inline text-[11.5px] font-semibold max-w-[112px] truncate">
              {l(activeTheme.label)}
            </span>
            <ChevronDown className="w-3 h-3 text-slate-400 shrink-0" />
          </button>

          <AnimatePresence>
            {openMenu === 'theme' && (
              <motion.div
                role="dialog"
                aria-label={t('themeDesignLabel')}
                variants={POPOVER_VARIANTS}
                initial="initial"
                animate="animate"
                exit="exit"
                className="origin-top-right absolute right-0 mt-2 w-[min(344px,calc(100vw-24px))] surface-card rounded-2xl p-3.5 shadow-2xl z-50 border border-slate-200 dark:border-white/[0.12]"
              >
                <div className="flex items-center justify-between px-1 pb-2.5 mb-2.5 border-b border-slate-200/80 dark:border-white/[0.07]">
                  <span className="font-display text-xs font-extrabold text-slate-900 dark:text-slate-50">
                    {t('themeDesignLabel')}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {isDark
                      ? language === 'de'
                        ? 'Weich-Dunkel'
                        : 'Cozy Dark'
                      : language === 'de'
                        ? 'Hell'
                        : 'Light'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-1.5 max-h-[340px] overflow-y-auto pr-0.5">
                  {THEME_LIST.map((theme) => {
                    const selected = state.settings.accentColor === theme.id;
                    const primarySwatch = isDark ? theme.darkHex : theme.hex;
                    const bgSwatch = isDark ? theme.darkCanvasHex : theme.canvasHex;
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        data-testid={`theme-option-${theme.id}`}
                        onClick={() => {
                          setAccentColor(theme.id);
                        }}
                        className={`p-2 rounded-xl border text-left transition-all flex items-center gap-2.5 cursor-pointer ${
                          selected
                            ? 'bg-slate-100/90 dark:bg-white/[0.1] border-[color:var(--accent-border)] text-slate-900 dark:text-slate-50'
                            : 'surface-inset hover:border-slate-300 dark:hover:border-white/[0.16] text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span
                          className="w-6 h-6 rounded-lg shrink-0 border border-slate-300/60 dark:border-white/[0.14] flex items-center justify-center relative overflow-hidden"
                          style={{ backgroundColor: bgSwatch }}
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full"
                            style={{
                              background: `linear-gradient(135deg, ${primarySwatch} 0%, ${theme.secondaryHex} 100%)`,
                            }}
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[11.5px] font-bold truncate leading-tight">
                            {l(theme.label)}
                          </span>
                        </span>
                        {selected && (
                          <Check
                            className="w-3.5 h-3.5 shrink-0"
                            style={{ color: primarySwatch }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 3-Station Lo-Fi Radio Control */}
        <div className="relative">
          <div className="inline-flex items-center h-8 rounded-xl border border-slate-200/90 dark:border-white/[0.1] bg-white dark:bg-white/[0.04] overflow-hidden shadow-xs">
            <button
              type="button"
              data-testid="topbar-lofi-toggle"
              onClick={() => {
                audioEngine.unlock();
                updateSettings({ musicEnabled: !state.settings.musicEnabled });
              }}
              aria-label={t('toggleMusic')}
              aria-pressed={state.settings.musicEnabled}
              title={`${activeStation.name} (${activeStation.bpm} BPM)`}
              className={`h-full px-2.5 text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                state.settings.musicEnabled
                  ? 'bg-slate-100 dark:bg-white/[0.1] text-slate-900 dark:text-slate-50'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {state.settings.musicEnabled ? (
                <Pause
                  className="w-3 h-3 shrink-0"
                  style={{ color: 'var(--accent-primary)' }}
                />
              ) : (
                <Play className="w-3 h-3 shrink-0" />
              )}
              <span className="hidden sm:inline text-[11px] font-semibold max-w-[92px] truncate">
                {state.settings.musicEnabled ? activeStation.frequency : 'Lo-Fi'}
              </span>
            </button>

            <button
              type="button"
              data-testid="topbar-radio-menu-btn"
              onClick={() => {
                audioEngine.playClick();
                setOpenMenu((prev) => (prev === 'radio' ? null : 'radio'));
              }}
              aria-label={t('lofiStationLabel')}
              aria-expanded={openMenu === 'radio'}
              className={`h-full px-1.5 border-l border-slate-200/90 dark:border-white/[0.08] flex items-center justify-center transition-colors cursor-pointer ${
                openMenu === 'radio'
                  ? 'bg-slate-100 dark:bg-white/[0.1] text-slate-900 dark:text-slate-50'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <ChevronDown className="w-3 h-3" />
            </button>
          </div>

          <AnimatePresence>
            {openMenu === 'radio' && (
              <motion.div
                role="dialog"
                aria-label={t('lofiStationLabel')}
                variants={POPOVER_VARIANTS}
                initial="initial"
                animate="animate"
                exit="exit"
                className="origin-top-right absolute right-0 mt-2 w-[min(300px,calc(100vw-24px))] surface-card rounded-2xl p-3.5 shadow-2xl z-50 border border-slate-200 dark:border-white/[0.12] space-y-2.5"
              >
                <div className="flex items-center justify-between px-1 pb-2 border-b border-slate-200/80 dark:border-white/[0.07]">
                  <span className="inline-flex items-center gap-1.5 font-display text-xs font-extrabold text-slate-900 dark:text-slate-50">
                    <Radio className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                    {t('lofiStationLabel')}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.unlock();
                      updateSettings({ musicEnabled: !state.settings.musicEnabled });
                    }}
                    className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
                  >
                    {state.settings.musicEnabled
                      ? language === 'de'
                        ? 'Stopp'
                        : 'Stop'
                      : language === 'de'
                        ? 'Start'
                        : 'Play'}
                  </button>
                </div>

                <div className="space-y-1.5">
                  {LOFI_STATIONS.map((station) => {
                    const isSelected = state.settings.lofiStation === station.id;
                    const isLive = isSelected && state.settings.musicEnabled;
                    return (
                      <button
                        key={station.id}
                        type="button"
                        data-testid={`radio-station-${station.id}`}
                        onClick={() => setLofiStation(station.id)}
                        className={`w-full p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-slate-100/90 dark:bg-white/[0.09] border-[color:var(--accent-border)]'
                            : 'surface-inset hover:border-slate-300 dark:hover:border-white/[0.15]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 min-w-0">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: station.color }}
                            />
                            <span className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                              {station.name}
                            </span>
                          </span>
                          <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
                            {station.frequency} · {station.bpm} BPM
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 pl-4 leading-snug">
                          {l(station.vibe)}
                        </p>
                        {isLive && (
                          <div
                            className="text-[10.5px] font-semibold mt-1.5 pl-4"
                            style={{ color: 'var(--accent-primary)' }}
                          >
                            ▶ {language === 'de' ? 'Läuft live' : 'Playing now'}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* SFX Mute Toggle */}
        <button
          type="button"
          onClick={() => {
            audioEngine.unlock();
            updateSettings({ sfxEnabled: !state.settings.sfxEnabled });
          }}
          aria-label={t('toggleSfx')}
          aria-pressed={state.settings.sfxEnabled}
          title={t('toggleSfx')}
          className={`hidden sm:flex h-8 w-8 rounded-xl border items-center justify-center transition-colors shrink-0 cursor-pointer shadow-xs ${
            state.settings.sfxEnabled
              ? 'bg-white dark:bg-white/[0.06] border-slate-200/90 dark:border-white/[0.12] text-slate-700 dark:text-slate-200'
              : 'bg-slate-100/70 dark:bg-white/[0.02] border-slate-200/70 dark:border-white/[0.07] text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
          }`}
        >
          {state.settings.sfxEnabled ? (
            <Volume2 className="w-3.5 h-3.5" />
          ) : (
            <VolumeX className="w-3.5 h-3.5" />
          )}
        </button>

        {/* Live DE | EN Flag Language Toggle */}
        <LanguageFlagToggle
          language={language}
          onChange={setLanguage}
          ariaLabel={t('switchLang')}
          layoutId="topbar-lang-flag-pill"
          variant="compact"
        />
      </div>
    </header>
  );
}
