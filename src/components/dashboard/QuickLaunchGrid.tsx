import {
  Binary,
  ClipboardCheck,
  HardDrive,
  Layers,
  Network,
  Terminal,
} from 'lucide-react';
import type { AppView } from '../../types/core';

interface QuickLaunchGridProps {
  language: 'de' | 'en';
  incidentCount: number;
  labels: {
    title: string;
    allModesLink: string;
    paceRelaxed: string;
    paceTimed: string;
    taskTheoryShort: string;
    taskCalcShort: string;
    modeIncidentTerminal: string;
    modeOsiPort: string;
    modeExamSimulator: string;
    modeSubnetBlitz: string;
    modeRaidArchitect: string;
    modeBinaryHex: string;
  };
  onLaunchGame: (view: AppView) => void;
  onOpenHub: () => void;
}

export function QuickLaunchGrid({
  language,
  incidentCount,
  labels,
  onLaunchGame,
  onOpenHub,
}: QuickLaunchGridProps) {
  const quickModes = [
    {
      view: 'game-incident-terminal' as const,
      title: labels.modeIncidentTerminal,
      tag: `${incidentCount} Praxis-Tickets`,
      pace: labels.paceRelaxed,
      kindLabel: labels.taskTheoryShort,
      isCalc: false,
      relaxed: true,
      icon: Terminal,
    },
    {
      view: 'game-osi-port' as const,
      title: labels.modeOsiPort,
      tag: 'M1 · L1–L7 Ports',
      pace: labels.paceRelaxed,
      kindLabel: labels.taskTheoryShort,
      isCalc: false,
      relaxed: true,
      icon: Layers,
    },
    {
      view: 'game-exam-simulator' as const,
      title: labels.modeExamSimulator,
      tag: 'AP1 · AP2 · WiSo',
      pace: labels.paceTimed,
      kindLabel: labels.taskTheoryShort,
      isCalc: false,
      relaxed: false,
      icon: ClipboardCheck,
    },
    {
      view: 'game-subnet-blitz' as const,
      title: labels.modeSubnetBlitz,
      tag: 'M1 · IPv4 / CIDR',
      pace: labels.paceRelaxed,
      kindLabel: labels.taskCalcShort,
      isCalc: true,
      relaxed: true,
      icon: Network,
    },
    {
      view: 'game-raid-architect' as const,
      title: labels.modeRaidArchitect,
      tag: 'RAID · Backup · USV',
      pace: labels.paceRelaxed,
      kindLabel: labels.taskCalcShort,
      isCalc: true,
      relaxed: true,
      icon: HardDrive,
    },
    {
      view: 'game-binary-hex' as const,
      title: labels.modeBinaryHex,
      tag: '4- & 8-Bit · Bin · Dez · Hex',
      pace: labels.paceRelaxed,
      kindLabel: labels.taskCalcShort,
      isCalc: true,
      relaxed: true,
      icon: Binary,
    },
  ];

  return (
    <section className="surface-card rounded-3xl p-6 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
            {labels.title}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {language === 'de'
              ? 'Direktstart in die 6 wichtigsten FISI-Übungen'
              : 'Direct launch into the 6 core FISI exercises'}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenHub}
          className="text-xs font-bold hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          style={{ color: 'var(--accent-primary)' }}
        >
          {labels.allModesLink}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {quickModes.map((mode) => {
          const Icon = mode.icon;
          return (
            <button
              key={mode.view}
              type="button"
              onClick={() => onLaunchGame(mode.view)}
              className="group p-4 rounded-2xl surface-inset hover:border-[color:var(--accent-border)] hover:-translate-y-0.5 text-left transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span
                  className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: mode.isCalc
                      ? 'rgba(217, 119, 6, 0.12)'
                      : 'var(--accent-soft)',
                  }}
                >
                  <Icon
                    className="w-[17px] h-[17px] transition-colors"
                    style={{ color: mode.isCalc ? '#D97706' : 'var(--accent-primary)' }}
                  />
                </span>
                <span
                  className={`text-[11px] font-semibold ${
                    mode.isCalc
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                >
                  {mode.kindLabel}
                </span>
              </div>
              <div className="mt-3 font-display text-[14px] font-bold text-slate-900 dark:text-slate-100 leading-snug">
                {mode.title}
              </div>
              <div className="text-[11.5px] text-slate-500 dark:text-slate-400 mt-1">{mode.tag}</div>
              <div
                className={`text-[11px] font-semibold mt-1.5 ${
                  mode.relaxed
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {mode.pace}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
