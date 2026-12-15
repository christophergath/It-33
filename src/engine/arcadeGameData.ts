import type { LocalizedText } from '../types/core';

// ============================================================================
// 1. OSI COOKIE CLICKER 3.0 ENGINE RE-EXPORTS
// ============================================================================
export {
  OSI_GENERATORS,
  OSI_UPGRADES,
  OSI_ACTIVE_SKILLS,
  OSI_PRESTIGE_NODES,
  OSI_CLICKER_ACHIEVEMENTS,
  OSI_SORT_CHALLENGES,
  OSI_COMEDY_TICKER,
  OSI_INCIDENTS,
  VALID_OSI_UPGRADE_IDS,
  VALID_OSI_PRESTIGE_NODE_IDS,
  VALID_OSI_ACHIEVEMENT_IDS,
  getOsiGeneratorCost,
  computeBulkGeneratorPurchase,
  computeOsiLayerBps,
  computeOsiBaseBps,
  computeOsiClickPower,
  computeOsiStats,
  hasOsiUpgrade,
  hasPrestigeNode,
  getEffectiveRunBytes,
  evaluateOsiAchievements,
  getCoolantMultiplier,
  isOsiUpgradeRevealed,
  isOsiUpgradeUnlockable,
  canUnlockOsiLayer,
  canTriggerOverclock,
  computePendingOverclockCores,
  canPurchasePrestigeNode,
  buildOverclockResetState,
  rollSpecialCometKind,
  getComboTier,
  computeOfflineEarnings,
  type OsiLayerNum,
  type OsiBuyMode,
  type OsiUpgradeCategory,
  type OsiSpecialCometKind,
  type OsiSkillId,
  type OsiPrestigeBranch,
  type OsiGeneratorDef,
  type OsiUpgradeDef,
  type OsiActiveSkillDef,
  type OsiPrestigeNodeDef,
  type OsiClickerAchievementDef,
  type OsiSortItem,
  type OsiTickerItem,
  type OsiIncidentDef,
  type OsiComputedStats,
  type BulkPurchaseQuote,
  type ComboTierInfo,
  type OfflineEarningsResult,
} from './osiClickerEngine';

// ============================================================================
// ============================================================================
// 2. PORT INVADERS 2.0 DATA RE-EXPORTS (28 IHK PORTS, BOSSES, POWER-UPS)
// ============================================================================
export {
  PORT_DRONES,
  PORT_POWERUPS,
  PORT_BOSS_ARCHETYPES,
  buildPortAmmoOptions,
  pickPortDroneForWave,
  buildBossShieldQueue,
  getPortInvadersRank,
  type PortDroneDef,
  type PortPowerUpKind,
  type PortPowerUpMeta,
  type PortBossArchetype,
  type PortHypeRank,
} from './portInvadersEngine';

// ============================================================================
// 3. SUBNET SNAKE CHALLENGE BANK (40 CIDR / IPv4 / IPv6 TARGETS)
// ============================================================================

export {
  SNAKE_ARENA_SECTORS,
  SNAKE_GRID_COLS,
  SNAKE_GRID_ROWS,
  SNAKE_POWERUPS,
  SNAKE_POWERUP_KINDS,
  SUBNET_SNAKE_CHALLENGES,
  getSectorForSolvedCount,
  getSubnetSnakeRank,
  pickSubnetSnakeChallenge,
  type GridPt as SnakeGridPt,
  type SnakeArenaSector,
  type SnakePortalPair,
  type SnakePowerUpKind,
  type SnakePowerUpMeta,
  type SubnetSnakeCategory,
  type SubnetSnakeChallenge,
  type SubnetSnakeRank,
} from './subnetSnakeEngine';


// ============================================================================
// 4. BINARY DROP GENERATOR
// ============================================================================

