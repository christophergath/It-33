import type { LocalizedText } from '../types/core';
import type { ExamPart } from '../types/curriculum';
import type {
  CpmNodeSpec,
  FirewallTestPacket,
  NutzwertCriterion,
  SqlDatabase,
  VlsmRequirement,
} from '../engine/caseStudyEngines';

/* ============================================================================
 * 1. CPM NETZPLAN SCENARIOS
 * ============================================================================ */

export interface CpmCaseScenario {
  id: string;
  examPart: ExamPart;
  title: LocalizedText;
  briefing: LocalizedText;
  unitLabel: LocalizedText;
  nodes: CpmNodeSpec[];
}

export const CPM_SCENARIOS: CpmCaseScenario[] = [
  {
    id: 'cpm_server_migration',
    examPart: 'AP1/AP2',
    title: { de: 'Fallstudie 1: Migration eines ERP-Servers', en: 'Case 1: ERP Server Migration' },
    briefing: {
      de: 'Berechne für alle 6 Arbeitspakete FAZ, FEZ, SAZ, SEZ, Gesamtpuffer (GP) und Freien Puffer (FP) in Tagen und markiere anschließend den Kritischen Pfad (GP = 0).',
      en: 'Compute FAZ, FEZ, SAZ, SEZ, Total Float (GP), and Free Float (FP) in days for all 6 work packages, then select the Critical Path (GP = 0).',
    },
    unitLabel: { de: 'Tage', en: 'Days' },
    nodes: [
      { id: 'A', label: { de: 'Ist-Analyse', en: 'Current Analysis' }, duration: 3, predecessors: [], col: 0, row: 1 },
      { id: 'B', label: { de: 'Hardware liefern', en: 'Hardware Delivery' }, duration: 5, predecessors: ['A'], col: 1, row: 0 },
      { id: 'C', label: { de: 'Backup-Konzept', en: 'Backup Design' }, duration: 2, predecessors: ['A'], col: 1, row: 2 },
      { id: 'D', label: { de: 'OS & RAID Setup', en: 'OS & RAID Setup' }, duration: 4, predecessors: ['B'], col: 2, row: 0 },
      { id: 'E', label: { de: 'Datenmigration', en: 'Data Migration' }, duration: 3, predecessors: ['C', 'D'], col: 3, row: 1 },
      { id: 'F', label: { de: 'Abnahme & Go-Live', en: 'Sign-Off & Go-Live' }, duration: 2, predecessors: ['E'], col: 4, row: 1 },
    ],
  },
  {
    id: 'cpm_firewall_rollout',
    examPart: 'AP2',
    title: { de: 'Fallstudie 2: HA-Firewall & DMZ-Rollout', en: 'Case 2: HA Firewall & DMZ Rollout' },
    briefing: {
      de: 'Zwei parallele Pfade laufen in den Integrationstest (E). Prüfe besonders sorgfältig die Vorwärtsrechnung bei E (MAX) und die Rückwärtsrechnung bei A (MIN).',
      en: 'Two parallel branches converge at Integration Test (E). Pay special attention to forward MAX at E and backward MIN at A.',
    },
    unitLabel: { de: 'Stunden', en: 'Hours' },
    nodes: [
      { id: 'A', label: { de: 'Regelwerk planen', en: 'Plan ACL Rules' }, duration: 4, predecessors: [], col: 0, row: 1 },
      { id: 'B', label: { de: 'Rack-Einbau FW', en: 'Rack Mount FW' }, duration: 3, predecessors: ['A'], col: 1, row: 0 },
      { id: 'C', label: { de: 'VPN-Zertifikate', en: 'VPN Certificates' }, duration: 6, predecessors: ['A'], col: 1, row: 2 },
      { id: 'D', label: { de: 'HA-Sync & VLANs', en: 'HA Sync & VLANs' }, duration: 4, predecessors: ['B'], col: 2, row: 0 },
      { id: 'E', label: { de: 'Integrationstest', en: 'Integration Test' }, duration: 2, predecessors: ['C', 'D'], col: 3, row: 1 },
      { id: 'F', label: { de: 'Übergabe & Doku', en: 'Handover & Docs' }, duration: 3, predecessors: ['E'], col: 4, row: 1 },
    ],
  },
];

