import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateNextSm2, createInitialSm2State, isLeechCard } from './sm2Engine';
import {
  buildFlashcardSessionQueue,
  computeDeckStats,
  FLASHCARD_DECKS,
  formatReviewInterval,
  resolveFlashcardSides,
} from './flashcardEngine';
import {
  solveSubnet,
  generateSubnetProblem,
  computeSubnetBlockInfo,
  solveSubnetSizing,
  generateSubnetSizingProblem,
  isValidIpv4,
} from './subnetGenerator';
import {
  computeRaidSizing,
  computeBackupCycle,
  computeUpsAndPower,
  evaluateRaidArraySurvival,
  computeDailyBackupSizes,
} from './raidPowerGenerator';
import {
  buildExamQuestionPool,
  evaluateIhkOverallPass,
  EXAM_PRESETS,
  gradeIhkPoints,
  scoreExamQuestionPartialCredit,
} from './examGrader';
import {
  buildExamBlueprint,
  evaluateExamBlueprint,
  getPresetDurationMinutes,
  gradeNumericTask,
  gradeShortTextTask,
  parseGermanNumber,
} from './examBlueprintEngine';
import {
  ALL_PARAMETRIC_NUMERIC_IDS,
  generateNumericTaskFromTemplate,
} from './examNumericGenerator';
import {
  getPresetPoolFreshnessStats,
  mergePresetRecentMemory,
  pickWithAntiRepeat,
} from './examAntiRepeat';
import {
  EXAM_NUMERIC_TASKS,
  EXAM_SHORT_TEXT_TASKS,
} from '../data/examRichTasks';
import {
  compressIpv6,
  executeSqlQuery,
  expandIpv6,
  gradeCpmSubmission,
  gradeFirewallRules,
  gradeNutzwertSubmission,
  gradeSqlQuery,
  gradeVlsmSubmission,
  solveCpmGraph,
  solveNutzwertanalyse,
  solveVlsmPlan,
  traceFirewallPacket,
  validateProjectProposal,
} from './caseStudyEngines';
import {
  CPM_SCENARIOS,
  FIREWALL_SCENARIOS,
  IHK_SQL_DB,
  NUTZWERT_EXAM_SCENARIOS,
  SQL_CASE_TASKS,
  VLSM_SCENARIOS,
} from '../data/caseStudies';
import { MICRO_LESSONS } from '../data/microLessons';
import { CLASSROOM_LESSON_COUNT } from '../data/classroomMeta';
import {
  CLASSROOM_LERNFELDER,
  CLASSROOM_LERNFELD_MAP,
  CLASSROOM_LESSONS,
  CLASSROOM_STAGES,
  CLASSROOM_SUBJECTS,
} from '../data/classroomLessons';
import {
  ATTACK_SCENARIOS,
  CODE_PROGRAMS,
  computeLongestPrefixMatch,
  DEFAULT_TOPOLOGY_CONFIG,
  evaluateFeynmanNote,
  filterWiresharkPackets,
  getPacketScenarioSteps,
  PACKET_SCENARIOS,
  ROUTING_TABLE_SAMPLE,
  simulateAttackDefense,
  simulateNetworkTraffic,
  UML_DIAGRAMS,
  WIRESHARK_CAPTURES,
} from './visualSimEngines';
import {
  computeChmodMatrix,
  computeCidrLabState,
  computeDeterministicHashHex,
  computeDownloadAndUnits,
  computeElectroCircuit,
  computeGermanBruttoNetto,
  computeRaidSimulation,
  computeWindowsEffectiveAccess,
} from './classroomLabEngines';
import {
  buildInterleavedQueue,
  computeAllModuleMastery,
  computeConceptWeaknesses,
  computeModuleMastery,
  computeTrackReadiness,
  examPartMatchesTrack,
  filterQuestionsByTaskKind,
  filterQuestionsByTrack,
  generateDailyStudyPlan,
  getQuestionTaskKind,
  getRelatedLessonIdForQuestion,
  isCalculationQuestion,
} from './masteryEngine';
import { evaluateMathExpression } from './mathEval';
import { ALL_QUESTIONS, CORE_FLASHCARDS } from '../data/allQuestions';
import { CLI_INCIDENTS } from '../data/cliIncidents';
import { CHEAT_SHEETS } from '../data/cheatSheets';
import {
  IHK_LEXIKON_ENTRIES,
  LEXIKON_BY_ID,
  LEXIKON_ALPHABET,
  LEXIKON_CATEGORIES,
  IHK_OLDENBURG_LERNFELDER,
  filterLexikonEntries,
} from '../data/ihkLexikon';
import { computeRackStats, findAvailableRackSlot } from '../config/hardwareCatalog';
import { THEME_LIST, normalizeThemeId } from '../config/theme';
import {
  LOFI_STATIONS,
  buildReverbImpulseSamples,
  buildSmoothRainSamples,
  normalizeLofiStationId,
} from './audioEngine';
import {
  createSignedSaveJson,
  MAX_IMPORT_JSON_BYTES,
  normalizeLoadedState,
  validateImportJson,
  validateImportJsonDetailed,
} from '../store/persistence';
import {
  evaluateCliCommand,
  evaluateRubricKeywords,
  evaluateTroubleshootingAttempt,
  gradePapTraceTable,
} from './practiceLabsEngine';
import {
  CLI_DRILLS,
  OPERATOR_RUBRIC_TASKS,
  PAP_TRACE_TASKS,
  TROUBLESHOOTING_SCENARIOS,
} from '../data/practiceLabsData';
import { QUESTIONS_FISI_PRO_EXPANSION } from '../data/questions_fisi_pro_expansion';
import { TRANSLATIONS } from '../i18n/translations';
import { getPersonalizedGreeting, sanitizeDisplayName } from './greetingEngine';
import {
  computeClassroomSubjectProgress,
  computeIhkForecast,
  computeMemoryHealth,
  computeMinigameOverview,
  computeTimeframeAnalytics,
  generatePsychologyCoach,
} from './analyticsEngine';
import {
  applyDailyActivityDelta,
  applyMinigameStatUpdate,
  getTimeOfDaySlot,
} from '../store/telemetryHelpers';
import { tokenizeTechText } from '../components/shared/RichTechText';
import {
  buildRapidQuizSessionQueue,
  buildTrueRandomQueue,
  computeOptionLengthBiasStats,
  shuffleQuestionOptions,
} from './quizRandomizer';
import {
  ALL_ARCADE_GAME_IDS,
  ARCADE_GAMES,
  createDefaultOsiClickerState,
  formatBytesCompact,
} from './arcadeCatalog';
import {
  BIT_RUNNER_BIOMES,
  BIT_RUNNER_POWERUPS,
  BIT_RUNNER_QUESTIONS,
  buildGateOptionSet,
  computeQuizMultiplier,
  computeRunnerSpeed,
  computeRunXp,
  computeTotalMultiplier,
  generateTrackWave,
  getBiomeForDistance,
  pickBitRunnerQuestion,
  pickRewardPowerUp,
} from './bitRunnerEngine';
import {
  BREAKOUT_POWER_QUIZZES,
  buildOverclockResetState,
  buildPortAmmoOptions,
  canPurchasePrestigeNode,
  canTriggerOverclock,
  canUnlockOsiLayer,
  computeBulkGeneratorPurchase,
  computeOfflineEarnings,
  computeOsiBaseBps,
  computeOsiClickPower,
  computeOsiStats,
  computePendingOverclockCores,
  evaluateOsiAchievements,
  generateBinaryDropTarget,
  getComboTier,
  getCoolantMultiplier,
  getEffectiveRunBytes,
  getOsiGeneratorCost,
  OSI_ACTIVE_SKILLS,
  OSI_CLICKER_ACHIEVEMENTS,
  OSI_COMEDY_TICKER,
  OSI_GENERATORS,
  OSI_INCIDENTS,
  OSI_PRESTIGE_NODES,
  OSI_SORT_CHALLENGES,
  OSI_UPGRADES,
  rollSpecialCometKind,
  pickPortDroneForWave,
  PORT_BOSS_ARCHETYPES,
  PORT_DRONES,
  PORT_POWERUPS,
  SQL_KITCHEN_ORDERS,
  SUBNET_SNAKE_CHALLENGES,
  buildBossShieldQueue,
  getPortInvadersRank,
  BREAKOUT_CAPSULES,
  BREAKOUT_CAPSULE_KINDS,
  BREAKOUT_LEVELS,
  createBreakoutLevel,
  findEmpBlastIndices,
  getBreakoutComboRank,
  SNAKE_ARENA_SECTORS,
  SNAKE_GRID_COLS,
  SNAKE_GRID_ROWS,
  SNAKE_POWERUPS,
  SNAKE_POWERUP_KINDS,
  getSectorForSolvedCount,
  getSubnetSnakeRank,
  pickSubnetSnakeChallenge,
  BINARY_DROP_POWERUPS,
  BIT_WEIGHTS,
  applyAutoBitForge,
  computeBowlWidth,
  decomposeToBits,
  formatBinary8,
  getBinaryDropRank,
  getMissingBitWeights,
  stepSelectedBitIndex,
  toggleBitAt,
} from './arcadeGameData';
import { OSI_LAYERS, OSI_PORT_MATRIX, OSI_TOWER_EXTRA_ITEMS } from '../data/osiPortMatrix';
import {
  filterOsiEntries,
  generateMatrixRound,
  generateProfileDetectiveDeck,
  generateQuickCheckDeck,
  generateTowerSorterDeck,
  searchPortExplorer,
  type MatrixVariantId,
} from './osiPortEngine';

test('SM-2 v2 engine differentiates Hard/Good/Easy, requeues on lapse, and detects Leech cards', () => {
  const baseDate = new Date('2026-12-10T12:00:00Z');
  const initial = createInitialSm2State('fc_test', baseDate);

  const step1 = calculateNextSm2(initial, 4, baseDate);
  assert.equal(step1.repetitions, 1);
  assert.equal(step1.interval, 1);

  const step2 = calculateNextSm2(step1, 4, baseDate);
  assert.equal(step2.repetitions, 2);
  assert.equal(step2.interval, 6);

  const step3Good = calculateNextSm2(step2, 4, baseDate);
  const step3Easy = calculateNextSm2(step2, 5, baseDate);
  const step3Hard = calculateNextSm2(step2, 3, baseDate);
  assert.equal(step3Good.repetitions, 3);
  assert.ok(step3Easy.interval > step3Good.interval, 'Easy should grant a longer interval than Good');
  assert.ok(step3Hard.interval < step3Good.interval, 'Hard should grant a shorter interval than Good');

  let lapsed = calculateNextSm2(step3Good, 0, baseDate);
  assert.equal(lapsed.repetitions, 0);
  assert.equal(lapsed.interval, 0);
  assert.equal(lapsed.requeueInSession, true);
  assert.equal(lapsed.lapses, 1);
  assert.ok(lapsed.easeFactor >= 1.3);
  assert.equal(isLeechCard(lapsed), false);

  // Trigger 3 more lapses to reach Leech threshold (4)
  lapsed = calculateNextSm2(lapsed, 0, baseDate);
  lapsed = calculateNextSm2(lapsed, 0, baseDate);
  lapsed = calculateNextSm2(lapsed, 0, baseDate);
  assert.equal(lapsed.lapses, 4);
  assert.equal(isLeechCard(lapsed), true);
});

test('Subnet solver accurately computes /26 and /27 network, broadcast, hosts, and count', () => {
  const s26 = solveSubnet('192.168.40.138', 26);
  assert.equal(s26.subnetMask, '255.255.255.192');
  assert.equal(s26.networkAddress, '192.168.40.128');
  assert.equal(s26.broadcastAddress, '192.168.40.191');
  assert.equal(s26.firstUsableHost, '192.168.40.129');
  assert.equal(s26.lastUsableHost, '192.168.40.190');
  assert.equal(s26.totalUsableHosts, 62);

  const generated = generateSubnetProblem(2, () => 0.42);
  assert.ok(generated.cidr >= 16 && generated.cidr <= 29);
  assert.ok(generated.totalUsableHosts >= 6);
});

test('RAID, Backup, and UPS math engines compute exact IHK values', () => {
  const raid6 = computeRaidSizing(12, 4, 2, false);
  assert.equal(raid6.optimalRaidLevel, 'RAID 6');
  assert.equal(raid6.minDrives, 5);
  assert.equal(raid6.usableCapacityTb, 12);

  const raid10 = computeRaidSizing(8, 4, 1, true);
  assert.equal(raid10.optimalRaidLevel, 'RAID 10');
  assert.equal(raid10.minDrives, 4);
  assert.equal(raid10.usableCapacityTb, 8);

  const diff = computeBackupCycle('Differential', 500, 50, 7);
  assert.equal(diff.totalBackupStorageGb, 1550);
  assert.equal(diff.restoreChainCount, 2);

  const inc = computeBackupCycle('Incremental', 500, 50, 7);
  assert.equal(inc.totalBackupStorageGb, 800);
  assert.equal(inc.restoreChainCount, 7);

  const ups = computeUpsAndPower(500, 600, 0.8, 0.35);
  assert.equal(ups.upsRuntimeMinutes, 58);
  assert.equal(ups.annualCostEur, 1533);
});

test('Official IHK 100-point grading brackets match specification', () => {
  assert.equal(gradeIhkPoints(96).gradeInteger, 1);
  assert.equal(gradeIhkPoints(92).passed, true);
  assert.equal(gradeIhkPoints(85).gradeInteger, 2);
  assert.equal(gradeIhkPoints(72).gradeInteger, 3);
  assert.equal(gradeIhkPoints(50).gradeInteger, 4);
  assert.equal(gradeIhkPoints(50).passed, true);
  assert.equal(gradeIhkPoints(49).gradeInteger, 5);
  assert.equal(gradeIhkPoints(49).passed, false);
  assert.equal(gradeIhkPoints(25).gradeInteger, 6);
});

test('Expanded FISI corpus integrity: 220+ unique bilingual questions, 60 flashcards, 30 incidents, 21 cheat sheets', () => {
  assert.ok(ALL_QUESTIONS.length >= 220, `Expected >=220 questions, got ${ALL_QUESTIONS.length}`);
  assert.ok(CORE_FLASHCARDS.length >= 60, `Expected >=60 flashcards, got ${CORE_FLASHCARDS.length}`);
  assert.ok(CLI_INCIDENTS.length >= 30, `Expected >=30 CLI incidents, got ${CLI_INCIDENTS.length}`);
  assert.ok(CHEAT_SHEETS.length >= 21, `Expected >=21 cheat sheets, got ${CHEAT_SHEETS.length}`);

  const ids = new Set<string>();
  for (const q of ALL_QUESTIONS) {
    assert.ok(!ids.has(q.id), `Duplicate question ID: ${q.id}`);
    ids.add(q.id);
    assert.ok(q.prompt.de.trim().length > 0 && q.prompt.en.trim().length > 0, `Empty prompt on ${q.id}`);
    assert.ok(q.explanation.de.trim().length > 0 && q.explanation.en.trim().length > 0, `Empty explanation on ${q.id}`);
    assert.ok(q.options.length >= 4, `Expected >=4 options on ${q.id}`);
    assert.ok(q.correctIndices.length >= 1, `Missing correctIndices on ${q.id}`);
    for (const idx of q.correctIndices) {
      assert.ok(idx >= 0 && idx < q.options.length, `Invalid correctIndex ${idx} on ${q.id}`);
    }
  }
});

test('Strict AP1 vs AP2 track filtering, readiness math, and exam pool isolation', () => {
  assert.equal(examPartMatchesTrack('AP1', 'AP1'), true);
  assert.equal(examPartMatchesTrack('AP1/AP2', 'AP1'), true);
  assert.equal(examPartMatchesTrack('AP2', 'AP1'), false);
  assert.equal(examPartMatchesTrack('AP1', 'AP2'), false);
  assert.equal(examPartMatchesTrack('AP2', 'AP2'), true);

  const ap1Questions = filterQuestionsByTrack(ALL_QUESTIONS, 'AP1');
  const ap2Questions = filterQuestionsByTrack(ALL_QUESTIONS, 'AP2');
  assert.ok(ap1Questions.length >= 60, `Expected >=60 AP1-applicable questions, got ${ap1Questions.length}`);
  assert.ok(ap2Questions.length >= 120, `Expected >=120 AP2-applicable questions, got ${ap2Questions.length}`);
  assert.ok(ap1Questions.every((q) => q.examPart !== 'AP2'));
  assert.ok(ap2Questions.every((q) => q.examPart !== 'AP1'));

  const ap1Preset = EXAM_PRESETS.find((p) => p.id === 'ap1')!;
  const ap2SysPreset = EXAM_PRESETS.find((p) => p.id === 'ap2_sys')!;
  const ap2WisoPreset = EXAM_PRESETS.find((p) => p.id === 'ap2_wiso')!;

  const ap1Pool = buildExamQuestionPool(ALL_QUESTIONS, ap1Preset);
  const ap2SysPool = buildExamQuestionPool(ALL_QUESTIONS, ap2SysPreset);
  const ap2WisoPool = buildExamQuestionPool(ALL_QUESTIONS, ap2WisoPreset);

  assert.ok(ap1Pool.length >= ap1Preset.questionCount);
  assert.ok(ap1Pool.every((q) => q.examPart !== 'AP2'));
  assert.ok(ap2SysPool.length >= ap2SysPreset.questionCount);
  assert.ok(ap2SysPool.every((q) => q.examPart !== 'AP1'));
  assert.ok(ap2WisoPool.length >= ap2WisoPreset.questionCount);
  assert.ok(ap2WisoPool.every((q) => q.examPart !== 'AP1'));
});

test('Mastery weighting, track-scoped interleaving queue, and datacenter rack slot allocator', () => {
  const m = computeModuleMastery(
    'M1',
    { answered: 10, correct: 8, avgResponseTimeMs: 1200, answeredQuestionIds: ['a', 'b', 'c', 'd', 'e'] },
    10
  );
  // Accuracy 80 * 0.6 = 48; Coverage 50 * 0.4 = 20 -> 68%
  assert.equal(m.masteryPct, 68);

  const stats = {
    M1: {
      answered: 10,
      correct: 9,
      avgResponseTimeMs: 1000,
      answeredQuestionIds: ALL_QUESTIONS.filter((q) => q.moduleId === 'M1').map((q) => q.id),
    },
    M2: { answered: 0, correct: 0, avgResponseTimeMs: 0, answeredQuestionIds: [] },
    M3: { answered: 0, correct: 0, avgResponseTimeMs: 0, answeredQuestionIds: [] },
    M4: { answered: 10, correct: 9, avgResponseTimeMs: 1000, answeredQuestionIds: [] },
    M5: { answered: 10, correct: 9, avgResponseTimeMs: 1000, answeredQuestionIds: [] },
    M6: { answered: 10, correct: 9, avgResponseTimeMs: 1000, answeredQuestionIds: [] },
    M7: { answered: 10, correct: 9, avgResponseTimeMs: 1000, answeredQuestionIds: [] },
    M8: { answered: 10, correct: 9, avgResponseTimeMs: 1000, answeredQuestionIds: [] },
  };
  const q = buildInterleavedQueue(ALL_QUESTIONS, stats, ['m6_q1'], {}, 10, () => 0.3, 'AP1');
  assert.equal(q.length, 10);
  assert.ok(q.every((item) => item.examPart !== 'AP2'));

  const ap1Readiness = computeTrackReadiness(stats, ALL_QUESTIONS, 'AP1');
  assert.ok(ap1Readiness.readinessPct > 0 && ap1Readiness.readinessPct <= 100);

  const slot = findAvailableRackSlot({ 24: 'hw_patch_panel' }, 2);
  assert.equal(slot, 22);
  const rackStats = computeRackStats({ 24: 'hw_patch_panel', 22: 'hw_basic_ups' });
  assert.equal(rackStats.usedUnits, 3);
  assert.equal(rackStats.streakFreezeCapacity, 1);
});

