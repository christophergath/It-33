import type { LocalizedText } from '../types/core';

export type RunnerLane = -1 | 0 | 1;
export type BiomeId = 'motherboard' | 'fiber' | 'cloud' | 'quantum';
export type BitPowerUpId = 'magnet' | 'shield' | 'jetpack' | 'double';
export type RunnerObstacleKind = 'barrier' | 'laser' | 'train' | 'ramp';
export type BitQuestionCategory = 'ports' | 'osi' | 'protocols' | 'network';

export const LANE_WIDTH = 3.15;
export const BIOME_LENGTH_M = 300;
export const BASE_RUNNER_SPEED = 15;
export const MAX_RUNNER_SPEED = 34;
export const JETPACK_ALTITUDE = 4.6;
export const MAX_HEARTS = 3;

export interface BiomeDefinition {
  id: BiomeId;
  index: number;
  name: LocalizedText;
  subtitle: LocalizedText;
  skyHex: string;
  fogHex: string;
  fogDensity: number;
  trackHex: string;
  railHex: string;
  accentHex: string;
  secondaryHex: string;
  pillarHex: string;
  keyLightHex: string;
  hemiSkyHex: string;
  hemiGroundHex: string;
}

export const BIT_RUNNER_BIOMES: BiomeDefinition[] = [
  {
    id: 'motherboard',
    index: 0,
    name: { de: 'Motherboard Canyon', en: 'Motherboard Canyon' },
    subtitle: { de: 'Leiterbahnen · CPU-Türme · Kupfer-Bus', en: 'PCB Traces · CPU Towers · Copper Bus' },
    skyHex: '#05130f',
    fogHex: '#05130f',
    fogDensity: 0.0115,
    trackHex: '#0b221a',
    railHex: '#f59e0b',
    accentHex: '#06b6d4',
    secondaryHex: '#10b981',
    pillarHex: '#0e2920',
    keyLightHex: '#ffedd5',
    hemiSkyHex: '#38bdf8',
    hemiGroundHex: '#064e3b',
  },
  {
    id: 'fiber',
    index: 1,
    name: { de: 'Glasfaser-Tunnel', en: 'Fiber-Optic Hyperloop' },
    subtitle: { de: 'Photonen-Bögen · Lichtwellen · 100G-Backbone', en: 'Photon Arches · Lightwaves · 100G Backbone' },
    skyHex: '#040a1c',
    fogHex: '#040a1c',
    fogDensity: 0.011,
    trackHex: '#0b1633',
    railHex: '#38bdf8',
    accentHex: '#0ea5e9',
    secondaryHex: '#e0f2fe',
    pillarHex: '#0f1f45',
    keyLightHex: '#e0f2fe',
    hemiSkyHex: '#60a5fa',
    hemiGroundHex: '#0f172a',
  },
  {
    id: 'cloud',
    index: 2,
    name: { de: 'Cloud-Server-Himmel', en: 'Cloud Datacenter Skyway' },
    subtitle: { de: 'Glas-Skybridge · Rack-Monolithen · Cluster', en: 'Glass Skybridge · Rack Monoliths · Cluster' },
    skyHex: '#0c1b30',
    fogHex: '#0c1b30',
    fogDensity: 0.0102,
    trackHex: '#172a45',
    railHex: '#60a5fa',
    accentHex: '#38bdf8',
    secondaryHex: '#cbd5e1',
    pillarHex: '#1e3554',
    keyLightHex: '#fef3c7',
    hemiSkyHex: '#bae6fd',
    hemiGroundHex: '#1e293b',
  },
  {
    id: 'quantum',
    index: 3,
    name: { de: 'Quantum-Kern', en: 'Quantum Core Singularity' },
    subtitle: { de: 'Qubit-Ringe · Photonen-Gitter · Flüssiggold', en: 'Qubit Rings · Photonic Lattice · Liquid Gold' },
    skyHex: '#110622',
    fogHex: '#110622',
    fogDensity: 0.0112,
    trackHex: '#1d0e38',
    railHex: '#fbbf24',
    accentHex: '#e879f9',
    secondaryHex: '#f59e0b',
    pillarHex: '#28134a',
    keyLightHex: '#fde68a',
    hemiSkyHex: '#c084fc',
    hemiGroundHex: '#3b0764',
  },
];

export interface BitPowerUpMeta {
  id: BitPowerUpId;
  name: LocalizedText;
  shortDesc: LocalizedText;
  durationSec: number;
  colorHex: string;
}

export const BIT_RUNNER_POWERUPS: Record<BitPowerUpId, BitPowerUpMeta> = {
  magnet: {
    id: 'magnet',
    name: { de: 'Bit-Magnet', en: 'Bit Magnet' },
    shortDesc: { de: 'Zieht alle 0/1-Bits über alle 3 Spuren an', en: 'Pulls all 0/1 bits across all 3 lanes' },
    durationSec: 8.5,
    colorHex: '#06B6D4',
  },
  shield: {
    id: 'shield',
    name: { de: 'Firewall-Schild', en: 'Firewall Shield' },
    shortDesc: { de: 'Fängt 1 Crash oder falsches Tor schadlos ab', en: 'Absorbs 1 crash or wrong gate hit safely' },
    durationSec: 12.0,
    colorHex: '#10B981',
  },
  jetpack: {
    id: 'jetpack',
    name: { de: 'Jetpack-Flug', en: 'Jetpack Flight' },
    shortDesc: { de: 'Höhenflug über Hindernisse mit Bonus-Bit-Bahnen', en: 'High-altitude flight with bonus bit highways' },
    durationSec: 6.0,
    colorHex: '#F59E0B',
  },
  double: {
    id: 'double',
    name: { de: '×2 Overdrive', en: '×2 Overdrive' },
    shortDesc: { de: 'Verdoppelt sofort alle Bit- und Distanzpunkte', en: 'Instantly doubles all bit and distance points' },
    durationSec: 10.5,
    colorHex: '#E879F9',
  },
};