/* ============================================================================
 * 2. VLSM & IPv6 SCENARIOS
 * ============================================================================ */

export interface VlsmCaseScenario {
  id: string;
  examPart: ExamPart;
  title: LocalizedText;
  baseNetwork: string;
  baseCidr: number;
  briefing: LocalizedText;
  requirements: VlsmRequirement[];
}

export const VLSM_SCENARIOS: VlsmCaseScenario[] = [
  {
    id: 'vlsm_branch_office',
    examPart: 'AP2',
    title: { de: 'Fallstudie 1: Filialnetz 192.168.10.0/24 (4 VLANs)', en: 'Case 1: Branch LAN 192.168.10.0/24 (4 VLANs)' },
    baseNetwork: '192.168.10.0',
    baseCidr: 24,
    briefing: {
      de: 'Teile das Basisnetz 192.168.10.0/24 per VLSM lückenlos auf — immer vom GRÖSSTEN Subnetz absteigend!',
      en: 'Partition 192.168.10.0/24 via VLSM without overlap — always starting from the LARGEST subnet!',
    },
    requirements: [
      { id: 'sales', name: { de: 'VLAN 10 · Büro & Vertrieb', en: 'VLAN 10 · Office & Sales' }, neededHosts: 100 },
      { id: 'dev', name: { de: 'VLAN 20 · Entwicklung', en: 'VLAN 20 · Engineering' }, neededHosts: 50 },
      { id: 'srv', name: { de: 'VLAN 30 · Servernetz', en: 'VLAN 30 · Server Zone' }, neededHosts: 20 },
      { id: 'p2p', name: { de: 'Transfernetz Firewall ↔ Router', en: 'Transit Link Firewall ↔ Router' }, neededHosts: 2 },
    ],
  },
  {
    id: 'vlsm_campus_mid',
    examPart: 'AP2',
    title: { de: 'Fallstudie 2: Standort-Umbau 10.20.30.0/24', en: 'Case 2: Site Upgrade 10.20.30.0/24' },
    baseNetwork: '10.20.30.0',
    baseCidr: 24,
    briefing: {
      de: 'Plane 4 produktive Subnetze aus 10.20.30.0/24 nach dem kleinsten passenden Präfix (2^h − 2 ≥ Hosts).',
      en: 'Plan 4 production subnets out of 10.20.30.0/24 using the tightest valid prefix (2^h − 2 ≥ hosts).',
    },
    requirements: [
      { id: 'wifi', name: { de: 'WLAN Mitarbeitende', en: 'Staff WLAN' }, neededHosts: 60 },
      { id: 'voip', name: { de: 'VoIP-Telefonie', en: 'VoIP Phones' }, neededHosts: 28 },
      { id: 'mgmt', name: { de: 'Management / iLO', en: 'Management / iLO' }, neededHosts: 10 },
      { id: 'uplink', name: { de: 'Point-to-Point Uplink', en: 'Point-to-Point Uplink' }, neededHosts: 2 },
    ],
  },
];

export interface Ipv6DrillItem {
  id: string;
  mode: 'compress' | 'expand';
  input: string;
  prompt: LocalizedText;
  hint: LocalizedText;
}

