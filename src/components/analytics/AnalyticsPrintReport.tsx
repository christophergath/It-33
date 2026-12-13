import type { Language, PersistedState } from '../../types/core';
import { CLASSROOM_LESSONS } from '../../data/classroomLessons';
import { MODULES } from '../../data/modules';
import type {
  IhkForecastSummary,
  MemoryHealthSummary,
  MinigameOverviewItem,
  TimeframeAnalytics,
} from '../../engine/analyticsEngine';
import { formatDurationCompact, getExamSectionLabel } from '../../engine/analyticsEngine';
import type { ModuleMasteryMetrics } from '../../engine/masteryEngine';
import { formatIsoDate } from '../../engine/sm2Engine';

interface AnalyticsPrintReportProps {
  language: Language;
  state: PersistedState;
  forecast: IhkForecastSummary;
  memory: MemoryHealthSummary;
  timeframeStats: TimeframeAnalytics;
  moduleMetrics: ModuleMasteryMetrics[];
  minigames: MinigameOverviewItem[];
}

export function AnalyticsPrintReport({
  language,
  state,
  forecast,
  memory,
  timeframeStats,
  moduleMetrics,
  minigames,
}: AnalyticsPrintReportProps) {
  const completedLessons = Object.values(state.completedLessons).filter((c) => c.completed).length;
  const gradeText =
    language === 'de'
      ? forecast.grade.toFixed(1).replace('.', ',')
      : forecast.grade.toFixed(1);

  return (
    <div className="hidden print:block text-black space-y-5 text-xs">
      {/* Formal Header */}
      <div className="border-b-2 border-slate-400 pb-3 flex items-baseline justify-between gap-4">
        <div>
          <h1 className="text-lg font-bold text-black">
            Lernzentrale IT-33 —{' '}
            {language === 'de' ? 'IHK FISI Lernstandsprotokoll' : 'IHK FISI Study Report'}
          </h1>
          <p className="text-[11px] text-slate-700 mt-1">
            {language === 'de' ? 'Lernende/r' : 'Learner'}:{' '}
            <strong>{state.profile.displayName || 'IT-33 Teilnehmer/in'}</strong> ·{' '}
            {language === 'de' ? 'Datum' : 'Date'}: {formatIsoDate(new Date())} · Level{' '}
            {state.profile.level} ({state.profile.xp.toLocaleString()} XP)
          </p>
        </div>
        <div className="text-right font-mono text-[11px] text-slate-700">
          <div>
            {language === 'de' ? 'IHK-Prognose' : 'IHK Forecast'}:{' '}
            <strong>
              {forecast.weightedPoints} Pkt. ({language === 'de' ? 'Note' : 'Grade'} {gradeText})
            </strong>
          </div>
          <div>
            {language === 'de' ? 'Aktive Lernzeit' : 'Active Study Time'}:{' '}
            {formatDurationCompact(timeframeStats.studySeconds, language)}
          </div>
        </div>
      </div>

      {/* KPI Summary Row */}
      <div className="grid grid-cols-4 gap-3 border border-slate-300 rounded-lg p-3">
        <div>
          <div className="text-[10px] text-slate-600">
            {language === 'de' ? 'IHK-Gesamtprognose' : 'IHK Forecast'}
          </div>
          <div className="font-mono text-base font-bold">
            {forecast.weightedPoints}/100 ({language === 'de' ? `Note ${gradeText}` : `Gr. ${gradeText}`})
          </div>
        </div>
        <div>
          <div className="text-[10px] text-slate-600">
            {language === 'de' ? 'Trefferquote' : 'Accuracy'}
          </div>
          <div className="font-mono text-base font-bold">
            {timeframeStats.accuracyPct}% ({timeframeStats.questionsAnswered})
          </div>
        </div>
        <div>
          <div className="text-[10px] text-slate-600">
            {language === 'de' ? 'Unterricht' : 'Classroom'}
          </div>
          <div className="font-mono text-base font-bold">
            {completedLessons}/{CLASSROOM_LESSONS.length}
          </div>
        </div>
        <div>
          <div className="text-[10px] text-slate-600">
            {language === 'de' ? 'Langzeit-Gedächtnis' : 'Long-Term Memory'}
          </div>
          <div className="font-mono text-base font-bold">
            {memory.retentionScorePct}% · {memory.mistakesResolved}{' '}
            {language === 'de' ? 'gelöst' : 'cleared'}
          </div>
        </div>
      </div>

      {/* IHK 5-Area Breakdown */}
      <div>
        <h2 className="font-bold text-sm mb-2">
          {language === 'de' ? '1. IHK AO 2020 Prüfungsbereiche' : '1. IHK AO 2020 Exam Areas'}
        </h2>
        <table className="w-full border-collapse border border-slate-300 text-[11px]">
          <thead>
            <tr className="bg-slate-100">
              <th className="border border-slate-300 px-2 py-1 text-left">
                {language === 'de' ? 'Bereich' : 'Area'}
              </th>
              <th className="border border-slate-300 px-2 py-1 text-right">
                {language === 'de' ? 'Gewicht' : 'Weight'}
              </th>
              <th className="border border-slate-300 px-2 py-1 text-right">
                {language === 'de' ? 'Punkte' : 'Points'}
              </th>
              <th className="border border-slate-300 px-2 py-1 text-right">
                {language === 'de' ? 'Note' : 'Grade'}
              </th>
              <th className="border border-slate-300 px-2 py-1 text-left">
                {language === 'de' ? 'Quelle' : 'Source'}
              </th>
            </tr>
          </thead>
          <tbody>
            {forecast.areas.map((a) => (
              <tr key={a.sectionId}>
                <td className="border border-slate-300 px-2 py-1">
                  {language === 'de' ? a.label.de : a.label.en}
                </td>
                <td className="border border-slate-300 px-2 py-1 text-right font-mono">
                  {a.weightPct}%
                </td>
                <td className="border border-slate-300 px-2 py-1 text-right font-mono font-bold">
                  {a.points}
                </td>
                <td className="border border-slate-300 px-2 py-1 text-right font-mono">
                  {language === 'de' ? a.grade.toFixed(1).replace('.', ',') : a.grade.toFixed(1)}
                </td>
                <td className="border border-slate-300 px-2 py-1">
                  {a.source === 'exam'
                    ? language === 'de'
                      ? 'Prüfungssimulation'
                      : 'Mock Exam'
                    : language === 'de'
                      ? 'Schätzung'
                      : 'Estimate'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* M1-M8 Module Mastery */}
      <div>
        <h2 className="font-bold text-sm mb-2">
          {language === 'de' ? '2. Modul-Meisterschaft (M1–M8)' : '2. Module Mastery (M1–M8)'}
        </h2>
        <table className="w-full border-collapse border border-slate-300 text-[11px]">
          <thead>
            <tr className="bg-slate-100">
              <th className="border border-slate-300 px-2 py-1 text-left">
                {language === 'de' ? 'Modul' : 'Module'}
              </th>
              <th className="border border-slate-300 px-2 py-1 text-right">
                {language === 'de' ? 'Meisterschaft' : 'Mastery'}
              </th>
              <th className="border border-slate-300 px-2 py-1 text-right">
                {language === 'de' ? 'Trefferquote' : 'Accuracy'}
              </th>
              <th className="border border-slate-300 px-2 py-1 text-right">
                {language === 'de' ? 'Abdeckung' : 'Coverage'}
              </th>
              <th className="border border-slate-300 px-2 py-1 text-right">
                {language === 'de' ? 'Fragen' : 'Questions'}
              </th>
            </tr>
          </thead>
          <tbody>
            {MODULES.map((mod) => {
              const m = moduleMetrics.find((x) => x.moduleId === mod.id)!;
              return (
                <tr key={mod.id}>
                  <td className="border border-slate-300 px-2 py-1">
                    <strong>{mod.code}</strong> {language === 'de' ? mod.name.de : mod.name.en}
                  </td>
                  <td className="border border-slate-300 px-2 py-1 text-right font-mono font-bold">
                    {m.masteryPct}%
                  </td>
                  <td className="border border-slate-300 px-2 py-1 text-right font-mono">
                    {m.accuracyPct}%
                  </td>
                  <td className="border border-slate-300 px-2 py-1 text-right font-mono">
                    {m.coveragePct}%
                  </td>
                  <td className="border border-slate-300 px-2 py-1 text-right font-mono">
                    {m.correct}/{m.answered}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Games & Exam History */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <h2 className="font-bold text-sm mb-2">
            {language === 'de' ? '3. Spiele & Training' : '3. Games & Drills'}
          </h2>
          <table className="w-full border-collapse border border-slate-300 text-[11px]">
            <tbody>
              {minigames.map((g) => (
                <tr key={g.gameId}>
                  <td className="border border-slate-300 px-2 py-1">
                    {language === 'de' ? g.title.de : g.title.en}
                  </td>
                  <td className="border border-slate-300 px-2 py-1 text-right font-mono">
                    {g.sessions}× · {g.accuracyPct !== null ? `${g.accuracyPct}%` : '–'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <h2 className="font-bold text-sm mb-2">
            {language === 'de' ? '4. Letzte Prüfungssimulationen' : '4. Recent Mock Exams'}
          </h2>
          {state.examHistory.length === 0 ? (
            <p className="text-[11px] text-slate-600">
              {language === 'de'
                ? 'Noch keine Prüfungssimulation absolviert.'
                : 'No mock exams completed yet.'}
            </p>
          ) : (
            <table className="w-full border-collapse border border-slate-300 text-[11px]">
              <tbody>
                {[...state.examHistory]
                  .reverse()
                  .slice(0, 6)
                  .map((ex) => (
                    <tr key={ex.id}>
                      <td className="border border-slate-300 px-2 py-1 font-mono">{ex.date}</td>
                      <td className="border border-slate-300 px-2 py-1">
                        {language === 'de'
                          ? getExamSectionLabel(ex.sectionId).de
                          : getExamSectionLabel(ex.sectionId).en}
                      </td>
                      <td className="border border-slate-300 px-2 py-1 text-right font-mono font-bold">
                        {ex.scorePct} Pkt.
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
