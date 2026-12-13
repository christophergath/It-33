import type { SubnetProblem } from '../types/games';

export interface SubnetBlockSegment {
  start: number;
  end: number;
  isActive: boolean;
}

export interface SubnetBlockInfo {
  interestingOctetIndex: 0 | 1 | 2 | 3; // 0-based octet index
  maskOctet: number;
  blockSize: number; // Magic Number = 256 - maskOctet (or 256 for exact /8,/16,/24 boundary)
  targetOctetValue: number;
  blockStart: number;
  blockEnd: number;
  fixedPrefix: string; // e.g. "192.168.10." for /25../30, "10.20." for /17../24, etc.
  blocks: SubnetBlockSegment[];
}

export interface SubnetSizingProblem {
  id: string;
  department: { de: string; en: string };
  requiredHosts: number;
  hostBits: number;
  cidr: number;
  subnetMask: string;
  blockSizeTotal: number;
  usableHosts: number;
  difficulty: 1 | 2 | 3;
}

export function isValidIpv4(ip: string): boolean {
  const parts = ip.trim().split('.');
  if (parts.length !== 4) return false;
  return parts.every((part) => {
    if (!/^\d{1,3}$/.test(part)) return false;
    const num = Number(part);
    return num >= 0 && num <= 255;
  });
}

export function ipToInt(ip: string): number {
  const parts = ip.trim().split('.').map(Number);
  if (parts.length !== 4 || parts.some((p) => Number.isNaN(p) || p < 0 || p > 255)) {
    return 0;
  }
  return (((parts[0] << 24) >>> 0) + ((parts[1] << 16) >>> 0) + ((parts[2] << 8) >>> 0) + parts[3]) >>> 0;
}

export function intToIp(num: number): string {
  const unsigned = num >>> 0;
  return [
    (unsigned >>> 24) & 255,
    (unsigned >>> 16) & 255,
    (unsigned >>> 8) & 255,
    unsigned & 255,
  ].join('.');
}

export function intToBinaryOctets(num: number): string {
  const unsigned = num >>> 0;
  return [
    ((unsigned >>> 24) & 255).toString(2).padStart(8, '0'),
    ((unsigned >>> 16) & 255).toString(2).padStart(8, '0'),
    ((unsigned >>> 8) & 255).toString(2).padStart(8, '0'),
    (unsigned & 255).toString(2).padStart(8, '0'),
  ].join('.');
}

export function cidrToMaskInt(cidr: number): number {
  if (cidr <= 0) return 0;
  if (cidr >= 32) return 0xffffffff >>> 0;
  return (0xffffffff << (32 - cidr)) >>> 0;
}

/**
 * Computes Magic Number / interesting-octet block breakdown for interactive visualization
 * and progressive step-by-step hints.
 */
export function computeSubnetBlockInfo(ip: string, cidr: number): SubnetBlockInfo {
  const ipOctets = ip.trim().split('.').map((n) => Math.max(0, Math.min(255, Number(n) || 0)));
  const maskOctets = intToIp(cidrToMaskInt(cidr)).split('.').map(Number);

  // Interesting octet: first octet where mask < 255 (or octet 3 for /24 and /32)
  let interestingIdx: 0 | 1 | 2 | 3 = 3;
  if (cidr < 8) {
    interestingIdx = 0;
  } else if (cidr <= 15) {
    interestingIdx = 1;
  } else if (cidr <= 23) {
    interestingIdx = 2;
  } else {
    interestingIdx = 3;
  }

  const maskOctet = maskOctets[interestingIdx];
  const blockSize = maskOctet === 255 ? 1 : 256 - maskOctet;
  const targetOctetValue = ipOctets[interestingIdx] ?? 0;
  const blockStart = Math.floor(targetOctetValue / blockSize) * blockSize;
  const blockEnd = Math.min(255, blockStart + blockSize - 1);

  const fixedPrefix =
    interestingIdx > 0 ? `${ipOctets.slice(0, interestingIdx).join('.')}.` : '';

  const blocks: SubnetBlockSegment[] = [];
  if (blockSize >= 16) {
    for (let s = 0; s < 256; s += blockSize) {
      const e = Math.min(255, s + blockSize - 1);
      blocks.push({ start: s, end: e, isActive: s === blockStart });
    }
  } else {
    // For tiny blocks (/29, /30 -> size 8 or 4), show a focused neighborhood of up to 8 blocks around the active one
    const activeIndex = Math.floor(blockStart / blockSize);
    const totalBlocks = Math.floor(256 / blockSize);
    const windowSize = 8;
    const startBlockIdx = Math.max(
      0,
      Math.min(totalBlocks - windowSize, activeIndex - Math.floor(windowSize / 2))
    );
    const endBlockIdx = Math.min(totalBlocks, startBlockIdx + windowSize);
    for (let bi = startBlockIdx; bi < endBlockIdx; bi++) {
      const s = bi * blockSize;
      const e = Math.min(255, s + blockSize - 1);
      blocks.push({ start: s, end: e, isActive: s === blockStart });
    }
  }

  return {
    interestingOctetIndex: interestingIdx,
    maskOctet,
    blockSize,
    targetOctetValue,
    blockStart,
    blockEnd,
    fixedPrefix,
    blocks,
  };
}

