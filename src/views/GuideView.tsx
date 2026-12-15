import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  ArrowRight,
  Binary,
  BookOpen,
  Calculator,
  ChefHat,
  ChevronRight,
  ClipboardCheck,
  Cookie,
  Flower2,
  Gamepad2,
  GraduationCap,
  Joystick,
  MapPin,
  Network,
  Radio,
  Rocket,
  ShieldAlert,
  Sparkles,
  Zap,
} from 'lucide-react';
import type { AppView, ArcadeGameId } from '../types/core';
import { ARCADE_GAMES } from '../engine/arcadeCatalog';
import { CLASSROOM_LESSON_COUNT } from '../data/classroomMeta';
import { audioEngine } from '../engine/audioEngine';
import { useGameStore } from '../store/useGameStore';
import { useTranslation } from '../i18n/useTranslation';
import { sanitizeDisplayName } from '../engine/greetingEngine';
import type { BuddyMood } from '../components/shared/StudyBuddyMascot';
import {
  GuideMascotStage,
  StationAnimatedBadge,
  type TourStationId,
} from '../components/guide/GuideMascotStage';

interface TourStation {
  id: TourStationId;
  num: string;
  label: { de: string; en: string };
  where: { de: string; en: string };
  headline: { de: string; en: string };
  funnyIntro: { de: string; en: string };
  fipsQuote: { de: string; en: string };
  mood: BuddyMood;
  highlights: Array<{ de: string; en: string }>;
  ctaLabel: { de: string; en: string };
  ctaView: AppView;
  secondaryCta?: { label: { de: string; en: string }; view: AppView };
}

const ARCADE_FUN_PITCH: Record<
  ArcadeGameId,
  { de: string; en: string; learns: { de: string; en: string }; icon: typeof Cookie }
> = {
  'osi-clicker': {
    de: 'Klick dir ein gigantisches Daten-Imperium zusammen — während du ganz nebenbei alle 7 OSI-Schichten auswendig lernst.',
    en: 'Click your way to a massive byte empire while effortlessly memorizing all 7 OSI layers.',
    learns: { de: 'OSI-Modell L1–L7', en: 'OSI Layers L1–L7' },
    icon: Cookie,
  },
  'port-invaders': {
    de: 'SSH, HTTPS und DNS greifen aus dem All an! Schieß den richtigen Port zurück, bevor dein Server schlappmacht.',
    en: 'SSH, HTTPS, and DNS are invading from space! Blast back with the exact port number.',
    learns: { de: '28 IHK-Ports', en: '28 IHK Ports' },
    icon: Rocket,
  },
  'subnet-snake': {
    de: 'Die hungrigste Netzwerkschlange der Welt: Fress den richtigen CIDR-Orb, aber beiß dir nicht in den eigenen Bus.',
    en: 'The hungriest network snake alive: eat the matching CIDR orb without biting your own bus.',
    learns: { de: 'CIDR, VLSM & IPv6', en: 'CIDR, VLSM & IPv6' },
    icon: Network,
  },
  'binary-drop': {
    de: 'Bau deine 8-Bit-Schale auf die exakte Ziel-Zahl (128, 64, 32 …) und fang fallende Dezimal- und Hex-Kugeln auf.',
    en: 'Forge your 8-bit bowl to the exact target value and catch falling decimal and hex drops.',
    learns: { de: 'Binär & Hex im Kopf', en: 'Mental Binary & Hex' },
    icon: Binary,
  },
  'packet-breakout': {
    de: 'Retro-Klötzchen zertrümmern, Multi-Ball abstauben und zwischendurch schnelle IT-Power-Up-Fragen abräumen.',
    en: 'Smash retro protocol bricks, snag multi-ball capsules, and nail lightning IT bonus checks.',
    learns: { de: 'Netzwerk & IT-Mix', en: 'Networking & IT Mix' },
    icon: Zap,
  },
  'sql-kitchen': {
    de: 'Die Buchhaltung hat Hunger auf SELECT, WHERE und JOIN! Servier ihnen die perfekte SQL-Abfrage frisch aus der Küche.',
    en: 'Departments are hungry for SELECT, WHERE, and JOIN! Plate the exact SQL query hot from the kitchen.',
    learns: { de: 'SQL-Abfragen bauen', en: 'Building SQL Queries' },
    icon: ChefHat,
  },
  'bit-runner': {
    de: 'Hoverboard an, Visier runter: Rase durch 4 digitale 3D-Welten, sprenge IT-Holotore und zünde Jetpack & Magnet!',
    en: 'Hoverboard on, visor down: sprint through 4 digital 3D worlds, shatter IT holo-gates, and ignite Jetpack & Magnet!',
    learns: { de: '3D-Speed · Ports & OSI', en: '3D Speed · Ports & OSI' },
    icon: Rocket,
  },
};

