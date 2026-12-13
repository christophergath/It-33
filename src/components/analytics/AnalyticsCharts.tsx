import { useState } from 'react';
import type { ExamAttemptRecord, Language } from '../../types/core';
import type { DailySeriesPoint, IhkForecastSummary, MemoryHealthSummary } from '../../engine/analyticsEngine';
import { getExamSectionLabel } from '../../engine/analyticsEngine';

interface IhkGradeGaugeProps {
  forecast: IhkForecastSummary;
  language: Language;
}

export function IhkGradeGauge({ forecast, language }: IhkGradeGaugeProps) {
  const radius = 66;
  const cx = 90;
  const cy = 84;
  const circumference = Math.PI * radius;
  const pct = Math.max(0, Math.min(100, forecast.weightedPoints));
  const dashOffset = circumference * (1 - pct / 100);

  const strokeColor =
    forecast.weightedPoints >= 81
      ? '#10B981'
      : forecast.weightedPoints >= 50
        ? 'var(--accent-primary)'
        : '#F59E0B';

  const gradeText =
    language === 'de'
      ? forecast.grade.toFixed(1).replace('.', ',')
      : forecast.grade.toFixed(1);

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 180 104"
        className="w-44 h-[104px] overflow-visible"
        role="img"
        aria-label={`IHK ${forecast.weightedPoints}/100`}
      >
        {/* Background semi-circle */}
        <path
          d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
          className="text-slate-200/90 dark:text-white/[0.08]"
        />
        {/* Active progress arc */}
        <path
          d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
          fill="none"
          stroke={strokeColor}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{ transition: 'stroke-dashoffset 500ms cubic-bezier(0.16, 1, 0.3, 1)' }}
        />
        {/* 50-point pass threshold tick at top center */}
        <line
          x1={cx}
          y1={cy - radius - 9}
          x2={cx}
          y2={cy - radius + 9}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-slate-400 dark:text-slate-500"
        />
        <text
          x={cx}
          y={cy - 22}
          textAnchor="middle"
          className="fill-slate-900 dark:fill-slate-50 font-display font-extrabold"
          style={{ fontSize: '26px' }}
        >
          {forecast.weightedPoints}
        </text>
        <text
          x={cx}
          y={cy - 4}
          textAnchor="middle"
          className="fill-slate-500 dark:fill-slate-400 font-mono"
          style={{ fontSize: '10.5px' }}
        >
          / 100 {language === 'de' ? 'Pkt.' : 'pts'}
        </text>
        <text
          x={cx - radius}
          y={cy + 16}
          textAnchor="middle"
          className="fill-slate-400 dark:fill-slate-500 font-mono"
          style={{ fontSize: '9px' }}
        >
          0
        </text>
        <text
          x={cx}
          y={cy - radius - 13}
          textAnchor="middle"
          className="fill-slate-400 dark:fill-slate-500 font-mono"
          style={{ fontSize: '9px' }}
        >
          50
        </text>
        <text
          x={cx + radius}
          y={cy + 16}
          textAnchor="middle"
          className="fill-slate-400 dark:fill-slate-500 font-mono"
          style={{ fontSize: '9px' }}
        >
          100
        </text>
      </svg>

      <div className="text-center mt-1">
        <div className="text-sm font-display font-extrabold text-slate-900 dark:text-slate-50">
          {language === 'de' ? `Note ${gradeText}` : `Grade ${gradeText}`} ·{' '}
          <span style={{ color: strokeColor }}>
            {language === 'de' ? forecast.gradeLabel.de : forecast.gradeLabel.en}
          </span>
        </div>
        <div className="text-[11.5px] text-slate-500 dark:text-slate-400 mt-0.5">
          {forecast.passed
            ? language === 'de'
              ? 'Aktuell auf Bestehenskurs'
              : 'Currently on track to pass'
            : language === 'de'
              ? `Noch +${forecast.pointsToPass} Pkt. bis zur Bestehensgrenze`
              : `+${forecast.pointsToPass} pts needed to reach pass threshold`}
        </div>
      </div>
    </div>
  );
}

interface ExamTrendChartProps {
  history: ExamAttemptRecord[];
  language: Language;
}

