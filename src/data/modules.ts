import type { ModuleMetadata } from '../types/curriculum';

export const MODULES: ModuleMetadata[] = [
  {
    id: 'M1',
    code: 'M1',
    name: { de: 'Netzwerktechnik & Protokolle', en: 'Networking & Protocols' },
    shortName: { de: 'Netzwerk', en: 'Network' },
    description: {
      de: 'OSI-Modell, TCP/IP, IPv4/IPv6 Subnetting, VLAN 802.1Q, STP, DNS, DHCP, NAT & Well-Known Ports.',
      en: 'OSI model, TCP/IP, IPv4/IPv6 subnetting, VLAN 802.1Q, STP, DNS, DHCP, NAT & well-known ports.',
    },
    examPart: 'AP1/AP2',
    examWeight: 20,
    icon: 'Network',
    topics: [
      { de: 'OSI & TCP/IP Referenzmodell', en: 'OSI & TCP/IP Reference Model' },
      { de: 'CIDR, VLSM & IPv6', en: 'CIDR, VLSM & IPv6' },
      { de: 'VLAN 802.1Q, STP & Routing', en: 'VLAN 802.1Q, STP & Routing' },
      { de: 'DNS, DHCP (DORA) & NAT/PAT', en: 'DNS, DHCP (DORA) & NAT/PAT' },
    ],
  },
  {
    id: 'M2',
    code: 'M2',
    name: { de: 'Hardware, Strom & USV', en: 'Hardware, Power & UPS' },
    shortName: { de: 'Hardware', en: 'Hardware' },
    description: {
      de: 'CPU-Architektur, ECC RAM, UEFI/Secure Boot, Dateisysteme (NTFS/ext4), USV-Dimensionierung & Stromkosten.',
      en: 'CPU architecture, ECC RAM, UEFI/Secure Boot, filesystems (NTFS/ext4), UPS sizing & power math.',
    },
    examPart: 'AP1',
    examWeight: 12,
    icon: 'Cpu',
    topics: [
      { de: 'CPU Cache, Kerne & ECC RAM', en: 'CPU Cache, Cores & ECC RAM' },
      { de: 'UEFI, GPT & Secure Boot', en: 'UEFI, GPT & Secure Boot' },
      { de: 'NTFS vs. ext4 & Journaling', en: 'NTFS vs. ext4 & Journaling' },
      { de: 'USV-Klassen (VFI/VI/VFD) & kWh', en: 'UPS Classes (VFI/VI/VFD) & kWh' },
    ],
  },
  {
    id: 'M3',
    code: 'M3',
    name: { de: 'Server, Linux & Active Directory', en: 'Server, Linux & Active Directory' },
    shortName: { de: 'Server/OS', en: 'Server/OS' },
    description: {
      de: 'Linux-Rechte (chmod/chown), systemd, /etc-Konfiguration, Active Directory GPOs/FSMO, Logs & Skripting.',
      en: 'Linux permissions (chmod/chown), systemd, /etc configs, Active Directory GPOs/FSMO, logs & scripting.',
    },
    examPart: 'AP2',
    examWeight: 14,
    icon: 'Terminal',
    topics: [
      { de: 'Linux Rechte & systemd', en: 'Linux Permissions & systemd' },
      { de: 'Active Directory, GPOs & FSMO', en: 'Active Directory, GPOs & FSMO' },
      { de: 'Windows Event Logs & Syslog', en: 'Windows Event Logs & Syslog' },
      { de: 'Bash & PowerShell Grundlagen', en: 'Bash & PowerShell Basics' },
    ],
  },
  {
    id: 'M4',
    code: 'M4',
    name: { de: 'Virtualisierung & Cloud', en: 'Virtualization & Cloud' },
    shortName: { de: 'Cloud/VM', en: 'Cloud/VM' },
    description: {
      de: 'Typ-1 vs. Typ-2 Hypervisor, vCPU-Overcommitment, Docker-Container vs. VMs, IaaS/PaaS/SaaS Matrix.',
      en: 'Type 1 vs. Type 2 hypervisors, vCPU overcommitment, Docker containers vs. VMs, IaaS/PaaS/SaaS matrix.',
    },
    examPart: 'AP2',
    examWeight: 10,
    icon: 'Cloud',
    topics: [
      { de: 'Hypervisor Typ 1 & Typ 2', en: 'Type 1 & Type 2 Hypervisors' },
      { de: 'Live-Migration & HA-Cluster', en: 'Live Migration & HA Clusters' },
      { de: 'Docker Container & Images', en: 'Docker Containers & Images' },
      { de: 'IaaS, PaaS, SaaS Verantwortung', en: 'IaaS, PaaS, SaaS Responsibility' },
    ],
  },
  {
    id: 'M5',
    code: 'M5',
    name: { de: 'Storage, RAID & Backup', en: 'Storage, RAID & Backup' },
    shortName: { de: 'Storage', en: 'Storage' },
    description: {
      de: 'RAID 0/1/5/6/10 Formeln, Hot Spare, NAS vs. SAN (iSCSI/FC), 3-2-1-1-0 Regel, Voll/Ink/Diff & RTO/RPO.',
      en: 'RAID 0/1/5/6/10 math, hot spare, NAS vs. SAN (iSCSI/FC), 3-2-1-1-0 rule, Full/Inc/Diff & RTO/RPO.',
    },
    examPart: 'AP1/AP2',
    examWeight: 12,
    icon: 'HardDrive',
    topics: [
      { de: 'RAID 0, 1, 5, 6, 10 & Hot Spare', en: 'RAID 0, 1, 5, 6, 10 & Hot Spare' },
      { de: 'NAS (SMB/NFS) vs. SAN (iSCSI/FC)', en: 'NAS (SMB/NFS) vs. SAN (iSCSI/FC)' },
      { de: '3-2-1-1-0 Backup-Strategie', en: '3-2-1-1-0 Backup Strategy' },
      { de: 'RTO, RPO & Wiederherstellung', en: 'RTO, RPO & Recovery Chains' },
    ],
  },
  {
    id: 'M6',
    code: 'M6',
    name: { de: 'IT-Sicherheit & DSGVO', en: 'IT Security & GDPR' },
    shortName: { de: 'Security', en: 'Security' },
    description: {
      de: 'Stateful Firewalls, DMZ, IPSec/WireGuard VPN, Kryptografie & PKI, Angriffe (SQLi/XSS/MitM) & DSGVO Art. 32.',
      en: 'Stateful firewalls, DMZ, IPSec/WireGuard VPN, cryptography & PKI, attacks (SQLi/XSS/MitM) & GDPR Art. 32.',
    },
    examPart: 'AP1/AP2',
    examWeight: 14,
    icon: 'ShieldCheck',
    topics: [
      { de: 'Firewalls, DMZ & VPN (IPSec/WG)', en: 'Firewalls, DMZ & VPN (IPSec/WG)' },
      { de: 'Symmetrisch vs. Asymmetrisch & PKI', en: 'Symmetric vs. Asymmetric & PKI' },
      { de: 'SQLi, XSS, MitM & Phishing', en: 'SQLi, XSS, MitM & Phishing' },
      { de: 'DSGVO Art. 32 TOMs & Schutzziele', en: 'GDPR Art. 32 TOMs & CIA Triad' },
    ],
  },
  {
    id: 'M7',
    code: 'M7',
    name: { de: 'Datenbanken & Programmierung', en: 'Databases & Code' },
    shortName: { de: 'DB/Code', en: 'DB/Code' },
    description: {
      de: 'ERM-Modellierung, Normalisierung (1NF–3NF), SQL (SELECT, JOIN, GROUP BY), Schleifen & Pseudocode-Trace.',
      en: 'ERM modeling, normalization (1NF–3NF), SQL (SELECT, JOIN, GROUP BY), loops & pseudocode tracing.',
    },
    examPart: 'AP1/AP2',
    examWeight: 9,
    icon: 'Database',
    topics: [
      { de: 'ERM, Primär- & Fremdschlüssel', en: 'ERM, Primary & Foreign Keys' },
      { de: 'Normalisierung 1NF, 2NF, 3NF', en: 'Normalization 1NF, 2NF, 3NF' },
      { de: 'SQL SELECT, JOIN & GROUP BY', en: 'SQL SELECT, JOIN & GROUP BY' },
      { de: 'Pseudocode, Arrays & Schleifen', en: 'Pseudocode, Arrays & Loops' },
    ],
  },
  {
    id: 'M8',
    code: 'M8',
    name: { de: 'Projektmanagement & WiSo', en: 'Project Mgmt & Business' },
    shortName: { de: 'PM/WiSo', en: 'PM/Biz' },
    description: {
      de: 'Netzplan (FAZ/FEZ/SAZ/SEZ/GP/FP), GANTT, Nutzwertanalyse, Angebotsvergleich, Werk-/Dienstvertrag & SLAs.',
      en: 'Critical path (CPM), GANTT, weighted scoring, vendor comparison, contract law & SLA availability math.',
    },
    examPart: 'AP1/AP2',
    examWeight: 9,
    icon: 'Briefcase',
    topics: [
      { de: 'Netzplantechnik & Kritischer Pfad', en: 'Network Diagrams & Critical Path' },
      { de: 'Nutzwertanalyse & Angebotsvergleich', en: 'Weighted Scoring & Quotes' },
      { de: 'Werkvertrag vs. Dienstvertrag', en: 'Work vs. Service Contracts' },
      { de: 'SLA-Verfügbarkeit (99,9% Rechnung)', en: 'SLA Availability (99.9% Math)' },
    ],
  },
];

export function getModuleById(id: string): ModuleMetadata | undefined {
  return MODULES.find((m) => m.id === id);
}
