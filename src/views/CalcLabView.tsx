import { useMemo, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Binary,
  BookOpen,
  Calculator,
  HardDrive,
  Network,
  Play,
  Sparkles,
} from 'lucide-react';
import { ALL_QUESTIONS } from '../data/allQuestions';
import { MODULES } from '../data/modules';
import {
  computeAllModuleMastery,
  filterQuestionsByTaskKind,
  filterQuestionsByTrack,
} from '../engine/masteryEngine';
import { useGameStore } from '../store/useGameStore';
import { useTranslation } from '../i18n/useTranslation';
import { PocketCalculator } from '../components/shared/PocketCalculator';
import { MotionGrid, MotionItem, MotionSection } from '../components/shared/MotionPrimitives';
import type { AppView } from '../types/core';
import type { ModuleId as CurriculumModuleId } from '../types/curriculum';

const CALC_MODULE_HINTS: Partial<Record<CurriculumModuleId, { de: string; en: string }>> = {
  M1: {
    de: 'CIDR-Hostzahl, Broadcast-Adresse, Subnetz-Anzahl & VLSM',
    en: 'CIDR host counts, broadcast addresses, subnet counts & VLSM',
  },
  M2: {
    de: 'Übertragungsdauer, Bandbreite (Mbit/s vs. MiB/s), USV-Watt, kWh & PUE',
    en: 'Transfer times, bandwidth (Mbps vs. MiB/s), UPS watts, kWh & PUE',
  },
  M3: {
    de: 'Linux-Oktalrechte (chmod 750 / 644) & Bitmasken-Rechnung',
    en: 'Linux octal permissions (chmod 750 / 644) & bitmask math',
  },
  M5: {
    de: 'RAID 0/1/5/6/10 Nettokapazität, 7-Tage-Backup-Volumen & SLA-Ausfallzeit',
    en: 'RAID 0/1/5/6/10 net capacity, 7-day backup sizing & SLA downtime',
  },
  M7: {
    de: 'Pseudocode-Schleifen & Algorithmus-Durchläufe nachrechnen',
    en: 'Pseudocode loop & algorithm arithmetic tracing',
  },
  M8: {
    de: 'Lineare AfA, Break-even, Nutzwertanalyse, ROI & Skonto',
    en: 'Linear depreciation, break-even, weighted scoring, ROI & discounts',
  },
};

