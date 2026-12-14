import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  History,
  Scale,
  XCircle,
} from 'lucide-react';
import { EXAM_PRESETS, gradeIhkPoints } from '../../../engine/examGrader';
import { audioEngine } from '../../../engine/audioEngine';
import { StudioSegmentedTabs } from '../../shared/StudioPrimitives';
import type {
  ExamAttemptRecord,
  ExamSectionId,
  LocalizedText,
} from '../../../types/core';
import type { ExamPreset } from '../../../types/games';

export type ExamHubTab = 'exams' | 'calculator' | 'history';

interface ExamHubViewProps {
  language: 'de' | 'en';
  activeTab: ExamHubTab;
  onChangeTab: (tab: ExamHubTab) => void;
  savedSectionScores: Partial<Record<ExamSectionId, number>>;
  examHistory: ExamAttemptRecord[];
  passCalculator: React.ReactNode;
  localize: (text: LocalizedText) => string;
  onSelectPreset: (preset: ExamPreset) => void;
}

const SECTION_LABEL_MAP: Record<ExamSectionId | 'mixed', LocalizedText> = {
  ap1: { de: 'AP1 · IT-Arbeitsplatz', en: 'AP1 · IT Workstation' },
  ap2_part1: { de: 'AP2 Teil 1 · Planen & Umsetzen', en: 'AP2 Part 1 · Planning' },
  ap2_part2: { de: 'AP2 Teil 2 · Konzeption & Admin', en: 'AP2 Part 2 · Architecture' },
  ap2_wiso: { de: 'AP2 Teil 3 · WiSo & Recht', en: 'AP2 Part 3 · WiSo & Law' },
  ap2_project: { de: 'AP2 Projektarbeit', en: 'AP2 Capstone Project' },
  mixed: { de: 'Gesamt- / Diagnose-Mix', en: 'Combined / Diagnostic Mix' },
};

function formatDurationCompact(sec: number): string {
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  if (mins === 0) return `${rem}s`;
  return `${mins}m ${String(rem).padStart(2, '0')}s`;
}

