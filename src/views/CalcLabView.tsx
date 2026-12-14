import { useMemo, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Binary,
  BookOpen,
  Calculator,
  ChevronRight,
  HardDrive,
  Network,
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
import {
  StudioList,
  StudioListRow,
  StudioPageHeader,
  StudioSectionHeading,
} from '../components/shared/StudioPrimitives';
import type { AppView } from '../types/core';
import type { ModuleId as CurriculumModuleId } from '../types/curriculum';

const CALC_MODULE_HINTS: Partial<Record<CurriculumModuleId, { de: string; en: string }>> = {
  M1: {
    de: 'CIDR-Hostzahl, Broadcast, Subnetz-Anzahl & VLSM',
    en: 'CIDR host counts, broadcast, subnet counts & VLSM',
  },
  M2: {
    de: 'Übertragungsdauer, Bandbreite, USV-Watt, kWh & PUE',
    en: 'Transfer times, bandwidth, UPS watts, kWh & PUE',
  },
  M3: {
    de: 'Linux-Oktalrechte (chmod 750 / 644) & Bitmasken',
    en: 'Linux octal permissions (chmod 750 / 644) & bitmasks',
  },
  M5: {
    de: 'RAID 0/1/5/6/10 Nettokapazität, Backup & SLA',
    en: 'RAID 0/1/5/6/10 net capacity, backup & SLA',
  },
  M7: {
    de: 'Pseudocode-Schleifen & Algorithmus-Durchläufe',
    en: 'Pseudocode loops & algorithm tracing',
  },
  M8: {
    de: 'AfA, Break-even, Nutzwertanalyse, ROI & Skonto',
    en: 'Depreciation, break-even, weighted scoring, ROI & discounts',
  },
};

export function CalcLabView() {
  const { state, setActiveView, launchGame } = useGameStore();
  const { t, l, language } = useTranslation();
  const [showCalculator, setShowCalculator] = useState(false);

  const activeTrack = state.settings.studyTrack;

  const trackCalcQuestions = useMemo(
    () =>
      filterQuestionsByTaskKind(filterQuestionsByTrack(ALL_QUESTIONS, activeTrack), 'CALCULATION'),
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
    title: string;
    desc: string;
    meta: string;
    icon: typeof Network;
  }> = [
    {
      id: 'game-subnet-blitz',
      title: t('modeSubnetBlitz'),
      desc:
        language === 'de'
          ? 'IPv4-Subnetting (/8–/30) mit 32-Bit Binär-Hilfe.'
          : 'IPv4 subnetting (/8–/30) with 32-bit binary aid.',
      meta: 'CIDR',
      icon: Network,
    },
    {
      id: 'game-raid-architect',
      title: t('modeRaidArchitect'),
      desc:
        language === 'de'
          ? 'RAID-Kapazität, 7-Tage-Backup & USV-Laufzeit.'
          : 'RAID capacity, 7-day backup & UPS runtime.',
      meta: 'RAID',
      icon: HardDrive,
    },
    {
      id: 'game-binary-hex',
      title: t('modeBinaryHex'),
      desc:
        language === 'de'
          ? '4- & 8-Bit Binär, Dezimal und Hex umwandeln.'
          : 'Convert 4- & 8-bit binary, decimal & hex.',
      meta: '0x00–0xFF',
      icon: Binary,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-9 pb-10" data-testid="calc-lab-view">
      <StudioPageHeader
        eyebrow={`${language === 'de' ? 'Rechen-Labor' : 'Math Lab'} · ${trackCalcQuestions.length} ${t('taskCalc')}`}
        title={t('calcLabTitle')}
        subtitle={
          language === 'de'
            ? 'Alle Rechenaufgaben getrennt von Theorie — mit Schritt-für-Schritt-Rechenweg und Taschenrechner.'
            : 'All math problems separated from theory — with step-by-step solutions and a pocket calculator.'
        }
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowCalculator((v) => !v)}
              data-testid="toggle-calc-btn"
              className="btn-secondary px-3.5 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Calculator className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>{showCalculator ? t('hideCalculator') : t('openCalculator')}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveView('cheat-sheets')}
              className="btn-secondary px-3.5 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-slate-500" />
              <span>{t('navCheatSheets')}</span>
            </button>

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
              className="btn-accent px-4 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('calcQuizAll')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        }
      />

      <AnimatePresence>
        {showCalculator && (
          <div className="flex justify-end">
            <PocketCalculator onClose={() => setShowCalculator(false)} />
          </div>
        )}
      </AnimatePresence>

      {/* Section 01: Interaktive Simulatoren (Single-Elevation 3-Column Strip) */}
      <section className="space-y-3">
        <StudioSectionHeading title={t('calcSimulatorsHeading')} meta="3" />

        <div className="surface-card rounded-2xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200/80 dark:divide-white/[0.07] overflow-hidden">
          {simulators.map((sim) => {
            const Icon = sim.icon;
            return (
              <button
                key={sim.id}
                type="button"
                onClick={() => launchGame(sim.id, { examTrack: activeTrack })}
                className="group p-5 text-left hover:bg-[color:var(--bg-row-hover)] transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 dark:text-slate-500">
                  <span>{sim.meta}</span>
                  <Icon className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <h3 className="font-display text-[15px] font-semibold text-slate-900 dark:text-slate-50 group-hover:text-[color:var(--accent-primary)] transition-colors">
                    {sim.title}
                  </h3>
                  <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:translate-x-0.5 transition-transform shrink-0" />
                </div>
                <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                  {sim.desc}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 02: IHK-Rechenaufgaben nach Modul (Studio List) */}
      <section className="space-y-3">
        <StudioSectionHeading
          title={t('calcQuizzesHeading')}
          meta={`${trackCalcQuestions.length}/${allCalcCount}`}
        />

        <StudioList>
          {calcModules.map(({ mod, calcCount, accuracyPct }) => {
            const hint = CALC_MODULE_HINTS[mod.id];
            return (
              <StudioListRow
                key={mod.id}
                onClick={() =>
                  launchGame('game-rapid-quiz', {
                    moduleId: mod.id,
                    examTrack: activeTrack,
                    taskKind: 'CALCULATION',
                  })
                }
                leading={
                  <span
                    className="w-9 h-9 rounded-xl flex items-center justify-center font-mono text-xs font-semibold shrink-0"
                    style={{
                      backgroundColor: 'rgba(217, 119, 6, 0.1)',
                      color: '#D97706',
                    }}
                  >
                    {mod.code}
                  </span>
                }
                title={l(mod.name)}
                subtitle={hint ? l(hint) : l(mod.description)}
                meta={`${calcCount} ${t('taskCalcShort')} · ${accuracyPct}%`}
              />
            );
          })}
        </StudioList>
      </section>
    </div>
  );
}
