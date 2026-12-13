import { useMemo } from 'react';
import { AlertTriangle, CheckCircle2, Scale, ShieldCheck, XCircle } from 'lucide-react';
import { evaluateIhkOverallPass, gradeIhkPoints } from '../../../engine/examGrader';
import type { ExamSectionId, LocalizedText } from '../../../types/core';

const SECTION_META: {
  id: ExamSectionId;
  weightLabel: string;
  labelDe: string;
  labelEn: string;
  isSperrfach?: boolean;
}[] = [
  { id: 'ap1', weightLabel: '20 %', labelDe: 'AP1 · IT-Arbeitsplatz', labelEn: 'AP1 · IT Workstation' },
  { id: 'ap2_part1', weightLabel: '10 %', labelDe: 'AP2 Teil 1 · Planen & Umsetzen', labelEn: 'AP2 Part 1 · Planning' },
  { id: 'ap2_part2', weightLabel: '10 %', labelDe: 'AP2 Teil 2 · Konzeption & Admin', labelEn: 'AP2 Part 2 · Architecture' },
  { id: 'ap2_wiso', weightLabel: '10 %', labelDe: 'AP2 Teil 3 · WiSo', labelEn: 'AP2 Part 3 · WiSo' },
  {
    id: 'ap2_project',
    weightLabel: '50 %',
    labelDe: 'Projektarbeit + Fachgespräch (Sperrfach)',
    labelEn: 'Capstone Project + Oral Defense (Sperrfach)',
    isSperrfach: true,
  },
];

interface ExamPassCalculatorProps {
  language: 'de' | 'en';
  calcScores: Record<ExamSectionId, number>;
  savedSectionScores: Partial<Record<ExamSectionId, number>>;
  labels: {
    title: string;
    passed: string;
    failed: string;
  };
  localize: (text: LocalizedText) => string;
  onChangeScore: (sectionId: ExamSectionId, value: number) => void;
}

export function ExamPassCalculator({
  language,
  calcScores,
  savedSectionScores,
  labels,
  localize,
  onChangeScore,
}: ExamPassCalculatorProps) {
  const overallPassResult = useMemo(() => evaluateIhkOverallPass(calcScores), [calcScores]);

  return (
    <section data-testid="ihk-pass-calculator" className="surface-card rounded-3xl p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <Scale className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
            <span>IHK FISI AO 2020 · § 17 AusbV</span>
          </div>
          <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-slate-50">
            {labels.title}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
            {language === 'de'
              ? 'Berechnet deine echte Gesamt-IHK-Note über alle 5 Prüfungsbereiche inklusive 50-%-Sperrfach (Projektarbeit), Note-6-Durchfallregel (< 30 Pkt.) und mündlicher Ergänzungsprüfung.'
              : 'Computes your official AO 2020 overall score across all 5 exam sections including the 50% Project Sperrfach rule, < 30 pt auto-fail rule, and oral supplement eligibility.'}
          </p>
        </div>

        <div
          data-testid="ihk-pass-verdict"
          className={`px-4 py-2.5 rounded-xl border flex items-center gap-2.5 shrink-0 ${
            overallPassResult.passed
              ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
              : overallPassResult.oralSupplementPossible
                ? 'bg-amber-500/10 border-amber-500/40 text-amber-700 dark:text-amber-300'
                : 'bg-rose-500/10 border-rose-500/40 text-rose-700 dark:text-rose-300'
          }`}
        >
          {overallPassResult.passed ? (
            <ShieldCheck className="w-5 h-5 shrink-0" />
          ) : overallPassResult.oralSupplementPossible ? (
            <AlertTriangle className="w-5 h-5 shrink-0" />
          ) : (
            <XCircle className="w-5 h-5 shrink-0" />
          )}
          <div className="text-left">
            <div className="font-mono text-sm font-bold tabular-nums">
              {overallPassResult.weightedPoints} {language === 'de' ? 'Pkt.' : 'pts'} ·{' '}
              {language === 'de' ? 'Note' : 'Grade'} {overallPassResult.grade.grade.toFixed(1)}
            </div>
            <div className="text-[11px] font-medium">
              {overallPassResult.passed
                ? labels.passed
                : overallPassResult.oralSupplementPossible
                  ? language === 'de'
                    ? 'Mündl. Ergänzung möglich'
                    : 'Oral Supplement Possible'
                  : labels.failed}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
        {SECTION_META.map((sec) => {
          const val = calcScores[sec.id];
          const savedScore = savedSectionScores[sec.id];
          const secGrade = gradeIhkPoints(val);
          const isDanger = val < 30 || (sec.isSperrfach && val < 50);
          const isWarn = !isDanger && val < 50;

          return (
            <div
              key={sec.id}
              className={`surface-inset rounded-2xl p-3.5 space-y-2.5 border ${
                isDanger
                  ? 'border-rose-500/40'
                  : isWarn
                    ? 'border-amber-500/35'
                    : 'border-slate-200/80 dark:border-white/[0.06]'
              }`}
            >
              <div className="flex items-center justify-between gap-1 text-[11px] font-mono">
                <span className="text-slate-500 dark:text-slate-400">{sec.weightLabel}</span>
                {savedScore !== undefined && (
                  <span
                    className="text-emerald-600 dark:text-emerald-400 tabular-nums"
                    title={language === 'de' ? 'Gespeichertes Ergebnis' : 'Saved score'}
                  >
                    ★ {savedScore}
                  </span>
                )}
              </div>
              <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 leading-snug min-h-[2rem]">
                {language === 'de' ? sec.labelDe : sec.labelEn}
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={val}
                aria-label={language === 'de' ? sec.labelDe : sec.labelEn}
                onChange={(e) => onChangeScore(sec.id, Number(e.target.value))}
                className="w-full accent-[var(--accent-primary)] cursor-pointer"
              />
              <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                <span
                  className={
                    isDanger
                      ? 'text-rose-600 dark:text-rose-400 font-bold'
                      : isWarn
                        ? 'text-amber-600 dark:text-amber-400 font-bold'
                        : 'text-slate-900 dark:text-slate-100 font-bold'
                  }
                >
                  {val} {language === 'de' ? 'Pkt.' : 'pts'}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {language === 'de' ? 'Note' : 'Grade'} {secGrade.grade.toFixed(1)}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="space-y-1.5 pt-1">
        {overallPassResult.reasons.map((reason, idx) => (
          <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            {overallPassResult.passed ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            )}
            <span>{localize(reason)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
