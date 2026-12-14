import { useState } from 'react';
import {
  Binary,
  BookMarked,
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
import {
  StudioList,
  StudioListRow,
  StudioPageHeader,
  StudioSegmentedTabs,
} from '../components/shared/StudioPrimitives';

type HubFilter = 'all' | 'theory' | 'calc' | 'exam';

interface ModeRow {
  key: string;
  id: AppView;
  category: Exclude<HubFilter, 'all'>;
  title: string;
  desc: string;
  meta: string;
  isCalc: boolean;
  taskKind?: TaskKindFilter;
  moduleId?: 'MIXED';
  icon: typeof Zap;
}

export function GameHubView() {
  const { state, setActiveView, launchGame } = useGameStore();
  const { t, language } = useTranslation();
  const [filter, setFilter] = useState<HubFilter>('all');

  const activeTrack = state.settings.studyTrack;
  const theoryCount = filterQuestionsByTaskKind(ALL_QUESTIONS, 'THEORY').length;
  const calcCount = filterQuestionsByTaskKind(ALL_QUESTIONS, 'CALCULATION').length;

  const modes: ModeRow[] = [
    {
      key: 'rapid-theory',
      id: 'game-rapid-quiz',
      category: 'theory',
      title: `${t('modeRapidQuiz')} (${t('taskTheoryShort')})`,
      desc:
        language === 'de'
          ? 'Konzepte, Protokolle, Security & WiSo ohne Rechnen.'
          : 'Concepts, protocols, security & WiSo without math.',
      meta: `${theoryCount} ${t('taskTheoryShort')} · ${t('paceOptionalTimer')}`,
      isCalc: false,
      taskKind: 'THEORY',
      icon: Zap,
    },
    {
      key: 'flashcards',
      id: 'game-flashcard-forge',
      category: 'theory',
      title: t('modeFlashcardForge'),
      desc:
        language === 'de'
          ? 'Knackige Blitz-Karten zu Ports, OSI, CIDR, Befehlen & WiSo.'
          : 'Crisp flashcards for ports, OSI, CIDR, CLI & WiSo.',
      meta: `${CORE_FLASHCARDS.length} ${language === 'de' ? 'Karten' : 'Cards'} · ${t('paceRelaxed')}`,
      isCalc: false,
      icon: BookMarked,
    },
    {
      key: 'incident',
      id: 'game-incident-terminal',
      category: 'theory',
      title: t('modeIncidentTerminal'),
      desc:
        language === 'de'
          ? 'Linux- & Netzwerk-Störungen per Klick-Diagnose lösen.'
          : 'Investigate Linux & network incidents step by step.',
      meta: `${CLI_INCIDENTS.length} Tickets · ${t('paceRelaxed')}`,
      isCalc: false,
      icon: Terminal,
    },
    {
      key: 'osi',
      id: 'game-osi-port',
      category: 'theory',
      title: t('modeOsiPort'),
      desc:
        language === 'de'
          ? 'Protokolle dem passenden Port und OSI-Layer zuordnen.'
          : 'Match protocols to their port and OSI layer.',
      meta: `L1–L7 · ${t('paceRelaxed')}`,
      isCalc: false,
      icon: Layers,
    },
    {
      key: 'calc-quiz',
      id: 'game-rapid-quiz',
      category: 'calc',
      title: t('modeCalcQuiz'),
      desc:
        language === 'de'
          ? 'Alle IHK-Rechenaufgaben gebündelt mit Rechenweg.'
          : 'All IHK math questions with full step-by-step solutions.',
      meta: `${calcCount} ${t('taskCalcShort')} · ${t('paceRelaxed')}`,
      isCalc: true,
      moduleId: 'MIXED',
      taskKind: 'CALCULATION',
      icon: Calculator,
    },
    {
      key: 'subnet',
      id: 'game-subnet-blitz',
      category: 'calc',
      title: t('modeSubnetBlitz'),
      desc:
        language === 'de'
          ? 'IPv4-Subnetting (/8–/30) mit ausklappbarer Binär-Hilfe.'
          : 'IPv4 subnetting (/8–/30) with binary scratchpad.',
      meta: `IPv4 / CIDR · ${t('paceRelaxed')}`,
      isCalc: true,
      icon: Network,
    },
    {
      key: 'raid',
      id: 'game-raid-architect',
      category: 'calc',
      title: t('modeRaidArchitect'),
      desc:
        language === 'de'
          ? 'RAID 0/1/5/6/10, Backup-Volumen & USV-Laufzeit.'
          : 'RAID 0/1/5/6/10 capacity, backup & UPS math.',
      meta: `RAID & USV · ${t('paceRelaxed')}`,
      isCalc: true,
      icon: HardDrive,
    },
    {
      key: 'binary',
      id: 'game-binary-hex',
      category: 'calc',
      title: t('modeBinaryHex'),
      desc:
        language === 'de'
          ? '4- & 8-Bit Binär, Dezimal und Hex interaktiv umrechnen.'
          : 'Convert 4- & 8-bit binary, decimal & hex interactively.',
      meta: `Bin · Dez · Hex`,
      isCalc: true,
      icon: Binary,
    },
    {
      key: 'exam',
      id: 'game-exam-simulator',
      category: 'exam',
      title: t('modeExamSimulator'),
      desc:
        language === 'de'
          ? 'Realistische AP1-, AP2- oder WiSo-Prüfung auf 100-Punkte-Skala.'
          : 'Realistic AP1, AP2, or WiSo mock exam on the 100-pt scale.',
      meta: `IHK · ${t('paceTimed')}`,
      isCalc: false,
      icon: ClipboardCheck,
    },
    {
      key: 'weekly-boss',
      id: 'game-weekly-boss',
      category: 'exam',
      title: language === 'de' ? 'Wochen-Boss: P1-Störung' : 'Weekly Boss: P1 Outage',
      desc:
        language === 'de'
          ? '15-Minuten 3-Stufen-Einsatz: Log-Triage, CLI-Hotfix & Post-Mortem.'
          : '15-minute 3-stage challenge: log triage, CLI hotfix & post-mortem.',
      meta: `15 min · ${t('paceTimed')}`,
      isCalc: false,
      icon: Flame,
    },
  ];

  const visibleModes =
    filter === 'all' ? modes : modes.filter((m) => m.category === filter);

  return (
    <div className="max-w-4xl mx-auto space-y-7 pb-10">
      <StudioPageHeader
        title={t('gameHubTitle')}
        subtitle={
          language === 'de'
            ? 'Wähle einen Übungsmodus — Theorie, Rechnen und Prüfungssimulation sauber getrennt.'
            : 'Choose a practice mode — theory, math, and mock exams cleanly organized.'
        }
        meta={
          activeTrack !== 'ALL' ? (
            <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
              IHK {activeTrack}
            </span>
          ) : undefined
        }
        actions={
          <button
            type="button"
            onClick={() => setActiveView('calc-lab')}
            className="btn-secondary px-3.5 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Calculator className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>{t('navCalcLab')}</span>
          </button>
        }
      />

      <StudioSegmentedTabs
        variant="underline"
        ariaLabel={language === 'de' ? 'Trainings-Kategorie' : 'Training category'}
        value={filter}
        onChange={setFilter}
        items={[
          { id: 'all', label: language === 'de' ? 'Alle' : 'All', count: modes.length },
          {
            id: 'theory',
            label: language === 'de' ? 'Theorie' : 'Theory',
            count: modes.filter((m) => m.category === 'theory').length,
          },
          {
            id: 'calc',
            label: language === 'de' ? 'Rechnen' : 'Math',
            count: modes.filter((m) => m.category === 'calc').length,
          },
          {
            id: 'exam',
            label: language === 'de' ? 'Prüfung' : 'Exam',
            count: modes.filter((m) => m.category === 'exam').length,
          },
        ]}
      />

      <StudioList>
        {visibleModes.map((mode) => {
          const Icon = mode.icon;
          return (
            <StudioListRow
              key={mode.key}
              onClick={() =>
                launchGame(mode.id, {
                  examTrack: activeTrack,
                  taskKind: mode.taskKind,
                  moduleId: mode.moduleId,
                })
              }
              leading={
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: mode.isCalc
                      ? 'rgba(217, 119, 6, 0.1)'
                      : 'var(--accent-soft)',
                  }}
                >
                  <Icon
                    className="w-[18px] h-[18px]"
                    style={{ color: mode.isCalc ? '#D97706' : 'var(--accent-primary)' }}
                  />
                </span>
              }
              title={mode.title}
              subtitle={mode.desc}
              meta={mode.meta}
            />
          );
        })}
      </StudioList>
    </div>
  );
}
