import type { LocalizedText } from '../types/core';

export type LexikonCategory =
  | 'it_math_calc'
  | 'net_protocols'
  | 'server_cloud'
  | 'hw_storage'
  | 'security_dsgvo'
  | 'db_dev_uml'
  | 'bwl_wiso_law'
  | 'ihk_oldenburg';

export type LexikonExamTag = 'AP1' | 'AP2-T1' | 'AP2-T2' | 'WiSo' | 'Projekt';

export type LernfeldId =
  | 'LF 1'
  | 'LF 2'
  | 'LF 3'
  | 'LF 4'
  | 'LF 5'
  | 'LF 6'
  | 'LF 7'
  | 'LF 8'
  | 'LF 9'
  | 'LF 10'
  | 'LF 11'
  | 'LF 12';

export interface LexikonEntry {
  id: string;
  term: string;
  aliases?: string[];
  letter: string; // 'A'..'Z' | '0–9'
  category: LexikonCategory;
  examParts: LexikonExamTag[];
  lernfelder: LernfeldId[];
  shortDef: string;
  deepDive: string;
  formulaOrSyntax?: string;
  workedExample?: string;
  examTrap?: string;
  keyPoints?: string[];
  relatedIds?: string[];
}

export interface LexikonCategoryMeta {
  id: LexikonCategory;
  label: LocalizedText;
  shortLabel: LocalizedText;
  description: LocalizedText;
}

export const LEXIKON_CATEGORIES: LexikonCategoryMeta[] = [
  {
    id: 'it_math_calc',
    label: { de: 'IT-Mathematik, Elektro & Formeln', en: 'IT Math, Electrical & Formulas' },
    shortLabel: { de: 'Mathe & Formeln', en: 'Math & Formulas' },
    description: {
      de: 'Zahlensysteme, Datenraten, Mediendateigrößen, Ohmsches Gesetz, USV-Auslegung, SLA, PUE & Netzplantechnik',
      en: 'Number systems, data rates, media sizing, electrical power, UPS sizing, SLA, PUE & CPM',
    },
  },
  {
    id: 'net_protocols',
    label: { de: 'Netzwerktechnik, IPv4/IPv6 & Protokolle', en: 'Networking, IPv4/IPv6 & Protocols' },
    shortLabel: { de: 'Netzwerk', en: 'Networking' },
    description: {
      de: 'OSI/TCP-IP, Subnetting/VLSM, VLAN 802.1Q, STP, Routing (OSPF/BGP), DNS, DHCP, NAT, WLAN & Verkabelung',
      en: 'OSI/TCP-IP, subnetting/VLSM, VLAN 802.1Q, STP, routing (OSPF/BGP), DNS, DHCP, NAT, Wi-Fi & cabling',
    },
  },
  {
    id: 'server_cloud',
    label: { de: 'Server, Betriebssysteme, AD & Cloud', en: 'Servers, OS, AD & Cloud' },
    shortLabel: { de: 'Server & Cloud', en: 'Server & Cloud' },
    description: {
      de: 'Windows Server, Active Directory, GPO, Linux/systemd/LVM, Virtualisierung, Container/K8s, Cloud & ITIL v4',
      en: 'Windows Server, Active Directory, GPO, Linux/systemd/LVM, virtualization, containers/K8s, cloud & ITIL v4',
    },
  },
  {
    id: 'hw_storage',
    label: { de: 'Hardware, Storage, RAID & Backup', en: 'Hardware, Storage, RAID & Backup' },
    shortLabel: { de: 'Hardware & Storage', en: 'Hardware & Storage' },
    description: {
      de: 'CPU/RAM/Busse, UEFI/TPM, SAN/NAS/iSCSI, RAID 0–10, 3-2-1-1-0 Backup, USV-Klassen & Green IT',
      en: 'CPU/RAM/buses, UEFI/TPM, SAN/NAS/iSCSI, RAID 0–10, 3-2-1-1-0 backup, UPS classes & Green IT',
    },
  },
  {
    id: 'security_dsgvo',
    label: { de: 'IT-Sicherheit, BSI-Grundschutz & DSGVO', en: 'IT Security, BSI & GDPR' },
    shortLabel: { de: 'Security & DSGVO', en: 'Security & GDPR' },
    description: {
      de: 'Schutzziele (CIA), Kryptografie, PKI/TLS, Firewall/DMZ/VPN, 802.1X, OWASP, BSI IT-Grundschutz & DSGVO',
      en: 'CIA triad, cryptography, PKI/TLS, firewall/DMZ/VPN, 802.1X, OWASP, BSI baseline & GDPR',
    },
  },
  {
    id: 'db_dev_uml',
    label: { de: 'Datenbanken, SQL, Code & Modellierung', en: 'Databases, SQL, Code & Modeling' },
    shortLabel: { de: 'DB, SQL & Code', en: 'DB, SQL & Code' },
    description: {
      de: 'ERM, Normalisierung (1NF–3NF), SQL (DDL/DML/DQL/JOIN), ACID, PAP, Struktogramm, UML, OOP, REST & Skripting',
      en: 'ERM, normalization (1NF–3NF), SQL, ACID, flowcharts, Nassi-Shneiderman, UML, OOP, REST & scripting',
    },
  },
  {
    id: 'bwl_wiso_law',
    label: { de: 'BWL, Kalkulation, Projekt & WiSo-Recht', en: 'Business, Pricing, Projects & WiSo Law' },
    shortLabel: { de: 'BWL & WiSo', en: 'Business & Law' },
    description: {
      de: 'Bezugskalkulation, AfA, TCO, Nutzwertanalyse, Scrum/Wasserfall, BBiG, BGB, BetrVG, Tarifrecht & Sozialversicherung',
      en: 'Procurement pricing, depreciation, TCO, scoring matrices, Scrum/waterfall, labor law & social insurance',
    },
  },
  {
    id: 'ihk_oldenburg',
    label: { de: 'IHK Oldenburg: Prüfung, Projekt & Fachgespräch', en: 'IHK Oldenburg: Exams, Project & Defense' },
    shortLabel: { de: 'IHK Oldenburg', en: 'IHK Oldenburg' },
    description: {
      de: 'AO 2020 Prüfungsordnung, Gewichtung, Bestehensregeln, Projektantrag, 40-Std-Projektdoku, Präsentation & Operatoren',
      en: 'AO 2020 exam rules, weights, pass rules, project proposal, 40h documentation, defense & command verbs',
    },
  },
];