export {
  BINARY_DROP_POWERUPS,
  BIT_WEIGHTS,
  applyAutoBitForge,
  computeBowlWidth,
  decomposeToBits,
  formatBinary8,
  generateBinaryDropTarget,
  getBinaryDropRank,
  getMissingBitWeights,
  stepSelectedBitIndex,
  toggleBitAt,
  type BinaryDropPowerUpKind,
  type BinaryDropPowerUpMeta,
  type BinaryDropRank,
  type BinaryDropTarget,
  type BitWeight,
} from './binaryDropEngine';


// ============================================================================
// 5. PACKET BREAKOUT 2.0 ENGINE & 24 MICRO-QUIZZES RE-EXPORTS
// ============================================================================
export {
  BREAKOUT_POWER_QUIZZES,
  BREAKOUT_CAPSULES,
  BREAKOUT_CAPSULE_KINDS,
  BREAKOUT_LEVELS,
  createBreakoutLevel,
  findEmpBlastIndices,
  getBreakoutComboRank,
  type BreakoutPowerQuiz,
  type BreakoutCapsuleKind,
  type BreakoutCapsuleMeta,
  type BreakoutBrickType,
  type BreakoutBrick,
  type BreakoutLevelMeta,
  type BreakoutComboRank,
} from './packetBreakoutEngine';

// ============================================================================
// 6. SQL KITCHEN RECIPES (14 ORDER-UP QUERIES)
// ============================================================================

export interface SqlKitchenOrder {
  id: string;
  customer: LocalizedText;
  request: LocalizedText;
  solution: string[];
  distractors: string[];
  difficulty: 1 | 2 | 3;
}

