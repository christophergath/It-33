import type { LocalizedText } from '../types/core';

export type BreakoutCapsuleKind = 'multi' | 'fire' | 'laser' | 'wide' | 'shield';
export type BreakoutBrickType = 'normal' | 'armor' | 'emp' | 'gold';

export interface BreakoutPowerQuiz {
  prompt: LocalizedText;
  left: string;
  right: string;
  correct: 'left' | 'right';
}

export interface BreakoutCapsuleMeta {
  kind: BreakoutCapsuleKind;
  shortTag: string;
  title: LocalizedText;
  color: string;
  glow: string;
}

export const BREAKOUT_CAPSULES: Record<BreakoutCapsuleKind, BreakoutCapsuleMeta> = {
  multi: {
    kind: 'multi',
    shortTag: 'MULTI',
    title: { de: '3× Multi-Ball Chaos', en: '3× Multi-Ball Chaos' },
    color: '#F59E0B',
    glow: 'rgba(245, 158, 11, 0.5)',
  },
  fire: {
    kind: 'fire',
    shortTag: 'FIRE',
    title: { de: 'Plasma-Feuerball (10s)', en: 'Plasma Fireball (10s)' },
    color: '#F97316',
    glow: 'rgba(249, 115, 22, 0.55)',
  },
  laser: {
    kind: 'laser',
    shortTag: 'LASER',
    title: { de: 'Zwillings-Laser-Paddle (12s)', en: 'Twin Laser Paddle (12s)' },
    color: '#EC4899',
    glow: 'rgba(236, 72, 153, 0.55)',
  },
  wide: {
    kind: 'wide',
    shortTag: 'WIDE',
    title: { de: 'Mega-Paddle (14s)', en: 'Mega Wide Paddle (14s)' },
    color: '#10B981',
    glow: 'rgba(16, 185, 129, 0.5)',
  },
  shield: {
    kind: 'shield',
    shortTag: 'SHIELD',
    title: { de: 'Firewall-Boden-Schild (2×)', en: 'Firewall Floor Shield (2×)' },
    color: '#38BDF8',
    glow: 'rgba(56, 189, 248, 0.5)',
  },
};

export const BREAKOUT_CAPSULE_KINDS: BreakoutCapsuleKind[] = [
  'multi',
  'fire',
  'laser',
  'wide',
  'shield',
];

