import type { LocalizedText } from '../types/core';

export type SubnetSnakeCategory = 'hosts' | 'mask' | 'vlsm' | 'ipv4_calc' | 'ipv6';
export type SnakePowerUpKind = 'ghost' | 'slow' | 'trim' | 'x2';

export interface SubnetSnakeChallenge {
  id: string;
  category: SubnetSnakeCategory;
  tier: 1 | 2 | 3;
  prompt: LocalizedText;
  correct: string;
  distractors: [string, string, string];
  explain: LocalizedText;
}

export interface GridPt {
  x: number;
  y: number;
}

export interface SnakePortalPair {
  a: GridPt;
  b: GridPt;
  colorA: string;
  colorB: string;
}

export interface SnakeArenaSector {
  index: number;
  name: LocalizedText;
  subtitle: LocalizedText;
  accent: string;
  walls: GridPt[];
  portal: SnakePortalPair | null;
}

export interface SnakePowerUpMeta {
  kind: SnakePowerUpKind;
  shortTag: string;
  title: LocalizedText;
  color: string;
  durationSec: number; // 0 = instant
}

export const SNAKE_GRID_COLS = 24;
export const SNAKE_GRID_ROWS = 14;

export const SNAKE_POWERUPS: Record<SnakePowerUpKind, SnakePowerUpMeta> = {
  ghost: {
    kind: 'ghost',
    shortTag: 'VPN',
    title: { de: 'VPN-Ghost Tunnel (7s)', en: 'VPN Ghost Tunnel (7s)' },
    color: '#22D3EE',
    durationSec: 7,
  },
  slow: {
    kind: 'slow',
    shortTag: 'SLOW',
    title: { de: 'Latenz-Zeitlupe (8s)', en: 'Latency Slow-Mo (8s)' },
    color: '#34D399',
    durationSec: 8,
  },
  trim: {
    kind: 'trim',
    shortTag: 'TRIM',
    title: { de: 'Tail-Kompression (−4 Seg.)', en: 'Tail Compression (−4 segs)' },
    color: '#F472B6',
    durationSec: 0,
  },
  x2: {
    kind: 'x2',
    shortTag: '×2',
    title: { de: 'Overclock ×2 Punkte (10s)', en: 'Overclock ×2 Score (10s)' },
    color: '#FACC15',
    durationSec: 10,
  },
};

export const SNAKE_POWERUP_KINDS: SnakePowerUpKind[] = ['ghost', 'slow', 'trim', 'x2'];