export const ALL_POWERUP_IDS: BitPowerUpId[] = ['magnet', 'shield', 'jetpack', 'double'];

export interface BitRunnerQuestion {
  id: string;
  category: BitQuestionCategory;
  prompt: LocalizedText;
  correct: string;
  distractors: [string, string];
  explain: LocalizedText;
}

export interface GateOptionSet {
  question: BitRunnerQuestion;
  laneOptions: [string, string, string]; // index 0 = lane -1, 1 = lane 0, 2 = lane +1
  correctLane: RunnerLane;
}

/**
 * 60 verified IHK IT questions optimized for rapid sight-reading during high-speed 3D runs.
 */
export const BIT_RUNNER_QUESTIONS: BitRunnerQuestion[] = [
  // ---- PORTS (22) ----
  {
    id: 'br_port_https',
    category: 'ports',
    prompt: { de: 'Standard-Port für HTTPS?', en: 'Default port for HTTPS?' },
    correct: '443',
    distractors: ['80', '8443'],
    explain: { de: 'HTTPS (HTTP über TLS) nutzt TCP-Port 443.', en: 'HTTPS (HTTP over TLS) uses TCP port 443.' },
  },
  {
    id: 'br_port_http',
    category: 'ports',
    prompt: { de: 'Standard-Port für HTTP?', en: 'Default port for HTTP?' },
    correct: '80',
    distractors: ['443', '21'],
    explain: { de: 'Unverschlüsseltes HTTP nutzt TCP-Port 80.', en: 'Unencrypted HTTP uses TCP port 80.' },
  },
  {
    id: 'br_port_ssh',
    category: 'ports',
    prompt: { de: 'Welcher Port gehört zu SSH?', en: 'Which port belongs to SSH?' },
    correct: '22',
    distractors: ['23', '25'],
    explain: { de: 'SSH (Secure Shell) nutzt TCP-Port 22.', en: 'SSH (Secure Shell) uses TCP port 22.' },
  },
  {
    id: 'br_port_dns',
    category: 'ports',
    prompt: { de: 'Welcher Port gehört zu DNS?', en: 'Which port belongs to DNS?' },
    correct: '53',
    distractors: ['67', '123'],
    explain: { de: 'DNS nutzt UDP/TCP-Port 53 zur Namensauflösung.', en: 'DNS uses UDP/TCP port 53 for name resolution.' },
  },
  {
    id: 'br_port_ftp_ctrl',
    category: 'ports',
    prompt: { de: 'FTP-Steuerkanal nutzt Port …?', en: 'FTP control channel uses port …?' },
    correct: '21',
    distractors: ['22', '69'],
    explain: { de: 'FTP nutzt Port 21 für Steuerung und Port 20 für Daten.', en: 'FTP uses port 21 for control and port 20 for data.' },
  },
  {
    id: 'br_port_telnet',
    category: 'ports',
    prompt: { de: 'Welcher Port gehört zu Telnet?', en: 'Which port belongs to Telnet?' },
    correct: '23',
    distractors: ['22', '110'],
    explain: { de: 'Telnet (Klartext-Fernzugriff) nutzt TCP-Port 23.', en: 'Telnet (plaintext remote access) uses TCP port 23.' },
  },
  {
    id: 'br_port_smtp',
    category: 'ports',
    prompt: { de: 'Standard-Port für SMTP (Mail-Versand)?', en: 'Default port for SMTP (mail sending)?' },
    correct: '25',
    distractors: ['110', '143'],
    explain: { de: 'SMTP nutzt klassisch Port 25 (Submission: 587).', en: 'SMTP classically uses port 25 (submission: 587).' },
  },
  {
    id: 'br_port_dhcp',
    category: 'ports',
    prompt: { de: 'Welche UDP-Ports nutzt DHCP?', en: 'Which UDP ports does DHCP use?' },
    correct: '67 / 68',
    distractors: ['53 / 54', '161 / 162'],
    explain: { de: 'DHCP nutzt UDP 67 (Server) und UDP 68 (Client).', en: 'DHCP uses UDP 67 (server) and UDP 68 (client).' },
  },
  {
    id: 'br_port_pop3',
    category: 'ports',
    prompt: { de: 'Standard-Port für POP3?', en: 'Default port for POP3?' },
    correct: '110',
    distractors: ['143', '25'],
    explain: { de: 'POP3 nutzt Port 110 (verschlüsselt POP3S: 995).', en: 'POP3 uses port 110 (encrypted POP3S: 995).' },
  },
  {
    id: 'br_port_ntp',
    category: 'ports',
    prompt: { de: 'Zeitsynchronisation NTP nutzt Port …?', en: 'NTP time sync uses port …?' },
    correct: '123',
    distractors: ['161', '53'],
    explain: { de: 'NTP synchronisiert Systemuhren über UDP-Port 123.', en: 'NTP synchronizes system clocks over UDP port 123.' },
  },
  {
    id: 'br_port_imap',
    category: 'ports',
    prompt: { de: 'Standard-Port für IMAP?', en: 'Default port for IMAP?' },
    correct: '143',
    distractors: ['110', '389'],
    explain: { de: 'IMAP nutzt Port 143 (verschlüsselt IMAPS: 993).', en: 'IMAP uses port 143 (encrypted IMAPS: 993).' },
  },
  {
    id: 'br_port_snmp',
    category: 'ports',
    prompt: { de: 'Monitoring-Protokoll SNMP nutzt Port …?', en: 'SNMP monitoring uses port …?' },
    correct: '161',
    distractors: ['123', '389'],
    explain: { de: 'SNMP nutzt UDP 161 für Abfragen und UDP 162 für Traps.', en: 'SNMP uses UDP 161 for queries and UDP 162 for traps.' },
  },
  {
    id: 'br_port_ldap',
    category: 'ports',
    prompt: { de: 'Verzeichnisdienst LDAP nutzt Port …?', en: 'Directory service LDAP uses port …?' },
    correct: '389',
    distractors: ['445', '143'],
    explain: { de: 'LDAP nutzt Port 389 (LDAPS mit TLS: Port 636).', en: 'LDAP uses port 389 (LDAPS with TLS: port 636).' },
  },
  {
    id: 'br_port_smb',
    category: 'ports',
    prompt: { de: 'Windows-Dateifreigabe SMB nutzt Port …?', en: 'Windows file sharing SMB uses port …?' },
    correct: '445',
    distractors: ['3389', '389'],
    explain: { de: 'SMB/CIFS läuft direkt über TCP-Port 445.', en: 'SMB/CIFS runs directly over TCP port 445.' },
  },
  {
    id: 'br_port_rdp',
    category: 'ports',
    prompt: { de: 'Welcher Port gehört zu RDP?', en: 'Which port belongs to RDP?' },
    correct: '3389',
    distractors: ['3306', '5432'],
    explain: { de: 'Remote Desktop Protocol (RDP) nutzt Port 3389.', en: 'Remote Desktop Protocol (RDP) uses port 3389.' },
  },
  {
    id: 'br_port_mysql',
    category: 'ports',
    prompt: { de: 'MySQL / MariaDB nutzt Standard-Port …?', en: 'MySQL / MariaDB uses default port …?' },
    correct: '3306',
    distractors: ['5432', '1433'],
    explain: { de: 'MySQL und MariaDB lauschen standardmäßig auf Port 3306.', en: 'MySQL and MariaDB listen on port 3306 by default.' },
  },
  {
    id: 'br_port_postgres',
    category: 'ports',
    prompt: { de: 'PostgreSQL nutzt Standard-Port …?', en: 'PostgreSQL uses default port …?' },
    correct: '5432',
    distractors: ['3306', '3389'],
    explain: { de: 'PostgreSQL verwendet standardmäßig TCP-Port 5432.', en: 'PostgreSQL uses TCP port 5432 by default.' },
  },
  {
    id: 'br_port_imaps',
    category: 'ports',
    prompt: { de: 'Verschlüsseltes IMAPS nutzt Port …?', en: 'Encrypted IMAPS uses port …?' },
    correct: '993',
    distractors: ['995', '465'],
    explain: { de: 'IMAPS nutzt Port 993 (POP3S = 995).', en: 'IMAPS uses port 993 (POP3S = 995).' },
  },
  {
    id: 'br_port_443_proto',
    category: 'ports',
    prompt: { de: 'Welches Protokoll läuft auf Port 443?', en: 'Which protocol runs on port 443?' },
    correct: 'HTTPS',
    distractors: ['SSH', 'SMB'],
    explain: { de: 'Port 443 ist für verschlüsseltes HTTPS reserviert.', en: 'Port 443 is reserved for encrypted HTTPS.' },
  },
  {
    id: 'br_port_22_proto',
    category: 'ports',
    prompt: { de: 'Welches Protokoll läuft auf Port 22?', en: 'Which protocol runs on port 22?' },
    correct: 'SSH / SFTP',
    distractors: ['Telnet', 'FTP'],
    explain: { de: 'Port 22 gehört zu SSH (und SFTP/SCP).', en: 'Port 22 belongs to SSH (and SFTP/SCP).' },
  },
  {
    id: 'br_port_53_proto',
    category: 'ports',
    prompt: { de: 'Welcher Dienst läuft auf Port 53?', en: 'Which service runs on port 53?' },
    correct: 'DNS',
    distractors: ['DHCP', 'NTP'],
    explain: { de: 'Port 53 ist der Standard-Port für DNS.', en: 'Port 53 is the default port for DNS.' },
  },
  {
    id: 'br_port_3389_proto',
    category: 'ports',
    prompt: { de: 'Welcher Dienst nutzt Port 3389?', en: 'Which service uses port 3389?' },
    correct: 'RDP',
    distractors: ['MySQL', 'LDAP'],
    explain: { de: 'Port 3389 gehört zum Windows Remote Desktop (RDP).', en: 'Port 3389 belongs to Windows Remote Desktop (RDP).' },
  },

  // ---- OSI LAYERS (20) ----
  {
    id: 'br_osi_l1_name',
    category: 'osi',
    prompt: { de: 'Wie heißt OSI-Schicht 1?', en: 'What is OSI Layer 1 called?' },
    correct: 'Bitübertragung',
    distractors: ['Sicherung', 'Vermittlung'],
    explain: { de: 'Layer 1 = Bitübertragungsschicht (Physical Layer).', en: 'Layer 1 = Physical Layer.' },
  },
  {
    id: 'br_osi_l2_name',
    category: 'osi',
    prompt: { de: 'Wie heißt OSI-Schicht 2?', en: 'What is OSI Layer 2 called?' },
    correct: 'Sicherung',
    distractors: ['Vermittlung', 'Transport'],
    explain: { de: 'Layer 2 = Sicherungsschicht (Data Link Layer, MAC/Frames).', en: 'Layer 2 = Data Link Layer (MAC/Frames).' },
  },
  {
    id: 'br_osi_l3_name',
    category: 'osi',
    prompt: { de: 'Wie heißt OSI-Schicht 3?', en: 'What is OSI Layer 3 called?' },
    correct: 'Vermittlung',
    distractors: ['Sicherung', 'Sitzung'],
    explain: { de: 'Layer 3 = Vermittlungsschicht (Network Layer, IP/Routing).', en: 'Layer 3 = Network Layer (IP/Routing).' },
  },
  {
    id: 'br_osi_l4_name',
    category: 'osi',
    prompt: { de: 'Wie heißt OSI-Schicht 4?', en: 'What is OSI Layer 4 called?' },
    correct: 'Transport',
    distractors: ['Vermittlung', 'Darstellung'],
    explain: { de: 'Layer 4 = Transportschicht (TCP/UDP, Ports).', en: 'Layer 4 = Transport Layer (TCP/UDP, Ports).' },
  },
  {
    id: 'br_osi_l5_name',
    category: 'osi',
    prompt: { de: 'Wie heißt OSI-Schicht 5?', en: 'What is OSI Layer 5 called?' },
    correct: 'Sitzung',
    distractors: ['Darstellung', 'Transport'],
    explain: { de: 'Layer 5 = Sitzungsschicht (Session Layer).', en: 'Layer 5 = Session Layer.' },
  },
  {
    id: 'br_osi_l6_name',
    category: 'osi',
    prompt: { de: 'Wie heißt OSI-Schicht 6?', en: 'What is OSI Layer 6 called?' },
    correct: 'Darstellung',
    distractors: ['Anwendung', 'Sitzung'],
    explain: { de: 'Layer 6 = Darstellungsschicht (Encoding, TLS, Kompression).', en: 'Layer 6 = Presentation Layer (encoding, TLS, compression).' },
  },
  {
    id: 'br_osi_l7_name',
    category: 'osi',
    prompt: { de: 'Wie heißt OSI-Schicht 7?', en: 'What is OSI Layer 7 called?' },
    correct: 'Anwendung',
    distractors: ['Darstellung', 'Transport'],
    explain: { de: 'Layer 7 = Anwendungsschicht (HTTP, DNS, SMTP, SSH).', en: 'Layer 7 = Application Layer (HTTP, DNS, SMTP, SSH).' },
  },
  {
    id: 'br_osi_switch',
    category: 'osi',
    prompt: { de: 'Auf welcher OSI-Schicht arbeitet ein Switch?', en: 'Which OSI layer does a Switch operate on?' },
    correct: 'Layer 2',
    distractors: ['Layer 1', 'Layer 3'],
    explain: { de: 'Ein klassischer Switch vermittelt Frames per MAC auf Layer 2.', en: 'A standard switch forwards frames by MAC on Layer 2.' },
  },
  {
    id: 'br_osi_router',
    category: 'osi',
    prompt: { de: 'Auf welcher OSI-Schicht arbeitet ein Router?', en: 'Which OSI layer does a Router operate on?' },
    correct: 'Layer 3',
    distractors: ['Layer 2', 'Layer 4'],
    explain: { de: 'Router treffen Weiterleitungsentscheidungen per IP auf Layer 3.', en: 'Routers make IP forwarding decisions on Layer 3.' },
  },
  {
    id: 'br_osi_hub',
    category: 'osi',
    prompt: { de: 'Auf welcher OSI-Schicht arbeiten Hub & Repeater?', en: 'Which OSI layer do Hubs & Repeaters work on?' },
    correct: 'Layer 1',
    distractors: ['Layer 2', 'Layer 3'],
    explain: { de: 'Hub und Repeater verstärken rein elektrische/optische Signale auf Layer 1.', en: 'Hubs and repeaters amplify raw physical signals on Layer 1.' },
  },
  {
    id: 'br_osi_tcp',
    category: 'osi',
    prompt: { de: 'Zu welcher OSI-Schicht gehören TCP & UDP?', en: 'Which OSI layer do TCP & UDP belong to?' },
    correct: 'Layer 4',
    distractors: ['Layer 3', 'Layer 7'],
    explain: { de: 'TCP und UDP sind die Kernprotokolle der Transportschicht (Layer 4).', en: 'TCP and UDP are core Transport Layer (Layer 4) protocols.' },
  },
  {
    id: 'br_osi_ip',
    category: 'osi',
    prompt: { de: 'Zu welcher OSI-Schicht gehören IPv4, IPv6 & ICMP?', en: 'Which OSI layer do IPv4, IPv6 & ICMP belong to?' },
    correct: 'Layer 3',
    distractors: ['Layer 2', 'Layer 4'],
    explain: { de: 'IPv4, IPv6 und ICMP (Ping) arbeiten auf der Vermittlungsschicht (Layer 3).', en: 'IPv4, IPv6 and ICMP (ping) operate on the Network Layer (Layer 3).' },
  },
  {
    id: 'br_osi_mac_vlan',
    category: 'osi',
    prompt: { de: 'MAC-Adressen & VLAN (802.1Q) liegen auf …?', en: 'MAC addresses & VLAN (802.1Q) live on …?' },
    correct: 'Layer 2',
    distractors: ['Layer 1', 'Layer 3'],
    explain: { de: 'MAC-Adressierung und 802.1Q-VLAN-Tagging gehören zu Layer 2.', en: 'MAC addressing and 802.1Q VLAN tagging belong to Layer 2.' },
  },
  {
    id: 'br_osi_http_dns',
    category: 'osi',
    prompt: { de: 'HTTP, DNS und SMTP arbeiten auf …?', en: 'HTTP, DNS and SMTP operate on …?' },
    correct: 'Layer 7',
    distractors: ['Layer 4', 'Layer 6'],
    explain: { de: 'HTTP, DNS und SMTP sind Anwendungsprotokolle auf Layer 7.', en: 'HTTP, DNS and SMTP are Layer 7 application protocols.' },
  },
  {
    id: 'br_osi_tls_utf8',
    category: 'osi',
    prompt: { de: 'UTF-8, JSON & Verschlüsselung liegen auf …?', en: 'UTF-8, JSON & encryption belong to …?' },
    correct: 'Layer 6',
    distractors: ['Layer 5', 'Layer 7'],
    explain: { de: 'Datenformatierung, Zeichensätze und Kodierung gehören zu Layer 6.', en: 'Data formatting, character sets and encoding belong to Layer 6.' },
  },
  {
    id: 'br_osi_pdu_l2',
    category: 'osi',
    prompt: { de: 'Wie heißt die PDU auf OSI-Layer 2?', en: 'What is the PDU on OSI Layer 2 called?' },
    correct: 'Frame',
    distractors: ['Paket', 'Segment'],
    explain: { de: 'L1 = Bits, L2 = Frame, L3 = Paket, L4 = Segment/Datagramm.', en: 'L1 = Bits, L2 = Frame, L3 = Packet, L4 = Segment/Datagram.' },
  },
  {
    id: 'br_osi_pdu_l3',
    category: 'osi',
    prompt: { de: 'Wie heißt die PDU auf OSI-Layer 3?', en: 'What is the PDU on OSI Layer 3 called?' },
    correct: 'Paket',
    distractors: ['Frame', 'Segment'],
    explain: { de: 'Auf der Vermittlungsschicht (Layer 3) werden IP-Pakete bewegt.', en: 'Layer 3 (Network) moves IP Packets.' },
  },
  {
    id: 'br_osi_pdu_l4',
    category: 'osi',
    prompt: { de: 'Wie heißt die TCP-PDU auf OSI-Layer 4?', en: 'What is the TCP PDU on OSI Layer 4 called?' },
    correct: 'Segment',
    distractors: ['Frame', 'Paket'],
    explain: { de: 'TCP kapselt Daten auf Layer 4 in Segmente (UDP: Datagramme).', en: 'TCP encapsulates data into Segments on Layer 4 (UDP: Datagrams).' },
  },
  {
    id: 'br_osi_arp',
    category: 'osi',
    prompt: { de: 'Was löst ARP (Address Resolution Protocol) auf?', en: 'What does ARP (Address Resolution Protocol) resolve?' },
    correct: 'IP → MAC',
    distractors: ['DNS → IP', 'MAC → Port'],
    explain: { de: 'ARP ermittelt zur bekannten IPv4-Adresse die zugehörige MAC-Adresse.', en: 'ARP maps a known IPv4 address to its hardware MAC address.' },
  },
  {
    id: 'br_osi_patchpanel',
    category: 'osi',
    prompt: { de: 'Patchpanel und Cat7-Kabel gehören zu …?', en: 'Patch panels and Cat7 cables belong to …?' },
    correct: 'Layer 1',
    distractors: ['Layer 2', 'Layer 3'],
    explain: { de: 'Passive Verkabelung, Stecker und Patchpanels sind Layer 1.', en: 'Passive cabling, connectors and patch panels are Layer 1.' },
  },

  // ---- PROTOCOLS & NETWORKING (18) ----
  {
    id: 'br_proto_tcp_hs',
    category: 'protocols',
    prompt: { de: 'Reihenfolge beim TCP 3-Way-Handshake?', en: 'Order of the TCP 3-Way Handshake?' },
    correct: 'SYN · SYN-ACK · ACK',
    distractors: ['ACK · SYN · FIN', 'SYN · ACK · RST'],
    explain: { de: 'TCP baut Verbindungen per SYN → SYN-ACK → ACK auf.', en: 'TCP establishes connections via SYN → SYN-ACK → ACK.' },
  },
  {
    id: 'br_proto_dhcp_dora',
    category: 'protocols',
    prompt: { de: 'Wie lautet der 4-Schritte-DHCP-Ablauf?', en: 'What is the 4-step DHCP process?' },
    correct: 'DORA',
    distractors: ['CIDR', 'CSMA'],
    explain: { de: 'DORA = Discover, Offer, Request, Acknowledge.', en: 'DORA = Discover, Offer, Request, Acknowledge.' },
  },
  {
    id: 'br_proto_udp_prop',
    category: 'protocols',
    prompt: { de: 'Typisch für UDP statt TCP?', en: 'Typical of UDP instead of TCP?' },
    correct: 'Verbindungslos',
    distractors: ['3-Way-Handshake', 'Sendegarantie'],
    explain: { de: 'UDP ist verbindungslos, schnell und ohne Empfangsbestätigung.', en: 'UDP is connectionless, low-overhead, and unacknowledged.' },
  },
  {
    id: 'br_proto_icmp',
    category: 'protocols',
    prompt: { de: 'Welches Protokoll nutzt „ping“?', en: 'Which protocol does "ping" use?' },
    correct: 'ICMP',
    distractors: ['ARP', 'SNMP'],
    explain: { de: 'Ping sendet ICMP Echo Request und wartet auf Echo Reply.', en: 'Ping sends ICMP Echo Requests and waits for Echo Replies.' },
  },
  {
    id: 'br_proto_nat',
    category: 'protocols',
    prompt: { de: 'Wofür steht NAT im Router?', en: 'What does NAT do in a router?' },
    correct: 'Private ↔ Öffentl. IP',
    distractors: ['Domain → IP', 'Kabel-Verschlüsselung'],
    explain: { de: 'Network Address Translation übersetzt private LAN-IPs in öffentliche IPs.', en: 'Network Address Translation maps private LAN IPs to public IPs.' },
  },
  {
    id: 'br_proto_loopback',
    category: 'network',
    prompt: { de: 'IPv4-Loopback-Adresse (localhost)?', en: 'IPv4 loopback address (localhost)?' },
    correct: '127.0.0.1',
    distractors: ['169.254.0.1', '192.168.0.1'],
    explain: { de: '127.0.0.1 (Netz 127.0.0.0/8) zeigt immer auf den eigenen Host.', en: '127.0.0.1 (127.0.0.0/8) always points back to the local host.' },
  },
  {
    id: 'br_proto_apipa',
    category: 'network',
    prompt: { de: 'APIPA-Notfall-IP ohne DHCP beginnt mit …?', en: 'APIPA fallback IP without DHCP starts with …?' },
    correct: '169.254.x.x',
    distractors: ['172.16.x.x', '10.0.x.x'],
    explain: { de: 'Ohne DHCP weist Windows/OS sich eine APIPA-Adresse aus 169.254.0.0/16 zu.', en: 'Without DHCP, hosts self-assign an APIPA address from 169.254.0.0/16.' },
  },
  {
    id: 'br_net_cidr24',
    category: 'network',
    prompt: { de: 'Nutzbare Hosts in einem /24-Netz?', en: 'Usable hosts in a /24 subnet?' },
    correct: '254',
    distractors: ['256', '126'],
    explain: { de: '2^8 - 2 = 254 nutzbare Host-Adressen (ohne Netz & Broadcast).', en: '2^8 - 2 = 254 usable host addresses (minus network & broadcast).' },
  },
  {
    id: 'br_net_cidr26',
    category: 'network',
    prompt: { de: 'Nutzbare Hosts in einem /26-Netz?', en: 'Usable hosts in a /26 subnet?' },
    correct: '62',
    distractors: ['64', '30'],
    explain: { de: '/26 hat 6 Host-Bits: 2^6 - 2 = 62 nutzbare Hosts.', en: '/26 has 6 host bits: 2^6 - 2 = 62 usable hosts.' },
  },
  {
    id: 'br_net_cidr30',
    category: 'network',
    prompt: { de: 'Nutzbare Hosts in einem /30-Transfernetz?', en: 'Usable hosts in a /30 point-to-point net?' },
    correct: '2',
    distractors: ['4', '6'],
    explain: { de: '/30 hat 2 Host-Bits: 2^2 - 2 = 2 Hosts (ideal für Router-Links).', en: '/30 has 2 host bits: 2^2 - 2 = 2 hosts (ideal for router links).' },
  },
  {
    id: 'br_net_ipv6_bits',
    category: 'network',
    prompt: { de: 'Wie viele Bits hat eine IPv6-Adresse?', en: 'How many bits is an IPv6 address?' },
    correct: '128 Bit',
    distractors: ['64 Bit', '32 Bit'],
    explain: { de: 'IPv4 hat 32 Bit, MAC hat 48 Bit und IPv6 hat 128 Bit.', en: 'IPv4 is 32-bit, MAC is 48-bit, and IPv6 is 128-bit.' },
  },
  {
    id: 'br_net_mac_bits',
    category: 'network',
    prompt: { de: 'Wie viele Bits hat eine MAC-Adresse?', en: 'How many bits is a MAC address?' },
    correct: '48 Bit',
    distractors: ['32 Bit', '64 Bit'],
    explain: { de: 'Eine MAC-Adresse besteht aus 48 Bit (6 Byte / 12 Hex-Zeichen).', en: 'A MAC address is 48 bits (6 bytes / 12 hex digits).' },
  },
  {
    id: 'br_net_ipv6_loop',
    category: 'network',
    prompt: { de: 'IPv6-Loopback-Adresse (localhost)?', en: 'IPv6 loopback address (localhost)?' },
    correct: '::1',
    distractors: ['fe80::1', 'ff02::1'],
    explain: { de: '::1 ist die IPv6-Loopback-Adresse (fe80::/10 = Link-Local).', en: '::1 is the IPv6 loopback address (fe80::/10 = Link-Local).' },
  },
  {
    id: 'br_net_raid1',
    category: 'network',
    prompt: { de: 'Welches RAID spiegelt Platten 1:1?', en: 'Which RAID mirrors drives 1:1?' },
    correct: 'RAID 1',
    distractors: ['RAID 0', 'RAID 5'],
    explain: { de: 'RAID 1 = Mirroring (Spiegelung), RAID 0 = Striping ohne Redundanz.', en: 'RAID 1 = Mirroring, RAID 0 = Striping with zero redundancy.' },
  },
  {
    id: 'br_net_raid5',
    category: 'network',
    prompt: { de: 'Mindestanzahl Platten für RAID 5?', en: 'Minimum drives required for RAID 5?' },
    correct: '3 Platten',
    distractors: ['2 Platten', '4 Platten'],
    explain: { de: 'RAID 5 benötigt mindestens 3 Platten (Striping + verteilte Parität).', en: 'RAID 5 requires at least 3 drives (striping + distributed parity).' },
  },
  {
    id: 'br_net_mtu',
    category: 'network',
    prompt: { de: 'Standard-MTU bei Ethernet (in Byte)?', en: 'Standard Ethernet MTU (in bytes)?' },
    correct: '1500 Byte',
    distractors: ['512 Byte', '4096 Byte'],
    explain: { de: 'Die Standard-Ethernet-MTU beträgt 1500 Byte Nutzdaten.', en: 'Standard Ethernet MTU is 1500 bytes of payload.' },
  },
  {
    id: 'br_net_bcast_mac',
    category: 'network',
    prompt: { de: 'Broadcast-MAC-Adresse im Ethernet?', en: 'Ethernet broadcast MAC address?' },
    correct: 'FF:FF:FF:FF:FF:FF',
    distractors: ['00:00:00:00:00:00', '255.255.255.255'],
    explain: { de: 'Alle 48 Bits auf 1 (FF:FF:FF:FF:FF:FF) adressieren alle Geräte im LAN.', en: 'All 48 bits set to 1 (FF:FF:FF:FF:FF:FF) broadcasts to the LAN.' },
  },
  {
    id: 'br_net_vlan_std',
    category: 'protocols',
    prompt: { de: 'IEEE-Standard für VLAN-Tagging?', en: 'IEEE standard for VLAN tagging?' },
    correct: '802.1Q',
    distractors: ['802.11ax', '802.3af'],
    explain: { de: 'IEEE 802.1Q fügt das 4-Byte-VLAN-Tag in den Ethernet-Frame ein.', en: 'IEEE 802.1Q inserts the 4-byte VLAN tag into the Ethernet frame.' },
  },
];

