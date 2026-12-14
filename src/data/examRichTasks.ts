import type {
  ExamHandlungssituation,
  ExamNumericTaskSpec,
  ExamShortTextTaskSpec,
} from '../types/examSimulator';
import type { ExamPreset } from '../types/games';

/* ============================================================================
 * 1. REALISTISCHE IHK HANDLUNGSSITUATIONEN JE PRÜFUNGSBEREICH
 * ============================================================================ */

export const EXAM_SITUATIONS_BY_PRESET: Record<
  ExamPreset['id'],
  ExamHandlungssituation[]
> = {
  ap1: [
    {
      id: 'hs_ap1_1',
      code: 'HS 1',
      company: 'NordWind Logistik GmbH',
      title: {
        de: 'Ausstattung neuer IT-Arbeitsplätze & Beschaffung',
        en: 'New IT Workstations & Procurement',
      },
      briefing: {
        de: 'Die NordWind Logistik GmbH richtet am Standort Hamburg eine neue Dispositionsabteilung mit 20 PC-Arbeitsplätzen ein. Sie sind als Fachinformatiker/-in verantwortlich für Hardware-Auswahl, Stromabsicherung, Ergonomie und Angebotskalkulation.',
        en: 'NordWind Logistik GmbH is setting up a new 20-seat dispatch department in Hamburg. You are responsible for workstation hardware, electrical safety, ergonomics, and vendor pricing.',
      },
      specs: [
        { label: { de: 'Arbeitsplätze', en: 'Workstations' }, value: '20 × Office/CAD-PC' },
        { label: { de: 'Absicherung', en: 'Circuit Breaker' }, value: '230 V / 16 A (B16)' },
        { label: { de: 'Anbindung', en: 'Uplink' }, value: '100 Mbit/s / 1 Gbit/s LAN' },
        { label: { de: 'Prüfungsteil', en: 'Exam Part' }, value: 'AP1 · 20 %' },
      ],
    },
    {
      id: 'hs_ap1_2',
      code: 'HS 2',
      company: 'NordWind Logistik GmbH',
      title: {
        de: 'Grundnetzwerk, Datenschutz & IT-Sicherheit',
        en: 'Core Networking, Privacy & IT Security',
      },
      briefing: {
        de: 'Die neue Abteilung wird an das bestehende Firmennetzwerk angebunden und verarbeitet personenbezogene Kundendaten. Planen Sie die IP-Vergabe, Datenübertragung und technischen Schutzmaßnahmen (DSGVO).',
        en: 'The new department connects to the corporate LAN and processes personal customer data. Plan IP assignment, data transfer, and GDPR technical/organizational safeguards.',
      },
      specs: [
        { label: { de: 'Datenart', en: 'Data Scope' }, value: 'Kundendaten (DSGVO Art. 32)' },
        { label: { de: 'Netzwerkdienste', en: 'Net Services' }, value: 'DHCP, DNS, VLAN' },
        { label: { de: 'Betrieb', en: 'Operation' }, value: '24/7 Core-Switch' },
      ],
    },
    {
      id: 'hs_ap1_3',
      code: 'HS 3',
      company: 'NordWind Logistik GmbH',
      title: {
        de: 'Projektplanung, Verträge & Wirtschaftlichkeit',
        en: 'Project Planning, Specs & Economics',
      },
      briefing: {
        de: 'Für die Einführung eines neuen ERP-Servers erstellen Sie den Projekt-Netzplan (CPM), grenzen Lasten- und Pflichtenheft sauber ab und bewerten die Abschreibung der Serverhardware.',
        en: 'For an ERP server migration you calculate the CPM schedule, distinguish requirements vs. functional specifications, and evaluate hardware depreciation.',
      },
      specs: [
        { label: { de: 'Projektmethode', en: 'Method' }, value: 'CPM-Netzplan (Kritischer Pfad)' },
        { label: { de: 'Dokumente', en: 'Artifacts' }, value: 'Lastenheft / Pflichtenheft' },
        { label: { de: 'AfA-Dauer', en: 'Depreciation' }, value: '3 Jahre linear' },
      ],
    },
  ],

  ap2_part1: [
    {
      id: 'hs_ap2p1_1',
      code: 'HS 1',
      company: 'AlpenTech Manufacturing AG',
      title: {
        de: 'Netzwerkdesign, VLSM-Adressplanung & Segmentierung',
        en: 'Network Design, VLSM Addressing & Segmentation',
      },
      briefing: {
        de: 'Die AlpenTech Manufacturing AG erweitert ihren Standort München um vier getrennte Abteilungs-VLANs. Sie planen das IPv4-VLSM-Konzept aus dem zugewiesenen Netzblock und sichern die Layer-2/Layer-3-Trennung ab.',
        en: 'AlpenTech Manufacturing AG is expanding its Munich site with four isolated VLANs. Design the IPv4 VLSM plan from the assigned block and enforce clean L2/L3 segmentation.',
      },
      specs: [
        { label: { de: 'Basisnetz', en: 'Base Network' }, value: '192.168.10.0/24' },
        { label: { de: 'Segmentierung', en: 'Segmentation' }, value: 'IEEE 802.1Q VLANs' },
        { label: { de: 'Prüfungsteil', en: 'Exam Part' }, value: 'AP2 Teil 1 · 10 %' },
      ],
    },
    {
      id: 'hs_ap2p1_2',
      code: 'HS 2',
      company: 'AlpenTech Manufacturing AG',
      title: {
        de: 'Storage-Architektur, RAID, Backup & USV',
        en: 'Storage Architecture, RAID, Backup & UPS',
      },
      briefing: {
        de: 'Für den neuen Virtualisierungs-Cluster müssen Sie Storage-Kapazitäten (RAID 5 / RAID 10), eine Ransomware-sichere Backup-Strategie sowie die Überbrückungszeit der Online-USV berechnen.',
        en: 'For the new virtualization cluster you must dimension RAID 5/10 storage capacities, design a ransomware-resilient backup strategy, and calculate online UPS autonomy.',
      },
      specs: [
        { label: { de: 'Verfügbarkeit', en: 'Availability' }, value: 'HA-Cluster + Online-USV' },
        { label: { de: 'Backup-Regel', en: 'Backup Rule' }, value: '3-2-1-1-0 (Immutable)' },
        { label: { de: 'RZ-Effizienz', en: 'DC Efficiency' }, value: 'PUE-Kennzahl' },
      ],
    },
    {
      id: 'hs_ap2p1_3',
      code: 'HS 3',
      company: 'AlpenTech Manufacturing AG',
      title: {
        de: 'Server-Betrieb, Active Directory, Virtualisierung & Cloud',
        en: 'Server Operations, Active Directory, Virtualization & Cloud',
      },
      briefing: {
        de: 'Die Geschäftsführung prüft die Migration von Legacy-Diensten auf Typ-1-Hypervisoren und Container sowie eine saubere Gruppenrichtlinien-Struktur im Active Directory.',
        en: 'Management is evaluating migrating legacy services to Type-1 hypervisors and containers along with clean Active Directory GPO architecture.',
      },
      specs: [
        { label: { de: 'Plattform', en: 'Platform' }, value: 'KVM/ESXi + Docker + AD DS' },
        { label: { de: 'Automatisierung', en: 'Automation' }, value: 'GPO / IaC' },
      ],
    },
  ],

  ap2_part2: [
    {
      id: 'hs_ap2p2_1',
      code: 'HS 1',
      company: 'MedCare Klinikverbund GmbH',
      title: {
        de: 'Perimetersicherheit, DMZ-Firewall & Kryptografie (PKI)',
        en: 'Perimeter Security, DMZ Firewall & Cryptography (PKI)',
      },
      briefing: {
        de: 'Der MedCare Klinikverbund betreibt ein neues Patientenportal in einer zweistufigen DMZ. Sie erstellen ein restriktives First-Match-Firewall-Regelwerk (Implicit DENY) und sichern die TLS-/PKI-Kommunikation ab.',
        en: 'MedCare Clinic Group operates a new patient portal inside a dual-zone DMZ. Build a least-privilege First-Match firewall ruleset (Implicit DENY) and harden TLS/PKI communications.',
      },
      specs: [
        { label: { de: 'Zonen', en: 'Zones' }, value: 'INTERNET · DMZ · LAN · MGMT' },
        { label: { de: 'Standard', en: 'Standard' }, value: 'BSI IT-Grundschutz / KRITIS' },
        { label: { de: 'Prüfungsteil', en: 'Exam Part' }, value: 'AP2 Teil 2 · 10 %' },
      ],
    },
    {
      id: 'hs_ap2p2_2',
      code: 'HS 2',
      company: 'MedCare Klinikverbund GmbH',
      title: {
        de: 'Relationale Datenbanken, Normalisierung & SQL-Auswertung',
        en: 'Relational Databases, Normalization & SQL Queries',
      },
      briefing: {
        de: 'Für das zentrale IT-Asset- und Ticketsystem erstellen Sie präzise SQL-Abfragen (JOIN, GROUP BY, HAVING / LEFT JOIN) und stellen die Anomaliefreiheit über die 3. Normalform (3NF) sicher.',
        en: 'For the central IT asset and ticketing database you write accurate SQL queries (JOIN, GROUP BY, HAVING / LEFT JOIN) and ensure anomaly-free 3rd Normal Form (3NF) schema design.',
      },
      specs: [
        { label: { de: 'Tabellen', en: 'Tables' }, value: 'kunden · server · tickets' },
        { label: { de: 'Qualität', en: 'Quality' }, value: '3NF & ACID-Transaktionen' },
      ],
    },
    {
      id: 'hs_ap2p2_3',
      code: 'HS 3',
      company: 'MedCare Klinikverbund GmbH',
      title: {
        de: 'Betrieb, SLA-Verfügbarkeit, SIEM & Troubleshooting',
        en: 'Operations, SLA Availability, SIEM & Troubleshooting',
      },
      briefing: {
        de: 'Im Rechenzentrum treten sporadische Netzwerk- und Log-Volumenprobleme auf. Berechnen Sie maximale SLA-Ausfallzeiten, MSS-Nutzlasten und SIEM-Speicherbedarf und ordnen Sie IT-Sicherheitsrisiken ein.',
        en: 'The data center sees intermittent network and log-volume spikes. Calculate maximum SLA downtime, TCP MSS payloads, and SIEM storage needs while assessing security controls.',
      },
      specs: [
        { label: { de: 'SLA-Ziel', en: 'SLA Target' }, value: '99,9 % / 8.760 h p.a.' },
        { label: { de: 'Ethernet MTU', en: 'Ethernet MTU' }, value: '1.500 Byte' },
      ],
    },
  ],

  ap2_wiso: [
    {
      id: 'hs_wiso_1',
      code: 'HS 1',
      company: 'HanseWerk IT-Services GmbH',
      title: {
        de: 'Ausbildungs-, Arbeits- & Betriebsverfassungsrecht',
        en: 'Apprenticeship, Labor & Works Council Law',
      },
      briefing: {
        de: 'Bei der HanseWerk IT-Services GmbH stehen Übernahmegespräche, neue Arbeitsverträge und die Einführung einer zentralen Zeiterfassungssoftware an. Prüfen Sie die Rechtslage nach BBiG, BGB und BetrVG.',
        en: 'HanseWerk IT-Services GmbH is preparing graduate contracts and rolling out centralized time-tracking software. Evaluate legal rules under BBiG, BGB, and BetrVG.',
      },
      specs: [
        { label: { de: 'Rechtsgrundlagen', en: 'Statutes' }, value: 'BBiG · BGB § 622 · BetrVG' },
        { label: { de: 'Prüfungsteil', en: 'Exam Part' }, value: 'AP2 Teil 3 WiSo · 10 %' },
      ],
    },
    {
      id: 'hs_wiso_2',
      code: 'HS 2',
      company: 'HanseWerk IT-Services GmbH',
      title: {
        de: 'Unternehmensformen, Verträge & Wirtschaftlichkeit',
        en: 'Legal Forms, Contracts & IT Economics',
      },
      briefing: {
        de: 'Die Geschäftsführung plant eine Green-IT-Investition, vergleicht Lieferantenangebote inklusive Rabatt und Skonto und klärt Haftungsfragen sowie Gewährleistungsrechte gegenüber einem Hardware-Lieferanten.',
        en: 'Management plans a Green-IT investment, compares supplier quotes with trade/cash discounts, and clarifies corporate liability and statutory warranty claims.',
      },
      specs: [
        { label: { de: 'BWL-Kennzahlen', en: 'KPIs' }, value: 'Amortisation · Break-Even · Kalkulation' },
        { label: { de: 'Vertragsrecht', en: 'Contract Law' }, value: 'BGB § 437 / § 439' },
      ],
    },
    {
      id: 'hs_wiso_3',
      code: 'HS 3',
      company: 'HanseWerk IT-Services GmbH',
      title: {
        de: 'Projektsteuerung (CPM-Netzplan) & Datenschutz',
        en: 'Project Scheduling (CPM) & Data Protection',
      },
      briefing: {
        de: 'Für einen zeitkritischen Rollout berechnen Sie den vollständigen CPM-Netzplan inklusive Pufferzeiten und kritischem Pfad und bewerten datenschutzrechtliche Pflichten.',
        en: 'For a time-critical rollout you calculate the full CPM network diagram including float and critical path, and assess GDPR obligations.',
      },
      specs: [
        { label: { de: 'Netzplan', en: 'CPM' }, value: 'FAZ · FEZ · SAZ · SEZ · GP · FP' },
        { label: { de: 'Compliance', en: 'Compliance' }, value: 'DSGVO · Sozialversicherung' },
      ],
    },
  ],

  ap2_sys: [
    {
      id: 'hs_sys_1',
      code: 'HS 1',
      company: 'RheinCloud Systems GmbH',
      title: {
        de: 'Standort-Netzwerk & VLSM-Adresskonzept',
        en: 'Site Networking & VLSM Addressing',
      },
      briefing: {
        de: 'Die RheinCloud Systems GmbH baut eine neue Niederlassung auf. Planen Sie die lückenlose VLSM-Aufteilung und sichern Sie den Netzwerkbetrieb ab.',
        en: 'RheinCloud Systems GmbH is launching a new branch office. Plan gap-free VLSM allocation and reliable network operations.',
      },
      specs: [
        { label: { de: 'Fokus', en: 'Focus' }, value: 'VLSM · Routing · VLAN' },
        { label: { de: 'Modus', en: 'Mode' }, value: 'AP2 Gesamt-Belastungsprobe' },
      ],
    },
    {
      id: 'hs_sys_2',
      code: 'HS 2',
      company: 'RheinCloud Systems GmbH',
      title: {
        de: 'DMZ-Firewall, Security & Kryptografie',
        en: 'DMZ Firewall, Security & Cryptography',
      },
      briefing: {
        de: 'Härten Sie die zweistufige DMZ per First-Match-ACL und bewerten Sie Schutzmaßnahmen nach BSI-Grundschutz und PKI.',
        en: 'Harden the dual-zone DMZ with a First-Match ACL and evaluate BSI security and PKI controls.',
      },
      specs: [
        { label: { de: 'Fokus', en: 'Focus' }, value: 'Firewall ACL · PKI · BSI' },
      ],
    },
    {
      id: 'hs_sys_3',
      code: 'HS 3',
      company: 'RheinCloud Systems GmbH',
      title: {
        de: 'Datenbanken, SQL & 3. Normalform',
        en: 'Databases, SQL & 3rd Normal Form',
      },
      briefing: {
        de: 'Erstellen Sie eine prüfungsreife SQL-Auswertung auf dem Server-Bestand und prüfen Sie Datenmodellierung nach 3NF.',
        en: 'Write an exam-grade SQL query against the server inventory and verify 3NF relational modeling.',
      },
      specs: [
        { label: { de: 'Fokus', en: 'Focus' }, value: 'SQL JOIN / GROUP BY · 3NF' },
      ],
    },
    {
      id: 'hs_sys_4',
      code: 'HS 4',
      company: 'RheinCloud Systems GmbH',
      title: {
        de: 'Rechenzentrum, RAID, USV & Cloud-Betrieb',
        en: 'Data Center, RAID, UPS & Cloud Operations',
      },
      briefing: {
        de: 'Dimensionieren Sie Storage, Backup, USV-Autonomie und SLA-Verfügbarkeit für den 24/7-Produktionsbetrieb.',
        en: 'Dimension storage, backups, UPS autonomy, and SLA availability for 24/7 production operations.',
      },
      specs: [
        { label: { de: 'Fokus', en: 'Focus' }, value: 'RAID · USV · SLA · Hypervisor' },
      ],
    },
  ],

  quick: [
    {
      id: 'hs_quick_1',
      code: 'HS 1',
      company: 'IT-33 Diagnose-Szenario',
      title: {
        de: 'Netzwerk, Storage & Systemtechnik',
        en: 'Networking, Storage & Systems',
      },
      briefing: {
        de: 'Kompakter Praxis-Querschnitt aus Netzwerk, Rechenaufgaben und Systemadministration zur schnellen Standortbestimmung.',
        en: 'Compact cross-section of networking, quantitative math, and systems administration for rapid skill diagnostics.',
      },
      specs: [
        { label: { de: 'Dauer', en: 'Duration' }, value: '15 Min. Diagnose' },
        { label: { de: 'Umfang', en: 'Scope' }, value: 'AP1 & AP2 Kernmodule' },
      ],
    },
    {
      id: 'hs_quick_2',
      code: 'HS 2',
      company: 'IT-33 Diagnose-Szenario',
      title: {
        de: 'Security, Datenbanken & WiSo-Kompetenz',
        en: 'Security, Databases & Business/Law',
      },
      briefing: {
        de: 'Praxisnahe Kurzprüfung zu IT-Sicherheit, SQL/Datenbanken und wirtschaftlich-rechtlichen Grundlagen inkl. Kurzbegründung.',
        en: 'Practical check covering IT security, SQL/databases, and business/legal fundamentals including a short written justification.',
      },
      specs: [
        { label: { de: 'Skala', en: 'Scale' }, value: '100 IHK-Punkte' },
      ],
    },
  ],
};

