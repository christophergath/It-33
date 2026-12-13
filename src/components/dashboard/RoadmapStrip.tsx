import { BookOpenText, Briefcase, Gamepad2 } from 'lucide-react';
import type { AppView } from '../../types/core';

interface RoadmapStripProps {
  language: 'de' | 'en';
  completedLessonsCount: number;
  totalLessons: number;
  totalQuestionsAnswered: number;
  confidentOralCount: number;
  totalOralCards: number;
  lessonsLabel: string;
  gameHubLabel: string;
  projectStudioLabel: string;
  onNavigate: (view: AppView) => void;
}

export function RoadmapStrip({
  language,
  completedLessonsCount,
  totalLessons,
  totalQuestionsAnswered,
  confidentOralCount,
  totalOralCards,
  lessonsLabel,
  gameHubLabel,
  projectStudioLabel,
  onNavigate,
}: RoadmapStripProps) {
  return (
    <section data-testid="fisi-roadmap-strip" className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <button
        type="button"
        data-testid="roadmap-lessons-btn"
        onClick={() => onNavigate('lessons')}
        className="surface-card-interactive rounded-3xl p-5 text-left flex flex-col justify-between gap-3 cursor-pointer"
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-2 text-xs font-bold"
            style={{ color: 'var(--accent-primary)' }}
          >
            <span
              className="w-7 h-7 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'var(--accent-soft)' }}
            >
              <BookOpenText className="w-4 h-4" />
            </span>
            <span>{language === 'de' ? 'Schritt 1 · Verstehen' : 'Step 1 · Understand'}</span>
          </span>
          <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
            {completedLessonsCount}/{totalLessons}
          </span>
        </div>
        <div>
          <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-50">
            {lessonsLabel}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
            {language === 'de'
              ? `${totalLessons} ausführliche Unterrichtsstunden (Einstieg ab 10. Kl. bis AP2, DNS/Mail & Psychologie) inkl. 14 Mitmach-Laboren.`
              : `${totalLessons} full classroom lessons (grade-10 foundations through AP2, DNS/Mail & psychology) with 14 hands-on labs.`}
          </p>
        </div>
      </button>

      <button
        type="button"
        data-testid="roadmap-training-btn"
        onClick={() => onNavigate('game-hub')}
        className="surface-card-interactive rounded-3xl p-5 text-left flex flex-col justify-between gap-3 cursor-pointer"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-400">
            <span className="w-7 h-7 rounded-xl bg-amber-100 dark:bg-amber-500/15 flex items-center justify-center shrink-0">
              <Gamepad2 className="w-4 h-4" />
            </span>
            <span>{language === 'de' ? 'Schritt 2 · Üben' : 'Step 2 · Practice'}</span>
          </span>
          <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
            {totalQuestionsAnswered} {language === 'de' ? 'gelöst' : 'solved'}
          </span>
        </div>
        <div>
          <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-50">
            {gameHubLabel}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
            {language === 'de'
              ? 'Rapid Quiz, Flashcard Forge, Incident Terminal, Subnetting, RAID & IHK-Prüfungssimulator.'
              : 'Rapid Quiz, Flashcard Forge, Incident Terminal, Subnetting, RAID & IHK Exam Simulator.'}
          </p>
        </div>
      </button>

      <button
        type="button"
        data-testid="roadmap-project-btn"
        onClick={() => onNavigate('project-studio')}
        className="surface-card-interactive rounded-3xl p-5 text-left flex flex-col justify-between gap-3 cursor-pointer"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <span className="w-7 h-7 rounded-xl bg-emerald-100 dark:bg-emerald-500/15 flex items-center justify-center shrink-0">
              <Briefcase className="w-4 h-4" />
            </span>
            <span>{language === 'de' ? 'Schritt 3 · 50 % Note' : 'Step 3 · 50% Grade'}</span>
          </span>
          <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
            {confidentOralCount}/{totalOralCards}
          </span>
        </div>
        <div>
          <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-50">
            {projectStudioLabel}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
            {language === 'de'
              ? '40h-Projektantrag-Prüfer + 15-Min-Fachgespräch-Trainer für das wichtigste Sperrfach.'
              : '40h FISI proposal validator + 15-min oral defense trainer for the 50% capstone.'}
          </p>
        </div>
      </button>
    </section>
  );
}