test('12 themes, 3 Lo-Fi radio stations, legacy migration, and Lernzentrale IT-33 branding', () => {
  assert.ok(THEME_LIST.length >= 12, `Expected >=12 themes, got ${THEME_LIST.length}`);
  const themeIds = new Set(THEME_LIST.map((t) => t.id));
  for (const required of ['obsidian', 'gta6', 'cyberpunk', 'matrix', 'neon']) {
    assert.ok(themeIds.has(required as never), `Missing required theme: ${required}`);
  }
  assert.equal(normalizeThemeId('cyan'), 'obsidian');
  assert.equal(normalizeThemeId('amber'), 'solaris');
  assert.equal(normalizeThemeId('violet'), 'amethyst');
  assert.equal(normalizeThemeId('gta6'), 'gta6');
  assert.equal(normalizeThemeId('unknown-style'), 'obsidian');

  assert.equal(LOFI_STATIONS.length, 3);
  assert.equal(new Set(LOFI_STATIONS.map((s) => s.id)).size, 3);
  for (const station of LOFI_STATIONS) {
    assert.ok(station.bpm >= 60 && station.bpm <= 100);
    assert.ok(station.vibe.de.length > 0 && station.vibe.en.length > 0);
  }
  assert.equal(normalizeLofiStationId('kyoto-rain'), 'kyoto-rain');
  assert.equal(normalizeLofiStationId('bad-station'), 'midnight-rhodes');

  const migrated = normalizeLoadedState({
    schemaVersion: 2,
    settings: { accentColor: 'cyan' },
  });
  assert.equal(migrated.settings.accentColor, 'obsidian');
  assert.equal(migrated.settings.lofiStation, 'midnight-rhodes');

  assert.equal(TRANSLATIONS.de.appTitle, 'Lernzentrale IT-33');
  assert.equal(TRANSLATIONS.en.appTitle, 'Lernzentrale IT-33');

  // Verify DSP buffers are finite, bounded, smoothly decaying, and seamless at loop boundary
  const sr = 22050;
  const ir = buildReverbImpulseSamples(sr * 2, sr, 2.0);
  let maxIr = 0;
  let headEnergy = 0;
  let tailEnergy = 0;
  for (let i = 0; i < ir.length; i++) {
    assert.ok(Number.isFinite(ir[i]));
    const abs = Math.abs(ir[i]);
    if (abs > maxIr) maxIr = abs;
    if (i > 400 && i < 4400) headEnergy += abs;
    if (i > ir.length - 4000) tailEnergy += abs;
  }
  assert.ok(maxIr > 0.01 && maxIr <= 0.7, `Reverb IR peak out of bounds: ${maxIr}`);
  assert.ok(tailEnergy < headEnergy * 0.25, 'Reverb IR tail should decay smoothly');

  const rain = buildSmoothRainSamples(sr * 2, sr);
  let maxRain = 0;
  for (let i = 0; i < rain.length; i++) {
    assert.ok(Number.isFinite(rain[i]));
    if (Math.abs(rain[i]) > maxRain) maxRain = Math.abs(rain[i]);
  }
  assert.ok(maxRain > 0.01 && maxRain <= 0.5, `Rain peak out of bounds: ${maxRain}`);
  assert.ok(
    Math.abs(rain[0] - rain[rain.length - 1]) < 0.08,
    'Rain noise loop boundary must be click-free'
  );
});

test('Personalized greeting engine and displayName persistence work across DE/EN and time of day', () => {
  assert.equal(sanitizeDisplayName('  Christopher   Gath  '), 'Christopher Gath');
  assert.equal(sanitizeDisplayName('A'.repeat(40)).length, 28);

  const morningDe = getPersonalizedGreeting({
    displayName: 'Christopher',
    language: 'de',
    hour: 8,
    streakDays: 0,
    totalAnswered: 0,
    mistakeCount: 0,
    variantIndex: 0,
  });
  assert.ok(morningDe.headline.includes('Christopher'));
  assert.ok(morningDe.headline.toLowerCase().includes('morgen'));
  assert.ok(morningDe.encouragement.length > 10);

  const eveningEn = getPersonalizedGreeting({
    displayName: 'Alex',
    language: 'en',
    hour: 19,
    streakDays: 5,
    totalAnswered: 25,
    mistakeCount: 2,
    variantIndex: 0,
  });
  assert.ok(eveningEn.headline.includes('Alex'));
  assert.ok(eveningEn.encouragement.includes('5-day streak'));

  const fallback = getPersonalizedGreeting({
    displayName: '   ',
    language: 'de',
    hour: 14,
    streakDays: 0,
    totalAnswered: 0,
    mistakeCount: 0,
    variantIndex: 1,
  });
  assert.ok(fallback.headline.includes('Lernprofi'));

  const loaded = normalizeLoadedState({
    schemaVersion: 2,
    profile: { displayName: 'Christopher' },
  });
  assert.equal(loaded.profile.displayName, 'Christopher');

  const loadedLegacy = normalizeLoadedState({ schemaVersion: 2 });
  assert.equal(loadedLegacy.profile.displayName, '');
});

test('Theory vs Calculation separation and built-in FISI pocket calculator evaluator', () => {
  const theoryQs = filterQuestionsByTaskKind(ALL_QUESTIONS, 'THEORY');
  const calcQs = filterQuestionsByTaskKind(ALL_QUESTIONS, 'CALCULATION');
  assert.equal(theoryQs.length + calcQs.length, ALL_QUESTIONS.length);
  assert.ok(calcQs.length >= 35, `Expected >=35 calculation questions, got ${calcQs.length}`);
  assert.ok(theoryQs.length >= 180, `Expected >=180 theory questions, got ${theoryQs.length}`);
  assert.ok(calcQs.every((q) => isCalculationQuestion(q)));
  assert.ok(theoryQs.every((q) => getQuestionTaskKind(q) === 'theory'));

  const emptyStats = {
    M1: { answered: 0, correct: 0, avgResponseTimeMs: 0, answeredQuestionIds: [] },
    M2: { answered: 0, correct: 0, avgResponseTimeMs: 0, answeredQuestionIds: [] },
    M3: { answered: 0, correct: 0, avgResponseTimeMs: 0, answeredQuestionIds: [] },
    M4: { answered: 0, correct: 0, avgResponseTimeMs: 0, answeredQuestionIds: [] },
    M5: { answered: 0, correct: 0, avgResponseTimeMs: 0, answeredQuestionIds: [] },
    M6: { answered: 0, correct: 0, avgResponseTimeMs: 0, answeredQuestionIds: [] },
    M7: { answered: 0, correct: 0, avgResponseTimeMs: 0, answeredQuestionIds: [] },
    M8: { answered: 0, correct: 0, avgResponseTimeMs: 0, answeredQuestionIds: [] },
  };

  const calcQueue = buildInterleavedQueue(
    ALL_QUESTIONS,
    emptyStats,
    [],
    {},
    10,
    () => 0.25,
    'ALL',
    'CALCULATION'
  );
  assert.equal(calcQueue.length, 10);
  assert.ok(calcQueue.every((q) => isCalculationQuestion(q)));

  const theoryQueue = buildInterleavedQueue(
    ALL_QUESTIONS,
    emptyStats,
    [],
    {},
    10,
    () => 0.25,
    'ALL',
    'THEORY'
  );
  assert.equal(theoryQueue.length, 10);
  assert.ok(theoryQueue.every((q) => !isCalculationQuestion(q)));

  const allModMetrics = computeAllModuleMastery(emptyStats, ALL_QUESTIONS, 'ALL');
  const sumTheory = allModMetrics.reduce((acc, m) => acc + m.theoryCount, 0);
  const sumCalc = allModMetrics.reduce((acc, m) => acc + m.calcCount, 0);
  assert.equal(sumTheory, theoryQs.length);
  assert.equal(sumCalc, calcQs.length);

  // Calculator expression evaluator (zero eval/Function) — incl. %, sqrt, x²
  assert.equal(evaluateMathExpression('256 - 192'), 64);
  assert.equal(evaluateMathExpression('2^6 - 2'), 62);
  assert.equal(evaluateMathExpression('(4 × 1024) ÷ 8'), 512);
  assert.equal(evaluateMathExpression('600 * 1.5'), 900);
  assert.equal(evaluateMathExpression('200 + 19%'), 238);
  assert.equal(evaluateMathExpression('1000 - 15%'), 850);
  assert.equal(evaluateMathExpression('1000 - 10% - 2%'), 882);
  assert.equal(evaluateMathExpression('250 * 20%'), 50);
  assert.equal(evaluateMathExpression('50 / 20%'), 250);
  assert.equal(evaluateMathExpression('19%'), 0.19);
  assert.equal(evaluateMathExpression('sqrt(144)'), 12);
  assert.equal(evaluateMathExpression('√(9+16)'), 5);
  assert.equal(evaluateMathExpression('12²'), 144);
  assert.equal(evaluateMathExpression('50%%'), null);
  assert.equal(evaluateMathExpression('10 / 0'), null);
  assert.equal(evaluateMathExpression('alert(1)'), null);
});

test('AO-2020 curriculum expansion, Micro-Lessons, Fachgespräch cards & v2->v3 schema migration', () => {
  assert.ok(ALL_QUESTIONS.length >= 185, `Expected >=185 questions after AO-2020 expansion, got ${ALL_QUESTIONS.length}`);
  assert.ok(CORE_FLASHCARDS.length >= 42, `Expected >=42 flashcards, got ${CORE_FLASHCARDS.length}`);
  assert.ok(CHEAT_SHEETS.length >= 12, `Expected >=12 cheat sheets, got ${CHEAT_SHEETS.length}`);
  assert.ok(MICRO_LESSONS.length >= 8, `Expected >=8 micro-lessons, got ${MICRO_LESSONS.length}`);

  // Verify v2 -> v3 backward-compatible migration preserves old profile and initializes v3 fields
  const migrated = normalizeLoadedState({
    schemaVersion: 2,
    profile: { displayName: 'Chris', xp: 450 },
    settings: { accentColor: 'gta6' },
  });
  assert.equal(migrated.schemaVersion, 6);
  assert.equal(migrated.profile.displayName, 'Chris');
  assert.equal(migrated.profile.xp, 450);
  assert.equal(migrated.settings.accentColor, 'gta6');
  assert.deepEqual(migrated.completedLessons, {});
  assert.deepEqual(migrated.lessonBookmarks, []);
  assert.equal(migrated.readerFontSize, 'normal');
  assert.deepEqual(migrated.caseStudyScores, {});
  assert.equal(
    migrated.projectPlan.hours.analyse +
      migrated.projectPlan.hours.planung +
      migrated.projectPlan.hours.realisierung +
      migrated.projectPlan.hours.test +
      migrated.projectPlan.hours.doku,
    40
  );
});

test('CPM Netzplan deterministic solver & partial-credit grader', () => {
  const sc = CPM_SCENARIOS[0];
  const { solved, projectDuration, criticalPath } = solveCpmGraph(sc.nodes);
  assert.ok(projectDuration > 0);
  assert.ok(criticalPath.length >= 3);
  assert.ok(solved.every((n) => (n.gp === 0) === n.isCritical));

  // Feed exact solved inputs -> 100% score
  const perfectInputs = Object.fromEntries(
    solved.map((n) => [
      n.id,
      {
        faz: String(n.faz),
        fez: String(n.fez),
        saz: String(n.saz),
        sez: String(n.sez),
        gp: String(n.gp),
        fp: String(n.fp),
      },
    ])
  );
  const perfectGrade = gradeCpmSubmission(sc.nodes, perfectInputs, criticalPath);
  assert.equal(perfectGrade.points, perfectGrade.maxPoints);
  assert.equal(perfectGrade.criticalPathCorrect, true);

  // Wrong critical path still awards partial credit for correct node fields
  const partialGrade = gradeCpmSubmission(sc.nodes, perfectInputs, ['A']);
  assert.equal(partialGrade.points, perfectGrade.maxPoints - 2);
  assert.equal(partialGrade.criticalPathCorrect, false);
});

test('VLSM descending allocator & RFC-5952 IPv6 compressor/expander', () => {
  const sc = VLSM_SCENARIOS[0];
  const solved = solveVlsmPlan(sc.baseNetwork, sc.requirements);
  assert.equal(solved.length, sc.requirements.length);
  // Descending host order check
  for (let i = 1; i < solved.length; i++) {
    assert.ok(solved[i - 1].neededHosts >= solved[i].neededHosts);
  }
  const perfectInputs = Object.fromEntries(
    solved.map((r) => [
      r.id,
      {
        networkId: r.networkId,
        prefix: `/${r.prefix}`,
        firstHost: r.firstHost,
        lastHost: r.lastHost,
        broadcast: r.broadcast,
      },
    ])
  );
  const graded = gradeVlsmSubmission(solved, perfectInputs);
  assert.equal(graded.points, graded.maxPoints);

  // RFC 5952 IPv6 tests
  assert.equal(
    expandIpv6('2001:db8::1'),
    '2001:0db8:0000:0000:0000:0000:0000:0001'
  );
  assert.equal(
    compressIpv6('2001:0db8:0000:0000:0000:ff00:0042:8329'),
    '2001:db8::ff00:42:8329'
  );
  // RFC 5952 leftmost tie-break on equal-length zero runs
  assert.equal(
    compressIpv6('2001:0db8:0000:0000:0001:0000:0000:0001'),
    '2001:db8::1:0:0:1'
  );
  // Single zero block must NOT be compressed to ::
  assert.equal(
    compressIpv6('2001:0db8:0000:0001:0001:0001:0001:0001'),
    '2001:db8:0:1:1:1:1:1'
  );
});

test('Offline In-Browser SQL engine executes and grades all 4 IHK SQL tasks', () => {
  for (const task of SQL_CASE_TASKS) {
    const exec = executeSqlQuery(task.expectedSql, IHK_SQL_DB);
    assert.equal(exec.ok, true, `Reference SQL failed for ${task.id}: ${exec.error?.en}`);
    assert.ok(exec.rows.length > 0, `Expected non-empty rows for ${task.id}`);

    const graded = gradeSqlQuery(task.expectedSql, task.expectedSql, IHK_SQL_DB, task.requiredClauses);
    assert.equal(graded.exactMatch, true, `Reference SQL did not exact-match itself for ${task.id}`);
    assert.equal(graded.points, graded.maxPoints, `Expected full points for ${task.id}`);
  }

  // Rejects non-SELECT mutation attempts cleanly
  const bad = executeSqlQuery('DROP TABLE kunden;', IHK_SQL_DB);
  assert.equal(bad.ok, false);
});

test('Firewall ACL first-match packet tracer, Nutzwertanalyse & 40h Project Proposal Validator', () => {
  const fwScenario = FIREWALL_SCENARIOS[0];
  const dmzGrade = gradeFirewallRules(
    [
      { id: 'r1', src: 'INTERNET', dst: 'DMZ', proto: 'TCP', port: '443', action: 'ALLOW' },
      { id: 'r2', src: 'DMZ', dst: 'LAN', proto: 'TCP', port: '5432', action: 'ALLOW' },
      { id: 'r3', src: 'MGMT', dst: 'DMZ', proto: 'TCP', port: '22', action: 'ALLOW' },
    ],
    fwScenario.testPackets
  );
  assert.equal(dmzGrade.points, dmzGrade.maxPoints);

  // Implicit deny all when no rules exist
  const implicitDeny = traceFirewallPacket([], fwScenario.testPackets[0]);
  assert.equal(implicitDeny.action, 'DENY');
  assert.equal(implicitDeny.matchedRuleIndex, null);

  // Nutzwertanalyse
  const nwa = solveNutzwertanalyse([
    { id: 'c1', label: { de: 'Kosten', en: 'Cost' }, weightPercent: 40, scoreA: 8, scoreB: 6 },
    { id: 'c2', label: { de: 'HA', en: 'HA' }, weightPercent: 60, scoreA: 7, scoreB: 9 },
  ]);
  assert.equal(nwa.totalA, 7.4);
  assert.equal(nwa.totalB, 7.8);
  assert.equal(nwa.winner, 'B');

  // 40h FISI Proposal validator
  const validDraft = {
    title: 'Evaluation und Einführung eines hochverfügbaren OPNsense-Clusters',
    companyContext: 'Mittelständischer IT-Dienstleister mit 120 Mitarbeitern',
    domain: 'security' as const,
    hours: { analyse: 5, planung: 7, realisierung: 16, test: 5, doku: 7 },
    checklist: {
      istSoll: true,
      alternativen: true,
      wirtschaftlichkeit: true,
      zeitplan40h: true,
      testkonzept: true,
      datenschutzSecurity: true,
      eigenleistung: true,
      dokuAnhaenge: true,
    },
  };
  const okCheck = validateProjectProposal(validDraft);
  assert.equal(okCheck.totalHours, 40);
  assert.equal(okCheck.approvedLikely, true);

  const overBudget = validateProjectProposal({
    ...validDraft,
    hours: { ...validDraft.hours, realisierung: 25 },
  });
  assert.equal(overBudget.totalHours, 49);
  assert.equal(overBudget.approvedLikely, false);
});

