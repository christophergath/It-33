import { BookOpenText, ChevronRight, ClipboardCheck, Gamepad2 } from 'lucide-react';
import type { AppView } from '../../types/core';

interface RoadmapStripProps {
  language: 'de' | 'en';
  completedLessonsCount: number;
  totalLessons: number;
  totalQuestionsAnswered: number;
  completedExamsCount: number;
  passedExamsCount: number;
  lessonsLabel: string;
  gameHubLabel: string;
  examSimulatorLabel: string;
  onNavigate: (view: AppView) => void;
}

export function RoadmapStrip({
  language,
  completedLessonsCount,
  totalLessons,
  totalQuestionsAnswered,
  completedExamsCount,
  passedExamsCount,
  lessonsLabel,
  gameHubLabel,
  examSimulatorLabel,
  onNavigate,
}: RoadmapStripProps) {
  const steps = [
    {
      testId: 'roadmap-lessons-btn',
      view: 'lessons' as const,
      step: language === 'de' ? '01 · Verstehen' : '01 · Understand',
      title: lessonsLabel,
      summary:
        language === 'de'
          ? `${totalLessons} Lektionen von Einstieg bis AP2.`
          : `${totalLessons} lessons from basics to AP2.`,
      metric: `${completedLessonsCount}/${totalLessons}`,
      icon: BookOpenText,
      accent: 'var(--accent-primary)',
    },
    {
      testId: 'roadmap-training-btn',
      view: 'game-hub' as const,
      step: language === 'de' ? '02 · Festigen' : '02 · Practice',
      title: gameHubLabel,
      summary:
        language === 'de'
          ? 'Quiz, Blitz-Karten, Subnetting & Rechen-Lab.'
          : 'Quiz, flashcards, subnetting & math lab.',
      metric: `${totalQuestionsAnswered} ${language === 'de' ? 'gelöst' : 'solved'}`,
      icon: Gamepad2,
      accent: '#D97706',
    },
    {
      testId: 'roadmap-exam-btn',
      view: 'game-exam-simulator' as const,
      step: language === 'de' ? '03 · Prüfen' : '03 · Simulate',
      title: examSimulatorLabel,
      summary:
        language === 'de'
          ? 'Echte 100-Punkte-IHK-Simulationen (AO 2020).'
          : 'Full 100-point IHK exam simulations (AO 2020).',
      metric:
        completedExamsCount > 0
          ? `${passedExamsCount}/${completedExamsCount} ${language === 'de' ? 'best.' : 'pass'}`
          : '100 Pkt.',
      icon: ClipboardCheck,
      accent: '#059669',
    },
  ];

  return (
    <section
      data-testid="fisi-roadmap-strip"
      className="surface-card rounded-2xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200/80 dark:divide-white/[0.07] overflow-hidden"
    >
      {steps.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.view}
            type="button"
            data-testid={item.testId}
            onClick={() => onNavigate(item.view)}
            className="group p-5 text-left transition-colors hover:bg-slate-50/80 dark:hover:bg-white/[0.025] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500/60"
          >
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: item.accent }}>
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{item.step}</span>
              </span>
              <span className="font-mono text-[11.5px] text-slate-400 dark:text-slate-500 tabular-nums">
                {item.metric}
              </span>
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <h3 className="font-display text-[15px] font-semibold text-slate-900 dark:text-slate-50 group-hover:text-[color:var(--accent-primary)] transition-colors">
                {item.title}
              </h3>
              <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-slate-600 dark:group-hover:text-slate-300 group-hover:translate-x-0.5 transition-all shrink-0" />
            </div>
            <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
              {item.summary}
            </p>
          </button>
        );
      })}
    </section>
  );
}