export interface LernfeldMeta {
  id: LernfeldId;
  year: 1 | 2 | 3;
  hours: number;
  title: string;
  examRelevance: LexikonExamTag[];
  focusAreas: string[];
  sheetIds: string[];
}

/**
 * Official KMK Rahmenlehrplan & IHK Oldenburg Ausbildungsinhalte
 * Fachinformatiker für Systemintegration (AO 2020, LF 1 bis LF 12)
 */
export const IHK_OLDENBURG_LERNFELDER: LernfeldMeta[] = [
  {
    id: 'LF 1',
    year: 1,
    hours: 40,
    title: 'Das Unternehmen und die eigene Rolle im Betrieb beschreiben',
    examRelevance: ['AP1', 'WiSo'],
    focusAreas: [
      'Duales Ausbildungssystem, BBiG (Ausbildungsvertrag, Rechte/Pflichten, Probezeit, Ausbildungsnachweis)',
      'Rechtsformen (e.K., OHG, KG, GmbH, UG, AG), Aufbau- & Ablauforganisation, Vollmachten (Prokura, i.V.)',
      'Unternehmensziele (ökonomisch, ökologisch, sozial), Wertschöpfung, Wirtschaftskreislauf & Marktformen',
    ],
    sheetIds: ['cs_ihk_structure', 'cs_wiso_law', 'cs_wiso_recht_detail'],
  },
  {
    id: 'LF 2',
    year: 1,
    hours: 80,
    title: 'Arbeitsplätze nach Kundenwunsch ausstatten',
    examRelevance: ['AP1'],
    focusAreas: [
      'PC-/Workstation-Hardware (CPU, RAM, PCIe, NVMe, Netzteile), Ergonomie (ArbStättV), Green IT & PUE',
      'Angebotsvergleich (quantitativ: Bezugskalkulation, Skonto, Rabatt; qualitativ: Nutzwertanalyse)',
      'Betriebssysteminstallation (UEFI/GPT, Treiber, Lizenzmodelle), Kaufvertrag (BGB), Gewährleistung & Garantie',
    ],
    sheetIds: ['cs_formulas', 'cs_formulas_extended', 'cs_binary_powers_units', 'cs_bwl_kalkulation', 'cs_win11_shortcuts'],
  },
  {
    id: 'LF 3',
    year: 1,
    hours: 80,
    title: 'Clients in Netzwerke einbinden',
    examRelevance: ['AP1', 'AP2-T1'],
    focusAreas: [
      'ISO/OSI-Referenzmodell & TCP/IP-Stack, Topologien, strukturierte Gebäudeverkabelung (EN 50173, Cat6A/7, LWL)',
      'IPv4-Adressierung, CIDR-Subnetting, private Netze (RFC 1918), DHCP (DORA), DNS, ARP & Standardgateway',
      'WLAN-Standards (Wi-Fi 6/6E/7, WPA3), PoE (af/at/bt), Switches vs. Router & Grunddiagnose (ping, ipconfig, tracert)',
    ],
    sheetIds: ['cs_osi', 'cs_cidr', 'cs_ports', 'cs_cabling_greenit', 'cs_win_terminal'],
  },
  {
    id: 'LF 4',
    year: 1,
    hours: 80,
    title: 'Schutzbedarfsanalyse im eigenen Arbeitsbereich durchführen',
    examRelevance: ['AP1', 'AP2-T2'],
    focusAreas: [
      'Schutzziele (CIA + Authentizität/Verbindlichkeit), BSI IT-Grundschutz, Schutzbedarfsfeststellung & Maximumprinzip',
      'DSGVO-Grundsätze (Art. 5), Betroffenenrechte, AV-Vertrag (Art. 28), TOMs (Art. 32), 72h-Meldepflicht (Art. 33)',
      'Kryptografie-Grundlagen (symmetrisch, asymmetrisch, Hash/Signatur), Malware-Typen, Backup-Grundlagen & Passwortpolitik',
    ],
    sheetIds: ['cs_security_bsi_matrix', 'cs_http_owasp_crypto', 'cs_wiso_law'],
  },
  {
    id: 'LF 5',
    year: 1,
    hours: 80,
    title: 'Software zur Verwaltung von Daten anpassen',
    examRelevance: ['AP1', 'AP2-T2'],
    focusAreas: [
      'Kontrollstrukturen (Sequenz, Verzweigung, Schleife), PAP (DIN 66001), Struktogramm (Nassi-Shneiderman), Pseudocode',
      'Datentypen, Arrays, Funktionen, CSV/JSON/XML-Dateiformate, Web-Grundlagen (HTML5/CSS3/JS) & Skripting (PowerShell/Bash/Python)',
      'Datenbank-Grundlagen: ERM (Chen/Krähenfuß), Relationenmodell, 1NF–3NF & Basis-SQL (SELECT, INSERT, UPDATE, DELETE)',
    ],
    sheetIds: ['cs_sql_complete', 'cs_db_uml_pap', 'cs_javascript', 'cs_html_css'],
  },
  {
    id: 'LF 6',
    year: 2,
    hours: 40,
    title: 'Serviceanfragen bearbeiten',
    examRelevance: ['AP1', 'AP2-T1', 'AP2-T2'],
    focusAreas: [
      'ITIL v4 Service Management: Incident-, Problem- & Change-Management, Service Desk (1st/2nd/3rd Level), Eskalation',
      'Vertrags- und Servicekennzahlen: SLA, OLA, UC, Reaktions- vs. Wiederherstellungszeit, MTBF, MTTR & Verfügbarkeit',
      'Kommunikation (4-Ohren-Modell, Ich-Botschaften, Ticketsystem, Prioritätsmatrix aus Auswirkung × Dringlichkeit)',
    ],
    sheetIds: ['cs_ao2020_ops', 'cs_formulas_extended', 'cs_projektmanagement'],
  },
  {
    id: 'LF 7',
    year: 2,
    hours: 80,
    title: 'Cyber-physische Systeme ergänzen',
    examRelevance: ['AP2-T1', 'AP2-T2'],
    focusAreas: [
      'Sensoren, Aktoren, Mikrocontroller, A/D-Wandlung, Schnittstellen (I²C, SPI, UART, GPIO, Modbus) & Elektrotechnik',
      'IoT- & Industrie-4.0-Protokolle (MQTT Publish/Subscribe, CoAP, OPC UA, REST-APIs, LoRaWAN) & Edge Computing',
      'Sicherheit in OT/IoT-Netzen (Netzsegmentierung/VLANs, Zertifikate, Firmware-Signatur, Schutz vor Schatten-IT)',
    ],
    sheetIds: ['cs_formulas', 'cs_http_owasp_crypto', 'cs_osi'],
  },
  {
    id: 'LF 8',
    year: 2,
    hours: 80,
    title: 'Daten systemübergreifend bereitstellen',
    examRelevance: ['AP2-T1', 'AP2-T2'],
    focusAreas: [
      'Relationales Datenbankdesign (ERM, 1NF–3NF, referentielle Integrität, Indizes, Views, ACID-Transaktionen)',
      'Fortgeschrittenes SQL (INNER/LEFT/RIGHT JOIN, GROUP BY, HAVING, Subqueries, Aggregatfunktionen, DCL/GRANT)',
      'Datenaustausch-Schnittstellen (REST, JSON, XML/XSD, SOAP), API-Authentifizierung (OAuth2, JWT, API-Key) & NoSQL-Überblick',
    ],
    sheetIds: ['cs_sql_complete', 'cs_db_uml_pap', 'cs_php_java', 'cs_http_owasp_crypto'],
  },
  {
    id: 'LF 9',
    year: 2,
    hours: 80,
    title: 'Netzwerke und Dienste bereitstellen',
    examRelevance: ['AP2-T1', 'AP2-T2'],
    focusAreas: [
      'VLSM-Subnetting, IPv6 (GUA, ULA, LLA, SLAAC, NDP, RFC 5952), VLANs (802.1Q Access/Trunk), Inter-VLAN-Routing',
      'Redundanz & Routing: STP/RSTP, LACP (802.3ad), statisches Routing, OSPF, BGP, NAT/PAT, Reverse Proxy & Load Balancing',
      'Verzeichnis- & Infrastrukturdienste: Active Directory (AD DS, Kerberos, LDAP, GPO), DNS-Zonen/Records, Linux-Server (systemd, LVM)',
    ],
    sheetIds: ['cs_cidr', 'cs_ipv6', 'cs_ad_server_dns', 'cs_firewall_vpn_nat', 'cs_linux', 'cs_linux_terminal_shortcuts'],
  },
  {
    id: 'LF 10',
    year: 3,
    hours: 120,
    title: 'Serverdienste bereitstellen und administrieren',
    examRelevance: ['AP2-T1', 'AP2-T2'],
    focusAreas: [
      'Server-Virtualisierung (Hypervisor Typ 1 vs. 2, Live-Migration, HA-Cluster), Container (Docker, OCI) & Kubernetes',
      'Storage-Architekturen (DAS, NAS, SAN, iSCSI, Fibre Channel), RAID 0/1/5/6/10, Hot-Spare, LVM & Dateisysteme',
      'Hochverfügbarkeit, USV-Auslegung (VFD/VI/VFI, VA/W/Autonomie), 3-2-1-1-0 Backup, RPO/RTO, Monitoring (SNMP, Prometheus, Syslog)',
    ],
    sheetIds: ['cs_virtualization_cloud', 'cs_raid', 'cs_ad_server_dns', 'cs_linux', 'cs_formulas'],
  },
  {
    id: 'LF 11',
    year: 3,
    hours: 80,
    title: 'Betrieb und Sicherheit vernetzter Systeme gewährleisten',
    examRelevance: ['AP2-T2'],
    focusAreas: [
      'Netzwerksicherheit: Stateful/NGFW-Firewalls, DMZ (1- vs. 2-stufig), VPN (IPsec IKEv2, WireGuard, OpenVPN), IDS/IPS, SIEM',
      'Zugriffskontrolle & PKI: IEEE 802.1X (RADIUS/NAC), MFA, Zero Trust, X.509-Zertifikate, CA/CRL/OCSP, TLS 1.3 & E-Mail-Security (SPF/DKIM/DMARC)',
      'Penetration Testing, OWASP Top 10, Patch- & Schwachstellenmanagement (CVE/CVSS), Notfallmanagement (BCM) & Forensik',
    ],
    sheetIds: ['cs_firewall_vpn_nat', 'cs_security_bsi_matrix', 'cs_http_owasp_crypto', 'cs_ao2020_ops'],
  },
  {
    id: 'LF 12',
    year: 3,
    hours: 80,
    title: 'Kundenspezifische Systemintegration durchführen (IHK-Projekt)',
    examRelevance: ['AP2-T1', 'AP2-T2', 'Projekt'],
    focusAreas: [
      'Betriebliche Projektarbeit (IHK Oldenburg, 40 Std., 50 % der AP2-Note): Antrag, Ist-Analyse, Soll-Konzept, Make-or-Buy',
      'Projektplanung & Controlling: Phasenplan, Meilensteine, Gantt, Netzplantechnik (CPM), Amortisation, TCO & Nutzwertanalyse',
      'Qualitätssicherung, Testprotokoll, Abnahme, Kundendoku, 15-Min-Präsentation & 15-Min-Fachgespräch vor dem Prüfungsausschuss',
    ],
    sheetIds: ['cs_ihk_oldenburg_projekt', 'cs_projektmanagement', 'cs_bwl_kalkulation', 'cs_ihk_grade'],
  },
];