export const SUBNET_SNAKE_CHALLENGES: SubnetSnakeChallenge[] = [
  // --- TIER 1: Core Host Counts & Standard Masks ---
  {
    id: 'sn_hosts_24',
    category: 'hosts',
    tier: 1,
    prompt: { de: 'Nutzbare Hosts in /24?', en: 'Usable hosts in /24?' },
    correct: '254',
    distractors: ['256', '252', '126'],
    explain: { de: '2⁸ − 2 = 254 Hosts (Netz-ID & Broadcast abziehen).', en: '2⁸ − 2 = 254 hosts (subtract network & broadcast).' },
  },
  {
    id: 'sn_hosts_25',
    category: 'hosts',
    tier: 1,
    prompt: { de: 'Nutzbare Hosts in /25?', en: 'Usable hosts in /25?' },
    correct: '126',
    distractors: ['128', '62', '254'],
    explain: { de: '7 Host-Bits: 2⁷ − 2 = 126 nutzbare Hosts.', en: '7 host bits: 2⁷ − 2 = 126 usable hosts.' },
  },
  {
    id: 'sn_hosts_26',
    category: 'hosts',
    tier: 1,
    prompt: { de: 'Nutzbare Hosts in /26?', en: 'Usable hosts in /26?' },
    correct: '62',
    distractors: ['64', '30', '126'],
    explain: { de: '6 Host-Bits: 2⁶ − 2 = 62 Hosts.', en: '6 host bits: 2⁶ − 2 = 62 hosts.' },
  },
  {
    id: 'sn_hosts_27',
    category: 'hosts',
    tier: 1,
    prompt: { de: 'Nutzbare Hosts in /27?', en: 'Usable hosts in /27?' },
    correct: '30',
    distractors: ['32', '14', '62'],
    explain: { de: '5 Host-Bits: 2⁵ − 2 = 30 Hosts.', en: '5 host bits: 2⁵ − 2 = 30 hosts.' },
  },
  {
    id: 'sn_hosts_28',
    category: 'hosts',
    tier: 1,
    prompt: { de: 'Nutzbare Hosts in /28?', en: 'Usable hosts in /28?' },
    correct: '14',
    distractors: ['16', '6', '30'],
    explain: { de: '4 Host-Bits: 2⁴ − 2 = 14 Hosts.', en: '4 host bits: 2⁴ − 2 = 14 hosts.' },
  },
  {
    id: 'sn_hosts_29',
    category: 'hosts',
    tier: 1,
    prompt: { de: 'Nutzbare Hosts in /29?', en: 'Usable hosts in /29?' },
    correct: '6',
    distractors: ['8', '2', '14'],
    explain: { de: '3 Host-Bits: 2³ − 2 = 6 Hosts.', en: '3 host bits: 2³ − 2 = 6 hosts.' },
  },
  {
    id: 'sn_hosts_30',
    category: 'hosts',
    tier: 1,
    prompt: { de: 'Nutzbare Hosts in /30 (Transfernetz)?', en: 'Usable hosts in /30 (point-to-point)?' },
    correct: '2',
    distractors: ['4', '6', '1'],
    explain: { de: '2 Host-Bits: 2² − 2 = 2 Hosts für Router-Links.', en: '2 host bits: 2² − 2 = 2 hosts for router links.' },
  },
  {
    id: 'sn_mask_25',
    category: 'mask',
    tier: 1,
    prompt: { de: 'Letztes Oktett der Maske /25?', en: 'Last octet of /25 mask?' },
    correct: '.128',
    distractors: ['.192', '.224', '.240'],
    explain: { de: '1 gesetztes Bit im 4. Oktett = 128.', en: '1 set bit in 4th octet = 128.' },
  },
  {
    id: 'sn_mask_26',
    category: 'mask',
    tier: 1,
    prompt: { de: 'Letztes Oktett der Maske /26?', en: 'Last octet of /26 mask?' },
    correct: '.192',
    distractors: ['.128', '.224', '.248'],
    explain: { de: '128 + 64 = 192.', en: '128 + 64 = 192.' },
  },
  {
    id: 'sn_mask_27',
    category: 'mask',
    tier: 1,
    prompt: { de: 'Letztes Oktett der Maske /27?', en: 'Last octet of /27 mask?' },
    correct: '.224',
    distractors: ['.192', '.240', '.252'],
    explain: { de: '128 + 64 + 32 = 224.', en: '128 + 64 + 32 = 224.' },
  },
  {
    id: 'sn_mask_28',
    category: 'mask',
    tier: 1,
    prompt: { de: 'Letztes Oktett der Maske /28?', en: 'Last octet of /28 mask?' },
    correct: '.240',
    distractors: ['.224', '.248', '.252'],
    explain: { de: '256 − 16 = 240.', en: '256 − 16 = 240.' },
  },
  {
    id: 'sn_mask_29',
    category: 'mask',
    tier: 1,
    prompt: { de: 'Letztes Oktett der Maske /29?', en: 'Last octet of /29 mask?' },
    correct: '.248',
    distractors: ['.240', '.252', '.224'],
    explain: { de: '256 − 8 = 248 (Magic Number = 8).', en: '256 − 8 = 248 (Magic Number = 8).' },
  },
  {
    id: 'sn_mask_30',
    category: 'mask',
    tier: 1,
    prompt: { de: 'Letztes Oktett der Maske /30?', en: 'Last octet of /30 mask?' },
    correct: '.252',
    distractors: ['.248', '.254', '.240'],
    explain: { de: '256 − 4 = 252.', en: '256 − 4 = 252.' },
  },
  {
    id: 'sn_ipv4_loopback',
    category: 'ipv4_calc',
    tier: 1,
    prompt: { de: 'IPv4 Loopback-Adresse?', en: 'IPv4 Loopback address?' },
    correct: '127.0.0.1',
    distractors: ['169.254.0.1', '10.0.0.1', '192.168.1.1'],
    explain: { de: '127.0.0.0/8 ist für Localhost reserviert.', en: '127.0.0.0/8 is reserved for localhost.' },
  },
  {
    id: 'sn_ipv4_apipa',
    category: 'ipv4_calc',
    tier: 1,
    prompt: { de: 'APIPA-Bereich (DHCP fehlt)?', en: 'APIPA range (no DHCP)?' },
    correct: '169.254/16',
    distractors: ['172.16/12', '100.64/10', '192.168/16'],
    explain: { de: 'Windows/macOS wählen 169.254.x.x ohne DHCP-Antwort.', en: 'OS auto-assigns 169.254.x.x if DHCP fails.' },
  },

  // --- TIER 2: VLSM Sizing, Magic Numbers & IPv6 Prefixes ---
  {
    id: 'sn_vlsm_50',
    category: 'vlsm',
    tier: 2,
    prompt: { de: 'Kleinstes Netz für 50 Hosts?', en: 'Smallest subnet for 50 hosts?' },
    correct: '/26',
    distractors: ['/27', '/25', '/28'],
    explain: { de: '/27 hat nur 30 Hosts → /26 liefert 62 Hosts.', en: '/27 has only 30 hosts → /26 provides 62 hosts.' },
  },
  {
    id: 'sn_vlsm_25',
    category: 'vlsm',
    tier: 2,
    prompt: { de: 'Kleinstes Netz für 25 Hosts?', en: 'Smallest subnet for 25 hosts?' },
    correct: '/27',
    distractors: ['/28', '/26', '/29'],
    explain: { de: '/28 hat nur 14 Hosts → /27 liefert 30 Hosts.', en: '/28 has only 14 hosts → /27 provides 30 hosts.' },
  },
  {
    id: 'sn_vlsm_12',
    category: 'vlsm',
    tier: 2,
    prompt: { de: 'Kleinstes Netz für 12 Hosts?', en: 'Smallest subnet for 12 hosts?' },
    correct: '/28',
    distractors: ['/29', '/27', '/30'],
    explain: { de: '/29 hat nur 6 Hosts → /28 liefert 14 Hosts.', en: '/29 has only 6 hosts → /28 provides 14 hosts.' },
  },
  {
    id: 'sn_vlsm_100',
    category: 'vlsm',
    tier: 2,
    prompt: { de: 'Kleinstes Netz für 100 Hosts?', en: 'Smallest subnet for 100 hosts?' },
    correct: '/25',
    distractors: ['/24', '/26', '/23'],
    explain: { de: '/26 reicht nur für 62 → /25 liefert 126 Hosts.', en: '/26 only fits 62 → /25 provides 126 hosts.' },
  },
  {
    id: 'sn_vlsm_400',
    category: 'vlsm',
    tier: 2,
    prompt: { de: 'Kleinstes Netz für 400 Hosts?', en: 'Smallest subnet for 400 hosts?' },
    correct: '/23',
    distractors: ['/24', '/22', '/25'],
    explain: { de: '9 Host-Bits: 2⁹ − 2 = 510 Hosts in /23.', en: '9 host bits: 2⁹ − 2 = 510 hosts in /23.' },
  },
  {
    id: 'sn_hosts_23',
    category: 'hosts',
    tier: 2,
    prompt: { de: 'Nutzbare Hosts in /23?', en: 'Usable hosts in /23?' },
    correct: '510',
    distractors: ['512', '254', '1022'],
    explain: { de: '2⁹ − 2 = 510 Hosts (2 × /24 minus Netz-ID & Broadcast).', en: '2⁹ − 2 = 510 hosts (two /24 blocks minus net & broadcast).' },
  },
  {
    id: 'sn_hosts_22',
    category: 'hosts',
    tier: 2,
    prompt: { de: 'Nutzbare Hosts in /22?', en: 'Usable hosts in /22?' },
    correct: '1022',
    distractors: ['1024', '510', '2046'],
    explain: { de: '10 Host-Bits: 2¹⁰ − 2 = 1022 Hosts.', en: '10 host bits: 2¹⁰ − 2 = 1022 hosts.' },
  },
  {
    id: 'sn_mask_23',
    category: 'mask',
    tier: 2,
    prompt: { de: '3. Oktett der Maske /23?', en: '3rd octet of /23 mask?' },
    correct: '.254',
    distractors: ['.252', '.248', '.255'],
    explain: { de: '255.255.254.0 — 7 gesetzte Bits im 3. Oktett.', en: '255.255.254.0 — 7 set bits in the 3rd octet.' },
  },
  {
    id: 'sn_mask_22',
    category: 'mask',
    tier: 2,
    prompt: { de: '3. Oktett der Maske /22?', en: '3rd octet of /22 mask?' },
    correct: '.252',
    distractors: ['.254', '.248', '.240'],
    explain: { de: '255.255.252.0 — Blockgröße 4 im 3. Oktett.', en: '255.255.252.0 — block size 4 in the 3rd octet.' },
  },
  {
    id: 'sn_magic_26',
    category: 'ipv4_calc',
    tier: 2,
    prompt: { de: 'Blockgröße (Magic Number) von /26?', en: 'Block size (Magic Number) of /26?' },
    correct: '64',
    distractors: ['32', '128', '16'],
    explain: { de: '256 − 192 = 64 → Netze starten bei .0, .64, .128, .192.', en: '256 − 192 = 64 → subnets start at .0, .64, .128, .192.' },
  },
  {
    id: 'sn_magic_27',
    category: 'ipv4_calc',
    tier: 2,
    prompt: { de: 'Blockgröße (Magic Number) von /27?', en: 'Block size (Magic Number) of /27?' },
    correct: '32',
    distractors: ['64', '16', '30'],
    explain: { de: '256 − 224 = 32 → 8 Subnetze pro /24.', en: '256 − 224 = 32 → 8 subnets per /24.' },
  },
  {
    id: 'sn_ipv6_linklocal',
    category: 'ipv6',
    tier: 2,
    prompt: { de: 'IPv6 Link-Local Präfix?', en: 'IPv6 Link-Local prefix?' },
    correct: 'fe80::/10',
    distractors: ['fc00::/7', '2000::/3', 'ff00::/8'],
    explain: { de: 'fe80::/10 ist automatisch auf jedem IPv6-Interface aktiv.', en: 'fe80::/10 is auto-configured on every IPv6 link.' },
  },
  {
    id: 'sn_ipv6_loopback',
    category: 'ipv6',
    tier: 2,
    prompt: { de: 'IPv6 Loopback-Adresse?', en: 'IPv6 Loopback address?' },
    correct: '::1',
    distractors: ['::0', 'fe80::1', 'ff02::1'],
    explain: { de: '::1 entspricht 127.0.0.1 in IPv6.', en: '::1 is the IPv6 equivalent of 127.0.0.1.' },
  },
  {
    id: 'sn_ipv6_ula',
    category: 'ipv6',
    tier: 2,
    prompt: { de: 'IPv6 ULA (Privat) Präfix?', en: 'IPv6 ULA (Private) prefix?' },
    correct: 'fc00::/7',
    distractors: ['fe80::/10', '2001::/32', 'ff00::/8'],
    explain: { de: 'Unique Local Addresses nutzen fc00::/7 (meist fd00::/8).', en: 'Unique Local Addresses use fc00::/7 (typically fd00::/8).' },
  },
  {
    id: 'sn_ipv6_multicast',
    category: 'ipv6',
    tier: 2,
    prompt: { de: 'IPv6 Multicast Präfix?', en: 'IPv6 Multicast prefix?' },
    correct: 'ff00::/8',
    distractors: ['fe80::/10', 'fc00::/7', '2000::/3'],
    explain: { de: 'Jede IPv6-Multicast-Adresse beginnt mit ff.', en: 'Every IPv6 multicast address begins with ff.' },
  },

  // --- TIER 3: IHK AP2 Live Network-ID, Broadcast, Private RFC1918 & IPv6 ---
  {
    id: 'sn_calc_netid_26',
    category: 'ipv4_calc',
    tier: 3,
    prompt: { de: 'Netz-ID von 192.168.10.140/26?', en: 'Network ID of 192.168.10.140/26?' },
    correct: '.128',
    distractors: ['.64', '.192', '.0'],
    explain: { de: 'Blockgröße 64: .140 liegt im Block .128–.191 → Netz-ID .128.', en: 'Block size 64: .140 falls in .128–.191 → Network ID .128.' },
  },
  {
    id: 'sn_calc_bcast_26',
    category: 'ipv4_calc',
    tier: 3,
    prompt: { de: 'Broadcast von 10.0.5.70/26?', en: 'Broadcast of 10.0.5.70/26?' },
    correct: '.127',
    distractors: ['.128', '.63', '.191'],
    explain: { de: 'Block .64–.127 (nächster Block .128 − 1 = .127).', en: 'Block .64–.127 (next block .128 − 1 = .127).' },
  },
  {
    id: 'sn_calc_netid_27',
    category: 'ipv4_calc',
    tier: 3,
    prompt: { de: 'Netz-ID von 172.16.1.100/27?', en: 'Network ID of 172.16.1.100/27?' },
    correct: '.96',
    distractors: ['.64', '.128', '.80'],
    explain: { de: 'Blockgröße 32: 3 × 32 = 96 → Block .96–.127.', en: 'Block size 32: 3 × 32 = 96 → block .96–.127.' },
  },
  {
    id: 'sn_calc_bcast_28',
    category: 'ipv4_calc',
    tier: 3,
    prompt: { de: 'Broadcast von 192.168.1.35/28?', en: 'Broadcast of 192.168.1.35/28?' },
    correct: '.47',
    distractors: ['.48', '.31', '.63'],
    explain: { de: 'Blockgröße 16: .32–.47 → Broadcast ist .47.', en: 'Block size 16: .32–.47 → broadcast is .47.' },
  },
  {
    id: 'sn_calc_first_29',
    category: 'ipv4_calc',
    tier: 3,
    prompt: { de: 'Erster Host in 10.1.1.16/29?', en: 'First usable host in 10.1.1.16/29?' },
    correct: '.17',
    distractors: ['.16', '.18', '.23'],
    explain: { de: 'Netz-ID .16 + 1 = erster nutzbarer Host .17.', en: 'Network ID .16 + 1 = first usable host .17.' },
  },
  {
    id: 'sn_calc_rfc1918_b',
    category: 'ipv4_calc',
    tier: 3,
    prompt: { de: 'Privater RFC-1918 Bereich (Klasse B)?', en: 'RFC 1918 private Class-B range?' },
    correct: '172.16/12',
    distractors: ['172.16/16', '172.32/12', '192.168/24'],
    explain: { de: '172.16.0.0 bis 172.31.255.255 = 172.16.0.0/12.', en: '172.16.0.0 to 172.31.255.255 = 172.16.0.0/12.' },
  },
  {
    id: 'sn_calc_subnets_26',
    category: 'vlsm',
    tier: 3,
    prompt: { de: 'Wie viele /26-Netze passen in ein /24?', en: 'How many /26 subnets fit in a /24?' },
    correct: '4',
    distractors: ['2', '8', '16'],
    explain: { de: '26 − 24 = 2 Subnet-Bits → 2² = 4 Subnetze.', en: '26 − 24 = 2 subnet bits → 2² = 4 subnets.' },
  },
  {
    id: 'sn_calc_subnets_28',
    category: 'vlsm',
    tier: 3,
    prompt: { de: 'Wie viele /28-Netze passen in ein /24?', en: 'How many /28 subnets fit in a /24?' },
    correct: '16',
    distractors: ['8', '14', '32'],
    explain: { de: '28 − 24 = 4 Subnet-Bits → 2⁴ = 16 Subnetze.', en: '28 − 24 = 4 subnet bits → 2⁴ = 16 subnets.' },
  },
  {
    id: 'sn_ipv6_gua',
    category: 'ipv6',
    tier: 3,
    prompt: { de: 'IPv6 Global Unicast (Internet) Präfix?', en: 'IPv6 Global Unicast (Internet) prefix?' },
    correct: '2000::/3',
    distractors: ['fc00::/7', 'fe80::/10', 'ff00::/8'],
    explain: { de: 'Global routbare IPv6-Adressen starten im Bereich 2000::/3.', en: 'Globally routable IPv6 addresses live in 2000::/3.' },
  },
  {
    id: 'sn_ipv6_slaac',
    category: 'ipv6',
    tier: 3,
    prompt: { de: 'Standard-Präfixlänge eines IPv6-LANs (SLAAC)?', en: 'Standard prefix length for an IPv6 LAN (SLAAC)?' },
    correct: '/64',
    distractors: ['/48', '/128', '/56'],
    explain: { de: 'SLAAC benötigt exakt 64 Interface-ID-Bits → /64.', en: 'SLAAC requires exactly 64 interface ID bits → /64.' },
  },
];

