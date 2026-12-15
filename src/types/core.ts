export type Language = 'de' | 'en';

export type StudyTrack = 'ALL' | 'AP1' | 'AP2';

export type TaskKind = 'theory' | 'calculation';

export type TaskKindFilter = 'ALL' | 'THEORY' | 'CALCULATION';

export type ColorMode = 'light' | 'dark';

export type AccentColor =
  | 'obsidian'
  | 'gta6'
  | 'cyberpunk'
  | 'matrix'
  | 'neon'
  | 'crimson'
  | 'sakura'
  | 'solaris'
  | 'nordic'
  | 'emerald'
  | 'amethyst'
  | 'stealth';

export type LofiStationId = 'midnight-rhodes' | 'kyoto-rain' | 'vice-synthwave';

export type LocalizedText = {
  de: string;
  en: string;
};

export type AppView =
  | 'dashboard'
  | 'guide'
  | 'affirmations'
  | 'lessons'
  | 'game-hub'
  | 'calc-lab'
  | 'datacenter'
  | 'mistake-vault'
  | 'cheat-sheets'
  | 'analytics'
  | 'achievements'
  | 'settings'
  | 'game-rapid-quiz'
  | 'game-subnet-blitz'
  | 'game-osi-port'
  | 'game-raid-architect'
  | 'game-incident-terminal'
  | 'game-flashcard-forge'
  | 'game-binary-hex'
  | 'game-exam-simulator'
  | 'game-weekly-boss'
  | 'arcade-hub'
  | 'arcade-osi-clicker'
  | 'arcade-port-invaders'
  | 'arcade-subnet-snake'
  | 'arcade-binary-drop'
  | 'arcade-packet-breakout'
  | 'arcade-sql-kitchen'
  | 'arcade-bit-runner';

export type ArcadeGameId =
  | 'osi-clicker'
  | 'port-invaders'
  | 'subnet-snake'
  | 'binary-drop'
  | 'packet-breakout'
  | 'sql-kitchen'
  | 'bit-runner';

export interface OsiClickerSaveState {
  bytes: number;
  totalBytes: number;
  runBytes?: number; // Bytes earned in current Overclock run (resets cleanly on Prestige)
  totalClicks: number;
  generators: Record<number, number>; // OSI Layer 1..7 -> owned count
  unlockedLayers: number[]; // OSI Layers unlocked via sorting challenges
  solvedChallenges: number;
  overclockLevel: number;
  overclockCores?: number; // Spendable prestige currency earned on Overclock
  prestigeNodes?: string[]; // Permanently unlocked Overclock skill-tree node IDs
  purchasedUpgrades: string[]; // Bought OSI power-up & gadget IDs
  unlockedAchievements?: string[]; // Unlocked OSI Clicker milestone achievement IDs
  incidentsResolved: number; // Solved comedy datacenter incidents
  bestCombo: number; // Peak click combo fever reached
  totalCrits?: number; // Lifetime critical / mega-critical strikes landed
  goldenCaught?: number; // Lifetime flying special packets caught
  skillsUsed?: number; // Lifetime active tactical skills triggered
  lastSavedAt: number; // Epoch ms for capped offline production
}

export interface ArcadeGameRecord {
  highScore: number;
  plays: number;
  bestMetric?: string;
  lastPlayedDate?: string;
}

export interface ArcadeState {
  records: Partial<Record<ArcadeGameId, ArcadeGameRecord>>;
  osiClicker: OsiClickerSaveState;
  totalXpEarned: number;
}

export type CaseTabId = 'cpm' | 'vlsm' | 'sql' | 'firewall' | 'troubleshooting' | 'cli' | 'rubric';

export interface ConceptStat {
  answered: number;
  correct: number;
}

export interface WeeklyBossRecord {
  scorePct: number;
  completedAt: string;
}

export type ExamSectionId = 'ap1' | 'ap2_part1' | 'ap2_part2' | 'ap2_wiso' | 'ap2_project';

export type TimeOfDaySlot = 'morning' | 'afternoon' | 'evening' | 'night';

export type AnalyticsTimeframe = '7d' | '30d' | 'all';

export type MinigameId =
  | 'rapid-quiz'
  | 'subnet-blitz'
  | 'osi-port'
  | 'raid-architect'
  | 'incident-terminal'
  | 'binary-hex'
  | 'flashcard-forge'
  | 'weekly-boss';

export interface TimeOfDayBucket {
  studySeconds: number;
  questionsAnswered: number;
  questionsCorrect: number;
}

export interface DailyActivityEntry {
  studySeconds: number;
  questionsAnswered: number;
  questionsCorrect: number;
  flashcardsReviewed: number;
  lessonsCompleted: number;
  gamesPlayed: number;
  xpEarned: number;
  timeOfDay: Record<TimeOfDaySlot, TimeOfDayBucket>;
}

export interface ExamAttemptRecord {
  id: string;
  date: string; // YYYY-MM-DD
  sectionId: ExamSectionId | 'mixed';
  scorePct: number; // 0-100
  grade: number; // 1.0 - 6.0
  gradeInteger: number; // 1 - 6
  passed: boolean;
  questionsCount: number;
  correctCount: number;
  durationSec: number;
  moduleBreakdown: Partial<
    Record<import('./curriculum').ModuleId, { answered: number; correct: number }>
  >;
}