export const BREAKOUT_POWER_QUIZZES: BreakoutPowerQuiz[] = [
  { prompt: { de: 'Verbindungslos & extrem schnell (z. B. VoIP)?', en: 'Connectionless & ultra-fast (e.g. VoIP)?' }, left: 'TCP', right: 'UDP', correct: 'right' },
  { prompt: { de: 'Welches Gerät trennt Broadcast-Domänen?', en: 'Which device separates broadcast domains?' }, left: 'Router', right: 'Hub', correct: 'left' },
  { prompt: { de: 'Sicherer Port für HTTPS?', en: 'Standard port for HTTPS?' }, left: '443', right: '80', correct: 'left' },
  { prompt: { de: 'Symmetrische Verschlüsselung (schnell für Daten)?', en: 'Symmetric encryption (fast bulk data)?' }, left: 'RSA', right: 'AES', correct: 'right' },
  { prompt: { de: 'Standard-Port für SSH?', en: 'Default port for SSH?' }, left: '22', right: '23', correct: 'left' },
  { prompt: { de: 'Welches Kommando zeigt Routing-Tabelle unter Linux?', en: 'Command for Linux routing table?' }, left: 'ip route', right: 'chmod', correct: 'left' },
  { prompt: { de: 'IPv6 Link-Local Präfix?', en: 'IPv6 Link-Local prefix?' }, left: 'fe80::/10', right: 'fc00::/7', correct: 'left' },
  { prompt: { de: 'Welche Backup-Art sichert seit dem letzten Vollbackup?', en: 'Backup saving all changes since last Full?' }, left: 'Inkrementell', right: 'Differenziell', correct: 'right' },
  { prompt: { de: 'Welches RAID toleriert 2 Plattenausfälle?', en: 'Which RAID survives 2 drive failures?' }, left: 'RAID 5', right: 'RAID 6', correct: 'right' },
  { prompt: { de: 'Was bedeutet RPO im Notfallplan?', en: 'What does RPO stand for?' }, left: 'Max. Datenverlust', right: 'Wiederanlaufzeit', correct: 'left' },
  { prompt: { de: 'Switch arbeitet klassisch auf welcher OSI-Schicht?', en: 'A classic switch operates on which OSI layer?' }, left: 'Layer 2', right: 'Layer 4', correct: 'left' },
  { prompt: { de: 'DHCP nutzt welches Transportprotokoll?', en: 'DHCP uses which transport protocol?' }, left: 'TCP', right: 'UDP', correct: 'right' },
  { prompt: { de: '3-Way-Handshake startet mit welchem Flag?', en: 'TCP 3-Way Handshake starts with?' }, left: 'SYN', right: 'FIN', correct: 'left' },
  { prompt: { de: 'Linux-Recht 755 gibt dem Besitzer welche Rechte?', en: 'Linux chmod 755 gives owner what?' }, left: 'rwx', right: 'r-x', correct: 'left' },
  { prompt: { de: 'SQL-Schlüsselwort zum Gruppieren von Zeilen?', en: 'SQL clause to group rows?' }, left: 'GROUP BY', right: 'ORDER BY', correct: 'left' },
  { prompt: { de: 'DSGVO Meldefrist bei Datenpanne an Aufsichtsbehörde?', en: 'GDPR data breach reporting window?' }, left: '72 Stunden', right: '14 Tage', correct: 'left' },
  { prompt: { de: 'Welcher Standard definiert VLAN-Tagging?', en: 'Which standard defines VLAN tagging?' }, left: '802.1Q', right: '802.11ax', correct: 'left' },
  { prompt: { de: 'Standard-Port für DNS-Namensauflösung?', en: 'Default port for DNS resolution?' }, left: '53', right: '25', correct: 'left' },
  { prompt: { de: 'Welche IPv4-Adresse ist privat (RFC 1918)?', en: 'Which IPv4 address is private (RFC 1918)?' }, left: '10.20.0.1', right: '8.8.8.8', correct: 'left' },
  { prompt: { de: 'Welches Protokoll nutzt `ping` zur Diagnose?', en: 'Which protocol powers `ping`?' }, left: 'ARP', right: 'ICMP', correct: 'right' },
  { prompt: { de: 'Welche Aufgabe hat ARP im LAN?', en: 'What does ARP resolve on a LAN?' }, left: 'IP → MAC', right: 'DNS → IP', correct: 'left' },
  { prompt: { de: 'Welches RAID kombiniert Striping + Spiegelung?', en: 'Which RAID combines striping + mirroring?' }, left: 'RAID 10', right: 'RAID 0', correct: 'left' },
  { prompt: { de: 'Welcher Dienst übersetzt private zu öffentlichen IPs?', en: 'Which mechanism translates private to public IPs?' }, left: 'NAT', right: 'STP', correct: 'left' },
  { prompt: { de: 'Welches Fernwartungs-Protokoll ist UNVERSCHLÜSSELT?', en: 'Which remote shell protocol is UNENCRYPTED?' }, left: 'SSH', right: 'Telnet', correct: 'right' },
];

export interface BreakoutBrick {
  id: number;
  row: number;
  col: number;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  color: string;
  type: BreakoutBrickType;
  alive: boolean;
  hp: number;
  maxHp: number;
  hitFlash: number;
}

export interface BreakoutLevelMeta {
  index: number;
  name: LocalizedText;
  subtitle: LocalizedText;
  rows: string[]; // '.' = empty, 'N' = normal, 'A' = armor(2hp), 'T' = titanium(3hp), 'E' = EMP bomb, 'G' = gold jackpot
}