export function solveSubnet(ip: string, cidr: number, difficulty: 1 | 2 | 3 = 2): SubnetProblem {
  const ipInt = ipToInt(ip);
  const maskInt = cidrToMaskInt(cidr);
  const networkInt = (ipInt & maskInt) >>> 0;
  const invertedMask = (~maskInt) >>> 0;
  const broadcastInt = (networkInt | invertedMask) >>> 0;
  const firstUsableInt = (networkInt + 1) >>> 0;
  const lastUsableInt = (broadcastInt - 1) >>> 0;
  const totalUsableHosts = Math.max(0, Math.pow(2, 32 - cidr) - 2);

  return {
    id: `sub_${ip}_${cidr}`,
    ip,
    cidr,
    subnetMask: intToIp(maskInt),
    networkAddress: intToIp(networkInt),
    broadcastAddress: intToIp(broadcastInt),
    firstUsableHost: intToIp(firstUsableInt),
    lastUsableHost: intToIp(lastUsableInt),
    totalUsableHosts,
    ipBinary: intToBinaryOctets(ipInt),
    maskBinary: intToBinaryOctets(maskInt),
    networkBinary: intToBinaryOctets(networkInt),
    difficulty,
  };
}

export function generateSubnetProblem(
  difficulty: 1 | 2 | 3 = 2,
  rng: () => number = Math.random
): SubnetProblem {
  let cidrPool: number[];
  if (difficulty === 1) {
    cidrPool = [24, 25, 26, 27, 28, 29];
  } else if (difficulty === 2) {
    // Weighted toward exam-heavy /16 - /29
    cidrPool = [16, 18, 20, 22, 23, 24, 25, 26, 27, 28, 29, 26, 27, 28];
  } else {
    cidrPool = [8, 10, 12, 14, 15, 17, 19, 21, 22, 23, 25, 27, 29, 30];
  }

  const cidr = cidrPool[Math.floor(rng() * cidrPool.length)];

  // Pick realistic RFC 1918 private networks
  const rangeRoll = rng();
  let o1: number;
  let o2: number;
  let o3: number;
  let o4: number;

  if (rangeRoll < 0.45) {
    o1 = 192;
    o2 = 168;
    o3 = Math.floor(rng() * 255);
    o4 = 1 + Math.floor(rng() * 253);
  } else if (rangeRoll < 0.8) {
    o1 = 10;
    o2 = Math.floor(rng() * 255);
    o3 = Math.floor(rng() * 255);
    o4 = 1 + Math.floor(rng() * 253);
  } else {
    o1 = 172;
    o2 = 16 + Math.floor(rng() * 16);
    o3 = Math.floor(rng() * 255);
    o4 = 1 + Math.floor(rng() * 253);
  }

  // Ensure generated host IP isn't accidentally the exact network or broadcast for small subnets
  const rawIp = `${o1}.${o2}.${o3}.${o4}`;
  const solved = solveSubnet(rawIp, cidr, difficulty);
  if (rawIp === solved.networkAddress || rawIp === solved.broadcastAddress) {
    return solveSubnet(solved.firstUsableHost, cidr, difficulty);
  }
  return solved;
}

/**
 * Deterministic solver for IHK VLSM / Host-Requirement -> CIDR sizing tasks.
 */
export function solveSubnetSizing(requiredHosts: number): {
  hostBits: number;
  cidr: number;
  subnetMask: string;
  blockSizeTotal: number;
  usableHosts: number;
} {
  const safeReq = Math.max(1, Math.floor(requiredHosts));
  let hostBits = 2;
  while (Math.pow(2, hostBits) - 2 < safeReq && hostBits < 24) {
    hostBits += 1;
  }
  const cidr = 32 - hostBits;
  const blockSizeTotal = Math.pow(2, hostBits);
  const usableHosts = blockSizeTotal - 2;
  return {
    hostBits,
    cidr,
    subnetMask: intToIp(cidrToMaskInt(cidr)),
    blockSizeTotal,
    usableHosts,
  };
}

const DEPARTMENTS: Array<{ de: string; en: string }> = [
  { de: 'Vertrieb & Beratung', en: 'Sales & Consulting' },
  { de: 'Entwicklung (DevOps)', en: 'Software Engineering (DevOps)' },
  { de: 'Buchhaltung & Finanzen', en: 'Finance & Accounting' },
  { de: 'Gäste-WLAN (VLAN 40)', en: 'Guest Wi-Fi (VLAN 40)' },
  { de: 'Server-DMZ', en: 'Server DMZ' },
  { de: 'VoIP-Telefonie (VLAN 20)', en: 'VoIP Telephony (VLAN 20)' },
  { de: 'Standort-Router-Link', en: 'Site-to-Site Router Link' },
  { de: 'Produktion & IoT-Sensoren', en: 'Production & IoT Sensors' },
];

export function generateSubnetSizingProblem(
  difficulty: 1 | 2 | 3 = 2,
  rng: () => number = Math.random
): SubnetSizingProblem {
  const hostPools: Record<1 | 2 | 3, number[]> = {
    1: [6, 10, 12, 20, 25, 28, 45, 50, 60, 100, 120, 200],
    2: [2, 5, 14, 15, 29, 30, 55, 62, 65, 110, 130, 240, 300, 450],
    3: [2, 6, 31, 63, 127, 255, 380, 500, 750, 1000, 1500, 2000],
  };

  const pool = hostPools[difficulty];
  const requiredHosts = pool[Math.floor(rng() * pool.length)];
  const dept =
    requiredHosts <= 2
      ? DEPARTMENTS[6]
      : DEPARTMENTS[Math.floor(rng() * DEPARTMENTS.length)];

  const solved = solveSubnetSizing(requiredHosts);
  return {
    id: `sizing_${requiredHosts}_${Math.floor(rng() * 100000)}`,
    department: dept,
    requiredHosts,
    ...solved,
    difficulty,
  };
}