export function CalcLabView() {
  const { state, setActiveView, launchGame } = useGameStore();
  const { t, l, language } = useTranslation();
  const [showCalculator, setShowCalculator] = useState(false);

  const activeTrack = state.settings.studyTrack;

  const trackCalcQuestions = useMemo(
    () => filterQuestionsByTaskKind(filterQuestionsByTrack(ALL_QUESTIONS, activeTrack), 'CALCULATION'),
    [activeTrack]
  );

  const allCalcCount = useMemo(
    () => filterQuestionsByTaskKind(ALL_QUESTIONS, 'CALCULATION').length,
    []
  );

  const metrics = useMemo(
    () => computeAllModuleMastery(state.moduleStats, ALL_QUESTIONS, activeTrack),
    [activeTrack, state.moduleStats]
  );

  const calcModules = useMemo(
    () =>
      MODULES.map((mod) => {
        const stat = metrics.find((m) => m.moduleId === mod.id);
        return { mod, calcCount: stat?.calcCount ?? 0, accuracyPct: stat?.accuracyPct ?? 0 };
      }).filter((item) => item.calcCount > 0),
    [metrics]
  );

  const simulators: Array<{
    id: AppView;
    num: string;
    title: string;
    desc: string;
    meta: string;
    pace: string;
    relaxed: boolean;
    icon: typeof Network;
  }> = [
    {
      id: 'game-subnet-blitz',
      num: '01',
      title: t('modeSubnetBlitz'),
      desc: t('modeSubnetBlitzDesc'),
      meta:
        language === 'de'
          ? 'IPv4 /8–/30 · Netz-ID · Broadcast · Hosts'
          : 'IPv4 /8–/30 · Network ID · Broadcast · Hosts',
      pace: t('paceRelaxed'),
      relaxed: true,
      icon: Network,
    },
    {
      id: 'game-raid-architect',
      num: '02',
      title: t('modeRaidArchitect'),
      desc: t('modeRaidArchitectDesc'),
      meta:
        language === 'de'
          ? 'RAID 0/1/5/6/10 · 7-Tage-Backup · USV & EUR'
          : 'RAID 0/1/5/6/10 · 7-Day Backup · UPS & EUR',
      pace: t('paceRelaxed'),
      relaxed: true,
      icon: HardDrive,
    },
    {
      id: 'game-binary-hex',
      num: '03',
      title: t('modeBinaryHex'),
      desc: t('modeBinaryHexDesc'),
      meta:
        language === 'de'
          ? '4- & 8-Bit Binär · Dezimal · Hex (0x00–0xFF)'
          : '4- & 8-Bit Binary · Decimal · Hex (0x00–0xFF)',
      pace: t('paceRelaxed'),
      relaxed: true,
      icon: Binary,
    },
  ];

  return (
    <div className="space-y-8" data-testid="calc-lab-view">
      {/* Editorial Hero Banner + Collapsible Calculator */}
      <MotionSection className="surface-card rounded-2xl p-6 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-amber-600 dark:text-amber-400">
              <Calculator className="w-4 h-4 shrink-0" />
              <span>
                {language === 'de' ? 'RECHEN-LABOR · GETRENNT VON THEORIE' : 'MATH LAB · SEPARATED FROM THEORY'}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-600 dark:text-slate-400 tabular-nums">
                {trackCalcQuestions.length} {t('taskCalc')} ({activeTrack === 'ALL' ? 'AP1 & AP2' : `IHK ${activeTrack}`})
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 leading-tight">
              {t('calcLabTitle')}
            </h2>

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{t('calcLabSubtitle')}</p>

            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{t('calcReadyHint')}</p>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() =>
                  launchGame('game-rapid-quiz', {
                    moduleId: 'MIXED',
                    examTrack: activeTrack,
                    taskKind: 'CALCULATION',
                  })
                }
                data-testid="start-all-calc-quiz"
                className="btn-accent px-5 py-2.5 rounded-xl text-xs inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>{t('calcQuizAll')}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => setShowCalculator((v) => !v)}
                data-testid="toggle-calc-btn"
                className="btn-secondary px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <Calculator className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
                <span>{showCalculator ? t('hideCalculator') : t('openCalculator')}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveView('cheat-sheets')}
                className="btn-secondary px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="w-4 h-4 shrink-0 text-slate-600 dark:text-slate-400" />
                <span>{t('navCheatSheets')}</span>
              </button>
            </div>
          </div>

          <AnimatePresence>
            {showCalculator && (
              <div className="shrink-0">
                <PocketCalculator onClose={() => setShowCalculator(false)} />
              </div>
            )}
          </AnimatePresence>
        </div>
      </MotionSection>

      {/* Section 01: Procedural Math Simulators */}
      <section className="space-y-4">
        <div>
          <div className="text-xs font-mono text-amber-600 dark:text-amber-400 mb-1">01 · SIMULATOREN</div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            {t('calcSimulatorsHeading')}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{t('calcSimulatorsSub')}</p>
        </div>

        <MotionGrid className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {simulators.map((sim) => {
            const Icon = sim.icon;
            return (
              <MotionItem key={sim.id}>
                <div className="surface-card-interactive rounded-2xl p-5 h-full flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-slate-500 mb-4">
                      <span>{sim.num} · {t('taskCalcShort')}</span>
                      <Icon className="w-5 h-5" style={{ color: 'var(--accent-primary)' }} />
                    </div>
                    <h4 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">{sim.title}</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">{sim.desc}</p>
                  </div>

                  <div className="space-y-3 pt-3.5 border-t border-slate-200/80 dark:border-white/[0.06]">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-mono text-slate-600 dark:text-slate-400 truncate">{sim.meta}</span>
                      <span
                        className={`font-medium whitespace-nowrap shrink-0 ${
                          sim.relaxed ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
                        }`}
                      >
                        {sim.pace}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => launchGame(sim.id, { examTrack: activeTrack })}
                      className="btn-secondary w-full py-2.5 px-3.5 rounded-xl text-xs font-semibold flex items-center justify-between group cursor-pointer"
                    >
                      <span>{t('launchMode')}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </MotionItem>
            );
          })}
        </MotionGrid>
      </section>

      {/* Section 02: IHK Calculation Quizzes by Module */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-xs font-mono text-amber-600 dark:text-amber-400 mb-1">02 · IHK-RECHENAUFGABEN</div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              {t('calcQuizzesHeading')}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{t('calcQuizzesSub')}</p>
          </div>
          <span className="text-xs font-mono text-slate-500 tabular-nums">
            {trackCalcQuestions.length} / {allCalcCount} {t('taskCalc')}
          </span>
        </div>

        <MotionGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {calcModules.map(({ mod, calcCount, accuracyPct }) => {
            const hint = CALC_MODULE_HINTS[mod.id];
            return (
              <MotionItem key={mod.id}>
                <article className="surface-card-interactive rounded-2xl p-5 h-full flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="font-bold" style={{ color: 'var(--accent-primary)' }}>
                        {mod.code}
                      </span>
                      <span className="text-amber-600 dark:text-amber-400 tabular-nums">
                        {calcCount} {t('taskCalcShort')}
                      </span>
                    </div>
                    <h4 className="font-display text-[15px] font-bold text-slate-900 dark:text-slate-100">
                      {l(mod.name)}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {hint ? l(hint) : l(mod.description)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-200/80 dark:border-white/[0.06]">
                    <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                      {t('accuracy')}: <strong className="text-slate-700 dark:text-slate-300">{accuracyPct}%</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        launchGame('game-rapid-quiz', {
                          moduleId: mod.id,
                          examTrack: activeTrack,
                          taskKind: 'CALCULATION',
                        })
                      }
                      className="btn-accent px-3.5 py-1.5 rounded-lg text-xs inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      <Play className="w-3 h-3" />
                      <span>{t('drillCalc')}</span>
                    </button>
                  </div>
                </article>
              </MotionItem>
            );
          })}
        </MotionGrid>
      </section>
    </div>
  );
}
