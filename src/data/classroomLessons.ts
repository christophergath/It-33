import type {
  ClassroomLesson,
  ClassroomStageId,
  ClassroomSubjectId,
  LernfeldId,
} from '../types/classroom';
import type { LocalizedText } from '../types/core';
import { STAGE_0_LESSONS } from './classroom/stage0Lessons';
import { STAGE_1_LESSONS } from './classroom/stage1Lessons';
import { STAGE_2_LESSONS_A } from './classroom/stage2LessonsPartA';
import { STAGE_2_LESSONS_B } from './classroom/stage2LessonsPartB';
import { STAGE_3_LESSONS } from './classroom/stage3Lessons';
import { LESSON_DNS_EMAIL_SECURITY } from './classroom/dnsEmailLesson';
import { EXPANSION_FISI_LESSONS } from './classroom/expansionLessons';
import { WEB_OS_MASTERY_LESSONS } from './classroom/webOsMasteryLessons';
import { IHK_EXPANSION_LESSONS_A } from './classroom/ihkExpansionPartA';
import { IHK_EXPANSION_LESSONS_B } from './classroom/ihkExpansionPartB';
import { IHK_OLDENBURG_LESSONS_A } from './classroom/ihkOldenburgLessonsPartA';
import { IHK_OLDENBURG_LESSONS_B } from './classroom/ihkOldenburgLessonsPartB';
import { enrichClassroomLesson } from './classroom/lessonDeepening';

export interface ClassroomStageMeta {
  id: ClassroomStageId;
  badge: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  levelHint: LocalizedText;
}

export interface ClassroomSubjectMeta {
  id: ClassroomSubjectId;
  label: LocalizedText;
}

export interface ClassroomLernfeldMeta {
  id: LernfeldId;
  code: string;
  year: 1 | 2 | 3;
  examHint: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
}

export const CLASSROOM_STAGES: ClassroomStageMeta[] = [
  {
    id: 'einstieg',
    badge: { de: 'Stufe 0', en: 'Stage 0' },
    title: { de: 'Einstieg & Vorkurs', en: 'Foundations & Bridge' },
    subtitle: {
      de: 'Elektrotechnik, IT-Mathe, Topologien/CSMA, Office, Windows 11 Admin & Shortcuts, HTML5/CSS3 & Hardware — ab 10. Klasse erklärt',
      en: 'Electrical basics, IT math, topologies/CSMA, Office, Windows 11 admin & shortcuts, HTML5/CSS3 & hardware — from grade 10',
    },
    levelHint: { de: 'Ohne Vorkenntnisse', en: 'No prerequisites' },
  },
  {
    id: 'ap1',
    badge: { de: 'Stufe 1', en: 'Stage 1' },
    title: { de: 'IHK AP1 · Einrichtung IT-Arbeitsplatz', en: 'IHK AP1 · IT Workplace Setup' },
    subtitle: {
      de: 'OSI, IPv4/DHCP/DNS, Green IT/PUE/DIN 66399, ERP/GoBD/BPMN, KI & EU AI Act, Schutzbedarf, Git, PowerShell, Python & DSGVO',
      en: 'OSI, IPv4/DHCP/DNS, Green IT/PUE/DIN 66399, ERP/GoBD/BPMN, AI & EU AI Act, risk, Git, PowerShell, Python & GDPR',
    },
    levelHint: { de: '20 % Abschlussnote', en: '20% final grade' },
  },
  {
    id: 'ap2',
    badge: { de: 'Stufe 2', en: 'Stage 2' },
    title: { de: 'IHK AP2 · FISI-Kernsysteme', en: 'IHK AP2 · Core FISI Systems' },
    subtitle: {
      de: 'CIDR/VLSM, IPv6, CPS/IoT/MQTT, SNMPv3/Monitoring, NoSQL/CAP, DevOps/CI-CD, ISO 27001/NIS-2, IAM/802.1X, AD, Linux & SQL',
      en: 'CIDR/VLSM, IPv6, CPS/IoT/MQTT, SNMPv3/monitoring, NoSQL/CAP, DevOps/CI-CD, ISO 27001/NIS2, IAM/802.1X, AD, Linux & SQL',
    },
    levelHint: { de: '30 % Abschlussnote', en: '30% final grade' },
  },
  {
    id: 'pruefung',
    badge: { de: 'Stufe 3', en: 'Stage 3' },
    title: { de: 'Prüfung, WiSo, 50-%-Projekt & Psychologie', en: 'Exams, WiSo, 50% Project & Psychology' },
    subtitle: {
      de: 'CPM-Netzplan, QM/ISO 9001/FMEA, AO 2020 & ZPA-Operatoren, ITIL/SLA, Marktwirtschaft/Kaufvertrag, Lizenzen, ROI/TCO & Anti-Blackout',
      en: 'CPM network, QM/ISO 9001/FMEA, AO 2020 & ZPA verbs, ITIL/SLA, market economy/contracts, licenses, ROI/TCO & exam calm',
    },
    levelHint: { de: '50 % Projekt + WiSo', en: '50% Project + WiSo' },
  },
];