export function laneToWorldX(lane: RunnerLane): number {
  return lane * LANE_WIDTH;
}

export function getBiomeForDistance(distanceM: number): BiomeDefinition {
  const safeDist = Math.max(0, distanceM);
  const idx = Math.floor(safeDist / BIOME_LENGTH_M) % BIT_RUNNER_BIOMES.length;
  return BIT_RUNNER_BIOMES[idx];
}

export function getBiomeProgress(distanceM: number): number {
  const safeDist = Math.max(0, distanceM);
  return (safeDist % BIOME_LENGTH_M) / BIOME_LENGTH_M;
}

export function computeRunnerSpeed(distanceM: number, isJetpack = false): number {
  const safeDist = Math.max(0, distanceM);
  const base = Math.min(MAX_RUNNER_SPEED, BASE_RUNNER_SPEED + Math.sqrt(safeDist) * 0.48);
  return isJetpack ? Math.min(MAX_RUNNER_SPEED + 8, base * 1.24) : base;
}

export function computeQuizMultiplier(streak: number): number {
  if (streak >= 6) return 4;
  if (streak >= 3) return 3;
  if (streak >= 1) return 2;
  return 1;
}

export function computeTotalMultiplier(quizStreak: number, doubleActive: boolean): number {
  return computeQuizMultiplier(quizStreak) * (doubleActive ? 2 : 1);
}

