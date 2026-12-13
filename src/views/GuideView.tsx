import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  Clock,
  Compass,
  Flame,
  Gamepad2,
  GraduationCap,
  HeartHandshake,
  Radio,
  ShieldAlert,
  Sparkles,
  Timer,
} from 'lucide-react';
import type { AppView } from '../types/core';
import { useGameStore } from '../store/useGameStore';
import { useTranslation } from '../i18n/useTranslation';
import { sanitizeDisplayName } from '../engine/greetingEngine';

export function GuideView() {
  const { state, setActiveView, launchGame } = useGameStore();
  const { t, language } = useTranslation();

  const userName = sanitizeDisplayName(state.profile.displayName);

  const relaxedModes: {
    view: AppView;
    name: string;
    desc: string;
  }[] = [
    {
      view: 'game-rapid-quiz',
      name: t('modeRapidQuiz'),
      desc:
        language === 'de'
          ? 'Klassische IHK-Fragen mit ausführlicher Erklärung nach jeder Antwort. Im Standard-Modus komplett ohne Zeitdruck.'
          : 'Classic IHK questions with clear explanations after every answer. Completely untimed in standard mode.',
    },
    {
      view: 'game-flashcard-forge',
      name: t('modeFlashcardForge'),
      desc:
        language === 'de'
          ? 'Lernkarten zum Umdrehen. Du bewertest selbst ehrlich, wie gut du die Antwort wusstest — der Algorithmus plant die perfekte Wiederholung.'
          : 'Flip-card active recall. Rate how well you knew each answer and the app automatically schedules your next review.',
    },
    {
      view: 'game-subnet-blitz',
      name: t('modeSubnetBlitz'),
      desc:
        language === 'de'
          ? 'IPv4-Subnetting Schritt für Schritt üben — inklusive ausklappbarem 32-Bit Binär-Notizblock als Rechenhilfe.'
          : 'Practice IPv4 subnetting step by step with a built-in 32-bit binary scratchpad whenever you want a visual aid.',
    },
    {
      view: 'game-raid-architect',
      name: t('modeRaidArchitect'),
      desc:
        language === 'de'
          ? 'RAID-Kapazität, Backup-Speicher und USV-Laufzeit in Ruhe ausrechnen, mit schrittweisem Rechenweg in der Lösung.'
          : 'Calculate RAID capacity, backup storage, and UPS runtime at your own pace with full step-by-step math explanations.',
    },
    {
      view: 'game-incident-terminal',
      name: t('modeIncidentTerminal'),
      desc:
        language === 'de'
          ? 'Echte Linux- & Netzwerk-Störungen per Klick-Befehlen untersuchen und Schritt für Schritt lösen — kein auswendiges Tippen nötig.'
          : 'Investigate realistic Linux and network incidents by clicking diagnostic commands and resolving root causes step by step.',
    },
    {
      view: 'game-osi-port',
      name: t('modeOsiPort'),
      desc:
        language === 'de'
          ? 'Protokolle (SSH, HTTPS, DNS …) ihrem Port und der richtigen OSI-Schicht zuordnen — ruhig und übersichtlich.'
          : 'Match common protocols (SSH, HTTPS, DNS, etc.) to their port number and OSI layer without any countdown pressure.',
    },
    {
      view: 'game-binary-hex',
      name: t('modeBinaryHex'),
      desc:
        language === 'de'
          ? '4-Bit & 8-Bit Binär-, Dezimal- und Hexadezimalzahlen ganz ohne Zeitdruck umwandeln — mit Bit-Schaltern, Hex-Tabelle und Rechenweg.'
          : 'Convert 4-bit & 8-bit binary, decimal, and hex values at your own pace with interactive bit switches, hex table, and step-by-step walkthroughs.',
    },
  ];

  const timedModes: {
    view: AppView;
    name: string;
    desc: string;
  }[] = [
    {
      view: 'game-exam-simulator',
      name: t('modeExamSimulator'),
      desc:
        language === 'de'
          ? 'Realistische IHK-Prüfung (AP1, AP2 oder WiSo) mit offizieller 100-Punkte-Bewertung und Note (1,0 bis 6,0).'
          : 'Realistic IHK mock exam (AP1, AP2, or WiSo) with the official 100-point grading scale and detailed module report.',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8" data-testid="guide-view">
      {/* Calm Header Intro */}
      <section className="surface-card rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-400">
          <Compass className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
          <span>{language === 'de' ? 'Einstieg & Übersicht' : 'Getting Started'}</span>
        </div>

        <h2
          className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 leading-tight"
          style={{ textWrap: 'balance' }}
        >
          {userName
            ? language === 'de'
              ? `Willkommen in deiner Anleitung, ${userName}`
              : `Welcome to your study guide, ${userName}`
            : t('guideTitle')}
        </h2>

        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
          {language === 'de'
            ? 'Diese Lernzentrale ist so gebaut, dass wirklich jeder entspannt mitkommt — egal ob du gerade erst startest oder kurz vor der IHK-Prüfung stehst. Es gibt kein Richtig-oder-Falsch-Tempo: Lies jede Frage in Ruhe durch, nutze jederzeit die Formelsammlung und sammle dabei XP für dein nächstes Level.'
            : 'This learning hub is designed so everyone can study calmly — whether you are just starting out or preparing right before your IHK exam. Take all the time you need on every question, open the Cheat Sheets anytime, and earn XP toward your next level.'}
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={() => launchGame('game-rapid-quiz', { moduleId: 'MIXED', examTrack: state.settings.studyTrack })}
            className="btn-accent px-5 py-2.5 rounded-xl text-sm inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{language === 'de' ? 'Entspannt erste Runde starten' : 'Start a relaxed round'}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
          <button
            type="button"
            onClick={() => setActiveView('analytics')}
            className="btn-secondary px-4 py-2.5 rounded-xl text-sm inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Award className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
            <span>{language === 'de' ? 'Leistungsanalyse ansehen' : 'Open Performance Analytics'}</span>
          </button>
        </div>
      </section>

      {/* Section 1: 3 Simple Steps */}
      <section className="space-y-4">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            {language === 'de' ? '01. So funktioniert das Lernen in 3 Schritten' : '01. How Learning Works in 3 Simple Steps'}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {language === 'de'
              ? 'Du brauchst nichts kompliziert einzurichten — folge einfach diesem Rhythmus.'
              : 'No complicated setup required — just follow this simple study rhythm.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              step: 'Schritt 1',
              stepEn: 'Step 1',
              titleDe: 'Erst verstehen im Unterricht',
              titleEn: 'Understand concepts in Classroom first',
              bodyDe:
                'Starte im Unterricht nach Lernstufen oder offiziellen IHK-Lernfeldern (LF1–LF12a). Jede Stunde erklärt den Stoff einfach, mit Schulbuch-Tiefe und Mitmach-Labor.',
              bodyEn:
                'Start in Classroom by stage or official IHK learning field (LF1–LF12a). Each lesson combines plain analogies, textbook depth, and a hands-on lab.',
              ctaDe: 'Zum Unterricht',
              ctaEn: 'Open Classroom',
              view: 'lessons' as AppView,
              icon: GraduationCap,
            },
            {
              step: 'Schritt 2',
              stepEn: 'Step 2',
              titleDe: 'Ohne Zeitdruck üben & verstehen',
              titleEn: 'Practice calmly & understand why',
              bodyDe:
                'Starte im Rapid Quiz oder bei den Lernkarten. Nach jeder Frage bekommst du eine verständliche IHK-Erklärung, damit der Stoff wirklich hängen bleibt.',
              bodyEn:
                'Start with Rapid Quiz or Flashcards. Every single question gives you a clear technical explanation so concepts genuinely stick.',
              ctaDe: 'Alle 8 Modi ansehen',
              ctaEn: 'Browse all 8 modes',
              view: 'game-hub' as AppView,
              icon: Gamepad2,
            },
            {
              step: 'Schritt 3',
              stepEn: 'Step 3',
              titleDe: 'Fehler sicher im Tresor knacken',
              titleEn: 'Turn mistakes into strengths',
              bodyDe:
                'Falsch beantwortete Fragen landen automatisch im Fehler-Tresor. Sobald du eine Frage dort zweimal hintereinander richtig löst, gilt sie als gemeistert.',
              bodyEn:
                'Any missed question automatically lands in your Mistake Vault. Answer it correctly twice in a row and it is cleared for good.',
              ctaDe: 'Fehler-Tresor öffnen',
              ctaEn: 'Open Mistake Vault',
              view: 'mistake-vault' as AppView,
              icon: ShieldAlert,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-400">
                    <span>{language === 'de' ? item.step : item.stepEn}</span>
                    <Icon className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                  </div>
                  <h4 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    {language === 'de' ? item.titleDe : item.titleEn}
                  </h4>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {language === 'de' ? item.bodyDe : item.bodyEn}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveView(item.view)}
                  className="btn-secondary px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-between"
                >
                  <span>{language === 'de' ? item.ctaDe : item.ctaEn}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 2: XP, Levels, and Daily Streak */}
      <section className="surface-card rounded-2xl p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              {language === 'de'
                ? '02. Wofür sind XP, Level & deine Lernserie?'
                : '02. What Are XP, Levels & Your Study Streak For?'}
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {language === 'de'
                ? 'Jede gelöste Aufgabe und jede abgeschlossene Lektion macht deinen Fortschritt sichtbar und bringt dich Schritt für Schritt sicher Richtung IHK-Prüfung.'
                : 'Every solved question and completed lesson makes your progress visible and brings you steadily closer to exam readiness.'}
            </p>
          </div>
          <div className="font-mono text-sm font-bold tabular-nums surface-inset px-4 py-2 rounded-xl" style={{ color: 'var(--accent-primary)' }}>
            {state.profile.xp.toLocaleString()} XP
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* XP & Levels */}
          <div className="surface-inset rounded-xl p-5 space-y-2.5">
            <div className="flex items-center gap-2" style={{ color: 'var(--accent-primary)' }}>
              <Award className="w-5 h-5 shrink-0" />
              <h4 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                {language === 'de' ? 'XP & 12 IT-Level (Level 1–12)' : 'XP & 12 IT Levels (Level 1–12)'}
              </h4>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {language === 'de'
                ? 'Erfahrungspunkte (XP) steigen bei jedem Training — auch wenn du langsam übst. Damit steigst du Schritt für Schritt von Level 1 (Kabel-Rekrut) bis zu Level 12 (Principal NOC Commander) auf.'
                : 'Experience points (XP) grow with every study session — even when practicing slowly — leveling you up step by step from Level 1 (Cable Monkey) to Level 12 (Principal NOC Commander).'}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {language === 'de'
                ? 'Zusätzlich schaltest du Auszeichnungen (Badges) für besondere Lern-Meilensteine frei.'
                : 'You also unlock achievement badges for key study milestones.'}
            </p>
          </div>

          {/* Daily Streak */}
          <div className="surface-inset rounded-xl p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
              <Flame className="w-5 h-5 shrink-0" />
              <h4 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                {language === 'de' ? 'Tages-Serie & Lernrhythmus' : 'Daily Streak & Study Rhythm'}
              </h4>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {language === 'de'
                ? 'An jedem Tag, an dem du mindestens eine Aufgabe oder Karteikarte löst, wächst deine Serie. Kurze, regelmäßige Einheiten sind nachweislich wirksamer als langes Bulimie-Lernen.'
                : 'Solving even one question or flashcard a day keeps your streak alive. Short, regular sessions beat last-minute cramming every time.'}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {language === 'de'
                ? 'In der Leistungsanalyse siehst du jederzeit deine aktivsten Tage, Lernzeiten und deinen Fortschritt pro IHK-Prüfungsbereich.'
                : 'Open Performance Analytics anytime to see your most active days, study times, and progress across every IHK exam area.'}
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: AP1 vs AP2 Clearly Explained */}
      <section className="space-y-4">
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          {language === 'de'
            ? '03. Unterschied zwischen IHK AP1 und AP2 einfach erklärt'
            : '03. Difference Between IHK AP1 & AP2 Explained Simply'}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="surface-card rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">IHK AP1 · 20 %</span>
              <span className="text-xs text-slate-600 dark:text-slate-400">
                {language === 'de' ? 'Nach ca. 18 Monaten' : 'After ~18 months'}
              </span>
            </div>
            <h4 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              {language === 'de'
                ? 'Einrichten eines IT-gestützten Arbeitsplatzes'
                : 'Setting up an IT-Supported Workstation'}
            </h4>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {language === 'de'
                ? 'Grundlagen für alle IT-Berufe: Hardware & Stromkosten, erste Netzwerkgrundlagen (IP, DHCP, DNS), IT-Sicherheit & DSGVO-Basis, Kaufverträge, Angebote vergleichen und einfache Datenbank- oder Projekt-Aufgaben.'
                : 'Shared fundamentals across IT apprenticeships: hardware & power math, basic networking (IP, DHCP, DNS), core security & GDPR, procurement/offers, and basic SQL/project tasks.'}
            </p>
            <button
              type="button"
              onClick={() => launchGame('game-rapid-quiz', { moduleId: 'MIXED', examTrack: 'AP1' })}
              className="btn-secondary px-4 py-2 rounded-xl text-xs font-semibold text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-2"
            >
              <span>{t('drillAp1')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="surface-card rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-sky-600 dark:text-cyan-400">IHK AP2 · 80 %</span>
              <span className="text-xs text-slate-600 dark:text-slate-400">
                {language === 'de' ? 'Abschlussprüfung (FISI)' : 'Final Exam (FISI)'}
              </span>
            </div>
            <h4 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              {language === 'de'
                ? 'Systemintegration, Netze, Security & WiSo'
                : 'Systems Integration, Networks, Security & WiSo'}
            </h4>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {language === 'de'
                ? 'Vertiefung für Fachinformatiker Systemintegration: VLANs, Routing & IPv4/IPv6-Subnetting, Linux & Active Directory, Virtualisierung/Docker, RAID & 3-2-1-Backups, Firewalls/VPN/PKI, SQL-Joins & Normalisierung sowie WiSo.'
                : 'Deep FISI specialization: VLANs, routing & IPv4/IPv6 subnetting, Linux & Active Directory, virtualization/Docker, RAID & 3-2-1 backups, firewalls/VPN/PKI, SQL joins/normalization, and WiSo.'}
            </p>
            <button
              type="button"
              onClick={() => launchGame('game-rapid-quiz', { moduleId: 'MIXED', examTrack: 'AP2' })}
              className="btn-secondary px-4 py-2 rounded-xl text-xs font-semibold text-sky-700 dark:text-cyan-300 inline-flex items-center gap-2"
            >
              <span>{t('drillAp2')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 4: Relaxed vs Timed Modes */}
      <section className="space-y-5">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            {language === 'de'
              ? '04. Alle 8 Trainings-Modi nach Tempo sortiert'
              : '04. All 8 Training Modes Sorted by Pace'}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {language === 'de'
              ? 'Wenn du lieber in Ruhe überlegst, starte mit den entspannten Modi ohne Uhr.'
              : 'If you prefer thinking carefully without pressure, start with the relaxed untimed modes below.'}
          </p>
        </div>

        {/* Relaxed Group */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
            <HeartHandshake className="w-4 h-4 shrink-0" />
            <span>
              {language === 'de'
                ? 'Entspannt ohne Zeitdruck (Empfohlen zum Lernen)'
                : 'Relaxed with No Time Limit (Recommended for Learning)'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {relaxedModes.map((mode) => (
              <div
                key={mode.view}
                className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {t('paceRelaxed')}
                    </span>
                  </div>
                  <h4 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">{mode.name}</h4>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{mode.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => launchGame(mode.view)}
                  className="btn-secondary w-full py-2 px-3.5 rounded-xl text-xs font-semibold flex items-center justify-between"
                >
                  <span>{t('launchMode')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Timed Group */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-amber-600 dark:text-amber-400">
            <Timer className="w-4 h-4 shrink-0" />
            <span>
              {language === 'de'
                ? 'Mit Timer (Für Prüfungstraining & Tempo, wenn du dich sicher fühlst)'
                : 'Timed Modes (For Exam Simulation & Speed When You Feel Ready)'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {timedModes.map((mode) => (
              <div
                key={mode.view}
                className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-amber-600 dark:text-amber-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Timer className="w-3.5 h-3.5" />
                      {t('paceTimed')}
                    </span>
                  </div>
                  <h4 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">{mode.name}</h4>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{mode.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => launchGame(mode.view)}
                  className="btn-secondary w-full py-2 px-3.5 rounded-xl text-xs font-semibold flex items-center justify-between"
                >
                  <span>{t('launchMode')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Rechen-Labor & Extra Tools */}
      <section className="surface-card rounded-2xl p-6 grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
            <Calculator className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>{language === 'de' ? 'Rechen-Labor getrennt von Theorie' : 'Math Lab Separated from Theory'}</span>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {language === 'de'
              ? 'Alle Rechenaufgaben (Subnetting, RAID, Stromkosten, AfA, Bandbreite) haben ein eigenes Rechen-Labor — inklusive eingebautem FISI-Taschenrechner, damit du nur rechnest, wenn du wirklich Lust und Zeit dafür hast.'
              : 'All math problems (subnetting, RAID, power, depreciation, bandwidth) live in their own Math Lab with a built-in pocket calculator — so you only calculate when you have focus and time.'}
          </p>
          <button
            type="button"
            onClick={() => setActiveView('calc-lab')}
            className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline inline-flex items-center gap-1 pt-1 cursor-pointer"
          >
            <span>{t('navCalcLab')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
            <BookOpen className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
            <span>{language === 'de' ? 'Spicken ist ausdrücklich erlaubt!' : 'Cheat Sheets Are Always Open'}</span>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {language === 'de'
              ? 'In der Formelsammlung findest du alle CIDR-Tabellen, RAID-Formeln, wichtigen Ports, OSI-Schichten und Linux-Befehle mit Suchfeld.'
              : 'Open Cheat Sheets anytime for CIDR tables, RAID formulas, well-known ports, OSI layers, and Linux commands with live search.'}
          </p>
          <button
            type="button"
            onClick={() => setActiveView('cheat-sheets')}
            className="text-xs font-semibold hover:underline inline-flex items-center gap-1 pt-1 cursor-pointer"
            style={{ color: 'var(--accent-primary)' }}
          >
            <span>{t('navCheatSheets')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
            <Radio className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
            <span>{language === 'de' ? 'Lo-Fi Radio & 12 Farbdesigns' : 'Lo-Fi Radio & 12 Color Themes'}</span>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {language === 'de'
              ? 'Oben rechts in der Leiste kannst du jederzeit ruhige Lo-Fi Musik (3 Sender) anmachen oder aus 12 Farbdesigns wie GTA 6, Matrix, Cyberpunk oder Nordic deinen Favoriten wählen.'
              : 'Use the top-right bar anytime to play calm Lo-Fi radio (3 stations) or switch between 12 full themes including GTA 6, Matrix, Cyberpunk, and Nordic.'}
          </p>
          <button
            type="button"
            onClick={() => setActiveView('settings')}
            className="text-xs font-semibold hover:underline inline-flex items-center gap-1 pt-1 cursor-pointer"
            style={{ color: 'var(--accent-primary)' }}
          >
            <span>{t('navSettings')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
}