export const CLASSROOM_LERNFELDER: ClassroomLernfeldMeta[] = [
  {
    id: 'lf1',
    code: 'LF1',
    year: 1,
    examHint: { de: 'AP1 · WiSo', en: 'AP1 · WiSo' },
    title: { de: 'Unternehmen & eigene Rolle', en: 'Company & Own Role' },
    summary: {
      de: 'Beschaffung, Arbeitsrecht, BBiG, Sozialversicherung, Lernen & Fachgespräch',
      en: 'Procurement, labor law, apprenticeship law, social security, study & Q&A',
    },
  },
  {
    id: 'lf2',
    code: 'LF2',
    year: 1,
    examHint: { de: 'AP1', en: 'AP1' },
    title: { de: 'Arbeitsplätze nach Kundenwunsch', en: 'Client Workplaces' },
    summary: {
      de: 'Elektrotechnik, Hardware, Ergonomie, Windows 11 Admin, Shortcuts, Windows-Terminal & Office',
      en: 'Electrical basics, hardware, ergonomics, Windows 11 admin, shortcuts, Windows terminal & Office',
    },
  },
  {
    id: 'lf3',
    code: 'LF3',
    year: 1,
    examHint: { de: 'AP1', en: 'AP1' },
    title: { de: 'Clients in Netzwerke einbinden', en: 'Connecting Clients to Networks' },
    summary: {
      de: 'Binär/Hex, Datenraten, OSI, Verkabelung EN 50173, IPv4, DHCP, DNS & TCP-Flow',
      en: 'Binary/Hex, data rates, OSI, cabling EN 50173, IPv4, DHCP, DNS & TCP flow',
    },
  },
  {
    id: 'lf4',
    code: 'LF4',
    year: 1,
    examHint: { de: 'AP1', en: 'AP1' },
    title: { de: 'Schutzbedarfsanalyse', en: 'Protection Needs Analysis' },
    summary: {
      de: 'DSGVO, CIA-Triade, TOM nach Art. 32 & 72h-Meldepflicht',
      en: 'GDPR, CIA triad, Art. 32 TOMs & 72h breach notification',
    },
  },
  {
    id: 'lf5',
    code: 'LF5',
    year: 1,
    examHint: { de: 'AP1 · AP2', en: 'AP1 · AP2' },
    title: { de: 'Software zur Datenverwaltung', en: 'Software & Automation' },
    summary: {
      de: 'Linux-Terminal, PowerShell, Bash, HTML5/CSS3, JavaScript, PHP, Java OOP, Python & UML',
      en: 'Linux terminal, PowerShell, Bash, HTML5/CSS3, JavaScript, PHP, Java OOP, Python & UML',
    },
  },
  {
    id: 'lf6',
    code: 'LF6',
    year: 1,
    examHint: { de: 'AP1 · AP2', en: 'AP1 · AP2' },
    title: { de: 'Serviceanfragen bearbeiten', en: 'Handling Service Requests' },
    summary: {
      de: 'Vertragsarten, Lasten-/Pflichtenheft, ITIL, SLA & Monitoring',
      en: 'Contract types, requirements specs, ITIL, SLA & monitoring',
    },
  },
  {
    id: 'lf7',
    code: 'LF7',
    year: 2,
    examHint: { de: 'AP2', en: 'AP2' },
    title: { de: 'Storage, USV & Rechenzentrum', en: 'Storage, UPS & Data Center' },
    summary: {
      de: 'RAID, 3-2-1-Backup, NAS/SAN/iSCSI, USV-Klassen & RZ-Verfügbarkeit',
      en: 'RAID, 3-2-1 backups, NAS/SAN/iSCSI, UPS classes & datacenter uptime',
    },
  },
  {
    id: 'lf8',
    code: 'LF8',
    year: 2,
    examHint: { de: 'AP2', en: 'AP2' },
    title: { de: 'Daten systemübergreifend bereitstellen', en: 'Cross-System Data & SQL' },
    summary: {
      de: 'ER-Modell, Normalisierung (1.–3. NF), SQL-Joins & Transaktionen',
      en: 'ER modeling, normalization (1NF–3NF), SQL joins & transactions',
    },
  },
  {
    id: 'lf9',
    code: 'LF9',
    year: 2,
    examHint: { de: 'AP2', en: 'AP2' },
    title: { de: 'Netzwerke & Dienste bereitstellen', en: 'Networks & Core Services' },
    summary: {
      de: 'VLSM, IPv6, VLAN, Routing/NAT/ARP, Wireshark-Analyse, VoIP & Mail-Security',
      en: 'VLSM, IPv6, VLAN, routing/NAT/ARP, Wireshark analysis, VoIP & mail security',
    },
  },
  {
    id: 'lf10a',
    code: 'LF10a',
    year: 3,
    examHint: { de: 'AP2 FISI', en: 'AP2 FISI' },
    title: { de: 'Serverdienste administrieren', en: 'Server Administration' },
    summary: {
      de: 'Active Directory, GPO/NTFS, WSUS/PXE, Linux-Server, Virtualisierung & Cloud',
      en: 'Active Directory, GPO/NTFS, WSUS/PXE, Linux server, virtualization & cloud',
    },
  },
  {
    id: 'lf11a',
    code: 'LF11a',
    year: 3,
    examHint: { de: 'AP2 FISI', en: 'AP2 FISI' },
    title: { de: 'Betrieb & IT-Sicherheit', en: 'Operations & IT Security' },
    summary: {
      de: 'Firewall/DMZ, Kryptografie/PKI, SQLi, ARP-Spoofing, XSS & Ransomware-Abwehr',
      en: 'Firewall/DMZ, cryptography/PKI, SQLi, ARP spoofing, XSS & ransomware defense',
    },
  },
  {
    id: 'lf12a',
    code: 'LF12a',
    year: 3,
    examHint: { de: 'AP2 · Projekt', en: 'AP2 · Project' },
    title: { de: 'Kundenspezifische Systemintegration', en: 'Customer System Integration' },
    summary: {
      de: 'CPM-Netzplan, Abschlussprojekt, Lizenzen/Urheberrecht & ROI/TCO-Rechnung',
      en: 'CPM scheduling, capstone project, licensing/IP law & ROI/TCO economics',
    },
  },
];

