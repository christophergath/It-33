import { Fragment } from 'react';

export interface TechToken {
  kind: 'text' | 'code' | 'term';
  value: string;
}

/**
 * Curated FISI / Web / OS / Security / Networking technical vocabulary.
 * Sorted longest-first before compiling so multi-word phrases like
 * "Prepared Statements" or "Active Directory" match ahead of shorter tokens.
 */
const TECH_TERMS: string[] = [
  // Multi-word technical concepts & standards
  'Prepared Statements',
  'Prepared Statement',
  'Active Directory',
  'Least Privilege',
  'Windows Terminal',
  'Windows 11',
  'Windows Server',
  'Group Policy',
  'Gruppenrichtlinien',
  'Gruppenrichtlinie',
  'Remote Desktop Users',
  'Remotedesktopbenutzer',
  'SQL-Injection',
  'SQL Injection',
  'Cross-Site Scripting',
  'DOM-XSS',
  'Box-Modell',
  'Box Model',
  'Responsive Design',
  'Media Queries',
  'Media Query',
  'Full Table Scan',
  'Primary Key',
  'Foreign Key',
  'Primärschlüssel',
  'Fremdschlüssel',
  'INNER JOIN',
  'LEFT JOIN',
  'RIGHT JOIN',
  'GROUP BY',
  'ORDER BY',
  '3-Way-Handshake',
  '3-Way Handshake',
  'Three-Way Handshake',
  'Reverse Proxy',
  'Split-Horizon DNS',
  'Split-DNS',
  'Link-Local',
  'Global Unicast',
  'Unique Local',
  'Default-Gateway',
  'Default Gateway',
  'Broadcast-Adresse',
  'Subnetzmaske',
  'Perfect Forward Secrecy',
  'Single Point of Failure',
  'Defense-in-Depth',
  'Zero Trust',
  'IT-Grundschutz',
  'Maximumprinzip',
  '3-2-1-1-0',
  'Ohmsches Gesetz',
  'Kaltgangeinhausung',
  'Kapselung',
  'Encapsulation',
  'Vererbung',
  'Polymorphie',
  'Polymorphism',
  'Normalisierung',
  'Transaktion',
  'Transaktionen',
  'Inode-Erschöpfung',
  'Access-Port',
  'Trunk-Port',
  'Native VLAN',
  'Sticky Bit',
  'Lastenheft',
  'Pflichtenheft',
  'Werkvertrag',
  'Dienstvertrag',
  'Gewährleistung',
  'Bezugskalkulation',
  'Amortisationsdauer',
  'Kritischer Pfad',
  'Gesamtpuffer',
  'Freier Puffer',
  'Schreibtischtest',

  // Shortcuts & Key combinations
  'Strg + Shift + Esc',
  'Ctrl + Shift + Esc',
  'Win + Shift + S',
  'Win + L',
  'Win + X',
  'Win + R',
  'Win + I',
  'Win + E',
  'Win + V',
  'Strg + R',
  'Ctrl + R',
  'Strg + C',
  'Ctrl + C',
  'Strg + L',
  'Ctrl + L',
  'Strg + Z',
  'Ctrl + Z',

  // Single-token protocols, languages, tools, standards & acronyms
  'HTML5',
  'HTML',
  'CSS3',
  'CSS',
  'JavaScript',
  'TypeScript',
  'PHP-FPM',
  'PHP',
  'Java',
  'JVM',
  'SQL',
  'PDO',
  'ACID',
  'DDL',
  'DML',
  'DQL',
  'DCL',
  'HAVING',
  'WHERE',
  'COMMIT',
  'ROLLBACK',
  'B-Tree',
  'Flexbox',
  'DOM',
  'JSON',
  'REST',
  'API',
  'HTTP',
  'HTTPS',
  'TLS 1.3',
  'TLS',
  'SSH',
  'SFTP',
  'SMTP',
  'IMAP',
  'POP3',
  'SPF',
  'DKIM',
  'DMARC',
  'DNSSEC',
  'DNS',
  'DHCP',
  'DORA',
  'IPv4',
  'IPv6',
  'CIDR',
  'VLSM',
  'VLAN',
  '802.1Q',
  '802.1X',
  'LACP',
  'OSPF',
  'BGP',
  'NAT',
  'PAT',
  'ARP',
  'NDP',
  'SLAAC',
  'ICMP',
  'TCP',
  'UDP',
  'OSI',
  'PDU',
  'MTU',
  'QoS',
  'VoIP',
  'SIP',
  'RTP',
  'Wireshark',
  'Firewall',
  'DMZ',
  'VPN',
  'IPSec',
  'WireGuard',
  'PKI',
  'OCSP',
  'CRL',
  'AES-256',
  'AES',
  'RSA',
  'ECC',
  'Argon2id',
  'bcrypt',
  'SHA-256',
  'XSS',
  'CSRF',
  'OWASP',
  'Ransomware',
  'SIEM',
  'IDS',
  'IPS',
  'MFA',
  'UAC',
  'BitLocker',
  'TPM 2.0',
  'TPM',
  'NTFS',
  'GPO',
  'GPOs',
  'Kerberos',
  'LDAP',
  'LDAPS',
  'RADIUS',
  'SMB',
  'NFS',
  'PowerShell',
  'CMD',
  'Bash',
  'Linux',
  'systemd',
  'sudo',
  'Docker',
  'Kubernetes',
  'Ansible',
  'LVM',
  'RAID 10',
  'RAID 6',
  'RAID 5',
  'RAID 1',
  'RAID 0',
  'RAID',
  'NAS',
  'SAN',
  'iSCSI',
  'RTO',
  'RPO',
  'USV',
  'UPS',
  'PUE',
  'PoE',
  'IaaS',
  'PaaS',
  'SaaS',
  'DSGVO',
  'GDPR',
  'TOM',
  'TOMs',
  'GoBD',
  'ITIL',
  'SLA',
  'OLA',
  'CapEx',
  'OpEx',
  'AfA',
  'BBiG',
  'BetrVG',
  'BGB',
  'IHK',
  'FISI',
  'AP1',
  'AP2',
  'WiSo',
  'Bytecode',
  'LAMP',
  'LEMP',
  'Nginx',
  'Apache',
  'Cron',
  'Inode',
  'Inodes',
  'SNMPv3',
  'Syslog',
  'Quorum',
  'Split-Brain',
  'APIPA',
  'TTL',
  '1NF',
  '2NF',
  '3NF',
];

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const SORTED_TERMS = [...TECH_TERMS].sort((a, b) => b.length - a.length);
const TERM_PATTERN = new RegExp(
  `(?<![\\p{L}\\p{N}_./-])(${SORTED_TERMS.map(escapeRegex).join('|')})(?![\\p{L}\\p{N}_])`,
  'gu'
);

