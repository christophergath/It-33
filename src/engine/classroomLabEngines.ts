/**
 * Pure deterministic offline calculation & simulation engines for the 14 Unterricht Interactive Labs.
 * Zero AI, zero external dependencies, 100% unit-testable.
 */

/* ============================================================================
 * 1. CIDR 32-BIT SUBNETTING SLIDER ENGINE
 * ============================================================================ */

export interface CidrSubnetTile {
  index: number;
  networkId: string;
  broadcast: string;
  firstHost: string;
  lastHost: string;
  containsSelectedIp: boolean;
}

export interface CidrLabResult {
  ip: string;
  prefix: number;
  hostBits: number;
  subnetMask: string;
  wildcardMask: string;
  networkId: string;
  broadcast: string;
  firstHost: string;
  lastHost: string;
  totalAddresses: number;
  usableHosts: number;
  ipBits: { bit: '0' | '1'; octet: number; isNetwork: boolean }[];
  maskBits: ('0' | '1')[];
  parent24Tiles: CidrSubnetTile[];
}

function ipToUint32(ip: string): number {
  const parts = ip.trim().split('.').map(Number);
  if (parts.length !== 4 || parts.some((p) => !Number.isInteger(p) || p < 0 || p > 255)) {
    return (192 << 24) | (168 << 16) | (10 << 8) | 42;
  }
  return (((parts[0] << 24) >>> 0) + ((parts[1] << 16) >>> 0) + ((parts[2] << 8) >>> 0) + parts[3]) >>> 0;
}

function uint32ToIp(val: number): string {
  return [(val >>> 24) & 255, (val >>> 16) & 255, (val >>> 8) & 255, val & 255].join('.');
}

export function computeCidrLabState(ip: string, rawPrefix: number): CidrLabResult {
  const prefix = Math.max(8, Math.min(30, Math.round(rawPrefix)));
  const hostBits = 32 - prefix;
  const ipInt = ipToUint32(ip);
  const maskInt = (0xffffffff << hostBits) >>> 0;
  const wildcardInt = (~maskInt) >>> 0;
  const netInt = (ipInt & maskInt) >>> 0;
  const bcInt = (netInt | wildcardInt) >>> 0;
  const totalAddresses = Math.pow(2, hostBits);
  const usableHosts = Math.max(0, totalAddresses - 2);

  const ipBinStr = ipInt.toString(2).padStart(32, '0');
  const maskBinStr = maskInt.toString(2).padStart(32, '0');

  const ipBits = Array.from({ length: 32 }, (_, idx) => ({
    bit: (ipBinStr[idx] === '1' ? '1' : '0') as '0' | '1',
    octet: Math.floor(idx / 8),
    isNetwork: idx < prefix,
  }));

  const maskBits = Array.from({ length: 32 }, (_, idx) => (maskBinStr[idx] === '1' ? '1' : '0') as '0' | '1');

  // Visual /24 subdivision tiles when prefix is between /24 and /29 (1 to 32 tiles max for crisp display)
  const parent24Tiles: CidrSubnetTile[] = [];
  if (prefix >= 24 && prefix <= 29) {
    const base24 = (ipInt & 0xffffff00) >>> 0;
    const blockSize = totalAddresses;
    const count = 256 / blockSize;
    for (let i = 0; i < count; i++) {
      const tileNet = (base24 + i * blockSize) >>> 0;
      const tileBc = (tileNet + blockSize - 1) >>> 0;
      parent24Tiles.push({
        index: i,
        networkId: uint32ToIp(tileNet),
        broadcast: uint32ToIp(tileBc),
        firstHost: uint32ToIp((tileNet + 1) >>> 0),
        lastHost: uint32ToIp((tileBc - 1) >>> 0),
        containsSelectedIp: ipInt >= tileNet && ipInt <= tileBc,
      });
    }
  }

  return {
    ip: uint32ToIp(ipInt),
    prefix,
    hostBits,
    subnetMask: uint32ToIp(maskInt),
    wildcardMask: uint32ToIp(wildcardInt),
    networkId: uint32ToIp(netInt),
    broadcast: uint32ToIp(bcInt),
    firstHost: uint32ToIp((netInt + 1) >>> 0),
    lastHost: uint32ToIp((bcInt - 1) >>> 0),
    totalAddresses,
    usableHosts,
    ipBits,
    maskBits,
    parent24Tiles,
  };
}