export const CLASSROOM_SUBJECTS: ClassroomSubjectMeta[] = [
  { id: 'elektrotechnik', label: { de: 'Elektrotechnik', en: 'Electrical' } },
  { id: 'it_mathe', label: { de: 'IT-Mathe', en: 'IT Math' } },
  { id: 'word', label: { de: 'Word', en: 'Word' } },
  { id: 'excel', label: { de: 'Excel', en: 'Excel' } },
  { id: 'powerpoint', label: { de: 'PowerPoint & Doku', en: 'PowerPoint & Docs' } },
  { id: 'windows', label: { de: 'Windows & Server', en: 'Windows & Server' } },
  { id: 'linux', label: { de: 'Linux', en: 'Linux' } },
  { id: 'hardware', label: { de: 'Hardware & Storage', en: 'Hardware & Storage' } },
  { id: 'netzwerk', label: { de: 'Netzwerk & Cloud', en: 'Networking & Cloud' } },
  { id: 'sicherheit', label: { de: 'IT-Sicherheit', en: 'IT Security' } },
  { id: 'datenbanken', label: { de: 'Datenbanken & SQL', en: 'Databases & SQL' } },
  { id: 'programmierung', label: { de: 'Code & Skripte', en: 'Code & Scripting' } },
  { id: 'bwl_wiso', label: { de: 'BWL, Recht & WiSo', en: 'Business, Law & WiSo' } },
  { id: 'lernpsychologie', label: { de: 'Lernpsychologie', en: 'Study Psychology' } },
];

export const CLASSROOM_LESSONS: ClassroomLesson[] = [
  ...STAGE_0_LESSONS,
  ...STAGE_1_LESSONS,
  ...STAGE_2_LESSONS_A,
  ...STAGE_2_LESSONS_B,
  LESSON_DNS_EMAIL_SECURITY,
  ...STAGE_3_LESSONS,
  ...EXPANSION_FISI_LESSONS,
  ...WEB_OS_MASTERY_LESSONS,
  ...IHK_EXPANSION_LESSONS_A,
  ...IHK_EXPANSION_LESSONS_B,
  ...IHK_OLDENBURG_LESSONS_A,
  ...IHK_OLDENBURG_LESSONS_B,
]
  .map(enrichClassroomLesson)
  .sort((a, b) => a.order - b.order)
  .map((lesson, idx) => ({ ...lesson, order: idx + 1 }));

export const CLASSROOM_STAGE_MAP: Record<ClassroomStageId, ClassroomStageMeta> = Object.fromEntries(
  CLASSROOM_STAGES.map((stage) => [stage.id, stage])
) as Record<ClassroomStageId, ClassroomStageMeta>;

export const CLASSROOM_SUBJECT_MAP: Record<ClassroomSubjectId, ClassroomSubjectMeta> = Object.fromEntries(
  CLASSROOM_SUBJECTS.map((subj) => [subj.id, subj])
) as Record<ClassroomSubjectId, ClassroomSubjectMeta>;

export const CLASSROOM_LERNFELD_MAP: Record<LernfeldId, ClassroomLernfeldMeta> = Object.fromEntries(
  CLASSROOM_LERNFELDER.map((lf) => [lf.id, lf])
) as Record<LernfeldId, ClassroomLernfeldMeta>;