export function computeRunXp(score: number, solvedQuizzes: number, distanceM: number): number {
  const fromScore = Math.floor(Math.max(0, score) / 220);
  const fromQuiz = Math.max(0, solvedQuizzes) * 14;
  const fromDist = Math.floor(Math.max(0, distanceM) / 100) * 6;
  return Math.min(260, Math.max(15, fromScore + fromQuiz + fromDist));
}

export function pickBitRunnerQuestion(
  recentIds: string[],
  rng: () => number = Math.random
): BitRunnerQuestion {
  const recentSet = new Set(recentIds.slice(-16));
  const fresh = BIT_RUNNER_QUESTIONS.filter((q) => !recentSet.has(q.id));
  const pool = fresh.length > 0 ? fresh : BIT_RUNNER_QUESTIONS;
  return pool[Math.floor(rng() * pool.length)] ?? BIT_RUNNER_QUESTIONS[0];
}

export function buildGateOptionSet(
  question: BitRunnerQuestion,
  rng: () => number = Math.random
): GateOptionSet {
  const items = [question.correct, question.distractors[0], question.distractors[1]];
  // Fisher-Yates shuffle on 3 items
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = items[i];
    items[i] = items[j];
    items[j] = tmp;
  }
  const correctIdx = items.indexOf(question.correct);
  const correctLane = (correctIdx - 1) as RunnerLane;
  return {
    question,
    laneOptions: [items[0], items[1], items[2]],
    correctLane,
  };
}