export function ExamTrendChart({ history, language }: ExamTrendChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const recent = history.slice(-12);

  if (recent.length === 0) {
    return null;
  }

  const width = 460;
  const height = 156;
  const padX = 28;
  const padTop = 16;
  const padBottom = 26;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;

  const points = recent.map((item, idx) => {
    const x =
      recent.length === 1 ? padX + plotW / 2 : padX + (idx / (recent.length - 1)) * plotW;
    const y = padTop + plotH - (Math.max(0, Math.min(100, item.scorePct)) / 100) * plotH;
    return { x, y, item };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath =
    points.length > 1
      ? `${linePath} L ${points[points.length - 1].x} ${padTop + plotH} L ${points[0].x} ${padTop + plotH} Z`
      : '';

  const passY = padTop + plotH * 0.5;
  const activePoint = hoveredIdx !== null ? points[hoveredIdx] : points[points.length - 1];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-slate-600 dark:text-slate-400">
          {activePoint ? (
            <>
              <strong className="text-slate-900 dark:text-slate-100">
                {language === 'de'
                  ? getExamSectionLabel(activePoint.item.sectionId).de
                  : getExamSectionLabel(activePoint.item.sectionId).en}
              </strong>
              {' · '}
              <span className="font-mono tabular-nums">{activePoint.item.date}</span>
              {' · '}
              <span className="font-mono font-bold tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                {activePoint.item.scorePct} {language === 'de' ? 'Pkt.' : 'pts'}
              </span>
              {' · '}
              <span>
                {language === 'de'
                  ? `Note ${activePoint.item.grade.toFixed(1).replace('.', ',')}`
                  : `Grade ${activePoint.item.grade.toFixed(1)}`}
              </span>
            </>
          ) : null}
        </span>
        <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
          {language === 'de' ? 'Linie: 50 Pkt. Bestehensgrenze' : 'Line: 50 pts pass mark'}
        </span>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-40 overflow-visible">
        <defs>
          <linearGradient id="exam-area-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.24" />
            <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Horizontal grid lines */}
        {[100, 50, 0].map((val) => {
          const y = padTop + plotH - (val / 100) * plotH;
          return (
            <g key={val}>
              <line
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke="currentColor"
                strokeDasharray={val === 50 ? '4 4' : undefined}
                strokeWidth={val === 50 ? '1.3' : '1'}
                className={
                  val === 50
                    ? 'text-amber-500/70 dark:text-amber-400/60'
                    : 'text-slate-200 dark:text-white/[0.06]'
                }
              />
              <text
                x={padX - 6}
                y={y + 3}
                textAnchor="end"
                className="fill-slate-400 dark:fill-slate-500 font-mono"
                style={{ fontSize: '9px' }}
              >
                {val}
              </text>
            </g>
          );
        })}

        {/* Pass reference subtle label */}
        <line
          x1={padX}
          y1={passY}
          x2={width - padX}
          y2={passY}
          stroke="transparent"
        />

        {areaPath && <path d={areaPath} fill="url(#exam-area-grad)" />}
        {points.length > 1 && (
          <path
            d={linePath}
            fill="none"
            stroke="var(--accent-primary)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {points.map((p, idx) => {
          const isActive =
            hoveredIdx !== null ? hoveredIdx === idx : idx === points.length - 1;
          return (
            <g
              key={p.item.id}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <circle cx={p.x} cy={p.y} r="12" fill="transparent" />
              <circle
                cx={p.x}
                cy={p.y}
                r={isActive ? 5.5 : 4}
                fill={p.item.passed ? '#10B981' : '#F59E0B'}
                stroke="var(--bg-surface-top)"
                strokeWidth="2"
              />
              <text
                x={p.x}
                y={height - 6}
                textAnchor="middle"
                className="fill-slate-400 dark:fill-slate-500 font-mono"
                style={{ fontSize: '9px' }}
              >
                {p.item.date.slice(5)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

interface DailyActivityBarChartProps {
  series: DailySeriesPoint[];
  metric: 'minutes' | 'activity';
  language: Language;
}

export function DailyActivityBarChart({ series, metric, language }: DailyActivityBarChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const values = series.map((d) => (metric === 'minutes' ? d.studyMinutes : d.activityCount));
  const maxVal = Math.max(1, ...values);
  const active = hoveredIdx !== null ? series[hoveredIdx] : null;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs min-h-4">
        {active ? (
          <span className="text-slate-700 dark:text-slate-300 font-mono tabular-nums">
            <strong className="text-slate-900 dark:text-slate-50">{active.date}</strong> ·{' '}
            {active.studyMinutes} {language === 'de' ? 'Min.' : 'min'} · {active.activityCount}{' '}
            {language === 'de' ? 'Aktionen' : 'actions'}
            {active.xpEarned > 0 ? ` · +${active.xpEarned} XP` : ''}
          </span>
        ) : (
          <span className="text-slate-500 dark:text-slate-400">
            {language === 'de'
              ? 'Fahre über einen Balken für Tagesdetails'
              : 'Hover a bar for daily details'}
          </span>
        )}
      </div>

      <div className="h-32 flex items-end gap-1.5 sm:gap-2 pt-2">
        {series.map((day, idx) => {
          const val = metric === 'minutes' ? day.studyMinutes : day.activityCount;
          const heightPct = val > 0 ? Math.max(10, Math.round((val / maxVal) * 100)) : 4;
          const isHovered = hoveredIdx === idx;
          return (
            <div
              key={day.date}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="flex-1 h-full flex flex-col justify-end items-center gap-1.5 min-w-0"
            >
              <div className="w-full flex-1 flex items-end">
                <div
                  className="w-full rounded-t-lg transition-all duration-200"
                  style={{
                    height: `${heightPct}%`,
                    backgroundColor:
                      val > 0 ? 'var(--accent-primary)' : 'rgba(148, 163, 184, 0.2)',
                    opacity: val > 0 ? (isHovered ? 1 : 0.78) : 0.55,
                  }}
                />
              </div>
              <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 tabular-nums truncate max-w-full">
                {series.length <= 14 || idx % 3 === 0 || idx === series.length - 1
                  ? day.label
                  : ''}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface MemoryMaturityBarProps {
  memory: MemoryHealthSummary;
  language: Language;
}

export function MemoryMaturityBar({ memory, language }: MemoryMaturityBarProps) {
  const total = Math.max(1, memory.totalCards);
  const segments = [
    {
      key: 'mastered',
      count: memory.masteredCount,
      pct: (memory.masteredCount / total) * 100,
      color: '#10B981',
      label: language === 'de' ? 'Langzeit-Sicher (14+ Tage)' : 'Long-Term Mastered (14d+)',
    },
    {
      key: 'consolidating',
      count: memory.consolidatingCount,
      pct: (memory.consolidatingCount / total) * 100,
      color: 'var(--accent-primary)',
      label: language === 'de' ? 'Gefestigt (3–13 Tage)' : 'Consolidating (3–13d)',
    },
    {
      key: 'learning',
      count: memory.learningCount,
      pct: (memory.learningCount / total) * 100,
      color: '#F59E0B',
      label: language === 'de' ? 'Im Aufbau (1–2 Tage)' : 'Learning (1–2d)',
    },
    {
      key: 'new',
      count: memory.newCount,
      pct: (memory.newCount / total) * 100,
      color: 'rgba(148, 163, 184, 0.35)',
      label: language === 'de' ? 'Noch neu' : 'Unseen / New',
    },
  ];

  return (
    <div className="space-y-3.5">
      <div className="h-3.5 w-full rounded-full bg-slate-200/80 dark:bg-white/[0.07] overflow-hidden flex">
        {segments.map((seg) =>
          seg.count > 0 ? (
            <div
              key={seg.key}
              title={`${seg.label}: ${seg.count}`}
              style={{ width: `${Math.max(2, seg.pct)}%`, backgroundColor: seg.color }}
              className="h-full transition-[width] duration-400"
            />
          ) : null
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        {segments.map((seg) => (
          <div key={seg.key} className="space-y-0.5">
            <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
              <span
                className="w-2.5 h-2.5 rounded-sm shrink-0"
                style={{ backgroundColor: seg.color }}
                aria-hidden="true"
              />
              <span className="truncate">{seg.label}</span>
            </div>
            <div className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100 tabular-nums pl-4">
              {seg.count}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface ThemedActivityHeatmapProps {
  days: Array<{ date: string; count: number; studyMinutes: number; xpEarned: number }>;
  language: Language;
  lessLabel: string;
  moreLabel: string;
}

export function ThemedActivityHeatmap({
  days,
  language,
  lessLabel,
  moreLabel,
}: ThemedActivityHeatmapProps) {
  const [selected, setSelected] = useState<(typeof days)[number] | null>(null);

  const getTierStyle = (count: number, mins: number): React.CSSProperties => {
    const intensity = count + Math.floor(mins / 3);
    if (intensity === 0) return {};
    if (intensity <= 3) return { backgroundColor: 'color-mix(in srgb, var(--accent-primary) 22%, transparent)', borderColor: 'color-mix(in srgb, var(--accent-primary) 34%, transparent)' };
    if (intensity <= 8) return { backgroundColor: 'color-mix(in srgb, var(--accent-primary) 48%, transparent)', borderColor: 'color-mix(in srgb, var(--accent-primary) 60%, transparent)' };
    if (intensity <= 16) return { backgroundColor: 'color-mix(in srgb, var(--accent-primary) 75%, transparent)', borderColor: 'var(--accent-primary)' };
    return { backgroundColor: 'var(--accent-primary)', borderColor: 'var(--accent-primary)' };
  };

  const isHighContrastTile = (count: number, mins: number) => count + Math.floor(mins / 3) > 8;

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-slate-600 dark:text-slate-400 font-mono tabular-nums min-h-4">
          {selected
            ? `${selected.date} · ${selected.studyMinutes} ${language === 'de' ? 'Min.' : 'min'} · ${selected.count} ${language === 'de' ? 'Aktionen' : 'actions'}${selected.xpEarned > 0 ? ` · +${selected.xpEarned} XP` : ''}`
            : language === 'de'
              ? 'Tag antippen oder überfahren für Details'
              : 'Hover or tap a day for details'}
        </span>

        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
          <span>{lessLabel}</span>
          <span className="w-3.5 h-3.5 rounded surface-inset border border-slate-200 dark:border-white/[0.08]" />
          <span className="w-3.5 h-3.5 rounded border" style={getTierStyle(2, 0)} />
          <span className="w-3.5 h-3.5 rounded border" style={getTierStyle(6, 0)} />
          <span className="w-3.5 h-3.5 rounded border" style={getTierStyle(12, 0)} />
          <span className="w-3.5 h-3.5 rounded border" style={getTierStyle(20, 0)} />
          <span>{moreLabel}</span>
        </div>
      </div>

      <div
        className={`grid gap-2 ${
          days.length <= 7
            ? 'grid-cols-7'
            : days.length <= 30
              ? 'grid-cols-6 sm:grid-cols-10'
              : 'grid-cols-7 sm:grid-cols-[repeat(14,minmax(0,1fr))]'
        }`}
      >
        {days.map((day) => {
          const high = isHighContrastTile(day.count, day.studyMinutes);
          const isSelected = selected?.date === day.date;
          return (
            <button
              key={day.date}
              type="button"
              onMouseEnter={() => setSelected(day)}
              onClick={() => setSelected(day)}
              title={`${day.date}: ${day.studyMinutes}m · ${day.count}`}
              style={getTierStyle(day.count, day.studyMinutes)}
              className={`h-10 rounded-xl border flex flex-col items-center justify-center font-mono text-[11px] tabular-nums transition-transform cursor-pointer ${
                day.count === 0 && day.studyMinutes === 0 ? 'surface-inset' : ''
              } ${isSelected ? 'ring-2 ring-[var(--accent-primary)] scale-[1.03]' : ''}`}
            >
              <span
                className={
                  high
                    ? 'font-bold text-white dark:text-slate-950'
                    : 'font-semibold text-slate-700 dark:text-slate-200'
                }
              >
                {day.date.slice(8)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