export function GuideView() {
  const { state, setActiveView, launchGame } = useGameStore();
  const { language } = useTranslation();

  const userName = sanitizeDisplayName(state.profile.displayName);
  const [activeStation, setActiveStation] = useState<TourStationId>('exam');
  const [petCount, setPetCount] = useState(0);
  const [customJokeIdx, setCustomJokeIdx] = useState<number | null>(null);

  const fipsJokes = useMemo(
    () => [
      {
        mood: 'wave' as BuddyMood,
        de: userName
          ? `Hey ${userName}! Keine Angst vor Subnetting, RAID oder WiSo — ich zeig dir kurz, wo hier welcher Knopf wohnt.`
          : 'Hey! Keine Angst vor Subnetting, RAID oder WiSo — ich zeig dir kurz, wo hier welcher Knopf wohnt.',
        en: userName
          ? `Hey ${userName}! No need to fear subnetting, RAID, or SQL — let me show you where every cool button lives.`
          : 'Hey! No need to fear subnetting, RAID, or SQL — let me show you where every cool button lives.',
      },
      {
        mood: 'happy' as BuddyMood,
        de: 'Profi-Geheimnis: Wenn der Kopf vom Lernen qualmt, eine Runde OSI Cookie Clicker zählt offiziell als Weiterbildung!',
        en: 'Secret tip: when your brain overheats, a round of OSI Cookie Clicker officially counts as studying!',
      },
      {
        mood: 'celebrate' as BuddyMood,
        de: 'Gekrault werden gibt +100 Motivation! Klick unten durch die 6 Stationen — ich hab zu jeder einen schlauen Spruch parat.',
        en: 'Head pats give +100 motivation! Click through the 6 tour stops below — I have a tip for each one.',
      },
      {
        mood: 'proud' as BuddyMood,
        de: 'Wusstest du schon? Alles hier läuft 100 % lokal in deinem Browser. Kein Konto, kein Tracking — nur du und deine IHK-Note!',
        en: 'Did you know? Everything runs 100% locally in your browser. No accounts, no tracking — just you and your grade!',
      },
      {
        mood: 'calm' as BuddyMood,
        de: 'Wenn die Prüfungsnerven flattern: Oben rechts Lo-Fi Radio anwerfen oder kurz bei den Affirmationen durchatmen.',
        en: 'Exam jitters? Switch on the Lo-Fi radio at the top right or take three slow breaths in Affirmations.',
      },
    ],
    [userName]
  );

  const stations: TourStation[] = useMemo(
    () => [
      {
        id: 'exam',
        num: '01',
        label: { de: 'IHK Prüfungssimulator', en: 'IHK Exam Simulator' },
        where: {
          de: 'Ganz oben in der Menüleiste — direkt über „Training“ (mit eigenem Dropdown für alle 6 Prüfungen!)',
          en: 'Right at the very top of the sidebar — above Training (with a dropdown for all 6 exams!)',
        },
        headline: {
          de: 'Der echte IHK-Härtetest — nur ohne schwitzige Hände',
          en: 'The Real IHK Stress Test — Without Sweaty Palms',
        },
        funnyIntro: {
          de: 'Unser wichtigstes Werkzeug! Hier wirst du auf Herz und Nieren geprüft wie bei der echten IHK — komplett auf 100 Punkte, mit Handlungssituationen, Rechnen, Kurztext und interaktiven Praxis-Cases.',
          en: 'Our flagship centerpiece! Get tested on a true 100-point IHK scale with business scenarios, calculations, short essays, and interactive practical cases.',
        },
        fipsQuote: {
          de: 'Der Endgegner trägt Anzug und zählt bis 100 Punkte. Aber pssst: Taschenrechner & digitales Schmierblatt schmuggele ich dir legal in den Prüfungsraum!',
          en: 'The final boss wears a suit and counts to 100 points — but I legally smuggle a calculator and scratchpad into the room for you!',
        },
        mood: 'proud',
        highlights: [
          {
            de: '3 Zeitmodi: IHK-Echtzeit (90/60 Min.), Kompakt-Durchlauf oder entspannt Ohne Zeitdruck',
            en: '3 timing modes: Official IHK (90/60 min), Compact Mock, or Untimed Practice',
          },
          {
            de: 'Voll-Mix: Auswahl, Rechenfelder, Operator-Kurztexte plus echte VLSM-, SQL-, CPM- & Firewall-Aufgaben',
            en: 'Full mix: choice, math inputs, short essays plus live VLSM, SQL, CPM & Firewall cases',
          },
          {
            de: 'Vollbild-Fokusmodus mit Fragen-Navigator, Abgabe-Warnung, 100-Punkte-Gutachten & AO-2020 Notenrechner',
            en: 'Distraction-free focus room with navigator, pre-submit check, 100-pt audit report & AO 2020 calculator',
          },
        ],
        ctaLabel: { de: 'Zum IHK Prüfungssimulator', en: 'Open IHK Exam Simulator' },
        ctaView: 'game-exam-simulator',
      },
      {
        id: 'lessons',
        num: '02',
        label: { de: 'Unterricht', en: 'Classroom' },
        where: {
          de: 'Links unter „Training“ → „Unterricht“ (startet immer auf „Alle“, filterbar nach Stufe & LF1–LF12a)',
          en: 'Left sidebar under Training → Classroom (opens on All, filterable by stage & LF1–LF12a)',
        },
        headline: {
          de: `${CLASSROOM_LESSON_COUNT} Lektionen — erst kinderleicht, dann richtig tief`,
          en: `${CLASSROOM_LESSON_COUNT} Lessons — Super Simple First, Deep Tech Second`,
        },
        funnyIntro: {
          de: 'Kein trockenes Fachchinesisch zum Einschlafen! Jede Lektion erklärt dir das Thema erst so einfach, dass selbst ein 8-Jähriger nickt — und geht danach tief ins echte IHK-Fachwissen.',
          en: 'No dry wall-of-text lectures! Every lesson explains the concept simply enough for an 8-year-old first, then dives deep into exam-grade FISI details.',
        },
        fipsQuote: {
          de: 'Wenn dir VLAN-Tagging mal wieder wie Zauberei vorkommt: Erst „Einfach erklärt“ lesen, dann schlau tun — klappt immer!',
          en: 'Whenever VLAN tagging feels like wizardry: read the simple explanation first, then flex your new skills!',
        },
        mood: 'happy',
        highlights: [
          {
            de: '„Einfach erklärt“ mit Alltags-Beispielen + ausführliches Fachwissen wie in der Berufsschule',
            en: 'Simple everyday analogies + detailed vocational-school level technical deep dives',
          },
          {
            de: 'Direkte Wikipedia-Links zum Weiterlesen & interaktive Mini-Labs zum Ausprobieren',
            en: 'Curated Wikipedia links for deeper reading & interactive hands-on mini-labs',
          },
          {
            de: 'Kurzer Verständnis-Check am Ende jeder Einheit — speichert deinen Fortschritt automatisch',
            en: 'Quick understanding check at the end of every unit with automatic progress tracking',
          },
        ],
        ctaLabel: { de: 'Unterricht öffnen', en: 'Open Classroom' },
        ctaView: 'lessons',
      },
      {
        id: 'training',
        num: '03',
        label: { de: 'Training & IT-Mathe', en: 'Training & IT Math' },
        where: {
          de: 'Links unter „Training“ → „Trainings-Modi“ (inkl. IT-Mathe direkt über Subnetting Studio) sowie „Fehler-Tresor“',
          en: 'Left sidebar under Training → Training Modes (incl. IT Math right above Subnetting Studio) and Mistake Vault',
        },
        headline: {
          de: 'Muckibude fürs FISI-Gehirn (und der gnädige Fehler-Tresor)',
          en: 'The FISI Brain Gym (Plus the Forgiving Mistake Vault)',
        },
        funnyIntro: {
          de: 'Hier wird Stoff aus dem Unterricht bombenfest im Langzeitgedächtnis verankert: mit Rapid Quiz, 156 Blitz-Karten, Incident-Terminal, IT-Mathe, Subnetting, RAID & Binär — und ohne schlechtes Gewissen bei Fehlern.',
          en: 'Lock in everything you learned with Rapid Quiz, 156 SM-2 flashcards, CLI incident tickets, IT Math, subnetting, RAID & binary — with zero guilt when you miss one.',
        },
        fipsQuote: {
          de: 'Fehler landen automatisch im Fehler-Tresor wie einzelne Socken in der Waschmaschine — aber 2× richtig gelöst und sie sind für immer raus!',
          en: 'Missed questions land in the Mistake Vault automatically — nail them twice and they are freed forever!',
        },
        mood: 'happy',
        highlights: [
          {
            de: 'Trainings-Modi: Rapid Quiz, 156 SM-2 Blitz-Karten, Incident-Terminal, OSI & Ports, Wochen-Boss',
            en: 'Training modes: Rapid Quiz, 156 SM-2 flashcards, Incident Terminal, OSI & Ports, Weekly Boss',
          },
          {
            de: 'IT-Mathe: Subnetting, VLSM, RAID, USV, SQL, CPM & Firewall getrennt von Theorie',
            en: 'IT Math: Subnetting, VLSM, RAID, UPS, SQL, CPM & Firewall separated from theory',
          },
          {
            de: 'Fehler-Tresor: Merkt sich automatisch jede Wissenslücke und lässt dich gezielt nachbessern',
            en: 'Mistake Vault: Automatically tracks weak spots so you can drill only what needs work',
          },
        ],
        ctaLabel: { de: 'Trainings-Modi öffnen', en: 'Open Training Hub' },
        ctaView: 'game-hub',
        secondaryCta: {
          label: { de: 'Zu IT-Mathe', en: 'Open IT Math' },
          view: 'calc-lab',
        },
      },
      {
        id: 'arcade',
        num: '04',
        label: { de: 'Games Arcade', en: 'Games Arcade' },
        where: {
          de: 'Links unter „Spiele“ → „Games Arcade“ (die Zahl daneben zeigt dir immer alle 6 Spiele!)',
          en: 'Left sidebar under Games → Games Arcade (the counter always shows all 6 live games!)',
        },
        headline: {
          de: `${ARCADE_GAMES.length} IT-Lernspiele — offiziell zocken mit gutem Gewissen`,
          en: `${ARCADE_GAMES.length} IT Arcade Games — Guilt-Free Study Gaming`,
        },
        funnyIntro: {
          de: 'Wer sagt, dass IT-Lernen bierernst sein muss? Schieß Port-Drohnen ab, füttere eine CIDR-Schlange, koch SQL-Menüs oder bau ein OSI-Cookie-Imperium — jedes Spiel trainiert echten IHK-Stoff!',
          en: 'Who says exam prep has to be boring? Blast port drones, steer a CIDR snake, cook SQL orders, or grow an OSI cookie empire — every game drills real exam topics!',
        },
        fipsQuote: {
          de: '„Ich lerne gerade fürs OSI-Modell!“ — klingt total seriös, während dein Cookie-Clicker Millionen Bytes pro Sekunde druckt.',
          en: '"I am studying the OSI model!" — sounds super serious while your Cookie Clicker prints millions of bytes per second.',
        },
        mood: 'celebrate',
        highlights: [
          {
            de: 'Entspannt zocken: OSI Cookie Clicker & SQL Kitchen (ohne Zeitdruck, perfekt zum Abschalten)',
            en: 'Relaxed play: OSI Cookie Clicker & SQL Kitchen (no timer, perfect for unwinding)',
          },
          {
            de: 'Action-Arcade: Port Invaders, Subnet Snake, Binary Drop & Packet Breakout mit Highscores',
            en: 'Action arcade: Port Invaders, Subnet Snake, Binary Drop & Packet Breakout with highscores',
          },
          {
            de: 'Alle Spiele geben XP für deinen Rang und merken sich deine persönlichen Rekorde lokal',
            en: 'Every game awards XP toward your rank and saves your personal bests locally',
          },
        ],
        ctaLabel: { de: 'Ab in die Games Arcade', en: 'Enter Games Arcade' },
        ctaView: 'arcade-hub',
      },
      {
        id: 'tools',
        num: '05',
        label: { de: 'Spickzettel & Kopf frei', en: 'Cheat Sheets & Mindset' },
        where: {
          de: 'Links unter „Nachschlagen“ (Spickzettel & Auswertung) sowie unter „Training“ → „Affirmationen“',
          en: 'Left sidebar under Reference (Cheat Sheets & Analytics) and Training → Affirmations',
        },
        headline: {
          de: 'Legales Spicken, Lern-Statistiken & Erste Hilfe bei Prüfungsstress',
          en: 'Legal Cheat Sheets, Learning Analytics & Exam Calm',
        },
        funnyIntro: {
          de: 'Kurz vergessen, welcher Port IMAP war oder wie RAID 5 rechnet? Schau in die 21 durchsuchbaren Spickzettel. Und wenn die Birne brummt, warten Atemübungen & Zuspruch bei den Affirmationen.',
          en: 'Forgot which port IMAP uses or how RAID 5 scales? Open 21 searchable cheat sheets. And when stress spikes, unwind with guided breathing in Affirmations.',
        },
        fipsQuote: {
          de: 'Hier darfst du offiziell spicken — ich petze nicht! Und bei den Affirmationen atmen wir zusammen kurz allen Prüfungsstress weg.',
          en: 'Peeking at cheat sheets is 100% legal here — I will not snitch! And in Affirmations we breathe away exam stress together.',
        },
        mood: 'calm',
        highlights: [
          {
            de: 'Spickzettel: 21 knackige Tabellen zu CIDR, Ports, RAID, Linux-Befehlen, SQL & BWL mit Blitzsuche',
            en: 'Cheat Sheets: 21 searchable tables for CIDR, ports, RAID, Linux CLI, SQL & business formulas',
          },
          {
            de: 'Auswertung: Dein Lern-Radar, Stärken/Schwächen pro Modul und persönliche IHK-Prognose',
            en: 'Analytics: Your skill radar, strengths/weaknesses per module, and IHK readiness forecast',
          },
          {
            de: 'Affirmationen: Ruhige Atem-Animation & motivierende Sprüche für entspannte Nerven vor der Prüfung',
            en: 'Affirmations: Calm breathing animation & encouraging reminders to steady your nerves',
          },
        ],
        ctaLabel: { de: 'Spickzettel ansehen', en: 'Open Cheat Sheets' },
        ctaView: 'cheat-sheets',
        secondaryCta: {
          label: { de: 'Zur Auswertung', en: 'View Analytics' },
          view: 'analytics',
        },
      },
      {
        id: 'studio',
        num: '06',
        label: { de: 'Leiste oben & Extras', en: 'Top Bar & Extras' },
        where: {
          de: 'Immer griffbereit in der oberen Leiste + unten links unter „System“ (Auszeichnungen & Einstellungen)',
          en: 'Always within reach in the top bar + bottom-left under System (Achievements & Settings)',
        },
        headline: {
          de: 'Mach’s dir gemütlich: Lo-Fi Beats, 12 Farbdesigns & dein Profil',
          en: 'Make It Cozy: Lo-Fi Beats, 12 Color Themes & Your Profile',
        },
        funnyIntro: {
          de: 'Lernen macht doppelt so viel Spaß, wenn die Umgebung stimmt: Oben stellst du AP1/AP2 ein, wirfst ruhige Lo-Fi Musik an, wechselst zwischen Hell/Dunkel und suchst dir dein Lieblings-Farbdesign aus.',
          en: 'Studying is twice as pleasant when the vibe is right: switch AP1/AP2 focus, turn on Lo-Fi beats, toggle light/dark mode, and pick your favorite accent theme.',
        },
        fipsQuote: {
          de: 'Oben rechts wohnt die gute Stimmung: Lo-Fi Radio an, Lieblingsfarbe drauf — schon rechnet sich ein /26-Subnetz fast wie von allein!',
          en: 'Good vibes live in the top right: turn on Lo-Fi radio, pick your favorite color — and /26 subnets practically solve themselves!',
        },
        mood: 'wave',
        highlights: [
          {
            de: 'Fokus-Schalter oben: Wechsle jederzeit zwischen Alle, AP1 (20 %) und AP2 (80 %)',
            en: 'Top focus toggle: Switch anytime between All, AP1 (20%), and AP2 (80%)',
          },
          {
            de: 'Lo-Fi Radio & Design-Menü oben rechts: 3 entspannte Musik-Kanäle, Hell/Dunkel & 12 Themes',
            en: 'Lo-Fi Radio & Theme menu top-right: 3 calm study channels, light/dark mode & 12 themes',
          },
          {
            de: 'Einstellungen & Backup: Alles bleibt 100 % lokal im Browser — exportiere deinen Spielstand als Datei',
            en: 'Settings & Backup: Everything stays 100% local in your browser — export your save anytime',
          },
        ],
        ctaLabel: { de: 'Einstellungen öffnen', en: 'Open Settings' },
        ctaView: 'settings',
        secondaryCta: {
          label: { de: 'Auszeichnungen', en: 'Achievements' },
          view: 'achievements',
        },
      },
    ],
    []
  );

  const currentStation =
    stations.find((s) => s.id === activeStation) ?? stations[0];

  const activeMood: BuddyMood =
    customJokeIdx !== null ? fipsJokes[customJokeIdx].mood : currentStation.mood;

  const activeSpeech =
    customJokeIdx !== null
      ? language === 'de'
        ? fipsJokes[customJokeIdx].de
        : fipsJokes[customJokeIdx].en
      : language === 'de'
        ? currentStation.fipsQuote.de
        : currentStation.fipsQuote.en;

  const handlePetFips = () => {
    setPetCount((c) => c + 1);
    setCustomJokeIdx((prev) => (prev === null ? 0 : (prev + 1) % fipsJokes.length));
  };

  const handleSelectStation = (id: TourStationId) => {
    audioEngine.playClick();
    setCustomJokeIdx(null);
    setActiveStation(id);
  };

  const rhythmSteps = [
    {
      num: '01',
      title: language === 'de' ? 'Erst verstehen' : 'Understand First',
      desc:
        language === 'de'
          ? 'Kurz im Unterricht „Einfach erklärt“ lesen — kein Knoten mehr im Kopf.'
          : 'Read the simple explanation in Classroom first — zero brain knots.',
      view: 'lessons' as AppView,
      icon: GraduationCap,
      accent: '#10B981',
    },
    {
      num: '02',
      title: language === 'de' ? 'Spielerisch festigen' : 'Play & Reinforce',
      desc:
        language === 'de'
          ? 'Eine Runde Quiz, Blitz-Karten oder ein Arcade-Spiel zwischendurch.'
          : 'Play a round of Rapid Quiz, flashcards, or an IT arcade game.',
      view: 'arcade-hub' as AppView,
      icon: Joystick,
      accent: '#8B5CF6',
    },
    {
      num: '03',
      title: language === 'de' ? 'Echt prüfen lassen' : 'Test for Real',
      desc:
        language === 'de'
          ? 'Im IHK Prüfungssimulator 100 Punkte knacken & Lücken direkt schließen.'
          : 'Crack 100 points in the IHK Exam Simulator and close any gaps.',
      view: 'game-exam-simulator' as AppView,
      icon: ClipboardCheck,
      accent: 'var(--accent-primary)',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-12" data-testid="guide-view">
      {/* ZONE 1: CHARMING INTERACTIVE HERO WITH FIPS THE FOX */}
      <section className="surface-card rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
              {language === 'de'
                ? 'Willkommens-Tour · IT-33 FISI Lernzentrale'
                : 'Welcome Tour · IT-33 FISI Study Hub'}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 text-balance">
              {userName
                ? language === 'de'
                  ? `Willkommen an Bord, ${userName}! So tickt diese Seite`
                  : `Welcome aboard, ${userName}! How this app works`
                : language === 'de'
                  ? 'Willkommen an Bord! So tickt deine FISI-Lernzentrale'
                  : 'Welcome aboard! How your FISI study hub works'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                launchGame('game-exam-simulator', {
                  examPresetId: undefined,
                  examTab: 'exams',
                });
              }}
              className="btn-accent px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4 shrink-0" />
              <span>
                {language === 'de' ? 'IHK Prüfungssimulator' : 'IHK Exam Simulator'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                setActiveView('arcade-hub');
              }}
              className="btn-secondary px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Joystick className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
              <span>{language === 'de' ? 'Games Arcade' : 'Games Arcade'}</span>
            </button>
          </div>
        </div>

        <GuideMascotStage
          language={language}
          mood={activeMood}
          speech={activeSpeech}
          speechKey={customJokeIdx !== null ? `joke-${customJokeIdx}-${petCount}` : `st-${activeStation}`}
          petCount={petCount}
          onPetFips={handlePetFips}
        />
      </section>

      {/* ZONE 2: INTERACTIVE "WO FINDE ICH WAS?" SIDEBAR MAP TOUR */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-50">
            {language === 'de'
              ? 'Wo finde ich was? Fips’ interaktiver Rundgang'
              : 'Where is everything? Fips’ interactive tour'}
          </h2>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            {language === 'de'
              ? 'Klick eine Station an — Fips führt dich hin'
              : 'Click any stop — Fips shows you around'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Rail: Interactive Station Selector */}
          <div
            role="tablist"
            aria-label={language === 'de' ? 'Rundgang-Stationen' : 'Tour stations'}
            className="lg:col-span-5 surface-card rounded-2xl p-2.5 flex flex-col gap-1"
          >
            {stations.map((st) => {
              const active = st.id === activeStation;
              return (
                <button
                  key={st.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`guide-station-${st.id}`}
                  onClick={() => handleSelectStation(st.id)}
                  className={`w-full px-3.5 py-3 rounded-xl text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[color:var(--accent-soft)] text-slate-900 dark:text-slate-50 font-bold'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100/70 dark:hover:bg-white/[0.04] hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span
                      className="font-mono text-xs font-bold tabular-nums shrink-0"
                      style={active ? { color: 'var(--accent-primary)' } : undefined}
                    >
                      {st.num}
                    </span>
                    <span className="text-sm truncate">
                      {language === 'de' ? st.label.de : st.label.en}
                    </span>
                  </span>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                      active ? 'translate-x-0.5' : 'opacity-40'
                    }`}
                    style={active ? { color: 'var(--accent-primary)' } : undefined}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Stage: Animated Station Detail Card */}
          <div className="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStation.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5 flex-1 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <StationAnimatedBadge station={currentStation.id} />
                    <div className="min-w-0 space-y-1">
                      <div className="inline-flex items-start gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <MapPin
                          className="w-3.5 h-3.5 shrink-0 mt-0.5"
                          style={{ color: 'var(--accent-primary)' }}
                        />
                        <span>
                          {language === 'de'
                            ? currentStation.where.de
                            : currentStation.where.en}
                        </span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-50 leading-snug text-balance">
                        {language === 'de'
                          ? currentStation.headline.de
                          : currentStation.headline.en}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {language === 'de'
                      ? currentStation.funnyIntro.de
                      : currentStation.funnyIntro.en}
                  </p>

                  <ul className="space-y-2 pt-1">
                    {currentStation.highlights.map((hl, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed"
                      >
                        <Sparkles
                          className="w-3.5 h-3.5 shrink-0 mt-0.5"
                          style={{ color: 'var(--accent-primary)' }}
                        />
                        <span>{language === 'de' ? hl.de : hl.en}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200/80 dark:border-white/[0.08]">
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playClick();
                      if (currentStation.ctaView === 'game-exam-simulator') {
                        launchGame('game-exam-simulator', {
                          examPresetId: undefined,
                          examTab: 'exams',
                        });
                      } else {
                        setActiveView(currentStation.ctaView);
                      }
                    }}
                    className="btn-accent px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    <span>
                      {language === 'de'
                        ? currentStation.ctaLabel.de
                        : currentStation.ctaLabel.en}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {currentStation.secondaryCta && (
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playClick();
                        setActiveView(currentStation.secondaryCta!.view);
                      }}
                      className="btn-secondary px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      <span>
                        {language === 'de'
                          ? currentStation.secondaryCta.label.de
                          : currentStation.secondaryCta.label.en}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ZONE 3: ALL 6 ARCADE GAMES AT A GLANCE (PLAYFUL MINI-CARDS) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <div className="space-y-0.5">
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-50">
              {language === 'de'
                ? 'Lernen getarnt als Zocken: Unsere 6 Games Arcade Spiele'
                : 'Learning Disguised as Gaming: Our 6 Arcade Games'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {language === 'de'
                ? 'Klick direkt auf ein Spiel, um sofort loszulegen — Highscores & XP inklusive.'
                : 'Click any game to jump straight in — highscores & XP included.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setActiveView('arcade-hub');
            }}
            className="text-xs font-semibold hover:underline inline-flex items-center gap-1 self-start cursor-pointer whitespace-nowrap"
            style={{ color: 'var(--accent-primary)' }}
          >
            <span>{language === 'de' ? 'Alle in der Spielhalle' : 'Open Arcade Hub'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ARCADE_GAMES.map((game, idx) => {
            const pitch = ARCADE_FUN_PITCH[game.id];
            const Icon = pitch.icon;
            return (
              <motion.button
                key={game.id}
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => {
                  audioEngine.playClick();
                  setActiveView(game.view);
                }}
                className="group surface-card rounded-2xl p-5 text-left flex flex-col justify-between gap-4 hover:border-slate-300 dark:hover:border-white/[0.18] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <motion.span
                      animate={{
                        y: [0, -2.5, 0],
                        rotate: idx % 2 === 0 ? [-2, 2, -2] : [2, -2, 2],
                      }}
                      transition={{
                        duration: 2.8 + (idx % 3) * 0.4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: `${game.accentHex}18`,
                        color: game.accentHex,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      {game.num} · {language === 'de' ? pitch.learns.de : pitch.learns.en}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-50 group-hover:text-[color:var(--accent-primary)] transition-colors">
                      {language === 'de' ? game.title.de : game.title.en}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {language === 'de' ? pitch.de : pitch.en}
                    </p>
                  </div>
                </div>

                <div
                  className="inline-flex items-center gap-1 text-xs font-semibold pt-2 border-t border-slate-200/70 dark:border-white/[0.06]"
                  style={{ color: game.accentHex }}
                >
                  <span>{language === 'de' ? 'Jetzt spielen' : 'Play now'}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* ZONE 4: FIPS' 3-STEP GOLDEN STUDY ROUTINE + QUICK CHEAT FOOTER */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-50">
            {language === 'de'
              ? 'Fips’ 3-Schritte-Geheimplan für die IHK-Prüfung'
              : 'Fips’ 3-Step Secret Plan for Exam Day'}
          </h2>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
            AP1 (20 %) · AP2 (80 %) · {state.profile.xp.toLocaleString()} XP
          </span>
        </div>

        <div className="surface-card rounded-2xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200/80 dark:divide-white/[0.07] overflow-hidden">
          {rhythmSteps.map((step) => {
            const Icon = step.icon;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  if (step.view === 'game-exam-simulator') {
                    launchGame('game-exam-simulator', {
                      examPresetId: undefined,
                      examTab: 'exams',
                    });
                  } else {
                    setActiveView(step.view);
                  }
                }}
                className="group p-5 sm:p-6 text-left hover:bg-[color:var(--bg-row-hover)] transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold" style={{ color: step.accent }}>
                    {language === 'de' ? `Schritt ${step.num}` : `Step ${step.num}`}
                  </span>
                  <Icon className="w-4 h-4" style={{ color: step.accent }} />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-50 group-hover:text-[color:var(--accent-primary)] transition-colors">
                    {step.title}
                  </h3>
                  <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:translate-x-0.5 transition-transform" />
                </div>
                <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                  {step.desc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Clean Unboxed Quick-Facts Strip */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-xs text-slate-500 dark:text-slate-400">
          <button
            type="button"
            onClick={() => setActiveView('mistake-vault')}
            className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
            <span>
              {language === 'de'
                ? 'Fehler-Tresor: 2× richtig = dauerhaft erledigt'
                : 'Mistake Vault: 2× correct = cleared'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveView('calc-lab')}
            className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
          >
            <Calculator className="w-3.5 h-3.5 text-amber-500" />
            <span>
              {language === 'de'
                ? 'FISI-Taschenrechner in IT-Mathe & Prüfungssimulator'
                : 'FISI calculator in IT Math & Exam Simulator'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveView('cheat-sheets')}
            className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
            <span>
              {language === 'de' ? '21 durchsuchbare Spickzettel' : '21 searchable cheat sheets'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveView('affirmations')}
            className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
          >
            <Flower2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>
              {language === 'de' ? 'Atempause bei den Affirmationen' : 'Breathing break in Affirmations'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveView('analytics')}
            className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
          >
            <Activity className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
            <span>
              {language === 'de' ? 'Live-Fortschritt in der Auswertung' : 'Live progress in Analytics'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveView('settings')}
            className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
          >
            <Radio className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
            <span>
              {language === 'de'
                ? 'Lo-Fi Radio, 12 Themes & lokales Backup'
                : 'Lo-Fi radio, 12 themes & local backup'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveView('game-hub')}
            className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
          >
            <Gamepad2 className="w-3.5 h-3.5 text-amber-500" />
            <span>
              {language === 'de' ? 'Alle Trainingsmodi im Überblick' : 'All training modes'}
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}