export function pickRewardPowerUp(
  activeTimers: Record<BitPowerUpId, number>,
  preferHighTier = false,
  rng: () => number = Math.random
): BitPowerUpId {
  if (preferHighTier) {
    const highPool: BitPowerUpId[] = ['jetpack', 'shield', 'double'];
    const inactiveHigh = highPool.filter((id) => (activeTimers[id] ?? 0) <= 0.5);
    const pool = inactiveHigh.length > 0 ? inactiveHigh : highPool;
    return pool[Math.floor(rng() * pool.length)] ?? 'jetpack';
  }
  const inactive = ALL_POWERUP_IDS.filter((id) => (activeTimers[id] ?? 0) <= 0.5);
  const pool = inactive.length > 0 ? inactive : ALL_POWERUP_IDS;
  return pool[Math.floor(rng() * pool.length)] ?? 'magnet';
}

export interface SpawnedObstacleSpec {
  lane: RunnerLane;
  zOffset: number; // relative to wave start Z (negative = further ahead)
  kind: RunnerObstacleKind;
  length: number;
  movingSpeed?: number; // for incoming data trains
}

export interface SpawnedBitSpec {
  lane: RunnerLane;
  zOffset: number;
  y: number;
  bitValue: 0 | 1;
}

export interface TrackWaveBlueprint {
  obstacles: SpawnedObstacleSpec[];
  bits: SpawnedBitSpec[];
  orb?: { lane: RunnerLane; zOffset: number; powerUp: BitPowerUpId };
  waveLength: number;
}