export const SQL_KITCHEN_ORDERS: SqlKitchenOrder[] = [
  {
    id: 'sql_1',
    customer: { de: 'Vertrieb', en: 'Sales' },
    request: { de: 'Gib mir alle Spalten aus der Tabelle kunden!', en: 'Give me all columns from the kunden table!' },
    solution: ['SELECT *', 'FROM kunden;'],
    distractors: ['WHERE kunden', 'GET ALL'],
    difficulty: 1,
  },
  {
    id: 'sql_2',
    customer: { de: 'Marketing', en: 'Marketing' },
    request: { de: 'Alle Namen der Kunden aus Berlin!', en: 'All customer names from Berlin!' },
    solution: ['SELECT name', 'FROM kunden', "WHERE stadt = 'Berlin';"],
    distractors: ["HAVING stadt = 'Berlin'", 'ORDER BY stadt'],
    difficulty: 1,
  },
  {
    id: 'sql_3',
    customer: { de: 'Controlling', en: 'Finance' },
    request: { de: 'Produkte sortiert nach Preis absteigend!', en: 'Products sorted by price descending!' },
    solution: ['SELECT *', 'FROM produkte', 'ORDER BY preis DESC;'],
    distractors: ['GROUP BY preis', 'SORT preis ASC'],
    difficulty: 1,
  },
  {
    id: 'sql_4',
    customer: { de: 'Helpdesk', en: 'Helpdesk' },
    request: { de: 'Zähle alle offenen Tickets!', en: 'Count all open tickets!' },
    solution: ['SELECT COUNT(*)', 'FROM tickets', "WHERE status = 'offen';"],
    distractors: ['SELECT SUM(*)', "GROUP BY 'offen'"],
    difficulty: 1,
  },
  {
    id: 'sql_5',
    customer: { de: 'Lager', en: 'Warehouse' },
    request: { de: 'Artikel mit Bestand unter 10, aufsteigend nach Bestand!', en: 'Items with stock under 10, ascending by stock!' },
    solution: ['SELECT name', 'FROM artikel', 'WHERE bestand < 10', 'ORDER BY bestand ASC;'],
    distractors: ['WHERE bestand > 10', 'HAVING bestand < 10'],
    difficulty: 2,
  },
  {
    id: 'sql_6',
    customer: { de: 'Personal', en: 'HR' },
    request: { de: 'Alle eindeutigen (duplikatfreien) Abteilungen!', en: 'All distinct (unique) departments!' },
    solution: ['SELECT DISTINCT abteilung', 'FROM mitarbeiter;'],
    distractors: ['SELECT UNIQUE abteilung', 'GROUP ALL'],
    difficulty: 1,
  },
  {
    id: 'sql_7',
    customer: { de: 'Shop-Admin', en: 'Shop Admin' },
    request: { de: 'Füge den neuen Kunden „Nord IT“ in kunden ein!', en: 'Insert new customer “Nord IT” into kunden!' },
    solution: ['INSERT INTO kunden', '(name)', "VALUES ('Nord IT');"],
    distractors: ['ADD INTO kunden', "SET name = 'Nord IT'"],
    difficulty: 2,
  },
  {
    id: 'sql_8',
    customer: { de: 'Support', en: 'Support' },
    request: { de: 'Setze Ticket 42 auf Status „gelöst“!', en: 'Update ticket 42 status to “gelöst”!' },
    solution: ['UPDATE tickets', "SET status = 'gelöst'", 'WHERE id = 42;'],
    distractors: ['CHANGE tickets', 'INTO id = 42'],
    difficulty: 2,
  },
  {
    id: 'sql_9',
    customer: { de: 'Datenschutz', en: 'Privacy' },
    request: { de: 'Lösche den abgelaufenen Log-Eintrag mit id 99!', en: 'Delete expired log row with id 99!' },
    solution: ['DELETE FROM logs', 'WHERE id = 99;'],
    distractors: ['DROP TABLE logs', 'REMOVE logs'],
    difficulty: 2,
  },
  {
    id: 'sql_10',
    customer: { de: 'Management', en: 'Management' },
    request: { de: 'Anzahl Bestellungen pro Kunde gruppiert!', en: 'Number of orders grouped per customer!' },
    solution: ['SELECT kunde_id, COUNT(*)', 'FROM bestellungen', 'GROUP BY kunde_id;'],
    distractors: ['ORDER BY kunde_id', 'WHERE COUNT(*)'],
    difficulty: 2,
  },
  {
    id: 'sql_11',
    customer: { de: 'Buchhaltung', en: 'Accounting' },
    request: { de: 'Kunden und ihre Bestellungen per INNER JOIN verknüpfen!', en: 'Join customers and orders via INNER JOIN!' },
    solution: ['SELECT k.name, b.betrag', 'FROM kunden k', 'INNER JOIN bestellungen b', 'ON k.id = b.kunde_id;'],
    distractors: ['WHERE k.id == b.id', 'MERGE bestellungen'],
    difficulty: 3,
  },
  {
    id: 'sql_12',
    customer: { de: 'Controlling', en: 'Controlling' },
    request: { de: 'Städte mit mehr als 5 Kunden (HAVING)!', en: 'Cities with more than 5 customers (HAVING)!' },
    solution: ['SELECT stadt, COUNT(*)', 'FROM kunden', 'GROUP BY stadt', 'HAVING COUNT(*) > 5;'],
    distractors: ['WHERE COUNT(*) > 5', 'LIMIT 5'],
    difficulty: 3,
  },
  {
    id: 'sql_13',
    customer: { de: 'Vertrieb', en: 'Sales' },
    request: { de: 'Die Top 3 teuersten Produkte (LIMIT)!', en: 'Top 3 most expensive products (LIMIT)!' },
    solution: ['SELECT name, preis', 'FROM produkte', 'ORDER BY preis DESC', 'LIMIT 3;'],
    distractors: ['TOP 3', 'ORDER BY preis ASC'],
    difficulty: 2,
  },
  {
    id: 'sql_14',
    customer: { de: 'Admin', en: 'Admin' },
    request: { de: 'Alle Nutzer deren Name mit „A“ beginnt (LIKE)!', en: 'All users whose name starts with “A” (LIKE)!' },
    solution: ['SELECT name', 'FROM nutzer', "WHERE name LIKE 'A%';"],
    distractors: ["WHERE name = 'A*'", "HAVING name LIKE '%A'"],
    difficulty: 2,
  },
];