export const IPV6_DRILLS: Ipv6DrillItem[] = [
  {
    id: 'ipv6_1',
    mode: 'compress',
    input: '2001:0db8:0000:0000:0000:0000:0042:0001',
    prompt: { de: 'Kürze diese Global-Unicast-Adresse maximal nach RFC 5952:', en: 'Compress this Global Unicast address canonically per RFC 5952:' },
    hint: { de: 'Führende Nullen je Hextett entfernen, längste Null-Folge einmal durch :: ersetzen.', en: 'Drop leading zeros per hextet, replace longest zero run once with ::.' },
  },
  {
    id: 'ipv6_2',
    mode: 'compress',
    input: 'fe80:0000:0000:0000:020c:29ff:fe10:00a0',
    prompt: { de: 'Kürze diese Link-Local-Adresse (EUI-64) nach RFC 5952:', en: 'Compress this Link-Local (EUI-64) address per RFC 5952:' },
    hint: { de: 'Achtung bei 00a0 → a0 (nachgestellte Null bleibt!).', en: 'Watch 00a0 → a0 (trailing zero remains!).' },
  },
  {
    id: 'ipv6_3',
    mode: 'compress',
    input: 'fd12:0000:0000:00ab:0000:0000:0000:0005',
    prompt: { de: 'Kürze diese ULA-Adresse (wähle die LÄNGERE Null-Folge für ::):', en: 'Compress this ULA address (pick the LONGER zero run for ::):' },
    hint: { de: 'Die erste Folge hat 2 Null-Gruppen, die zweite hat 3 → nur die 3er-Folge wird zu ::!', en: 'First run has 2 zero groups, second has 3 → compress only the 3-group run!' },
  },
  {
    id: 'ipv6_4',
    mode: 'expand',
    input: '2001:db8:a::1f',
    prompt: { de: 'Schreibe diese IPv6-Adresse vollständig mit allen 8 vierstelligen Hextetts aus:', en: 'Expand this IPv6 address to all 8 four-digit hextets:' },
    hint: { de: 'Insgesamt 8 Gruppen à 4 Zeichen: 2001:0db8:000a:0000:0000:0000:0000:001f.', en: '8 groups of 4 hex chars total.' },
  },
];

/* ============================================================================
 * 3. OFFLINE SQL LAB DATABASE & IHK TASKS
 * ============================================================================ */

export const IHK_SQL_DB: SqlDatabase = {
  kunden: [
    { id: 1, firma: 'NordWind GmbH', stadt: 'Hamburg', sla: 'Gold' },
    { id: 2, firma: 'AlpenTech AG', stadt: 'Muenchen', sla: 'Platin' },
    { id: 3, firma: 'RheinLogistik KG', stadt: 'Koeln', sla: 'Silber' },
    { id: 4, firma: 'SpreeCloud GmbH', stadt: 'Berlin', sla: 'Gold' },
  ],
  server: [
    { id: 101, hostname: 'srv-web-01', kunde_id: 1, os: 'Ubuntu', ram_gb: 32, status: 'aktiv' },
    { id: 102, hostname: 'srv-db-01', kunde_id: 1, os: 'Debian', ram_gb: 64, status: 'aktiv' },
    { id: 103, hostname: 'srv-ad-01', kunde_id: 2, os: 'Windows', ram_gb: 32, status: 'aktiv' },
    { id: 104, hostname: 'srv-erp-02', kunde_id: 2, os: 'Debian', ram_gb: 128, status: 'wartung' },
    { id: 105, hostname: 'srv-bak-01', kunde_id: 3, os: 'Ubuntu', ram_gb: 16, status: 'aktiv' },
  ],
  tickets: [
    { id: 501, server_id: 101, prio: 'P1', status: 'offen', kosten_eur: 450 },
    { id: 502, server_id: 102, prio: 'P2', status: 'offen', kosten_eur: 220 },
    { id: 503, server_id: 103, prio: 'P1', status: 'geschlossen', kosten_eur: 600 },
    { id: 504, server_id: 104, prio: 'P1', status: 'offen', kosten_eur: 890 },
    { id: 505, server_id: 101, prio: 'P3', status: 'offen', kosten_eur: 120 },
  ],
};

export interface SqlCaseTask {
  id: string;
  examPart: ExamPart;
  title: LocalizedText;
  prompt: LocalizedText;
  starterSql: string;
  expectedSql: string;
  chips: string[];
  requiredClauses: { keyword: string; label: LocalizedText; points: number }[];
}

