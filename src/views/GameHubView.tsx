import {
  ArrowRight,
  Binary,
  BookMarked,
  BookOpen,
  Calculator,
  ClipboardCheck,
  Flame,
  HardDrive,
  Layers,
  Network,
  Terminal,
  Zap,
} from 'lucide-react';
import type { AppView, TaskKindFilter } from '../types/core';
import { ALL_QUESTIONS, CORE_FLASHCARDS } from '../data/allQuestions';
import { CLI_INCIDENTS } from '../data/cliIncidents';
import { filterQuestionsByTaskKind } from '../engine/masteryEngine';
import { useGameStore } from '../store/useGameStore';
import { useTranslation } from '../i18n/useTranslation';
import { MotionGrid, MotionItem } from '../components/shared/MotionPrimitives';

interface ModeCard {
  key: string;
  id: AppView;
  num: string;
  title: string;
  desc: string;
  meta: string;
  pace: string;
  relaxed: boolean;
  taskKind?: TaskKindFilter;
  moduleId?: 'MIXED';
  icon: typeof Zap;
}

export function GameHubView() {
  const { state, setActiveView, launchGame } = useGameStore();
  const { t, language } = useTranslation();

  const activeTrack = state.settings.studyTrack;
  const theoryCount = filterQuestionsByTaskKind(ALL_QUESTIONS, 'THEORY').length;
  const calcCount = filterQuestionsByTaskKind(ALL_QUESTIONS, 'CALCULATION').length;

  const theoryModes: ModeCard[] = [
    {
      key: 'rapid-theory',
      id: 'game-rapid-quiz',
      num: '01',
      title: `${t('modeRapidQuiz')} (${t('taskTheoryShort')})`,
      desc:
        language === 'de'
          ? 'Konzepte, Protokolle, IT-Sicherheit & WiSo ohne Rechenaufgaben — entspannt oder mit 15s Timer'
          : 'Concepts, protocols, security & business theory without math — relaxed or 15s hardcore',
      meta: `${theoryCount} ${t('taskTheoryShort')} · AP1 / AP2`,
      pace: t('paceOptionalTimer'),
      relaxed: true,
      taskKind: 'THEORY',
      icon: Zap,
    },
    {
      key: 'flashcards',
      id: 'game-flashcard-forge',
      num: '02',
      title: t('modeFlashcardForge'),
      desc: t('modeFlashcardForgeDesc'),
      meta: `${CORE_FLASHCARDS.length} ${language === 'de' ? 'Blitz-Karten · 6 Decks' : 'Blitz Cards · 6 Decks'}`,
      pace: t('paceRelaxed'),
      relaxed: true,
      icon: BookMarked,
    },
    {
      key: 'incident',
      id: 'game-incident-terminal',
      num: '03',
      title: t('modeIncidentTerminal'),
      desc: t('modeIncidentTerminalDesc'),
      meta: `${CLI_INCIDENTS.length} ${language === 'de' ? 'Linux & Netz-Tickets' : 'Linux & Net Tickets'}`,
      pace: t('paceRelaxed'),
      relaxed: true,
      icon: Terminal,
    },
    {
      key: 'osi',
      id: 'game-osi-port',
      num: '04',
      title: t('modeOsiPort'),
      desc: t('modeOsiPortDesc'),
      meta: 'M1 · 22 Protocols · L1–L7 Matrix',
      pace: t('paceRelaxed'),
      relaxed: true,
      icon: Layers,
    },
    {
      key: 'exam',
      id: 'game-exam-simulator',
      num: '05',
      title: t('modeExamSimulator'),
      desc: t('modeExamSimulatorDesc'),
      meta: 'AP1 (30Q) · AP2 Sys (40Q) · WiSo (20Q)',
      pace: t('paceTimed'),
      relaxed: false,
      icon: ClipboardCheck,
    },
    {
      key: 'weekly-boss',
      id: 'game-weekly-boss',
      num: '06',
      title: language === 'de' ? 'Wochen-Boss: P1-Störung' : 'Weekly Boss: P1 Outage',
      desc:
        language === 'de'
          ? '15-Minuten 3-Stufen-Einsatz: Log-Triage → 2× CLI-Hotfix → AP2 Post-Mortem mit Bonus-XP'
          : '15-minute 3-stage challenge: Log Triage → 2× CLI Hotfix → AP2 Post-Mortem with bonus XP',
      meta: language === 'de' ? '3 Stufen · 15 Min · Wöchentlich' : '3 Stages · 15 Min · Weekly',
      pace: t('paceTimed'),
      relaxed: false,
      icon: Flame,
    },
  ];

  const calcModes: ModeCard[] = [
    {
      key: 'calc-quiz',
      id: 'game-rapid-quiz',
      num: '01',
      title: t('modeCalcQuiz'),
      desc: t('modeCalcQuizDesc'),
      meta: `${calcCount} ${t('taskCalc')} · ${t('openCalculator')}`,
      pace: t('paceRelaxed'),
      relaxed: true,
      moduleId: 'MIXED',
      taskKind: 'CALCULATION',
      icon: Calculator,
    },
    {
      key: 'subnet',
      id: 'game-subnet-blitz',
      num: '02',
      title: t('modeSubnetBlitz'),
      desc: t('modeSubnetBlitzDesc'),
      meta: 'M1 · IPv4 /8–/30 · 32-Bit Binary',
      pace: t('paceRelaxed'),
      relaxed: true,
      icon: Network,
    },
    {
      key: 'raid',
      id: 'game-raid-architect',
      num: '03',
      title: t('modeRaidArchitect'),
      desc: t('modeRaidArchitectDesc'),
      meta: 'M2/M5 · RAID 0/1/5/6/10 · Backup · USV',
      pace: t('paceRelaxed'),
      relaxed: true,
      icon: HardDrive,
    },
    {
      key: 'binary',
      id: 'game-binary-hex',
      num: '04',
      title: t('modeBinaryHex'),
      desc: t('modeBinaryHexDesc'),
      meta: '4- & 8-Bit · Bin · Dez · 0x00–0xFF',
      pace: t('paceRelaxed'),
      relaxed: true,
      icon: Binary,
    },
  ];

  const renderCard = (mode: ModeCard, isCalc: boolean) => {
    const Icon = mode.icon;
    return (
      <MotionItem key={mode.key}>
        <div className="surface-card-interactive rounded-3xl p-5 h-full flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold mb-4">
              <span
                className={
                  isCalc
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-emerald-600 dark:text-emerald-400'
                }
              >
                {mode.num} · {isCalc ? t('taskCalcShort') : t('taskTheoryShort')}
              </span>
              <Icon
                className="w-[18px] h-[18px]"
                style={{ color: isCalc ? '#D97706' : 'var(--accent-primary)' }}
              />
            </div>
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              {mode.title}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
              {mode.desc}
            </p>
          </div>

          <div className="space-y-3 pt-3.5 border-t border-slate-200/80 dark:border-white/[0.06]">
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="font-medium text-slate-500 dark:text-slate-400 truncate">{mode.meta}</span>
              <span
                className={`font-semibold whitespace-nowrap shrink-0 ${
                  mode.relaxed
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {mode.pace}
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                launchGame(mode.id, {
                  examTrack: activeTrack,
                  taskKind: mode.taskKind,
                  moduleId: mode.moduleId,
                })
              }
              className="btn-secondary w-full py-2.5 px-3.5 rounded-xl text-xs font-semibold flex items-center justify-between group cursor-pointer"
            >
              <span>{t('launchMode')}</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </MotionItem>
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50">
            {t('gameHubTitle')}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{t('gameHubSubtitle')}</p>
        </div>
        {activeTrack !== 'ALL' && (
          <span
            className={`text-xs font-semibold ${
              activeTrack === 'AP1'
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-sky-600 dark:text-cyan-400'
            }`}
          >
            {language === 'de' ? 'Aktiver Fokus:' : 'Active Focus:'} IHK {activeTrack}
          </span>
        )}
      </div>

      {/* Section 01: Normale Aufgaben & Verständnis */}
      <section className="space-y-4">
        <div className="flex items-start gap-3">
          <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-slate-100">
              {t('hubSectionTheoryTitle')}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              {t('hubSectionTheorySub')}
            </p>
          </div>
        </div>

        <MotionGrid className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {theoryModes.map((mode) => renderCard(mode, false))}
        </MotionGrid>
      </section>

      {/* Section 02: Rechen-Aufgaben & Simulatoren */}
      <section className="space-y-4 pt-4 border-t border-slate-200/80 dark:border-white/[0.06]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-start gap-3">
            <Calculator className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-slate-100">
                {t('hubSectionCalcTitle')}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                {t('hubSectionCalcSub')}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActiveView('calc-lab')}
            className="btn-secondary px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Calculator className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>{t('navCalcLab')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <MotionGrid className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {calcModes.map((mode) => renderCard(mode, true))}
        </MotionGrid>
      </section>
    </div>
  );
}