test('IHK Exam Simulator 2.0 partial credit & official AO-2020 5-section pass/fail rules', () => {
  const multiQ = ALL_QUESTIONS.find((q) => q.type === 'multi' && q.correctIndices.length >= 2)!;
  assert.ok(multiQ, 'Expected at least one multi-select question in corpus');

  assert.equal(scoreExamQuestionPartialCredit(multiQ, multiQ.correctIndices).status, 'full');
  assert.equal(scoreExamQuestionPartialCredit(multiQ, multiQ.correctIndices).earnedPoints, 2);

  // Picking 1 of 2+ correct options with 0 wrong picks yields partial credit
  const partial = scoreExamQuestionPartialCredit(multiQ, [multiQ.correctIndices[0]]);
  assert.equal(partial.status, 'partial');
  assert.ok(partial.earnedPoints > 0 && partial.earnedPoints < 2);

  // AO-2020 Pass/Fail checks
  const passRes = evaluateIhkOverallPass({
    ap1: 75,
    ap2_part1: 70,
    ap2_part2: 65,
    ap2_wiso: 80,
    ap2_project: 85,
  });
  assert.equal(passRes.passed, true);
  assert.equal(passRes.weightedPoints, 79);

  // Sperrfach fail (Project < 50 fails even if overall >= 50)
  const sperrfachFail = evaluateIhkOverallPass({
    ap1: 90,
    ap2_part1: 90,
    ap2_part2: 90,
    ap2_wiso: 90,
    ap2_project: 45,
  });
  assert.equal(sperrfachFail.passed, false);
  assert.equal(sperrfachFail.sperrfachFailed, true);
  assert.equal(sperrfachFail.oralSupplementPossible, false);

  // Note 6 (< 30) in written AP2 area causes instant fail (no oral rescue)
  const note6Fail = evaluateIhkOverallPass({
    ap1: 80,
    ap2_part1: 25,
    ap2_part2: 80,
    ap2_wiso: 80,
    ap2_project: 80,
  });
  assert.equal(note6Fail.passed, false);
  assert.equal(note6Fail.unsatisfactoryCount, 1);
  assert.equal(note6Fail.oralSupplementPossible, false);

  // Two written 5s (30–49) with good project qualifies for mündliche Ergänzungsprüfung
  const oralRescue = evaluateIhkOverallPass({
    ap1: 70,
    ap2_part1: 42,
    ap2_part2: 44,
    ap2_wiso: 75,
    ap2_project: 80,
  });
  assert.equal(oralRescue.passed, false);
  assert.equal(oralRescue.oralSupplementPossible, true);
});

test('Unterricht Classroom Academy 2.0: 83 bilingual lessons across 4 stages & 12 KMK Lernfelder, all 11 legacy IDs preserved', () => {
  assert.equal(CLASSROOM_LESSONS.length, 83);
  assert.equal(CLASSROOM_LESSON_COUNT, CLASSROOM_LESSONS.length);
  assert.equal(MICRO_LESSONS.length, 83);
  assert.equal(CLASSROOM_STAGES.length, 4);
  assert.equal(CLASSROOM_SUBJECTS.length, 14);
  assert.equal(CLASSROOM_LERNFELDER.length, 12);
  assert.equal(TRANSLATIONS.de.navLessons, 'Unterricht');
  assert.equal(TRANSLATIONS.en.navLessons, 'Classroom');

  const ids = new Set<string>();
  const stageCounts: Record<string, number> = { einstieg: 0, ap1: 0, ap2: 0, pruefung: 0 };
  const lfCounts: Record<string, number> = {};
  for (const lf of CLASSROOM_LERNFELDER) lfCounts[lf.id] = 0;

  for (let i = 0; i < CLASSROOM_LESSONS.length; i++) {
    const les = CLASSROOM_LESSONS[i];
    assert.ok(!ids.has(les.id), `Duplicate lesson ID: ${les.id}`);
    ids.add(les.id);
    assert.equal(les.order, i + 1, `Expected sequential order ${i + 1} for ${les.id}`);
    stageCounts[les.stage] += 1;
    assert.ok(les.lernfeld && CLASSROOM_LERNFELD_MAP[les.lernfeld], `Missing valid lernfeld on ${les.id}`);
    lfCounts[les.lernfeld] += 1;

    assert.ok(les.title.de.trim().length > 0 && les.title.en.trim().length > 0, `Empty title on ${les.id}`);
    assert.ok(les.everydayAnalogy.story.de.trim().length > 20, `Short analogy on ${les.id}`);
    assert.ok(
      (les.everydayAnalogy.simpleStory?.length ?? 0) >= 2,
      `Expected >=2 simpleStory paragraphs on ${les.id}`
    );
    assert.ok(
      (les.everydayAnalogy.howItWorksSteps?.length ?? 0) >= 3,
      `Expected >=3 howItWorksSteps on ${les.id}`
    );
    assert.ok(
      Boolean(les.everydayAnalogy.ahaMoment?.de.trim() && les.everydayAnalogy.ahaMoment?.en.trim()),
      `Missing bilingual ahaMoment on ${les.id}`
    );
    const simpleWordsDe = [
      ...(les.everydayAnalogy.simpleStory ?? []).map((p) => p.de),
      ...(les.everydayAnalogy.howItWorksSteps ?? []).map((s) => s.de),
      les.everydayAnalogy.ahaMoment?.de ?? '',
    ]
      .join(' ')
      .trim()
      .split(/\s+/).length;
    assert.ok(simpleWordsDe >= 110, `Expected >=110 DE simple-explanation words on ${les.id}, got ${simpleWordsDe}`);
    assert.ok(les.glossary.length >= 2, `Expected >=2 glossary entries on ${les.id}`);
    assert.ok(les.readingSections.length >= 4, `Expected >=4 textbook reading sections on ${les.id}`);
    assert.ok(
      les.readingSections.some((s) => Boolean(s.comparisonTable && s.comparisonTable.rows.length >= 2)),
      `Expected structured comparisonTable on ${les.id}`
    );
    for (const sec of les.readingSections) {
      if (sec.comparisonTable) {
        for (const row of sec.comparisonTable.rows) {
          assert.equal(
            row.length,
            sec.comparisonTable.headers.length,
            `Table column mismatch in ${les.id}`
          );
        }
      }
    }
    const readingWordsDe = les.readingSections
      .map((s) =>
        [
          s.heading.de,
          ...s.paragraphs.map((p) => p.de),
          ...(s.bulletPoints ?? []).map((b) => b.de),
          ...(s.comparisonTable
            ? [s.comparisonTable.caption.de, ...s.comparisonTable.rows.flat().map((c) => c.de)]
            : []),
        ].join(' ')
      )
      .join(' ')
      .trim()
      .split(/\s+/).length;
    assert.ok(readingWordsDe >= 280, `Expected >=280 DE textbook words on ${les.id}, got ${readingWordsDe}`);
    assert.ok((les.references?.length ?? 0) >= 2, `Expected >=2 external references on ${les.id}`);
    assert.ok(
      (les.references ?? []).every((r) => r.url.startsWith('https://') && r.title.de.trim().length > 0),
      `Invalid reference URL/title on ${les.id}`
    );
    assert.ok(
      (les.references ?? []).some((r) => r.url.includes('wikipedia.org')),
      `Expected at least 1 Wikipedia reference on ${les.id}`
    );
    assert.ok(les.ihkDeepDive.points.length >= 1, `Expected >=1 IHK deep-dive points on ${les.id}`);
    assert.ok(les.commonMistakes.length >= 1, `Expected >=1 common mistakes on ${les.id}`);
    assert.ok(les.workedExample.steps.length >= 2, `Expected >=2 worked steps on ${les.id}`);
    assert.ok(les.miniChecks.length >= 2, `Expected >=2 miniChecks on ${les.id}`);
    assert.ok((les.learningObjectives?.length ?? 0) >= 3, `Expected >=3 learningObjectives on ${les.id}`);
    assert.ok((les.inlineCloze?.length ?? 0) >= 1, `Expected >=1 inlineCloze on ${les.id}`);
    assert.ok((les.feynmanKeywords?.length ?? 0) >= 2, `Expected >=2 feynmanKeywords on ${les.id}`);

    for (const check of les.miniChecks) {
      assert.ok(check.options.length >= 3, `Too few check options on ${les.id}`);
      assert.ok(
        check.correctIndex >= 0 && check.correctIndex < check.options.length,
        `Invalid correctIndex on ${les.id}`
      );
    }
  }

  // Every official KMK Lernfeld (LF1..LF12a) has at least 1 dedicated lesson
  for (const lf of CLASSROOM_LERNFELDER) {
    assert.ok(lfCounts[lf.id] >= 1, `Lernfeld ${lf.code} has 0 lessons`);
  }

  assert.equal(stageCounts.einstieg, 14);
  assert.equal(stageCounts.ap1, 22);
  assert.equal(stageCounts.ap2, 34);
  assert.equal(stageCounts.pruefung, 13);

  const legacyIds = [
    'les_m1_vlsm_ipv6',
    'les_m1_osi_tcp',
    'les_m2_bandwidth_units',
    'les_m3_linux_permissions',
    'les_m4_virtualization_containers',
    'les_m5_raid_backup',
    'les_m6_firewall_dmz',
    'les_m6_crypto_pki',
    'les_m6_dns_email_security',
    'les_m7_sql_normalization',
    'les_m8_cpm_wiso',
  ];
  for (const legacyId of legacyIds) {
    assert.ok(ids.has(legacyId), `Legacy lesson ID missing: ${legacyId}`);
  }
});

test('Classroom deterministic offline lab engines compute exact values', () => {
  // 1. CIDR Subnet Slider
  const cidr26 = computeCidrLabState('192.168.10.42', 26);
  assert.equal(cidr26.subnetMask, '255.255.255.192');
  assert.equal(cidr26.usableHosts, 62);
  assert.equal(cidr26.parent24Tiles.length, 4);
  assert.equal(cidr26.parent24Tiles[1].networkId, '192.168.10.64');
  assert.equal(cidr26.parent24Tiles[1].broadcast, '192.168.10.127');

  // 2. Electrical Circuit (Ohm's Law + Series/Parallel + 16A LS Breaker)
  const ohmSingle = computeElectroCircuit(230, 100, 'single', 8, 0.35);
  assert.equal(ohmSingle.totalResistanceOhm, 100);
  assert.equal(ohmSingle.currentAmp, 2.3);
  assert.equal(ohmSingle.powerWatt, 529);
  assert.equal(ohmSingle.breakerTripped, false);

  const ohmTrip = computeElectroCircuit(230, 10, 'single', 8, 0.35);
  assert.equal(ohmTrip.breakerTripped, true); // 23A > 16A

  const ohmSeries = computeElectroCircuit(24, 100, 'series', 8, 0.35);
  assert.equal(ohmSeries.totalResistanceOhm, 200);
  const ohmParallel = computeElectroCircuit(24, 100, 'parallel', 8, 0.35);
  assert.equal(ohmParallel.totalResistanceOhm, 50);

  // 3. Download & Binary vs Decimal units
  const dl = computeDownloadAndUnits(1, 100); // 1 GiB (1.07 GB) @ 100 Mbit/s
  assert.equal(dl.effectiveMBs, 12.5);
  assert.equal(dl.decimalGB, 1.07);
  assert.ok(dl.downloadSeconds >= 84 && dl.downloadSeconds <= 87);

  // 4. Linux chmod Matrix
  const chmod750 = computeChmodMatrix(
    { r: true, w: true, x: true },
    { r: true, w: false, x: true },
    { r: false, w: false, x: false }
  );
  assert.equal(chmod750.octal, '750');
  assert.equal(chmod750.symbolic, '-rwxr-x---');

  // 5. Windows NTFS vs Share + Explicit Deny
  const winRead = computeWindowsEffectiveAccess('full', 'read', false);
  assert.equal(winRead.networkEffective, 'read');
  assert.equal(winRead.localEffective, 'full');
  const winDeny = computeWindowsEffectiveAccess('full', 'full', true);
  assert.equal(winDeny.networkEffective, 'none');

  // 6. RAID Failure Simulation (including RAID 10 mirror-pair death)
  const r5Ok = computeRaidSimulation('RAID 5', 4, 4, [1]);
  assert.equal(r5Ok.status, 'degraded');
  assert.equal(r5Ok.usableCapacityTb, 12);
  const r5Dead = computeRaidSimulation('RAID 5', 4, 4, [0, 1]);
  assert.equal(r5Dead.status, 'failed');

  const r10Safe = computeRaidSimulation('RAID 10', 4, 4, [0, 2]); // different mirror pairs
  assert.equal(r10Safe.status, 'degraded');
  const r10Dead = computeRaidSimulation('RAID 10', 4, 4, [0, 1]); // same mirror pair
  assert.equal(r10Dead.status, 'failed');

  // 7. Deterministic Hash Avalanche
  const h1 = computeDeterministicHashHex('Hallo IHK');
  const h2 = computeDeterministicHashHex('Hallo IHK!');
  assert.equal(h1.length, 32);
  assert.notEqual(h1, h2);

  // 8. German Brutto -> Netto & social insurance pillars
  const pay = computeGermanBruttoNetto(3500);
  assert.ok(pay.netEur > 1800 && pay.netEur < 2800);
  assert.ok(pay.pensionEur > 0 && pay.healthEur > 0 && pay.careEur > 0 && pay.unemploymentEur > 0);
});