export interface MinigameStatRecord {
  sessions: number;
  totalAttempts: number;
  totalCorrect: number;
  bestScore: number;
  lastScore: number;
  totalDurationSec: number;
  lastPlayedDate: string;
  recentScores: number[];
}

export interface LearningTelemetry {
  mistakesAdded: number;
  mistakesResolved: number;
  highConfidenceCorrect: number;
  highConfidenceWrong: number;
  lowConfidenceCorrect: number;
  lowConfidenceWrong: number;
}

export interface LessonProgress {
  completed: boolean;
  bestCheckScore: number;
  maxCheckScore: number;
  completedAt: string;
}

export interface CaseStudyScore {
  bestPoints: number;
  maxPoints: number;
  attempts: number;
  lastPlayedDate: string;
}

export interface ProjectPhaseHours {
  analyse: number;
  planung: number;
  realisierung: number;
  test: number;
  doku: number;
}

export interface ProjectPlanDraft {
  title: string;
  companyContext: string;
  domain: 'network' | 'virtualization' | 'security' | 'storage' | 'automation' | 'workplace';
  hours: ProjectPhaseHours;
  checklist: Record<string, boolean>;
}

export type FachgespraechConfidence = 'solid' | 'review' | 'gap';
export type ReaderFontSize = 'normal' | 'large';

export interface UserProfile {
  displayName: string;
  xp: number;
  level: number;
  credits: number;
  streakDays: number;
  lastActiveDate: string; // YYYY-MM-DD
  totalQuestionsAnswered: number;
  totalCorrect: number;
  totalStudyMinutes: number;
  examTargetDate: string | null; // YYYY-MM-DD
  streakFreezesUsed: number;
  bestCombo: number;
  examsCompleted: number;
  incidentsSolved: number;
  subnetsSolved: number;
  binaryBestScore: number;
  perfectOsiRounds: number;
}

export interface Settings {
  language: Language;
  studyTrack: StudyTrack;
  masterVolume: number; // 0.0 - 1.0
  musicVolume: number;  // 0.0 - 1.0
  sfxVolume: number;    // 0.0 - 1.0
  musicEnabled: boolean;
  sfxEnabled: boolean;
  lofiStation: LofiStationId;
  keyboardShortcuts: boolean;
  accentColor: AccentColor;
  colorMode: ColorMode;
}

export interface RankDefinition {
  level: number;
  title: LocalizedText;
  minXp: number;
  code: string;
}

export interface DailyMission {
  id: string;
  type: 'answer_questions' | 'correct_streak' | 'review_flashcards' | 'solve_subnet' | 'solve_incident';
  title: LocalizedText;
  target: number;
  progress: number;
  claimed: boolean;
  rewardCredits: number;
  rewardXp: number;
}

export interface DailyMissionsState {
  date: string; // YYYY-MM-DD
  missions: DailyMission[];
}

export interface ToastNotification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'achievement' | 'levelup';
  title: string;
  message?: string;
}

export interface PersistedState {
  schemaVersion: number; // 3
  profile: UserProfile;
  sm2Cards: Record<string, import('./curriculum').SM2State>;
  moduleStats: Record<import('./curriculum').ModuleId, import('./curriculum').ModuleStat>;
  mistakeVault: string[];
  mistakeConsecutiveHits: Record<string, number>;
  datacenter: {
    ownedItems: string[];
    installedSlots: Record<number, string>; // starting U-position -> HardwareItem ID
  };
  dailyMissions: DailyMissionsState;
  unlockedAchievements: string[];
  activityHeatmap: Record<string, number>; // YYYY-MM-DD -> questions answered
  settings: Settings;
  // Schema v3 additions (100% offline localStorage)
  completedLessons: Record<string, LessonProgress>;
  caseStudyScores: Record<string, CaseStudyScore>;
  projectPlan: ProjectPlanDraft;
  fachgespraechRatings: Record<string, FachgespraechConfidence>;
  examSectionScores: Partial<Record<ExamSectionId, number>>;
  // Schema v4 additions (Unterricht bookmarks, reader accessibility, concept analytics, weekly boss & Unterricht 2.0 notes)
  lessonBookmarks: string[];
  readerFontSize: ReaderFontSize;
  conceptStats: Record<string, ConceptStat>;
  weeklyBossCleared: Record<string, WeeklyBossRecord>;
  lessonNotes: Record<string, string>;
  lessonObjectivesChecked: Record<string, number[]>;
  lessonInlineSolved: Record<string, string[]>;
  // Schema v5 additions (App-wide Telemetry & Leistungsanalyse 2.0)
  dailyActivity: Record<string, DailyActivityEntry>;
  examHistory: ExamAttemptRecord[];
  minigameStats: Partial<Record<MinigameId, MinigameStatRecord>>;
  learningTelemetry: LearningTelemetry;
  // Schema v6 additions (Games Arcade 10-game suite + OSI Cookie Clicker save)
  arcade: ArcadeState;
}

export interface AchievementDefinition {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  category: 'mastery' | 'streak' | 'games' | 'datacenter' | 'exam';
  rewardCredits: number;
  icon: string;
  evaluate: (state: PersistedState) => boolean;
}