/* ============================================================================
 * 2. ELECTRO CIRCUIT ENGINE (U = R * I, P = U * I, Series/Parallel, 16A Breaker)
 * ============================================================================ */

export type CircuitTopology = 'single' | 'series' | 'parallel';

export interface ElectroCircuitResult {
  voltageV: number;
  resistorOhm: number;
  totalResistanceOhm: number;
  currentAmp: number;
  powerWatt: number;
  breakerTripped: boolean;
  annualKwh: number;
  annualCostEur: number;
}

export function computeElectroCircuit(
  voltageV: number,
  resistorOhm: number,
  topology: CircuitTopology,
  hoursPerDay: number,
  pricePerKwh: number
): ElectroCircuitResult {
  const safeR = Math.max(1, resistorOhm);
  const safeU = Math.max(0, voltageV);
  const totalResistanceOhm =
    topology === 'series'
      ? safeR * 2
      : topology === 'parallel'
      ? safeR / 2
      : safeR;

  const currentAmp = Math.round((safeU / totalResistanceOhm) * 100) / 100;
  const powerWatt = Math.round(safeU * currentAmp * 10) / 10;
  const breakerTripped = currentAmp > 16;
  const annualKwh = Math.round((powerWatt / 1000) * Math.max(0, hoursPerDay) * 365 * 10) / 10;
  const annualCostEur = Math.round(annualKwh * Math.max(0, pricePerKwh) * 100) / 100;

  return {
    voltageV: safeU,
    resistorOhm: safeR,
    totalResistanceOhm: Math.round(totalResistanceOhm * 100) / 100,
    currentAmp,
    powerWatt,
    breakerTripped,
    annualKwh,
    annualCostEur,
  };
}

/* ============================================================================
 * 3. BINARY, HEX & DATA UNITS / DOWNLOAD TIME ENGINE
 * ============================================================================ */

export interface DownloadUnitsResult {
  sizeGiB: number;
  exactBytes: number;
  decimalGB: number;
  bandwidthMbps: number;
  effectiveMBs: number;
  downloadSeconds: number;
}

export function computeDownloadAndUnits(sizeGiB: number, bandwidthMbps: number): DownloadUnitsResult {
  const safeSize = Math.max(0.1, sizeGiB);
  const safeBw = Math.max(1, bandwidthMbps);
  const exactBytes = Math.round(safeSize * 1024 * 1024 * 1024);
  const decimalGB = Math.round((exactBytes / 1_000_000_000) * 100) / 100;
  const effectiveMBs = Math.round((safeBw / 8) * 100) / 100;
  const totalMegabits = (exactBytes * 8) / 1_000_000;
  const downloadSeconds = Math.round(totalMegabits / safeBw);

  return {
    sizeGiB: safeSize,
    exactBytes,
    decimalGB,
    bandwidthMbps: safeBw,
    effectiveMBs,
    downloadSeconds,
  };
}

/* ============================================================================
 * 4. LINUX CHMOD ENGINE
 * ============================================================================ */

export interface ChmodTriad {
  r: boolean;
  w: boolean;
  x: boolean;
}

export interface ChmodResult {
  octal: string;
  symbolic: string;
  ownerVal: number;
  groupVal: number;
  otherVal: number;
}

export function computeChmodMatrix(
  owner: ChmodTriad,
  group: ChmodTriad,
  other: ChmodTriad
): ChmodResult {
  const val = (t: ChmodTriad) => (t.r ? 4 : 0) + (t.w ? 2 : 0) + (t.x ? 1 : 0);
  const sym = (t: ChmodTriad) => `${t.r ? 'r' : '-'}${t.w ? 'w' : '-'}${t.x ? 'x' : '-'}`;
  const ownerVal = val(owner);
  const groupVal = val(group);
  const otherVal = val(other);
  return {
    octal: `${ownerVal}${groupVal}${otherVal}`,
    symbolic: `-${sym(owner)}${sym(group)}${sym(other)}`,
    ownerVal,
    groupVal,
    otherVal,
  };
}