test('Security hardening: JSON import blocks prototype pollution, oversized payloads, bad numbers, and SQL LIKE avoids ReDoS', () => {
  // 1. Oversized payload rejection
  const oversized = ' '.repeat(MAX_IMPORT_JSON_BYTES + 10);
  assert.equal(validateImportJson(oversized), null);

  // 2. Prototype pollution & hostile field sanitization
  const hostilePayload =
    '{"schemaVersion":4,"profile":{"displayName":"  <b>Admin</b>   Hero   With   VeryLongName12345  ","xp":-999,"level":99999,"credits":1e308,"lastActiveDate":"not-a-date"},"settings":{"masterVolume":5,"accentColor":"obsidian"},"activityHeatmap":{"__proto__":999,"constructor":42,"2026-12-10":5},"completedLessons":{"prototype":{"completed":true,"bestCheckScore":999,"maxCheckScore":3,"completedAt":"bad"},"les_ok":{"completed":true,"bestCheckScore":99,"maxCheckScore":3,"completedAt":"2026-12-10"}}}';
  const imported = validateImportJson(hostilePayload);
  assert.ok(imported !== null);
  assert.equal(({} as Record<string, unknown>).polluted, undefined);
  assert.equal(Object.prototype.hasOwnProperty.call(imported.activityHeatmap, '__proto__'), false);
  assert.equal(Object.prototype.hasOwnProperty.call(imported.activityHeatmap, 'constructor'), false);
  assert.equal(imported.activityHeatmap['2026-12-10'], 5);
  assert.equal(Object.prototype.hasOwnProperty.call(imported.completedLessons, 'prototype'), false);
  assert.equal(imported.completedLessons['les_ok'].bestCheckScore, 3);
  assert.equal(imported.profile.xp, 0);
  assert.equal(imported.profile.level, 999);
  assert.equal(imported.profile.credits, 100_000_000);
  assert.ok(imported.profile.displayName.length <= 28);
  assert.match(imported.profile.lastActiveDate, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(imported.settings.masterVolume, 1);

  // 3. Linear-time SQL LIKE matching resists catastrophic backtracking
  const t0 = Date.now();
  const redosQuery =
    "SELECT firma FROM kunden WHERE firma LIKE '%a%a%a%a%a%a%a%a%a%a%a%a%a%a%a%a%a%a%a%a%a%b';";
  const res = executeSqlQuery(redosQuery, IHK_SQL_DB);
  const elapsedMs = Date.now() - t0;
  assert.equal(res.ok, true);
  assert.ok(elapsedMs < 100, `SQL LIKE took ${elapsedMs}ms — expected linear-time execution`);

  // 4. Normal SQL LIKE wildcard verification
  const normalLike = executeSqlQuery("SELECT firma FROM kunden WHERE firma LIKE '%GmbH';", IHK_SQL_DB);
  assert.equal(normalLike.ok, true);
  assert.ok(normalLike.rows.length > 0);
});

test('Signed backup envelope verifies checksums, accepts legacy backups, and detects tampering', () => {
  const baseState = normalizeLoadedState({});
  baseState.profile.displayName = 'IT-33 Profi';
  baseState.profile.xp = 420;

  // 1. Signed export round-trip
  const signedJson = createSignedSaveJson(baseState);
  const verified = validateImportJsonDetailed(signedJson);
  assert.ok(verified !== null);
  assert.equal(verified.integrity, 'verified');
  assert.equal(verified.state.profile.displayName, 'IT-33 Profi');
  assert.equal(verified.state.profile.xp, 420);

  // 2. Tampering flags integrity as 'tampered' while still sanitizing values safely
  const tamperedJson = signedJson.replace('420', '999999');
  const tampered = validateImportJsonDetailed(tamperedJson);
  assert.ok(tampered !== null);
  assert.equal(tampered.integrity, 'tampered');

  // 3. Unsigned legacy raw PersistedState still imports safely
  const legacy = validateImportJsonDetailed(JSON.stringify(baseState));
  assert.ok(legacy !== null);
  assert.equal(legacy.integrity, 'legacy');
});

test('Offline Practice Labs engines: Troubleshooting, CLI Parser, IHK Operator Rubric & PAP Trace Table', () => {
  // 1. Troubleshooting partial credit
  const ts = TROUBLESHOOTING_SCENARIOS[0];
  const fullTs = evaluateTroubleshootingAttempt(ts.faultLineIndex, ts.correctFixIndex, ts);
  assert.equal(fullTs.points, 10);
  assert.equal(fullTs.passed, true);
  const halfTs = evaluateTroubleshootingAttempt(ts.faultLineIndex, (ts.correctFixIndex + 1) % 4, ts);
  assert.equal(halfTs.points, 5);
  assert.equal(halfTs.passed, false);

  // 2. CLI command parser supports flag-order tolerance, sudo prefix, and all 3 shells
  const ssDrill = CLI_DRILLS.find((d) => d.id === 'cli_ss_ports')!;
  assert.equal(evaluateCliCommand('sudo ss -pln -tu', ssDrill).passed, true);
  assert.equal(evaluateCliCommand('ss -tulnp', ssDrill).passed, true);
  assert.equal(evaluateCliCommand('ls -la', ssDrill).passed, false);

  const psDrill = CLI_DRILLS.find((d) => d.id === 'cli_ps_testnet')!;
  assert.equal(evaluateCliCommand('Test-NetConnection -Port 443 10.10.20.5', psDrill).passed, true);

  const ciscoDrill = CLI_DRILLS.find((d) => d.id === 'cli_cisco_vlan')!;
  assert.equal(evaluateCliCommand('switchport access vlan 20', ciscoDrill).passed, true);

  // 3. Deterministic IHK Operator Rubric keyword matcher (umlaut-tolerant, zero AI)
  const raidRubric = OPERATOR_RUBRIC_TASKS.find((r) => r.id === 'rub_raid_backup')!;
  const rubricRes = evaluateRubricKeywords(
    'RAID erhöht nur die Verfügbarkeit bei Festplattenausfall, schützt aber nicht vor Ransomware oder versehentlichem Löschen. 3-2-1-1-0: 3 Kopien, 2 Medien, 1 Offsite, 1 Offline/Immutable, 0 Restore-Fehler.',
    raidRubric
  );
  assert.equal(rubricRes.detectedPoints, rubricRes.maxPoints);

  // 4. PAP variable dry-run trace table grading
  const pap = PAP_TRACE_TASKS[0];
  const papFull = gradePapTraceTable(pap.expectedRows, pap);
  assert.equal(papFull.points, 10);
  assert.equal(papFull.passed, true);
});

test('Expansion questions, concept weaknesses, daily study plan & lesson deep-link integrity', () => {
  const validLessonIds = new Set(CLASSROOM_LESSONS.map((l) => l.id));

  for (const q of QUESTIONS_FISI_PRO_EXPANSION) {
    assert.ok(q.relatedLessonId && validLessonIds.has(q.relatedLessonId), `Invalid lessonId on ${q.id}: ${q.relatedLessonId}`);
    assert.ok(q.distractorFeedback && Object.keys(q.distractorFeedback).length >= 3, `Missing distractorFeedback on ${q.id}`);
  }
  for (const q of ALL_QUESTIONS) {
    const mapped = getRelatedLessonIdForQuestion(q);
    assert.ok(validLessonIds.has(mapped), `Mapped lessonId missing for ${q.id}: ${mapped}`);
  }
  for (const ts of TROUBLESHOOTING_SCENARIOS) {
    if (ts.relatedLessonId) assert.ok(validLessonIds.has(ts.relatedLessonId), `Invalid lessonId on ${ts.id}`);
  }
  for (const cli of CLI_DRILLS) {
    if (cli.relatedLessonId) assert.ok(validLessonIds.has(cli.relatedLessonId), `Invalid lessonId on ${cli.id}`);
  }
  for (const rub of OPERATOR_RUBRIC_TASKS) {
    if (rub.relatedLessonId) assert.ok(validLessonIds.has(rub.relatedLessonId), `Invalid lessonId on ${rub.id}`);
  }

  const conceptRows = computeConceptWeaknesses(
    { spf: { answered: 4, correct: 1 }, vlsm: { answered: 5, correct: 5 } },
    ALL_QUESTIONS
  );
  assert.equal(conceptRows[0].tag, 'spf');
  assert.equal(conceptRows[0].accuracyPct, 25);
  assert.equal(conceptRows[0].recommendedLessonId, 'les_m6_dns_email_security');

  const demoState = normalizeLoadedState({});
  demoState.profile.examTargetDate = '2026-12-25';
  const plan = generateDailyStudyPlan(demoState, ALL_QUESTIONS, new Date('2026-12-12T10:00:00Z'));
  assert.equal(plan.daysUntilExam, 13);
  assert.ok(plan.items.length >= 2);
  assert.ok(plan.totalMinutes > 0);
});

test('Classroom Academy 2.0 visual simulators, Feynman evaluator & lesson note persistence', () => {
  // 1. Packet Animator (TCP normal vs packet loss + DHCP DORA)
  assert.equal(PACKET_SCENARIOS.length, 5);
  const tcpNormal = getPacketScenarioSteps('tcp_handshake', false);
  const tcpLoss = getPacketScenarioSteps('tcp_handshake', true);
  assert.ok(tcpNormal.length >= 3);
  assert.ok(tcpLoss.some((s) => s.dropped === true));
  assert.equal(tcpNormal.some((s) => s.dropped === true), false);

  // 2. VLAN & Routing Topology Simulator + Longest Prefix Match
  const bcast = simulateNetworkTraffic(DEFAULT_TOPOLOGY_CONFIG, 'pc_a', 'broadcast');
  assert.equal(bcast.delivered, true);
  assert.equal(bcast.usedRouter, false);
  assert.deepEqual(bcast.reachedHosts, ['pc_b']); // Only PC-B shares VLAN 10

  const blockedInterVlan = simulateNetworkTraffic(
    { ...DEFAULT_TOPOLOGY_CONFIG, interVlanRoutingEnabled: false },
    'pc_a',
    'ping',
    'pc_c'
  );
  assert.equal(blockedInterVlan.delivered, false);

  const routedInterVlan = simulateNetworkTraffic(DEFAULT_TOPOLOGY_CONFIG, 'pc_a', 'ping', 'pc_c');
  assert.equal(routedInterVlan.delivered, true);
  assert.equal(routedInterVlan.usedRouter, true);
  assert.equal(routedInterVlan.ttlEnd, 63);

  const lpmHost = computeLongestPrefixMatch('10.10.20.200', ROUTING_TABLE_SAMPLE);
  assert.equal(lpmHost.prefixLen, 25);
  const lpmDefault = computeLongestPrefixMatch('8.8.8.8', ROUTING_TABLE_SAMPLE);
  assert.equal(lpmDefault.prefixLen, 0);

  // 3. Code/Struktogramm & UML Stepper
  assert.ok(CODE_PROGRAMS.length >= 4);
  assert.ok(UML_DIAGRAMS.length >= 3);
  for (const prog of CODE_PROGRAMS) {
    assert.ok(prog.frames.length >= 4);
  }

  // 4. Wireshark Packet Inspector
  assert.equal(WIRESHARK_CAPTURES.length, 4);
  const dnsOnly = filterWiresharkPackets(WIRESHARK_CAPTURES[0].packets, 'dns');
  assert.ok(dnsOnly.length >= 2 && dnsOnly.every((p) => p.protocol === 'DNS'));

  // 5. Attack & Defense Simulator (vulnerable vs defended across all 4 scenarios)
  assert.equal(ATTACK_SCENARIOS.length, 4);
  for (const sc of ATTACK_SCENARIOS) {
    const vuln = simulateAttackDefense(sc.id, false);
    const safe = simulateAttackDefense(sc.id, true);
    assert.equal(vuln.compromised, true, `${sc.id} should be compromised without defense`);
    assert.equal(safe.compromised, false, `${sc.id} should be safe with defense`);
  }

  // 6. Offline Feynman Keyword Evaluator (umlaut-tolerant)
  const feynman = evaluateFeynmanNote(
    'Durch VLAN-Segmentierung trennen wir Broadcast-Domaenen und nutzen 802.1Q Trunks.',
    ['VLAN', 'Broadcast-Domänen', '802.1Q', 'Router']
  );
  assert.deepEqual(feynman.matched, ['VLAN', 'Broadcast-Domänen', '802.1Q']);
  assert.deepEqual(feynman.missing, ['Router']);
  assert.ok(feynman.wordCount >= 8);

  // 7. Persistence sanitization for lessonNotes, lessonObjectivesChecked, lessonInlineSolved
  const sanitized = normalizeLoadedState({
    schemaVersion: 4,
    lessonNotes: {
      __proto__: 'evil',
      les_s0_electro_ohm: 'A'.repeat(2000),
    },
    lessonObjectivesChecked: {
      constructor: [0],
      les_s0_electro_ohm: [0, 0, 2, -1, 99],
    },
    lessonInlineSolved: {
      prototype: ['bad'],
      les_s0_electro_ohm: ['glossary_match', 'glossary_match', 'cloze_1'],
    },
  });
  assert.equal(Object.prototype.hasOwnProperty.call(sanitized.lessonNotes, '__proto__'), false);
  assert.equal(sanitized.lessonNotes.les_s0_electro_ohm.length, 1500);
  assert.deepEqual(sanitized.lessonObjectivesChecked.les_s0_electro_ohm, [0, 2]);
  assert.deepEqual(sanitized.lessonInlineSolved.les_s0_electro_ohm, ['glossary_match', 'cloze_1']);
});

test('RichTechText tokenizer safely parses inline code, explicit bold, and curated FISI terms', () => {
  const tokens = tokenizeTechText(
    'Mit `ipconfig /flushdns` auf Windows 11 und **Prepared Statements** gegen SQL-Injection.'
  );
  assert.ok(tokens.some((t) => t.kind === 'code' && t.value === 'ipconfig /flushdns'));
  assert.ok(tokens.some((t) => t.kind === 'term' && t.value === 'Windows 11'));
  assert.ok(tokens.some((t) => t.kind === 'term' && t.value === 'Prepared Statements'));
  assert.ok(tokens.some((t) => t.kind === 'term' && t.value === 'SQL-Injection'));

  // Raw HTML stays literal text (no HTML injection)
  const htmlTokens = tokenizeTechText('<script>alert(1)</script> nutzt HTML5');
  assert.equal(htmlTokens[0].kind, 'text');
  assert.ok(htmlTokens[0].value.includes('<script>'));
  assert.ok(htmlTokens.some((t) => t.kind === 'term' && t.value === 'HTML5'));
});

test('Schema v5 persistence migrates v4 heatmap to dailyActivity and sanitizes telemetry', () => {
  const migrated = normalizeLoadedState({
    schemaVersion: 4,
    activityHeatmap: {
      '2026-05-01': 12,
      __proto__: 999,
      'invalid-date': 5,
    },
    examHistory: [
      {
        id: 'ex-1',
        date: '2026-05-01',
        sectionId: 'ap1',
        scorePct: 84,
        grade: 2.0,
        gradeInteger: 2,
        passed: true,
        durationSec: 1800,
        questionsCount: 25,
        correctCount: 21,
        moduleBreakdown: {
          M1: { answered: 10, correct: 9 },
          M2: { answered: 15, correct: 12 },
        },
      },
      null,
      'invalid-entry',
    ],
    minigameStats: {
      'subnet-blitz': {
        sessions: 5,
        totalAttempts: 20,
        totalCorrect: 18,
        bestScore: 100,
        lastScore: 95,
        totalDurationSec: 300,
        lastPlayedDate: '2026-05-01',
        recentScores: [80, 90, 95],
      },
      __proto__: { sessions: 99 },
    },
    learningTelemetry: {
      mistakesAdded: 14,
      mistakesResolved: 10,
      highConfidenceCorrect: 16,
      highConfidenceWrong: 4,
      lowConfidenceCorrect: 3,
      lowConfidenceWrong: 5,
    },
  });

  assert.equal(migrated.schemaVersion, 6);
  assert.ok(migrated.dailyActivity['2026-05-01']);
  assert.equal(migrated.dailyActivity['2026-05-01'].questionsAnswered, 12);
  assert.equal(Object.prototype.hasOwnProperty.call(migrated.dailyActivity, '__proto__'), false);
  assert.equal(migrated.examHistory.length, 1);
  assert.equal(migrated.examHistory[0].scorePct, 84);
  assert.equal(migrated.minigameStats['subnet-blitz']?.bestScore, 100);
  assert.equal(Object.prototype.hasOwnProperty.call(migrated.minigameStats, '__proto__'), false);
  assert.equal(migrated.learningTelemetry.mistakesResolved, 10);
  assert.equal(migrated.learningTelemetry.highConfidenceCorrect, 16);
});

test('telemetryHelpers and analyticsEngine compute IHK forecast, rhythm, memory health, and coach insights', () => {
  assert.equal(getTimeOfDaySlot(new Date(2026, 4, 10, 8, 0, 0)), 'morning');
  assert.equal(getTimeOfDaySlot(new Date(2026, 4, 10, 14, 0, 0)), 'afternoon');
  assert.equal(getTimeOfDaySlot(new Date(2026, 4, 10, 19, 0, 0)), 'evening');
  assert.equal(getTimeOfDaySlot(new Date(2026, 4, 10, 2, 0, 0)), 'night');

  const base = normalizeLoadedState({});
  const day1 = new Date(2026, 4, 8, 9, 0, 0);
  const todayDate = new Date(2026, 4, 10, 19, 30, 0);
  const todayStr = '2026-05-10';

  base.dailyActivity = applyDailyActivityDelta(base.dailyActivity, day1, {
    studySeconds: 1800,
    questionsAnswered: 10,
    questionsCorrect: 8,
    xpEarned: 150,
  });
  base.dailyActivity = applyDailyActivityDelta(base.dailyActivity, todayDate, {
    studySeconds: 2400,
    questionsAnswered: 12,
    questionsCorrect: 10,
    flashcardsReviewed: 6,
    lessonsCompleted: 1,
    xpEarned: 240,
  });
  for (const s of [60, 70, 90, 100]) {
    base.minigameStats = applyMinigameStatUpdate(base.minigameStats, 'subnet-blitz', {
      attempts: 10,
      correct: Math.round(s / 10),
      score: s,
      durationSec: 110,
      dateStr: todayStr,
    });
  }

  base.examSectionScores.ap1 = 86;
  base.examHistory.push({
    id: 'exam-ap1-1',
    date: todayStr,
    sectionId: 'ap1',
    scorePct: 86,
    grade: 2.0,
    gradeInteger: 2,
    passed: true,
    durationSec: 1400,
    questionsCount: 25,
    correctCount: 22,
    moduleBreakdown: {
      M1: { answered: 10, correct: 9 },
      M2: { answered: 15, correct: 13 },
    },
  });

  base.sm2Cards = {
    fc_1: { ...createInitialSm2State('fc_1'), interval: 21, repetitions: 4, nextReviewDate: '2026-05-31' },
    fc_2: { ...createInitialSm2State('fc_2'), interval: 6, repetitions: 2, nextReviewDate: '2026-05-12' },
    fc_3: { ...createInitialSm2State('fc_3'), interval: 1, repetitions: 1, nextReviewDate: '2026-05-10' },
  };
  base.mistakeVault = ['m2_q1'];
  base.learningTelemetry = {
    mistakesAdded: 5,
    mistakesResolved: 4,
    highConfidenceCorrect: 9,
    highConfidenceWrong: 1,
    lowConfidenceCorrect: 2,
    lowConfidenceWrong: 2,
  };

  const tf7 = computeTimeframeAnalytics(base, '7d', todayDate);
  assert.equal(tf7.activeDays, 2);
  assert.equal(tf7.studyMinutes, 70);
  assert.equal(tf7.questionsAnswered, 22);
  assert.equal(tf7.questionsCorrect, 18);
  assert.equal(tf7.accuracyPct, 82);
  assert.equal(tf7.bestTimeOfDay?.slot, 'evening');
  assert.equal(tf7.dailySeries.length, 7);

  const forecast = computeIhkForecast(base, ALL_QUESTIONS);
  assert.equal(forecast.areas.length, 5);
  const ap1Area = forecast.areas.find((a) => a.sectionId === 'ap1');
  assert.ok(ap1Area && ap1Area.source === 'exam' && ap1Area.points === 86);
  assert.equal(forecast.grade, gradeIhkPoints(forecast.weightedPoints).grade);

  const memory = computeMemoryHealth(base, todayDate);
  assert.equal(memory.masteredCount, 1);
  assert.equal(memory.consolidatingCount, 1);
  assert.equal(memory.learningCount, 1);
  assert.equal(memory.dueTodayCount, 1);
  assert.equal(memory.upcomingDue7Days.length, 7);
  assert.equal(memory.recoveryRatePct, 80);
  // (9 highCorrect + 2 lowWrong) / 14 total = 79%
  assert.equal(memory.confidenceStats.calibrationPct, 79);

  const games = computeMinigameOverview(base);
  const subnet = games.find((g) => g.gameId === 'subnet-blitz');
  assert.ok(subnet && subnet.sessions === 4 && subnet.bestScore === 100 && subnet.trend === 'up');

  const subjects = computeClassroomSubjectProgress(base, CLASSROOM_LESSONS);
  assert.equal(subjects.length, CLASSROOM_SUBJECTS.length);

  const modules = computeAllModuleMastery(base.moduleStats, ALL_QUESTIONS);
  const weaknesses = computeConceptWeaknesses(base.conceptStats, ALL_QUESTIONS);
  const coach = generatePsychologyCoach(base, forecast, memory, tf7, modules, weaknesses);
  assert.ok(coach.length >= 2 && coach.length <= 4);
  for (const insight of coach) {
    assert.ok(insight.title.de.length > 0 && insight.title.en.length > 0);
    assert.ok(insight.observation.de.length > 0 && insight.observation.en.length > 0);
    assert.ok(insight.whyItHelps.de.length > 0 && insight.whyItHelps.en.length > 0);
    assert.ok(insight.ctaLabel.de.length > 0 && insight.ctaLabel.en.length > 0);
  }
});

test('Subnetting Studio: Magic Number block visualizer info, IPv4 validator & IHK VLSM Host-to-CIDR sizing', () => {
  assert.equal(isValidIpv4('192.168.10.142'), true);
  assert.equal(isValidIpv4('256.1.1.1'), false);
  assert.equal(isValidIpv4('10.0.1'), false);

  const b26 = computeSubnetBlockInfo('192.168.10.142', 26);
  assert.equal(b26.interestingOctetIndex, 3);
  assert.equal(b26.maskOctet, 192);
  assert.equal(b26.blockSize, 64);
  assert.equal(b26.blockStart, 128);
  assert.equal(b26.blockEnd, 191);
  assert.equal(b26.fixedPrefix, '192.168.10.');
  assert.equal(b26.blocks.length, 4);

  const b22 = computeSubnetBlockInfo('10.20.35.99', 22);
  assert.equal(b22.interestingOctetIndex, 2);
  assert.equal(b22.maskOctet, 252);
  assert.equal(b22.blockSize, 4);
  assert.equal(b22.blockStart, 32);
  assert.equal(b22.blockEnd, 35);
  assert.equal(b22.fixedPrefix, '10.20.');

  const s2 = solveSubnetSizing(2);
  assert.equal(s2.cidr, 30);
  assert.equal(s2.subnetMask, '255.255.255.252');
  assert.equal(s2.usableHosts, 2);

  const s50 = solveSubnetSizing(50);
  assert.equal(s50.cidr, 26);
  assert.equal(s50.subnetMask, '255.255.255.192');
  assert.equal(s50.usableHosts, 62);

  const s63 = solveSubnetSizing(63);
  assert.equal(s63.cidr, 25);
  assert.equal(s63.usableHosts, 126);

  const s300 = solveSubnetSizing(300);
  assert.equal(s300.cidr, 23);
  assert.equal(s300.subnetMask, '255.255.254.0');
  assert.equal(s300.usableHosts, 510);

  const gen = generateSubnetSizingProblem(2, () => 0.5);
  assert.ok(gen.usableHosts >= gen.requiredHosts);
  assert.ok(gen.cidr >= 16 && gen.cidr <= 30);
});

test('RAID & Backup Studio: interactive RAID fault-survival simulation & 7-day backup timeline blocks', () => {
  assert.equal(evaluateRaidArraySurvival('RAID 0', 4, 4, []).status, 'healthy');
  assert.equal(evaluateRaidArraySurvival('RAID 0', 4, 4, [1]).status, 'failed');

  const r5One = evaluateRaidArraySurvival('RAID 5', 4, 4, [2]);
  assert.equal(r5One.status, 'degraded');
  assert.equal(r5One.netCapacityTb, 12);
  assert.equal(evaluateRaidArraySurvival('RAID 5', 4, 4, [0, 2]).status, 'failed');

  assert.equal(evaluateRaidArraySurvival('RAID 6', 6, 4, [1, 4]).status, 'degraded');
  assert.equal(evaluateRaidArraySurvival('RAID 6', 6, 4, [0, 2, 5]).status, 'failed');

  // RAID 10 mirror-pair awareness: pair 0 = [0,1], pair 1 = [2,3]
  assert.equal(evaluateRaidArraySurvival('RAID 10', 4, 4, [0, 2]).status, 'degraded');
  assert.equal(evaluateRaidArraySurvival('RAID 10', 4, 4, [0, 1]).status, 'failed');

  const incBlocks = computeDailyBackupSizes('Incremental', 500, 40, 7);
  assert.equal(incBlocks.length, 7);
  assert.equal(incBlocks.reduce((acc, b) => acc + b.sizeGb, 0), 740);
  assert.equal(incBlocks.filter((b) => b.neededForFinalRestore).length, 7);

  const diffBlocks = computeDailyBackupSizes('Differential', 500, 40, 7);
  assert.equal(diffBlocks.reduce((acc, b) => acc + b.sizeGb, 0), 500 + 21 * 40);
  assert.equal(diffBlocks.filter((b) => b.neededForFinalRestore).length, 2);
  assert.equal(diffBlocks[0].neededForFinalRestore, true);
  assert.equal(diffBlocks[6].neededForFinalRestore, true);
});

test('Rapid Quiz 2.0: 300+ IHK questions with psychometric length balance (no longest-answer bias)', () => {
  assert.ok(ALL_QUESTIONS.length >= 300, `Expected >=300 questions, got ${ALL_QUESTIONS.length}`);

  const stats = computeOptionLengthBiasStats(ALL_QUESTIONS);
  assert.ok(
    stats.totalSingleChoice >= 275,
    `Expected >=275 single-choice questions, got ${stats.totalSingleChoice}`
  );
  assert.ok(
    stats.longestIsCorrectRateDe <= 0.35,
    `DE longest-is-correct rate too high: ${(stats.longestIsCorrectRateDe * 100).toFixed(1)}%`
  );
  assert.ok(
    stats.longestIsCorrectRateEn <= 0.35,
    `EN longest-is-correct rate too high: ${(stats.longestIsCorrectRateEn * 100).toFixed(1)}%`
  );
  assert.ok(
    stats.extremeLengthGapRateDe <= 0.15,
    `DE extreme length gap rate too high: ${(stats.extremeLengthGapRateDe * 100).toFixed(1)}%`
  );
  assert.ok(
    stats.extremeLengthGapRateEn <= 0.15,
    `EN extreme length gap rate too high: ${(stats.extremeLengthGapRateEn * 100).toFixed(1)}%`
  );
});

test('Rapid Quiz 2.0: option shuffling remaps correctIndices & distractorFeedback accurately and distributes positions', () => {
  const withFeedback = ALL_QUESTIONS.find(
    (q) => q.type === 'single' && q.options.length === 4 && q.distractorFeedback
  )!;
  assert.ok(withFeedback, 'Expected a single-choice question with distractorFeedback');

  const origCorrectText = withFeedback.options[withFeedback.correctIndices[0]].de;
  const origFeedbackPairs = Object.entries(withFeedback.distractorFeedback!).map(([idx, text]) => ({
    optionText: withFeedback.options[Number(idx)].de,
    feedbackDe: text.de,
  }));

  const positionHits = [0, 0, 0, 0];
  let seed = 1337;
  const seededRng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < 400; i++) {
    const shuffled = shuffleQuestionOptions(withFeedback, seededRng);
    assert.equal(shuffled.options.length, withFeedback.options.length);
    const newCorrectIdx = shuffled.correctIndices[0];
    assert.equal(shuffled.options[newCorrectIdx].de, origCorrectText);
    positionHits[newCorrectIdx] += 1;

    for (const pair of origFeedbackPairs) {
      const mappedIdx = shuffled.options.findIndex((o) => o.de === pair.optionText);
      assert.ok(mappedIdx >= 0);
      assert.equal(shuffled.distractorFeedback?.[mappedIdx]?.de, pair.feedbackDe);
    }
  }

  // Over 400 shuffles, every slot 0..3 must appear meaningfully (no fixed position bias)
  for (let slot = 0; slot < 4; slot++) {
    assert.ok(
      positionHits[slot] >= 60 && positionHits[slot] <= 140,
      `Position ${slot} hit count out of expected uniform range: ${positionHits[slot]}`
    );
  }
});