export const BREAKOUT_LEVELS: BreakoutLevelMeta[] = [
  {
    index: 1,
    name: { de: 'OSI Core Firewall', en: 'OSI Core Firewall' },
    subtitle: {
      de: 'Durchbrich die Flanken & zünde die inneren ⚡ EMP-Knoten!',
      en: 'Breach the flanks & detonate the inner ⚡ EMP relays!',
    },
    rows: [
      'NNNNNGGNNNNN',
      'NNAANNNNAANN',
      'NNENNNNNNENN',
      'NNNNAAAANNNN',
      'NNNNNNNNNNNN',
      '.NNANNNNANN.',
      '..NNNNNNNN..',
      '...NN..NN...',
    ],
  },
  {
    index: 2,
    name: { de: 'Twin Datacenter Racks', en: 'Twin Datacenter Racks' },
    subtitle: {
      de: 'Schlenze den Ball durch den Mittel-Uplink über die Racks!',
      en: 'Thread the center uplink shaft to bounce above the racks!',
    },
    rows: [
      'AAAAA..AAAAA',
      'NNGNN..NNGNN',
      'NNENN..NNENN',
      'NNNNN..NNNNN',
      'AANNA..ANNAA',
      'NNNNN..NNNNN',
      'NNANN..NNANN',
      'NNNNN..NNNNN',
      '.NNN....NNN.',
    ],
  },
  {
    index: 3,
    name: { de: 'Crypto Diamond Vault', en: 'Crypto Diamond Vault' },
    subtitle: {
      de: 'Knacke die gepanzerte Raute für den versteckten Gold-Kern!',
      en: 'Crack the armored diamond shell guarding the gold core!',
    },
    rows: [
      '.....AA.....',
      '....AGGA....',
      '...ANNNNA...',
      '..AENNNNEA..',
      '.ANNNTTNNNA.',
      '..ANNNNNNA..',
      '...AENNEA...',
      '....ANNA....',
      '..NN....NN..',
    ],
  },
  {
    index: 4,
    name: { de: 'Switch Fabric Matrix', en: 'Switch Fabric Matrix' },
    subtitle: {
      de: 'Schachbrett-Kanäle & 4 EMP-Switches für Kettenreaktionen!',
      en: 'Interlocking channels & 4 EMP switches for chain reactions!',
    },
    rows: [
      'A.N.N.G.N.A.',
      '.N.A.N.N.A.N',
      'N.E.N.A.N.E.',
      '.A.N.N.N.N.A',
      'N.N.T.T.N.N.',
      '.N.N.G.N.N.N',
      'A.E.N.N.E.A.',
      '.N.N.A.N.N..',
      'N.N..NN..N.N',
    ],
  },
  {
    index: 5,
    name: { de: 'The Port Fortress', en: 'The Port Fortress' },
    subtitle: {
      de: 'Fädele den Ball durch die zwei schmalen Port-Tore ins Innere!',
      en: 'Slip the ball through the two narrow port gates into the vault!',
    },
    rows: [
      'TTTTTTTTTTTT',
      'A.NNGGGGNN.A',
      'A.NNENNENN.A',
      'A.NNNNNNNN.A',
      'A.NNAANNAN.A',
      'A.NNNNNNNN.A',
      'AA..AAAA..AA',
      'NN..NNNN..NN',
      '....N..N....',
    ],
  },
  {
    index: 6,
    name: { de: 'BGP Backbone Rings', en: 'BGP Backbone Rings' },
    subtitle: {
      de: 'Konzentrische Router-Ringe — brich bis ins Zentrum durch!',
      en: 'Concentric router rings — break straight into the core!',
    },
    rows: [
      '..AAAAAAAA..',
      '.ANNNNNNNNA.',
      'AN.AAGGAA.NA',
      'AN.ANNNNA.NA',
      'AN.NEENEN.NA',
      'AN.ANNNNA.NA',
      'AN.AANNAA.NA',
      '.ANNNNNNNNA.',
      '..NN....NN..',
    ],
  },
  {
    index: 7,
    name: { de: 'DMZ Bunker Labyrinth', en: 'DMZ Bunker Labyrinth' },
    subtitle: {
      de: 'Versetzte Firewall-Schotte — nutze steile Bandenschüsse!',
      en: 'Staggered firewall bulkheads — bank steep shots through the gaps!',
    },
    rows: [
      'GGGGNNNNAAAA',
      'NNNENNNNNNNN',
      'AAAAAAAA..NN',
      'NNNNNNNNNNNN',
      'NN..AAAAAAAA',
      'NNNNNENNNNNN',
      'TTTTNN..TTTT',
      'NNNNNNNNNNNN',
      '..NN.NN.NN..',
    ],
  },
  {
    index: 8,
    name: { de: 'Mainframe Citadel', en: 'Mainframe Citadel' },
    subtitle: {
      de: 'Die Titanium-Zitadelle — maximale Firewall-Komplexität!',
      en: 'The Titanium Citadel — peak firewall complexity!',
    },
    rows: [
      'GG.TTTTTT.GG',
      'AA.NENNEN.AA',
      'AN.NNNNNN.NA',
      'AN.AATAAA.NA',
      'AN.NNGGNN.NA',
      'AN.NEENEN.NA',
      'AA.NNNNNN.AA',
      'NNNN.AA.NNNN',
      '.NN..NN..NN.',
    ],
  },
];

const ROW_THEMES: { color: string; labels: string[] }[] = [
  { color: '#8B5CF6', labels: ['HTTPS', 'DNS', 'SSH', 'SMTP', 'IMAP', 'DHCP', 'SMB', 'HTTP', 'LDAP', 'SNMP', 'NTP', 'FTP'] },
  { color: '#EC4899', labels: ['TLS', 'AES', 'UTF8', 'JSON', 'GZIP', 'X509', 'MIME', 'RSA', 'SHA2', 'PKI', 'JWT', 'SSH2'] },
  { color: '#F59E0B', labels: ['TCP', 'UDP', '443', '22', '53', '3389', 'QUIC', 'PORT', '80', '25', '143', '445'] },
  { color: '#10B981', labels: ['IPv4', 'IPv6', 'OSPF', 'BGP', 'ICMP', 'NAT', 'CIDR', 'IPsec', 'VLSM', 'TTL', 'MTU', 'DMZ'] },
  { color: '#0EA5E9', labels: ['VLAN', 'MAC', 'ARP', 'STP', '802Q', 'CRC', 'L2', 'TRNK', 'RSTP', 'LLDP', 'CSMA', 'CAM'] },
  { color: '#6366F1', labels: ['CAT7', 'LWL', 'RJ45', 'RAID5', 'RAID6', 'SFP+', 'PoE', 'BITS', 'SAN', 'NAS', 'UPS', 'NVMe'] },
];