export const SNAKE_ARENA_SECTORS: SnakeArenaSector[] = [
  {
    index: 1,
    name: { de: 'LAN Backbone', en: 'LAN Backbone' },
    subtitle: { de: 'Freie Bahn & offene Ränder — bau deine erste Combo auf!', en: 'Open wrap-around arena — build your opening combo!' },
    accent: '#38BDF8',
    walls: [],
    portal: null,
  },
  {
    index: 2,
    name: { de: 'NAT Wormhole Switch', en: 'NAT Wormhole Switch' },
    subtitle: { de: 'Nutze die 🌀 NAT-Portale für Blitz-Abkürzungen durch die Arena!', en: 'Use the 🌀 NAT Wormholes for instant cross-map shortcuts!' },
    accent: '#A855F7',
    walls: [
      { x: 6, y: 3 }, { x: 7, y: 3 }, { x: 6, y: 4 },
      { x: 17, y: 3 }, { x: 16, y: 3 }, { x: 17, y: 4 },
      { x: 6, y: 10 }, { x: 7, y: 10 }, { x: 6, y: 9 },
      { x: 17, y: 10 }, { x: 16, y: 10 }, { x: 17, y: 9 },
    ],
    portal: {
      a: { x: 3, y: 3 },
      b: { x: 20, y: 10 },
      colorA: '#22D3EE',
      colorB: '#C084FC',
    },
  },
  {
    index: 3,
    name: { de: 'DMZ Firewall Gates', en: 'DMZ Firewall Gates' },
    subtitle: { de: 'Weiche den roten Firewall-Schotten aus oder phase per VPN-Ghost durch!', en: 'Weave past firewall bulkheads or phase through with VPN Ghost!' },
    accent: '#EC4899',
    walls: [
      { x: 8, y: 4 }, { x: 9, y: 4 }, { x: 10, y: 4 },
      { x: 13, y: 4 }, { x: 14, y: 4 }, { x: 15, y: 4 },
      { x: 8, y: 9 }, { x: 9, y: 9 }, { x: 10, y: 9 },
      { x: 13, y: 9 }, { x: 14, y: 9 }, { x: 15, y: 9 },
    ],
    portal: {
      a: { x: 11, y: 2 },
      b: { x: 12, y: 11 },
      colorA: '#38BDF8',
      colorB: '#F472B6',
    },
  },
  {
    index: 4,
    name: { de: 'BGP Core Router', en: 'BGP Core Router' },
    subtitle: { de: 'Zentraler Core-Router & Hochgeschwindigkeits-Routing!', en: 'Central core router barriers & peak-speed routing!' },
    accent: '#FACC15',
    walls: [
      { x: 11, y: 5 }, { x: 12, y: 5 },
      { x: 11, y: 8 }, { x: 12, y: 8 },
      { x: 5, y: 6 }, { x: 5, y: 7 },
      { x: 18, y: 6 }, { x: 18, y: 7 },
      { x: 11, y: 1 }, { x: 12, y: 1 },
      { x: 11, y: 12 }, { x: 12, y: 12 },
    ],
    portal: {
      a: { x: 2, y: 7 },
      b: { x: 21, y: 6 },
      colorA: '#FACC15',
      colorB: '#22D3EE',
    },
  },
];