test('Rapid Quiz 2.0: true random queue respects anti-repeat deck memory and wraps cleanly', () => {
  const samplePool = ALL_QUESTIONS.slice(0, 20);
  let seed = 42;
  const seededRng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  // Round 1: draw 8 of 20
  const r1 = buildTrueRandomQueue(samplePool, 8, [], seededRng);
  assert.equal(r1.queue.length, 8);
  assert.equal(new Set(r1.queue.map((q) => q.id)).size, 8);
  assert.equal(r1.nextRecentIds.length, 8);

  // Round 2: draw next 8 — zero overlap with Round 1
  const r2 = buildTrueRandomQueue(samplePool, 8, r1.nextRecentIds, seededRng);
  assert.equal(r2.queue.length, 8);
  const r1Ids = new Set(r1.queue.map((q) => q.id));
  assert.ok(r2.queue.every((q) => !r1Ids.has(q.id)), 'Round 2 must not repeat Round 1 questions');
  assert.equal(r2.nextRecentIds.length, 16);

  // Round 3: only 4 unseen left -> draws remaining 4 unseen + wraps cleanly for the other 4
  const r3 = buildTrueRandomQueue(samplePool, 8, r2.nextRecentIds, seededRng);
  assert.equal(r3.queue.length, 8);
  assert.equal(new Set(r3.queue.map((q) => q.id)).size, 8);
  assert.equal(r3.nextRecentIds.length, 8, 'After wrapping, deck memory resets to the new round');

  // Verify buildRapidQuizSessionQueue supports both random and adaptive modes cleanly
  const emptyStats = {
    M1: { answered: 0, correct: 0, avgResponseTimeMs: 0, answeredQuestionIds: [] },
    M2: { answered: 0, correct: 0, avgResponseTimeMs: 0, answeredQuestionIds: [] },
    M3: { answered: 0, correct: 0, avgResponseTimeMs: 0, answeredQuestionIds: [] },
    M4: { answered: 0, correct: 0, avgResponseTimeMs: 0, answeredQuestionIds: [] },
    M5: { answered: 0, correct: 0, avgResponseTimeMs: 0, answeredQuestionIds: [] },
    M6: { answered: 0, correct: 0, avgResponseTimeMs: 0, answeredQuestionIds: [] },
    M7: { answered: 0, correct: 0, avgResponseTimeMs: 0, answeredQuestionIds: [] },
    M8: { answered: 0, correct: 0, avgResponseTimeMs: 0, answeredQuestionIds: [] },
  };
  const sessionRandom = buildRapidQuizSessionQueue({
    allQuestions: ALL_QUESTIONS,
    scope: 'MIXED',
    selectionMode: 'random',
    track: 'ALL',
    taskKind: 'ALL',
    queueSize: 12,
    moduleStats: emptyStats,
    mistakeVault: [],
    sm2Cards: {},
    recentIds: [],
    rng: seededRng,
  });
  assert.equal(sessionRandom.queue.length, 12);

  const sessionAdaptive = buildRapidQuizSessionQueue({
    allQuestions: ALL_QUESTIONS,
    scope: 'MIXED',
    selectionMode: 'adaptive',
    track: 'AP2',
    taskKind: 'THEORY',
    queueSize: 8,
    moduleStats: emptyStats,
    mistakeVault: [],
    sm2Cards: {},
    recentIds: [],
    rng: seededRng,
  });
  assert.equal(sessionAdaptive.queue.length, 8);
  assert.ok(sessionAdaptive.queue.every((q) => q.examPart !== 'AP1'));
});

test('Flashcard Forge 2.0: 156 atomic Blitz-Karten across 6 decks with strict brevity & bidirectional coverage', () => {
  assert.ok(
    CORE_FLASHCARDS.length >= 150,
    `Expected >= 150 atomic flashcards, got ${CORE_FLASHCARDS.length}`
  );
  assert.equal(FLASHCARD_DECKS.length, 6);

  const ids = new Set<string>();
  const deckCounts: Record<string, number> = {
    ports: 0,
    osi: 0,
    ip_cidr: 0,
    cli_sql: 0,
    infra_sec: 0,
    wiso_ihk: 0,
  };
  let reversibleCount = 0;

  for (const card of CORE_FLASHCARDS) {
    assert.ok(!ids.has(card.id), `Duplicate flashcard ID: ${card.id}`);
    ids.add(card.id);
    assert.ok(card.deckId && card.deckId in deckCounts, `Invalid deckId on ${card.id}`);
    deckCounts[card.deckId] += 1;

    // Strict brevity guard: atomic Blitz-Karten must never regress into long paragraphs
    assert.ok(card.front.de.trim().length > 0 && card.front.de.length <= 95, `front.de too long on ${card.id}: ${card.front.de.length}`);
    assert.ok(card.front.en.trim().length > 0 && card.front.en.length <= 95, `front.en too long on ${card.id}: ${card.front.en.length}`);
    assert.ok(card.back.de.trim().length > 0 && card.back.de.length <= 110, `back.de too long on ${card.id}: ${card.back.de.length}`);
    assert.ok(card.back.en.trim().length > 0 && card.back.en.length <= 110, `back.en too long on ${card.id}: ${card.back.en.length}`);
    assert.ok(card.examTip.de.trim().length > 0 && card.examTip.de.length <= 125, `examTip.de too long on ${card.id}: ${card.examTip.de.length}`);
    assert.ok(card.examTip.en.trim().length > 0 && card.examTip.en.length <= 125, `examTip.en too long on ${card.id}: ${card.examTip.en.length}`);

    if (card.reverseFront && card.reverseBack) {
      reversibleCount += 1;
      assert.ok(card.reverseFront.de.length <= 95 && card.reverseFront.en.length <= 95);
      assert.ok(card.reverseBack.de.length <= 110 && card.reverseBack.en.length <= 110);
    }
  }

  assert.ok(deckCounts.ports >= 25, `ports deck too small: ${deckCounts.ports}`);
  assert.ok(deckCounts.osi >= 25, `osi deck too small: ${deckCounts.osi}`);
  assert.ok(deckCounts.ip_cidr >= 20, `ip_cidr deck too small: ${deckCounts.ip_cidr}`);
  assert.ok(deckCounts.cli_sql >= 20, `cli_sql deck too small: ${deckCounts.cli_sql}`);
  assert.ok(deckCounts.infra_sec >= 20, `infra_sec deck too small: ${deckCounts.infra_sec}`);
  assert.ok(deckCounts.wiso_ihk >= 18, `wiso_ihk deck too small: ${deckCounts.wiso_ihk}`);
  assert.ok(reversibleCount >= 100, `Expected strong bidirectional coverage, got ${reversibleCount}`);
});

test('Flashcard Forge 2.0: bidirectional projection, SM-2 due prioritization, free practice fill & legacy fc_core cleanup', () => {
  const reversibleCard = CORE_FLASHCARDS.find((c) => c.reverseFront && c.reverseBack);
  assert.ok(reversibleCard);

  const normalProj = resolveFlashcardSides(reversibleCard, 'normal');
  assert.equal(normalProj.isReversed, false);
  assert.equal(normalProj.prompt.de, reversibleCard.front.de);
  assert.equal(normalProj.answer.de, reversibleCard.back.de);

  const reverseProj = resolveFlashcardSides(reversibleCard, 'reverse');
  assert.equal(reverseProj.isReversed, true);
  assert.equal(reverseProj.prompt.de, reversibleCard.reverseFront!.de);
  assert.equal(reverseProj.answer.de, reversibleCard.reverseBack!.de);

  const mixedNormal = resolveFlashcardSides(reversibleCard, 'mixed', () => 0.1);
  const mixedReverse = resolveFlashcardSides(reversibleCard, 'mixed', () => 0.9);
  assert.equal(mixedNormal.isReversed, false);
  assert.equal(mixedReverse.isReversed, true);

  // Non-reversible card gracefully falls back to normal even in reverse mode
  const oneWayCard = { ...reversibleCard, reverseFront: undefined, reverseBack: undefined };
  const oneWayProj = resolveFlashcardSides(oneWayCard, 'reverse');
  assert.equal(oneWayProj.isReversed, false);
  assert.equal(oneWayProj.prompt.de, oneWayCard.front.de);

  // Due prioritization & free-practice fill
  const sampleDeck = CORE_FLASHCARDS.slice(0, 12);
  const today = new Date('2026-06-15T12:00:00Z');
  const sm2Map: Record<string, ReturnType<typeof createInitialSm2State>> = {};
  for (let i = 0; i < sampleDeck.length; i++) {
    const c = sampleDeck[i];
    const base = createInitialSm2State(c.id, today);
    // Only first 3 cards are due today; remaining 9 scheduled in the future
    sm2Map[c.id] =
      i < 3
        ? { ...base, nextReviewDate: '2026-06-14' }
        : { ...base, repetitions: 2, interval: 6, nextReviewDate: '2026-06-25' };
  }

  const session = buildFlashcardSessionQueue({
    cards: sampleDeck,
    sm2Cards: sm2Map,
    roundSize: 8,
    direction: 'normal',
    fillWithPractice: true,
    today,
    rng: () => 0.42,
  });
  assert.equal(session.queue.length, 8);
  assert.equal(session.dueUsedCount, 3);
  assert.equal(session.isFreePractice, false);
  // First 3 items must be the due cards
  const first3Ids = new Set(session.queue.slice(0, 3).map((item) => item.card.id));
  assert.ok(sampleDeck.slice(0, 3).every((c) => first3Ids.has(c.id)));

  // Deck progress stats & human interval labels
  const stats = computeDeckStats(sampleDeck, sm2Map, today);
  assert.equal(stats.total, 12);
  assert.equal(stats.due, 3);
  assert.equal(stats.mastered, 9);
  assert.equal(stats.masteryPct, 75);
  assert.equal(formatReviewInterval(0, 'de'), 'nochmal');
  assert.equal(formatReviewInterval(1, 'de'), '1 Tag');
  assert.equal(formatReviewInterval(4, 'de'), '4 Tage');
  assert.equal(formatReviewInterval(1, 'en'), '1 day');
  assert.equal(formatReviewInterval(4, 'en'), '4 days');

  // Legacy retired fc_core_* SM-2 entries are dropped cleanly while custom user cards survive
  const hydrated = normalizeLoadedState({
    schemaVersion: 5,
    sm2Cards: {
      fc_core_legacy_999: {
        id: 'fc_core_legacy_999',
        easeFactor: 2.5,
        interval: 4,
        repetitions: 2,
        nextReviewDate: '2026-06-20',
      },
      fc_q_custom_1: {
        id: 'fc_q_custom_1',
        easeFactor: 2.4,
        interval: 2,
        repetitions: 1,
        nextReviewDate: '2026-06-16',
        customFront: { de: 'Eigene Frage', en: 'Custom Question' },
        customBack: { de: 'Eigene Antwort', en: 'Custom Answer' },
      },
    },
  });
  assert.equal('fc_core_legacy_999' in hydrated.sm2Cards, false);
  assert.equal('fc_q_custom_1' in hydrated.sm2Cards, true);
  assert.equal(hydrated.sm2Cards.fc_q_custom_1.customFront?.de, 'Eigene Frage');
});

test('Games Arcade catalog, OSI Cookie Clicker math, procedural generators & dataset integrity', () => {
  assert.equal(ALL_ARCADE_GAME_IDS.length, 7);
  assert.equal(ARCADE_GAMES.length, 7);
  assert.equal(new Set(ARCADE_GAMES.map((g) => g.id)).size, 7);
  assert.deepEqual(
    ARCADE_GAMES.map((g) => g.num),
    ['01', '02', '03', '04', '05', '06', '07']
  );
  assert.equal(ARCADE_GAMES.filter((g) => g.category === 'relaxed').length, 2);
  assert.equal(ARCADE_GAMES.filter((g) => g.category === 'action').length, 5);

  // OSI Cookie Clicker math & layer coverage
  assert.equal(OSI_GENERATORS.length, 7);
  const osiLayersCovered = new Set(OSI_SORT_CHALLENGES.map((c) => c.layer));
  for (let layer = 1; layer <= 7; layer++) {
    assert.ok(osiLayersCovered.has(layer as 1 | 2 | 3 | 4 | 5 | 6 | 7), `Missing OSI sort items for L${layer}`);
  }
  const baseClicker = createDefaultOsiClickerState();
  assert.equal(computeOsiBaseBps(baseClicker), 0);
  assert.equal(computeOsiClickPower(baseClicker), 1);
  assert.ok(getOsiGeneratorCost(1, 5) > getOsiGeneratorCost(1, 0));

  const upgradedClicker = {
    ...baseClicker,
    generators: { ...baseClicker.generators, 1: 5, 2: 2 },
    overclockLevel: 2,
    solvedChallenges: 4,
  };
  assert.ok(computeOsiBaseBps(upgradedClicker) > 20);
  assert.ok(computeOsiClickPower(upgradedClicker) > computeOsiClickPower(baseClicker));
  assert.equal(formatBytesCompact(512), '512 B');
  assert.equal(formatBytesCompact(2048), '2.0 KB');
  assert.equal(formatBytesCompact(2_500_000), '2.50 MB');

  // Port Invaders ammo generator
  assert.ok(PORT_DRONES.length >= 20);
  for (const drone of PORT_DRONES.slice(0, 8)) {
    const ammo = buildPortAmmoOptions(drone.port, () => 0.37);
    assert.equal(ammo.length, 4);
    assert.equal(new Set(ammo).size, 4);
    assert.ok(ammo.includes(drone.port));
  }

  // Binary Drop target generator
  const decTarget = generateBinaryDropTarget(1, () => 0.1);
  assert.ok(decTarget.value >= 1 && decTarget.value <= 255);
  assert.equal(decTarget.mode, 'DEC');
  const hexTarget = generateBinaryDropTarget(3, () => 0.1);
  assert.equal(hexTarget.mode, 'HEX');
  assert.ok(hexTarget.label.startsWith('0x'));

  // Remaining Arcade datasets sanity
  assert.ok(SUBNET_SNAKE_CHALLENGES.length >= 20);
  assert.ok(BREAKOUT_POWER_QUIZZES.length >= 16);
  assert.ok(SQL_KITCHEN_ORDERS.length >= 14);
  for (const order of SQL_KITCHEN_ORDERS) {
    assert.ok(order.solution.length >= 2);
    assert.ok(order.distractors.length >= 2);
  }
});

test('Schema v6 persistence sanitizes Arcade highscores & OSI Cookie Clicker saves safely', () => {
  const hydrated = normalizeLoadedState({
    schemaVersion: 5,
    profile: { displayName: 'Arcade Pro', xp: 300 },
    arcade: {
      records: {
        'port-invaders': { highScore: 2450, plays: 4, bestMetric: 'Wave 5', lastPlayedDate: '2026-12-12' },
        'unknown-game': { highScore: 999999, plays: 10 },
        __proto__: { highScore: 999999 },
      },
      osiClicker: {
        bytes: -100,
        totalBytes: 5400,
        totalClicks: 42,
        generators: { 1: 7, 2: -3, 99: 50 },
        unlockedLayers: [1, 2, 2, 99, -1],
        overclockLevel: 3,
        solvedChallenges: 8,
      },
      totalXpEarned: 420,
    },
  });

  assert.equal(hydrated.schemaVersion, 6);
  assert.equal(hydrated.profile.xp, 300);
  assert.equal(hydrated.arcade.records['port-invaders']?.highScore, 2450);
  assert.equal(hydrated.arcade.records['port-invaders']?.plays, 4);
  assert.equal('unknown-game' in hydrated.arcade.records, false);
  assert.equal(Object.prototype.hasOwnProperty.call(hydrated.arcade.records, '__proto__'), false);
  assert.equal(hydrated.arcade.osiClicker.bytes, 0);
  assert.equal(hydrated.arcade.osiClicker.totalBytes, 5400);
  assert.equal(hydrated.arcade.osiClicker.generators[1], 7);
  assert.equal(hydrated.arcade.osiClicker.generators[2], 0);
  assert.deepEqual(hydrated.arcade.osiClicker.unlockedLayers, [1, 2]);
  assert.equal(hydrated.arcade.totalXpEarned, 420);
});