/* ============================================================================
 * 2. AUTHENTISCHE IHK-RECHENAUFGABEN (FREIE ZAHLENEINGABE + RECHENWEG)
 * ============================================================================ */

export const EXAM_NUMERIC_TASKS: ExamNumericTaskSpec[] = [
  {
    id: 'num_ap1_transfer',
    examPart: 'AP1',
    moduleId: 'M2',
    lessonId: 'les_m2_bandwidth_units',
    title: {
      de: 'Datenübertragungszeit (Binärpräfix GiB)',
      en: 'Data Transfer Time (Binary Prefix GiB)',
    },
    prompt: {
      de: 'Ein Installations-Image mit genau 2 GiB Größe wird über eine netto mit 100 Mbit/s nutzbare Leitung übertragen. Berechnen Sie die Übertragungsdauer in Sekunden (auf 1 Nachkommastelle runden; 1 GiB = 1024³ Byte, 1 Mbit/s = 10⁶ Bit/s).',
      en: 'An installation image of exactly 2 GiB is transferred over a 100 Mbit/s net link. Calculate the transfer duration in seconds (round to 1 decimal place; 1 GiB = 1024³ bytes, 1 Mbit/s = 10⁶ bit/s).',
    },
    unit: 's',
    expectedValue: 171.8,
    tolerance: 0.6,
    decimalPlaces: 1,
    formulaHint: {
      de: 't = (Datenmenge in Bit) ÷ (Datenrate in Bit/s)',
      en: 't = (Data size in bits) ÷ (Data rate in bit/s)',
    },
    workedSteps: [
      {
        de: '1. GiB in Byte umrechnen: 2 × 1024 × 1024 × 1024 = 2.147.483.648 Byte',
        en: '1. Convert GiB to bytes: 2 × 1024³ = 2,147,483,648 bytes',
      },
      {
        de: '2. Byte in Bit (× 8): 2.147.483.648 × 8 = 17.179.869.184 Bit',
        en: '2. Convert bytes to bits (× 8): 17,179,869,184 bits',
      },
      {
        de: '3. Durch 100 Mbit/s (100.000.000 Bit/s) teilen: 17.179.869.184 ÷ 100.000.000 = 171,8 s',
        en: '3. Divide by 100,000,000 bit/s = 171.8 s',
      },
    ],
  },
  {
    id: 'num_ap1_procurement',
    examPart: 'AP1',
    moduleId: 'M8',
    lessonId: 'les_s1_bwl_procurement',
    title: {
      de: 'Bezugskalkulation für 20 Arbeitsplatz-PCs',
      en: 'Landed Cost Calculation for 20 Workstations',
    },
    prompt: {
      de: 'Ein Lieferant bietet 20 PCs zum Listenpreis von je 850,00 € netto an. Sie erhalten 10 % Mengenrabatt, ziehen bei sofortiger Zahlung 2 % Skonto ab und zahlen zusätzlich 186,00 € Versandkosten. Berechnen Sie den gesamten Bezugspreis (Einstandspreis) in Euro.',
      en: 'A vendor quotes 20 PCs at €850.00 list price each. You receive a 10% trade discount, deduct 2% cash discount (Skonto), and pay €186.00 freight. Calculate the total landed cost in EUR.',
    },
    unit: '€',
    expectedValue: 15180,
    tolerance: 1,
    decimalPlaces: 2,
    formulaHint: {
      de: 'Listenpreis − Rabatt = Zielpreis − Skonto = Barpreis + Bezugskosten = Bezugspreis',
      en: 'List price − trade discount = target price − cash discount = cash price + freight',
    },
    workedSteps: [
      {
        de: '1. Gesamt-Listenpreis: 20 × 850 € = 17.000 €',
        en: '1. Total list price: 20 × €850 = €17,000',
      },
      {
        de: '2. Minus 10 % Rabatt (−1.700 €) = 15.300 € Zieleinkaufspreis',
        en: '2. Minus 10% trade discount (−€1,700) = €15,300',
      },
      {
        de: '3. Minus 2 % Skonto auf 15.300 € (−306 €) = 14.994 € Bareinkaufspreis',
        en: '3. Minus 2% Skonto on €15,300 (−€306) = €14,994',
      },
      {
        de: '4. Plus 186 € Versand = 15.180 € Bezugspreis',
        en: '4. Plus €186 freight = €15,180 landed cost',
      },
    ],
  },
  {
    id: 'num_ap1_power_socket',
    examPart: 'AP1',
    moduleId: 'M2',
    lessonId: 'les_s0_electro_power_safety',
    title: {
      de: 'Maximale PC-Anzahl an einem 16-A-Stromkreis',
      en: 'Maximum PCs on a 16 A Circuit Breaker',
    },
    prompt: {
      de: 'Ein Büro-Stromkreis mit 230 V Netzspannung ist mit einem 16-A-Leitungsschutzschalter abgesichert. Jeder IT-Arbeitsplatz (PC + 2 Monitore) nimmt unter Vollast 320 W auf. Wie viele Arbeitsplätze dürfen maximal an diesem Stromkreis betrieben werden (ganze Zahl)?',
      en: 'An office 230 V circuit is protected by a 16 A breaker. Each IT workstation draws 320 W at peak load. What is the maximum whole number of workstations permitted on this circuit?',
    },
    unit: 'PCs',
    expectedValue: 11,
    tolerance: 0,
    decimalPlaces: 0,
    formulaHint: {
      de: 'P_max = U × I; Anzahl = ⌊P_max ÷ P_PC⌋ (immer abrunden!)',
      en: 'P_max = U × I; count = floor(P_max ÷ P_PC)',
    },
    workedSteps: [
      {
        de: '1. Maximalleistung des Stromkreises: P = 230 V × 16 A = 3.680 W',
        en: '1. Maximum circuit power: P = 230 V × 16 A = 3,680 W',
      },
      {
        de: '2. Durch Arbeitsplatz-Leistung teilen: 3.680 W ÷ 320 W = 11,5',
        en: '2. Divide by workstation draw: 3,680 W ÷ 320 W = 11.5',
      },
      {
        de: '3. Sicherheitshalber immer abrunden → maximal 11 Arbeitsplätze',
        en: '3. Always round down for safety → max 11 workstations',
      },
    ],
  },
  {
    id: 'num_ap1_switch_power',
    examPart: 'AP1',
    moduleId: 'M2',
    lessonId: 'les_s0_ergonomics_greenit',
    title: {
      de: 'Jährliche Stromkosten eines 24/7-Core-Switches',
      en: 'Annual Power Cost of a 24/7 Core Switch',
    },
    prompt: {
      de: 'Ein Core-Switch nimmt dauerhaft 50 W auf und läuft 24 Stunden am Tag an 365 Tagen im Jahr (8.760 h). Der Strompreis beträgt 0,35 €/kWh. Berechnen Sie die jährlichen Stromkosten in Euro (auf 2 Nachkommastellen).',
      en: 'A core switch draws 50 W continuously for 8,760 hours per year at €0.35/kWh. Calculate the annual electricity cost in EUR (2 decimals).',
    },
    unit: '€',
    expectedValue: 153.3,
    tolerance: 0.2,
    decimalPlaces: 2,
    formulaHint: {
      de: 'Kosten = (P [W] ÷ 1000) × 8.760 h × Strompreis [€/kWh]',
      en: 'Cost = (P [W] ÷ 1000) × 8,760 h × rate [€/kWh]',
    },
    workedSteps: [
      {
        de: '1. Leistung in kW: 50 W ÷ 1000 = 0,05 kW',
        en: '1. Convert watts to kW: 50 ÷ 1000 = 0.05 kW',
      },
      {
        de: '2. Jahresverbrauch: 0,05 kW × 8.760 h = 438 kWh',
        en: '2. Annual energy: 0.05 kW × 8,760 h = 438 kWh',
      },
      {
        de: '3. Stromkosten: 438 kWh × 0,35 €/kWh = 153,30 €',
        en: '3. Cost: 438 kWh × €0.35 = €153.30',
      },
    ],
  },
  {
    id: 'num_ap1_afa',
    examPart: 'AP1',
    moduleId: 'M8',
    lessonId: 'les_exp_it_economics_kpi',
    title: {
      de: 'Lineare Abschreibung (AfA) & Restbuchwert',
      en: 'Straight-Line Depreciation & Book Value',
    },
    prompt: {
      de: 'Ein neuer Abteilungsserver wird für 7.200 € netto angeschafft und über eine Nutzungsdauer von 3 Jahren linear abgeschrieben. Wie hoch ist der Restbuchwert nach genau 2 Jahren in Euro?',
      en: 'A departmental server costs €7,200 net and is depreciated linearly over 3 years. What is its remaining book value after exactly 2 years in EUR?',
    },
    unit: '€',
    expectedValue: 2400,
    tolerance: 0,
    decimalPlaces: 0,
    formulaHint: {
      de: 'AfA/Jahr = Anschaffung ÷ Nutzungsdauer; Restbuchwert = Anschaffung − (2 × AfA/Jahr)',
      en: 'Annual AfA = Cost ÷ Years; Remaining = Cost − (2 × Annual AfA)',
    },
    workedSteps: [
      {
        de: '1. Jährliche AfA: 7.200 € ÷ 3 Jahre = 2.400 €/Jahr',
        en: '1. Annual depreciation: €7,200 ÷ 3 = €2,400/yr',
      },
      {
        de: '2. Abschreibung nach 2 Jahren: 2 × 2.400 € = 4.800 €',
        en: '2. After 2 years: 2 × €2,400 = €4,800',
      },
      {
        de: '3. Restbuchwert: 7.200 € − 4.800 € = 2.400 €',
        en: '3. Remaining book value: €7,200 − €4,800 = €2,400',
      },
    ],
  },
  {
    id: 'num_ap2p1_raid5',
    examPart: 'AP2',
    moduleId: 'M5',
    lessonId: 'les_m5_raid_backup',
    title: {
      de: 'RAID-5 Nutzkapazität berechnen',
      en: 'Calculate RAID-5 Usable Capacity',
    },
    prompt: {
      de: 'Ein Storage-Array wird mit 6 identischen SAS-Festplatten zu je 4 TB im RAID-5-Verbund konfiguriert. Wie groß ist die nutzbare Brutto-Kapazität des Verbunds in TB?',
      en: 'A storage array uses 6 identical 4 TB SAS drives in RAID 5. What is the usable capacity of the array in TB?',
    },
    unit: 'TB',
    expectedValue: 20,
    tolerance: 0,
    decimalPlaces: 0,
    formulaHint: {
      de: 'RAID 5 Nutzkapazität = (n − 1) × Plattengröße (1 Platte für Parität)',
      en: 'RAID 5 usable = (n − 1) × drive size (1 drive parity)',
    },
    workedSteps: [
      {
        de: '1. Formel RAID 5: (Anzahl Platten − 1) × Einzelkapazität',
        en: '1. RAID 5 formula: (n − 1) × drive capacity',
      },
      {
        de: '2. Einsetzen: (6 − 1) × 4 TB = 5 × 4 TB = 20 TB',
        en: '2. Compute: (6 − 1) × 4 TB = 20 TB',
      },
    ],
  },
  {
    id: 'num_ap2p1_raid10',
    examPart: 'AP2',
    moduleId: 'M5',
    lessonId: 'les_m5_raid_backup',
    title: {
      de: 'RAID-10 Nutzkapazität für Datenbank-Cluster',
      en: 'RAID-10 Usable Capacity for Database Cluster',
    },
    prompt: {
      de: 'Für einen hochperformanten Datenbankserver werden 8 NVMe-SSDs mit je 3 TB im RAID 10 zusammengeschaltet. Welche nutzbare Kapazität steht in TB zur Verfügung?',
      en: 'A high-IOPS database server combines 8 NVMe SSDs of 3 TB each in RAID 10. What usable capacity is available in TB?',
    },
    unit: 'TB',
    expectedValue: 12,
    tolerance: 0,
    decimalPlaces: 0,
    formulaHint: {
      de: 'RAID 10 Nutzkapazität = (n ÷ 2) × Plattengröße (50 % Spiegelung)',
      en: 'RAID 10 usable = (n ÷ 2) × drive size (50% mirroring)',
    },
    workedSteps: [
      {
        de: '1. Im RAID 10 wird exakt die Hälfte der Gesamtkapazität für Spiegelung benötigt.',
        en: '1. RAID 10 dedicates exactly half of raw capacity to mirroring.',
      },
      {
        de: '2. (8 ÷ 2) × 3 TB = 4 × 3 TB = 12 TB',
        en: '2. (8 ÷ 2) × 3 TB = 12 TB',
      },
    ],
  },
  {
    id: 'num_ap2p1_ups',
    examPart: 'AP2',
    moduleId: 'M5',
    lessonId: 'les_exp_san_ups_datacenter',
    title: {
      de: 'USV-Autonomiezeit bei Server-Last',
      en: 'UPS Autonomy Runtime Under Server Load',
    },
    prompt: {
      de: 'Eine Online-USV verfügt über eine Batteriekapazität von 2.400 Wh und einen Wechselrichter-Wirkungsgrad von η = 0,85 (85 %). Die angeschlossenen Server ziehen konstant 1.200 W Wirkleistung. Wie viele Minuten überbrückt die USV einen Stromausfall?',
      en: 'An online UPS has 2,400 Wh battery energy and an inverter efficiency of 0.85 (85%). Connected servers draw a steady 1,200 W. How many minutes can the UPS bridge an outage?',
    },
    unit: 'Min.',
    expectedValue: 102,
    tolerance: 0.5,
    decimalPlaces: 0,
    formulaHint: {
      de: 't [h] = (Batterie [Wh] × η) ÷ Last [W]; dann × 60 für Minuten',
      en: 't [h] = (Battery [Wh] × η) ÷ Load [W]; multiply by 60 for minutes',
    },
    workedSteps: [
      {
        de: '1. Nutzbare Energie: 2.400 Wh × 0,85 = 2.040 Wh',
        en: '1. Usable battery energy: 2,400 Wh × 0.85 = 2,040 Wh',
      },
      {
        de: '2. Laufzeit in Stunden: 2.040 Wh ÷ 1.200 W = 1,7 h',
        en: '2. Runtime in hours: 2,040 ÷ 1,200 = 1.7 h',
      },
      {
        de: '3. Umrechnung in Minuten: 1,7 × 60 = 102 Minuten',
        en: '3. Convert to minutes: 1.7 × 60 = 102 minutes',
      },
    ],
  },
  {
    id: 'num_ap2p1_backup',
    examPart: 'AP2',
    moduleId: 'M5',
    lessonId: 'les_m5_raid_backup',
    title: {
      de: 'Wöchentliches Speichervolumen (Inkrementelles Backup)',
      en: 'Weekly Storage Volume (Incremental Backup)',
    },
    prompt: {
      de: 'Sonntags wird eine Vollsicherung über 1.200 GB erstellt. Von Montag bis Samstag (6 Tage) läuft jeweils eine inkrementelle Sicherung mit durchschnittlich 85 GB geänderten Daten pro Tag. Wie viel Speicherplatz (in GB) wird für diese komplette Woche benötigt?',
      en: 'A 1,200 GB full backup runs on Sunday, followed by 6 daily incremental backups (Mon–Sat) averaging 85 GB changed data per day. How many GB are required for the full week?',
    },
    unit: 'GB',
    expectedValue: 1710,
    tolerance: 0,
    decimalPlaces: 0,
    formulaHint: {
      de: 'Gesamt = Vollbackup + (Anzahl Tage × tägliches Delta)',
      en: 'Total = Full backup + (days × daily delta)',
    },
    workedSteps: [
      {
        de: '1. Inkrementelle Sicherungen sichern nur Änderungen seit dem Vortag: 6 × 85 GB = 510 GB',
        en: '1. Incremental runs capture only daily deltas: 6 × 85 GB = 510 GB',
      },
      {
        de: '2. Plus Vollsicherung: 1.200 GB + 510 GB = 1.710 GB',
        en: '2. Plus full backup: 1,200 + 510 = 1,710 GB',
      },
    ],
  },
  {
    id: 'num_ap2p1_subnet_hosts',
    examPart: 'AP1/AP2',
    moduleId: 'M1',
    lessonId: 'les_m1_vlsm_ipv6',
    title: {
      de: 'Nutzbare Host-Adressen in einem /26-Subnetz',
      en: 'Usable Host Addresses in a /26 Subnet',
    },
    prompt: {
      de: 'Für das neue Entwicklungs-VLAN wurde das IPv4-Subnetz 10.40.12.0/26 zugewiesen. Wie viele nutzbare Host-IP-Adressen (ohne Netz-ID und Broadcast) stehen in diesem Subnetz zur Verfügung?',
      en: 'The engineering VLAN is assigned IPv4 subnet 10.40.12.0/26. How many usable host IP addresses (excluding network ID and broadcast) are available?',
    },
    unit: 'Hosts',
    expectedValue: 62,
    tolerance: 0,
    decimalPlaces: 0,
    formulaHint: {
      de: 'Host-Bits h = 32 − Präfix; nutzbare Hosts = 2^h − 2',
      en: 'Host bits h = 32 − prefix; usable hosts = 2^h − 2',
    },
    workedSteps: [
      {
        de: '1. Host-Bits bestimmen: 32 − 26 = 6 Host-Bits',
        en: '1. Host bits: 32 − 26 = 6',
      },
      {
        de: '2. Adressraum: 2⁶ = 64 Adressen gesamt',
        en: '2. Total addresses: 2⁶ = 64',
      },
      {
        de: '3. Abzüglich Netz-ID und Broadcast: 64 − 2 = 62 nutzbare Hosts',
        en: '3. Subtract network ID & broadcast: 64 − 2 = 62 usable hosts',
      },
    ],
  },
  {
    id: 'num_ap2p1_pue',
    examPart: 'AP2',
    moduleId: 'M5',
    lessonId: 'les_exp_san_ups_datacenter',
    title: {
      de: 'PUE-Kennzahl (Power Usage Effectiveness) berechnen',
      en: 'Calculate Data Center PUE Ratio',
    },
    prompt: {
      de: 'Ein Rechenzentrum benötigt inklusive Kühlung, USV-Verlusten und Beleuchtung eine Gesamtleistung von 540 kW. Davon entfallen 400 kW direkt auf die IT-Systeme (Server, Storage, Switches). Berechnen Sie den PUE-Wert (2 Nachkommastellen).',
      en: 'A data center consumes 540 kW total power (including cooling and UPS losses), of which 400 kW powers IT equipment directly. Calculate the PUE value (2 decimals).',
    },
    unit: 'PUE',
    expectedValue: 1.35,
    tolerance: 0.02,
    decimalPlaces: 2,
    formulaHint: {
      de: 'PUE = Gesamtenergie Rechenzentrum ÷ Energie der IT-Ausrüstung',
      en: 'PUE = Total Facility Power ÷ IT Equipment Power',
    },
    workedSteps: [
      {
        de: '1. Formel: PUE = P_gesamt ÷ P_IT',
        en: '1. Formula: PUE = Total ÷ IT',
      },
      {
        de: '2. Einsetzen: 540 kW ÷ 400 kW = 1,35 (sehr guter Wert unter 1,4)',
        en: '2. Compute: 540 ÷ 400 = 1.35',
      },
    ],
  },
  {
    id: 'num_ap2p2_sla',
    examPart: 'AP2',
    moduleId: 'M8',
    lessonId: 'les_s3_itil_monitoring',
    title: {
      de: 'Maximal zulässige SLA-Ausfallzeit pro Jahr',
      en: 'Maximum Allowed Annual SLA Downtime',
    },
    prompt: {
      de: 'Für das Patientenportal wird ein SLA mit einer Jahresverfügbarkeit von 99,9 % bei 24/7-Betrieb (8.760 Stunden/Jahr) vertraglich zugesichert. Wie viele Minuten darf das System pro Jahr maximal ungeplant ausfallen (1 Nachkommastelle)?',
      en: 'A portal SLA guarantees 99.9% annual availability on a 24/7 basis (8,760 hours/year). What is the maximum permitted unplanned downtime in minutes per year (1 decimal)?',
    },
    unit: 'Min.',
    expectedValue: 525.6,
    tolerance: 1.0,
    decimalPlaces: 1,
    formulaHint: {
      de: 'Ausfallzeit [Min.] = 8.760 h × (1 − Verfügbarkeit) × 60',
      en: 'Downtime [min] = 8,760 h × (1 − availability) × 60',
    },
    workedSteps: [
      {
        de: '1. Erlaubte Ausfallquote: 100 % − 99,9 % = 0,1 % = 0,001',
        en: '1. Allowed downtime ratio: 100% − 99.9% = 0.001',
      },
      {
        de: '2. Ausfallstunden pro Jahr: 8.760 h × 0,001 = 8,76 h',
        en: '2. Downtime hours: 8,760 × 0.001 = 8.76 h',
      },
      {
        de: '3. Umrechnung in Minuten: 8,76 × 60 = 525,6 Minuten',
        en: '3. Convert to minutes: 8.76 × 60 = 525.6 minutes',
      },
    ],
  },
  {
    id: 'num_ap2p2_mss',
    examPart: 'AP2',
    moduleId: 'M1',
    lessonId: 'les_m1_osi_tcp',
    title: {
      de: 'Maximale TCP-Nutzlast (MSS) im Ethernet-Frame',
      en: 'Maximum TCP Segment Size (MSS) Over Ethernet',
    },
    prompt: {
      de: 'Ein Standard-Ethernet-Frame hat eine MTU von 1.500 Byte. Ein IPv4-Header ohne Optionen belegt 20 Byte, der Standard-TCP-Header ebenfalls 20 Byte. Wie groß ist die maximale TCP-Nutzlast (MSS) in Byte?',
      en: 'Standard Ethernet uses an MTU of 1,500 bytes. An IPv4 header without options is 20 bytes and a standard TCP header is 20 bytes. What is the Maximum Segment Size (MSS) in bytes?',
    },
    unit: 'Byte',
    expectedValue: 1460,
    tolerance: 0,
    decimalPlaces: 0,
    formulaHint: {
      de: 'MSS = MTU − IPv4-Header (20 B) − TCP-Header (20 B)',
      en: 'MSS = MTU − IPv4 Header (20 B) − TCP Header (20 B)',
    },
    workedSteps: [
      {
        de: '1. Abzug der Protokoll-Header von der MTU: 1.500 − 20 (IPv4) − 20 (TCP) = 1.460 Byte',
        en: '1. Subtract protocol headers from MTU: 1,500 − 20 − 20 = 1,460 bytes',
      },
    ],
  },
  {
    id: 'num_ap2p2_siem',
    examPart: 'AP2',
    moduleId: 'M6',
    lessonId: 'les_s3_itil_monitoring',
    title: {
      de: 'Tägliches SIEM-Log-Speichervolumen',
      en: 'Daily SIEM Log Storage Volume',
    },
    prompt: {
      de: 'Das SIEM-System erfasst durchschnittlich 500 Sicherheits-Events pro Sekunde mit einer mittleren Eventgröße von 400 Byte. Wie viele GB (dezimal, 1 GB = 10⁹ Byte) an Roh-Logs fallen an einem kompletten Tag (86.400 Sekunden) an (2 Nachkommastellen)?',
      en: 'The SIEM ingests an average of 500 security events/sec at 400 bytes per event. How many GB (decimal, 1 GB = 10⁹ bytes) of raw logs accumulate in one full day (86,400 s)?',
    },
    unit: 'GB',
    expectedValue: 17.28,
    tolerance: 0.2,
    decimalPlaces: 2,
    formulaHint: {
      de: 'Volumen [GB] = (Events/s × Byte/Event × 86.400 s) ÷ 10⁹',
      en: 'Volume [GB] = (events/s × bytes/event × 86,400 s) ÷ 10⁹',
    },
    workedSteps: [
      {
        de: '1. Datenrate pro Sekunde: 500 × 400 Byte = 200.000 Byte/s',
        en: '1. Rate per second: 500 × 400 B = 200,000 B/s',
      },
      {
        de: '2. Tagesvolumen in Byte: 200.000 × 86.400 s = 17.280.000.000 Byte',
        en: '2. Daily bytes: 200,000 × 86,400 = 17,280,000,000 B',
      },
      {
        de: '3. In GB (÷ 10⁹): 17,28 GB pro Tag',
        en: '3. In decimal GB (÷ 10⁹): 17.28 GB/day',
      },
    ],
  },
  {
    id: 'num_wiso_amort',
    examPart: 'AP2',
    moduleId: 'M8',
    lessonId: 'les_exp_it_economics_kpi',
    title: {
      de: 'Statische Amortisationsdauer einer Green-IT-Investition',
      en: 'Payback Period of a Green-IT Investment',
    },
    prompt: {
      de: 'Die Modernisierung der Serverkühlung erfordert eine einmalige Investition von 18.000 €. Dadurch sinken die jährlichen Strom- und Wartungskosten um genau 4.500 €. Nach wie vielen Jahren hat sich die Investition statisch amortisiert?',
      en: 'Upgrading server cooling requires a €18,000 upfront investment and saves €4,500 per year in energy and maintenance. What is the static payback period in years?',
    },
    unit: 'Jahre',
    expectedValue: 4,
    tolerance: 0.1,
    decimalPlaces: 1,
    formulaHint: {
      de: 'Amortisationsdauer = Anschaffungskosten ÷ jährliche Einsparung',
      en: 'Payback Period = Capital Cost ÷ Annual Savings',
    },
    workedSteps: [
      {
        de: '1. 18.000 € ÷ 4.500 €/Jahr = 4,0 Jahre',
        en: '1. €18,000 ÷ €4,500/yr = 4.0 years',
      },
    ],
  },
  {
    id: 'num_wiso_breakeven',
    examPart: 'AP2',
    moduleId: 'M8',
    lessonId: 'les_exp_it_economics_kpi',
    title: {
      de: 'Break-Even-Point (Gewinnschwelle) berechnen',
      en: 'Calculate Break-Even Quantity',
    },
    prompt: {
      de: 'Ein IT-Dienstleister entwickelt ein eigenes Monitoring-Modul. Die jährlichen Fixkosten betragen 24.000 €. Eine Kundenlizenz wird für 120 € verkauft, die variablen Kosten pro Lizenz liegen bei 70 €. Ab wie vielen verkauften Lizenzen ist die Gewinnschwelle (Break-Even) erreicht?',
      en: 'An IT provider incurs €24,000/yr fixed costs for a monitoring add-on sold at €120 per license with €70 variable cost each. How many licenses must be sold to reach break-even?',
    },
    unit: 'Lizenzen',
    expectedValue: 480,
    tolerance: 0,
    decimalPlaces: 0,
    formulaHint: {
      de: 'Break-Even-Menge = Fixkosten ÷ (Verkaufspreis − variable Stückkosten)',
      en: 'Break-Even = Fixed Costs ÷ (Price − Variable Cost per Unit)',
    },
    workedSteps: [
      {
        de: '1. Stückdeckungsbeitrag: 120 € − 70 € = 50 € pro Lizenz',
        en: '1. Contribution margin: €120 − €70 = €50 per license',
      },
      {
        de: '2. Break-Even-Menge: 24.000 € ÷ 50 € = 480 Lizenzen',
        en: '2. Break-even quantity: €24,000 ÷ €50 = 480 licenses',
      },
    ],
  },
  {
    id: 'num_wiso_kalk',
    examPart: 'AP2',
    moduleId: 'M8',
    lessonId: 'les_s1_bwl_procurement',
    title: {
      de: 'Angebotskalkulation mit Rabatt, Skonto & Versand',
      en: 'Vendor Quote Calculation with Discounts & Freight',
    },
    prompt: {
      de: 'Für einen Firewall-Cluster liegt ein Angebot über 10.000 € Listenpreis vor. Der Hersteller gewährt 15 % Rabatt und 2 % Skonto. Zusätzlich fallen 170 € Versand- und Versicherungskosten an. Berechnen Sie den finalen Bezugspreis in Euro.',
      en: 'A firewall cluster quote lists €10,000 with 15% trade discount, 2% cash discount, plus €170 freight. Calculate the final landed cost in EUR.',
    },
    unit: '€',
    expectedValue: 8500,
    tolerance: 1,
    decimalPlaces: 2,
    formulaHint: {
      de: 'Listenpreis − 15 % Rabatt → − 2 % Skonto (vom Zielpreis!) → + Versand',
      en: 'List − 15% discount → − 2% Skonto → + freight',
    },
    workedSteps: [
      {
        de: '1. Zielpreis: 10.000 € − 1.500 € (15 %) = 8.500 €',
        en: '1. Target price: €10,000 − €1,500 = €8,500',
      },
      {
        de: '2. Barpreis: 8.500 € − 170 € (2 % von 8.500 €) = 8.330 €',
        en: '2. Cash price: €8,500 − €170 (2% of €8,500) = €8,330',
      },
      {
        de: '3. Bezugspreis: 8.330 € + 170 € Versand = 8.500 €',
        en: '3. Landed cost: €8,330 + €170 = €8,500',
      },
    ],
  },
];