export function getSectorForSolvedCount(solved: number): SnakeArenaSector {
  const idx = Math.floor(Math.max(0, solved) / 5) % SNAKE_ARENA_SECTORS.length;
  return SNAKE_ARENA_SECTORS[idx];
}

export function pickSubnetSnakeChallenge(
  solved: number,
  excludeId?: string,
  rng: () => number = Math.random
): SubnetSnakeChallenge {
  const maxTier: 1 | 2 | 3 = solved < 4 ? 1 : solved < 10 ? 2 : 3;
  const eligible = SUBNET_SNAKE_CHALLENGES.filter(
    (c) => c.tier <= maxTier && c.id !== excludeId
  );
  const pool = eligible.length > 0 ? eligible : SUBNET_SNAKE_CHALLENGES;
  return pool[Math.floor(rng() * pool.length)] ?? SUBNET_SNAKE_CHALLENGES[0];
}

export interface SubnetSnakeRank {
  label: LocalizedText;
  multiplier: number;
  isOverdrive: boolean;
  isKing: boolean;
  color: string;
}

export function getSubnetSnakeRank(combo: number): SubnetSnakeRank {
  if (combo >= 10) {
    return {
      label: { de: 'SUBNET KING ×3', en: 'SUBNET KING ×3' },
      multiplier: 3,
      isOverdrive: true,
      isKing: true,
      color: '#FACC15',
    };
  }
  if (combo >= 6) {
    return {
      label: { de: 'VLSM OVERDRIVE ×2', en: 'VLSM OVERDRIVE ×2' },
      multiplier: 2,
      isOverdrive: true,
      isKing: false,
      color: '#E879F9',
    };
  }
  if (combo >= 3) {
    return {
      label: { de: 'CIDR SURFER ×1.5', en: 'CIDR SURFER ×1.5' },
      multiplier: 1.5,
      isOverdrive: false,
      isKing: false,
      color: '#38BDF8',
    };
  }
  return {
    label: { de: 'PACKET RUNNER ×1', en: 'PACKET RUNNER ×1' },
    multiplier: 1,
    isOverdrive: false,
    isKing: false,
    color: '#94A3B8',
  };
}
