import {
  ArrowLeft,
  BookOpen,
  Calculator,
  CheckCircle2,
  Clock,
  Lock,
  Play,
  RotateCcw,
  ShieldCheck,
  Shuffle,
  TimerOff,
  Zap,
} from 'lucide-react';
import { getPresetDurationMinutes } from '../../../engine/examBlueprintEngine';
import { audioEngine } from '../../../engine/audioEngine';
import type { PresetPoolFreshnessStats } from '../../../engine/examAntiRepeat';
import type { LocalizedText } from '../../../types/core';
import type { ExamPreset, ExamTimingMode } from '../../../types/games';

interface ExamBriefingViewProps {
  language: 'de' | 'en';
  preset: ExamPreset;
  timingMode: ExamTimingMode;
  allowFormulaSheet: boolean;
  savedScore?: number;
  freshnessStats?: PresetPoolFreshnessStats;
  localize: (text: LocalizedText) => string;
  onChangeTimingMode: (mode: ExamTimingMode) => void;
  onToggleFormulaSheet: (allowed: boolean) => void;
  onResetAntiRepeat?: () => void;
  onBack: () => void;
  onStart: () => void;
}

const CASE_PREVIEW_BY_PRESET: Record<ExamPreset['id'], LocalizedText> = {
  ap1: {
    de: '3 Handlungssituationen · Angebotsvergleich (Nutzwertanalyse) · Schreibtischtest & Rechnen · Kurztext & Auswahl',
    en: '3 business scenarios · Vendor weighted scoring · algorithm trace & math · short essays & choice',
  },
  ap2_part1: {
    de: '3 Handlungssituationen · VLSM- & IPv6-Subnetzplanung · RAID/USV-Rechnen · Kurztext & Auswahl',
    en: '3 business scenarios · VLSM & IPv6 subnetting · RAID/UPS math · short essays & choice',
  },
  ap2_part2: {
    de: '3 Handlungssituationen · Firewall-ACL & SQL-Query · SLA/SIEM-Rechnen · Kurztext & Auswahl',
    en: '3 business scenarios · Firewall ACL & SQL query · SLA/SIEM math · short essays & choice',
  },
  ap2_wiso: {
    de: '3 Handlungssituationen · Lohn-/SV- & BWL-Rechnen · Arbeits- & Kaufrecht · Auswahl (reines WiSo)',
    en: '3 business scenarios · Payroll/SI & business math · labor & sales law essays · choice (pure WiSo)',
  },
  ap2_sys: {
    de: '4 Handlungssituationen · VLSM + Firewall-ACL + SQL-Query · Rechnen · Kurztext & Auswahl',
    en: '4 business scenarios · VLSM + Firewall ACL + SQL query · math · short essays & choice',
  },
  quick: {
    de: '2 Handlungssituationen · Subnetz/RAID-Rechnen · DMZ-Kurztext & Auswahl-Querschnitt',
    en: '2 compact scenarios · Subnet/RAID math · DMZ short essay & mixed choice',
  },
};