/* ============================================================================
 * 3. AUTHENTISCHE IHK-KURZTEXTAUFGABEN (OPERATOREN + SCHLAGWORT-RUBRIK)
 * ============================================================================ */

export const EXAM_SHORT_TEXT_TASKS: ExamShortTextTaskSpec[] = [
  {
    id: 'txt_ap1_specs',
    examPart: 'AP1',
    moduleId: 'M8',
    lessonId: 'les_s1_contracts_specs',
    operator: { de: 'Grenzen Sie ab', en: 'Distinguish' },
    title: {
      de: 'Lastenheft vs. Pflichtenheft (Wer erstellt was?)',
      en: 'Requirements Spec (Lastenheft) vs. Functional Spec (Pflichtenheft)',
    },
    prompt: {
      de: 'Grenzen Sie Lastenheft und Pflichtenheft eindeutig voneinander ab: Wer erstellt jeweils das Dokument, und welche Leitfrage („Was & Wofür“ vs. „Wie & Womit“) beantwortet es?',
      en: 'Clearly distinguish Lastenheft and Pflichtenheft: who authors each document, and which core question ("What & Why" vs. "How & With What") does each answer?',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Lastenheft durch Auftraggeber / Kunde', en: 'Lastenheft authored by client/customer' },
        keywords: ['auftraggeber', 'kunde', 'kundin', 'client', 'customer', 'fachabteilung'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Lastenheft beschreibt WAS & WOFÜR (Anforderungen)', en: 'Lastenheft defines WHAT & WHY (requirements)' },
        keywords: ['was', 'wofür', 'wofuer', 'anforderung', 'ziel', 'what', 'why', 'requirement'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Pflichtenheft durch Auftragnehmer / IT-Dienstleister', en: 'Pflichtenheft authored by contractor/vendor' },
        keywords: ['auftragnehmer', 'dienstleister', 'hersteller', 'umsetzer', 'contractor', 'vendor', 'provider'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Pflichtenheft beschreibt WIE & WOMIT (technische Umsetzung)', en: 'Pflichtenheft defines HOW (technical solution)' },
        keywords: ['wie', 'womit', 'umsetzung', 'realisierung', 'technisch', 'lösung', 'loesung', 'how', 'implementation'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Das Lastenheft wird vom Auftraggeber (Kunden) erstellt und beschreibt fachlich, WAS und WOFÜR gelöst werden soll (Gesamtheit der Anforderungen und Ziele). Das Pflichtenheft wird daraufhin vom Auftragnehmer (IT-Dienstleister) verfasst und legt verbindlich fest, WIE und WOMIT die Anforderungen technisch umgesetzt werden.',
      en: 'The Lastenheft is authored by the client and specifies WHAT must be achieved and WHY (business requirements). The Pflichtenheft is created by the contractor and specifies HOW and WITH WHAT technology those requirements will be implemented.',
    },
  },
  {
    id: 'txt_ap1_dsgvo',
    examPart: 'AP1',
    moduleId: 'M6',
    lessonId: 'les_s1_dsgvo_cia',
    operator: { de: 'Nennen & erläutern Sie', en: 'Name & Explain' },
    title: {
      de: 'DSGVO-Schutzmaßnahmen (TOMs) & Auftragsverarbeitung (AVV)',
      en: 'GDPR Safeguards (TOMs) & Data Processing Agreement (AVV)',
    },
    prompt: {
      de: 'Die neue Abteilung nutzt einen externen Cloud-Dienstleister für Kundendaten. Nennen Sie den rechtlich zwingenden Vertrag nach Art. 28 DSGVO sowie drei konkrete technische/organisatorische Maßnahmen (TOMs) nach Art. 32 DSGVO.',
      en: 'The new department uses an external cloud provider for customer data. Name the mandatory contract under GDPR Art. 28 and three concrete technical/organizational measures (TOMs) under Art. 32.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'AVV / Auftragsverarbeitungsvertrag genannt', en: 'AVV / Data Processing Agreement named' },
        keywords: ['avv', 'auftragsverarbeitung', 'art. 28', 'art 28', 'dpa', 'data processing agreement'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Verschlüsselung / Pseudonymisierung', en: 'Encryption / Pseudonymization' },
        keywords: ['verschlüssel', 'verschluessel', 'tls', 'aes', 'pseudonym', 'encrypt'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Zutritts- / Zugangs- / Zugriffskontrolle (Rechte / MFA)', en: 'Access control / MFA / RBAC' },
        keywords: ['zugriff', 'zugang', 'zutritt', 'berechtigung', 'rbac', 'mfa', '2fa', 'passwort', 'access control'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Verfügbarkeit / Backup / Protokollierung', en: 'Availability / Backups / Logging' },
        keywords: ['backup', 'sicherung', 'verfügbar', 'verfuegbar', 'wiederherstell', 'protokoll', 'logging', 'audit', 'availab'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Nach Art. 28 DSGVO muss vorab ein Auftragsverarbeitungsvertrag (AVV) geschlossen werden. Konkrete TOMs nach Art. 32 DSGVO sind u. a.: 1) Transport- und Speicherverschlüsselung (TLS 1.3 / AES-256) bzw. Pseudonymisierung, 2) strenge Zugriffskontrolle nach Least-Privilege (RBAC + MFA), 3) regelmäßige verschlüsselte Backups zur Sicherung der Verfügbarkeit und Belastbarkeit sowie lückenlose Protokollierung.',
      en: 'Under GDPR Art. 28, a Data Processing Agreement (AVV/DPA) is mandatory. Concrete TOMs under Art. 32 include: 1) Encryption in transit and at rest (TLS 1.3/AES-256) or pseudonymization, 2) Least-privilege access control (RBAC + MFA), and 3) Regular encrypted backups plus audit logging to ensure availability and resilience.',
    },
  },
  {
    id: 'txt_ap1_dhcp',
    examPart: 'AP1',
    moduleId: 'M1',
    lessonId: 'les_s1_ipv4_dhcp_dns',
    operator: { de: 'Erläutern Sie', en: 'Explain' },
    title: {
      de: 'Ablauf der automatischen IP-Vergabe (DHCP DORA)',
      en: 'DHCP Lease Acquisition (DORA Process)',
    },
    prompt: {
      de: 'Erläutern Sie die vier Schritte des DHCP-DORA-Verfahrens in der richtigen Reihenfolge und nennen Sie zwei wichtige Netzparameter, die neben der IPv4-Adresse typischerweise übergeben werden.',
      en: 'Explain the four steps of the DHCP DORA process in order and name two key network parameters typically distributed alongside the IPv4 address.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Discover (Client sucht per Broadcast)', en: 'Discover (Client broadcasts)' },
        keywords: ['discover', 'broadcast'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Offer (Server macht IP-Angebot)', en: 'Offer (Server offers IP)' },
        keywords: ['offer', 'angebot'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Request & Acknowledge (ACK — Bestätigung + Lease)', en: 'Request & Acknowledge (ACK + Lease)' },
        keywords: ['request', 'ack', 'acknowledge', 'bestätig', 'bestaetig', 'lease'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Zusatzparameter (Subnetzmaske, Gateway, DNS)', en: 'Extra options (Subnet mask, Gateway, DNS)' },
        keywords: ['subnetz', 'maske', 'gateway', 'dns', 'router', 'subnet'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: '1) DHCP Discover: Der Client sendet einen Broadcast ins LAN, um einen DHCP-Server zu finden. 2) DHCP Offer: Der Server bietet eine freie IP-Adresse an. 3) DHCP Request: Der Client fordert die angebotene IP verbindlich an. 4) DHCP Acknowledge (ACK): Der Server bestätigt die Zuweisung inklusive Lease-Time. Typische Zusatzparameter sind Subnetzmaske, Standard-Gateway und DNS-Server.',
      en: '1) Discover (client broadcast), 2) Offer (server proposes an IP), 3) Request (client formally requests the offered IP), 4) Acknowledge/ACK (server confirms lease). Typical additional options include subnet mask, default gateway, and DNS servers.',
    },
  },
  {
    id: 'txt_ap2p1_vlan',
    examPart: 'AP2',
    moduleId: 'M1',
    lessonId: 'les_s2_vlan_routing_wlan',
    operator: { de: 'Begründen & erläutern Sie', en: 'Justify & Explain' },
    title: {
      de: 'VLAN-Segmentierung, IEEE 802.1Q Trunk & Inter-VLAN-Routing',
      en: 'VLAN Segmentation, IEEE 802.1Q Trunk & Inter-VLAN Routing',
    },
    prompt: {
      de: 'Begründen Sie zwei wesentliche Vorteile von VLANs im Unternehmensnetz und erläutern Sie, wie mehrere VLANs über eine einzelne Switch-zu-Switch-Leitung transportiert werden (inkl. Standard und Routing-Voraussetzung).',
      en: 'Justify two key advantages of VLANs in an enterprise network and explain how multiple VLANs traverse a single switch-to-switch uplink (including standard and routing requirement).',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Sicherheit / logische Trennung von Abteilungen', en: 'Security / logical isolation' },
        keywords: ['sicherheit', 'trennung', 'isolier', 'segment', 'security', 'isolat'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Kleinere Broadcast-Domänen / weniger Netzlast', en: 'Smaller broadcast domains / reduced load' },
        keywords: ['broadcast', 'domäne', 'domaene', 'last', 'traffic', 'domain'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Trunk-Port mit IEEE 802.1Q Tagging (VLAN-ID im Frame)', en: 'Trunk port with IEEE 802.1Q tagging' },
        keywords: ['802.1q', 'trunk', 'tag', 'tagged', 'vlan-id'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Layer-3-Komponente (Router / L3-Switch) für Inter-VLAN-Kommunikation', en: 'Layer-3 device (Router / L3-Switch) for inter-VLAN routing' },
        keywords: ['router', 'layer 3', 'layer-3', 'l3-switch', 'inter-vlan', 'routing', 'firewall'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'VLANs erhöhen die Sicherheit durch logische Trennung sensibler Bereiche (z. B. Buchhaltung vs. Gäste-WLAN) und verkleinern Broadcast-Domänen, was die Netzwerklast senkt. Über eine einzelne Switch-zu-Switch-Verbindung werden mehrere VLANs mittels Trunk-Port nach IEEE 802.1Q übertragen, indem jeder Ethernet-Frame ein 4-Byte-VLAN-Tag erhält. Kommunikation zwischen verschiedenen VLANs erfordert zwingend eine Layer-3-Instanz (Router, L3-Switch oder Firewall).',
      en: 'VLANs improve security via logical isolation and shrink broadcast domains to cut unnecessary traffic. Multiple VLANs traverse a single uplink via an IEEE 802.1Q trunk port that inserts a 4-byte VLAN tag into frames. Traffic between VLANs requires a Layer-3 device (router, L3 switch, or firewall).',
    },
  },
  {
    id: 'txt_ap2p1_backup_321',
    examPart: 'AP2',
    moduleId: 'M5',
    lessonId: 'les_m5_raid_backup',
    operator: { de: 'Begründen & erklären Sie', en: 'Justify & Explain' },
    title: {
      de: 'Warum RAID kein Backup ist & 3-2-1-1-0-Regel (RPO/RTO)',
      en: 'Why RAID Is Not a Backup & 3-2-1-1-0 Rule (RPO/RTO)',
    },
    prompt: {
      de: 'Ein Kollege meint, RAID 6 mache Backups überflüssig. Widerlegen Sie diese Aussage fachlich, erklären Sie die moderne 3-2-1-1-0-Backup-Regel und grenzen Sie RPO von RTO ab.',
      en: 'A colleague claims RAID 6 eliminates the need for backups. Refute this technically, explain the modern 3-2-1-1-0 backup rule, and distinguish RPO from RTO.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'RAID schützt nicht vor Ransomware / Löschung / Brand (nur Plattenausfall)', en: 'RAID does not protect against ransomware/deletion/fire' },
        keywords: ['ransomware', 'lösch', 'loesch', 'verschlüssel', 'verschluessel', 'brand', 'fehler', 'verfügbarkeit', 'verfuegbarkeit', 'delete'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: '3 Kopien, 2 Medientypen, 1 Offsite', en: '3 copies, 2 media types, 1 offsite' },
        keywords: ['3 kopien', 'drei kopien', '2 medien', 'zwei medien', 'offsite', 'ausser haus', 'außer haus', 'extern', '3 copies'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: '1 Offline/Immutable (Air-Gap) + 0 Fehler (Restore-Test)', en: '1 Offline/Immutable + 0 restore errors' },
        keywords: ['immutable', 'offline', 'air-gap', 'airgap', 'unveränder', 'unveraender', 'restore', 'wiederherstell', '0 fehler', 'getestet'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'RPO (max. Datenverlust) vs. RTO (max. Wiederanlaufzeit)', en: 'RPO (max data loss) vs. RTO (max recovery time)' },
        keywords: ['rpo', 'rto', 'datenverlust', 'ausfallzeit', 'wiederanlauf', 'data loss', 'recovery time'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'RAID erhöht nur die Ausfallsicherheit bei Festplattendefekten; versehentliches Löschen, Softwarefehler, Brand oder Ransomware-Verschlüsselung werden sofort auf alle Platten gespiegelt. Die 3-2-1-1-0-Regel fordert: 3 Datenkopien auf 2 unterschiedlichen Medientypen, davon 1 Kopie extern (Offsite), 1 Kopie unveränderlich/offline (Immutable/Air-Gap gegen Ransomware) und 0 Fehler bei regelmäßigen Restore-Tests. RPO bezeichnet den maximal tolerierbaren Datenverlust (Zeitraum seit letztem Backup), RTO die maximal zulässige Wiederherstellungszeit bis zum Weiterbetrieb.',
      en: 'RAID only protects against drive failure; deletions, corruption, fire, or ransomware replicate immediately. 3-2-1-1-0 requires 3 copies, 2 media types, 1 offsite, 1 immutable/offline (air-gapped), and 0 errors in verified restore tests. RPO is maximum acceptable data loss; RTO is maximum acceptable recovery time.',
    },
  },
  {
    id: 'txt_ap2p1_virt_container',
    examPart: 'AP2',
    moduleId: 'M4',
    lessonId: 'les_m4_virtualization_containers',
    operator: { de: 'Vergleichen Sie', en: 'Compare' },
    title: {
      de: 'Typ-1-Hypervisor (VMs) vs. Container (Docker)',
      en: 'Type-1 Hypervisor (VMs) vs. Containers (Docker)',
    },
    prompt: {
      de: 'Vergleichen Sie klassische virtuelle Maschinen (Typ-1-Hypervisor) mit Containern hinsichtlich Kernel-Nutzung, Ressourcenbedarf/Startzeit und Isolationsniveau und nennen Sie je einen passenden Einsatzzweck.',
      en: 'Compare Type-1 Hypervisor VMs against containers in terms of kernel sharing, resource footprint/startup speed, and isolation level, naming one suitable use case for each.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'VM hat eigenes Gast-OS / eigenen Kernel; Container teilt Host-Kernel', en: 'VM has full guest OS/kernel; container shares host kernel' },
        keywords: ['kernel', 'gast-os', 'gastbetriebssystem', 'host-kernel', 'eigenes betriebssystem', 'guest os'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Container leichtgewichtiger / sekundenschneller Start / weniger RAM', en: 'Containers are lighter, faster startup, lower RAM overhead' },
        keywords: ['leicht', 'schnell', 'ressourcen', 'ram', 'sekunden', 'overhead', 'lightweight', 'fast'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'VM bietet stärkere Isolation (auch Windows + Linux gemischt möglich)', en: 'VM provides stronger isolation & mixed OS support' },
        keywords: ['isolat', 'sicher', 'windows', 'gemischt', 'mandanten', 'stronger'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Konkreter Einsatzzweck (z. B. Microservices vs. Active Directory / Legacy)', en: 'Concrete use case (e.g. microservices vs. AD/legacy)' },
        keywords: ['microservice', 'ci/cd', 'webapp', 'active directory', 'legacy', 'erp', 'windows server', 'skalier'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Jede VM auf einem Typ-1-Hypervisor (z. B. ESXi/KVM) führt ein eigenes vollständiges Gastbetriebssystem samt eigenem Kernel aus. Das bietet sehr starke Sicherheitsisolation und erlaubt gemischte Betriebssysteme (z. B. Windows Server AD neben Linux), verbraucht aber mehr RAM und startet langsamer. Container (z. B. Docker) teilen sich den Host-Kernel, starten in Sekunden mit minimalem Overhead und eignen sich ideal für skalierbare Microservices und Web-APIs.',
      en: 'VMs on a Type-1 hypervisor run a full guest OS and kernel, providing stronger isolation and mixed OS support (e.g., Windows AD + Linux) at higher RAM/boot overhead. Containers share the host kernel, launch in seconds with minimal overhead, and excel for scalable microservices and CI/CD workloads.',
    },
  },
  {
    id: 'txt_ap2p2_dmz',
    examPart: 'AP2',
    moduleId: 'M6',
    lessonId: 'les_m6_firewall_dmz',
    operator: { de: 'Erläutern & begründen Sie', en: 'Explain & Justify' },
    title: {
      de: 'Zweistufige DMZ & Sicherheitsprinzipien (Implicit Deny / Least Privilege)',
      en: 'Dual-Zone DMZ & Firewall Principles (Implicit Deny / Least Privilege)',
    },
    prompt: {
      de: 'Erläutern Sie den Aufbau einer zweistufigen DMZ für einen Webshop und begründen Sie, warum eine Datenbank nicht in der DMZ stehen darf sowie was „Implicit Deny“ (Whitelist-Prinzip) bedeutet.',
      en: 'Explain the architecture of a dual-zone DMZ for a webshop, justify why the database must not reside in the DMZ, and explain "Implicit Deny" (whitelisting).',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Zwei Firewalls / Pufferzone zwischen Internet und internem LAN', en: 'Two firewalls / buffer zone between Internet and LAN' },
        keywords: ['puffer', 'zwischen', 'zwei firewall', 'äußere', 'aeussere', 'innere', 'buffer', 'perimeter'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Webserver in DMZ, Datenbank geschützt im internen LAN', en: 'Webserver in DMZ, database protected in internal LAN' },
        keywords: ['webserver', 'datenbank', 'lan', 'intern', 'backend', 'database'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Schutz sensibler Kundendaten bei Kompromittierung des Webservers', en: 'Protects sensitive data if DMZ webserver is compromised' },
        keywords: ['kompromitt', 'angreifer', 'einbruch', 'lateral', 'schutz', 'kundendaten', 'breach', 'compromise'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Implicit Deny: alles verboten, was nicht explizit erlaubt ist (Whitelist)', en: 'Implicit Deny: everything denied unless explicitly permitted' },
        keywords: ['whitelist', 'explizit', 'verboten', 'blockiert', 'deny any', 'erlaubt', 'least privilege', 'default deny'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Eine zweistufige DMZ liegt als isolierte Pufferzone zwischen einer äußeren Firewall (zum Internet) und einer inneren Firewall (zum LAN). Öffentlich erreichbare Dienste (Webserver) stehen in der DMZ; die Datenbank mit sensiblen Daten bleibt im internen LAN, damit ein kompromittierter Webserver keinen direkten Vollzugriff auf interne Systeme erhält. Nach dem Prinzip „Implicit Deny“ (Whitelist) wird am Ende jeder ACL jeglicher Verkehr blockiert, der nicht zuvor explizit freigegeben wurde.',
      en: 'A dual-zone DMZ acts as an isolated buffer between an outer firewall (Internet) and inner firewall (LAN). Public web servers reside in the DMZ while databases stay in the internal LAN so a web compromise does not expose core assets. Implicit Deny (whitelisting) drops all traffic not explicitly allowed.',
    },
  },
  {
    id: 'txt_ap2p2_pki',
    examPart: 'AP2',
    moduleId: 'M6',
    lessonId: 'les_m6_crypto_pki',
    operator: { de: 'Erläutern Sie', en: 'Explain' },
    title: {
      de: 'Hybride Verschlüsselung bei TLS & Rolle der Zertifizierungsstelle (CA)',
      en: 'Hybrid Encryption in TLS & Role of Certificate Authority (CA)',
    },
    prompt: {
      de: 'Erläutern Sie, warum HTTPS/TLS ein hybrides Verschlüsselungsverfahren (asymmetrisch + symmetrisch) nutzt, und erklären Sie, wie ein X.509-Zertifikat einer CA vor Man-in-the-Middle-Angriffen schützt.',
      en: 'Explain why HTTPS/TLS uses hybrid encryption (asymmetric + symmetric) and how an X.509 certificate issued by a CA protects against Man-in-the-Middle attacks.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Asymmetrisch für Schlüsselaustausch / Authentifizierung (Handshake)', en: 'Asymmetric for key exchange / authentication (handshake)' },
        keywords: ['asymmetrisch', 'schlüsselaustausch', 'schluesselaustausch', 'handshake', 'diffie', 'public key', 'authentifiz'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Symmetrisch (z. B. AES) für schnelle Nutzdaten-Verschlüsselung', en: 'Symmetric (e.g. AES) for fast bulk data encryption' },
        keywords: ['symmetrisch', 'aes', 'session', 'schnell', 'nutzdaten', 'performance', 'symmetric'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'CA signiert Public Key + Domain (Vertrauenskette / Root-CA)', en: 'CA signs Public Key + Domain (chain of trust)' },
        keywords: ['signiert', 'signatur', 'ca', 'zertifizierungsstelle', 'vertrauenskette', 'root', 'identität', 'identitaet', 'signed'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Verhindert gefälschte Schlüssel / Man-in-the-Middle (MITM)', en: 'Prevents spoofed keys / Man-in-the-Middle' },
        keywords: ['mitm', 'man-in-the-middle', 'gefälscht', 'gefaelscht', 'echtheit', 'browser', 'warnung', 'spoof'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'TLS kombiniert beide Verfahren (hybrid): Im Handshake dient asymmetrische Kryptografie der Authentifizierung und dem sicheren Aushandeln eines gemeinsamen Sitzungsschlüssels; die eigentlichen Nutzdaten werden anschließend mit dem deutlich schnelleren symmetrischen Verfahren (z. B. AES-GCM) verschlüsselt. Ein von einer vertrauenswürdigen CA digital signiertes X.509-Zertifikat bestätigt die Zugehörigkeit von Domain und Public Key, sodass Browser gefälschte Schlüssel eines Man-in-the-Middle-Angreifers sofort erkennen und blockieren.',
      en: 'TLS is hybrid: asymmetric cryptography authenticates the server and negotiates a session key during the handshake, while fast symmetric encryption (e.g. AES-GCM) protects bulk payload data. A CA-signed X.509 certificate binds the domain to its public key, letting browsers detect and block Man-in-the-Middle impersonation.',
    },
  },
  {
    id: 'txt_ap2p2_3nf',
    examPart: 'AP2',
    moduleId: 'M7',
    lessonId: 'les_m7_sql_normalization',
    operator: { de: 'Erläutern Sie', en: 'Explain' },
    title: {
      de: '3. Normalform (3NF) & Vermeidung von Datenbank-Anomalien',
      en: '3rd Normal Form (3NF) & Preventing Database Anomalies',
    },
    prompt: {
      de: 'Nennen Sie die drei klassischen Datenbank-Anomalien bei unnormalisierten Tabellen und erklären Sie, welche konkrete Bedingung die 3. Normalform (3NF) zusätzlich zur 2NF beseitigt (mit kurzem Beispiel wie PLZ → Ort).',
      en: 'Name the three classic database anomalies in unnormalized tables and explain what specific dependency the 3rd Normal Form (3NF) eliminates beyond 2NF (with a brief example like ZIP → City).',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Redundanz und mindestens 2 Anomalien (Einfüge-, Änderungs-, Löschanomalie)', en: 'Redundancy and at least 2 anomalies (Insert, Update, Delete)' },
        keywords: ['einfüge', 'einfuege', 'änderung', 'aenderung', 'lösch', 'loesch', 'anomalie', 'redundanz', 'update', 'insert', 'delete'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Beseitigung transitiver Abhängigkeiten zwischen Nicht-Schlüsselattributen', en: 'Eliminates transitive dependencies between non-key attributes' },
        keywords: ['transitiv', 'nicht-schlüssel', 'nichtschlüssel', 'nicht-schluessel', 'primärschlüssel', 'primaerschluessel', 'transitive'],
        points: 3,
      },
      {
        id: 'c3',
        label: { de: 'Auslagerung in eigene Tabelle mit Fremdschlüssel (z. B. PLZ → Ort)', en: 'Extract into separate table with foreign key (e.g., ZIP → City)' },
        keywords: ['plz', 'ort', 'fremdschlüssel', 'fremdschluessel', 'auslager', 'eigene tabelle', 'zip', 'foreign key'],
        points: 3,
      },
    ],
    modelAnswer: {
      de: 'Unnormalisierte Tabellen führen zu Redundanzen sowie Einfüge-, Änderungs- und Löschanomalien. Die 3. Normalform setzt die 2NF voraus und beseitigt transitive Abhängigkeiten: Kein Nicht-Schlüsselattribut darf von einem anderen Nicht-Schlüsselattribut abhängen (sondern ausschließlich direkt vom Primärschlüssel). Beispiel: In einer Kundentabelle hängt „Ort“ transitiv von „PLZ“ ab und wird daher in eine eigene PLZ-Tabelle ausgelagert (Verknüpfung über Fremdschlüssel).',
      en: 'Unnormalized tables cause redundancy plus insertion, update, and deletion anomalies. 3NF builds on 2NF by removing transitive dependencies: non-key attributes must depend solely on the primary key, not on other non-key attributes (e.g., separating ZIP → City into its own table linked via foreign key).',
    },
  },
  {
    id: 'txt_wiso_bbig',
    examPart: 'AP2',
    moduleId: 'M8',
    lessonId: 'les_s3_labor_law_bbig',
    operator: { de: 'Erläutern Sie', en: 'Explain' },
    title: {
      de: 'Probezeit & Kündigungsregeln im Berufsausbildungsverhältnis (BBiG)',
      en: 'Probation & Termination Rules Under BBiG',
    },
    prompt: {
      de: 'Erläutern Sie die gesetzliche Dauer der Probezeit nach § 20 BBiG sowie die Kündigungsmöglichkeiten während und nach der Probezeit nach § 22 BBiG (inkl. Formvorschrift).',
      en: 'Explain the statutory probation length under BBiG § 20 and termination rules during and after probation under BBiG § 22 (including written form requirement).',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Probezeit: mindestens 1 Monat, höchstens 4 Monate', en: 'Probation: min 1 month, max 4 months' },
        keywords: ['1 monat', 'ein monat', '4 monat', 'vier monat', '1 bis 4', '1-4', '4 months'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Während Probezeit: jederzeit fristlos und ohne Angabe von Gründen', en: 'During probation: anytime without notice or reason' },
        keywords: ['jederzeit', 'fristlos', 'ohne grund', 'ohne angabe', 'without notice'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Nach Probezeit: Betrieb nur aus wichtigem Grund; Azubi zusätzlich 4 Wochen (Berufsaufgabe/-wechsel)', en: 'After probation: employer only for cause; apprentice also 4 weeks for career change' },
        keywords: ['wichtig', '4 wochen', 'vier wochen', 'berufsaufgabe', 'andere ausbildung', 'important reason', '4 weeks'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Schriftform zwingend (mit Begründung nach Probezeit)', en: 'Written form mandatory (with reason after probation)' },
        keywords: ['schriftlich', 'schriftform', 'begründung', 'begruendung', 'written'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Nach § 20 BBiG dauert die Probezeit mindestens 1 und höchstens 4 Monate. Während der Probezeit können beide Seiten jederzeit fristlos und ohne Angabe von Gründen kündigen. Nach der Probezeit kann der Ausbildungsbetrieb nur noch fristlos aus einem wichtigen Grund kündigen; Auszubildende können zusätzlich ordentlich mit 4 Wochen Frist kündigen, wenn sie die Ausbildung aufgeben oder einen anderen Beruf erlernen wollen. Jede Kündigung bedarf zwingend der Schriftform (nach der Probezeit unter Angabe der Kündigungsgründe).',
      en: 'Under BBiG § 20, probation lasts 1 to 4 months. During probation either party may terminate without notice or reason. Afterward, the employer may only terminate for serious cause, while the apprentice may also resign with 4 weeks notice to quit or change careers. Written form is mandatory.',
    },
  },
  {
    id: 'txt_wiso_betrvg',
    examPart: 'AP2',
    moduleId: 'M8',
    lessonId: 'les_s3_labor_law_bbig',
    operator: { de: 'Begründen Sie', en: 'Justify' },
    title: {
      de: 'Mitbestimmung des Betriebsrats bei IT-Systemen (§ 87 BetrVG)',
      en: 'Works Council Co-Determination for IT Systems (§ 87 BetrVG)',
    },
    prompt: {
      de: 'Die Geschäftsleitung möchte eine neue Software einführen, die Anmeldezeiten, Ticket-Bearbeitungsdauern und Tastaturaktivitäten der Mitarbeitenden protokolliert. Begründen Sie, ob und nach welcher Rechtsgrundlage der Betriebsrat beteiligt werden muss und was bei einseitiger Einführung droht.',
      en: 'Management wants to deploy software logging employee sign-in times, ticket durations, and keyboard activity. Justify whether and under which statute the Works Council must be involved and the consequence of unilateral rollout.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Zwingende Mitbestimmung nach § 87 Abs. 1 Nr. 6 BetrVG', en: 'Mandatory co-determination under § 87 (1) No. 6 BetrVG' },
        keywords: ['87', 'mitbestimmung', 'betrvg', 'co-determination', 'betriebsrat'],
        points: 3,
      },
      {
        id: 'c2',
        label: { de: 'Technische Einrichtung zur Verhaltens- oder Leistungskontrolle (Objektive Eignung genügt!)', en: 'Technical facility capable of monitoring behavior/performance' },
        keywords: ['verhalten', 'leistung', 'überwach', 'ueberwach', 'kontroll', 'technische einrichtung', 'monitor', 'performance'],
        points: 3,
      },
      {
        id: 'c3',
        label: { de: 'Betriebsvereinbarung nötig; einseitige Einführung unwirksam / Unterlassungsanspruch', en: 'Works agreement required; unilateral rollout invalid / injunction' },
        keywords: ['betriebsvereinbarung', 'unwirksam', 'unterlass', 'zustimmung', 'einigungsstelle', 'agreement', 'invalid'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Ja, der Betriebsrat hat nach § 87 Abs. 1 Nr. 6 BetrVG ein zwingendes Mitbestimmungsrecht bei der Einführung und Anwendung technischer Einrichtungen, die dazu bestimmt (bzw. objektiv geeignet) sind, das Verhalten oder die Leistung der Arbeitnehmer zu überwachen. Vor dem Rollout ist eine Betriebsvereinbarung erforderlich; führt der Arbeitgeber die Software einseitig ein, kann der Betriebsrat per Unterlassungsanspruch den sofortigen Stopp durchsetzen und erhobene Daten sind ggf. unverwertbar.',
      en: 'Yes, under § 87 (1) No. 6 BetrVG the Works Council holds mandatory co-determination over any technical system objectively capable of monitoring employee behavior or performance. A works agreement is required; unilateral rollout can be enjoined immediately.',
    },
  },
  {
    id: 'txt_wiso_gmbh_ohg',
    examPart: 'AP2',
    moduleId: 'M8',
    lessonId: 'les_s3_social_insurance_legal',
    operator: { de: 'Vergleichen Sie', en: 'Compare' },
    title: {
      de: 'Rechtsformen im Vergleich: GmbH vs. OHG',
      en: 'Legal Forms Compared: GmbH vs. OHG',
    },
    prompt: {
      de: 'Zwei IT-Gründer überlegen, ob sie eine OHG oder eine GmbH gründen sollen. Vergleichen Sie beide Rechtsformen anhand von Haftung, Mindestkapital und Rechtsform-Kategorie (Personen- vs. Kapitalgesellschaft).',
      en: 'Two IT founders are choosing between an OHG and a GmbH. Compare both legal forms regarding liability, minimum capital, and company category (partnership vs. corporation).',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'OHG = Personengesellschaft; GmbH = Kapitalgesellschaft', en: 'OHG = Partnership; GmbH = Corporation' },
        keywords: ['personengesellschaft', 'kapitalgesellschaft', 'juristische person', 'partnership', 'corporation'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'OHG: unbeschränkte, unmittelbare & solidarische Haftung (inkl. Privatvermögen)', en: 'OHG: unlimited, direct, joint & several personal liability' },
        keywords: ['privatvermögen', 'privatvermoegen', 'unbeschränkt', 'unbeschraenkt', 'solidarisch', 'gesamtschuldnerisch', 'unlimited'],
        points: 3,
      },
      {
        id: 'c3',
        label: { de: 'GmbH: Haftung auf Gesellschaftsvermögen beschränkt; Stammkapital 25.000 €', en: 'GmbH: liability limited to company assets; €25,000 share capital' },
        keywords: ['25.000', '25000', 'stammkapital', 'gesellschaftsvermögen', 'gesellschaftsvermoegen', 'beschränkt', 'beschraenkt', 'limited'],
        points: 3,
      },
    ],
    modelAnswer: {
      de: 'Die OHG ist eine Personengesellschaft ohne gesetzliches Mindestkapital; alle Gesellschafter haften jedoch unmittelbar, unbeschränkt (auch mit ihrem Privatvermögen) und solidarisch. Die GmbH ist eine Kapitalgesellschaft (juristische Person) mit einem Mindeststammkapital von 25.000 € (mind. 12.500 € bei Gründung einzuzahlen); die Haftung ist grundsätzlich auf das Gesellschaftsvermögen beschränkt.',
      en: 'An OHG is a partnership with no statutory minimum capital, but partners bear direct, unlimited personal and joint liability. A GmbH is a corporation requiring €25,000 share capital, with liability limited to company assets.',
    },
  },
];
