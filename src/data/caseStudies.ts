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
  {
    id: 'vlsm_campus_oldenburg',
    examPart: 'AP2',
    title: { de: 'Fallstudie 3: Campus Oldenburg 10.80.12.0/24', en: 'Case 3: Oldenburg Campus 10.80.12.0/24' },
    baseNetwork: '10.80.12.0',
    baseCidr: 24,
    briefing: {
      de: 'Segmentiere das Standortnetz 10.80.12.0/24 per VLSM absteigend nach Hostbedarf für Büro, Labor, DMZ und Management.',
      en: 'Partition 10.80.12.0/24 via VLSM descending by host demand for office, lab, DMZ, and management.',
    },
    requirements: [
      { id: 'buero', name: { de: 'VLAN 10 · Verwaltung & Büro', en: 'VLAN 10 · Admin & Office' }, neededHosts: 90 },
      { id: 'labor', name: { de: 'VLAN 20 · Testlabor', en: 'VLAN 20 · Test Lab' }, neededHosts: 40 },
      { id: 'dmz', name: { de: 'VLAN 30 · DMZ-Dienste', en: 'VLAN 30 · DMZ Services' }, neededHosts: 12 },
      { id: 'mgmt', name: { de: 'VLAN 99 · Switch-Management', en: 'VLAN 99 · Switch Management' }, neededHosts: 6 },
    ],
  },
  {
    id: 'vlsm_datacenter_weser',
    examPart: 'AP2',
    title: { de: 'Fallstudie 4: Großstandort Weser 172.20.0.0/22', en: 'Case 4: Weser Site 172.20.0.0/22' },
    baseNetwork: '172.20.0.0',
    baseCidr: 22,
    briefing: {
      de: 'Teile den /22-Adressblock 172.20.0.0/22 lückenlos in vier Netze unterschiedlicher Größe (inkl. /23-Clientnetz und /30-Transfernetz) auf.',
      en: 'Partition the /22 block 172.20.0.0/22 cleanly into four variable-length subnets (including /23 clients and /30 transit).',
    },
    requirements: [
      { id: 'clients', name: { de: 'VLAN 100 · Arbeitsplätze', en: 'VLAN 100 · Workstations' }, neededHosts: 400 },
      { id: 'server', name: { de: 'VLAN 200 · Rechenzentrum', en: 'VLAN 200 · Data Center' }, neededHosts: 200 },
      { id: 'wlan', name: { de: 'VLAN 300 · Gäste-WLAN', en: 'VLAN 300 · Guest WLAN' }, neededHosts: 100 },
      { id: 'transfer', name: { de: 'Transfernetz Core ↔ ISP', en: 'Transit Link Core ↔ ISP' }, neededHosts: 2 },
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
  {
    id: 'sql_5_sum_by_prio',
    examPart: 'AP2',
    title: { de: 'Aufgabe 5: Ticketkosten je Priorität (SUM & GROUP BY)', en: 'Task 5: Ticket Costs by Priority (SUM & GROUP BY)' },
    prompt: {
      de: 'Berechne für alle offenen Tickets (`status = \'offen\'`) aus `tickets` die Summe der Kosten je Priorität (`prio`, `SUM(kosten_eur) AS gesamtkosten`), absteigend sortiert nach `gesamtkosten`.',
      en: 'Compute total cost per priority for all open tickets (`status = \'offen\'`) in `tickets` (`prio`, `SUM(kosten_eur) AS gesamtkosten`), ordered descending by `gesamtkosten`.',
    },
    starterSql: "SELECT prio, SUM(kosten_eur) AS gesamtkosten\nFROM tickets\n",
    expectedSql: "SELECT prio, SUM(kosten_eur) AS gesamtkosten FROM tickets WHERE status = 'offen' GROUP BY prio ORDER BY gesamtkosten DESC",
    chips: ["WHERE status = 'offen'", "GROUP BY prio", "ORDER BY gesamtkosten DESC"],
    requiredClauses: [
      { keyword: 'SUM', label: { de: 'SUM-Aggregatfunktion', en: 'SUM aggregate' }, points: 1 },
      { keyword: 'WHERE', label: { de: 'WHERE Status-Filter', en: 'WHERE status filter' }, points: 1 },
      { keyword: 'GROUP BY', label: { de: 'GROUP BY prio', en: 'GROUP BY prio' }, points: 1 },
      { keyword: 'ORDER BY', label: { de: 'ORDER BY DESC', en: 'ORDER BY DESC' }, points: 1 },
    ],
  },
  {
    id: 'sql_6_join_tickets_server',
    examPart: 'AP2',
    title: { de: 'Aufgabe 6: Offene Störungen mit Server-Hostname (INNER JOIN)', en: 'Task 6: Open Incidents with Server Hostname (INNER JOIN)' },
    prompt: {
      de: 'Gib `server.hostname`, `tickets.prio` und `tickets.kosten_eur` für alle offenen Tickets (`tickets.status = \'offen\'`) aus, absteigend sortiert nach `tickets.kosten_eur`.',
      en: 'Return `server.hostname`, `tickets.prio`, and `tickets.kosten_eur` for all open tickets (`tickets.status = \'offen\'`), sorted descending by `tickets.kosten_eur`.',
    },
    starterSql: "SELECT server.hostname, tickets.prio, tickets.kosten_eur\nFROM server\n",
    expectedSql: "SELECT server.hostname, tickets.prio, tickets.kosten_eur FROM server INNER JOIN tickets ON server.id = tickets.server_id WHERE tickets.status = 'offen' ORDER BY tickets.kosten_eur DESC",
    chips: ["INNER JOIN tickets", "ON server.id = tickets.server_id", "WHERE tickets.status = 'offen'", "ORDER BY tickets.kosten_eur DESC"],
    requiredClauses: [
      { keyword: 'JOIN', label: { de: 'INNER JOIN mit ON', en: 'INNER JOIN with ON' }, points: 2 },
      { keyword: 'WHERE', label: { de: 'Filter auf offene Tickets', en: 'Open ticket filter' }, points: 1 },
      { keyword: 'ORDER BY', label: { de: 'Absteigende Sortierung', en: 'Descending sort' }, points: 1 },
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
  modelRulesSummary: LocalizedText;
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
    modelRulesSummary: {
      de: 'ALLOW INTERNET→DMZ TCP/443 · ALLOW DMZ→LAN TCP/5432 · ALLOW MGMT→DMZ TCP/22 (+ Implicit DENY ANY)',
      en: 'ALLOW INTERNET→DMZ TCP/443 · ALLOW DMZ→LAN TCP/5432 · ALLOW MGMT→DMZ TCP/22 (+ Implicit DENY ANY)',
    },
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
  {
    id: 'fw_mail_portal_dmz',
    examPart: 'AP2',
    title: { de: 'Fallstudie 2: Patientenportal & Mail-Relay in der DMZ', en: 'Case 2: Patient Portal & Mail Relay DMZ' },
    briefing: {
      de: 'Sichere die DMZ eines Klinikums mit Webportal (HTTPS) und Mail-Gateway (SMTP) nach Least-Privilege und Implicit DENY ANY ab.',
      en: 'Harden a hospital DMZ hosting an HTTPS portal and SMTP mail relay using Least Privilege and Implicit DENY ANY.',
    },
    requirementsList: [
      { de: 'Internet darf per HTTPS (TCP 443) auf das Patientenportal und per SMTP (TCP 25) auf das Mail-Relay in der DMZ zugreifen.', en: 'Internet may reach the DMZ via HTTPS (TCP 443) and SMTP (TCP 25).' },
      { de: 'DMZ darf ausschließlich per MariaDB/MySQL (TCP 3306) auf die Datenbank im internen LAN zugreifen.', en: 'DMZ may only access the internal LAN database via TCP 3306.' },
      { de: 'MGMT darf per SSH (TCP 22) die DMZ-Server verwalten.', en: 'MGMT may manage DMZ hosts over SSH (TCP 22).' },
      { de: 'Alle übrigen Ports (insb. SSH aus dem Internet, RDP aus der DMZ, direkter Internet→LAN-Verkehr) bleiben gesperrt.', en: 'All other flows (Internet SSH, DMZ RDP, Internet→LAN) stay blocked.' },
    ],
    modelRulesSummary: {
      de: 'ALLOW INTERNET→DMZ TCP/443 · ALLOW INTERNET→DMZ TCP/25 · ALLOW DMZ→LAN TCP/3306 · ALLOW MGMT→DMZ TCP/22 (+ Implicit DENY ANY)',
      en: 'ALLOW INTERNET→DMZ TCP/443 · ALLOW INTERNET→DMZ TCP/25 · ALLOW DMZ→LAN TCP/3306 · ALLOW MGMT→DMZ TCP/22 (+ Implicit DENY ANY)',
    },
    testPackets: [
      {
        id: 'mp1',
        label: { de: 'Patient ruft Portal auf (HTTPS)', en: 'Patient opens portal (HTTPS)' },
        src: 'INTERNET', dst: 'DMZ', proto: 'TCP', port: '443', expectedAction: 'ALLOW',
        rationale: { de: 'HTTPS (443) zur DMZ ist erforderlich.', en: 'HTTPS (443) to DMZ is required.' },
      },
      {
        id: 'mp2',
        label: { de: 'Externer Mailserver liefert E-Mail ein (SMTP)', en: 'External MTA delivers mail (SMTP)' },
        src: 'INTERNET', dst: 'DMZ', proto: 'TCP', port: '25', expectedAction: 'ALLOW',
        rationale: { de: 'SMTP (25) zum Mail-Relay in der DMZ muss erlaubt sein.', en: 'SMTP (25) to the DMZ mail relay must be allowed.' },
      },
      {
        id: 'mp3',
        label: { de: 'SSH-Brute-Force aus dem Internet auf DMZ', en: 'Internet SSH brute-force to DMZ' },
        src: 'INTERNET', dst: 'DMZ', proto: 'TCP', port: '22', expectedAction: 'DENY',
        rationale: { de: 'SSH darf niemals aus dem Internet freigegeben werden.', en: 'SSH must never be exposed to the Internet.' },
      },
      {
        id: 'mp4',
        label: { de: 'Portal fragt MariaDB im LAN ab', en: 'Portal queries MariaDB in LAN' },
        src: 'DMZ', dst: 'LAN', proto: 'TCP', port: '3306', expectedAction: 'ALLOW',
        rationale: { de: 'Gezielter DB-Zugriff TCP/3306 von DMZ → LAN ist gewollt.', en: 'Explicit DB flow TCP/3306 from DMZ → LAN is required.' },
      },
      {
        id: 'mp5',
        label: { de: 'Angreifer testet RDP aus DMZ ins LAN', en: 'Attacker probes RDP from DMZ to LAN' },
        src: 'DMZ', dst: 'LAN', proto: 'TCP', port: '3389', expectedAction: 'DENY',
        rationale: { de: 'RDP (3389) aus der DMZ ins LAN muss blockiert bleiben.', en: 'RDP (3389) from DMZ to LAN must remain denied.' },
      },
      {
        id: 'mp6',
        label: { de: 'Admin-Wartung per SSH aus MGMT', en: 'Admin maintenance over SSH from MGMT' },
        src: 'MGMT', dst: 'DMZ', proto: 'TCP', port: '22', expectedAction: 'ALLOW',
        rationale: { de: 'Administration aus dem MGMT-Netz per SSH ist freigegeben.', en: 'SSH administration from MGMT is permitted.' },
      },
    ],
  },
  {
    id: 'fw_vpn_jumphost_dmz',
    examPart: 'AP2',
    title: { de: 'Fallstudie 3: WireGuard-VPN-Gateway & LDAPS-Anbindung', en: 'Case 3: WireGuard VPN Gateway & LDAPS Auth' },
    briefing: {
      de: 'Konfiguriere ein strenges First-Match-Regelwerk für ein VPN- und API-Gateway in der DMZ inklusive verschlüsselter LDAPS-Authentifizierung ins LAN.',
      en: 'Configure a strict First-Match ACL for a DMZ VPN & API gateway with encrypted LDAPS authentication to LAN.',
    },
    requirementsList: [
      { de: 'Internet darf per WireGuard-VPN (UDP 51820) und HTTPS-API (TCP 443) auf die DMZ zugreifen.', en: 'Internet may connect to DMZ via WireGuard (UDP 51820) and HTTPS (TCP 443).' },
      { de: 'DMZ darf ausschließlich verschlüsselt per LDAPS (TCP 636) am AD im LAN authentifizieren (kein Klartext-LDAP 389!).', en: 'DMZ may only authenticate via LDAPS (TCP 636) to LAN AD (no plaintext LDAP 389!).' },
      { de: 'MGMT darf die DMZ per SSH (TCP 22) administrieren.', en: 'MGMT may administer DMZ hosts via SSH (TCP 22).' },
      { de: 'RDP aus dem Internet und SMB ins LAN sind strikt zu blockieren.', en: 'Internet RDP and LAN SMB must be strictly denied.' },
    ],
    modelRulesSummary: {
      de: 'ALLOW INTERNET→DMZ UDP/51820 · ALLOW INTERNET→DMZ TCP/443 · ALLOW DMZ→LAN TCP/636 · ALLOW MGMT→DMZ TCP/22 (+ Implicit DENY ANY)',
      en: 'ALLOW INTERNET→DMZ UDP/51820 · ALLOW INTERNET→DMZ TCP/443 · ALLOW DMZ→LAN TCP/636 · ALLOW MGMT→DMZ TCP/22 (+ Implicit DENY ANY)',
    },
    testPackets: [
      {
        id: 'vp1',
        label: { de: 'Homeoffice baut WireGuard-Tunnel auf', en: 'Remote worker starts WireGuard tunnel' },
        src: 'INTERNET', dst: 'DMZ', proto: 'UDP', port: '51820', expectedAction: 'ALLOW',
        rationale: { de: 'WireGuard nutzt UDP 51820 zur DMZ.', en: 'WireGuard uses UDP 51820 to the DMZ.' },
      },
      {
        id: 'vp2',
        label: { de: 'Partner ruft HTTPS-API auf', en: 'Partner calls HTTPS API' },
        src: 'INTERNET', dst: 'DMZ', proto: 'TCP', port: '443', expectedAction: 'ALLOW',
        rationale: { de: 'HTTPS-API auf TCP 443 ist freigegeben.', en: 'HTTPS API on TCP 443 is permitted.' },
      },
      {
        id: 'vp3',
        label: { de: 'RDP-Verbindungsversuch aus dem Internet', en: 'RDP attempt from Internet' },
        src: 'INTERNET', dst: 'DMZ', proto: 'TCP', port: '3389', expectedAction: 'DENY',
        rationale: { de: 'RDP darf niemals direkt im Internet stehen.', en: 'RDP must never be exposed to the Internet.' },
      },
      {
        id: 'vp4',
        label: { de: 'VPN-Gateway prüft Login per LDAPS im LAN', en: 'VPN gateway verifies login via LDAPS' },
        src: 'DMZ', dst: 'LAN', proto: 'TCP', port: '636', expectedAction: 'ALLOW',
        rationale: { de: 'Verschlüsseltes LDAPS (TCP 636) von DMZ → LAN ist nötig.', en: 'Encrypted LDAPS (TCP 636) from DMZ → LAN is required.' },
      },
      {
        id: 'vp5',
        label: { de: 'Unverschlüsseltes LDAP aus DMZ ins LAN', en: 'Plaintext LDAP from DMZ to LAN' },
        src: 'DMZ', dst: 'LAN', proto: 'TCP', port: '389', expectedAction: 'DENY',
        rationale: { de: 'Klartext-LDAP (389) ist unsicher und bleibt blockiert.', en: 'Plaintext LDAP (389) must remain blocked.' },
      },
      {
        id: 'vp6',
        label: { de: 'Admin-SSH aus MGMT auf VPN-Gateway', en: 'Admin SSH from MGMT to VPN gateway' },
        src: 'MGMT', dst: 'DMZ', proto: 'TCP', port: '22', expectedAction: 'ALLOW',
        rationale: { de: 'SSH ist nur aus dem MGMT-Netz erlaubt.', en: 'SSH is allowed from MGMT only.' },
      },
    ],
  },
];

export interface NutzwertExamScenario {
  id: string;
  examPart: ExamPart;
  title: LocalizedText;
  briefing: LocalizedText;
  vendorA: string;
  vendorASubtitle: LocalizedText;
  vendorB: string;
  vendorBSubtitle: LocalizedText;
  criteria: NutzwertCriterion[];
  decisionNote: LocalizedText;
}

export const NUTZWERT_EXAM_SCENARIOS: NutzwertExamScenario[] = [
  {
    id: 'nwa_ap1_workstation_rollout',
    examPart: 'AP1',
    title: {
      de: 'Angebotsvergleich & Nutzwertanalyse: 25 Business-Notebooks inkl. Docking',
      en: 'Vendor Comparison & Weighted Scoring: 25 Business Laptops with Docking',
    },
    briefing: {
      de: 'Für die neue Dispositionsabteilung liegen zwei Angebote über 25 Business-Notebooks mit USB-C-Dockingstation und 3-Jahres-Service vor. Berechnen Sie für jedes Kriterium die gewichteten Teilnutzwerte (Gewicht % × Punkte ÷ 100), bilden Sie beide Gesamtnutzwerte und treffen Sie die begründete Vergabeentscheidung.',
      en: 'Two vendor quotes are available for 25 business laptops with USB-C docks and 3-year service. Compute each weighted partial score (Weight % × Points ÷ 100), sum both total scores, and select the objective winner.',
    },
    vendorA: 'WeserIT Systems GmbH',
    vendorASubtitle: {
      de: '28.500 € netto · 24h Vor-Ort-Austausch (NBD)',
      en: '€28,500 net · 24h Next-Business-Day onsite',
    },
    vendorB: 'NordByte Direkt AG',
    vendorBSubtitle: {
      de: '25.900 € netto · Bring-In-Garantie (5–7 Werktage)',
      en: '€25,900 net · Bring-in repair (5–7 business days)',
    },
    criteria: [
      {
        id: 'c_tco',
        label: { de: 'Anschaffungs- & Betriebskosten (TCO)', en: 'Purchase & Operating Cost (TCO)' },
        weightPercent: 40,
        scoreA: 7,
        scoreB: 9,
      },
      {
        id: 'c_sla',
        label: { de: 'Vor-Ort-Garantie & Reaktionszeit (SLA)', en: 'Onsite Warranty & Response SLA' },
        weightPercent: 30,
        scoreA: 9,
        scoreB: 5,
      },
      {
        id: 'c_ergo',
        label: { de: 'Ergonomie, Display & Energieeffizienz', en: 'Ergonomics, Display & Energy Efficiency' },
        weightPercent: 20,
        scoreA: 8,
        scoreB: 6,
      },
      {
        id: 'c_exp',
        label: { de: 'Erweiterbarkeit & USB-C-Docking', en: 'Expandability & USB-C Docking' },
        weightPercent: 10,
        scoreA: 8,
        scoreB: 7,
      },
    ],
    decisionNote: {
      de: 'Obwohl NordByte Direkt beim Anschaffungspreis günstiger ist, erzielt WeserIT Systems durch den deutlich besseren Vor-Ort-SLA, höhere Ergonomie/Effizienz und bessere Erweiterbarkeit den höheren Gesamtnutzwert (7,9 vs. 7,0) und erhält den Zuschlag.',
      en: 'Although NordByte Direkt has a lower upfront price, WeserIT Systems achieves the higher weighted total (7.9 vs. 7.0) thanks to superior onsite SLA, ergonomics/efficiency, and expandability, and wins the award.',
    },
  },
  {
    id: 'nwa_ap1_core_switches',
    examPart: 'AP1',
    title: {
      de: 'Angebotsvergleich & Nutzwertanalyse: 2× Managed 48-Port PoE+ Switches',
      en: 'Vendor Comparison & Weighted Scoring: 2× Managed 48-Port PoE+ Switches',
    },
    briefing: {
      de: 'Für die Etagenverteilung sollen zwei lüfterarme 48-Port-PoE+-Switches mit 10G-Uplinks beschafft werden. Berechnen Sie alle gewichteten Teilnutzwerte (Gewicht % × Punkte ÷ 100), beide Gesamtnutzwerte und bestimmen Sie das wirtschaftlich beste Angebot.',
      en: 'Two 48-port PoE+ switches with 10G uplinks are being procured. Compute all weighted partial scores (Weight % × Points ÷ 100), total scores, and select the best offer.',
    },
    vendorA: 'NordNet SwitchPro',
    vendorASubtitle: {
      de: '4.400 € netto · 370 W PoE-Budget · 2 J. Standard-Garantie',
      en: '€4,400 net · 370 W PoE budget · 2 yr standard warranty',
    },
    vendorB: 'HanseCore Enterprise',
    vendorBSubtitle: {
      de: '5.100 € netto · 740 W PoE+ Budget · 5 J. Vorabaustausch',
      en: '€5,100 net · 740 W PoE+ budget · 5 yr advance replacement',
    },
    criteria: [
      {
        id: 'c_tco',
        label: { de: 'Anschaffungs- & Betriebskosten (TCO)', en: 'Purchase & Operating Cost (TCO)' },
        weightPercent: 30,
        scoreA: 9,
        scoreB: 7,
      },
      {
        id: 'c_poe',
        label: { de: 'PoE+-Leistungsbudget & 10G-Uplinks', en: 'PoE+ Power Budget & 10G Uplinks' },
        weightPercent: 30,
        scoreA: 6,
        scoreB: 9,
      },
      {
        id: 'c_sla',
        label: { de: 'Garantiedauer & Vorabaustausch (SLA)', en: 'Warranty & Advance Replacement SLA' },
        weightPercent: 20,
        scoreA: 6,
        scoreB: 9,
      },
      {
        id: 'c_mgmt',
        label: { de: 'VLAN-/SNMP-Management & Energieeffizienz', en: 'VLAN/SNMP Management & Efficiency' },
        weightPercent: 20,
        scoreA: 7,
        scoreB: 8,
      },
    ],
    decisionNote: {
      de: 'HanseCore Enterprise liegt trotz etwas höherem Kaufpreis beim Gesamtnutzwert deutlich vorn (8,2 vs. 7,1), weil das doppelte PoE+-Budget und der 5-Jahres-Vorabaustausch für den produktiven Etagenbetrieb entscheidend sind.',
      en: 'HanseCore Enterprise wins clearly (8.2 vs. 7.1) despite a higher upfront price due to double the PoE+ power budget and 5-year advance replacement.',
    },
  },
  {
    id: 'nwa_ap1_backup_nas',
    examPart: 'AP1',
    title: {
      de: 'Angebotsvergleich & Nutzwertanalyse: Enterprise Backup-NAS (64 TB)',
      en: 'Vendor Comparison & Weighted Scoring: Enterprise Backup NAS (64 TB)',
    },
    briefing: {
      de: 'Zur Umsetzung der 3-2-1-1-0-Backup-Regel vergleicht die IT zwei 64-TB-Backup-NAS-Systeme. Berechnen Sie alle gewichteten Teilnutzwerte, bilden Sie die Gesamtnutzwerte und wählen Sie den optimalen Anbieter.',
      en: 'To implement the 3-2-1-1-0 backup rule, IT is comparing two 64 TB backup NAS appliances. Compute weighted scores, totals, and select the winning vendor.',
    },
    vendorA: 'WeserStorage Vault',
    vendorASubtitle: {
      de: '9.800 € netto · WORM/Immutable Snapshots · 10GbE Dual',
      en: '€9,800 net · WORM/Immutable snapshots · Dual 10GbE',
    },
    vendorB: 'KüstenData Basic',
    vendorBSubtitle: {
      de: '7.900 € netto · Standard-Snapshots · 2,5GbE',
      en: '€7,900 net · Standard snapshots · 2.5GbE',
    },
    criteria: [
      {
        id: 'c_sec',
        label: { de: 'Ransomware-Schutz (Immutable / WORM)', en: 'Ransomware Defense (Immutable / WORM)' },
        weightPercent: 40,
        scoreA: 9,
        scoreB: 6,
      },
      {
        id: 'c_cost',
        label: { de: 'Anschaffungskosten & Stromverbrauch', en: 'Acquisition Cost & Power Draw' },
        weightPercent: 30,
        scoreA: 7,
        scoreB: 9,
      },
      {
        id: 'c_speed',
        label: { de: 'Netzwerkdurchsatz & Restore-Zeit (RTO)', en: 'Throughput & Restore Speed (RTO)' },
        weightPercent: 20,
        scoreA: 8,
        scoreB: 7,
      },
      {
        id: 'c_support',
        label: { de: 'Support & 24h-Ersatzteilservice', en: 'Support & 24h Spare Parts' },
        weightPercent: 10,
        scoreA: 9,
        scoreB: 6,
      },
    ],
    decisionNote: {
      de: 'WeserStorage Vault erreicht mit 8,2 gegenüber 7,1 Punkten den deutlich höheren Gesamtnutzwert, insbesondere dank unveränderlicher WORM-Snapshots (40 % Gewicht) und schnellem 10GbE-Restore.',
      en: 'WeserStorage Vault wins clearly (8.2 vs. 7.1), driven by immutable WORM ransomware protection (40% weight) and faster 10GbE restores.',
    },
  },
  {
    id: 'nwa_ap1_voip_cloud',
    examPart: 'AP1',
    title: {
      de: 'Angebotsvergleich & Nutzwertanalyse: Cloud-Telefonanlage (45 Nebenstellen)',
      en: 'Vendor Comparison & Weighted Scoring: Cloud PBX (45 Extensions)',
    },
    briefing: {
      de: 'Die bestehende TK-Anlage wird durch eine DSGVO-konforme Cloud-VoIP-Lösung ersetzt. Ermitteln Sie die gewichteten Teilnutzwerte beider Anbieter, die Gesamtsummen und den Vergabesieger.',
      en: 'The legacy PBX is being replaced by a GDPR-compliant cloud VoIP system. Calculate weighted partial scores, totals, and select the winning vendor.',
    },
    vendorA: 'OldenTel Cloud',
    vendorASubtitle: {
      de: '4,90 €/User/Monat · EU-Hosting · Basis-Support',
      en: '€4.90/user/mo · EU hosting · Basic support',
    },
    vendorB: 'NordVoice Business',
    vendorBSubtitle: {
      de: '6,20 €/User/Monat · ISO-27001 DE-RZ · 99,99 % SLA',
      en: '€6.20/user/mo · ISO-27001 DE datacenter · 99.99% SLA',
    },
    criteria: [
      {
        id: 'c_price',
        label: { de: 'Monatliche Lizenzkosten (3 Jahre)', en: 'Monthly License Cost (3 Years)' },
        weightPercent: 30,
        scoreA: 8,
        scoreB: 7,
      },
      {
        id: 'c_dsgvo',
        label: { de: 'Datenschutz (DSGVO / ISO 27001 / AVV)', en: 'Privacy (GDPR / ISO 27001 / DPA)' },
        weightPercent: 30,
        scoreA: 6,
        scoreB: 9,
      },
      {
        id: 'c_teams',
        label: { de: 'Softphone-, Teams- & CRM-Integration', en: 'Softphone, Teams & CRM Integration' },
        weightPercent: 20,
        scoreA: 7,
        scoreB: 9,
      },
      {
        id: 'c_sla',
        label: { de: 'Verfügbarkeit (SLA) & Notfall-Routing', en: 'Availability (SLA) & Failover Routing' },
        weightPercent: 20,
        scoreA: 7,
        scoreB: 8,
      },
    ],
    decisionNote: {
      de: 'NordVoice Business gewinnt den Vergleich klar (8,2 vs. 7,0 Punkte) dank zertifiziertem Rechenzentrum in Deutschland, voller DSGVO-/ISO-27001-Compliance und überlegener CRM-/Teams-Integration.',
      en: 'NordVoice Business wins clearly (8.2 vs. 7.0) thanks to ISO-27001 German data center hosting, strong GDPR compliance, and superior CRM/Teams integration.',
    },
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
