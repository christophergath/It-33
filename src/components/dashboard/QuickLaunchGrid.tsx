import {
  Binary,
  ChevronRight,
  ClipboardCheck,
  HardDrive,
  Layers,
  Network,
  Terminal,
} from 'lucide-react';
import type { AppView } from '../../types/core';
import { StudioSectionHeading } from '../shared/StudioPrimitives';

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
  incidentCount,
  labels,
  onLaunchGame,
  onOpenHub,
}: QuickLaunchGridProps) {
  const quickModes = [
    {
      view: 'game-incident-terminal' as const,
      title: labels.modeIncidentTerminal,
      meta: `${incidentCount} Tickets · ${labels.paceRelaxed}`,
      isCalc: false,
      icon: Terminal,
    },
    {
      view: 'game-osi-port' as const,
      title: labels.modeOsiPort,
      meta: `L1–L7 Ports · ${labels.paceRelaxed}`,
      isCalc: false,
      icon: Layers,
    },
    {
      view: 'game-exam-simulator' as const,
      title: labels.modeExamSimulator,
      meta: `AP1 & AP2 · ${labels.paceTimed}`,
      isCalc: false,
      icon: ClipboardCheck,
    },
    {
      view: 'game-subnet-blitz' as const,
      title: labels.modeSubnetBlitz,
      meta: `IPv4 / CIDR · ${labels.taskCalcShort}`,
      isCalc: true,
      icon: Network,
    },
    {
      view: 'game-raid-architect' as const,
      title: labels.modeRaidArchitect,
      meta: `RAID & USV · ${labels.taskCalcShort}`,
      isCalc: true,
      icon: HardDrive,
    },
    {
      view: 'game-binary-hex' as const,
      title: labels.modeBinaryHex,
      meta: `Bin · Dez · Hex`,
      isCalc: true,
      icon: Binary,
    },
  ];

  return (
    <section className="space-y-3">
      <StudioSectionHeading
        title={labels.title}
        action={
          <button
            type="button"
            onClick={onOpenHub}
            className="text-xs font-semibold hover:underline whitespace-nowrap cursor-pointer"
            style={{ color: 'var(--accent-primary)' }}
          >
            {labels.allModesLink}
          </button>
        }
      />

      <div className="studio-list grid grid-cols-1 sm:grid-cols-2">
        {quickModes.map((mode, idx) => {
          const Icon = mode.icon;
          const isRightCol = idx % 2 === 1;
          const isLastRow = idx >= quickModes.length - 2;
          return (
            <button
              key={mode.view}
              type="button"
              onClick={() => onLaunchGame(mode.view)}
              className={`group flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 text-left transition-colors hover:bg-[color:var(--bg-row-hover)] cursor-pointer border-b border-slate-200/75 dark:border-white/[0.06] ${
                isRightCol ? 'sm:border-l' : ''
              } ${isLastRow ? 'sm:border-b-0' : ''} last:border-b-0`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: mode.isCalc
                      ? 'rgba(217, 119, 6, 0.1)'
                      : 'var(--accent-soft)',
                  }}
                >
                  <Icon
                    className="w-4 h-4"
                    style={{ color: mode.isCalc ? '#D97706' : 'var(--accent-primary)' }}
                  />
                </span>
                <div className="min-w-0">
                  <div className="text-[14px] font-semibold text-slate-900 dark:text-slate-50 group-hover:text-[color:var(--accent-primary)] transition-colors truncate">
                    {mode.title}
                  </div>
                  <div className="text-[12px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {mode.meta}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-slate-600 dark:group-hover:text-slate-300 group-hover:translate-x-0.5 transition-all shrink-0" />
            </button>
          );
        })}
      </div>
    </section>
  );
}
