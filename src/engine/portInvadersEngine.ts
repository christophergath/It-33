import type { LocalizedText } from '../types/core';

export interface PortDroneDef {
  protocol: string;
  port: number;
  transport: 'TCP' | 'UDP' | 'TCP/UDP';
  role: LocalizedText;
  tier?: 1 | 2; // 1 = core IHK ports (Wave 1+), 2 = advanced FISI ports (Wave 2+)
}

export const PORT_DRONES: PortDroneDef[] = [
  { protocol: 'FTP', port: 21, transport: 'TCP', tier: 1, role: { de: 'Dateiübertragung (Steuerung)', en: 'File Transfer (Control)' } },
  { protocol: 'SSH', port: 22, transport: 'TCP', tier: 1, role: { de: 'Sichere Fernwartung', en: 'Secure Remote Shell' } },
  { protocol: 'Telnet', port: 23, transport: 'TCP', tier: 1, role: { de: 'Klartext-Konsole (unsicher)', en: 'Cleartext Console (insecure)' } },
  { protocol: 'SMTP', port: 25, transport: 'TCP', tier: 1, role: { de: 'E-Mail-Versand (MTA)', en: 'Mail Relay (MTA)' } },
  { protocol: 'DNS', port: 53, transport: 'TCP/UDP', tier: 1, role: { de: 'Namensauflösung', en: 'Domain Name Resolution' } },
  { protocol: 'DHCP', port: 67, transport: 'UDP', tier: 1, role: { de: 'Auto-IP-Vergabe (Server)', en: 'Auto IP Assignment (Server)' } },
  { protocol: 'TFTP', port: 69, transport: 'UDP', tier: 2, role: { de: 'Triviales Datei-Boot (PXE)', en: 'Trivial File Transfer (PXE)' } },
  { protocol: 'HTTP', port: 80, transport: 'TCP', tier: 1, role: { de: 'Web unverschlüsselt', en: 'Unencrypted Web' } },
  { protocol: 'Kerberos', port: 88, transport: 'TCP/UDP', tier: 2, role: { de: 'AD-Ticket-Auth', en: 'AD Ticket Auth' } },
  { protocol: 'POP3', port: 110, transport: 'TCP', tier: 1, role: { de: 'Mail-Abruf (Abholen)', en: 'Mail Download' } },
  { protocol: 'NTP', port: 123, transport: 'UDP', tier: 1, role: { de: 'Zeitsynchronisation', en: 'Clock Synchronization' } },
  { protocol: 'IMAP', port: 143, transport: 'TCP', tier: 1, role: { de: 'Mail-Sync auf Server', en: 'Server-Side Mail Sync' } },
  { protocol: 'SNMP', port: 161, transport: 'UDP', tier: 2, role: { de: 'Netzwerk-Monitoring', en: 'Network Monitoring' } },
  { protocol: 'BGP', port: 179, transport: 'TCP', tier: 2, role: { de: 'Internet-Routing (AS)', en: 'Internet Routing (AS)' } },
  { protocol: 'LDAP', port: 389, transport: 'TCP/UDP', tier: 2, role: { de: 'Verzeichnisdienst (AD)', en: 'Directory Service (AD)' } },
  { protocol: 'HTTPS', port: 443, transport: 'TCP', tier: 1, role: { de: 'Verschlüsseltes Web (TLS)', en: 'Encrypted Web (TLS)' } },
  { protocol: 'SMB', port: 445, transport: 'TCP', tier: 1, role: { de: 'Windows-Dateifreigabe', en: 'Windows File Sharing' } },
  { protocol: 'Syslog', port: 514, transport: 'UDP', tier: 2, role: { de: 'Zentrale Log-Meldungen', en: 'Centralized Logging' } },
  { protocol: 'SMTPS', port: 587, transport: 'TCP', tier: 2, role: { de: 'Mail-Einlieferung (TLS)', en: 'Mail Submission (TLS)' } },
  { protocol: 'LDAPS', port: 636, transport: 'TCP', tier: 2, role: { de: 'Verschlüsseltes LDAP', en: 'Encrypted LDAP' } },
  { protocol: 'IMAPS', port: 993, transport: 'TCP', tier: 2, role: { de: 'Verschlüsseltes IMAP', en: 'Encrypted IMAP' } },
  { protocol: 'OpenVPN', port: 1194, transport: 'UDP', tier: 2, role: { de: 'VPN-Tunnel (Standard)', en: 'VPN Tunnel (Default)' } },
  { protocol: 'MS-SQL', port: 1433, transport: 'TCP', tier: 2, role: { de: 'Microsoft SQL Server', en: 'Microsoft SQL Server' } },
  { protocol: 'MySQL', port: 3306, transport: 'TCP', tier: 1, role: { de: 'Datenbank-Server', en: 'Database Server' } },
  { protocol: 'RDP', port: 3389, transport: 'TCP', tier: 1, role: { de: 'Windows Remote Desktop', en: 'Windows Remote Desktop' } },
  { protocol: 'PostgreSQL', port: 5432, transport: 'TCP', tier: 2, role: { de: 'Relationale DB', en: 'Relational Database' } },
  { protocol: 'HTTPS-Alt', port: 8443, transport: 'TCP', tier: 2, role: { de: 'Alternativer TLS-Webport', en: 'Alternate TLS Web Port' } },
  { protocol: 'WireGuard', port: 51820, transport: 'UDP', tier: 2, role: { de: 'Modernes Kernel-VPN', en: 'Modern Kernel VPN' } },
];