test('OSI Cookie Clicker 3.0: 40 power-ups, 3 active skills, 8 prestige nodes, 18 achievements, runBytes prestige fix, x25 bulk & 8h offline cap', () => {
  assert.equal(OSI_UPGRADES.length, 40);
  assert.equal(new Set(OSI_UPGRADES.map((u) => u.id)).size, 40);
  assert.equal(OSI_ACTIVE_SKILLS.length, 3);
  assert.equal(OSI_PRESTIGE_NODES.length, 8);
  assert.equal(new Set(OSI_PRESTIGE_NODES.map((n) => n.id)).size, 8);
  assert.equal(OSI_CLICKER_ACHIEVEMENTS.length, 18);
  assert.equal(new Set(OSI_CLICKER_ACHIEVEMENTS.map((a) => a.id)).size, 18);
  assert.ok(OSI_SORT_CHALLENGES.length >= 50);
  assert.ok(OSI_COMEDY_TICKER.length >= 45);
  assert.ok(OSI_INCIDENTS.length >= 14);

  // Every OSI layer 1..7 covered by incidents and >= 6 sort items
  for (let layer = 1; layer <= 7; layer++) {
    assert.ok(
      OSI_INCIDENTS.some((i) => i.layer === layer),
      `Missing comedy incident for L${layer}`
    );
    assert.ok(
      OSI_SORT_CHALLENGES.filter((c) => c.layer === layer).length >= 6,
      `Expected >= 6 OSI cards for L${layer}`
    );
  }

  // Anti-exploit: cannot unlock L7 at 0 bytes, must unlock sequentially & hit milestone
  const fresh = createDefaultOsiClickerState();
  assert.equal(canUnlockOsiLayer(fresh, 7), false);
  assert.equal(canUnlockOsiLayer(fresh, 2), false);
  assert.equal(canUnlockOsiLayer({ ...fresh, totalBytes: 50 }, 2), true);
  assert.equal(canUnlockOsiLayer({ ...fresh, totalBytes: 500_000 }, 3), false); // L2 still locked!

  // Bulk x1 / x10 / x25 / MAX purchase math
  const q1 = computeBulkGeneratorPurchase(1, 0, 500, '1');
  const q10 = computeBulkGeneratorPurchase(1, 0, 500, '10');
  const q25 = computeBulkGeneratorPurchase(1, 0, 50_000, '25');
  const qMax = computeBulkGeneratorPurchase(1, 0, 500, 'max');
  assert.equal(q1.count, 1);
  assert.equal(q10.count, 10);
  assert.equal(q25.count, 25);
  assert.ok(q10.totalCost > q1.totalCost * 10);
  assert.ok(q25.totalCost > q10.totalCost);
  assert.ok(qMax.count > 1 && qMax.totalCost <= 500);

  // Power-up multipliers, Crits, Mega-Crits, Auto-Drones, Combo Grace & Fever
  const decked = {
    ...fresh,
    unlockedLayers: [1, 2, 3],
    generators: { ...fresh.generators, 1: 10, 2: 5 },
    purchasedUpgrades: [
      'up_cherry_mx',
      'up_espresso_iv',
      'up_rubber_duck',
      'up_liquid_metal',
      'up_l1_zipties',
      'up_dual_wan',
      'up_fips_drone_2',
      'up_admin_mate',
      'up_layer8_shield',
    ],
  };
  const stats = computeOsiStats(decked);
  assert.ok(stats.baseBps > computeOsiBaseBps({ ...decked, purchasedUpgrades: [] }) * 1.5);
  assert.ok(stats.clickPower > computeOsiClickPower({ ...decked, purchasedUpgrades: [] }) * 2);
  assert.equal(stats.critMultiplier, 9);
  assert.equal(stats.megaCritChance, 0.06);
  assert.equal(stats.autoClicksPerSec, 5);
  assert.equal(stats.overdriveDurationSec, 30);
  assert.equal(stats.comboGraceMs, 1600);
  const withCaffeine = computeOsiStats({
    ...decked,
    purchasedUpgrades: [...decked.purchasedUpgrades, 'up_caffeine_fever'],
  });
  assert.equal(withCaffeine.comboGraceMs, 2600);

  assert.equal(getComboTier(0).multiplier, 1);
  assert.equal(getComboTier(12).multiplier, 1.5);
  assert.equal(getComboTier(30).multiplier, 2);
  assert.equal(getComboTier(55).isFever, true);
  assert.equal(getComboTier(55).multiplier, 3);

  // Achievements & Coolant multiplier scaling
  const achieverState = {
    ...decked,
    totalClicks: 100,
    totalBytes: 25_000,
    runBytes: 25_000,
    solvedChallenges: 5,
    incidentsResolved: 5,
    bestCombo: 55,
    totalCrits: 25,
    goldenCaught: 5,
    skillsUsed: 10,
  };
  const unlockedNow = evaluateOsiAchievements(achieverState);
  assert.ok(unlockedNow.length >= 6);
  const withAch = { ...achieverState, unlockedAchievements: unlockedNow };
  assert.ok(getCoolantMultiplier(withAch) > 1.15);
  const withCoolantBoost = {
    ...withAch,
    purchasedUpgrades: [...withAch.purchasedUpgrades, 'up_rack_liquid_cool'],
    prestigeNodes: ['oc_coolant_surge'],
  };
  assert.ok(getCoolantMultiplier(withCoolantBoost) > getCoolantMultiplier(withAch));

  // Prestige Overclock: resets runBytes so L2-L7 cannot be instantly unlocked after reset
  const readyForOverclock = {
    ...decked,
    bytes: 600_000,
    totalBytes: 1_200_000,
    runBytes: 600_000,
    unlockedLayers: [1, 2, 3, 4, 5, 6, 7],
  };
  assert.equal(canTriggerOverclock(readyForOverclock), true);
  const pendingCores = computePendingOverclockCores(readyForOverclock);
  assert.ok(pendingCores >= 3);
  const { nextState: afterReset, earnedCores } = buildOverclockResetState(readyForOverclock, 1_750_000_000_000);
  assert.equal(earnedCores, pendingCores);
  assert.equal(afterReset.overclockLevel, 1);
  assert.equal(afterReset.totalBytes, 1_200_000);
  assert.equal(afterReset.runBytes, 0);
  assert.equal(getEffectiveRunBytes(afterReset), 0);
  assert.deepEqual(afterReset.unlockedLayers, [1]);
  assert.equal(canUnlockOsiLayer(afterReset, 2), false); // Prestige exploit fixed!
  assert.equal(canPurchasePrestigeNode(afterReset, 'oc_starter_rack'), true);
  assert.equal(canPurchasePrestigeNode(afterReset, 'oc_auto_layer2'), false); // Requires oc_starter_rack first

  // Special comet deterministic distribution
  assert.equal(rollSpecialCometKind(() => 0.1), 'golden');
  assert.equal(rollSpecialCometKind(() => 0.5), 'clickstorm');
  assert.equal(rollSpecialCometKind(() => 0.75), 'jackpot');
  assert.equal(rollSpecialCometKind(() => 0.95), 'glitch');

  // Late-game byte formatting up to PB & EB
  assert.ok(formatBytesCompact(2.5e15).endsWith('PB'));
  assert.ok(formatBytesCompact(4.2e18).endsWith('EB'));

  // Offline earnings: < 2 min yields 0, > 10h capped at 4h/50% (default) or 8h/75% (with oc_ups_8h)
  const now = 1_750_000_000_000;
  assert.equal(computeOfflineEarnings({ ...decked, lastSavedAt: now - 60_000 }, now).earnedBytes, 0);
  const longAway = computeOfflineEarnings({ ...decked, lastSavedAt: now - 36_000_000 }, now);
  assert.equal(longAway.elapsedSeconds, 14400);
  assert.equal(longAway.earnedBytes, Math.floor(stats.baseBps * 14400 * 0.5));
  const withUps8h = { ...decked, prestigeNodes: ['oc_ups_8h'], lastSavedAt: now - 36_000_000 };
  const upsAway = computeOfflineEarnings(withUps8h, now);
  assert.equal(upsAway.elapsedSeconds, 28800);
  assert.equal(upsAway.earnedBytes, Math.floor(computeOsiBaseBps(withUps8h) * 28800 * 0.75));

  // Persistence strips unknown/bogus upgrade, prestige, and achievement IDs while preserving valid ones
  const hydrated = normalizeLoadedState({
    schemaVersion: 6,
    arcade: {
      osiClicker: {
        bytes: 100,
        totalBytes: 500,
        runBytes: 320,
        totalClicks: 25,
        generators: { 1: 3 },
        unlockedLayers: [1],
        overclockCores: 7,
        prestigeNodes: ['oc_starter_rack', 'bogus_node_999'],
        purchasedUpgrades: ['up_cherry_mx', 'bogus_hack_999'],
        unlockedAchievements: ['ach_first_packet', 'bogus_ach_999'],
        incidentsResolved: 4,
        bestCombo: 52,
        totalCrits: 9,
        goldenCaught: 3,
        skillsUsed: 6,
        lastSavedAt: now,
      },
    },
  });
  assert.deepEqual(hydrated.arcade.osiClicker.purchasedUpgrades, ['up_cherry_mx']);
  assert.deepEqual(hydrated.arcade.osiClicker.prestigeNodes, ['oc_starter_rack']);
  assert.deepEqual(hydrated.arcade.osiClicker.unlockedAchievements, ['ach_first_packet']);
  assert.equal(hydrated.arcade.osiClicker.runBytes, 320);
  assert.equal(hydrated.arcade.osiClicker.overclockCores, 7);
  assert.equal(hydrated.arcade.osiClicker.incidentsResolved, 4);
  assert.equal(hydrated.arcade.osiClicker.bestCombo, 52);
  assert.equal(hydrated.arcade.osiClicker.totalCrits, 9);
  assert.equal(hydrated.arcade.osiClicker.goldenCaught, 3);
  assert.equal(hydrated.arcade.osiClicker.skillsUsed, 6);
});

test('Port Invaders 2.0: 28 IHK ports, Wave 1 tiering, Boss shields, Power-Ups, Port King ranks & Voice Announcer lines', () => {
  assert.equal(PORT_DRONES.length, 28);
  assert.equal(new Set(PORT_DRONES.map((p) => p.port)).size, 28);
  assert.equal(PORT_BOSS_ARCHETYPES.length, 3);
  assert.equal(Object.keys(PORT_POWERUPS).length, 3);

  // Wave 1 focuses on Tier-1 core IHK ports
  for (let i = 0; i < 12; i++) {
    const picked = pickPortDroneForWave(1, [], () => (i * 0.08) % 0.99);
    assert.equal(picked.tier, 1);
  }

  // Boss shield queue yields unique ports matching requested phase count
  const bossShields = buildBossShieldQueue(4, () => 0.23);
  assert.equal(bossShields.length, 4);
  assert.equal(new Set(bossShields.map((s) => s.port)).size, 4);

  // Hype rank progression reaches Overdrive at 8 and Port King at 12
  assert.equal(getPortInvadersRank(0).multiplier, 1);
  assert.equal(getPortInvadersRank(4).multiplier, 1.5);
  assert.equal(getPortInvadersRank(8).isOverdrive, true);
  assert.equal(getPortInvadersRank(12).isPortKing, true);
  assert.equal(getPortInvadersRank(12).multiplier, 3);
});

test('Packet Breakout 2.0: 8 complex 12-col formations, 5 power-up capsules, 24 IT quizzes, EMP 3x3 blast & Breakout King combo tiers', () => {
  assert.equal(BREAKOUT_LEVELS.length, 8);
  assert.equal(BREAKOUT_CAPSULE_KINDS.length, 5);
  assert.equal(Object.keys(BREAKOUT_CAPSULES).length, 5);
  assert.ok(BREAKOUT_POWER_QUIZZES.length >= 24);

  // Every handcrafted level generates a large, complex 12-col formation with EMP, Gold & Armor bricks
  for (let lvl = 1; lvl <= 8; lvl++) {
    const { meta, bricks } = createBreakoutLevel(lvl, 760);
    assert.equal(meta.index, lvl);
    assert.ok(bricks.length >= 48, `Level ${lvl} has too few bricks: ${bricks.length}`);
    assert.ok(bricks.some((b) => b.type === 'emp'), `Level ${lvl} missing EMP brick`);
    assert.ok(bricks.some((b) => b.type === 'gold'), `Level ${lvl} missing Gold VIP brick`);
    assert.ok(bricks.some((b) => b.type === 'armor'), `Level ${lvl} missing Armor brick`);
  }

  // Cycle 2 (Level 9) scales armor HP above Cycle 1 (Level 1)
  const l1Armor = createBreakoutLevel(1).bricks.find((b) => b.type === 'armor')!;
  const l9Armor = createBreakoutLevel(9).bricks.find((b) => b.type === 'armor')!;
  assert.ok(l9Armor.hp > l1Armor.hp, 'Cycle 2 armor bricks should scale HP');

  // EMP 3x3 adjacency finds immediate neighbors (Chebyshev distance <= 1) and excludes self
  const l1Bricks = createBreakoutLevel(1).bricks;
  const empIdx = l1Bricks.findIndex((b) => b.type === 'emp');
  assert.ok(empIdx >= 0);
  const empTargets = findEmpBlastIndices(l1Bricks, empIdx);
  assert.ok(empTargets.length >= 4 && empTargets.length <= 8);
  assert.equal(empTargets.includes(empIdx), false);

  // Combo rank progression hits Fever at 4, Hyper-Flow at 8, Breakout King x3 at 15
  assert.equal(getBreakoutComboRank(0).multiplier, 1);
  assert.equal(getBreakoutComboRank(4).multiplier, 1.5);
  assert.equal(getBreakoutComboRank(8).isFever, true);
  assert.equal(getBreakoutComboRank(15).multiplier, 3);
});

test('Subnet Snake 2.0: 40 CIDR/VLSM/IPv6 challenges, 24x14 sectors with NAT portals, 4 tactical power-ups & Subnet King ranks', () => {
  assert.equal(SNAKE_GRID_COLS, 24);
  assert.equal(SNAKE_GRID_ROWS, 14);
  assert.equal(SUBNET_SNAKE_CHALLENGES.length, 40);
  assert.equal(new Set(SUBNET_SNAKE_CHALLENGES.map((c) => c.id)).size, 40);
  assert.equal(SNAKE_ARENA_SECTORS.length, 4);
  assert.equal(SNAKE_POWERUP_KINDS.length, 4);
  assert.equal(Object.keys(SNAKE_POWERUPS).length, 4);

  // Every challenge has 3 unique distractors none matching correct answer, plus non-empty bilingual prompt & explain
  for (const ch of SUBNET_SNAKE_CHALLENGES) {
    assert.ok(ch.prompt.de.length > 5 && ch.prompt.en.length > 5);
    assert.ok(ch.explain.de.length > 5 && ch.explain.en.length > 5);
    assert.equal(ch.distractors.length, 3);
    assert.equal(ch.distractors.includes(ch.correct), false, `Distractor matches correct on ${ch.id}`);
  }

  // Progressive difficulty starts with Tier 1 for opening challenges and unlocks Tier 3 by 10+ solved
  for (let i = 0; i < 8; i++) {
    const opening = pickSubnetSnakeChallenge(0, undefined, () => (i * 0.11) % 0.99);
    assert.equal(opening.tier, 1);
  }
  assert.equal(getSectorForSolvedCount(0).index, 1);
  assert.equal(getSectorForSolvedCount(5).index, 2);
  assert.ok(getSectorForSolvedCount(5).portal !== null);
  assert.equal(getSectorForSolvedCount(15).index, 4);

  // Rank ladder hits Overdrive at 6 and Subnet King x3 at 10
  assert.equal(getSubnetSnakeRank(0).multiplier, 1);
  assert.equal(getSubnetSnakeRank(3).multiplier, 1.5);
  assert.equal(getSubnetSnakeRank(6).isOverdrive, true);
  assert.equal(getSubnetSnakeRank(10).isKing, true);
  assert.equal(getSubnetSnakeRank(10).multiplier, 3);
});

test('Binary Drop 2.0: manual 8-bit bowl forging (↑/↓ + Enter), Auto-Bit power-up, bowl scaling & Binary King ranks', () => {
  assert.equal(BIT_WEIGHTS.length, 8);
  assert.equal(
    BIT_WEIGHTS.reduce((sum, w) => sum + w, 0),
    255
  );
  assert.deepEqual(Object.keys(BINARY_DROP_POWERUPS).sort(), ['autobit', 'freeze', 'heal']);

  // Bit decomposition & nibble-grouped 8-bit formatting
  assert.deepEqual(decomposeToBits(42), [32, 8, 2]);
  assert.deepEqual(decomposeToBits(0), []);
  assert.deepEqual(decomposeToBits(255), [128, 64, 32, 16, 8, 4, 2, 1]);
  assert.equal(formatBinary8(42), '0010 1010');
  assert.equal(formatBinary8(192), '1100 0000');

  // ArrowUp ('bigger') steps toward 128 (index 0); ArrowDown ('smaller') steps toward 1 (index 7)
  assert.equal(stepSelectedBitIndex(4, 'bigger'), 3);
  assert.equal(stepSelectedBitIndex(0, 'bigger'), 0);
  assert.equal(stepSelectedBitIndex(4, 'smaller'), 5);
  assert.equal(stepSelectedBitIndex(7, 'smaller'), 7);

  // Enter toggle adds and removes exact bit weights cleanly
  const forged = toggleBitAt([0, 0, 0, 0, 0, 0, 0, 0], 2);
  assert.equal(forged.added, true);
  assert.equal(forged.weight, 32);
  assert.deepEqual(forged.nextBits, [0, 0, 1, 0, 0, 0, 0, 0]);
  const removed = toggleBitAt(forged.nextBits, 2);
  assert.equal(removed.added, false);
  assert.deepEqual(removed.nextBits, [0, 0, 0, 0, 0, 0, 0, 0]);

  // Missing bits & Auto-Bit Forge helper adds largest missing bit (or strips wrong extra bit)
  assert.deepEqual(getMissingBitWeights(42, forged.nextBits), [8, 2]);
  const auto1 = applyAutoBitForge(42, forged.nextBits);
  assert.equal(auto1.added, true);
  assert.equal(auto1.changedWeight, 8);
  const withWrongExtra = [1, 0, 1, 0, 1, 0, 1, 0]; // 128 + 42
  const autoFix = applyAutoBitForge(42, withWrongExtra);
  assert.equal(autoFix.added, false);
  assert.equal(autoFix.changedWeight, 128);

  // Forging bowl width physically scales from empty (52px) -> mid -> full (142px)
  const wEmpty = computeBowlWidth(0, 0);
  const wMid = computeBowlWidth(42, 3);
  const wFull = computeBowlWidth(255, 8);
  assert.equal(wEmpty, 52);
  assert.equal(wFull, 142);
  assert.ok(wEmpty < wMid && wMid < wFull, 'Bowl width must strictly expand as bits are forged');

  // Target generator produces valid 8-bit DEC/HEX drops across levels
  const t1 = generateBinaryDropTarget(1, () => 0.25);
  assert.ok(t1.value >= 1 && t1.value <= 255);
  assert.equal(t1.mode, 'DEC');
  const t3Hex = generateBinaryDropTarget(3, () => 0.2);
  assert.ok(t3Hex.value >= 1 && t3Hex.value <= 255);
  assert.equal(t3Hex.mode, 'HEX');
  assert.ok(t3Hex.label.startsWith('0x'));

  // Combo rank progression: Bit Runner x1 -> Byte Forger x1.5 -> Hex Overdrive x2 -> Binary King x3
  assert.equal(getBinaryDropRank(0).multiplier, 1);
  assert.equal(getBinaryDropRank(3).multiplier, 1.5);
  assert.equal(getBinaryDropRank(6).isOverdrive, true);
  assert.equal(getBinaryDropRank(6).multiplier, 2);
  assert.equal(getBinaryDropRank(10).isKing, true);
  assert.equal(getBinaryDropRank(10).multiplier, 3);
});

