import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Palette, Sparkles } from 'lucide-react';
import type { AccentColor, StudyTrack } from '../../types/core';
import { THEME_LIST } from '../../config/theme';
import { MODAL_BACKDROP_VARIANTS, MODAL_DIALOG_VARIANTS } from '../../config/motion';
import { sanitizeDisplayName } from '../../engine/greetingEngine';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import { LanguageFlagToggle } from '../shared/LanguageFlagToggle';
import { FoxAppLogo, StudyBuddyMascot } from '../shared/StudyBuddyMascot';

interface WelcomeModalProps {
  onDismiss: () => void;
}

const FEATURED_THEMES: AccentColor[] = [
  'obsidian',
  'emerald',
  'sakura',
  'solaris',
  'nordic',
  'amethyst',
];

export function WelcomeModal({ onDismiss }: WelcomeModalProps) {
  const { state, setDisplayName, setStudyTrack, setAccentColor, setLanguage } = useGameStore();
  const { language, t, l } = useTranslation();

  const [nameInput, setNameInput] = useState(state.profile.displayName || '');
  const [errorMsg, setErrorMsg] = useState('');
  const isDark = state.settings.colorMode === 'dark';

  const featuredThemeObjs = FEATURED_THEMES.map(
    (id) => THEME_LIST.find((theme) => theme.id === id) ?? THEME_LIST[0]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeDisplayName(nameInput);
    if (!cleaned) {
      setErrorMsg(
        language === 'de'
          ? 'Bitte gib kurz einen Namen oder Spitznamen ein (du kannst ihn jederzeit ändern).'
          : 'Please enter a short name or nickname (you can change it anytime).'
      );
      return;
    }
    setDisplayName(cleaned);
    onDismiss();
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
      data-testid="welcome-modal"
      variants={MODAL_BACKDROP_VARIANTS}
      initial="initial"
      animate="animate"
      exit="exit"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/45 dark:bg-black/75 backdrop-blur-md overflow-y-auto"
    >
      <motion.div
        variants={MODAL_DIALOG_VARIANTS}
        initial="initial"
        animate="animate"
        exit="exit"
        className="surface-card rounded-3xl w-full max-w-xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-white/[0.14] space-y-6 my-auto"
      >
        {/* Top Row: Brand & Language Toggle */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <FoxAppLogo size={40} />
            <div className="min-w-0">
              <div className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-100 truncate">
                {t('appTitle')}
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                FISI · IHK AP1 &amp; AP2
              </div>
            </div>
          </div>

          <LanguageFlagToggle
            language={language}
            onChange={setLanguage}
            ariaLabel={t('switchLang')}
            layoutId="welcome-lang-flag-pill"
            variant="compact"
          />
        </div>

        {/* Friendly Welcome Copy with Fips Mascot */}
        <div className="flex items-center gap-4">
          <StudyBuddyMascot mood="wave" size={68} className="hidden sm:inline-flex" />
          <div className="space-y-1.5 min-w-0">
            <h2
              id="welcome-modal-title"
              className="font-display text-2xl sm:text-[26px] font-extrabold text-slate-900 dark:text-slate-50 leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {language === 'de'
                ? 'Schön, dass du da bist! Wie dürfen wir dich nennen?'
                : 'Welcome! What should we call you?'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {language === 'de'
                ? 'Hier lernst du ganz entspannt und in deinem eigenen Tempo für die IHK-Prüfungen AP1 & AP2. Dein Name und dein Fortschritt bleiben zu 100 % lokal auf deinem Gerät.'
                : 'Learn calmly and completely at your own pace for your IHK AP1 & AP2 exams. Your name and progress stay 100% local on your device.'}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name Input */}
          <div className="space-y-2">
            <label
              htmlFor="welcome-name-input"
              className="block text-xs font-bold text-slate-700 dark:text-slate-200"
            >
              {t('displayNameLabel')}
            </label>
            <input
              id="welcome-name-input"
              data-testid="welcome-name-input"
              type="text"
              autoFocus
              maxLength={28}
              value={nameInput}
              onChange={(e) => {
                setNameInput(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              placeholder={t('displayNamePlaceholder')}
              className="w-full px-4 py-3 rounded-2xl surface-inset text-base text-slate-900 dark:text-slate-50 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/60"
            />
            {errorMsg ? (
              <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{errorMsg}</p>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">{t('displayNameHint')}</p>
            )}
          </div>

          {/* Optional Study Focus */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
              {language === 'de'
                ? 'Wofür möchtest du aktuell üben? (jederzeit wechselbar)'
                : 'What are you preparing for right now? (changeable anytime)'}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  {
                    id: 'ALL' as StudyTrack,
                    label: language === 'de' ? 'Alles (AP1+AP2)' : 'All (AP1+AP2)',
                    sub: language === 'de' ? 'Gesamter Stoff' : 'Full syllabus',
                  },
                  {
                    id: 'AP1' as StudyTrack,
                    label: 'IHK AP1',
                    sub: language === 'de' ? 'IT-Arbeitsplatz' : 'IT Workstation',
                  },
                  {
                    id: 'AP2' as StudyTrack,
                    label: 'IHK AP2',
                    sub: language === 'de' ? 'FISI & WiSo' : 'Systems & WiSo',
                  },
                ]
              ).map((option) => {
                const active = state.settings.studyTrack === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setStudyTrack(option.id)}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-[color:var(--accent-soft)] border-[color:var(--accent-border)] text-slate-900 dark:text-slate-50'
                        : 'surface-inset text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/[0.16]'
                    }`}
                  >
                    <div className="font-display text-xs font-extrabold">{option.label}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {option.sub}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Theme Picker (Live Preview) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                {language === 'de'
                  ? 'Lieblings-Farbwelt wählen (alle 12 oben in der Leiste)'
                  : 'Pick your favorite palette (all 12 in top bar)'}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {featuredThemeObjs.map((theme) => {
                const active = state.settings.accentColor === theme.id;
                const primarySwatch = isDark ? theme.darkHex : theme.hex;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    data-testid={`welcome-theme-${theme.id}`}
                    onClick={() => setAccentColor(theme.id)}
                    className={`px-3 py-2.5 rounded-2xl border text-left transition-all flex items-center gap-2 cursor-pointer ${
                      active
                        ? 'bg-[color:var(--accent-soft)] border-[color:var(--accent-border)] text-slate-900 dark:text-slate-50'
                        : 'surface-inset text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/[0.16]'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full shrink-0 border border-white/40 shadow-xs"
                      style={{
                        background: `linear-gradient(135deg, ${primarySwatch}, ${theme.secondaryHex})`,
                      }}
                    />
                    <span className="text-xs font-bold truncate flex-1">{l(theme.label)}</span>
                    {active && (
                      <Check className="w-3.5 h-3.5 shrink-0" style={{ color: primarySwatch }} />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={onDismiss}
              className="px-4 py-2.5 rounded-2xl text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/[0.05] transition-colors cursor-pointer"
            >
              {language === 'de' ? 'Später eingeben' : 'Skip for now'}
            </button>

            <button
              type="submit"
              data-testid="welcome-submit-btn"
              className="btn-accent px-6 py-3 rounded-2xl text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{language === 'de' ? 'Entspannt loslegen' : 'Start learning calmly'}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
