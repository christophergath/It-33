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
      company: 'NordWest Logistik GmbH (Oldenburg)',
      title: {
        de: 'Ausstattung neuer IT-Arbeitsplätze & Bezugskalkulation',
        en: 'New IT Workstations & Landed Cost Procurement',
      },
      briefing: {
        de: 'Die NordWest Logistik GmbH richtet am Hauptsitz in Oldenburg eine neue Dispositionsabteilung mit 20 PC-Arbeitsplätzen ein. Sie sind als Fachinformatiker/-in verantwortlich für Hardware-Auswahl, elektrische Absicherung, Ergonomie und Angebotskalkulation.',
        en: 'NordWest Logistik GmbH is setting up a new 20-seat dispatch department in Oldenburg. You are responsible for workstation hardware, electrical safety, ergonomics, and landed-cost calculation.',
      },
      specs: [
        { label: { de: 'Arbeitsplätze', en: 'Workstations' }, value: '20 × Office/Dispo-PC' },
        { label: { de: 'Absicherung', en: 'Circuit Breaker' }, value: '230 V / 16 A (B16, cos φ = 1)' },
        { label: { de: 'Anbindung', en: 'Uplink' }, value: '100 Mbit/s / 1 Gbit/s LAN' },
        { label: { de: 'Prüfungsteil', en: 'Exam Part' }, value: 'AP1 · 20 % (AO 2020)' },
      ],
    },
    {
      id: 'hs_ap1_2',
      code: 'HS 2',
      company: 'NordWest Logistik GmbH (Oldenburg)',
      title: {
        de: 'Grundnetzwerk, Datenschutz & Software-Logik',
        en: 'Core Networking, Privacy & Algorithm Logic',
      },
      briefing: {
        de: 'Die neue Abteilung wird an das Firmennetz angebunden, verarbeitet personenbezogene Kundendaten nach DSGVO und nutzt ein internes Bestellskript. Planen Sie IP-Vergabe, Datenübertragung, TOMs und prüfen Sie den Programmablauf im Schreibtischtest.',
        en: 'The department joins the corporate LAN, processes personal customer data under GDPR, and runs an internal order script. Plan IP assignment, data transfer, TOMs, and trace the algorithm logic.',
      },
      specs: [
        { label: { de: 'Datenart', en: 'Data Scope' }, value: 'Kundendaten (DSGVO Art. 28/32)' },
        { label: { de: 'Netzwerkdienste', en: 'Net Services' }, value: 'DHCP, DNS, VLAN' },
        { label: { de: 'Software', en: 'Software' }, value: 'Pseudocode / Schreibtischtest' },
      ],
    },
    {
      id: 'hs_ap1_3',
      code: 'HS 3',
      company: 'NordWest Logistik GmbH (Oldenburg)',
      title: {
        de: 'Angebotsvergleich, Nutzwertanalyse & Wirtschaftlichkeit',
        en: 'Vendor Comparison, Weighted Scoring & Economics',
      },
      briefing: {
        de: 'Für das Rollout von 25 Business-Notebooks und einem Abteilungsserver grenzen Sie Lasten- und Pflichtenheft ab, ermitteln die lineare Abschreibung (AfA) und führen eine gewichtete Nutzwertanalyse zweier Lieferantenangebote durch.',
        en: 'For a rollout of 25 business laptops and a departmental server you distinguish Lastenheft vs. Pflichtenheft, compute straight-line depreciation, and complete a weighted vendor scoring matrix.',
      },
      specs: [
        { label: { de: 'Vergabe', en: 'Procurement' }, value: 'Nutzwertanalyse (Gewichtung 100 %)' },
        { label: { de: 'Dokumente', en: 'Artifacts' }, value: 'Lastenheft / Pflichtenheft' },
        { label: { de: 'AfA-Dauer', en: 'Depreciation' }, value: '3 Jahre linear' },
      ],
    },
  ],

  ap2_part1: [
    {
      id: 'hs_ap2p1_1',
      code: 'HS 1',
      company: 'WeserTech Industrie AG',
      title: {
        de: 'Netzwerkdesign, VLSM- & IPv6-Subnetzplanung',
        en: 'Network Design, VLSM & IPv6 Subnetting',
      },
      briefing: {
        de: 'Die WeserTech Industrie AG erweitert ihren Standort in der Region Weser-Ems um vier getrennte Abteilungs-VLANs. Sie erstellen das IPv4-VLSM-Adresskonzept, dimensionieren das zugewiesene IPv6-/56-Präfix und sichern die Layer-2/Layer-3-Trennung ab.',
        en: 'WeserTech Industrie AG is expanding its site with four isolated VLANs. Design the IPv4 VLSM plan, dimension the assigned IPv6 /56 prefix, and enforce clean L2/L3 segmentation.',
      },
      specs: [
        { label: { de: 'IPv4-Basisnetz', en: 'IPv4 Base' }, value: '192.168.10.0/24' },
        { label: { de: 'IPv6-Präfix', en: 'IPv6 Prefix' }, value: '2001:db8:4a00::/56' },
        { label: { de: 'Prüfungsteil', en: 'Exam Part' }, value: 'AP2 Teil 1 · 10 %' },
      ],
    },
    {
      id: 'hs_ap2p1_2',
      code: 'HS 2',
      company: 'WeserTech Industrie AG',
      title: {
        de: 'Storage-Architektur, RAID, Backup & USV',
        en: 'Storage Architecture, RAID, Backup & UPS',
      },
      briefing: {
        de: 'Für den neuen Virtualisierungs-Cluster müssen Sie Storage-Kapazitäten (RAID 5 / RAID 10), eine Ransomware-sichere Backup-Strategie (3-2-1-1-0) sowie die Überbrückungszeit der Online-USV berechnen.',
        en: 'For the new virtualization cluster you must dimension RAID 5/10 storage capacities, design a ransomware-resilient 3-2-1-1-0 backup strategy, and calculate online UPS autonomy.',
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
      company: 'WeserTech Industrie AG',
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
      company: 'Klinikum Weser-Ems GmbH',
      title: {
        de: 'Perimetersicherheit, DMZ-Firewall & Kryptografie (PKI)',
        en: 'Perimeter Security, DMZ Firewall & Cryptography (PKI)',
      },
      briefing: {
        de: 'Die Klinikum Weser-Ems GmbH betreibt ein neues Patientenportal in einer zweistufigen DMZ. Sie erstellen ein restriktives First-Match-Firewall-Regelwerk (Implicit DENY) und sichern die TLS-/PKI-Kommunikation nach BSI-Standard ab.',
        en: 'Klinikum Weser-Ems GmbH operates a new patient portal inside a dual-zone DMZ. Build a least-privilege First-Match firewall ruleset (Implicit DENY) and harden TLS/PKI communications.',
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
      company: 'Klinikum Weser-Ems GmbH',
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
      company: 'Klinikum Weser-Ems GmbH',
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
      company: 'Oldenburger IT-Services GmbH',
      title: {
        de: 'Ausbildungs-, Arbeits- & Betriebsverfassungsrecht',
        en: 'Apprenticeship, Labor & Works Council Law',
      },
      briefing: {
        de: 'Bei der Oldenburger IT-Services GmbH stehen Übernahmegespräche, Kündigungsschutzfragen, JAV-Wahlen und die Einführung einer zentralen Zeiterfassungssoftware an. Prüfen Sie die Rechtslage nach BBiG, KSchG, MuSchG und BetrVG.',
        en: 'Oldenburger IT-Services GmbH is handling graduate contracts, dismissal protection, youth council rules, and time-tracking software rollout. Evaluate legal rules under BBiG, KSchG, MuSchG, and BetrVG.',
      },
      specs: [
        { label: { de: 'Rechtsgrundlagen', en: 'Statutes' }, value: 'BBiG · KSchG · BetrVG' },
        { label: { de: 'Prüfungsteil', en: 'Exam Part' }, value: 'AP2 Teil 3 WiSo · 10 %' },
      ],
    },
    {
      id: 'hs_wiso_2',
      code: 'HS 2',
      company: 'Oldenburger IT-Services GmbH',
      title: {
        de: 'Gehaltsabrechnung, Sozialversicherung & Rechtsformen',
        en: 'Payroll, Social Insurance & Legal Forms',
      },
      briefing: {
        de: 'Nach erfolgreicher Abschlussprüfung prüfen Sie die erste Brutto-Netto-Entgeltabrechnung (Sozialversicherungszweige), kalkulieren einen Lieferanten-Bezugspreis und vergleichen Personen- und Kapitalgesellschaften (OHG, KG, GmbH) sowie Vollmachten (Prokura).',
        en: 'After graduation you verify a payroll social-security deduction, calculate a supplier landed cost, and compare German company forms (OHG, KG, GmbH) and commercial power of attorney (Prokura).',
      },
      specs: [
        { label: { de: 'Entgelt & SV', en: 'Payroll & SI' }, value: 'KV · RV · AV · PV · UV' },
        { label: { de: 'Handelsrecht', en: 'Commercial Law' }, value: 'HGB · GmbH · OHG · KG' },
      ],
    },
    {
      id: 'hs_wiso_3',
      code: 'HS 3',
      company: 'Oldenburger IT-Services GmbH',
      title: {
        de: 'Kaufvertrag, Leistungsstörungen & Wirtschaftlichkeit',
        en: 'Sales Contracts, Breach of Duty & Economics',
      },
      briefing: {
        de: 'Ein Hardware-Lieferant liefert mangelhafte Switches und gerät bei einer Nachbestellung in Verzug. Prüfen Sie Gewährleistungsrechte (§§ 437, 439 BGB), Rügepflicht (§ 377 HGB), Mahnverfahren sowie Amortisation und Break-Even einer IT-Investition.',
        en: 'A hardware supplier delivers defective switches and falls into delivery default. Assess statutory warranty (§§ 437, 439 BGB), merchant inspection duty (§ 377 HGB), debt collection, plus payback and break-even metrics.',
      },
      specs: [
        { label: { de: 'Vertragsrecht', en: 'Contract Law' }, value: 'BGB § 437/439 · HGB § 377' },
        { label: { de: 'BWL & Markt', en: 'Economics' }, value: 'Amortisation · Break-Even · Markt' },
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
      de: 'Ein Büro-Stromkreis mit 230 V Netzspannung ist mit einem 16-A-Leitungsschutzschalter abgesichert (vereinfachte Berechnung mit cos φ = 1, Wirkleistung = Scheinleistung). Jeder IT-Arbeitsplatz (PC + 2 Monitore) nimmt unter Volllast 320 W auf. Wie viele Arbeitsplätze dürfen maximal an diesem Stromkreis betrieben werden (ganze Zahl)?',
      en: 'An office 230 V circuit is protected by a 16 A breaker (assume power factor cos φ = 1). Each IT workstation draws 320 W at peak load. What is the maximum whole number of workstations permitted on this circuit?',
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
    lessonId: 'les_ihk_siem_logging_forensik',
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
  {
    id: 'num_ap1_algo_trace',
    examPart: 'AP1',
    moduleId: 'M7',
    lessonId: 'les_s1_algorithms_struktogramm',
    title: {
      de: 'Schreibtischtest: Pseudocode-Schleife & Modulo-Bedingung',
      en: 'Desk-Check Trace: Pseudocode Loop & Modulo Branch',
    },
    prompt: {
      de: 'Gegeben ist folgender Pseudocode aus einem Bestellskript: summe = 0; FÜR i = 1 BIS 4: WENN (i MOD 2 == 0) DANN summe = summe + (i * 10) SONST summe = summe + i; ENDE WENN; ENDE FÜR. Welchen Endwert hat die Variable „summe“ nach dem vollständigen Durchlauf?',
      en: 'Given the pseudocode: sum = 0; FOR i = 1 TO 4: IF (i MOD 2 == 0) THEN sum = sum + (i * 10) ELSE sum = sum + i; END IF; END FOR. What is the final value of "sum" after the loop completes?',
    },
    unit: 'Wert',
    expectedValue: 64,
    tolerance: 0,
    decimalPlaces: 0,
    formulaHint: {
      de: 'Schrittweise Wertetabelle für i = 1, 2, 3, 4 anlegen (MOD = Divisionsrest)',
      en: 'Build a step-by-step trace table for i = 1, 2, 3, 4 (MOD = remainder)',
    },
    workedSteps: [
      {
        de: '1. i = 1 (ungerade, 1 MOD 2 = 1): summe = 0 + 1 = 1',
        en: '1. i = 1 (odd): sum = 0 + 1 = 1',
      },
      {
        de: '2. i = 2 (gerade, 2 MOD 2 = 0): summe = 1 + (2 × 10) = 21',
        en: '2. i = 2 (even): sum = 1 + 20 = 21',
      },
      {
        de: '3. i = 3 (ungerade): summe = 21 + 3 = 24',
        en: '3. i = 3 (odd): sum = 21 + 3 = 24',
      },
      {
        de: '4. i = 4 (gerade): summe = 24 + (4 × 10) = 64',
        en: '4. i = 4 (even): sum = 24 + 40 = 64',
      },
    ],
  },
  {
    id: 'num_ap2p1_ipv6_subnets',
    examPart: 'AP2',
    moduleId: 'M1',
    lessonId: 'les_s2_ipv6_mastery',
    title: {
      de: 'IPv6-Subnetzplanung: Anzahl /64-Netze aus einem /56-Präfix',
      en: 'IPv6 Subnetting: Number of /64 Subnets from a /56 Prefix',
    },
    prompt: {
      de: 'Der ISP weist dem Standort das globale IPv6-Präfix 2001:db8:4a00::/56 zu. Gemäß RFC-Empfehlung erhält jedes interne VLAN exakt ein /64-Subnetz (für SLAAC). Wie viele disjunkte /64-Subnetze können aus diesem /56-Block gebildet werden?',
      en: 'The ISP assigns global IPv6 prefix 2001:db8:4a00::/56. Per RFC best practice, each internal VLAN receives a /64 subnet. How many disjoint /64 subnets can be created from this /56 block?',
    },
    unit: 'Subnetze',
    expectedValue: 256,
    tolerance: 0,
    decimalPlaces: 0,
    formulaHint: {
      de: 'Subnetz-Bits = Zielpräfix (64) − ISP-Präfix (56); Anzahl = 2^(Subnetz-Bits)',
      en: 'Subnet bits = target prefix (64) − ISP prefix (56); count = 2^(subnet bits)',
    },
    workedSteps: [
      {
        de: '1. Verfügbare Subnetz-Bits: 64 − 56 = 8 Bit (1 Byte = 2 Hex-Stellen 00 bis ff)',
        en: '1. Available subnet bits: 64 − 56 = 8 bits',
      },
      {
        de: '2. Anzahl möglicher /64-Subnetze: 2⁸ = 256 Subnetze',
        en: '2. Number of /64 subnets: 2⁸ = 256 subnets',
      },
    ],
  },
  {
    id: 'num_wiso_brutto_netto_sv',
    examPart: 'AP2',
    moduleId: 'M8',
    lessonId: 'les_s3_social_insurance_legal',
    title: {
      de: 'Entgeltabrechnung: Arbeitnehmer-Sozialversicherungsabzug',
      en: 'Payroll Calculation: Employee Social Security Deduction',
    },
    prompt: {
      de: 'Eine ausgelernte Fachinformatikerin (kinderlos, über 23 Jahre) erhält 3.400,00 € Bruttogehalt. Die Arbeitnehmeranteile betragen: KV 8,15 %, RV 9,30 %, AV 1,30 % und PV 2,30 % (inkl. Zuschlag für Kinderlose). Berechnen Sie den gesamten monatlichen Arbeitnehmer-Sozialversicherungsabzug in Euro (auf 2 Nachkommastellen).',
      en: 'A graduated IT specialist earns €3,400.00 gross per month. Employee social security rates are: Health 8.15%, Pension 9.30%, Unemployment 1.30%, and Nursing Care 2.30%. Calculate the total monthly employee social security deduction in EUR (2 decimals).',
    },
    unit: '€',
    expectedValue: 715.7,
    tolerance: 0.5,
    decimalPlaces: 2,
    formulaHint: {
      de: 'Gesamtsatz = KV + RV + AV + PV; Abzug = Bruttogehalt × Gesamtsatz ÷ 100',
      en: 'Combined rate = KV + RV + AV + PV; Deduction = Gross × Combined rate ÷ 100',
    },
    workedSteps: [
      {
        de: '1. Arbeitnehmer-Beitragssätze addieren: 8,15 % + 9,30 % + 1,30 % + 2,30 % = 21,05 %',
        en: '1. Sum employee rates: 8.15% + 9.30% + 1.30% + 2.30% = 21.05%',
      },
      {
        de: '2. Auf das Bruttogehalt anwenden: 3.400,00 € × 21,05 % = 715,70 €',
        en: '2. Apply to gross salary: €3,400.00 × 21.05% = €715.70',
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
        label: { de: 'Lastenheft beschreibt WAS & WOFÜR (fachliche Anforderungen)', en: 'Lastenheft defines WHAT & WHY (business requirements)' },
        keywords: ['wofür', 'wofuer', 'anforderung', 'fachkonzept', 'sollzustand', 'ziel', 'ergebnis', 'requirement'],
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
        keywords: ['womit', 'umsetzung', 'realisierung', 'technisch', 'lösung', 'loesung', 'verbindlich', 'implementation'],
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
  {
    id: 'txt_wiso_kaufvertrag_mangel',
    examPart: 'AP2',
    moduleId: 'M8',
    lessonId: 'les_ihk_wiso_markt_wirtschaft_steuern',
    operator: { de: 'Erläutern & grenzen Sie ab', en: 'Explain & Distinguish' },
    title: {
      de: 'Sachmangel beim Hardware-Kauf: Gewährleistung (§ 437 BGB) vs. Garantie',
      en: 'Defective Hardware: Statutory Warranty (§ 437 BGB) vs. Guarantee',
    },
    prompt: {
      de: 'Zwei Monate nach Lieferung fallen bei drei neu gekauften Business-Switches die Netzteile aus. Erläutern Sie das vorrangige Recht des Käufers nach §§ 437, 439 BGB, nennen Sie zwei nachrangige Rechte nach erfolgloser Fristsetzung und grenzen Sie die gesetzliche Gewährleistung von der Herstellergarantie ab.',
      en: 'Two months after delivery, power supplies fail on three new business switches. Explain the buyer’s primary remedy under §§ 437, 439 BGB, name two secondary remedies after an unsuccessful deadline, and distinguish statutory warranty from a manufacturer guarantee.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Vorrangig Nacherfüllung (Nachbesserung oder Ersatzlieferung nach Wahl des Käufers)', en: 'Primary remedy: subsequent performance (repair or replacement at buyer’s choice)' },
        keywords: ['nacherfüll', 'nacherfuell', 'nachbesser', 'ersatzliefer', 'neuliefer', 'reparatur', 'repair', 'replacement'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Nachrangige Rechte nach Fristsetzung (Rücktritt, Minderung, Schadensersatz)', en: 'Secondary remedies after deadline (rescission, price reduction, damages)' },
        keywords: ['rücktritt', 'ruecktritt', 'minderung', 'schadensersatz', 'frist', 'rescission', 'reduction', 'damages'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Gewährleistung = gesetzlich (2 Jahre, gegenüber Verkäufer/Händler)', en: 'Statutory warranty = mandatory by law (2 years, against seller)' },
        keywords: ['gesetzlich', 'gewährleistung', 'gewaehrleistung', 'sachmängelhaftung', 'verkäufer', 'verkaeufer', 'händler', 'haendler', 'statutory'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Garantie = freiwillige Zusatzleistung (meist Hersteller, eigene Bedingungen)', en: 'Guarantee = voluntary commitment (usually manufacturer, custom terms)' },
        keywords: ['freiwillig', 'hersteller', 'garantie', 'zusatzleistung', 'bedingungen', 'voluntary', 'manufacturer'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Bei einem Sachmangel hat der Käufer nach §§ 437, 439 BGB zunächst das vorrangige Recht auf Nacherfüllung – nach seiner Wahl entweder Nachbesserung (Reparatur) oder Ersatzlieferung (Neulieferung). Erst wenn eine angemessene Frist erfolglos verstreicht oder die Nacherfüllung fehlschlägt, greifen die nachrangigen Rechte: Rücktritt vom Kaufvertrag, Kaufpreisminderung oder Schadensersatz. Die gesetzliche Gewährleistung (Sachmängelhaftung) besteht zwingend per Gesetz (i. d. R. 2 Jahre) gegenüber dem Verkäufer, während eine Garantie eine freiwillige Zusatzleistung (meist des Herstellers) zu dessen eigenen Bedingungen ist.',
      en: 'For a material defect under §§ 437, 439 BGB, the buyer first has a primary right to subsequent performance (repair or replacement at the buyer’s choice). Only after an unsuccessful deadline do secondary remedies apply: rescission, price reduction, or damages. Statutory warranty is legally binding against the seller (typically 2 years), whereas a guarantee is a voluntary commitment (usually by the manufacturer) under its own terms.',
    },
  },
  /* ---- AP1 EXPANSION (+5 -> 8 total) ---- */
  {
    id: 'txt_ap1_ergo_greenit',
    examPart: 'AP1',
    moduleId: 'M2',
    lessonId: 'les_s0_ergonomics_greenit',
    operator: { de: 'Nennen & begründen Sie', en: 'Name & Justify' },
    title: {
      de: 'Ergonomie am Bildschirmarbeitsplatz & Green-IT-Maßnahmen',
      en: 'Workstation Ergonomics & Green IT Measures',
    },
    prompt: {
      de: 'Nennen Sie zwei verbindliche Ergonomie-Anforderungen für einen neuen Büro-Bildschirmarbeitsplatz (ArbStättV) und zwei wirksame Green-IT-Maßnahmen zur Senkung des Stromverbrauchs im Betrieb.',
      en: 'Name two mandatory ergonomic requirements for an office display workstation and two effective Green IT measures to cut operational power usage.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Monitor-Ausrichtung (Blickrichtung parallel zum Fenster / entspiegelt / Oberkante Augenhöhe)', en: 'Monitor positioning (parallel to window / anti-glare / eye level)' },
        keywords: ['parallel', 'fenster', 'blendfrei', 'entspiegelt', 'augenhöhe', 'augenhoehe', 'höhenverstellbar', 'hoehenverstellbar'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Ergonomische Sitzhaltung / Stuhl / Sehabstand (ca. 50–80 cm)', en: 'Ergonomic seating / viewing distance (50-80 cm)' },
        keywords: ['sehabstand', 'abstand', '50', 'stuhl', 'rücken', 'ruecken', '90 grad', 'tisch', 'ergonom'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Energieeffiziente Hardware / Prüfzeichen (80 PLUS, Energy Star, Blauer Engel, TCO)', en: 'Energy-efficient hardware / eco labels (80 PLUS, Energy Star, TCO)' },
        keywords: ['80 plus', 'energy star', 'blauer engel', 'tco', 'effizient', 'netzteil', 'ssd'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Betriebsmaßnahmen (Standby/Energiesparplan, Wake-on-LAN, Virtualisierung, schaltbare Steckdosen)', en: 'Operational controls (sleep policies, WoL, virtualization, switched strips)' },
        keywords: ['standby', 'energiespar', 'ruhezustand', 'wake-on-lan', 'virtualisier', 'abschalt', 'steckdose'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Für einen ergonomischen Arbeitsplatz muss der Monitor parallel zum Fenster (blendfrei/entspiegelt) aufgestellt sein, die oberste Bildschirmzeile unterhalb der Augenhöhe liegen und ein Sehabstand von ca. 50–80 cm bei höhenverstellbarem Stuhl und Tisch eingehalten werden. Wirksame Green-IT-Maßnahmen sind die Beschaffung zertifizierter, effizienter Hardware (z. B. 80-PLUS-Gold-Netzteil, TCO/Blauer Engel) sowie konsequente Energiesparpläne (automatischer Standby/Ruhezustand) und Server-Virtualisierung.',
      en: 'An ergonomic desk places an anti-glare monitor parallel to windows with the top edge at or below eye level, 50–80 cm viewing distance, and adjustable seating. Key Green IT measures include eco-certified efficient hardware (80 PLUS Gold, TCO/Energy Star) plus automated standby policies and virtualization.',
    },
  },
  {
    id: 'txt_ap1_arp_dns',
    examPart: 'AP1',
    moduleId: 'M1',
    lessonId: 'les_s1_ipv4_dhcp_dns',
    operator: { de: 'Grenzen Sie ab', en: 'Distinguish' },
    title: {
      de: 'Aufgaben von ARP und DNS beim Verbindungsaufbau im LAN',
      en: 'Roles of ARP and DNS During LAN Connection Setup',
    },
    prompt: {
      de: 'Ein Mitarbeiter ruft im Browser „intranet.nordwest.local“ auf. Grenzen Sie die Aufgaben von DNS und ARP klar voneinander ab (inkl. OSI-Schichten und Zieladresse der Auflösung).',
      en: 'An employee opens "intranet.nordwest.local" in a browser. Clearly distinguish the roles of DNS and ARP (including OSI layers and target address resolved).',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'DNS löst Hostnamen/FQDN in IP-Adresse auf (Layer 7 / Anwendung)', en: 'DNS resolves hostname/FQDN to IP address (Layer 7)' },
        keywords: ['hostname', 'domain', 'fqdn', 'ip-adresse', 'namensauflösung', 'namensaufloesung', 'layer 7', 'anwendung'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'DNS nutzt typischerweise UDP/TCP Port 53 (A-/AAAA-Record)', en: 'DNS uses UDP/TCP port 53 (A/AAAA records)' },
        keywords: ['port 53', 'a-record', 'aaaa', 'udp', 'dns-server', 'resolver'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'ARP löst bekannte IPv4-Adresse in die zugehörige MAC-Adresse auf', en: 'ARP resolves known IPv4 address into its MAC address' },
        keywords: ['mac-adresse', 'mac', 'ipv4', 'hardwareadresse', 'physisch'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'ARP arbeitet im lokalen LAN per Broadcast (Layer 2/3, ARP-Cache)', en: 'ARP operates locally via Layer-2 broadcast (ARP cache)' },
        keywords: ['broadcast', 'layer 2', 'lokal', 'arp-cache', 'cache', 'subnetz', 'lan'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'DNS (Anwendungsschicht, Layer 7, Port 53) übernimmt die Namensauflösung und übersetzt den Hostnamen/FQDN (z. B. über A- oder AAAA-Record) in die zugehörige IP-Adresse. ARP arbeitet auf Schicht 2/3 ausschließlich innerhalb des lokalen LANs: Es sendet einen Broadcast, um zur bekannten Ziel-IPv4-Adresse (oder dem Standard-Gateway) die physische MAC-Adresse zu ermitteln und im ARP-Cache zu speichern.',
      en: 'DNS (Layer 7, port 53) resolves the hostname/FQDN into an IP address via A/AAAA records. ARP operates on Layer 2/3 inside the local LAN via broadcast to resolve a known IPv4 address into its physical MAC address and caches the mapping.',
    },
  },
  {
    id: 'txt_ap1_werk_dienst',
    examPart: 'AP1',
    moduleId: 'M8',
    lessonId: 'les_s1_contracts_specs',
    operator: { de: 'Grenzen Sie ab', en: 'Distinguish' },
    title: {
      de: 'Werkvertrag (§ 631 BGB) vs. Dienstvertrag (§ 611 BGB) in IT-Projekten',
      en: 'Contract for Work (Werkvertrag) vs. Service Contract (Dienstvertrag)',
    },
    prompt: {
      de: 'Grenzen Sie den Werkvertrag vom Dienstvertrag im IT-Umfeld hinsichtlich geschuldeter Leistung, Abnahme und Gewährleistung ab und ordnen Sie zwei Praxisbeispiele (z. B. Software-Entwicklung vs. IT-Beratung) zu.',
      en: 'Distinguish Werkvertrag from Dienstvertrag in IT regarding owed deliverable, formal acceptance, and warranty, giving two practical examples.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Werkvertrag schuldet konkreten Erfolg / funktionsfähiges Werk (§ 631 BGB)', en: 'Werkvertrag owes a concrete successful deliverable (§ 631 BGB)' },
        keywords: ['erfolg', 'ergebnis', '631', 'werk', 'funktionsfähig', 'funktionsfaehig', 'deliverable'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Werkvertrag erfordert förmliche Abnahme & bietet Sachmängelhaftung/Gewährleistung', en: 'Werkvertrag requires acceptance & statutory defect warranty' },
        keywords: ['abnahme', 'gewährleistung', 'gewaehrleistung', 'mangel', 'nacherfüll', 'nacherfuell', 'acceptance'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Dienstvertrag schuldet nur sorgfältiges Tätigwerden / Bemühen (§ 611 BGB, keine Abnahme)', en: 'Dienstvertrag owes diligent effort only (§ 611 BGB, no acceptance)' },
        keywords: ['tätigkeit', 'taetigkeit', 'bemühen', 'bemuehen', '611', 'arbeitszeit', 'ohne erfolg', 'effort'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Praxisbeispiele: Werkvertrag (Individualsoftware/Verkabelung) vs. Dienstvertrag (Schulung/Beratung/Support)', en: 'Examples: custom app/cabling vs. consulting/training/support' },
        keywords: ['beratung', 'schulung', 'support', 'consulting', 'programmierung', 'verkabelung', 'website', 'individualsoftware'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Beim Werkvertrag (§ 631 BGB) schuldet der Auftragnehmer einen konkreten, mangelfreien Erfolg; es erfolgt eine förmliche Abnahme und es besteht gesetzliche Gewährleistung (z. B. Erstellung einer Individualsoftware oder strukturierte Gebäudeverkabelung). Beim Dienstvertrag (§ 611 BGB) wird lediglich das sorgfältige Tätigwerden (Bemühen) ohne Erfolgsgarantie, ohne Abnahme und ohne klassische Sachmängelhaftung geschuldet (z. B. IT-Beratung, Mitarbeiterschulung oder laufender Support).',
      en: 'Under a Werkvertrag (§ 631 BGB), the contractor owes a specific defect-free result with formal acceptance and statutory warranty (e.g., custom software or cabling). A Dienstvertrag (§ 611 BGB) only owes diligent effort without formal acceptance or defect warranty (e.g., consulting or training).',
    },
  },
  {
    id: 'txt_ap1_usv_types',
    examPart: 'AP1',
    moduleId: 'M2',
    lessonId: 'les_exp_san_ups_datacenter',
    operator: { de: 'Vergleichen Sie', en: 'Compare' },
    title: {
      de: 'USV-Klassen im Vergleich: Offline (VFD) vs. Online-Dauerwandler (VFI)',
      en: 'UPS Classes Compared: Offline (VFD) vs. Online Double-Conversion (VFI)',
    },
    prompt: {
      de: 'Vergleichen Sie eine Offline-USV (VFD) mit einer Online-USV (VFI) hinsichtlich Umschaltzeit, Schutz vor Spannungsschwankungen/Frequenzstörungen und geeignetem Einsatzbereich.',
      en: 'Compare an Offline UPS (VFD) with an Online Double-Conversion UPS (VFI) regarding transfer time, power conditioning, and typical use case.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Offline (VFD): Umschaltzeit ca. 4–10 ms bei Stromausfall', en: 'Offline (VFD): transfer delay of ~4-10 ms on outage' },
        keywords: ['umschaltzeit', 'millisekunden', 'ms', 'unterbrechung', 'transfer time'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Online (VFI): 0 ms Umschaltzeit (dauerhafte Doppelwandlung AC→DC→AC)', en: 'Online (VFI): 0 ms transfer time (continuous AC-DC-AC double conversion)' },
        keywords: ['0 ms', 'keine umschaltzeit', 'unterbrechungsfrei', 'dauerwandl', 'doppelwandl', 'double conversion'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Online (VFI) filtert zusätzlich Spannungsschwankungen, Frequenzfehler & Oberschwingungen', en: 'Online (VFI) isolates voltage sags, frequency drift, and surges' },
        keywords: ['spannung', 'frequenz', 'schwankung', 'störung', 'stoerung', 'filter', 'entkoppelt', 'surge'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Einsatz: VFD für Einzel-PCs/Kassen; VFI für Serverräume/Rechenzentren/KRITIS', en: 'Use cases: VFD for single PCs; VFI for servers/data centers' },
        keywords: ['arbeitsplatz', 'einzel-pc', 'server', 'rechenzentrum', 'kritis', 'rack', 'storage'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Eine Offline-USV (VFD) leitet im Normalbetrieb die Netzspannung direkt durch und schaltet erst bei Ausfall mit ca. 4–10 ms Umschaltzeit auf Batterie um; sie eignet sich günstig für einzelne Arbeitsplatz-PCs. Eine Online-USV (VFI) arbeitet als Dauerwandler (AC→DC→AC) mit 0 ms Umschaltzeit, entkoppelt Verbraucher vollständig von Spannungs- und Frequenzschwankungen und ist daher der Standard für Serverräume und Rechenzentren.',
      en: 'An Offline UPS (VFD) passes mains power directly and switches to battery in ~4–10 ms, suitable for standalone workstations. An Online UPS (VFI) continuously double-converts power with 0 ms transfer time and full voltage/frequency isolation, making it standard for server rooms and data centers.',
    },
  },
  {
    id: 'txt_ap1_uml_usecase',
    examPart: 'AP1',
    moduleId: 'M7',
    lessonId: 'les_exp_uml_diagrams',
    operator: { de: 'Erläutern Sie', en: 'Explain' },
    title: {
      de: 'UML-Anwendungsfalldiagramm: Akteur, Systemgrenze, «include» & «extend»',
      en: 'UML Use-Case Diagram: Actor, System Boundary, «include» & «extend»',
    },
    prompt: {
      de: 'Erläutern Sie in einem UML-Anwendungsfalldiagramm (Use-Case-Diagramm) die Bedeutung von Systemgrenze und Akteur und grenzen Sie die Beziehungen «include» und «extend» präzise (inkl. Pfeilrichtung) voneinander ab.',
      en: 'In a UML Use-Case diagram, explain the system boundary and actor, and precisely distinguish «include» vs. «extend» (including arrow direction).',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Systemgrenze trennt interne Anwendungsfälle von externen Akteuren (Benutzer/Fremdsysteme)', en: 'System boundary separates internal use cases from external actors' },
        keywords: ['systemgrenze', 'akteur', 'außerhalb', 'ausserhalb', 'benutzer', 'fremdsystem', 'boundary', 'actor'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: '«include»: zwingender/fester Teilablauf (Basis → eingeschlossener Use Case)', en: '«include»: mandatory sub-step (Base → Included use case)' },
        keywords: ['include', 'zwingend', 'immer', 'pflicht', 'muss', 'mandatory'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: '«extend»: optionale/bedingte Erweiterung (Erweiterung → Basis-Use-Case)', en: '«extend»: optional/conditional extension (Extension → Base use case)' },
        keywords: ['extend', 'optional', 'bedingt', 'kann', 'erweiterung', 'ausnahme'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Korrekte Pfeilrichtung (include zeigt zum eingebundenen Fall, extend zeigt zum Basisfall)', en: 'Correct arrow directions (include points to target, extend points to base)' },
        keywords: ['pfeil', 'richtung', 'zeigt', 'basis', 'ausgang', 'arrow'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Die Systemgrenze (Rechteck) grenzt die Funktionen des Systems von externen Akteuren (Menschen oder Fremdsysteme außerhalb der Grenze) ab. Eine «include»-Beziehung bindet einen zwingend immer benötigten Teil-Anwendungsfall ein (gestrichelter Pfeil zeigt vom Basis- zum eingebundenen Use Case). Eine «extend»-Beziehung ergänzt einen Basisfall nur optional unter einer Bedingung (gestrichelter Pfeil zeigt vom erweiternden Fall zurück zum Basis-Use-Case).',
      en: 'The system boundary encloses internal use cases while actors sit outside as external users or systems. «include» denotes a mandatory sub-process (dashed arrow from base to included case). «extend» denotes an optional/conditional addition (dashed arrow from extension pointing to the base case).',
    },
  },
  /* ---- AP2 TEIL 1 EXPANSION (+5 -> 8 total) ---- */
  {
    id: 'txt_ap2p1_ad_gpo',
    examPart: 'AP2',
    moduleId: 'M3',
    lessonId: 'les_s2_gpo_ntfs_dfs',
    operator: { de: 'Erläutern Sie', en: 'Explain' },
    title: {
      de: 'Active Directory: GPO-Verarbeitung (LSDOU) & Berechtigungskonzept AGDLP',
      en: 'Active Directory: GPO Precedence (LSDOU) & AGDLP Group Nesting',
    },
    prompt: {
      de: 'Erläutern Sie die Verarbeitungsreihenfolge von Gruppenrichtlinien (LSDOU-Prinzip) bei Konflikten sowie die fünf Schritte des Microsoft-Best-Practice-Modells AGDLP für NTFS-Freigaben.',
      en: 'Explain Active Directory GPO processing precedence (LSDOU) on conflicts and the five steps of the AGDLP best-practice model for NTFS permissions.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'LSDOU-Reihenfolge: Local → Site → Domain → OU (zuletzt angewendet gewinnt)', en: 'LSDOU order: Local → Site → Domain → OU (last applied wins)' },
        keywords: ['lsdou', 'local', 'site', 'domain', 'ou', 'zuletzt', 'überschreib', 'ueberschreib'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Sonderregeln: Vererbung deaktivieren / „Erzwungen“ (Enforced) überschreibt Block', en: 'Exceptions: Block Inheritance / Enforced overrides block' },
        keywords: ['erzwungen', 'enforced', 'vererbung', 'block', 'deaktivier', 'priorität', 'prioritaet'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'AGDLP ausgeschrieben: Account → Global Group → Domain Local Group → Permission', en: 'AGDLP expanded: Account → Global → Domain Local → Permission' },
        keywords: ['agdlp', 'account', 'global', 'domain local', 'domänenlokal', 'domaenenlokal', 'permission'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Zweck von AGDLP: Rollenbasiert, wartbar, keine direkten Benutzerrechte auf Ordnern', en: 'Purpose of AGDLP: role-based, maintainable, no direct user ACLs' },
        keywords: ['rolle', 'wartbar', 'übersicht', 'uebersicht', 'ressource', 'ordner', 'ntfs', 'direkt'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Gruppenrichtlinien werden nach dem LSDOU-Prinzip verarbeitet: Local → Site → Domain → Organisationseinheit (OU); bei Konflikten überschreibt die zuletzt angewendete Richtlinie (also die spezifischste OU), sofern kein GPO als „Erzwungen“ (Enforced) markiert ist. Nach AGDLP werden Benutzerkonten (Accounts) in rollenbasierte Globale Gruppen (G), diese in ressourcenbezogene Domänenlokale Gruppen (DL) verschachtelt und ausschließlich diesen die NTFS-Berechtigungen (Permissions) zugewiesen, wodurch das Berechtigungskonzept wartbar bleibt.',
      en: 'GPOs apply in LSDOU order (Local → Site → Domain → OU), where the last applied policy wins unless an upper GPO is marked Enforced. AGDLP nests user Accounts into role-based Global groups, into resource-specific Domain Local groups, and assigns NTFS Permissions solely to the Domain Local group for clean maintainability.',
    },
  },
  {
    id: 'txt_ap2p1_ipv6_slaac',
    examPart: 'AP2',
    moduleId: 'M1',
    lessonId: 'les_s2_ipv6_mastery',
    operator: { de: 'Erläutern & vergleichen Sie', en: 'Explain & Compare' },
    title: {
      de: 'IPv6-Autokonfiguration: SLAAC (NDP) vs. Stateful DHCPv6',
      en: 'IPv6 Autoconfiguration: SLAAC (NDP) vs. Stateful DHCPv6',
    },
    prompt: {
      de: 'Erläutern Sie, wie ein Client mittels SLAAC (inkl. ICMPv6 Router Advertisement & DAD) selbstständig eine globale IPv6-Adresse bildet, und nennen Sie zwei Gründe, wann im Unternehmen Stateful DHCPv6 bevorzugt wird.',
      en: 'Explain how a client autonomously forms a global IPv6 address via SLAAC (including Router Advertisement & DAD) and give two enterprise reasons to prefer Stateful DHCPv6.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'NDP / ICMPv6 Router Solicitation (RS) & Router Advertisement (RA) liefern das /64-Präfix', en: 'NDP/ICMPv6 RS & RA deliver the /64 prefix' },
        keywords: ['router advertisement', 'ra', 'icmpv6', 'ndp', 'präfix', 'praefix', '/64'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Client erzeugt Interface-ID selbst (Privacy Extensions / zufällig oder EUI-64)', en: 'Client generates interface ID locally (Privacy Extensions / EUI-64)' },
        keywords: ['interface-id', 'privacy', 'zufällig', 'zufaellig', 'eui-64', 'link-local', 'fe80'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'DAD (Duplicate Address Detection) prüft Eindeutigkeit im Subnetz', en: 'DAD checks address uniqueness on the link' },
        keywords: ['dad', 'duplicate', 'doppelt', 'eindeutig', 'kollision'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Stateful DHCPv6: zentrale Adressverwaltung/Logging, Reservierungen, DNS/Optionen, M-Flag', en: 'Stateful DHCPv6: centralized lease logging, reservations, M-flag' },
        keywords: ['zentral', 'logging', 'protokoll', 'reservier', 'audit', 'm-flag', 'dns', 'stateful'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Bei SLAAC sendet der Client per ICMPv6/NDP eine Router Solicitation (RS) und erhält vom Router ein Router Advertisement (RA) mit dem /64-Netzpräfix und Standard-Gateway. Der Client bildet daraus und einer lokal erzeugten Interface-ID (per Privacy Extensions zufällig oder EUI-64) seine Adresse und prüft deren Eindeutigkeit via Duplicate Address Detection (DAD). Im Unternehmen wird Stateful DHCPv6 (M-Flag = 1) bevorzugt, wenn zentrale Lease-Protokollierung (Audit/Forensik), feste Reservierungen und zentrale Vergabe weiterer Optionen (z. B. DNS/NTP) benötigt werden.',
      en: 'With SLAAC, a client receives the /64 prefix via ICMPv6 NDP Router Advertisement, builds an interface ID (random Privacy Extensions or EUI-64), and verifies uniqueness using DAD. Enterprises choose Stateful DHCPv6 (M-flag) for centralized lease logging, reservations, and centrally managed options.',
    },
  },
  {
    id: 'txt_ap2p1_san_nas',
    examPart: 'AP2',
    moduleId: 'M5',
    lessonId: 'les_exp_san_ups_datacenter',
    operator: { de: 'Vergleichen Sie', en: 'Compare' },
    title: {
      de: 'Storage-Architekturen im Rechenzentrum: SAN vs. NAS',
      en: 'Data Center Storage Architectures: SAN vs. NAS',
    },
    prompt: {
      de: 'Vergleichen Sie SAN (Storage Area Network) und NAS (Network Attached Storage) anhand von Zugriffsart (Block vs. Datei), typischen Protokollen, Dateisystem-Verwaltung und geeignetem Einsatzszenario.',
      en: 'Compare SAN and NAS regarding access level (block vs. file), typical protocols, filesystem ownership, and appropriate use case.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'NAS = dateibasiert (File-Level) über SMB/CIFS oder NFS', en: 'NAS = file-level over SMB/CIFS or NFS' },
        keywords: ['datei', 'file', 'smb', 'cifs', 'nfs'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'SAN = blockbasiert (Block-Level / LUN) über Fibre Channel oder iSCSI', en: 'SAN = block-level (LUN) over Fibre Channel or iSCSI' },
        keywords: ['block', 'lun', 'iscsi', 'fibre channel', 'fc'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Dateisystem liegt beim NAS auf dem NAS-Gerät, beim SAN auf dem angeschlossenen Host/Hypervisor', en: 'Filesystem managed by NAS vs. host/hypervisor on SAN' },
        keywords: ['dateisystem', 'filesystem', 'hypervisor', 'lokale festplatte', 'host'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Einsatz: NAS für gemeinsame Dateiablagen/Home-Laufwerke; SAN für VM-Cluster/Datenbanken mit hoher IOPS-Last', en: 'Use cases: NAS for shared files; SAN for VM clusters/high-IOPS DBs' },
        keywords: ['datenbank', 'cluster', 'vm', 'iops', 'dateiablage', 'freigabe', 'abteilung'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Ein NAS stellt Speicher dateibasiert (File-Level) über Protokolle wie SMB/CIFS oder NFS im bestehenden LAN bereit; das Dateisystem verwaltet das NAS selbst – ideal für Abteilungsfreigaben und Dokumente. Ein SAN bindet Speicher blockbasiert als LUN über ein dediziertes Netz (Fibre Channel oder iSCSI) ein; das Dateisystem verwaltet der Server/Hypervisor wie bei einer lokalen Festplatte – ideal für hochperformante Datenbanken und Virtualisierungs-Cluster.',
      en: 'NAS provides file-level storage over SMB/CIFS or NFS with the filesystem managed on the NAS, ideal for shared folders. SAN provides block-level LUNs over Fibre Channel or iSCSI with the host managing the filesystem, ideal for high-IOPS databases and virtualization clusters.',
    },
  },
  {
    id: 'txt_ap2p1_ha_spof',
    examPart: 'AP2',
    moduleId: 'M1',
    lessonId: 'les_ihk_bgp_ospf_hochverfuegbarkeit',
    operator: { de: 'Analysieren & schlagen Sie vor', en: 'Analyze & Propose' },
    title: {
      de: 'Single Point of Failure (SPOF) beseitigen: HA-Netzwerk & Serverbetrieb',
      en: 'Eliminating Single Points of Failure (SPOF): HA Networking & Servers',
    },
    prompt: {
      de: 'Definieren Sie den Begriff „Single Point of Failure (SPOF)“ und schlagen Sie drei konkrete technische Redundanzmaßnahmen auf unterschiedlichen Ebenen (Netzwerk, Gateway/Routing, Strom/Hardware) vor.',
      en: 'Define "Single Point of Failure (SPOF)" and propose three concrete technical redundancy measures across different layers (network, gateway/routing, power/hardware).',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Definition SPOF: Einzelkomponente, deren Ausfall das Gesamtsystem lahmlegt', en: 'SPOF definition: single component whose failure halts the entire system' },
        keywords: ['einzel', 'gesamtsystem', 'ausfall', 'komponente', 'stillstand', 'single component'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Netzwerk-Redundanz (LACP/Link Aggregation, STP/RSTP, redundante Switches/Uplinks)', en: 'Network redundancy (LACP, STP/RSTP, redundant switches/uplinks)' },
        keywords: ['lacp', 'link aggregation', 'bonding', 'stp', 'rstp', 'redundant', 'switch', 'uplink', 'nic'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Gateway-/Dienst-HA (VRRP/HSRP, Active-Passive Firewall-Cluster, Load Balancer)', en: 'Gateway/service HA (VRRP/HSRP, HA firewall cluster, load balancer)' },
        keywords: ['vrrp', 'hsrp', 'cluster', 'failover', 'load balancer', 'active-passive', 'gateway'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Hardware-/Strom-Redundanz (Dual-Netzteil an getrennten USV/Phasen, RAID)', en: 'Hardware/power redundancy (dual PSUs on separate UPS feeds, RAID)' },
        keywords: ['netzteil', 'usv', 'strom', 'phase', 'raid', 'psu', 'diesel', 'nea'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Ein Single Point of Failure (SPOF) ist eine einzelne Komponente, deren Ausfall sofort zum Stillstand des gesamten IT-Systems führt. Gegenmaßnahmen auf drei Ebenen: 1) Netzwerk-Ebene: redundante Switches mit LACP (Link Aggregation) und RSTP; 2) Gateway-/Dienst-Ebene: HA-Firewall-/Router-Cluster mit VRRP/HSRP und automatischem Failover; 3) Strom-/Hardware-Ebene: Server mit redundanten Netzteilen an zwei getrennten Stromkreisen/USV-Anlagen sowie RAID-Storage.',
      en: 'A Single Point of Failure (SPOF) is any single component whose failure brings down the entire system. Three mitigations: 1) Redundant switches with LACP/RSTP, 2) Active-passive HA gateway/firewall cluster using VRRP/HSRP failover, 3) Dual server PSUs on independent UPS circuits plus RAID storage.',
    },
  },
  {
    id: 'txt_ap2p1_iac_ansible',
    examPart: 'AP2',
    moduleId: 'M4',
    lessonId: 'les_s2_cloud_iac_rest',
    operator: { de: 'Erläutern & begründen Sie', en: 'Explain & Justify' },
    title: {
      de: 'Infrastructure as Code (IaC) & Idempotenz (z. B. Ansible / Terraform)',
      en: 'Infrastructure as Code (IaC) & Idempotency (Ansible / Terraform)',
    },
    prompt: {
      de: 'Erläutern Sie das Prinzip „Infrastructure as Code (IaC)“, erklären Sie den Fachbegriff „Idempotenz“ im Kontext von Konfigurationsmanagement (z. B. Ansible) und nennen Sie zwei Vorteile gegenüber manueller Server-Einrichtung.',
      en: 'Explain Infrastructure as Code (IaC), define idempotency in configuration management (e.g., Ansible), and name two advantages over manual server setup.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'IaC: Infrastruktur (VMs, Netze, Dienste) wird als deklarativer/versionierbarer Code beschrieben', en: 'IaC: infrastructure defined as declarative versioned code' },
        keywords: ['code', 'deklarativ', 'skript', 'datei', 'git', 'versionier', 'playbook', 'terraform'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Idempotenz: Mehrfaches Ausführen erzeugt exakt denselben Sollzustand ohne unerwünschte Nebeneffekte', en: 'Idempotency: repeated runs yield the exact same target state' },
        keywords: ['idempoten', 'mehrfach', 'sollzustand', 'selben zustand', 'nebeneffekt', 'unverändert', 'unveraendert'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Vorteil 1: Reproduzierbarkeit / weniger menschliche Fehler / kein Configuration Drift', en: 'Benefit 1: reproducibility / fewer human errors / no drift' },
        keywords: ['reproduzier', 'fehler', 'drift', 'konsisten', 'einheitlich', 'standard'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Vorteil 2: Geschwindigkeit/Skalierbarkeit, Dokumentation & Rollback über Git', en: 'Benefit 2: speed/scalability, living docs & Git rollback' },
        keywords: ['schnell', 'skalier', 'dokument', 'rollback', 'nachvollziehbar', 'audit', 'automatisier'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Bei Infrastructure as Code (IaC) werden Server, Netzwerke und Konfigurationen als deklarative Textdateien (z. B. Terraform oder Ansible-Playbooks) beschrieben und in Git versioniert. Idempotenz bedeutet, dass das mehrfache Ausführen eines Playbooks stets exakt denselben Sollzustand herstellt, ohne doppelte Einträge oder unerwünschte Nebeneffekte zu erzeugen. Wesentliche Vorteile sind hohe Reproduzierbarkeit ohne menschliche Konfigurationsfehler (kein Configuration Drift) sowie schnelle Skalierbarkeit, automatische Dokumentation und einfache Rollbacks über Git.',
      en: 'Infrastructure as Code (IaC) describes servers and networks as declarative, Git-versioned code (e.g., Terraform/Ansible). Idempotency ensures repeated execution converges to the exact same desired state without side effects. Key benefits include reproducibility without configuration drift plus fast scaling, documentation, and Git rollbacks.',
    },
  },
  /* ---- AP2 TEIL 2 EXPANSION (+5 -> 8 total) ---- */
  {
    id: 'txt_ap2p2_zero_trust',
    examPart: 'AP2',
    moduleId: 'M6',
    lessonId: 'les_ihk_iam_mfa_8021x',
    operator: { de: 'Erläutern Sie', en: 'Explain' },
    title: {
      de: 'Zero-Trust-Sicherheitsmodell & konkrete Schutzmaßnahmen (MFA, 802.1X)',
      en: 'Zero Trust Security Model & Concrete Controls (MFA, 802.1X)',
    },
    prompt: {
      de: 'Erläutern Sie die Grundidee des Zero-Trust-Modells („Never trust, always verify“) im Unterschied zur klassischen Perimetersicherheit und nennen Sie drei konkrete technische Bausteine zur Umsetzung.',
      en: 'Explain the core idea of Zero Trust ("Never trust, always verify") versus classic perimeter security and name three concrete technical building blocks.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Kein implizites Vertrauen im internen LAN („Never trust, always verify“)', en: 'No implicit trust inside internal LAN ("Never trust, always verify")' },
        keywords: ['vertrauen', 'verify', 'prüfen', 'pruefen', 'intern', 'perimeter', 'never trust'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Starke Authentifizierung & Least Privilege (MFA, RBAC, Just-in-Time)', en: 'Strong authentication & Least Privilege (MFA, RBAC)' },
        keywords: ['mfa', '2fa', 'least privilege', 'minimalprinzip', 'rbac', 'identität', 'identitaet'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Netzwerk-Mikrosegmentierung & NAC (IEEE 802.1X / VLAN / Zertifikate)', en: 'Micro-segmentation & NAC (IEEE 802.1X / VLAN / certs)' },
        keywords: ['mikrosegment', 'segmentier', '802.1x', 'nac', 'vlan', 'zertifikat'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Ende-zu-Ende-Verschlüsselung (mTLS) & kontinuierliches Monitoring/SIEM', en: 'End-to-end encryption (mTLS) & continuous monitoring/SIEM' },
        keywords: ['verschlüssel', 'verschluessel', 'tls', 'mtls', 'monitoring', 'siem', 'edr', 'kontinuierlich'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Zero Trust bricht mit dem klassischen Perimetermodell: Selbst innerhalb des internen Firmennetzes genießt kein Benutzer und kein Gerät implizites Vertrauen („Never trust, always verify“). Konkrete Bausteine sind: 1) starke Identitätsprüfung mittels MFA und striktem Least-Privilege-Prinzip (RBAC), 2) Netzwerk-Mikrosegmentierung sowie Port-Zugangskontrolle per IEEE 802.1X (NAC), 3) durchgängige Verschlüsselung (TLS/mTLS) und kontinuierliches Monitoring über SIEM/EDR.',
      en: 'Zero Trust replaces perimeter trust with "Never trust, always verify" even inside the corporate LAN. Concrete controls include: 1) MFA and Least Privilege (RBAC), 2) Micro-segmentation and IEEE 802.1X NAC, and 3) Ubiquitous encryption (TLS/mTLS) with continuous SIEM/EDR monitoring.',
    },
  },
  {
    id: 'txt_ap2p2_bsi_schutzbedarf',
    examPart: 'AP2',
    moduleId: 'M6',
    lessonId: 'les_ihk_schutzbedarf_risiko',
    operator: { de: 'Erläutern Sie', en: 'Explain' },
    title: {
      de: 'BSI IT-Grundschutz: Schutzziele (CIA) & Schutzbedarfsfeststellung',
      en: 'BSI IT-Grundschutz: CIA Triad & Protection Need Assessment',
    },
    prompt: {
      de: 'Nennen Sie die drei klassischen Schutzziele der Informationssicherheit (CIA), die drei Schutzbedarfskategorien nach BSI IT-Grundschutz und erklären Sie das Maximumprinzip bei der Vererbung von Anwendungen auf einen Server.',
      en: 'Name the three core information security goals (CIA), the three BSI protection need levels, and explain the maximum principle when inheriting protection needs onto a host server.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Drei Schutzziele: Vertraulichkeit, Integrität, Verfügbarkeit', en: 'Three goals: Confidentiality, Integrity, Availability' },
        keywords: ['vertraulichkeit', 'integrität', 'integritaet', 'verfügbarkeit', 'verfuegbarkeit', 'confidentiality'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Drei BSI-Kategorien: normal, hoch, sehr hoch', en: 'Three BSI levels: normal, high, very high' },
        keywords: ['normal', 'sehr hoch', 'hoch', 'schutzbedarf'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Maximumprinzip: Höchster Schutzbedarf der darauf laufenden Anwendungen bestimmt den Server-Schutzbedarf', en: 'Maximum principle: highest hosted application need dictates server need' },
        keywords: ['maximumprinzip', 'höchste', 'hoechste', 'vererb', 'anwendung', 'übernimmt', 'uebernimmt'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Praxisbezug: Kumulationseffekt oder Verteilungseffekt / Trennung hochsensibler Dienste', en: 'Practical note: accumulation/distribution effect or service isolation' },
        keywords: ['kumulation', 'verteilung', 'trenn', 'isolier', 'schaden', 'existenz'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Die drei Grundwerte der Informationssicherheit sind Vertraulichkeit, Integrität und Verfügbarkeit (CIA). Der BSI IT-Grundschutz unterscheidet die drei Schutzbedarfskategorien „normal“, „hoch“ und „sehr hoch“. Nach dem Maximumprinzip erbt ein IT-System (z. B. Hypervisor/Server) für jedes Schutzziel jeweils den höchsten Schutzbedarf der darauf betriebenen Anwendungen; zusätzlich sind Kumulations- oder Verteilungseffekte zu beachten, weshalb hochsensible Dienste isoliert werden sollten.',
      en: 'The CIA triad comprises Confidentiality, Integrity, and Availability. BSI IT-Grundschutz defines three levels: normal, high, and very high. Under the maximum principle, a server inherits the highest protection need of all applications hosted on it, taking accumulation and distribution effects into account.',
    },
  },
  {
    id: 'txt_ap2p2_acid_sqli',
    examPart: 'AP2',
    moduleId: 'M7',
    lessonId: 'les_db_sql_advanced',
    operator: { de: 'Erläutern Sie', en: 'Explain' },
    title: {
      de: 'SQL-Injection verhindern & ACID-Eigenschaften von Datenbanktransaktionen',
      en: 'Preventing SQL Injection & ACID Database Transaction Properties',
    },
    prompt: {
      de: 'Erklären Sie, wie eine SQL-Injection entsteht und durch welche wirksamste Gegenmaßnahme im Code sie verhindert wird. Nennen Sie zudem die vier ACID-Eigenschaften von Datenbanktransaktionen.',
      en: 'Explain how SQL Injection occurs, name the most effective code-level defense against it, and list the four ACID properties of database transactions.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Ursache SQLi: Ungeprüfte Benutzereingaben werden direkt als String in SQL-Befehl verkettet', en: 'SQLi cause: untrusted user input concatenated directly into SQL strings' },
        keywords: ['eingabe', 'verkett', 'string', 'manipul', 'sql-befehl', 'input', 'concat'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Gegenmaßnahme: Prepared Statements / parametrisierte Abfragen (Code & Daten getrennt)', en: 'Defense: Prepared Statements / parameterized queries' },
        keywords: ['prepared statement', 'parametrisiert', 'platzhalter', 'getrennt', 'parameterized'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'ACID Teil 1: Atomicity (Atomarität) & Consistency (Konsistenz)', en: 'ACID part 1: Atomicity & Consistency' },
        keywords: ['atomar', 'atomicity', 'konsistenz', 'consistency', 'ganz oder gar nicht', 'rollback'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'ACID Teil 2: Isolation & Durability (Dauerhaftigkeit)', en: 'ACID part 2: Isolation & Durability' },
        keywords: ['isolation', 'dauerhaft', 'durability', 'permanent', 'commit'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Eine SQL-Injection entsteht, wenn ungeprüfte Benutzereingaben direkt per String-Verkettung in einen SQL-Befehl eingebaut werden, sodass Angreifer eigene SQL-Syntax einschleusen können. Die wirksamste Gegenmaßnahme sind Prepared Statements (parametrisierte Abfragen), die SQL-Code und Benutzereingaben strikt voneinander trennen. Die vier ACID-Eigenschaften für sichere Transaktionen lauten: Atomicity (Atomarität: ganz oder gar nicht/Rollback), Consistency (Konsistenz), Isolation (parallele Transaktionen stören sich nicht) und Durability (Dauerhaftigkeit nach Commit).',
      en: 'SQL Injection occurs when untrusted input is concatenated directly into SQL queries. The primary defense is Prepared Statements (parameterized queries), strictly separating code from data. The four ACID properties are Atomicity, Consistency, Isolation, and Durability.',
    },
  },
  {
    id: 'txt_ap2p2_ransomware_ir',
    examPart: 'AP2',
    moduleId: 'M6',
    lessonId: 'les_exp_attacks_defense',
    operator: { de: 'Beschreiben Sie', en: 'Describe' },
    title: {
      de: 'Incident Response bei Ransomware-Befall (Sofortmaßnahmen & DSGVO)',
      en: 'Ransomware Incident Response (Immediate Actions & GDPR)',
    },
    prompt: {
      de: 'Auf einem Arbeitsplatz-PC startet plötzlich eine Ransomware-Verschlüsselung. Beschreiben Sie die richtige Reihenfolge von drei technischen Sofortmaßnahmen (inkl. Begründung gegen hartes Ausschalten) sowie die Meldepflicht nach Art. 33 DSGVO.',
      en: 'Ransomware encryption suddenly triggers on an office PC. Describe three immediate technical response steps in order (including why not to hard power off) plus the GDPR Art. 33 notification duty.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Sofortige Netzwerktrennung (LAN ziehen / WLAN deaktivieren) zur Eindämmung', en: 'Immediate network isolation (unplug LAN / disable Wi-Fi)' },
        keywords: ['trenn', 'lan', 'kabel', 'wlan', 'isolier', 'netzwerk', 'eindämm', 'eindaemm'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Nicht hart ausschalten, um flüchtige Forensikdaten im RAM zu sichern', en: 'Do not hard power off to preserve volatile RAM forensic evidence' },
        keywords: ['ram', 'arbeitsspeicher', 'flüchtig', 'fluechtig', 'forensik', 'beweis', 'nicht ausschalt'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Kompromittierte Konten sperren, Backups prüfen & saubere Neuinstallation statt Lösegeld', en: 'Disable accounts, verify immutable backups & clean rebuild' },
        keywords: ['konto', 'sperr', 'backup', 'neuinstall', 'passwort', 'lösegeld', 'loesegeld', 'rebuild'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'DSGVO Art. 33: Meldung an Aufsichtsbehörde binnen 72 Stunden (bei Risiko für Betroffene)', en: 'GDPR Art. 33: report to supervisory authority within 72 hours' },
        keywords: ['72 stunden', '72 h', 'aufsichtsbehörde', 'aufsichtsbehoerde', 'datenschutz', 'art. 33', 'art 33', 'meldepflicht'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: '1) Den betroffenen Rechner sofort vom Netzwerk trennen (LAN-Kabel ziehen, WLAN aus), um eine Ausbreitung auf Netzlaufwerke und Server einzudämmen. 2) Das System nicht hart ausschalten, damit flüchtige Forensik-Spuren (Prozesse, Schlüssel, C2-Verbindungen) im Arbeitsspeicher (RAM) gesichert werden können. 3) Betroffene AD-Konten sperren, Offline-/Immutable-Backups prüfen und Systeme sauber neu installieren (kein Lösegeld). Sind personenbezogene Daten betroffen, muss der Vorfall nach Art. 33 DSGVO binnen 72 Stunden der Datenschutz-Aufsichtsbehörde gemeldet werden.',
      en: '1) Immediately isolate the host from the network (unplug Ethernet / disable Wi-Fi) to stop lateral spread. 2) Avoid hard power-off to preserve volatile forensic artifacts in RAM. 3) Disable compromised accounts, verify clean immutable backups, and rebuild cleanly. If personal data is impacted, notify the GDPR supervisory authority within 72 hours (Art. 33).',
    },
  },
  {
    id: 'txt_ap2p2_itil_incident_problem',
    examPart: 'AP2',
    moduleId: 'M8',
    lessonId: 'les_s3_itil_monitoring',
    operator: { de: 'Grenzen Sie ab', en: 'Distinguish' },
    title: {
      de: 'ITIL 4: Incident Management vs. Problem Management & Known Error',
      en: 'ITIL 4: Incident Management vs. Problem Management & Known Error',
    },
    prompt: {
      de: 'Ein Druckserver stürzt jeden Montagmorgen ab. Grenzen Sie Incident Management und Problem Management nach ITIL klar voneinander ab und erklären Sie die Begriffe „Workaround“ und „Known Error Database (KEDB)“.',
      en: 'A print server crashes every Monday morning. Clearly distinguish ITIL Incident Management from Problem Management and explain "Workaround" and "Known Error Database (KEDB)".',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Incident Management: schnellstmögliche Wiederherstellung des Normalbetriebs (Störungsbehebung)', en: 'Incident Management: restore normal service as quickly as possible' },
        keywords: ['incident', 'schnell', 'wiederherstell', 'normalbetrieb', 'störung', 'stoerung', 'restore'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Problem Management: dauerhafte Ursachenanalyse (Root Cause) zur Vermeidung künftiger Incidents', en: 'Problem Management: root-cause analysis to prevent recurring incidents' },
        keywords: ['problem', 'ursache', 'root cause', 'dauerhaft', 'vermeid', 'wiederkehr'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Workaround: vorübergehende Umgehungslösung bis zur endgültigen Behebung (Change)', en: 'Workaround: temporary mitigation until permanent fix' },
        keywords: ['workaround', 'umgehung', 'vorübergehend', 'voruebergehend', 'temporär', 'temporaer', 'neustart'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'KEDB (Known Error Database): Wissensdatenbank dokumentierter Fehlerursachen inkl. Workarounds', en: 'KEDB: repository of known root causes and workarounds' },
        keywords: ['kedb', 'known error', 'wissensdatenbank', 'dokumentiert', 'service desk'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Incident Management zielt auf die schnellstmögliche Wiederherstellung des vereinbarten Normalbetriebs bei einer akuten Störung (z. B. Neustart des Spoolers). Problem Management untersucht dagegen die tiefere, dauerhafte Ursache (Root Cause) wiederkehrender Incidents, um zukünftige Ausfälle nachhaltig (per Change) zu verhindern. Ein Workaround ist eine vorübergehende Umgehungslösung, die gemeinsam mit der analysierten Fehlerursache in der Known Error Database (KEDB) für den Service Desk dokumentiert wird.',
      en: 'Incident Management focuses on restoring normal service as fast as possible, while Problem Management performs root-cause analysis to eliminate recurring incidents permanently. A Workaround is a temporary bypass recorded alongside the diagnosed root cause in the Known Error Database (KEDB).',
    },
  },
  /* ---- AP2 WiSo EXPANSION (+5 -> 9 total) ---- */
  {
    id: 'txt_wiso_kschg',
    examPart: 'AP2',
    moduleId: 'M8',
    lessonId: 'les_s3_labor_law_bbig',
    operator: { de: 'Erläutern Sie', en: 'Explain' },
    title: {
      de: 'Kündigungsschutzgesetz (KSchG): Voraussetzungen, Gründe & Klagefrist',
      en: 'Dismissal Protection Act (KSchG): Prerequisites, Grounds & Filing Deadline',
    },
    prompt: {
      de: 'Nennen Sie die zwei Voraussetzungen für die Anwendbarkeit des Kündigungsschutzgesetzes (KSchG), die drei sozial gerechtfertigten Kündigungsgründe sowie die Frist für eine Kündigungsschutzklage beim Arbeitsgericht.',
      en: 'State the two prerequisites for KSchG protection, the three socially justified dismissal grounds, and the deadline to file a wrongful dismissal claim.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Voraussetzungen: Betrieb > 10 Arbeitnehmer UND Beschäftigung > 6 Monate (Wartezeit)', en: 'Prerequisites: > 10 employees AND > 6 months tenure' },
        keywords: ['10 arbeitnehmer', 'zehn', '6 monate', 'sechs monate', 'wartezeit', 'betriebsgröße', 'betriebsgroesse'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Kündigungsgründe: personenbedingt, verhaltensbedingt (i. d. R. mit Abmahnung), betriebsbedingt', en: 'Grounds: personal, behavioral (usually after warning), operational' },
        keywords: ['personenbedingt', 'verhaltensbedingt', 'betriebsbedingt', 'abmahnung'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Sozialauswahl bei betriebsbedingter Kündigung (Alter, Dauer, Unterhalt, Schwerbehinderung)', en: 'Social selection for operational dismissal' },
        keywords: ['sozialauswahl', 'unterhalt', 'betriebszugehörigkeit', 'lebensalter', 'schwerbehinder'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Klagefrist: 3 Wochen ab Zugang der schriftlichen Kündigung beim Arbeitsgericht', en: 'Filing deadline: 3 weeks from written receipt at labor court' },
        keywords: ['3 wochen', 'drei wochen', 'arbeitsgericht', 'zugang', 'klage'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Das Kündigungsschutzgesetz (KSchG) greift, wenn der Betrieb regelmäßig mehr als 10 Arbeitnehmer beschäftigt und das Arbeitsverhältnis länger als 6 Monate (Wartezeit) besteht. Eine ordentliche Kündigung ist dann nur sozial gerechtfertigt, wenn personenbedingte, verhaltensbedingte (i. d. R. nach vorheriger Abmahnung) oder betriebsbedingte Gründe (mit Sozialauswahl nach Betriebszugehörigkeit, Lebensalter, Unterhaltspflichten und Schwerbehinderung) vorliegen. Eine Kündigungsschutzklage muss innerhalb von 3 Wochen nach Zugang der schriftlichen Kündigung beim Arbeitsgericht erhoben werden.',
      en: 'KSchG applies to businesses with over 10 employees after 6 months of employment. Ordinary termination requires personal, behavioral (typically after a formal warning), or operational grounds (with social selection). Any wrongful dismissal claim must be filed within 3 weeks of written receipt at the labor court.',
    },
  },
  {
    id: 'txt_wiso_lieferverzug',
    examPart: 'AP2',
    moduleId: 'M8',
    lessonId: 'les_ihk_wiso_markt_wirtschaft_steuern',
    operator: { de: 'Prüfen & erläutern Sie', en: 'Assess & Explain' },
    title: {
      de: 'Lieferverzug beim Hardware-Einkauf: Voraussetzungen & Rechte des Käufers',
      en: 'Supplier Delivery Default: Prerequisites & Buyer Remedies',
    },
    prompt: {
      de: 'Ein Lieferant liefert bestellte Server zum vertraglich vereinbarten Fixdatum „15. Mai“ nicht. Nennen Sie die Voraussetzungen für den Lieferverzug (§ 286 BGB), wann eine Mahnung entbehrlich ist, und zwei Rechte des Käufers nach angemessener Nachfrist.',
      en: 'A vendor fails to deliver servers by the agreed calendar date "May 15". State the prerequisites for delivery default (§ 286 BGB), when a reminder is unnecessary, and two buyer remedies after a grace period.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Voraussetzungen: Fälligkeit, Nichtleistung trotz Möglichkeit, Verschulden (Vertretenmüssen)', en: 'Prerequisites: due date, non-delivery, fault' },
        keywords: ['fällig', 'faellig', 'verschuld', 'vertreten', 'nichtleistung', 'mahnung'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Kalendermäßig bestimmter Termin (z. B. 15. Mai) → Verzug tritt automatisch ohne Mahnung ein', en: 'Calendar-fixed date triggers default without reminder' },
        keywords: ['kalender', 'ohne mahnung', 'automatisch', 'entbehrlich', 'datum', '286'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Rechte ohne/vor Nachfrist: weiter auf Lieferung bestehen + Verzögerungsschaden', en: 'Immediate rights: insist on delivery + delay damages' },
        keywords: ['lieferung', 'erfüllung', 'erfuellung', 'verzögerungsschaden', 'verzoegerungsschaden'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Rechte nach erfolgloser Nachfrist: Rücktritt vom Vertrag und/oder Schadensersatz statt der Leistung (Deckungskauf)', en: 'After grace period: rescission and/or damages in lieu (cover purchase)' },
        keywords: ['nachfrist', 'rücktritt', 'ruecktritt', 'schadensersatz', 'deckungskauf', 'rescission'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Voraussetzungen für Lieferverzug (§ 286 BGB) sind Fälligkeit, Nichtleistung und Verschulden des Lieferanten. Da ein kalendermäßig bestimmter Liefertermin („15. Mai“) vereinbart wurde, ist eine Mahnung entbehrlich – der Lieferant gerät automatisch ab dem 16. Mai in Verzug. Der Käufer kann weiterhin Erfüllung plus Ersatz des Verzögerungsschadens verlangen oder nach erfolgloser angemessener Nachfrist vom Vertrag zurücktreten und Schadensersatz statt der Leistung (z. B. Mehrkosten eines Deckungskaufs) fordern.',
      en: 'Delivery default (§ 286 BGB) requires due date, non-delivery, and fault. Because a fixed calendar date was agreed, no reminder is needed. The buyer may demand performance plus delay damages, or after a reasonable grace period rescind the contract and claim damages in lieu of performance (e.g., cover purchase costs).',
    },
  },
  {
    id: 'txt_wiso_tarif_streik',
    examPart: 'AP2',
    moduleId: 'M8',
    lessonId: 'les_s3_labor_law_bbig',
    operator: { de: 'Erläutern Sie', en: 'Explain' },
    title: {
      de: 'Tarifautonomie, Friedenspflicht & rechtmäßiger Streik',
      en: 'Collective Bargaining Autonomy, Peace Obligation & Legal Strike',
    },
    prompt: {
      de: 'Erläutern Sie, wer die Tarifvertragsparteien sind (Tarifautonomie), was die Friedenspflicht bedeutet und welche drei Voraussetzungen ein rechtmäßiger Arbeitskampf (Streik) erfüllen muss.',
      en: 'Explain who the collective bargaining parties are, what the peace obligation means, and three legal prerequisites for a lawful strike.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Tarifparteien: Gewerkschaften und Arbeitgeberverbände (bzw. einzelner Arbeitgeber; ohne Staat)', en: 'Parties: trade unions and employer associations (without state)' },
        keywords: ['gewerkschaft', 'arbeitgeberverband', 'arbeitgeberverbände', 'tarifautonomie', 'ohne staat'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Friedenspflicht: Während laufender Tarifverträge sind Streiks/Aussperrungen unzulässig', en: 'Peace obligation: no strikes while collective agreement is in force' },
        keywords: ['friedenspflicht', 'laufzeit', 'laufend', 'unzulässig', 'unzulaessig', 'verboten'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Voraussetzungen Streik: Ende Friedenspflicht, Scheitern der Verhandlungen/Schlichtung, Urabstimmung (75 %)', en: 'Strike rules: expired peace duty, failed talks, 75% ballot' },
        keywords: ['urabstimmung', '75', 'schlichtung', 'gescheitert', 'verhandlung'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Träger & Verhältnismäßigkeit: Nur Gewerkschaft ruft auf (kein wilder Streik), Ultima Ratio', en: 'Union-led & proportionality (no wildcat strike, ultima ratio)' },
        keywords: ['ultima ratio', 'verhältnismäß', 'verhaeltnismaess', 'wilder streik', 'aufruf', 'lohn'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Im Rahmen der Tarifautonomie handeln Gewerkschaften und Arbeitgeberverbände (oder einzelne Arbeitgeber beim Haustarif) Löhne und Arbeitsbedingungen frei ohne staatliche Einmischung aus. Die Friedenspflicht verbietet Arbeitskämpfe während der Laufzeit eines gültigen Tarifvertrags. Ein rechtmäßiger Streik erfordert: 1) Ablauf der Friedenspflicht und Scheitern der Verhandlungen/Schlichtung (Ultima Ratio), 2) Aufruf durch eine Gewerkschaft (kein wilder Streik) sowie 3) in der Regel eine Urabstimmung der Mitglieder (meist mind. 75 % Zustimmung) unter Wahrung der Verhältnismäßigkeit.',
      en: 'Under collective bargaining autonomy, trade unions and employer associations negotiate terms without state interference. The peace obligation bans strikes during active agreements. A lawful strike requires expired peace duty and failed negotiations (ultima ratio), union call (no wildcat strikes), and typically a 75% member ballot respecting proportionality.',
    },
  },
  {
    id: 'txt_wiso_prokura_hv',
    examPart: 'AP2',
    moduleId: 'M8',
    lessonId: 'les_s3_social_insurance_legal',
    operator: { de: 'Grenzen Sie ab', en: 'Distinguish' },
    title: {
      de: 'Handelsrecht: Prokura (§ 49 HGB) vs. Handlungsvollmacht (§ 54 HGB)',
      en: 'Commercial Law: Prokura (§ 49 HGB) vs. Commercial Power of Attorney (§ 54 HGB)',
    },
    prompt: {
      de: 'Grenzen Sie Prokura und Handlungsvollmacht hinsichtlich Umfang, Eintragung ins Handelsregister, Unterschriftszusatz sowie zweier Geschäfte ab, die selbst ein Prokurist NICHT vornehmen darf.',
      en: 'Distinguish Prokura from Handlungsvollmacht regarding scope, commercial register entry, signature prefix, and two acts even a Prokurist may NOT perform.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Prokura: sehr umfassend (alle gewöhnlichen & außergewöhnlichen Geschäfte), Handelsregistereintrag, „ppa.“', en: 'Prokura: broad scope, Commercial Register entry, "ppa."' },
        keywords: ['ppa', 'handelsregister', 'außergewöhnlich', 'aussergewoehnlich', 'umfassend', '49 hgb'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Handlungsvollmacht: nur branchenübliche/gewöhnliche Geschäfte, kein HR-Eintrag, „i. V.“', en: 'Handlungsvollmacht: ordinary business only, no register entry, "i. V."' },
        keywords: ['i. v.', 'i.v.', 'branchenüblich', 'branchenueblich', 'gewöhnlich', 'gewoehnlich', 'kein handelsregister', '54 hgb'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Verbotene Geschäfte für Prokurist 1: Grundstücke belasten/veräußern (ohne Sonderklausel), Privatgeschäfte', en: 'Prohibited act 1: selling/mortgaging real estate without special clause' },
        keywords: ['grundstück', 'grundstueck', 'immobilie', 'belasten', 'veräußern', 'veraeussern'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Verbotene Geschäfte für Prokurist 2: Jahresabschluss/Bilanz unterschreiben, Insolvenz anmelden, Prokura erteilen, Firma löschen', en: 'Prohibited act 2: signing annual balance sheet, filing bankruptcy, granting Prokura' },
        keywords: ['bilanz', 'jahresabschluss', 'insolvenz', 'prokura erteilen', 'geschäft aufgeben', 'geschaeft aufgeben', 'löschung'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Die Prokura (§ 49 HGB) ermächtigt zu allen gewöhnlichen und außergewöhnlichen Geschäften eines Handelsgewerbes, wird ins Handelsregister eingetragen und mit „ppa.“ gezeichnet. Die Handlungsvollmacht (§ 54 HGB) umfasst dagegen nur gewöhnliche, branchenübliche Geschäfte, wird nicht ins Handelsregister eingetragen und mit „i. V.“ gezeichnet. Selbst ein Prokurist darf ohne Sondervollmacht keine Grundstücke veräußern oder belasten und niemals den Jahresabschluss/die Bilanz unterzeichnen, Insolvenz anmelden oder selbst Prokura erteilen.',
      en: 'Prokura (§ 49 HGB) covers ordinary and extraordinary commercial transactions, requires Commercial Register entry, and uses "ppa.". Handlungsvollmacht (§ 54 HGB) covers only ordinary business, is not registered, and uses "i. V.". Even a Prokurist cannot sell/mortgage real estate without special authorization, sign the annual balance sheet, file insolvency, or grant Prokura.',
    },
  },
  {
    id: 'txt_wiso_hgb_ruegepflicht',
    examPart: 'AP2',
    moduleId: 'M8',
    lessonId: 'les_ihk_wiso_markt_wirtschaft_steuern',
    operator: { de: 'Prüfen & begründen Sie', en: 'Assess & Justify' },
    title: {
      de: 'Zweiseitiger Handelskauf: Untersuchungs- & Rügepflicht (§ 377 HGB)',
      en: 'B2B Commercial Purchase: Duty to Inspect & Notify Defects (§ 377 HGB)',
    },
    prompt: {
      de: 'Die Oldenburger IT-Services GmbH kauft 30 Monitore bei einem Großhändler (GmbH) und lagert die Pakete ungeöffnet vier Wochen ein. Beim Auspacken zeigen fünf Geräte offensichtliche Transportschäden. Prüfen Sie die Rechtslage nach § 377 HGB (offener vs. versteckter Mangel & Rechtsfolge).',
      en: 'An IT GmbH buys 30 monitors from a wholesale GmbH and leaves boxes unopened for four weeks before discovering obvious damage on five units. Assess the legal outcome under § 377 HGB (obvious vs. hidden defects & consequence).',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Zweiseitiger Handelskauf (B2B zwischen zwei Kaufleuten / GmbHs) → § 377 HGB gilt', en: 'Bilateral commercial sale (two merchants/GmbHs) → § 377 HGB applies' },
        keywords: ['zweiseitig', 'handelskauf', 'kaufleute', 'kaufmann', 'b2b', '377'],
        points: 2,
      },
      {
        id: 'c2',
        label: { de: 'Unverzügliche Untersuchungs- und Rügepflicht bei offenen Mängeln', en: 'Prompt duty to inspect and report obvious defects' },
        keywords: ['unverzüglich', 'unverzueglich', 'prüf', 'pruef', 'untersuch', 'rüge', 'ruege', 'offen'],
        points: 2,
      },
      {
        id: 'c3',
        label: { de: 'Rechtsfolge nach 4 Wochen: Ware gilt als genehmigt → Verlust der Gewährleistungsrechte', en: 'Consequence after 4 weeks: goods deemed approved → warranty rights lost' },
        keywords: ['genehmigt', 'verlust', 'verliert', 'keine gewährleistung', 'keine gewaehrleistung', 'verwirkt'],
        points: 2,
      },
      {
        id: 'c4',
        label: { de: 'Ausnahme: Versteckte Mängel müssen erst unverzüglich nach Entdeckung gerügt werden (oder Arglist)', en: 'Exception: hidden defects reported promptly upon discovery (or fraud)' },
        keywords: ['versteckt', 'verdeckt', 'entdeckung', 'arglist', 'hidden'],
        points: 2,
      },
    ],
    modelAnswer: {
      de: 'Da beide Vertragspartner Kaufleute (GmbHs) sind, liegt ein zweiseitiger Handelskauf vor, sodass die Untersuchungs- und Rügepflicht nach § 377 HGB gilt. Offene Mängel (wie offensichtliche Transportschäden) müssen unverzüglich nach Ablieferung geprüft und gerügt werden. Durch das vierwöchige ungeöffnete Einlagern gilt die Ware rechtlich als genehmigt – der Käufer verliert seine Gewährleistungsansprüche (anders wäre es nur bei versteckten Mängeln, die unverzüglich nach Entdeckung gerügt werden, oder bei Arglist des Verkäufers).',
      en: 'Because both parties are merchants (GmbHs), this is a bilateral commercial sale governed by § 377 HGB. Obvious defects must be inspected and reported without undue delay upon delivery. Leaving boxes unopened for four weeks deems the goods legally approved, forfeiting warranty rights (exceptions apply only to hidden defects reported promptly upon discovery or seller fraud).',
    },
  },
];
