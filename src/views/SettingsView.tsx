import { useEffect, useRef, useState } from 'react';
import { Check, Download, Moon, Pause, Play, Radio, RotateCcw, ShieldCheck, Sparkles, Sun, Upload, User } from 'lucide-react';
import { THEME_LIST } from '../config/theme';
import type { StudyTrack } from '../types/core';
import { audioEngine, LOFI_STATIONS } from '../engine/audioEngine';
import { getPersonalizedGreeting, sanitizeDisplayName } from '../engine/greetingEngine';
import { createSignedSaveJson } from '../store/persistence';
import { useGameStore } from '../store/useGameStore';
import { useTranslation } from '../i18n/useTranslation';
import { LanguageFlagToggle } from '../components/shared/LanguageFlagToggle';
import { LegalPrivacySection } from '../components/settings/LegalPrivacySection';
import { SITE_CONFIG } from '../config/siteConfig';

export function SettingsView() {
  const {
    state,
    launchConfig,
    updateSettings,
    setLanguage,
    setStudyTrack,
    setAccentColor,
    setColorMode,
    setLofiStation,
    setExamTargetDate,
    setDisplayName,
    importSaveJsonDetailed,
    resetAllProgress,
    pushToast,
  } = useGameStore();
  const { t, l, language } = useTranslation();
  const isDark = state.settings.colorMode === 'dark';

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const resetTimerRef = useRef<number | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [nameDraft, setNameDraft] = useState(state.profile.displayName);

  useEffect(() => {
    if (launchConfig.scrollToSection) {
      const targetId = launchConfig.scrollToSection;
      const timer = window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [launchConfig.scrollToSection]);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const previewGreeting = getPersonalizedGreeting({
    displayName: nameDraft || state.profile.displayName,
    language,
    streakDays: state.profile.streakDays,
    totalAnswered: state.profile.totalQuestionsAnswered,
    mistakeCount: state.mistakeVault.length,
    variantIndex: 0,
  });

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeDisplayName(nameDraft);
    setDisplayName(cleaned);
    setNameDraft(cleaned);
    pushToast({
      type: 'success',
      title: t('nameSavedToast'),
      message: cleaned || undefined,
    });
  };

  const handleExport = () => {
    audioEngine.playClick();
    const signedJson = createSignedSaveJson(state);
    const blob = new Blob([signedJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lernzentrale-it33-save-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast({
      type: 'success',
      title: language === 'de' ? 'Signiertes Backup exportiert' : 'Signed Backup Exported',
      message:
        language === 'de'
          ? 'Inklusive Integritäts-Prüfsumme gespeichert.'
          : 'Saved with integrity checksum envelope.',
    });
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importSaveJsonDetailed(String(reader.result ?? ''));
      if (result) {
        audioEngine.playLevelUp();
        if (result.integrity === 'tampered') {
          pushToast({
            type: 'warning',
            title: language === 'de' ? 'Backup importiert (Prüfsumme verändert)' : 'Backup Imported (Checksum Mismatch)',
            message:
              language === 'de'
                ? 'Die JSON-Datei wurde manuell verändert — alle Werte wurden sicher bereinigt.'
                : 'The JSON file was modified externally — values were safely sanitized.',
          });
        } else {
          pushToast({
            type: 'success',
            title: t('importSuccess'),
            message:
              result.integrity === 'verified'
                ? language === 'de'
                  ? 'Prüfsumme verifiziert (Original-Backup).'
                  : 'Checksum verified (authentic backup).'
                : language === 'de'
                ? 'Legacy-Backup ohne Prüfsumme migriert.'
                : 'Legacy backup imported and migrated.',
          });
        }
      } else {
        audioEngine.playWrong();
        pushToast({ type: 'warning', title: t('importError') });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50">{t('settingsTitle')}</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{t('settingsSubtitle')}</p>
      </div>

      {/* Personal Profile & Greeting Name */}
      <section className="surface-card rounded-3xl p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <User className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
          <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
            {language === 'de' ? 'Dein Profil & persönliche Begrüßung' : 'Your Profile & Personal Greeting'}
          </h3>
        </div>

        <form onSubmit={handleSaveName} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-7 space-y-1.5">
            <label htmlFor="settings-display-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              {t('displayNameLabel')}
            </label>
            <input
              id="settings-display-name"
              data-testid="settings-name-input"
              type="text"
              maxLength={28}
              value={nameDraft}
              onChange={(e) => setNameDraft(e.target.value)}
              placeholder={t('displayNamePlaceholder')}
              className="w-full px-3.5 py-2.5 rounded-2xl surface-inset text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/60"
            />
            <p className="text-xs text-slate-500 dark:text-slate-400">{t('displayNameHint')}</p>
          </div>
          <div className="md:col-span-5 flex items-center justify-between md:justify-end gap-3">
            <button
              type="submit"
              data-testid="settings-save-name-btn"
              className="btn-accent px-5 py-2.5 rounded-2xl text-xs whitespace-nowrap cursor-pointer"
            >
              {t('saveNameBtn')}
            </button>
          </div>
        </form>

        <div className="surface-inset rounded-2xl px-4 py-3 text-xs text-slate-600 dark:text-slate-300 flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-slate-900 dark:text-slate-100">{previewGreeting.headline}</span>
          <span className="text-slate-500 dark:text-slate-400">{previewGreeting.encouragement}</span>
        </div>
      </section>

      {/* Web Audio Studio & 3-Station Lo-Fi Radio */}
      <section className="surface-card rounded-3xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Radio className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
            <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">{t('audioMixer')}</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                audioEngine.unlock();
                updateSettings({ musicEnabled: !state.settings.musicEnabled });
              }}
              className="btn-accent px-3.5 py-1.5 rounded-lg text-xs inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              {state.settings.musicEnabled ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  {language === 'de' ? 'Radio pausieren' : 'Pause Radio'}
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  {language === 'de' ? 'Radio starten' : 'Play Radio'}
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                audioEngine.unlock();
                audioEngine.playLevelUp();
              }}
              className="btn-secondary px-3 py-1.5 rounded-lg text-xs whitespace-nowrap"
            >
              Test SFX
            </button>
          </div>
        </div>

        {/* 3 Selectable Lo-Fi Radio Stations */}
        <div className="space-y-2.5">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t('lofiStationLabel')}</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {LOFI_STATIONS.map((station) => {
              const selected = state.settings.lofiStation === station.id;
              const isPlaying = selected && state.settings.musicEnabled;
              return (
                <button
                  key={station.id}
                  type="button"
                  data-testid={`settings-station-${station.id}`}
                  onClick={() => setLofiStation(station.id)}
                  className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between gap-2.5 cursor-pointer ${
                    selected
                      ? 'bg-[color:var(--accent-soft)] border-[color:var(--accent-border)]'
                      : 'surface-inset hover:border-slate-300 dark:hover:border-white/[0.15]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: station.color }}
                        />
                        <span className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-100 truncate">
                          {station.name}
                        </span>
                      </span>
                      {selected && (
                        <Check
                          className="w-4 h-4 shrink-0"
                          style={{ color: 'var(--accent-primary)' }}
                        />
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                      {l(station.vibe)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/80 dark:border-white/[0.06] font-mono text-[11px] tabular-nums">
                    <span className="text-slate-500 dark:text-slate-400">
                      {station.frequency} · {station.bpm} BPM
                    </span>
                    <span
                      className="font-semibold"
                      style={{
                        color: isPlaying ? 'var(--accent-primary)' : undefined,
                      }}
                    >
                      {isPlaying
                        ? 'LIVE'
                        : selected
                        ? language === 'de'
                          ? 'Gewählt'
                          : 'Selected'
                        : language === 'de'
                        ? 'Wählen'
                        : 'Tune in'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Volume Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          {[
            {
              id: 'vol_master',
              label: t('masterVolume'),
              value: state.settings.masterVolume,
              onChange: (v: number) => updateSettings({ masterVolume: v }),
            },
            {
              id: 'vol_music',
              label: t('musicVolume'),
              value: state.settings.musicVolume,
              onChange: (v: number) => updateSettings({ musicVolume: v }),
            },
            {
              id: 'vol_sfx',
              label: t('sfxVolume'),
              value: state.settings.sfxVolume,
              onChange: (v: number) => updateSettings({ sfxVolume: v }),
            },
          ].map((slider) => (
            <div key={slider.id} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor={slider.id} className="font-medium text-slate-700 dark:text-slate-300">
                  {slider.label}
                </label>
                <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  {Math.round(slider.value * 100)}%
                </span>
              </div>
              <input
                id={slider.id}
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={slider.value}
                onChange={(e) => slider.onChange(Number(e.target.value))}
                style={{ accentColor: 'var(--accent-primary)' }}
                className="w-full cursor-pointer"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-6 pt-3 border-t border-slate-200/80 dark:border-white/[0.06] text-sm text-slate-700 dark:text-slate-300">
          <label className="inline-flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={state.settings.musicEnabled}
              onChange={(e) => {
                audioEngine.unlock();
                updateSettings({ musicEnabled: e.target.checked });
              }}
              style={{ accentColor: 'var(--accent-primary)' }}
              className="w-4 h-4"
            />
            <span>{t('lofiRadioTitle')}</span>
          </label>

          <label className="inline-flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={state.settings.sfxEnabled}
              onChange={(e) => updateSettings({ sfxEnabled: e.target.checked })}
              style={{ accentColor: 'var(--accent-primary)' }}
              className="w-4 h-4"
            />
            <span>{t('sfxVolume')}</span>
          </label>
        </div>
      </section>

      {/* Light / Cozy Dark Mode + 12 Friendly Color Themes Gallery (Compact Mobile-First Grid) */}
      <section className="surface-card rounded-3xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
              {t('accentColor')}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {language === 'de'
                ? 'Alle 12 freundlichen Farbwelten funktionieren in Hell und Weich-Dunkel.'
                : 'All 12 friendly palettes adapt smoothly to Light and Cozy Dark modes.'}
            </p>
          </div>

          <div
            className="segmented-rail inline-flex p-1 rounded-2xl shrink-0"
            role="group"
            aria-label={language === 'de' ? 'Helligkeit wählen' : 'Choose color mode'}
          >
            <button
              type="button"
              data-testid="settings-mode-light"
              onClick={() => setColorMode('light')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                !isDark
                  ? 'segmented-btn-active'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <Sun className="w-3.5 h-3.5 text-amber-500" />
              <span>{language === 'de' ? 'Hell' : 'Light'}</span>
            </button>
            <button
              type="button"
              data-testid="settings-mode-dark"
              onClick={() => setColorMode('dark')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                isDark
                  ? 'segmented-btn-active'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <Moon className="w-3.5 h-3.5 text-indigo-500 dark:text-amber-300" />
              <span>{language === 'de' ? 'Weich-Dunkel' : 'Cozy Dark'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-2.5">
          {THEME_LIST.map((theme) => {
            const active = state.settings.accentColor === theme.id;
            const swatchPrimary = isDark ? theme.darkHex : theme.hex;
            const swatchBg = isDark ? theme.darkCanvasHex : theme.canvasHex;
            return (
              <button
                key={theme.id}
                type="button"
                data-testid={`settings-theme-${theme.id}`}
                onClick={() => setAccentColor(theme.id)}
                className={`p-2 sm:p-2.5 rounded-2xl border text-left transition-all flex items-center gap-2.5 cursor-pointer min-h-[44px] ${
                  active
                    ? 'bg-[color:var(--accent-soft)] border-[color:var(--accent-border)] shadow-xs'
                    : 'surface-inset hover:border-slate-300 dark:hover:border-white/[0.16]'
                }`}
              >
                <span
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl border border-slate-300/60 dark:border-white/[0.14] shrink-0 flex items-center justify-center relative overflow-hidden"
                  style={{
                    background: `radial-gradient(circle at 20% 15%, ${swatchPrimary}40, transparent 65%), ${swatchBg}`,
                  }}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full shadow-xs"
                    style={{
                      background: `linear-gradient(135deg, ${swatchPrimary} 0%, ${theme.secondaryHex} 100%)`,
                    }}
                  />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-display text-xs font-extrabold text-slate-900 dark:text-slate-100 truncate leading-tight">
                      {l(theme.label)}
                    </span>
                    {active && (
                      <Check
                        className="w-3.5 h-3.5 shrink-0"
                        style={{ color: swatchPrimary }}
                      />
                    )}
                  </div>
                  <p className="hidden sm:block text-[10.5px] text-slate-500 dark:text-slate-400 mt-0.5 truncate leading-tight">
                    {l(theme.vibe)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Language, Study Track, Exam Date & Shortcuts */}
      <section className="surface-card rounded-3xl p-6 space-y-5">
        <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">{t('languageAndTheme')}</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="text-xs font-medium text-slate-400">{t('switchLang')}</div>
            <LanguageFlagToggle
              language={state.settings.language}
              onChange={setLanguage}
              ariaLabel={t('switchLang')}
              layoutId="settings-lang-flag-pill"
              variant="full"
            />
          </div>

          <div className="space-y-2">
            <div className="text-xs font-medium text-slate-400">{t('studyTrackLabel')}</div>
            <div className="segmented-rail inline-flex p-1 rounded-xl">
              {(['ALL', 'AP1', 'AP2'] as StudyTrack[]).map((tr) => (
                <button
                  key={tr}
                  type="button"
                  onClick={() => setStudyTrack(tr)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                    state.settings.studyTrack === tr
                      ? `segmented-btn-active ${
                          tr === 'AP1' ? 'text-emerald-300' : tr === 'AP2' ? 'text-cyan-300' : ''
                        }`
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tr === 'ALL' ? t('trackAll') : tr}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="exam_target_date" className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t('examTarget')}
            </label>
            <input
              id="exam_target_date"
              type="date"
              value={state.profile.examTargetDate ?? ''}
              onChange={(e) => setExamTargetDate(e.target.value || null)}
              className="px-3.5 py-2 rounded-2xl surface-inset font-mono text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500/60"
            />
          </div>
        </div>

        <label className="inline-flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300 cursor-pointer pt-2">
          <input
            type="checkbox"
            checked={state.settings.keyboardShortcuts}
            onChange={(e) => updateSettings({ keyboardShortcuts: e.target.checked })}
            style={{ accentColor: 'var(--accent-primary)' }}
            className="w-4 h-4"
          />
          <span>{t('keyboardShortcuts')}</span>
        </label>
      </section>

      {/* Data Persistence & Checksum-Signed JSON Backup */}
      <section className="surface-card rounded-3xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">{t('dataManagement')}</h3>
          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5" />
            {language === 'de' ? 'Prüfsummen-geschütztes JSON-Backup' : 'Checksum-Verified JSON Backup'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="btn-secondary px-4 py-2.5 rounded-2xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
            {t('exportSave')}
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="btn-secondary px-4 py-2.5 rounded-2xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <Upload className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            {t('importSave')}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => {
              if (!confirmReset) {
                setConfirmReset(true);
                if (resetTimerRef.current !== null) {
                  window.clearTimeout(resetTimerRef.current);
                }
                resetTimerRef.current = window.setTimeout(() => {
                  setConfirmReset(false);
                  resetTimerRef.current = null;
                }, 4500);
              } else {
                if (resetTimerRef.current !== null) {
                  window.clearTimeout(resetTimerRef.current);
                  resetTimerRef.current = null;
                }
                resetAllProgress();
                setConfirmReset(false);
              }
            }}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold border inline-flex items-center gap-2 transition-colors cursor-pointer ${
              confirmReset
                ? 'bg-rose-600 text-white border-rose-500'
                : 'surface-inset border-rose-300 dark:border-rose-500/35 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
            {confirmReset ? t('confirmReset') : t('resetProgress')}
          </button>
        </div>
      </section>

      {/* DSGVO Privacy Notice & Imprint */}
      <LegalPrivacySection language={language} />

      {/* Dedicated Credits Card for IT-33 */}
      <section
        data-testid="settings-credits-card"
        className="surface-card rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
            <span>{t('creditsHeading')}</span>
          </div>
          <p className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
            {language === 'de' ? SITE_CONFIG.credits : SITE_CONFIG.creditsEn}
          </p>
        </div>
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
          {SITE_CONFIG.appName} · FISI AP1 &amp; AP2
        </span>
      </section>
    </div>
  );
}