export function ExamBriefingView({
  language,
  preset,
  timingMode,
  allowFormulaSheet,
  savedScore,
  freshnessStats,
  localize,
  onChangeTimingMode,
  onToggleFormulaSheet,
  onResetAntiRepeat,
  onBack,
  onStart,
}: ExamBriefingViewProps) {
  const officialMin = getPresetDurationMinutes(preset, 'official');
  const compactMin = getPresetDurationMinutes(preset, 'compact');
  const isQuick = preset.id === 'quick';
  const formulaLocked = timingMode === 'official';

  const timingOptions: Array<{
    id: ExamTimingMode;
    label: string;
    durationText: string;
    hint: string;
    icon: typeof Clock;
    hidden?: boolean;
  }> = [
    {
      id: 'official',
      label: language === 'de' ? 'IHK-Echtzeit' : 'Official IHK Timing',
      durationText: `${officialMin} Min.`,
      hint:
        language === 'de'
          ? 'Volle Aufgabenanzahl, strenge Uhr, ohne Formelsammlung'
          : 'Full exam volume, strict countdown, formula sheet locked',
      icon: ShieldCheck,
    },
    {
      id: 'compact',
      label: language === 'de' ? 'Kompakt-Durchlauf' : 'Compact Mock',
      durationText: `${compactMin} Min.`,
      hint:
        language === 'de'
          ? 'Alle Formate & Praxis-Cases in halber Prüfungszeit'
          : 'All formats & practical cases in half the time',
      icon: Zap,
      hidden: isQuick,
    },
    {
      id: 'relaxed',
      label: language === 'de' ? 'Ohne Zeitdruck' : 'Untimed Practice',
      durationText: '∞',
      hint:
        language === 'de'
          ? 'Unbegrenzte Bearbeitungszeit zum gründlichen Lösen'
          : 'No countdown, focus deeply on every task',
      icon: TimerOff,
    },
  ];

  const includedTools = [
    {
      icon: Calculator,
      text:
        language === 'de'
          ? 'Integrierter FISI-Taschenrechner (inkl. %, MwSt., √, x², 2^x & Verlauf) & Schmierblatt'
          : 'Built-in FISI calculator (with %, VAT, √, x², 2^x & history) & scratchpad',
    },
    {
      icon: CheckCircle2,
      text:
        language === 'de'
          ? 'Exakte 100-Punkte-IHK-Bewertung inkl. Teilpunkten & Musterlösungen'
          : 'Exact 100-point IHK grading with partial credit & model answers',
    },
    {
      icon: Clock,
      text:
        language === 'de'
          ? 'Ablenkungsfreier Prüfungs-Fokusmodus mit Navigator & Abgabe-Warnung'
          : 'Distraction-free exam focus room with navigator & pre-submit check',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-7 pb-12">
      <div>
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            onBack();
          }}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'de' ? 'Zur Prüfungsübersicht' : 'Back to all exams'}</span>
        </button>
      </div>

      {/* Clean Briefing Header */}
      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
          <span
            className="font-bold"
            style={{ color: preset.examPart === 'AP1' ? '#10B981' : 'var(--accent-primary)' }}
          >
            IHK {preset.examPart}
          </span>
          <span aria-hidden="true">·</span>
          <span>{localize(preset.weightLabel)}</span>
          <span aria-hidden="true">·</span>
          <span>100 {language === 'de' ? 'Punkte' : 'Points'}</span>
          {savedScore !== undefined && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                {language === 'de' ? 'Letztes Ergebnis' : 'Last score'}: {savedScore} Pkt.
              </span>
            </>
          )}
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50 text-balance">
          {localize(preset.title)}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {localize(CASE_PREVIEW_BY_PRESET[preset.id])}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Timing & Rules Configuration */}
        <section className="lg:col-span-7 surface-card rounded-2xl p-6 space-y-6">
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {language === 'de' ? '1. Zeitmodus wählen' : '1. Choose Timing Mode'}
            </h2>
            <div className="space-y-2.5">
              {timingOptions
                .filter((opt) => !opt.hidden)
                .map((opt) => {
                  const Icon = opt.icon;
                  const active = timingMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      data-testid={`exam-mode-${opt.id}`}
                      onClick={() => {
                        audioEngine.playClick();
                        onChangeTimingMode(opt.id);
                      }}
                      className={`w-full p-4 rounded-xl border text-left transition-all flex items-start justify-between gap-4 cursor-pointer ${
                        active
                          ? 'bg-[color:var(--accent-soft)] border-[color:var(--accent-border)]'
                          : 'surface-inset hover:border-slate-300 dark:hover:border-white/[0.16]'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <Icon
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={active ? { color: 'var(--accent-primary)' } : undefined}
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-slate-900 dark:text-slate-50">
                            {opt.label}
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                            {opt.hint}
                          </div>
                        </div>
                      </div>
                      <span
                        className="font-mono text-xs font-bold tabular-nums shrink-0 mt-0.5"
                        style={active ? { color: 'var(--accent-primary)' } : undefined}
                      >
                        {opt.durationText}
                      </span>
                    </button>
                  );
                })}
            </div>
          </div>

          {/* Optional IHK Formula Sheet Toggle */}
          <div className="pt-5 border-t border-slate-200/80 dark:border-white/[0.08] flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                {formulaLocked ? (
                  <Lock className="w-4 h-4 text-slate-400" />
                ) : (
                  <BookOpen className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                )}
                <span>
                  {language === 'de' ? 'IHK-Formelsammlung im Prüfungsraum' : 'IHK Formula Sheet'}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {formulaLocked
                  ? language === 'de'
                    ? 'Im strengen Echtzeit-Modus gesperrt (wie bei der echten IHK-Prüfung).'
                    : 'Locked in Official IHK Timing to mirror real exam rules.'
                  : language === 'de'
                    ? 'Optional zuschaltbar für Datenraten-, Strom-, USV-, RAID- und BWL-Formeln.'
                    : 'Optionally enable lookup for data rate, power, UPS, RAID & business formulas.'}
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={!formulaLocked && allowFormulaSheet}
              disabled={formulaLocked}
              data-testid="toggle-formula-sheet"
              onClick={() => {
                audioEngine.playClick();
                onToggleFormulaSheet(!allowFormulaSheet);
              }}
              className={`relative w-11 h-6 rounded-full transition-colors shrink-0 mt-1 ${
                formulaLocked
                  ? 'bg-slate-200 dark:bg-white/[0.08] opacity-50 cursor-not-allowed'
                  : allowFormulaSheet
                    ? 'cursor-pointer'
                    : 'bg-slate-300 dark:bg-white/[0.15] cursor-pointer'
              }`}
              style={
                !formulaLocked && allowFormulaSheet
                  ? { backgroundColor: 'var(--accent-primary)' }
                  : undefined
              }
            >
              <span
                className={`block w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-150 ${
                  !formulaLocked && allowFormulaSheet ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </section>

        {/* Right: Concise Readiness Summary & Single Primary CTA */}
        <aside className="lg:col-span-5 surface-card rounded-2xl p-6 space-y-6">
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Prüfungsbedingungen' : 'Exam Conditions'}
            </h2>
            <ul className="space-y-3">
              {includedTools.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <li key={idx} className="flex items-start gap-3 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    <Icon
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: 'var(--accent-primary)' }}
                    />
                    <span>{item.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {freshnessStats && (
            <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.08] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Shuffle className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                  <span>{language === 'de' ? 'Zufalls- & Frische-Pool' : 'Fresh Question Pool'}</span>
                </div>
                {freshnessStats.hasHistory && onResetAntiRepeat && (
                  <button
                    type="button"
                    data-testid="reset-anti-repeat-btn"
                    onClick={() => {
                      audioEngine.playClick();
                      onResetAntiRepeat();
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{language === 'de' ? 'Pool zurücksetzen' : 'Reset pool'}</span>
                  </button>
                )}
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed tabular-nums">
                {language === 'de' ? (
                  <>
                    <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                      {freshnessStats.choiceUnseen} / {freshnessStats.choiceTotal}
                    </span>{' '}
                    ungesehene Auswahlfragen ·{' '}
                    <span className="font-mono font-semibold">{freshnessStats.numericPoolSize}</span>{' '}
                    Rechen-Templates (Zufallszahlen) ·{' '}
                    <span className="font-mono font-semibold">{freshnessStats.shortTextPoolSize}</span>{' '}
                    Textaufgaben
                    {freshnessStats.caseVariantCount > 0 && (
                      <>
                        {' '}·{' '}
                        <span className="font-mono font-semibold">{freshnessStats.caseVariantCount}</span>{' '}
                        Praxis-Cases
                      </>
                    )}
                  </>
                ) : (
                  <>
                    <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                      {freshnessStats.choiceUnseen} / {freshnessStats.choiceTotal}
                    </span>{' '}
                    unseen choice items ·{' '}
                    <span className="font-mono font-semibold">{freshnessStats.numericPoolSize}</span>{' '}
                    parametric math templates ·{' '}
                    <span className="font-mono font-semibold">{freshnessStats.shortTextPoolSize}</span>{' '}
                    essays
                    {freshnessStats.caseVariantCount > 0 && (
                      <>
                        {' '}·{' '}
                        <span className="font-mono font-semibold">{freshnessStats.caseVariantCount}</span>{' '}
                        case variants
                      </>
                    )}
                  </>
                )}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {language === 'de'
                  ? 'Anti-Repeat aktiv · Antwortoptionen werden pro Durchlauf neu gemischt.'
                  : 'Anti-repeat active · Answer options are shuffled every run.'}
              </p>
            </div>
          )}

          <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.08] space-y-3">
            <button
              type="button"
              data-testid="launch-exam-focus-btn"
              onClick={() => {
                audioEngine.playClick();
                onStart();
              }}
              className="btn-accent w-full py-3.5 px-5 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>
                {language === 'de'
                  ? 'Prüfung im Fokusmodus starten'
                  : 'Start Exam in Focus Mode'}
              </span>
            </button>
            <div className="text-center text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
              {timingMode === 'relaxed'
                ? language === 'de'
                  ? 'Kein Zeitlimit · 100 Punkte'
                  : 'Untimed · 100 Points'
                : `${getPresetDurationMinutes(preset, timingMode)} Min. · 100 ${
                    language === 'de' ? 'Punkte' : 'Points'
                  }`}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