const ALL_LANES: RunnerLane[] = [-1, 0, 1];

/**
 * Generates guaranteed-passable 3-lane obstacle + bit-coin wave patterns
 * in classic Subway Surfers × Temple Run rhythm.
 */
export function generateTrackWave(
  distanceM: number,
  rng: () => number = Math.random
): TrackWaveBlueprint {
  const obstacles: SpawnedObstacleSpec[] = [];
  const bits: SpawnedBitSpec[] = [];
  const difficulty = Math.min(1, Math.max(0, distanceM / 1200));
  const patternRoll = rng();

  // Helper to add a clean 5-bit line on a lane
  const pushBitLine = (lane: RunnerLane, startZ: number, count: number, spacing: number, y: number) => {
    for (let i = 0; i < count; i++) {
      bits.push({
        lane,
        zOffset: startZ - i * spacing,
        y,
        bitValue: (i % 2) as 0 | 1,
      });
    }
  };

  // Helper to add a parabolic jump arc of bits over a barrier
  const pushJumpArc = (lane: RunnerLane, centerZ: number) => {
    const heights = [1.0, 2.2, 2.9, 2.2, 1.0];
    for (let i = 0; i < 5; i++) {
      bits.push({
        lane,
        zOffset: centerZ + (2 - i) * 2.1,
        y: heights[i],
        bitValue: (i % 2) as 0 | 1,
      });
    }
  };

  let waveLength = 34;

  if (patternRoll < 0.24) {
    // Pattern 1: Dual Data-Trains flanking an open or jumpable center/side lane
    const safeLane = ALL_LANES[Math.floor(rng() * 3)];
    const moving = difficulty > 0.3 && rng() < 0.4 ? 5 : 0;
    for (const lane of ALL_LANES) {
      if (lane === safeLane) {
        if (rng() < 0.5) {
          obstacles.push({ lane, zOffset: -12, kind: 'barrier', length: 2.2 });
          pushJumpArc(lane, -12);
        } else {
          pushBitLine(lane, -4, 6, 3.0, 1.05);
        }
      } else {
        obstacles.push({ lane, zOffset: -14, kind: 'train', length: 14, movingSpeed: moving });
      }
    }
    waveLength = 34;
  } else if (patternRoll < 0.46) {
    // Pattern 2: Ramp-onto-Train sky run (classic Subway Surfers thrill!)
    const rampLane = ALL_LANES[Math.floor(rng() * 3)];
    const otherLanes = ALL_LANES.filter((l) => l !== rampLane);
    obstacles.push({ lane: rampLane, zOffset: -4, kind: 'ramp', length: 5.5 });
    obstacles.push({ lane: rampLane, zOffset: -16, kind: 'train', length: 16 });
    // Sky coins right on top of the data train!
    pushBitLine(rampLane, -10, 6, 2.5, 3.85);
    // One adjacent lane has a laser, one stays clear
    obstacles.push({ lane: otherLanes[0], zOffset: -12, kind: 'laser', length: 2.0 });
    pushBitLine(otherLanes[1], -6, 4, 3.2, 1.05);
    waveLength = 36;
  } else if (patternRoll < 0.68) {
    // Pattern 3: Slalom Barrier + Laser Rhythm across 3 lanes
    const firstLane = ALL_LANES[Math.floor(rng() * 3)];
    const secondLane = ALL_LANES[(ALL_LANES.indexOf(firstLane) + 1) % 3];
    const thirdLane = ALL_LANES[(ALL_LANES.indexOf(firstLane) + 2) % 3];

    obstacles.push({ lane: firstLane, zOffset: -6, kind: 'barrier', length: 2.2 });
    obstacles.push({ lane: secondLane, zOffset: -6, kind: 'laser', length: 2.0 });
    pushBitLine(thirdLane, -2, 4, 2.6, 1.05);

    obstacles.push({ lane: thirdLane, zOffset: -20, kind: 'barrier', length: 2.2 });
    obstacles.push({ lane: firstLane, zOffset: -20, kind: 'laser', length: 2.0 });
    pushJumpArc(thirdLane, -20);
    pushBitLine(secondLane, -16, 4, 2.6, 1.05);
    waveLength = 34;
  } else if (patternRoll < 0.86) {
    // Pattern 4: Laser Gauntlet (all 3 lanes have slideable lasers OR 2 lasers + 1 barrier)
    const barrierLane = ALL_LANES[Math.floor(rng() * 3)];
    for (const lane of ALL_LANES) {
      if (lane === barrierLane) {
        obstacles.push({ lane, zOffset: -10, kind: 'barrier', length: 2.2 });
        pushJumpArc(lane, -10);
      } else {
        obstacles.push({ lane, zOffset: -10, kind: 'laser', length: 2.0 });
        pushBitLine(lane, -5, 4, 2.8, 0.72);
      }
    }
    waveLength = 30;
  } else {
    // Pattern 5: High-Speed Bit S-Curve with single center Data-Train
    const trainLane = ALL_LANES[Math.floor(rng() * 3)];
    const freeLanes = ALL_LANES.filter((l) => l !== trainLane);
    obstacles.push({
      lane: trainLane,
      zOffset: -14,
      kind: 'train',
      length: 14,
      movingSpeed: difficulty > 0.25 ? 6 : 0,
    });
    pushBitLine(freeLanes[0], -3, 4, 2.8, 1.05);
    pushBitLine(freeLanes[1], -15, 4, 2.8, 1.05);
    waveLength = 32;
  }

  // 14% chance to spawn a bonus floating 3D Power-Up Orb on a safe spot
  let orb: TrackWaveBlueprint['orb'];
  if (rng() < 0.14) {
    const orbLane = ALL_LANES[Math.floor(rng() * 3)];
    const powerUp = ALL_POWERUP_IDS[Math.floor(rng() * ALL_POWERUP_IDS.length)];
    orb = { lane: orbLane, zOffset: -waveLength + 4, powerUp };
  }

  return { obstacles, bits, orb, waveLength };
}