export const SQL_CASE_TASKS: SqlCaseTask[] = [
  {
    id: 'sql_1_filter_sort',
    examPart: 'AP1/AP2',
    title: { de: 'Aufgabe 1: Aktive Linux-Server filtern & sortieren', en: 'Task 1: Filter & Sort Active Linux Servers' },
    prompt: {
      de: 'Ermittle `hostname` und `ram_gb` aller Server aus `server`, deren `status` gleich `\'aktiv\'` und `ram_gb >= 32` ist, absteigend sortiert nach `ram_gb`.',
      en: 'List `hostname` and `ram_gb` of all rows in `server` where `status = \'aktiv\'` and `ram_gb >= 32`, ordered descending by `ram_gb`.',
    },
    starterSql: "SELECT hostname, ram_gb\nFROM server\nWHERE ",
    expectedSql: "SELECT hostname, ram_gb FROM server WHERE status = 'aktiv' AND ram_gb >= 32 ORDER BY ram_gb DESC",
    chips: ["SELECT hostname, ram_gb", "FROM server", "WHERE status = 'aktiv'", "AND ram_gb >= 32", "ORDER BY ram_gb DESC"],
    requiredClauses: [
      { keyword: 'SELECT', label: { de: 'SELECT-Projektion', en: 'SELECT projection' }, points: 1 },
      { keyword: 'WHERE', label: { de: 'WHERE-Filterbedingung', en: 'WHERE filter' }, points: 1 },
      { keyword: 'ORDER BY', label: { de: 'ORDER BY DESC Sortierung', en: 'ORDER BY DESC sorting' }, points: 1 },
    ],
  },
  {
    id: 'sql_2_inner_join',
    examPart: 'AP2',
    title: { de: 'Aufgabe 2: INNER JOIN Kunden & Server', en: 'Task 2: INNER JOIN Customers & Servers' },
    prompt: {
      de: 'Gib `kunden.firma` und `server.hostname` für alle Server mit dem Betriebssystem `\'Debian\'` aus (alphabetisch nach `firma` sortiert).',
      en: 'Return `kunden.firma` and `server.hostname` for all servers running `\'Debian\'`, sorted alphabetically by `firma`.',
    },
    starterSql: "SELECT kunden.firma, server.hostname\nFROM kunden\n",
    expectedSql: "SELECT kunden.firma, server.hostname FROM kunden INNER JOIN server ON kunden.id = server.kunde_id WHERE server.os = 'Debian' ORDER BY kunden.firma ASC",
    chips: ["INNER JOIN server", "ON kunden.id = server.kunde_id", "WHERE server.os = 'Debian'", "ORDER BY kunden.firma ASC"],
    requiredClauses: [
      { keyword: 'JOIN', label: { de: 'Tabellen-JOIN mit ON', en: 'Table JOIN with ON' }, points: 2 },
      { keyword: 'WHERE', label: { de: 'OS-Filter (Debian)', en: 'OS filter (Debian)' }, points: 1 },
    ],
  },
  {
    id: 'sql_3_group_having',
    examPart: 'AP2',
    title: { de: 'Aufgabe 3: GROUP BY & HAVING (Offene Tickets pro Server)', en: 'Task 3: GROUP BY & HAVING (Open Tickets per Server)' },
    prompt: {
      de: 'Zähle die offenen Tickets (`status = \'offen\'`) je `server_id` aus `tickets` (Spalten: `server_id`, `COUNT(*) AS anzahl`) und zeige nur Server mit mindestens 2 offenen Tickets (`HAVING COUNT(*) >= 2`).',
      en: 'Count open tickets (`status = \'offen\'`) per `server_id` in `tickets` (`server_id`, `COUNT(*) AS anzahl`) and only show servers with at least 2 open tickets.',
    },
    starterSql: "SELECT server_id, COUNT(*) AS anzahl\nFROM tickets\n",
    expectedSql: "SELECT server_id, COUNT(*) AS anzahl FROM tickets WHERE status = 'offen' GROUP BY server_id HAVING COUNT(*) >= 2",
    chips: ["WHERE status = 'offen'", "GROUP BY server_id", "HAVING COUNT(*) >= 2"],
    requiredClauses: [
      { keyword: 'WHERE', label: { de: 'WHERE Vorfilterung (offen)', en: 'WHERE pre-filter' }, points: 1 },
      { keyword: 'GROUP BY', label: { de: 'GROUP BY Gruppierung', en: 'GROUP BY grouping' }, points: 1 },
      { keyword: 'HAVING', label: { de: 'HAVING Aggregatfilter', en: 'HAVING aggregate filter' }, points: 2 },
    ],
  },
  {
    id: 'sql_4_anti_join',
    examPart: 'AP2',
    title: { de: 'Aufgabe 4: IHK-Klassiker LEFT JOIN (Kunden ohne Server)', en: 'Task 4: IHK Classic LEFT JOIN (Customers Without Servers)' },
    prompt: {
      de: 'Finde die `kunden.firma` aller Kunden, denen aktuell noch KEIN Server zugeordnet ist (`LEFT JOIN` + `IS NULL`).',
      en: 'Find `kunden.firma` of all customers who currently have NO server assigned (`LEFT JOIN` + `IS NULL`).',
    },
    starterSql: "SELECT kunden.firma\nFROM kunden\n",
    expectedSql: "SELECT kunden.firma FROM kunden LEFT JOIN server ON kunden.id = server.kunde_id WHERE server.id IS NULL",
    chips: ["LEFT JOIN server", "ON kunden.id = server.kunde_id", "WHERE server.id IS NULL"],
    requiredClauses: [
      { keyword: 'LEFT JOIN', label: { de: 'LEFT JOIN (erhält unzugeordnete Kunden)', en: 'LEFT JOIN' }, points: 2 },
      { keyword: 'IS NULL', label: { de: 'IS NULL Prüfung (Anti-Join)', en: 'IS NULL check' }, points: 2 },
    ],
  },
];

