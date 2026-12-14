import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ChevronRight,
  Gamepad2,
  GraduationCap,
  Radio,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import type { AppView } from '../types/core';
import { useGameStore } from '../store/useGameStore';
import { useTranslation } from '../i18n/useTranslation';
import { sanitizeDisplayName } from '../engine/greetingEngine';
import {
  StudioList,
  StudioListRow,
  StudioPageHeader,
  StudioSectionHeading,
  StudioSegmentedTabs,
} from '../components/shared/StudioPrimitives';

type GuideTab = 'relaxed' | 'timed' | 'tools';

export function GuideView() {
  const { state, setActiveView, launchGame } = useGameStore();
  const { t, language } = useTranslation();
  const [activeTab, setActiveTab] = useState<GuideTab>('relaxed');

  const userName = sanitizeDisplayName(state.profile.displayName);

  const steps = [
    {
      num: '01',
      title: language === 'de' ? 'Verstehen' : 'Understand',
      desc:
        language === 'de'
          ? 'Lektionen nach Stufen oder LF1–LF12a in Ruhe lesen.'
          : 'Read lessons by stage or LF1–LF12a at your own pace.',
      view: 'lessons' as AppView,
      icon: GraduationCap,
    },
    {
      num: '02',
      title: language === 'de' ? 'Festigen' : 'Practice',
      desc:
        language === 'de'
          ? 'Ohne Zeitdruck im Quiz, mit Blitz-Karten oder Spielen üben.'
          : 'Practice untimed via quizzes, flashcards, or arcade games.',
      view: 'game-hub' as AppView,
      icon: Gamepad2,
    },
    {
      num: '03',
      title: language === 'de' ? 'Lücken schließen' : 'Close Gaps',
      desc:
        language === 'de'
          ? 'Fehler landen im Tresor — 2× richtig löscht sie dauerhaft.'
          : 'Missed items land in the Vault — 2 correct clears them.',
      view: 'mistake-vault' as AppView,
      icon: ShieldAlert,
    },
  ];

  const relaxedModes: { view: AppView; name: string; desc: string; meta: string }[] = [
    {
      view: 'game-rapid-quiz',
      name: t('modeRapidQuiz'),
      desc:
        language === 'de'
          ? 'IHK-Fragen mit sofortiger Erklärung ohne Zeitdruck.'
          : 'IHK questions with immediate explanations and no timer.',
      meta: language === 'de' ? 'Theorie' : 'Theory',
    },
    {
      view: 'game-flashcard-forge',
      name: t('modeFlashcardForge'),
      desc:
        language === 'de'
          ? '156 Blitz-Karten zu Ports, OSI, CIDR, Befehlen & WiSo.'
          : '156 rapid flashcards on ports, OSI, CIDR, CLI & WiSo.',
      meta: 'SM-2',
    },
    {
      view: 'game-incident-terminal',
      name: t('modeIncidentTerminal'),
      desc:
        language === 'de'
          ? 'Linux- & Netzwerk-Störungen per Klick-Diagnose lösen.'
          : 'Diagnose Linux & network incidents step by step.',
      meta: 'CLI',
    },
    {
      view: 'game-osi-port',
      name: t('modeOsiPort'),
      desc:
        language === 'de'
          ? 'Protokolle ruhig ihrem Port und OSI-Layer zuordnen.'
          : 'Match protocols to their port and OSI layer.',
      meta: 'L1–L7',
    },
    {
      view: 'game-subnet-blitz',
      name: t('modeSubnetBlitz'),
      desc:
        language === 'de'
          ? 'IPv4-Subnetting Schritt für Schritt mit Binär-Hilfe.'
          : 'Step-by-step IPv4 subnetting with binary aid.',
      meta: 'CIDR',
    },
    {
      view: 'game-raid-architect',
      name: t('modeRaidArchitect'),
      desc:
        language === 'de'
          ? 'RAID-Kapazität, Backup & USV mit Rechenweg üben.'
          : 'Practice RAID capacity, backup & UPS math.',
      meta: 'RAID',
    },
    {
      view: 'game-binary-hex',
      name: t('modeBinaryHex'),
      desc:
        language === 'de'
          ? 'Binär, Dezimal und Hex entspannt mit Bit-Schaltern.'
          : 'Convert binary, decimal & hex with bit toggles.',
      meta: '4/8-Bit',
    },
  ];

  const timedModes: { view: AppView; name: string; desc: string; meta: string }[] = [
    {
      view: 'game-exam-simulator',
      name: t('modeExamSimulator'),
      desc:
        language === 'de'
          ? 'Realistische IHK-Prüfung (AP1, AP2, WiSo) mit 100-Punkte-Note.'
          : 'Realistic IHK mock exam (AP1, AP2, WiSo) on the 100-pt scale.',
      meta: 'IHK',
    },
    {
      view: 'game-weekly-boss',
      name: language === 'de' ? 'Wochen-Boss (15 Min.)' : 'Weekly Boss (15 min)',
      desc:
        language === 'de'
          ? 'Kompakter Praxis-Stresstest quer durch alle Module.'
          : 'Compact cross-module challenge under light pressure.',
      meta: '15 min',
    },
  ];

  const toolItems: { view: AppView; name: string; desc: string; meta: string }[] = [
    {
      view: 'calc-lab',
      name: t('navCalcLab'),
      desc:
        language === 'de'
          ? 'Rechnen getrennt von Theorie — inkl. FISI-Taschenrechner.'
          : 'All math drills separated from theory, with built-in calculator.',
      meta: language === 'de' ? 'Rechnen' : 'Math',
    },
    {
      view: 'cheat-sheets',
      name: t('navCheatSheets'),
      desc:
        language === 'de'
          ? '21 Nachschlage-Tabellen (CIDR, RAID, Ports, Linux) mit Suche.'
          : '21 searchable reference tables (CIDR, RAID, ports, Linux).',
      meta: language === 'de' ? '21 Tabellen' : '21 Tables',
    },
    {
      view: 'arcade-hub',
      name: t('navGames'),
      desc:
        language === 'de'
          ? '6 spielerische IT-Lernspiele mit Highscores und XP.'
          : '6 playful IT learning games with highscores and XP.',
      meta: '6 Games',
    },
    {
      view: 'settings',
      name: language === 'de' ? 'Lo-Fi Radio & 12 Farbdesigns' : 'Lo-Fi Radio & 12 Themes',
      desc:
        language === 'de'
          ? 'Ruhige Hintergrundmusik, Hell/Dunkel und persönliche Einstellungen.'
          : 'Calm background radio, light/dark mode, and preferences.',
      meta: language === 'de' ? 'Studio' : 'Studio',
    },
  ];

  const activeItems =
    activeTab === 'relaxed' ? relaxedModes : activeTab === 'timed' ? timedModes : toolItems;

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-10" data-testid="guide-view">
      {/* Zone 1: Open Editorial Quickstart Header */}
      <StudioPageHeader
        eyebrow={language === 'de' ? 'Kurzanleitung' : 'Quickstart Guide'}
        title={
          userName
            ? language === 'de'
              ? `So nutzt du die Lernzentrale, ${userName}`
              : `How to use your study studio, ${userName}`
            : t('guideTitle')
        }
        subtitle={
          language === 'de'
            ? 'Lerne in deinem Tempo — jede Aufgabe bringt XP, jede Lücke landet automatisch im Fehler-Tresor.'
            : 'Study at your own pace — every solved item earns XP and every gap is tracked automatically.'
        }
        actions={
          <button
            type="button"
            onClick={() =>
              launchGame('game-rapid-quiz', {
                moduleId: 'MIXED',
                examTrack: state.settings.studyTrack,
              })
            }
            className="btn-accent px-4 py-2.5 rounded-xl text-xs sm:text-sm inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{language === 'de' ? 'Erste Runde starten' : 'Start first round'}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        }
      />

      {/* Zone 2: 3-Step Rhythm Strip (Single Elevation) */}
      <section className="space-y-3">
        <StudioSectionHeading
          title={language === 'de' ? 'Lernrhythmus in 3 Schritten' : '3-Step Study Rhythm'}
        />
        <div className="surface-card rounded-2xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200/80 dark:divide-white/[0.07] overflow-hidden">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActiveView(step.view)}
                className="group p-5 text-left hover:bg-[color:var(--bg-row-hover)] transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 dark:text-slate-500">
                  <span>{step.num}</span>
                  <Icon className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <h3 className="font-display text-[15px] font-semibold text-slate-900 dark:text-slate-50 group-hover:text-[color:var(--accent-primary)] transition-colors">
                    {step.title}
                  </h3>
                  <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:translate-x-0.5 transition-transform" />
                </div>
                <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {step.desc}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Zone 3: AP1 vs AP2 Hairline Comparison */}
      <section className="space-y-3">
        <StudioSectionHeading
          title={language === 'de' ? 'IHK AP1 vs. AP2 auf einen Blick' : 'IHK AP1 vs. AP2 at a Glance'}
          meta={`${state.profile.xp.toLocaleString()} XP · ${state.profile.streakDays}d`}
        />
        <div className="surface-card rounded-2xl grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200/80 dark:divide-white/[0.07] overflow-hidden">
          <div className="p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                  IHK AP1 · 20 %
                </span>
                <span className="text-slate-400 dark:text-slate-500">
                  {language === 'de' ? 'ca. 18. Monat' : '~Month 18'}
                </span>
              </div>
              <h3 className="font-display text-[15px] font-semibold text-slate-900 dark:text-slate-50">
                {language === 'de' ? 'IT-gestützter Arbeitsplatz' : 'IT-Supported Workstation'}
              </h3>
              <p className="text-[13.5px] text-slate-500 dark:text-slate-400 leading-relaxed">
                {language === 'de'
                  ? 'Hardware & Strom, IP/DHCP/DNS-Basis, DSGVO, Beschaffung & einfache SQL-Aufgaben.'
                  : 'Hardware & power, basic IP/DHCP/DNS, GDPR, procurement & core SQL.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => launchGame('game-rapid-quiz', { moduleId: 'MIXED', examTrack: 'AP1' })}
              className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 self-start cursor-pointer"
            >
              <span>{t('drillAp1')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-semibold text-sky-600 dark:text-sky-400">
                  IHK AP2 · 80 %
                </span>
                <span className="text-slate-400 dark:text-slate-500">
                  {language === 'de' ? 'Abschluss (FISI)' : 'Final Exam (FISI)'}
                </span>
              </div>
              <h3 className="font-display text-[15px] font-semibold text-slate-900 dark:text-slate-50">
                {language === 'de' ? 'Systemintegration & WiSo' : 'Systems Integration & WiSo'}
              </h3>
              <p className="text-[13.5px] text-slate-500 dark:text-slate-400 leading-relaxed">
                {language === 'de'
                  ? 'VLAN/Routing/Subnetting, Linux & AD, RAID/Backup, Security/VPN, SQL & 40h-Projekt.'
                  : 'VLAN/routing/subnetting, Linux & AD, RAID/backup, security/VPN, SQL & 40h project.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => launchGame('game-rapid-quiz', { moduleId: 'MIXED', examTrack: 'AP2' })}
              className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1 self-start cursor-pointer"
            >
              <span>{t('drillAp2')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Zone 4: Tabbed Studio List for Modes & Tools */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <StudioSectionHeading
            title={language === 'de' ? 'Modi & Werkzeuge' : 'Modes & Tools'}
          />
          <StudioSegmentedTabs
            ariaLabel={language === 'de' ? 'Kategorie wählen' : 'Select category'}
            value={activeTab}
            onChange={setActiveTab}
            items={[
              {
                id: 'relaxed',
                label: language === 'de' ? 'Entspannt' : 'Relaxed',
                count: relaxedModes.length,
              },
              {
                id: 'timed',
                label: language === 'de' ? 'Mit Timer' : 'Timed',
                count: timedModes.length,
              },
              {
                id: 'tools',
                label: language === 'de' ? 'Werkzeuge' : 'Tools',
                count: toolItems.length,
              },
            ]}
          />
        </div>

        <StudioList>
          {activeItems.map((item) => (
            <StudioListRow
              key={item.view}
              onClick={() =>
                activeTab === 'tools' ? setActiveView(item.view) : launchGame(item.view)
              }
              title={item.name}
              subtitle={item.desc}
              meta={item.meta}
            />
          ))}
        </StudioList>

        <div className="flex flex-wrap items-center gap-5 pt-1 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Calculator className="w-3.5 h-3.5 text-amber-500" />
            {language === 'de' ? 'Taschenrechner im Rechen-Labor' : 'Calculator in Math Lab'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
            {language === 'de' ? 'Spicken in der Formelsammlung erlaubt' : 'Cheat sheets always open'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
            {language === 'de' ? 'Lo-Fi Radio & 12 Themes oben rechts' : 'Lo-Fi radio & 12 themes top-right'}
          </span>
        </div>
      </section>
    </div>
  );
}