export function createBreakoutLevel(
  level: number,
  logicalW = 760
): { meta: BreakoutLevelMeta; bricks: BreakoutBrick[] } {
  const safeLevel = Math.max(1, Math.floor(level));
  const meta = BREAKOUT_LEVELS[(safeLevel - 1) % BREAKOUT_LEVELS.length];
  const cycleBonusHp = Math.floor((safeLevel - 1) / BREAKOUT_LEVELS.length);

  const cols = 12;
  const padX = 16;
  const gapX = 5;
  const gapY = 5;
  const brickW = (logicalW - padX * 2 - gapX * (cols - 1)) / cols;
  const brickH = 21;
  const startY = 44;

  const bricks: BreakoutBrick[] = [];
  let idCounter = 1;

  meta.rows.forEach((pattern, rIdx) => {
    const theme = ROW_THEMES[rIdx % ROW_THEMES.length];
    for (let c = 0; c < cols; c++) {
      const ch = pattern[c] ?? '.';
      if (ch === '.') continue;

      let type: BreakoutBrickType = 'normal';
      let hp = 1 + (cycleBonusHp > 0 && rIdx === 0 ? 1 : 0);
      let color = theme.color;
      let label = theme.labels[(c + safeLevel - 1) % theme.labels.length];

      if (ch === 'A') {
        type = 'armor';
        hp = 2 + cycleBonusHp;
        color = '#64748B';
      } else if (ch === 'T') {
        type = 'armor';
        hp = 3 + cycleBonusHp;
        color = '#475569';
      } else if (ch === 'E') {
        type = 'emp';
        hp = 1;
        color = '#06B6D4';
        label = '⚡EMP';
      } else if (ch === 'G') {
        type = 'gold';
        hp = 1;
        color = '#FACC15';
        label = '★VIP';
      }

      bricks.push({
        id: idCounter++,
        row: rIdx,
        col: c,
        x: padX + c * (brickW + gapX),
        y: startY + rIdx * (brickH + gapY),
        w: brickW,
        h: brickH,
        label,
        color,
        type,
        alive: true,
        hp,
        maxHp: hp,
        hitFlash: 0,
      });
    }
  });

  return { meta, bricks };
}

/**
 * Returns indices of alive neighboring bricks within 1 grid cell of an EMP brick
 * (Chebyshev distance <= 1) so EMP blasts trigger crisp 3x3 chain explosions.
 */
export function findEmpBlastIndices(bricks: BreakoutBrick[], sourceIdx: number): number[] {
  const src = bricks[sourceIdx];
  if (!src) return [];
  const hitIndices: number[] = [];
  bricks.forEach((b, idx) => {
    if (idx === sourceIdx || !b.alive) return;
    if (Math.abs(b.row - src.row) <= 1 && Math.abs(b.col - src.col) <= 1) {
      hitIndices.push(idx);
    }
  });
  return hitIndices;
}

export interface BreakoutComboRank {
  label: LocalizedText;
  multiplier: number;
  isFever: boolean;
  color: string;
}

export function getBreakoutComboRank(combo: number): BreakoutComboRank {
  if (combo >= 15) {
    return {
      label: { de: 'BREAKOUT KING ×3', en: 'BREAKOUT KING ×3' },
      multiplier: 3,
      isFever: true,
      color: '#FACC15',
    };
  }
  if (combo >= 8) {
    return {
      label: { de: 'HYPER-FLOW ×2', en: 'HYPER FLOW ×2' },
      multiplier: 2,
      isFever: true,
      color: '#E879F9',
    };
  }
  if (combo >= 4) {
    return {
      label: { de: 'COMBO-FEVER ×1.5', en: 'COMBO FEVER ×1.5' },
      multiplier: 1.5,
      isFever: false,
      color: '#38BDF8',
    };
  }
  return {
    label: { de: 'STANDARD ×1', en: 'STANDARD ×1' },
    multiplier: 1,
    isFever: false,
    color: '#94A3B8',
  };
}