test('IHK Exam Simulator 3.0: exact 100-point multi-format blueprints, German math parser, rubric grader & lesson link integrity', () => {
  // 1. German & English number parsing (incl. 3-decimal disambiguation)
  assert.equal(parseGermanNumber('171,8'), 171.8);
  assert.equal(parseGermanNumber('15.180,50 €'), 15180.5);
  assert.equal(parseGermanNumber('102 Min.'), 102);
  assert.equal(parseGermanNumber('1.35'), 1.35);
  assert.equal(parseGermanNumber('1.350', 1.35), 1.35);
  assert.equal(parseGermanNumber('2.400', 2400), 2400);
  assert.equal(parseGermanNumber('15.180'), 15180);
  assert.equal(parseGermanNumber('   '), null);

  // 2. Every preset in official, compact, and relaxed timing sums to EXACTLY 100 IHK points
  for (const preset of EXAM_PRESETS) {
    for (const mode of ['official', 'compact', 'relaxed'] as const) {
      const bp = buildExamBlueprint(preset, mode, true, ALL_QUESTIONS);
      assert.equal(
        bp.totalPoints,
        100,
        `Blueprint ${preset.id}/${mode} must sum to exactly 100 points, got ${bp.totalPoints}`
      );
      const summed = bp.tasks.reduce((acc, task) => acc + task.points, 0);
      assert.equal(summed, 100, `Sum of task.points for ${preset.id}/${mode} must be 100`);
      assert.ok(bp.situations.length >= 2, `${preset.id} must have >= 2 Handlungssituationen`);
      assert.ok(
        bp.tasks.some((t) => t.kind === 'choice'),
        `${preset.id} must include choice tasks`
      );
      assert.ok(
        bp.tasks.some((t) => t.kind === 'numeric'),
        `${preset.id} must include numeric tasks`
      );
      assert.ok(
        bp.tasks.some((t) => t.kind === 'short-text'),
        `${preset.id} must include short-text operator tasks`
      );
      if (mode === 'official') {
        assert.equal(
          bp.allowFormulaSheet,
          false,
          'Official IHK mode must always lock the formula sheet'
        );
        assert.ok(getPresetDurationMinutes(preset, 'official') > 0);
      } else if (mode === 'relaxed') {
        assert.equal(bp.durationMinutes, 0);
        assert.equal(bp.allowFormulaSheet, true);
      }
    }
  }

  // 3. Official written sections follow IHK Oldenburg / ZPA AO-2020 structure
  const bpAp1 = buildExamBlueprint(EXAM_PRESETS[0], 'official', false, ALL_QUESTIONS);
  assert.ok(
    bpAp1.tasks.some((t) => t.kind === 'case-nutzwert'),
    'AP1 must embed classic Nutzwertanalyse case'
  );
  assert.ok(
    !bpAp1.tasks.some((t) => t.kind === 'case-cpm'),
    'AP1 must no longer embed CPM case'
  );
  assert.equal(
    bpAp1.tasks[bpAp1.tasks.length - 1]?.kind,
    'case-nutzwert',
    'Last AP1 task must be Nutzwertanalyse'
  );
  assert.ok(
    bpAp1.tasks.filter((t) => t.kind === 'numeric').length >= 5,
    'AP1 official must include at least 5 parametric numeric tasks'
  );

  const bpAp2P1 = buildExamBlueprint(EXAM_PRESETS[1], 'official', false, ALL_QUESTIONS);
  assert.ok(bpAp2P1.tasks.some((t) => t.kind === 'case-vlsm'), 'AP2 Part 1 must embed VLSM case');
  assert.ok(
    bpAp2P1.tasks.some((t) => t.kind === 'numeric' && t.spec.id === 'num_ap2p1_ipv6_subnets'),
    'AP2 Part 1 official must include IPv6 subnetting task'
  );

  const bpAp2P2 = buildExamBlueprint(EXAM_PRESETS[2], 'official', false, ALL_QUESTIONS);
  assert.ok(
    bpAp2P2.tasks.some((t) => t.kind === 'case-firewall') &&
      bpAp2P2.tasks.some((t) => t.kind === 'case-sql'),
    'AP2 Part 2 must embed Firewall ACL + SQL cases'
  );

  const bpWiso = buildExamBlueprint(EXAM_PRESETS[3], 'official', false, ALL_QUESTIONS);
  assert.ok(!bpWiso.tasks.some((t) => t.kind === 'case-cpm'), 'WiSo must not embed CPM');
  assert.ok(
    bpWiso.tasks.every((t) => t.moduleId === 'M8'),
    'WiSo must exclusively contain authentic M8 WiSo tasks'
  );
  assert.ok(
    bpWiso.tasks.filter((t) => t.kind === 'numeric').length >= 4,
    'WiSo official must include at least 4 authentic M8 numeric calculations'
  );

  // 4. Numeric grading: exact, tolerance, partial credit, wrong
  const powerTask = EXAM_NUMERIC_TASKS.find((n) => n.id === 'num_ap1_power_socket')!;
  assert.equal(gradeNumericTask(powerTask, '11', 6).status, 'full');
  assert.equal(gradeNumericTask(powerTask, '11 PCs', 6).status, 'full');
  assert.equal(gradeNumericTask(powerTask, '12', 6).status, 'wrong');

  const procTask = EXAM_NUMERIC_TASKS.find((n) => n.id === 'num_ap1_procurement')!;
  assert.equal(gradeNumericTask(procTask, '15.180 €', 8).status, 'full');
  assert.equal(gradeNumericTask(procTask, '15400', 8).status, 'partial');
  assert.equal(gradeNumericTask(procTask, '9000', 8).status, 'wrong');

  const transferTask = EXAM_NUMERIC_TASKS.find((n) => n.id === 'num_ap1_transfer')!;
  assert.equal(gradeNumericTask(transferTask, '171,8', 8).status, 'full');
  assert.equal(gradeNumericTask(transferTask, '172,1 s', 8).status, 'full');

  const svTask = EXAM_NUMERIC_TASKS.find((n) => n.id === 'num_wiso_brutto_netto_sv')!;
  assert.equal(gradeNumericTask(svTask, '715,70 €', 8).status, 'full');

  // 5. Short-text rubric grading: every official model answer must score full credit, plus anti-false-positive checks
  for (const txt of EXAM_SHORT_TEXT_TASKS) {
    const modelRes = gradeShortTextTask(txt, txt.modelAnswer.de, 8);
    assert.equal(
      modelRes.status,
      'full',
      `Model answer for ${txt.id} must score full credit against its own rubric`
    );
    assert.equal(modelRes.earnedPoints, 8);
  }
  const specsTask = EXAM_SHORT_TEXT_TASKS.find((s) => s.id === 'txt_ap1_specs')!;
  assert.equal(
    gradeShortTextTask(specsTask, 'Ich weiß nicht was wie geht', 8).earnedPoints,
    0,
    'Nonsense sentence containing stopwords "was"/"wie" must score 0'
  );
  const dsgvoTask = EXAM_SHORT_TEXT_TASKS.find((s) => s.id === 'txt_ap1_dsgvo')!;
  const partialShortRes = gradeShortTextTask(
    dsgvoTask,
    'Wir schließen einen AVV nach Art. 28 ab und nutzen TLS-Verschlüsselung.',
    8
  );
  assert.equal(partialShortRes.status, 'partial');
  assert.ok(partialShortRes.earnedPoints > 0 && partialShortRes.earnedPoints < 8);
  assert.equal(gradeShortTextTask(dsgvoTask, '', 8).earnedPoints, 0);

  // 5b. Nutzwertanalyse case grader (German comma, full credit, partial credit)
  const nwaScenario = NUTZWERT_EXAM_SCENARIOS[0];
  const fullNwa = gradeNutzwertSubmission(nwaScenario.criteria, {
    rows: {
      c_tco: { weightedA: '2,8', weightedB: '3,6' },
      c_sla: { weightedA: '2,7', weightedB: '1,5' },
      c_ergo: { weightedA: '1,6', weightedB: '1,2' },
      c_exp: { weightedA: '0,8', weightedB: '0,7' },
    },
    totalA: '7,9',
    totalB: '7,0',
    selectedWinner: 'A',
  });
  assert.equal(fullNwa.points, 12);
  assert.equal(fullNwa.maxPoints, 12);
  assert.equal(fullNwa.winnerCorrect, true);

  const partialNwa = gradeNutzwertSubmission(nwaScenario.criteria, {
    rows: {
      c_tco: { weightedA: '2,8', weightedB: '3,6' },
      c_sla: { weightedA: '0', weightedB: '0' },
    },
    totalA: '7,9',
    totalB: '7,0',
    selectedWinner: 'B',
  });
  assert.equal(partialNwa.points, 4);
  assert.equal(partialNwa.winnerCorrect, false);

  // 6. End-to-end blueprint evaluation produces 100/100 on empty = 0 and awards full case-nutzwert points
  const emptyEval = evaluateExamBlueprint(bpAp2P2, {});
  assert.equal(emptyEval.points100, 0);
  assert.equal(emptyEval.maxPoints, 100);
  assert.equal(emptyEval.grade.passed, false);
  assert.equal(emptyEval.bySituation.length, bpAp2P2.situations.length);

  const nwaTask = bpAp1.tasks.find((t) => t.kind === 'case-nutzwert')!;
  const solvedChosenNwa = solveNutzwertanalyse(nwaTask.scenario.criteria);
  const nwaRowsInput = Object.fromEntries(
    solvedChosenNwa.rows.map((r) => [
      r.id,
      {
        weightedA: r.weightedA.toFixed(1).replace('.', ','),
        weightedB: r.weightedB.toFixed(1).replace('.', ','),
      },
    ])
  );
  const ap1NwaOnlyEval = evaluateExamBlueprint(bpAp1, {
    [nwaTask.id]: {
      kind: 'case-nutzwert',
      input: {
        rows: nwaRowsInput,
        totalA: solvedChosenNwa.totalA.toFixed(1).replace('.', ','),
        totalB: solvedChosenNwa.totalB.toFixed(1).replace('.', ','),
        selectedWinner: solvedChosenNwa.winner === 'B' ? 'B' : 'A',
      },
    },
  });
  const nwaResult = ap1NwaOnlyEval.taskResults.find((r) => r.taskId === nwaTask.id)!;
  assert.equal(nwaResult.status, 'full');
  assert.equal(nwaResult.earnedPoints, 12);

  // 7. Every referenced lessonId in EXAM_NUMERIC_TASKS & EXAM_SHORT_TEXT_TASKS exists in CLASSROOM_LESSONS
  const validLessonIds = new Set(CLASSROOM_LESSONS.map((les) => les.id));
  for (const num of EXAM_NUMERIC_TASKS) {
    if (num.lessonId) {
      assert.ok(
        validLessonIds.has(num.lessonId),
        `Numeric task ${num.id} references unknown lessonId ${num.lessonId}`
      );
    }
  }
  for (const txt of EXAM_SHORT_TEXT_TASKS) {
    if (txt.lessonId) {
      assert.ok(
        validLessonIds.has(txt.lessonId),
        `Short-text task ${txt.id} references unknown lessonId ${txt.lessonId}`
      );
    }
  }
});

test('OSI & Ports Studio: 7 full OSI layers, 40+ IHK entries, 4 randomized training modes & Port Explorer', () => {
  // 1. All 7 OSI layers present and richly populated
  assert.equal(OSI_LAYERS.length, 7);
  const layerNums = OSI_LAYERS.map((l) => l.layer).sort((a, b) => a - b);
  assert.deepEqual(layerNums, [1, 2, 3, 4, 5, 6, 7]);
  for (const layer of OSI_LAYERS) {
    assert.ok(layer.pdu.de.length > 0 && layer.pdu.en.length > 0);
    assert.ok(layer.devices.length >= 2);
    assert.ok(layer.simpleAnalogy.de.length > 10);
  }

  // 2. 40+ unique protocol entries spanning all 7 OSI layers with valid security pairs
  assert.ok(OSI_PORT_MATRIX.length >= 40, `Expected >=40 OSI entries, got ${OSI_PORT_MATRIX.length}`);
  assert.ok(OSI_TOWER_EXTRA_ITEMS.length >= 15);
  const entryMap = new Map(OSI_PORT_MATRIX.map((e) => [e.id, e]));
  assert.equal(entryMap.size, OSI_PORT_MATRIX.length, 'Duplicate IDs in OSI_PORT_MATRIX');

  for (let lNum = 1; lNum <= 7; lNum++) {
    const countOnLayer = OSI_PORT_MATRIX.filter((e) => e.osiLayer === lNum).length;
    assert.ok(countOnLayer >= 2, `Expected >=2 entries on OSI Layer ${lNum}, got ${countOnLayer}`);
  }
  for (const e of OSI_PORT_MATRIX) {
    if (e.pairedProtocolId) {
      assert.ok(
        entryMap.has(e.pairedProtocolId),
        `Entry ${e.id} references missing pairedProtocolId ${e.pairedProtocolId}`
      );
    }
  }

  // 3. Deterministic seeded RNG for mode generators
  let seed = 42;
  const rng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  // Mode 1: All 5 matrix variants produce 5 valid, unambiguous items
  const variants: MatrixVariantId[] = [
    'proto-port-transport',
    'port-proto-purpose',
    'proto-osi-pdu',
    'insecure-to-secure',
    'proto-port-osi',
  ];
  for (const v of variants) {
    const round = generateMatrixRound(OSI_PORT_MATRIX, 'all', v, rng);
    assert.equal(round.variant, v);
    assert.equal(round.items.length, 5, `Variant ${v} should produce 5 items`);
    const col2Keys = new Set(round.col2Options.map((o) => o.key));
    const col3Keys = new Set(round.col3Options.map((o) => o.key));
    for (const item of round.items) {
      assert.ok(col2Keys.has(item.col2Key), `Missing col2Key ${item.col2Key} in ${v}`);
      assert.ok(col3Keys.has(item.col3Key), `Missing col3Key ${item.col3Key} in ${v}`);
    }
  }

  // Mode 2: Detective profile deck slots have valid unique options & exact correctKey
  const detDeck = generateProfileDetectiveDeck(OSI_PORT_MATRIX, 'all', 6, rng);
  assert.equal(detDeck.length, 6);
  for (const card of detDeck) {
    assert.ok(card.revealedClues.length >= 2);
    assert.equal(card.slots.length, 3);
    for (const slot of card.slots) {
      const keys = slot.options.map((o) => o.key);
      assert.equal(new Set(keys).size, keys.length, `Duplicate option keys in detective slot ${slot.kind}`);
      assert.ok(keys.includes(slot.correctKey), `Missing correctKey in detective slot ${slot.kind}`);
    }
  }

  // Mode 3: OSI Tower Sorter spans multiple layers and item kinds
  const towerDeck = generateTowerSorterDeck(OSI_PORT_MATRIX, 'all', 10, rng);
  assert.equal(towerDeck.length, 10);
  const distinctLayers = new Set(towerDeck.map((c) => c.osiLayer));
  assert.ok(distinctLayers.size >= 5, `Expected tower deck to span >=5 OSI layers, got ${distinctLayers.size}`);

  // Mode 4: Relaxed Quick Check deck produces 10 diverse valid cards
  const qcDeck = generateQuickCheckDeck(OSI_PORT_MATRIX, 'all', 10, rng);
  assert.equal(qcDeck.length, 10);
  for (const card of qcDeck) {
    const keys = card.options.map((o) => o.key);
    assert.equal(new Set(keys).size, keys.length, `Duplicate options in quick check ${card.id}`);
    assert.ok(keys.includes(card.correctKey), `Missing correctKey in quick check ${card.id}`);
  }

  // Focus filters & Port Explorer search
  assert.ok(filterOsiEntries(OSI_PORT_MATRIX, 'ihk-core').length >= 20);
  assert.ok(filterOsiEntries(OSI_PORT_MATRIX, 'security-pairs').length >= 14);
  assert.ok(filterOsiEntries(OSI_PORT_MATRIX, 'infra-l1-l4').every((e) => e.osiLayer <= 4));

  const dnsHits = searchPortExplorer(
    OSI_PORT_MATRIX,
    { query: '53', layer: 7, transport: 'TCP/UDP', security: 'all' },
    'de'
  );
  assert.ok(dnsHits.some((e) => e.id === 'osi_dns'));
});