/* ============================================================================
 * 4. FIREWALL ACL & BWL NUTZWERTANALYSE SCENARIOS
 * ============================================================================ */

export interface FirewallCaseScenario {
  id: string;
  examPart: ExamPart;
  title: LocalizedText;
  briefing: LocalizedText;
  requirementsList: LocalizedText[];
  testPackets: FirewallTestPacket[];
}

export const FIREWALL_SCENARIOS: FirewallCaseScenario[] = [
  {
    id: 'fw_dmz_webshop',
    examPart: 'AP2',
    title: { de: 'Fallstudie 1: Zweistufige DMZ für Firmen-Webshop', en: 'Case 1: Dual-Zone DMZ for Company Webshop' },
    briefing: {
      de: 'Erstelle ein minimales, sicheres First-Match-Regelwerk (am Ende greift automatisch Implicit DENY ANY). Teste deine Regeln live gegen 6 reale Netzwerk-Pakete!',
      en: 'Build a minimal, secure First-Match ACL (Implicit DENY ANY applies at the bottom). Test your rules live against 6 real network packets!',
    },
    requirementsList: [
      { de: 'Internet darf NUR per HTTPS (TCP 443) auf den Webserver in der DMZ zugreifen (kein HTTP 80, kein SSH 22!).', en: 'Internet may ONLY reach the DMZ web server via HTTPS (TCP 443) — no HTTP 80, no SSH 22!' },
      { de: 'DMZ darf NUR per PostgreSQL (TCP 5432) mit der Datenbank im LAN sprechen.', en: 'DMZ may ONLY talk to the LAN database via PostgreSQL (TCP 5432).' },
      { de: 'Das Admin-Netz (MGMT) darf per SSH (TCP 22) Server in der DMZ administrieren.', en: 'Management network (MGMT) may SSH (TCP 22) into DMZ servers.' },
      { de: 'Direkter Zugriff aus dem Internet ins interne LAN muss strikt blockiert sein.', en: 'Direct Internet access to internal LAN must remain strictly denied.' },
    ],
    testPackets: [
      {
        id: 'pkt1',
        label: { de: 'Kunde öffnet Webshop (HTTPS)', en: 'Customer visits webshop (HTTPS)' },
        src: 'INTERNET', dst: 'DMZ', proto: 'TCP', port: '443', expectedAction: 'ALLOW',
        rationale: { de: 'HTTPS-Webverkehr zur DMZ ist gewollt.', en: 'HTTPS web traffic to DMZ is required.' },
      },
      {
        id: 'pkt2',
        label: { de: 'Unverschlüsseltes HTTP aus Internet', en: 'Plaintext HTTP from Internet' },
        src: 'INTERNET', dst: 'DMZ', proto: 'TCP', port: '80', expectedAction: 'DENY',
        rationale: { de: 'Nur HTTPS (443) darf freigegeben sein.', en: 'Only HTTPS (443) should be permitted.' },
      },
      {
        id: 'pkt3',
        label: { de: 'Angreifer versucht direkten DB-Zugriff', en: 'Attacker attempts direct DB access' },
        src: 'INTERNET', dst: 'LAN', proto: 'TCP', port: '5432', expectedAction: 'DENY',
        rationale: { de: 'Internet → LAN ist im DMZ-Konzept streng verboten!', en: 'Internet → LAN must always be blocked!' },
      },
      {
        id: 'pkt4',
        label: { de: 'DMZ-Webapp fragt LAN-Datenbank ab', en: 'DMZ webapp queries LAN database' },
        src: 'DMZ', dst: 'LAN', proto: 'TCP', port: '5432', expectedAction: 'ALLOW',
        rationale: { de: 'Gezielter Datenbank-Port 5432 von DMZ → LAN ist nötig.', en: 'Explicit DB port 5432 from DMZ → LAN is required.' },
      },
      {
        id: 'pkt5',
        label: { de: 'Kompromittierte DMZ scannt SMB im LAN', en: 'Compromised DMZ scans LAN SMB' },
        src: 'DMZ', dst: 'LAN', proto: 'TCP', port: '445', expectedAction: 'DENY',
        rationale: { de: 'Lateral Movement über SMB (445) aus DMZ verhindern!', en: 'Prevent lateral movement over SMB (445) from DMZ!' },
      },
      {
        id: 'pkt6',
        label: { de: 'Admin verbindet sich aus MGMT per SSH', en: 'Admin connects from MGMT via SSH' },
        src: 'MGMT', dst: 'DMZ', proto: 'TCP', port: '22', expectedAction: 'ALLOW',
        rationale: { de: 'Administration erfolgt ausschließlich aus dem isolierten MGMT-Netz.', en: 'Administration is permitted only from the isolated MGMT zone.' },
      },
    ],
  },
];

