import type { LocalizedText } from './core';
import type { ExamPart, ModuleId } from './curriculum';

export type GameModeId =
  | 'rapid-quiz'
  | 'subnet-blitz'
  | 'osi-port'
  | 'raid-architect'
  | 'incident-terminal'
  | 'flashcard-forge'
  | 'binary-hex'
  | 'exam-simulator';

export interface GameSession {
  mode: GameModeId;
  startedAt: number;
  score: number;
  correctCount: number;
  totalCount: number;
  xpEarned: number;
  creditsEarned: number;
}

export interface SubnetProblem {
  id: string;
  ip: string;
  cidr: number;
  subnetMask: string;
  networkAddress: string;
  broadcastAddress: string;
  firstUsableHost: string;
  lastUsableHost: string;
  totalUsableHosts: number;
  ipBinary: string;
  maskBinary: string;
  networkBinary: string;
  difficulty: 1 | 2 | 3;
}

export type RaidScenarioType = 'raid' | 'backup' | 'ups';

export interface RaidScenario {
  id: string;
  type: RaidScenarioType;
  prompt: LocalizedText;
  // RAID fields
  requiredCapacityTb?: number;
  driveSizeTb?: number;
  faultTolerance?: number; // 0, 1, 2
  performancePriority?: boolean;
  optimalRaidLevel?: 'RAID 0' | 'RAID 1' | 'RAID 5' | 'RAID 6' | 'RAID 10';
  minDrives?: number;
  usableCapacityTb?: number;
  // Backup fields
  backupStrategy?: 'Full' | 'Incremental' | 'Differential';
  baseDataGb?: number;
  dailyChangeGb?: number;
  days?: number;
  totalBackupStorageGb?: number;
  restoreChainCount?: number;
  // UPS & Power fields
  loadWatts?: number;
  batteryWh?: number;
  efficiency?: number;
  kwhPriceEur?: number;
  upsRuntimeMinutes?: number;
  annualCostEur?: number;
  explanation: LocalizedText;
}

export interface CliCommandOutput {
  command: string;
  output: string;
  isKeyClue?: boolean;
}

export interface CliIncident {
  id: string;
  ticketNumber: string;
  moduleId: ModuleId;
  examPart: ExamPart;
  severity: 'P1' | 'P2' | 'P3';
  hostname: string;
  title: LocalizedText;
  ticketDescription: LocalizedText;
  commands: CliCommandOutput[];
  rootCauseOptions: LocalizedText[];
  correctRootCauseIndex: number;
  fixCommandOptions: string[];
  correctFixCommandIndex: number;
  explanation: LocalizedText;
}

export type OsiTransportType = 'TCP' | 'UDP' | 'TCP/UDP' | 'NONE';

export type OsiEntryCategory =
  | 'web-transfer'
  | 'mail-directory'
  | 'network-services'
  | 'remote-vpn-db'
  | 'infra-layers';

export type OsiSecurityKind = 'encrypted' | 'cleartext' | 'infrastructure';

export type OsiFocusFilter =
  | 'all'
  | 'ihk-core'
  | 'security-pairs'
  | 'infra-l1-l4'
  | 'ports-only';

export type OsiTrainingMode = 'matrix' | 'profile' | 'tower' | 'quick';

export interface OsiLayerProfile {
  layer: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  shortCode: string; // e.g. 'L7'
  name: LocalizedText;
  englishTechName: string;
  pdu: LocalizedText;
  addressing: LocalizedText;
  devices: LocalizedText[];
  summary: LocalizedText;
  simpleAnalogy: LocalizedText;
  encapsulationTag: LocalizedText;
  mnemonicWord: LocalizedText;
  ihkFocus: LocalizedText;
}

export interface OsiPortEntry {
  id: string;
  protocol: string;
  fullName: LocalizedText;
  port: string; // legacy display string, e.g., "443 (TCP)" or "Kein Port (L3)"
  portNumber: string; // clean port only, e.g., "443", "20 / 21", "Kein Port"
  transport: OsiTransportType;
  osiLayer: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  osiLabel: LocalizedText;
  category: OsiEntryCategory;
  security: OsiSecurityKind;
  ihkCore: boolean;
  pairedProtocolId?: string;
  description: LocalizedText;
  ihkTip: LocalizedText;
}

export type OsiTowerCardKind = 'protocol' | 'device' | 'pdu' | 'addressing';

export interface OsiTowerItem {
  id: string;
  kind: OsiTowerCardKind;
  label: LocalizedText;
  subtitle: LocalizedText;
  osiLayer: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  explanation: LocalizedText;
}

export type ExamTimingMode = 'official' | 'compact' | 'relaxed';

export interface ExamPreset {
  id: 'quick' | 'ap1' | 'ap2_part1' | 'ap2_part2' | 'ap2_sys' | 'ap2_wiso';
  examPart: ExamPart;
  sectionId?: import('./core').ExamSectionId;
  shortTitle?: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  weightLabel: LocalizedText;
  questionCount: number;
  durationMinutes: number;
  officialDurationMinutes?: number;
  compactDurationMinutes?: number;
  modules: ModuleId[];
  embeddedCaseTasks?: number;
  isOfficialSection?: boolean;
}

export interface IhkGradeResult {
  points: number; // 0 - 100
  grade: number; // 1.0 - 6.0
  gradeInteger: 1 | 2 | 3 | 4 | 5 | 6;
  passed: boolean;
  label: LocalizedText;
}

export interface IhkOverallPassResult {
  weightedPoints: number;
  grade: IhkGradeResult;
  passed: boolean;
  sperrfachFailed: boolean;
  insufficientCount: number; // < 50 points
  unsatisfactoryCount: number; // < 30 points (Note 6)
  oralSupplementPossible: boolean;
  reasons: LocalizedText[];
}