test('IHK Oldenburg/ZPA Catalog Expansion: 400+ questions, 60+ pure WiSo, 24 parametric numeric templates, 33 essays & multi-case rotation', () => {
  // 1. Expanded question catalog & pure WiSo pool size
  assert.ok(ALL_QUESTIONS.length >= 400, `Expected >=400 questions, got ${ALL_QUESTIONS.length}`);
  const uniqueQIds = new Set(ALL_QUESTIONS.map((q) => q.id));
  assert.equal(uniqueQIds.size, ALL_QUESTIONS.length, 'Duplicate question IDs detected in ALL_QUESTIONS');

  const validLessonIds = new Set(CLASSROOM_LESSONS.map((les) => les.id));
  for (const q of ALL_QUESTIONS) {
    if (q.relatedLessonId) {
      assert.ok(
        validLessonIds.has(q.relatedLessonId),
        `Question ${q.id} references unknown lessonId ${q.relatedLessonId}`
      );
    }
    if (q.correctIndices.length > 1) {
      assert.equal(q.type, 'multi', `Question ${q.id} has multiple correctIndices but type !== 'multi'`);
    } else {
      assert.equal(q.type, 'single', `Question ${q.id} has 1 correctIndex but type !== 'single'`);
    }
  }

  const wisoPreset = EXAM_PRESETS.find((p) => p.id === 'ap2_wiso')!;
  const wisoPool = buildExamQuestionPool(ALL_QUESTIONS, wisoPreset);
  assert.ok(wisoPool.length >= 60, `Expected >=60 pure WiSo questions, got ${wisoPool.length}`);

  // 2. All 24 parametric numeric templates produce valid, varied numbers & self-grade to full credit
  assert.ok(ALL_PARAMETRIC_NUMERIC_IDS.length >= 24, `Expected >=24 parametric numeric templates`);
  let seed = 9001;
  const rng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (const tplId of ALL_PARAMETRIC_NUMERIC_IDS) {
    const distinctExpected = new Set<number>();
    for (let run = 0; run < 12; run++) {
      const spec = generateNumericTaskFromTemplate(tplId, rng);
      assert.ok(spec, `Template ${tplId} returned undefined`);
      assert.ok(Number.isFinite(spec.expectedValue), `Non-finite expectedValue on ${tplId}`);
      assert.ok(spec.workedSteps.length >= 1, `Missing workedSteps on ${tplId}`);
      if (spec.lessonId) {
        assert.ok(validLessonIds.has(spec.lessonId), `Unknown lessonId ${spec.lessonId} on ${tplId}`);
      }
      distinctExpected.add(spec.expectedValue);

      const formatted = String(spec.expectedValue).replace('.', ',');
      const graded = gradeNumericTask(spec, formatted, 6);
      assert.equal(graded.status, 'full', `Parametric template ${tplId} failed self-grade on ${formatted}`);
      assert.equal(graded.earnedPoints, 6);
    }
    assert.ok(
      distinctExpected.size >= 2,
      `Template ${tplId} produced only ${distinctExpected.size} distinct expectedValue across 12 runs`
    );
  }

  // 3. All 33 short-text operator essays score 8/8 on their own DE modelAnswer & have valid lessonIds
  assert.ok(EXAM_SHORT_TEXT_TASKS.length >= 33, `Expected >=33 short-text tasks, got ${EXAM_SHORT_TEXT_TASKS.length}`);
  const seenEssayIds = new Set<string>();
  for (const essay of EXAM_SHORT_TEXT_TASKS) {
    assert.ok(!seenEssayIds.has(essay.id), `Duplicate short-text ID ${essay.id}`);
    seenEssayIds.add(essay.id);
    if (essay.lessonId) {
      assert.ok(validLessonIds.has(essay.lessonId), `Short-text ${essay.id} has unknown lessonId ${essay.lessonId}`);
    }
    const graded = gradeShortTextTask(essay, essay.modelAnswer.de, 8);
    assert.equal(
      graded.status,
      'full',
      `Short-text ${essay.id} modelAnswer.de only scored ${graded.earnedPoints}/8 (missed: ${graded.criteriaResults.filter((c) => !c.hit).map((c) => c.label.de).join('; ')})`
    );
    assert.equal(graded.earnedPoints, 8);
  }

  // 4. Expanded practical case pools solve & grade cleanly
  assert.ok(NUTZWERT_EXAM_SCENARIOS.length >= 4);
  for (const nwa of NUTZWERT_EXAM_SCENARIOS) {
    const weightSum = nwa.criteria.reduce((s, c) => s + c.weightPercent, 0);
    assert.equal(weightSum, 100, `Nutzwert scenario ${nwa.id} weights sum to ${weightSum}`);
    const solved = solveNutzwertanalyse(nwa.criteria);
    assert.ok(solved.winner === 'A' || solved.winner === 'B', `Scenario ${nwa.id} should have a clear winner`);
  }

  assert.ok(VLSM_SCENARIOS.length >= 4);
  for (const vlsm of VLSM_SCENARIOS) {
    const solved = solveVlsmPlan(vlsm.baseNetwork, vlsm.requirements);
    assert.equal(solved.length, vlsm.requirements.length);
  }

  assert.ok(FIREWALL_SCENARIOS.length >= 3);
  for (const fw of FIREWALL_SCENARIOS) {
    assert.ok(fw.testPackets.length >= 6);
  }

  assert.ok(SQL_CASE_TASKS.length >= 6);
  for (const sqlTask of SQL_CASE_TASKS) {
    const exec = executeSqlQuery(sqlTask.expectedSql, IHK_SQL_DB);
    assert.equal(exec.ok, true, `SQL task ${sqlTask.id} failed execution: ${exec.error?.de}`);
    assert.ok(exec.rows.length > 0, `SQL task ${sqlTask.id} returned 0 rows`);
    const graded = gradeSqlQuery(sqlTask.expectedSql, sqlTask.expectedSql, IHK_SQL_DB, sqlTask.requiredClauses);
    assert.equal(graded.exactMatch, true, `SQL task ${sqlTask.id} did not exact-match itself`);
    assert.equal(graded.points, graded.maxPoints);
  }
});

test('Exam Simulator Anti-Repeat & Option Shuffling: consecutive runs avoid repeating choices, essays, cases & shuffle options', () => {
  let seed = 202607;
  const rng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  // 1. Unit check pickWithAntiRepeat clean non-overlap & wrap
  const items = ['a', 'b', 'c', 'd', 'e'];
  const p1 = pickWithAntiRepeat(items, 2, [], (x) => x, rng);
  const p2 = pickWithAntiRepeat(items, 2, p1.nextRecentIds, (x) => x, rng);
  assert.equal(p1.picked.length, 2);
  assert.equal(p2.picked.length, 2);
  assert.ok(p2.picked.every((x) => !p1.picked.includes(x)), 'Second draw must not overlap first draw');
  const p3 = pickWithAntiRepeat(items, 2, p2.nextRecentIds, (x) => x, rng);
  assert.equal(p3.picked.length, 2);
  assert.equal(new Set(p3.picked).size, 2);

  // 2. Two consecutive official AP1 blueprints with anti-repeat memory
  const ap1Preset = EXAM_PRESETS.find((p) => p.id === 'ap1')!;
  const statsBefore = getPresetPoolFreshnessStats(ap1Preset, ALL_QUESTIONS, undefined);
  assert.equal(statsBefore.choiceUnseen, statsBefore.choiceTotal);
  assert.equal(statsBefore.hasHistory, false);

  const bp1 = buildExamBlueprint(ap1Preset, 'official', false, ALL_QUESTIONS, { rng });
  assert.equal(bp1.totalPoints, 100);
  assert.ok(bp1.sourceSelection);
  const mem1 = mergePresetRecentMemory(undefined, bp1.sourceSelection!, statsBefore.choiceTotal, 'ap1');

  const statsAfter1 = getPresetPoolFreshnessStats(ap1Preset, ALL_QUESTIONS, mem1);
  assert.equal(statsAfter1.hasHistory, true);
  assert.equal(statsAfter1.choiceSeen, bp1.sourceSelection!.choiceIds.length);

  const bp2 = buildExamBlueprint(ap1Preset, 'official', false, ALL_QUESTIONS, { recent: mem1, rng });
  assert.equal(bp2.totalPoints, 100);
  assert.ok(bp2.sourceSelection);

  // Zero overlap on choice questions, short-text essays, and Nutzwertanalyse case between Run 1 & Run 2!
  const run1Choices = new Set(bp1.sourceSelection!.choiceIds);
  const choiceOverlap = bp2.sourceSelection!.choiceIds.filter((id) => run1Choices.has(id));
  assert.equal(choiceOverlap.length, 0, `Expected 0 repeated AP1 choice IDs, got ${choiceOverlap.join(', ')}`);

  const run1Essays = new Set(bp1.sourceSelection!.shortTextIds);
  const essayOverlap = bp2.sourceSelection!.shortTextIds.filter((id) => run1Essays.has(id));
  assert.equal(essayOverlap.length, 0, `Expected 0 repeated AP1 essays, got ${essayOverlap.join(', ')}`);

  assert.notEqual(
    bp1.sourceSelection!.caseIds[0],
    bp2.sourceSelection!.caseIds[0],
    'Consecutive AP1 runs should rotate to a different Nutzwertanalyse scenario'
  );

  // 3. Verify choice options are actually shuffled while preserving semantic correctness
  const origById = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
  let movedCount = 0;
  for (const task of [...bp1.tasks, ...bp2.tasks]) {
    if (task.kind !== 'choice') continue;
    const orig = origById.get(task.question.id)!;
    assert.ok(orig);
    const origCorrectTexts = orig.correctIndices.map((i) => orig.options[i].de).sort();
    const shufCorrectTexts = task.question.correctIndices.map((i) => task.question.options[i].de).sort();
    assert.deepEqual(shufCorrectTexts, origCorrectTexts, `Shuffled correctIndices mismatch on ${orig.id}`);
    if (task.question.options[0].de !== orig.options[0].de) {
      movedCount += 1;
    }
  }
  assert.ok(movedCount >= 5, `Expected shuffled option order across exam choice tasks, moved=${movedCount}`);
});

test('Bit Runner 3D: 60 IT questions, 4 rotating biomes, 4 power-ups, fair 3-lane wave generator, gate mapping & persistence', () => {
  assert.equal(BIT_RUNNER_BIOMES.length, 4);
  assert.deepEqual(
    BIT_RUNNER_BIOMES.map((b) => b.id),
    ['motherboard', 'fiber', 'cloud', 'quantum']
  );
  assert.deepEqual(Object.keys(BIT_RUNNER_POWERUPS).sort(), ['double', 'jetpack', 'magnet', 'shield']);
  assert.equal(BIT_RUNNER_QUESTIONS.length, 60);
  assert.equal(new Set(BIT_RUNNER_QUESTIONS.map((q) => q.id)).size, 60);

  // Every question has valid bilingual text and 2 unique distractors not equal to correct
  for (const q of BIT_RUNNER_QUESTIONS) {
    assert.ok(q.prompt.de.length > 5 && q.prompt.en.length > 5);
    assert.ok(q.explain.de.length > 5 && q.explain.en.length > 5);
    assert.equal(q.distractors.length, 2);
    assert.notEqual(q.distractors[0], q.correct);
    assert.notEqual(q.distractors[1], q.correct);
    assert.notEqual(q.distractors[0], q.distractors[1]);
  }

  // Biome rotation every 300m + clean wrap at 1200m
  assert.equal(getBiomeForDistance(0).id, 'motherboard');
  assert.equal(getBiomeForDistance(310).id, 'fiber');
  assert.equal(getBiomeForDistance(620).id, 'cloud');
  assert.equal(getBiomeForDistance(950).id, 'quantum');
  assert.equal(getBiomeForDistance(1250).id, 'motherboard');

  // Speed curve increases smoothly and boosts with Jetpack
  const s0 = computeRunnerSpeed(0, false);
  const s600 = computeRunnerSpeed(600, false);
  const sJet = computeRunnerSpeed(600, true);
  assert.ok(s600 > s0);
  assert.ok(sJet > s600);

  // Multiplier stacking (up to x4 quiz streak * x2 Overdrive = x8)
  assert.equal(computeQuizMultiplier(0), 1);
  assert.equal(computeQuizMultiplier(1), 2);
  assert.equal(computeQuizMultiplier(3), 3);
  assert.equal(computeQuizMultiplier(6), 4);
  assert.equal(computeTotalMultiplier(6, true), 8);
  assert.ok(computeRunXp(4500, 5, 700) >= 50 && computeRunXp(999_999, 50, 9999) <= 260);

  // Holo-gate mapping puts exact correct answer at correctLane + 1
  let seed = 4207;
  const rng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const recent: string[] = [];
  for (let i = 0; i < 15; i++) {
    const q = pickBitRunnerQuestion(recent, rng);
    assert.equal(recent.includes(q.id), false);
    recent.push(q.id);
    const gate = buildGateOptionSet(q, rng);
    assert.equal(gate.laneOptions[gate.correctLane + 1], q.correct);
  }

  // Power-up picker favors inactive power-ups
  const picked = pickRewardPowerUp({ magnet: 6, shield: 8, jetpack: 0, double: 5 }, false, rng);
  assert.equal(picked, 'jetpack');

  // Fairness guarantee: across 40 waves, never block all 3 lanes simultaneously with trains
  for (let i = 0; i < 40; i++) {
    const wave = generateTrackWave(i * 40, rng);
    assert.ok(wave.waveLength >= 28);
    assert.ok(wave.bits.length >= 4);
    const trainLanes = new Set(wave.obstacles.filter((o) => o.kind === 'train').map((o) => o.lane));
    assert.ok(trainLanes.size <= 2, `Unfair 3-train wall detected at wave ${i}`);
  }

  // Persistence preserves valid bit-runner highscores
  const hydrated = normalizeLoadedState({
    schemaVersion: 6,
    arcade: {
      records: {
        'bit-runner': { highScore: 12450, plays: 5, bestMetric: '920 m · 8 IT' },
      },
      totalXpEarned: 180,
    },
  });
  assert.equal(hydrated.arcade.records['bit-runner']?.highScore, 12450);
  assert.equal(hydrated.arcade.records['bit-runner']?.plays, 5);
});

test('IHK Oldenburg Formelsammlung (32 sheets), 12 KMK Lernfelder & Mega-Lexikon integrity and filtering', () => {
  // 1. Cheat sheets expanded to 32 unique sheets
  assert.ok(CHEAT_SHEETS.length >= 32, `Expected >= 32 cheat sheets, got ${CHEAT_SHEETS.length}`);
  const sheetIds = new Set(CHEAT_SHEETS.map((s) => s.id));
  assert.equal(sheetIds.size, CHEAT_SHEETS.length, 'Duplicate cheat sheet IDs detected');
  for (const sheet of CHEAT_SHEETS) {
    assert.ok(sheet.columns.length >= 2, `Sheet ${sheet.id} has too few columns`);
    assert.ok(sheet.rows.length >= 3, `Sheet ${sheet.id} has too few rows`);
    for (const row of sheet.rows) {
      assert.equal(row.length, sheet.columns.length, `Column mismatch in cheat sheet ${sheet.id}`);
    }
  }

  // 2. All 12 IHK Oldenburg / KMK Lernfelder (LF 1..LF 12) valid & linked to existing cheat sheets
  assert.equal(IHK_OLDENBURG_LERNFELDER.length, 12);
  const validLernfeldIds = new Set(IHK_OLDENBURG_LERNFELDER.map((lf) => lf.id));
  for (const lf of IHK_OLDENBURG_LERNFELDER) {
    assert.ok(lf.hours >= 40 && lf.hours <= 120, `Unexpected hours on ${lf.id}: ${lf.hours}`);
    assert.ok(lf.sheetIds.length >= 1, `Lernfeld ${lf.id} has no linked cheat sheets`);
    for (const sid of lf.sheetIds) {
      assert.ok(sheetIds.has(sid), `Lernfeld ${lf.id} references missing cheat sheet ${sid}`);
    }
  }

  // 3. Mega-Lexikon entries: >= 80 unique entries, complete fields, valid categories/Lernfelder/relatedIds
  assert.ok(
    IHK_LEXIKON_ENTRIES.length >= 80,
    `Expected >= 80 Lexikon entries, got ${IHK_LEXIKON_ENTRIES.length}`
  );
  assert.equal(Object.keys(LEXIKON_BY_ID).length, IHK_LEXIKON_ENTRIES.length, 'Duplicate Lexikon entry IDs');
  assert.ok(LEXIKON_ALPHABET.length >= 27, `Expected full 0-9 + A-Z alphabet, got ${LEXIKON_ALPHABET.length}`);

  const validCategoryIds = new Set(LEXIKON_CATEGORIES.map((c) => c.id));
  const validLetters = new Set(LEXIKON_ALPHABET);
  const lfEntryCounts: Record<string, number> = {};
  for (const lf of IHK_OLDENBURG_LERNFELDER) lfEntryCounts[lf.id] = 0;

  for (const entry of IHK_LEXIKON_ENTRIES) {
    assert.ok(entry.term.trim().length > 1, `Empty term on ${entry.id}`);
    assert.ok(validLetters.has(entry.letter), `Invalid letter '${entry.letter}' on ${entry.id}`);
    assert.ok(validCategoryIds.has(entry.category), `Invalid category '${entry.category}' on ${entry.id}`);
    assert.ok(entry.shortDef.trim().length >= 25, `Short definition too brief on ${entry.id}`);
    assert.ok(entry.deepDive.trim().length >= 80, `Deep dive too brief on ${entry.id}`);
    assert.ok(entry.lernfelder.length >= 1, `No Lernfeld tagged on ${entry.id}`);
    assert.ok(entry.examParts.length >= 1, `No examPart tagged on ${entry.id}`);
    for (const lf of entry.lernfelder) {
      assert.ok(validLernfeldIds.has(lf), `Invalid Lernfeld '${lf}' on ${entry.id}`);
      lfEntryCounts[lf] += 1;
    }
    for (const relId of entry.relatedIds ?? []) {
      assert.ok(LEXIKON_BY_ID[relId], `Broken relatedId '${relId}' on Lexikon entry '${entry.id}'`);
    }
  }

  // Every single Lernfeld LF 1..LF 12 has at least 2 Lexikon entries
  for (const lf of IHK_OLDENBURG_LERNFELDER) {
    assert.ok(
      lfEntryCounts[lf.id] >= 2,
      `Expected >= 2 Lexikon entries for ${lf.id}, got ${lfEntryCounts[lf.id]}`
    );
  }

  // 4. Multi-token search, category, Lernfeld, examPart, letter & bookmark filters
  const vlsmHits = filterLexikonEntries(IHK_LEXIKON_ENTRIES, {
    query: 'VLSM CIDR',
    category: 'all',
    lernfeld: 'all',
    examPart: 'all',
    letter: 'all',
  });
  assert.ok(vlsmHits.length >= 1, 'Expected multi-token search "VLSM CIDR" to return hits');

  const lf12Hits = filterLexikonEntries(IHK_LEXIKON_ENTRIES, {
    query: '',
    category: 'all',
    lernfeld: 'LF 12',
    examPart: 'all',
    letter: 'all',
  });
  assert.ok(lf12Hits.length >= 3, `Expected >= 3 entries for LF 12, got ${lf12Hits.length}`);

  const wisoHits = filterLexikonEntries(IHK_LEXIKON_ENTRIES, {
    query: '',
    category: 'bwl_wiso_law',
    lernfeld: 'all',
    examPart: 'WiSo',
    letter: 'all',
  });
  assert.ok(wisoHits.length >= 5, `Expected >= 5 WiSo entries, got ${wisoHits.length}`);

  const firstId = IHK_LEXIKON_ENTRIES[0].id;
  const bookmarkHits = filterLexikonEntries(IHK_LEXIKON_ENTRIES, {
    query: '',
    category: 'all',
    lernfeld: 'all',
    examPart: 'all',
    letter: 'all',
    bookmarkedOnly: true,
    bookmarkIds: new Set([firstId]),
  });
  assert.equal(bookmarkHits.length, 1);
  assert.equal(bookmarkHits[0].id, firstId);
});