export function ExamHubView({
  language,
  activeTab,
  onChangeTab,
  savedSectionScores,
  examHistory,
  passCalculator,
  localize,
  onSelectPreset,
}: ExamHubViewProps) {
  const [historyFilter, setHistoryFilter] = useState<'all' | ExamSectionId | 'mixed'>('all');

  const officialPresets = useMemo(
    () => EXAM_PRESETS.filter((p) => p.isOfficialSection),
    []
  );
  const specialPresets = useMemo(
    () => EXAM_PRESETS.filter((p) => !p.isOfficialSection),
    []
  );

  const summaryStats = useMemo(() => {
    if (examHistory.length === 0) {
      return { total: 0, passed: 0, avgPts: null as number | null };
    }
    const passed = examHistory.filter((h) => h.passed).length;
    const avgPts = Math.round(
      examHistory.reduce((sum, h) => sum + h.scorePct, 0) / examHistory.length
    );
    return { total: examHistory.length, passed, avgPts };
  }, [examHistory]);

  const filteredHistory = useMemo(() => {
    const sorted = [...examHistory].reverse();
    if (historyFilter === 'all') return sorted;
    return sorted.filter((h) => h.sectionId === historyFilter);
  }, [examHistory, historyFilter]);

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      {/* Calm, Minimalist Flagship Header */}
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2">
        <div className="space-y-1.5">
          <div className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
            IHK FISI · Neuordnung AO 2020 · 100-Punkte-Skala
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 text-balance">
            {language === 'de' ? 'IHK Prüfungssimulator' : 'IHK Exam Simulator'}
          </h1>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400 shrink-0">
          {summaryStats.total > 0 ? (
            <>
              <span>
                {summaryStats.passed}/{summaryStats.total}{' '}
                {language === 'de' ? 'bestanden' : 'passed'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Ø {summaryStats.avgPts} {language === 'de' ? 'Pkt.' : 'pts'}
              </span>
            </>
          ) : (
            <span>
              {language === 'de'
                ? 'Handlungssituationen · Praxis-Cases · Rechnen · Kurztext'
                : 'Scenarios · Practical Cases · Math · Short Essay'}
            </span>
          )}
        </div>
      </header>

      {/* Clean 3-Tab Structure */}
      <StudioSegmentedTabs
        variant="underline"
        ariaLabel={language === 'de' ? 'Prüfungssimulator Bereiche' : 'Exam simulator sections'}
        value={activeTab}
        onChange={onChangeTab}
        items={[
          {
            id: 'exams',
            label: language === 'de' ? 'Prüfungen' : 'Exams',
            count: EXAM_PRESETS.length,
          },
          {
            id: 'calculator',
            label: language === 'de' ? 'AO-2020 Notenrechner' : 'AO 2020 Grade Calculator',
          },
          {
            id: 'history',
            label: language === 'de' ? 'Mein Verlauf' : 'My History',
            count: examHistory.length > 0 ? examHistory.length : undefined,
          },
        ]}
      />

      {/* TAB 1: CLEAN, AIRY EXAM SELECTION */}
      {activeTab === 'exams' && (
        <div className="space-y-10">
          {/* Official 4 Written AO-2020 Exam Parts (2x2 Grid) */}
          <section className="space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {language === 'de'
                  ? 'Offizielle schriftliche Prüfungsbereiche'
                  : 'Official Written Exam Sections'}
              </h2>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {language === 'de' ? 'Echtzeit 90 / 60 Min.' : 'Official 90 / 60 min'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {officialPresets.map((preset) => {
                const savedPts = preset.sectionId
                  ? savedSectionScores[preset.sectionId]
                  : undefined;
                const savedGrade = savedPts !== undefined ? gradeIhkPoints(savedPts) : null;
                const officialMin = preset.officialDurationMinutes ?? preset.durationMinutes;

                return (
                  <button
                    key={preset.id}
                    type="button"
                    data-testid={`start-exam-${preset.id}`}
                    onClick={() => {
                      audioEngine.playClick();
                      onSelectPreset(preset);
                    }}
                    className="group surface-card rounded-2xl p-6 text-left flex flex-col justify-between gap-6 transition-all duration-150 hover:border-slate-300 dark:hover:border-white/[0.2] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-3 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        <span className="flex items-center gap-2">
                          <span
                            className="font-bold"
                            style={{
                              color:
                                preset.examPart === 'AP1'
                                  ? '#10B981'
                                  : 'var(--accent-primary)',
                            }}
                          >
                            IHK {preset.examPart}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{localize(preset.weightLabel)}</span>
                          <span aria-hidden="true">·</span>
                          <span>{officialMin} Min.</span>
                        </span>

                        {savedGrade && savedPts !== undefined && (
                          <span
                            className={`font-semibold ${
                              savedGrade.passed
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-rose-600 dark:text-rose-400'
                            }`}
                          >
                            {savedPts} Pkt. · {savedGrade.grade.toFixed(1)}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50 leading-snug">
                        {localize(preset.shortTitle ?? preset.title)}
                      </h3>

                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                        {localize(preset.subtitle)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-200/70 dark:border-white/[0.07]">
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                        100 {language === 'de' ? 'Punkte · Voll-Mix' : 'Points · Full Mix'}
                      </span>
                      <span
                        className="inline-flex items-center gap-1.5 text-xs font-semibold transition-transform duration-150 group-hover:translate-x-0.5"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        <span>
                          {language === 'de' ? 'Prüfung wählen' : 'Configure exam'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Secondary Section: Combined & Diagnostic Runs */}
          <section className="space-y-4 pt-2 border-t border-slate-200/80 dark:border-white/[0.08]">
            <div className="flex items-baseline justify-between gap-4 pt-4">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {language === 'de'
                  ? 'Kombi- & Diagnose-Durchläufe'
                  : 'Combined & Diagnostic Runs'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {specialPresets.map((preset) => {
                const officialMin = preset.officialDurationMinutes ?? preset.durationMinutes;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    data-testid={`start-exam-${preset.id}`}
                    onClick={() => {
                      audioEngine.playClick();
                      onSelectPreset(preset);
                    }}
                    className="group surface-card rounded-2xl p-5 text-left flex items-center justify-between gap-4 transition-all duration-150 hover:border-slate-300 dark:hover:border-white/[0.2] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                        {localize(preset.weightLabel)} · {officialMin} Min. · 100{' '}
                        {language === 'de' ? 'Pkt.' : 'pts'}
                      </div>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100 truncate">
                        {localize(preset.shortTitle ?? preset.title)}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
                        {localize(preset.subtitle)}
                      </p>
                    </div>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                      style={{ color: 'var(--accent-primary)' }}
                    />
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: DEDICATED AO-2020 GRADE CALCULATOR */}
      {activeTab === 'calculator' && <div className="space-y-6">{passCalculator}</div>}

      {/* TAB 3: CHRONOLOGICAL EXAM HISTORY */}
      {activeTab === 'history' && (
        <div className="space-y-6">
          {examHistory.length === 0 ? (
            <div className="surface-card rounded-2xl p-10 text-center space-y-3">
              <div
                className="w-11 h-11 rounded-xl mx-auto flex items-center justify-center"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-primary)' }}
              >
                <History className="w-5 h-5" />
              </div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                {language === 'de'
                  ? 'Noch keine Prüfung abgeschlossen'
                  : 'No completed exams yet'}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                {language === 'de'
                  ? 'Sobald du deine erste IHK-Simulation abgibst, erscheinen hier Punkte, Noten, Zeitbedarf und dein Fortschritt.'
                  : 'Once you submit your first IHK simulation, scores, grades, timing, and progress appear here.'}
              </p>
              <button
                type="button"
                onClick={() => onChangeTab('exams')}
                className="btn-accent px-5 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 mt-2 cursor-pointer"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>{language === 'de' ? 'Erste Prüfung wählen' : 'Choose first exam'}</span>
              </button>
            </div>
          ) : (
            <>
              {/* Clean 3-column summary strip */}
              <div className="grid grid-cols-3 gap-4 surface-card rounded-2xl p-5">
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {language === 'de' ? 'Prüfungsläufe' : 'Attempts'}
                  </div>
                  <div className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50 tabular-nums mt-1">
                    {summaryStats.total}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {language === 'de' ? 'Bestanden' : 'Passed'}
                  </div>
                  <div className="font-display text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums mt-1">
                    {summaryStats.passed}{' '}
                    <span className="text-sm font-mono text-slate-500">
                      ({Math.round((summaryStats.passed / summaryStats.total) * 100)}%)
                    </span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {language === 'de' ? 'Durchschnitt' : 'Average'}
                  </div>
                  <div
                    className="font-display text-2xl font-extrabold tabular-nums mt-1"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {summaryStats.avgPts} / 100
                  </div>
                </div>
              </div>

              {/* Filter bar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="segmented-rail p-1 rounded-xl inline-flex flex-wrap items-center gap-1">
                  {(
                    [
                      { id: 'all', label: language === 'de' ? 'Alle' : 'All' },
                      { id: 'ap1', label: 'AP1' },
                      { id: 'ap2_part1', label: 'AP2 T1' },
                      { id: 'ap2_part2', label: 'AP2 T2' },
                      { id: 'ap2_wiso', label: 'WiSo' },
                      { id: 'mixed', label: 'Mix' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        audioEngine.playClick();
                        setHistoryFilter(opt.id);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        historyFilter === opt.id
                          ? 'segmented-btn-active'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onChangeTab('calculator')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  <Scale className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                  <span>{language === 'de' ? 'Im Notenrechner prüfen' : 'Check in grade calc'}</span>
                </button>
              </div>

              {/* Clean tabular rows */}
              <div className="surface-card rounded-2xl overflow-hidden divide-y divide-slate-200/80 dark:divide-white/[0.07]">
                {filteredHistory.map((item) => {
                  const secLabel = SECTION_LABEL_MAP[item.sectionId] ?? SECTION_LABEL_MAP.mixed;
                  return (
                    <div
                      key={item.id}
                      className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                          {localize(secLabel)}
                        </div>
                        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                          <span>{item.date}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatDurationCompact(item.durationSec)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {item.correctCount}/{item.questionsCount}{' '}
                            {language === 'de' ? 'voll richtig' : 'full credit'}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-5 shrink-0 font-mono tabular-nums">
                        <div className="text-right">
                          <div className="text-sm font-extrabold text-slate-900 dark:text-slate-50">
                            {item.scorePct} / 100
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {language === 'de' ? 'Note' : 'Grade'} {item.grade.toFixed(1)}
                          </div>
                        </div>

                        <div
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold min-w-[104px] justify-end ${
                            item.passed
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {item.passed ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 shrink-0" />
                              <span>{language === 'de' ? 'Bestanden' : 'Passed'}</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-4 h-4 shrink-0" />
                              <span>{language === 'de' ? 'Nicht best.' : 'Failed'}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
                {filteredHistory.length === 0 && (
                  <div className="px-5 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                    {language === 'de'
                      ? 'Keine Einträge für diesen Filter.'
                      : 'No entries for this filter.'}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