/* ============================================================================
 * 5. WINDOWS NTFS VS. SHARE EFFECTIVE PERMISSION RESOLVER
 * ============================================================================ */

export type WinPermLevel = 'none' | 'read' | 'change' | 'full';

const WIN_RANK: Record<WinPermLevel, number> = {
  none: 0,
  read: 1,
  change: 2,
  full: 3,
};

const RANK_TO_WIN: WinPermLevel[] = ['none', 'read', 'change', 'full'];

export interface WindowsEffectiveResult {
  localEffective: WinPermLevel;
  networkEffective: WinPermLevel;
  bottleneck: 'deny' | 'ntfs' | 'share' | 'equal';
}

export function computeWindowsEffectiveAccess(
  ntfsLevel: WinPermLevel,
  shareLevel: WinPermLevel,
  explicitDeny: boolean
): WindowsEffectiveResult {
  if (explicitDeny) {
    return {
      localEffective: 'none',
      networkEffective: 'none',
      bottleneck: 'deny',
    };
  }
  const nRank = WIN_RANK[ntfsLevel];
  const sRank = WIN_RANK[shareLevel];
  const netRank = Math.min(nRank, sRank);
  const bottleneck = nRank < sRank ? 'ntfs' : sRank < nRank ? 'share' : 'equal';

  return {
    localEffective: ntfsLevel,
    networkEffective: RANK_TO_WIN[netRank],
    bottleneck,
  };
}

/* ============================================================================
 * 6. RAID FAILURE SURVIVABILITY & NET CAPACITY SIMULATOR
 * ============================================================================ */

export type RaidLevelOption = 'RAID 0' | 'RAID 1' | 'RAID 5' | 'RAID 6' | 'RAID 10';

export interface RaidSimResult {
  validConfig: boolean;
  minDrivesRequired: number;
  rawCapacityTb: number;
  usableCapacityTb: number;
  overheadTb: number;
  efficiencyPct: number;
  maxFaultTolerance: number;
  status: 'healthy' | 'degraded' | 'failed';
  failedCount: number;
}

export function computeRaidSimulation(
  level: RaidLevelOption,
  driveCount: number,
  driveTb: number,
  failedDriveIndices: number[]
): RaidSimResult {
  const minMap: Record<RaidLevelOption, number> = {
    'RAID 0': 2,
    'RAID 1': 2,
    'RAID 5': 3,
    'RAID 6': 4,
    'RAID 10': 4,
  };
  const minDrivesRequired = minMap[level];
  const validConfig =
    driveCount >= minDrivesRequired && (level !== 'RAID 10' || driveCount % 2 === 0);

  const rawCapacityTb = driveCount * driveTb;
  let usableCapacityTb = 0;
  let maxFaultTolerance = 0;

  if (validConfig) {
    switch (level) {
      case 'RAID 0':
        usableCapacityTb = rawCapacityTb;
        maxFaultTolerance = 0;
        break;
      case 'RAID 1':
        usableCapacityTb = driveTb;
        maxFaultTolerance = driveCount - 1;
        break;
      case 'RAID 5':
        usableCapacityTb = (driveCount - 1) * driveTb;
        maxFaultTolerance = 1;
        break;
      case 'RAID 6':
        usableCapacityTb = (driveCount - 2) * driveTb;
        maxFaultTolerance = 2;
        break;
      case 'RAID 10':
        usableCapacityTb = (driveCount / 2) * driveTb;
        maxFaultTolerance = driveCount / 2; // if at most 1 per mirror pair fails
        break;
    }
  }

  const uniqueFailed = Array.from(
    new Set(failedDriveIndices.filter((i) => i >= 0 && i < driveCount))
  );
  const failedCount = uniqueFailed.length;

  let status: 'healthy' | 'degraded' | 'failed' = 'healthy';
  if (!validConfig) {
    status = 'failed';
  } else if (failedCount === 0) {
    status = 'healthy';
  } else if (level === 'RAID 10') {
    // Check if BOTH drives of any mirror pair (0&1, 2&3, 4&5, 6&7) failed!
    const failedSet = new Set(uniqueFailed);
    let pairLost = false;
    for (let pairStart = 0; pairStart < driveCount; pairStart += 2) {
      if (failedSet.has(pairStart) && failedSet.has(pairStart + 1)) {
        pairLost = true;
        break;
      }
    }
    status = pairLost ? 'failed' : 'degraded';
  } else if (failedCount <= maxFaultTolerance) {
    status = 'degraded';
  } else {
    status = 'failed';
  }

  const overheadTb = Math.max(0, rawCapacityTb - usableCapacityTb);
  const efficiencyPct = rawCapacityTb > 0 ? Math.round((usableCapacityTb / rawCapacityTb) * 100) : 0;

  return {
    validConfig,
    minDrivesRequired,
    rawCapacityTb,
    usableCapacityTb,
    overheadTb,
    efficiencyPct,
    maxFaultTolerance,
    status,
    failedCount,
  };
}