export type PortPowerUpKind = 'cryo-freeze' | 'shield-repair' | 'hyper-score';

export interface PortPowerUpMeta {
  kind: PortPowerUpKind;
  label: LocalizedText;
  shortTag: string;
  color: string;
  durationSec: number;
}

export const PORT_POWERUPS: Record<PortPowerUpKind, PortPowerUpMeta> = {
  'cryo-freeze': {
    kind: 'cryo-freeze',
    label: { de: 'Cryo-Freeze (Zeitlupe 6s)', en: 'Cryo Freeze (Slow-Mo 6s)' },
    shortTag: 'CRYO',
    color: '#38BDF8',
    durationSec: 6,
  },
  'shield-repair': {
    kind: 'shield-repair',
    label: { de: 'Schild-Reparatur (+1 Herz)', en: 'Shield Repair (+1 Heart)' },
    shortTag: '+1 HP',
    color: '#10B981',
    durationSec: 0,
  },
  'hyper-score': {
    kind: 'hyper-score',
    label: { de: 'Hyper-Fever (×2 Punkte 10s)', en: 'Hyper Fever (×2 Score 10s)' },
    shortTag: '×2 PTS',
    color: '#F59E0B',
    durationSec: 10,
  },
};

export interface PortBossArchetype {
  id: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  color: string;
  shieldPhases: number;
}

export const PORT_BOSS_ARCHETYPES: PortBossArchetype[] = [
  {
    id: 'boss_ddos',
    name: { de: 'DDoS-Mutterschiff', en: 'DDoS Mothership' },
    subtitle: { de: 'Knacke 3 Port-Schilde!', en: 'Break 3 port shields!' },
    color: '#F43F5E',
    shieldPhases: 3,
  },
  {
    id: 'boss_zeroday',
    name: { de: 'Zero-Day-Dreadnought', en: 'Zero-Day Dreadnought' },
    subtitle: { de: 'Schwer gepanzertes Botnet!', en: 'Heavy armored botnet!' },
    color: '#A855F7',
    shieldPhases: 3,
  },
  {
    id: 'boss_leviathan',
    name: { de: 'Layer-7-Leviathan', en: 'Layer-7 Leviathan' },
    subtitle: { de: 'Ultimativer Port-Endboss!', en: 'Ultimate Port Boss!' },
    color: '#F97316',
    shieldPhases: 4,
  },
];

export function buildPortAmmoOptions(targetPort: number, rng: () => number = Math.random): number[] {
  const uniquePorts = Array.from(new Set(PORT_DRONES.map((p) => p.port))).filter(
    (p) => p !== targetPort
  );
  const picked: number[] = [targetPort];
  while (picked.length < 4 && uniquePorts.length > 0) {
    const idx = Math.floor(rng() * uniquePorts.length);
    picked.push(uniquePorts.splice(idx, 1)[0]);
  }
  for (let i = picked.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [picked[i], picked[j]] = [picked[j], picked[i]];
  }
  return picked;
}

export function pickPortDroneForWave(
  wave: number,
  excludePorts: number[] = [],
  rng: () => number = Math.random
): PortDroneDef {
  const pool =
    wave <= 1
      ? PORT_DRONES.filter((p) => p.tier === 1)
      : PORT_DRONES;
  const fresh = pool.filter((p) => !excludePorts.includes(p.port));
  const candidates = fresh.length > 0 ? fresh : pool;
  return candidates[Math.floor(rng() * candidates.length)] ?? PORT_DRONES[0];
}

export function buildBossShieldQueue(
  phaseCount: number,
  rng: () => number = Math.random
): PortDroneDef[] {
  const copy = [...PORT_DRONES];
  const out: PortDroneDef[] = [];
  while (out.length < phaseCount && copy.length > 0) {
    const idx = Math.floor(rng() * copy.length);
    out.push(copy.splice(idx, 1)[0]);
  }
  return out;
}

export interface PortHypeRank {
  title: LocalizedText;
  multiplier: number;
  isOverdrive: boolean;
  isPortKing: boolean;
  color: string;
}

export function getPortInvadersRank(combo: number): PortHypeRank {
  if (combo >= 12) {
    return {
      title: { de: 'PORT KING', en: 'PORT KING' },
      multiplier: 3,
      isOverdrive: true,
      isPortKing: true,
      color: '#FACC15',
    };
  }
  if (combo >= 8) {
    return {
      title: { de: 'OVERDRIVE ×2', en: 'OVERDRIVE ×2' },
      multiplier: 2,
      isOverdrive: true,
      isPortKing: false,
      color: '#E879F9',
    };
  }
  if (combo >= 4) {
    return {
      title: { de: 'FIREWALL-ASS ×1.5', en: 'FIREWALL ACE ×1.5' },
      multiplier: 1.5,
      isOverdrive: false,
      isPortKing: false,
      color: '#38BDF8',
    };
  }
  return {
    title: { de: 'BEREIT ×1', en: 'READY ×1' },
    multiplier: 1,
    isOverdrive: false,
    isPortKing: false,
    color: '#94A3B8',
  };
}
