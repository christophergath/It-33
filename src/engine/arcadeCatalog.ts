import type { AppView, ArcadeGameId, LocalizedText, OsiClickerSaveState } from '../types/core';

export type ArcadeCategory = 'relaxed' | 'action';

export interface ArcadeGameMeta {
  id: ArcadeGameId;
  view: AppView;
  num: string;
  title: LocalizedText;
  tagline: LocalizedText;
  topic: LocalizedText;
  category: ArcadeCategory;
  accentHex: string;
  featured?: boolean;
}

export const ALL_ARCADE_GAME_IDS: ArcadeGameId[] = [
  'osi-clicker',
  'port-invaders',
  'subnet-snake',
  'binary-drop',
  'packet-breakout',
  'sql-kitchen',
];

export const ARCADE_GAMES: ArcadeGameMeta[] = [
  {
    id: 'osi-clicker',
    view: 'arcade-osi-clicker',
    num: '01',
    title: { de: 'OSI Cookie Clicker', en: 'OSI Cookie Clicker' },
    tagline: {
      de: 'Klicke Bytes, baue 7 OSI-Schicht-Generatoren & schalte Power-Ups per Protokoll-Zuordnung frei',
      en: 'Click bytes, scale 7 OSI layer generators & unlock power-ups by sorting protocols and devices',
    },
    topic: { de: 'OSI-Modell · L1–L7', en: 'OSI Model · L1–L7' },
    category: 'relaxed',
    accentHex: '#0EA5E9',
    featured: true,
  },
  {
    id: 'port-invaders',
    view: 'arcade-port-invaders',
    num: '02',
    title: { de: 'Port Invaders', en: 'Port Invaders' },
    tagline: {
      de: 'Feuere die exakte Port-Frequenz auf herabsinkende Protokoll-Drohnen & lade den Scan-Laser',
      en: 'Fire matching port frequencies at descending protocol drones & charge the scan laser',
    },
    topic: { de: 'TCP/UDP Ports', en: 'TCP/UDP Ports' },
    category: 'action',
    accentHex: '#6366F1',
  },
  {
    id: 'subnet-snake',
    view: 'arcade-subnet-snake',
    num: '03',
    title: { de: 'Subnet Snake', en: 'Subnet Snake' },
    tagline: {
      de: 'Steuere den Daten-Bus über das Grid und schnapp dir den Daten-Orb mit der richtigen CIDR-Antwort',
      en: 'Steer the data bus across the grid and eat the orb with the matching CIDR answer',
    },
    topic: { de: 'CIDR · IPv4 · IPv6', en: 'CIDR · IPv4 · IPv6' },
    category: 'action',
    accentHex: '#F59E0B',
  },
  {
    id: 'binary-drop',
    view: 'arcade-binary-drop',
    num: '04',
    title: { de: 'Binary Drop', en: 'Binary Drop' },
    tagline: {
      de: 'Schmiede deine 8-Bit-Schale auf die exakte Ziel-Größe & fange fallende Dezimal- und Hex-Drops',
      en: 'Forge your 8-bit bowl to the exact target size & catch falling decimal and hex drops',
    },
    topic: { de: 'Binär · Hex · Oktette', en: 'Binary · Hex · Octets' },
    category: 'action',
    accentHex: '#8B5CF6',
  },
  {
    id: 'packet-breakout',
    view: 'arcade-packet-breakout',
    num: '05',
    title: { de: 'Packet Breakout', en: 'Packet Breakout' },
    tagline: {
      de: 'Zertrümmere Protokoll-Blöcke & schnapp Power-Up-Kapseln für Multi-Ball durch Blitz-IT-Checks',
      en: 'Smash protocol bricks & catch power-up capsules for Multi-Ball via lightning IT checks',
    },
    topic: { de: 'Netzwerk · IT-Mix', en: 'Networking · IT Mix' },
    category: 'action',
    accentHex: '#EC4899',
  },
  {
    id: 'sql-kitchen',
    view: 'arcade-sql-kitchen',
    num: '06',
    title: { de: 'SQL Kitchen', en: 'SQL Kitchen' },
    tagline: {
      de: 'Fachabteilungen bestellen Daten — stelle das exakte SQL-Menü aus Zutaten-Kacheln zusammen',
      en: 'Departments order data at the counter — assemble exact SQL queries from tactile ingredient tiles',
    },
    topic: { de: 'SQL · SELECT · JOIN', en: 'SQL · SELECT · JOIN' },
    category: 'relaxed',
    accentHex: '#EAB308',
  },
];

export function createDefaultOsiClickerState(): OsiClickerSaveState {
  return {
    bytes: 0,
    totalBytes: 0,
    totalClicks: 0,
    generators: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 },
    unlockedLayers: [1],
    solvedChallenges: 0,
    overclockLevel: 0,
    purchasedUpgrades: [],
    incidentsResolved: 0,
    bestCombo: 0,
    lastSavedAt: 0,
  };
}

export function getArcadeGameMeta(id: ArcadeGameId): ArcadeGameMeta {
  return ARCADE_GAMES.find((g) => g.id === id) ?? ARCADE_GAMES[0];
}

export function formatBytesCompact(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes < 1000) return `${Math.floor(bytes)} B`;
  if (bytes < 1_000_000) return `${(bytes / 1000).toFixed(1)} KB`;
  if (bytes < 1_000_000_000) return `${(bytes / 1_000_000).toFixed(2)} MB`;
  if (bytes < 1_000_000_000_000) return `${(bytes / 1_000_000_000).toFixed(2)} GB`;
  return `${(bytes / 1_000_000_000_000).toFixed(2)} TB`;
}