/* ============================================================================
 * 7. DETERMINISTIC AVALANCHE HASH FINGERPRINT (SYNC, ZERO CRYPTO API DELAY)
 * ============================================================================ */

export function computeDeterministicHashHex(input: string): string {
  // 4 independent 32-bit FNV/Murmur-inspired mixing lanes -> 32 hex chars with full avalanche effect
  let h1 = 0x6a09e667;
  let h2 = 0xbb67ae85;
  let h3 = 0x3c6ef372;
  let h4 = 0xa54ff53a;

  for (let i = 0; i < input.length; i++) {
    const c = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x85ebca6b);
    h2 = Math.imul(h2 ^ (c + i * 31), 0xc2b2ae35);
    h3 = Math.imul(h3 ^ (c * 17 + 0x9e3779b9), 0x27d4eb2d);
    h4 = Math.imul(h4 ^ (c ^ (h1 >>> 13)), 0x165667b1);
    h1 = (h1 << 13) | (h1 >>> 19);
    h2 = (h2 << 15) | (h2 >>> 17);
    h3 = (h3 << 11) | (h3 >>> 21);
    h4 = (h4 << 17) | (h4 >>> 15);
  }

  const mix = (x: number) => {
    let v = x >>> 0;
    v ^= v >>> 16;
    v = Math.imul(v, 0x85ebca6b) >>> 0;
    v ^= v >>> 13;
    v = Math.imul(v, 0xc2b2ae35) >>> 0;
    v ^= v >>> 16;
    return (v >>> 0).toString(16).padStart(8, '0');
  };

  return `${mix(h1 ^ h4)}${mix(h2 ^ h1)}${mix(h3 ^ h2)}${mix(h4 ^ h3)}`;
}

/* ============================================================================
 * 8. GERMAN BRUTTO -> NETTO SOCIAL INSURANCE BREAKDOWN (WISO / STEUERKLASSE I)
 * ============================================================================ */

export interface BruttoNettoResult {
  grossEur: number;
  pensionEur: number; // Rentenversicherung (9.3% AN)
  unemploymentEur: number; // Arbeitslosenversicherung (1.3% AN)
  healthEur: number; // Krankenversicherung (8.15% AN inkl. Zusatzbeitrag)
  careEur: number; // Pflegeversicherung (1.8% AN)
  incomeTaxEur: number; // Lohnsteuer (simplified progressive model)
  netEur: number;
  netPct: number;
}

export function computeGermanBruttoNetto(grossEur: number): BruttoNettoResult {
  const g = Math.max(500, Math.min(10000, Math.round(grossEur)));
  const pensionEur = Math.round(g * 0.093);
  const unemploymentEur = Math.round(g * 0.013);
  const healthEur = Math.round(g * 0.0815);
  const careEur = Math.round(g * 0.018);

  // Simple progressive income tax estimate for Steuerklasse I (Grundfreibetrag ~1000 EUR/month)
  const taxable = Math.max(0, g - 1050);
  const effectiveRate = Math.min(0.28, (taxable / 5500) * 0.24);
  const incomeTaxEur = Math.round(taxable * effectiveRate);

  const totalDeductions = pensionEur + unemploymentEur + healthEur + careEur + incomeTaxEur;
  const netEur = Math.max(0, g - totalDeductions);
  const netPct = Math.round((netEur / g) * 100);

  return {
    grossEur: g,
    pensionEur,
    unemploymentEur,
    healthEur,
    careEur,
    incomeTaxEur,
    netEur,
    netPct,
  };
}