/**
 * Pure, XSS-safe tokenizer turning prose into plain text, inline code (`...`),
 * explicit bold (**...**), and automatically highlighted IT technical terms.
 */
export function tokenizeTechText(input: string, highlightTerms = true): TechToken[] {
  if (!input) return [];

  const tokens: TechToken[] = [];
  // Stage 1: Split inline backticks `code` and explicit **bold** first
  const primaryRegex = /`([^`]+)`|\*\*([^*]+)\*\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  const pushPlainWithTerms = (segment: string) => {
    if (!segment) return;
    if (!highlightTerms) {
      tokens.push({ kind: 'text', value: segment });
      return;
    }

    TERM_PATTERN.lastIndex = 0;
    let segIdx = 0;
    let termMatch: RegExpExecArray | null;
    while ((termMatch = TERM_PATTERN.exec(segment)) !== null) {
      if (termMatch.index > segIdx) {
        tokens.push({ kind: 'text', value: segment.slice(segIdx, termMatch.index) });
      }
      tokens.push({ kind: 'term', value: termMatch[0] });
      segIdx = termMatch.index + termMatch[0].length;
    }
    if (segIdx < segment.length) {
      tokens.push({ kind: 'text', value: segment.slice(segIdx) });
    }
  };

  while ((match = primaryRegex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      pushPlainWithTerms(input.slice(lastIndex, match.index));
    }
    if (match[1] !== undefined) {
      tokens.push({ kind: 'code', value: match[1] });
    } else if (match[2] !== undefined) {
      tokens.push({ kind: 'term', value: match[2] });
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < input.length) {
    pushPlainWithTerms(input.slice(lastIndex));
  }

  return tokens;
}

interface RichTechTextProps {
  text: string;
  className?: string;
  highlightTerms?: boolean;
}

/**
 * Typographically refined renderer for technical prose:
 * - Renders `code` as crisp monospace inline chips
 * - Renders **bold** and curated FISI/IT technical terms as high-contrast <strong>
 * - Zero dangerouslySetInnerHTML
 */
export function RichTechText({
  text,
  className,
  highlightTerms = true,
}: RichTechTextProps) {
  const tokens = tokenizeTechText(text, highlightTerms);

  const content = tokens.map((tok, i) => {
    if (tok.kind === 'code') {
      return (
        <code key={i} className="inline-code">
          {tok.value}
        </code>
      );
    }
    if (tok.kind === 'term') {
      return (
        <strong key={i} className="tech-term">
          {tok.value}
        </strong>
      );
    }
    return <Fragment key={i}>{tok.value}</Fragment>;
  });

  if (className) {
    return <span className={className}>{content}</span>;
  }
  return <>{content}</>;
}