export interface BizCaseScenario {
  id: string;
  title: LocalizedText;
  briefing: LocalizedText;
  vendorA: string;
  vendorB: string;
  criteria: NutzwertCriterion[];
  procurement: {
    listPrice: number;
    rabattPercent: number;
    skontoPercent: number;
    shippingEur: number;
  };
}

export const BIZ_SCENARIOS: BizCaseScenario[] = [
  {
    id: 'biz_backup_appliance',
    title: { de: 'Wirtschaftlichkeit: Backup-Appliance & Bezugskalkulation', en: 'IT Economics: Backup Appliance & Landed Cost' },
    briefing: {
      de: 'Teil A: Berechne die gewichteten Teilnutzwerte (Gewicht % × Punkte) und bestimme den objektiven Sieger. Teil B: Berechne den Einstandspreis (Listenpreis → Rabatt → Skonto → Fracht).',
      en: 'Part A: Compute weighted scores (Weight % × Points) and pick the objective winner. Part B: Calculate final landed cost (List → Trade Discount → Cash Discount → Freight).',
    },
    vendorA: 'SafeVault Pro',
    vendorB: 'CloudRack Backup',
    criteria: [
      { id: 'c1', label: { de: 'Ransomware-Schutz (Immutable)', en: 'Ransomware Protection (Immutable)' }, weightPercent: 40, scoreA: 9, scoreB: 6 },
      { id: 'c2', label: { de: 'Anschaffungs- & Betriebskosten', en: 'TCO & Operating Cost' }, weightPercent: 30, scoreA: 6, scoreB: 9 },
      { id: 'c3', label: { de: 'Restore-Geschwindigkeit (RTO)', en: 'Restore Speed (RTO)' }, weightPercent: 20, scoreA: 8, scoreB: 7 },
      { id: 'c4', label: { de: 'Support & SLA (4h Vor-Ort)', en: 'Support & 4h Onsite SLA' }, weightPercent: 10, scoreA: 7, scoreB: 8 },
    ],
    procurement: {
      listPrice: 12000,
      rabattPercent: 15,
      skontoPercent: 2,
      shippingEur: 240,
    },
  },
];
