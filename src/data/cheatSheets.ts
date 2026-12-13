import type { LocalizedText } from '../types/core';
import type { ExamPart } from '../types/curriculum';

export type CheatSheetCategory = 'ihk_net' | 'os_cli' | 'web_code_sql' | 'hw_bwl';

export interface CheatSheetSection {
  id: string;
  category: CheatSheetCategory;
  examPart: ExamPart;
  title: LocalizedText;
  subtitle: LocalizedText;
  columns: LocalizedText[];
  rows: string[][];
}

export const CHEAT_SHEET_CATEGORIES: Array<{
  id: CheatSheetCategory;
  label: LocalizedText;
}> = [
  { id: 'ihk_net', label: { de: 'Netzwerk, Mathe & IHK', en: 'Networking, Math & IHK' } },
  { id: 'os_cli', label: { de: 'Windows 11 & Linux CLI', en: 'Windows 11 & Linux CLI' } },
  { id: 'web_code_sql', label: { de: 'Web, Code, SQL & Security', en: 'Web, Code, SQL & Security' } },
  { id: 'hw_bwl', label: { de: 'Hardware, Storage, BWL & Recht', en: 'Hardware, Storage, Business & Law' } },
];

export const CHEAT_SHEETS: CheatSheetSection[] = [
  {
    id: 'cs_ihk_structure',
    category: 'ihk_net',
    examPart: 'AP1/AP2',
    title: { de: 'IHK FISI Prüfungsstruktur (Neuordnung 2020)', en: 'Official IHK FISI Exam Blueprint (2020 AO)' },
    subtitle: {
      de: 'Klare Abgrenzung zwischen AP1 (20 %) und AP2 (80 %) inkl. Gewichtung, Dauer und Schwerpunkten',
      en: 'Clear breakdown of AP1 (20%) vs. AP2 (80%) including official weights, timing, and exam domains',
    },
    columns: [
      { de: 'Prüfungsteil', en: 'Exam Part' },
      { de: 'Gewichtung', en: 'Weight' },
      { de: 'Dauer', en: 'Duration' },
      { de: 'Schwerpunkte (FISI)', en: 'Core FISI Scope' },
    ],
    rows: [
      ['AP1: Einrichten eines IT-Arbeitsplatzes', '20 %', '90 Min.', 'Hardware, Datenraten, Ergonomie, Grundnetzwerk (IPv4/DHCP/DNS), Datenschutz, Angebote/Kalkulation, Projektgrundlagen'],
      ['AP2 Teil 1: Planen & Umsetzen', '10 %', '90 Min.', 'Netzwerkdesign (VLSM, VLAN, IPv6, Routing), Server/AD/Linux, Virtualisierung, Cloud, Storage/RAID, Backup'],
      ['AP2 Teil 2: Konzeption & Administration', '10 %', '90 Min.', 'IT-Sicherheit (Firewall, DMZ, VPN, PKI, BSI), Datenbanken (ERM, 3NF, SQL), Skripting/Pseudocode, Troubleshooting'],
      ['AP2 Teil 3: WiSo', '10 %', '60 Min.', 'Arbeitsrecht (BBiG, BGB, BetrVG), Sozialversicherung, Rechtsformen, Verträge, Tarifrecht, Projekt/Wirtschaftlichkeit'],
      ['AP2 Betriebliche Projektarbeit', '50 %', '40 Std. + Fachgespräch', 'Doku + Präsentation (15 Min.) + Fachgespräch (15 Min.) — Bestehensgrenze beachten!'],
    ],
  },
  {
    id: 'cs_formulas',
    category: 'ihk_net',
    examPart: 'AP1/AP2',
    title: { de: 'IHK Formelsammlung (Daten, Elektro, Strom/USV, SLA, Netzplan)', en: 'IHK Master Formula Reference (Data, Electrical, Power/UPS, SLA, CPM)' },
    subtitle: {
      de: 'Alle wiederkehrenden Rechenformeln für AP1 und AP2 kompakt auf einen Blick',
      en: 'All recurring quantitative formulas tested across IHK AP1 and AP2 exams',
    },
    columns: [
      { de: 'Bereich', en: 'Domain' },
      { de: 'Formel', en: 'Formula' },
      { de: 'Prüfungshinweis', en: 'Exam Note' },
    ],
    rows: [
      ['Ohmsches Gesetz & Leistung', 'U = R × I  |  P = U × I  |  W = P × t', 'Steckdose 230 V × 16 A = max. 3.680 W Dauerlast'],
      ['Übertragungszeit', 't = Datenmenge (Bit) / Rate (Bit/s)', '1 Byte = 8 Bit; GiB = 1024³ B vs. GB = 1000³ B exakt unterscheiden!'],
      ['Wirkleistung USV', 'P [W] = S [VA] × cos φ', 'cos φ (Leistungsfaktor) meist 0,7–0,9; Auslegung mit ~20 % Reserve'],
      ['USV-Autonomiezeit', 't [h] = (Batterie [Wh] × η) / Last [W]', 'η = Wechselrichter-Wirkungsgrad (z.B. 0,9); Ergebnis × 60 für Minuten'],
      ['Stromkosten / Jahr', 'Kosten = (P [W] / 1000) × h × €/kWh', '24/7 Betrieb = 8.760 Stunden/Jahr (Schaltjahr 8.784 h)'],
      ['PUE-Wert (Green IT)', 'PUE = Gesamtenergie / IT-Energie', 'Immer ≥ 1,0 (Ideal = 1,0; gutes RZ < 1,3)'],
      ['Amortisationsdauer', 't [Jahre] = Investition / Ersparnis pro Jahr', 'Vergleich Green-IT Neuanschaffung vs. Altgerät'],
      ['Lineare AfA', 'AfA/Jahr = Anschaffung / Nutzungsdauer', 'Restbuchwert = Anschaffung − (Jahre × AfA/Jahr)'],
      ['SLA-Verfügbarkeit', '99 % = 87,6 h | 99,9 % = 8,76 h | 99,99 % = 52,6 min', 'Max. zulässige Ausfallzeit pro Jahr (Basis 8.760 h)'],
      ['Netzplan (CPM)', 'GP = SAZ − FAZ | FP = min(FAZ_Nachf) − FEZ', 'Kritischer Pfad hat GP = 0; jede Verzögerung verschiebt das Projektende'],
      ['Bezugskalkulation', 'Listenpreis − Rabatt = Zielpreis − Skonto = Barpreis', 'Skonto immer auf den bereits rabattierten Zielpreis rechnen!'],
    ],
  },
  {
    id: 'cs_binary_powers_units',
    category: 'ihk_net',
    examPart: 'AP1',
    title: { de: 'Zweierpotenzen, Binär/Hex-Tabelle & SI vs. IEC-Präfixe', en: 'Powers of 2, Binary/Hex Table & SI vs. IEC Prefixes' },
    subtitle: {
      de: 'Pflichtwissen für AP1 IT-Mathematik, Subnetting, IPv6-Hextetts und Speichergrößen',
      en: 'Essential lookup for AP1 IT math, subnetting, IPv6 hextets, and storage units',
    },
    columns: [
      { de: 'Potenz / Präfix', en: 'Power / Prefix' },
      { de: 'Wert / Binär / Hex', en: 'Value / Binary / Hex' },
      { de: 'IHK-Praxisbezug', en: 'IHK Exam Context' },
    ],
    rows: [
      ['2^0 bis 2^7', '1 · 2 · 4 · 8 · 16 · 32 · 64 · 128', 'Stellenwerte eines 8-Bit-Oktetts (IPv4) — Summe = 255'],
      ['2^8 | 2^10 | 2^12 | 2^16', '256 | 1.024 (1 KiB) | 4.096 | 65.536', '256 IPs (/24) · 4.096 VLANs (12 Bit) · 65.536 Ports (0–65.535)'],
      ['Dez 0–9 → Hex / Bin', '0=0000 · 5=0101 · 8=1000 · 9=1001', '1 Hex-Ziffer = exakt 4 Bit (1 Nibble)'],
      ['Dez 10–15 → Hex / Bin', 'A=10 (1010) · B=11 · C=12 · D=13 · E=14 · F=15 (1111)', 'Zwei Hex-Zeichen = 1 Byte (0xFF = 255, 0xC0 = 192)'],
      ['SI (Dezimal, Basis 1000)', 'kB=10³ · MB=10⁶ · GB=10⁹ · TB=10¹²', 'Festplattenhersteller & Netzwerk-Datenraten (Mbit/s, Gbit/s)'],
      ['IEC (Binär, Basis 1024)', 'KiB=2¹⁰ · MiB=2²⁰ · GiB=2³⁰ · TiB=2⁴⁰', 'Betriebssysteme (Windows/Linux RAM & Dateigrößen)'],
      ['Umrechnung TB → TiB', '1 TB ≈ 0,909 TiB (10¹² / 1024⁴)', 'Erklärt, warum eine „4-TB-Platte“ in Windows ~3,64 TiB anzeigt'],
    ],
  },
  {
    id: 'cs_cidr',
    category: 'ihk_net',
    examPart: 'AP1/AP2',
    title: { de: 'IPv4 CIDR Subnetting-Tabelle (/24 – /30)', en: 'IPv4 CIDR Subnetting Table (/24 – /30)' },
    subtitle: {
      de: 'Schrittweite, Subnetzmaske und nutzbare Hosts (2^(32-CIDR) - 2) für IHK-Prüfungen',
      en: 'Block size, subnet mask, and usable host counts (2^(32-CIDR) - 2) for IHK exams',
    },
    columns: [
      { de: 'CIDR', en: 'CIDR' },
      { de: 'Subnetzmaske', en: 'Subnet Mask' },
      { de: 'Adressen gesamt', en: 'Total IPs' },
      { de: 'Nutzbare Hosts', en: 'Usable Hosts' },
      { de: 'Schrittweite (4. Oktett)', en: 'Block Size (4th Octet)' },
    ],
    rows: [
      ['/24', '255.255.255.0', '256', '254', '256 (1× Class C)'],
      ['/25', '255.255.255.128', '128', '126', '128 (.0, .128)'],
      ['/26', '255.255.255.192', '64', '62', '64 (.0, .64, .128, .192)'],
      ['/27', '255.255.255.224', '32', '30', '32 (.0, .32, .64, .96...)'],
      ['/28', '255.255.255.240', '16', '14', '16 (.0, .16, .32, .48...)'],
      ['/29', '255.255.255.248', '8', '6', '8 (.0, .8, .16, .24...)'],
      ['/30', '255.255.255.252', '4', '2', '4 (P2P Transfernetz)'],
    ],
  },
  {
    id: 'cs_ipv6',
    category: 'ihk_net',
    examPart: 'AP2',
    title: { de: 'IPv6 Präfixe, Kürzungsregeln (RFC 5952) & NDP', en: 'IPv6 Prefixes, Compression (RFC 5952) & NDP' },
    subtitle: {
      de: 'Prüfungspflicht für AP2 FISI: Adresstypen, SLAAC und Multicast ohne Broadcast',
      en: 'AP2 FISI essentials: Address scopes, SLAAC, and multicast replacing ARP/broadcast',
    },
    columns: [
      { de: 'Präfix / Regel', en: 'Prefix / Rule' },
      { de: 'Typ', en: 'Type' },
      { de: 'Bedeutung & Praxis', en: 'Meaning & Usage' },
    ],
    rows: [
      ['2000::/3', 'Global Unicast (GUA)', 'Öffentlich im Internet routbar (wie Public IPv4); Standard-Subnetz immer /64'],
      ['fc00::/7 (fd00::/8)', 'Unique Local (ULA)', 'Privates Firmennetz (wie RFC 1918), nicht im Internet routbar'],
      ['fe80::/10', 'Link-Local (LLA)', 'Automatisch auf jedem Interface, nicht routbar — Standard-Gateway & NDP'],
      ['ff00::/8', 'Multicast', 'Ersetzt Broadcast: ff02::1 = All Nodes, ff02::2 = All Routers'],
      ['::1/128', 'Loopback', 'Entspricht 127.0.0.1 (lokaler Host)'],
      ['Kürzung (RFC 5952)', 'Formatierung', 'Führende Nullen je Hextett streichen; längste reine Null-Folge EINMAL durch :: ersetzen'],
      ['SLAAC + NDP', 'Autokonfiguration', 'Router Advertisement (ICMPv6 Typ 134) liefert Präfix (/64) + Gateway; DAD prüft Eindeutigkeit'],
    ],
  },
  {
    id: 'cs_osi',
    category: 'ihk_net',
    examPart: 'AP1/AP2',
    title: { de: 'OSI 7-Schichten-Referenzmodell', en: 'OSI 7-Layer Reference Model' },
    subtitle: {
      de: 'PDU-Einheiten, typische Protokolle und Netzwerkkomponenten je Schicht',
      en: 'Protocol Data Units (PDUs), key protocols, and hardware per layer',
    },
    columns: [
      { de: 'Schicht', en: 'Layer' },
      { de: 'Name (DE / EN)', en: 'Name (DE / EN)' },
      { de: 'PDU', en: 'PDU' },
      { de: 'Protokolle / Beispiele', en: 'Protocols / Examples' },
      { de: 'Geräte', en: 'Devices' },
    ],
    rows: [
      ['Layer 7', 'Anwendung / Application', 'Daten / Data', 'HTTP, HTTPS, DNS, DHCP, SSH, SMTP, SMB', 'Proxy, WAF, L7-LB'],
      ['Layer 6', 'Darstellung / Presentation', 'Daten / Data', 'TLS/SSL, UTF-8, JPEG, JSON, MIME', 'Gateway'],
      ['Layer 5', 'Sitzung / Session', 'Daten / Data', 'NetBIOS, RPC, PPTP, Session-Tokens', 'Gateway'],
      ['Layer 4', 'Transport / Transport', 'Segment / Datagram', 'TCP (Ports), UDP (Ports)', 'Stateful Firewall'],
      ['Layer 3', 'Vermittlung / Network', 'Paket / Packet', 'IPv4, IPv6, ICMP, IPSec, OSPF', 'Router, L3-Switch'],
      ['Layer 2', 'Sicherung / Data Link', 'Frame', 'Ethernet (MAC), ARP, VLAN 802.1Q, STP, 802.1X', 'Switch, Bridge, NIC'],
      ['Layer 1', 'Bitübertragung / Physical', 'Bit', 'Cat6A/Cat7, Glasfaser (OS2/OM4), WLAN-Funk', 'Hub, Repeater, Kabel'],
    ],
  },
  {
    id: 'cs_ports',
    category: 'ihk_net',
    examPart: 'AP1/AP2',
    title: { de: 'Top 25 IHK Well-Known Ports', en: 'Top 25 IHK Well-Known Ports' },
    subtitle: {
      de: 'Prüfungsrelevante Standardports inkl. Transportprotokoll (TCP/UDP)',
      en: 'Exam-critical default port numbers and transport protocols (TCP/UDP)',
    },
    columns: [
      { de: 'Port', en: 'Port' },
      { de: 'Transport', en: 'Transport' },
      { de: 'Protokoll', en: 'Protocol' },
      { de: 'Verwendung', en: 'Purpose' },
    ],
    rows: [
      ['20 / 21', 'TCP', 'FTP', 'File Transfer (20 Data, 21 Control)'],
      ['22', 'TCP', 'SSH / SFTP / SCP', 'Encrypted Remote Shell & File Transfer'],
      ['23', 'TCP', 'Telnet', 'Unencrypted Remote Shell (Insecure)'],
      ['25 / 587', 'TCP', 'SMTP / Submission', 'Outgoing E-Mail Transport'],
      ['53', 'UDP / TCP', 'DNS', 'Name Resolution (UDP) & Zone Transfer (TCP)'],
      ['67 / 68', 'UDP', 'DHCP', 'Dynamic IP Assignment (67 Server, 68 Client)'],
      ['69', 'UDP', 'TFTP', 'Trivial FTP (PXE Boot / Switch Firmware)'],
      ['80', 'TCP', 'HTTP', 'Unencrypted Web Traffic'],
      ['88', 'TCP / UDP', 'Kerberos', 'Active Directory Authentication'],
      ['110 / 995', 'TCP', 'POP3 / POP3S', 'Mail Download (995 TLS)'],
      ['123', 'UDP', 'NTP', 'Network Time Synchronization'],
      ['143 / 993', 'TCP', 'IMAP / IMAPS', 'Mail Sync (993 TLS)'],
      ['161 / 162', 'UDP', 'SNMP', 'Monitoring Queries (161) & Traps (162)'],
      ['179', 'TCP', 'BGP', 'Autonomous System Internet Routing'],
      ['389 / 636', 'TCP', 'LDAP / LDAPS', 'Directory Queries (636 TLS)'],
      ['443', 'TCP / UDP', 'HTTPS / QUIC', 'Encrypted Web Traffic'],
      ['445', 'TCP', 'SMB / CIFS', 'Windows File Sharing'],
      ['514', 'UDP', 'Syslog', 'Centralized Logging'],
      ['1433', 'TCP', 'MS SQL', 'Microsoft SQL Server'],
      ['3306', 'TCP', 'MySQL / MariaDB', 'Relational Database Server'],
      ['3389', 'TCP / UDP', 'RDP', 'Windows Remote Desktop'],
      ['5432', 'TCP', 'PostgreSQL', 'PostgreSQL Database Server'],
      ['51820', 'UDP', 'WireGuard', 'Modern Kernel-Space VPN'],
    ],
  },
  {
    id: 'cs_ihk_grade',
    category: 'ihk_net',
    examPart: 'AP1/AP2',
    title: { de: 'Offizieller IHK-Notenschlüssel (100 Punkte)', en: 'Official IHK Grading Scale (100 Points)' },
    subtitle: {
      de: 'Verbindliche Bewertungsgrenzen für AP1 und AP2',
      en: 'Official examination grading brackets for IHK AP1 & AP2',
    },
    columns: [
      { de: 'Punkte', en: 'Points' },
      { de: 'Note', en: 'Grade' },
      { de: 'Bewertung', en: 'Assessment' },
      { de: 'Status', en: 'Status' },
    ],
    rows: [
      ['92 – 100', '1 (1,0 – 1,4)', 'Sehr gut / Very Good', 'Bestanden / Passed'],
      ['81 – 91', '2 (1,5 – 2,4)', 'Gut / Good', 'Bestanden / Passed'],
      ['67 – 80', '3 (2,5 – 3,4)', 'Befriedigend / Satisfactory', 'Bestanden / Passed'],
      ['50 – 66', '4 (3,5 – 4,4)', 'Ausreichend / Sufficient', 'Bestanden / Passed'],
      ['30 – 49', '5 (4,5 – 5,4)', 'Mangelhaft / Deficient', 'Nicht bestanden / Failed'],
      ['0 – 29', '6 (5,5 – 6,0)', 'Ungenügend / Insufficient', 'Nicht bestanden / Failed'],
    ],
  },

  // ==========================================================================
  // CATEGORY: WINDOWS 11 & LINUX CLI
  // ==========================================================================
  {
    id: 'cs_win11_shortcuts',
    category: 'os_cli',
    examPart: 'AP1/AP2',
    title: { de: 'Windows 11 Admin-Shortcuts & MMC-Verwaltungskonsolen', en: 'Windows 11 Admin Shortcuts & MMC Consoles' },
    subtitle: {
      de: 'Tastenkombinationen, Win+R-Snap-Ins und lokale Gruppen für schnelle Windows-11-Administration',
      en: 'Keyboard shortcuts, Win+R snap-ins, and local groups for rapid Windows 11 administration',
    },
    columns: [
      { de: 'Shortcut / Befehl', en: 'Shortcut / Command' },
      { de: 'Bereich', en: 'Area' },
      { de: 'Funktion & Admin-Praxis', en: 'Function & Admin Practice' },
    ],
    rows: [
      ['Win + L', 'Sicherheit', 'Bildschirm sofort sperren (Pflicht beim Verlassen des Arbeitsplatzes!)'],
      ['Win + X', 'Admin-Menü', 'Schnellzugriff auf Terminal (Admin), Geräte-Manager, Datenträgerverwaltung, Ereignisanzeige'],
      ['Win + R', 'Ausführen', 'Startet direkt MMC-Konsolen (.msc), Systemsteuerung (.cpl) oder wt/powershell'],
      ['Strg + Shift + Esc', 'Diagnose', 'Öffnet direkt den Task-Manager (CPU, RAM, Dienste, Autostart)'],
      ['Win + I / Win + E', 'System / Dateien', 'Windows-Einstellungen öffnen / Datei-Explorer öffnen'],
      ['Win + V / Win + Shift + S', 'Produktivität', 'Zwischenablage-Verlauf aktivieren / Snipping-Screenshot für Tickets'],
      ['lusrmgr.msc', 'Benutzer/Gruppen', 'Lokale Benutzer & Gruppen (Administratoren, Benutzer, Remotedesktopbenutzer — Pro/Ent)'],
      ['compmgmt.msc', 'Zentrale MMC', 'Computerverwaltung: Aufgabenplanung, Ereignisanzeige, Freigaben, Datenträger, Dienste'],
      ['gpedit.msc / secpol.msc', 'Richtlinien', 'Lokaler Gruppenrichtlinien-Editor & Lokale Sicherheitsrichtlinien (Passwort-/Sperrregeln)'],
      ['services.msc / eventvwr.msc', 'Betrieb', 'Windows-Dienste starten/stoppen & Ereignisanzeige (Anwendung, Sicherheit, System)'],
      ['ncpa.cpl / wf.msc / diskmgmt.msc', 'Netz & Disk', 'Netzwerkadapter-Eigenschaften / Windows Defender Firewall / Datenträgerverwaltung'],
      ['devmgmt.msc / msinfo32', 'Hardware', 'Geräte-Manager (Treiber prüfen) / Vollständige Systeminformationen'],
    ],
  },
  {
    id: 'cs_win_terminal',
    category: 'os_cli',
    examPart: 'AP1/AP2',
    title: { de: 'Windows Terminal: CMD & PowerShell Essenzielle Befehle', en: 'Windows Terminal: Essential CMD & PowerShell Commands' },
    subtitle: {
      de: 'Netzwerkdiagnose, Konten/Gruppen, GPOs, Systemreparatur und Paketverwaltung im Windows Terminal (wt)',
      en: 'Network diagnostics, accounts/groups, GPOs, system repair, and Winget inside Windows Terminal (wt)',
    },
    columns: [
      { de: 'Befehl (CMD / PowerShell)', en: 'Command (CMD / PowerShell)' },
      { de: 'Shell', en: 'Shell' },
      { de: 'Wirkung & Einsatz im Support', en: 'Effect & Helpdesk Usage' },
    ],
    rows: [
      ['ipconfig /all | /flushdns | /renew', 'CMD/PS', 'IP/MAC/DNS/DHCP anzeigen · DNS-Cache leeren · DHCP-Lease erneuern'],
      ['ping / tracert / pathping <host>', 'CMD/PS', 'ICMP-Erreichbarkeit, Hop-Route und Paketverlust pro Router messen'],
      ['nslookup <domain> [dns-ip]', 'CMD/PS', 'DNS-Auflösung (A, AAAA, MX, TXT) direkt gegen einen DNS-Server prüfen'],
      ['netstat -ano', 'CMD/PS', 'Alle offenen Ports & Verbindungen numerisch inkl. Prozess-ID (PID) anzeigen'],
      ['Test-NetConnection <host> -Port 443', 'PowerShell', 'Echten TCP-Handshake gegen Zielport testen (Alias: tnc)'],
      ['gpupdate /force | gpresult /r', 'CMD/PS', 'Gruppenrichtlinien sofort neu laden | Aktiv angewendete GPOs prüfen'],
      ['net user / net localgroup', 'CMD/PS', 'Lokale Konten anlegen & Gruppenmitgliedschaften setzen (PS: Add-LocalGroupMember)'],
      ['whoami /all', 'CMD/PS', 'Aktuellen Benutzer, SID, alle Gruppen und Rechte-Privilegien anzeigen'],
      ['sfc /scannow & DISM /RestoreHealth', 'CMD/PS', 'Beschädigte Windows-Systemdateien prüfen und aus dem Image reparieren'],
      ['winget upgrade --all', 'CMD/PS', 'Installierte Programme über den Windows-Paketmanager aktualisieren'],
      ['Get-Service / Restart-Service <name>', 'PowerShell', 'Dienste filtern (`Where-Object Status -eq Stopped`) und neu starten'],
      ['Get-Process | Sort CPU -Desc', 'PowerShell', 'CPU-Fresser als strukturierte Objekte sortieren (Pipeline-Stärke von PS)'],
    ],
  },
  {
    id: 'cs_linux_terminal_shortcuts',
    category: 'os_cli',
    examPart: 'AP1/AP2',
    title: { de: 'Linux Terminal: Bash-Shortcuts, Dateisystem, Benutzer & Archive', en: 'Linux Terminal: Bash Shortcuts, Files, Users & Archives' },
    subtitle: {
      de: 'Sicher und schnell auf der Linux-Kommandozeile arbeiten — von Basics bis Administration',
      en: 'Work swiftly and safely in the Linux shell—from daily navigation to server administration',
    },
    columns: [
      { de: 'Shortcut / Befehl', en: 'Shortcut / Command' },
      { de: 'Kategorie', en: 'Category' },
      { de: 'Bedeutung & Praxis-Tipp', en: 'Meaning & Practical Tip' },
    ],
    rows: [
      ['Tab / Strg+R / Strg+C / Strg+L', 'Bash-Shortcuts', 'Auto-Vervollständigen / History rückwärts suchen / Prozess abbrechen / Screen leeren'],
      ['pwd / ls -la / cd -', 'Navigation', 'Aktueller Pfad / Alle Dateien inkl. versteckte & Rechte / Zum letzten Ordner wechseln'],
      ['cp -r / mv / rm -rf / mkdir -p', 'Dateien', 'Rekursiv kopieren / Verschieben-Umbenennen / Löschen (Vorsicht!) / Ordnerpfad anlegen'],
      ['cat / less / head -n / tail -f', 'Text & Logs', 'Datei ausgeben / Blättern / Anfang / Live-Log mitverfolgen (`tail -f /var/log/syslog`)'],
      ['grep -rni "ERROR" /var/log/', 'Suche', 'Rekursiv, mit Zeilennummer, Groß/Klein ignorierend nach Text suchen'],
      ['find /etc -name "*.conf"', 'Dateisuche', 'Dateien nach Name, Größe (`-size +100M`) oder Alter (`-mtime +30`) finden'],
      ['sudo usermod -aG sudo,docker max', 'Benutzer', 'Gruppe ANHÄNGEN (`-a` ist Pflicht, sonst werden alte Zusatzgruppen gelöscht!)'],
      ['id <user> / passwd <user>', 'Konten', 'UID, GID und Gruppen prüfen / Passwort ändern'],
      ['apt update && apt upgrade -y', 'Pakete', 'Debian/Ubuntu Paketlisten aktualisieren & Sicherheitsupdates einspielen'],
      ['tar -czvf backup.tar.gz /etc/', 'Archive', 'Gzip-Archiv erstellen (`-x` zum Entpacken: `tar -xzvf backup.tar.gz`)'],
      ['Pipe `|` & Umleitung `>` / `>>`', 'Shell-Logik', 'Ausgabe an nächsten Befehl übergeben / Datei überschreiben (`>`) oder anhängen (`>>`)'],
    ],
  },
  {
    id: 'cs_linux',
    category: 'os_cli',
    examPart: 'AP2',
    title: { de: 'Essenzielle Linux-Server- & NOC-Befehle (systemd, LVM, Netz)', en: 'Essential Linux Server & NOC Commands (systemd, LVM, Net)' },
    subtitle: {
      de: 'Netzwerk, Dienste, LVM/Speicher, Rechte und Fehlersuche im Serverbetrieb',
      en: 'Networking, systemd services, LVM/disk, permissions, and NOC diagnostics',
    },
    columns: [
      { de: 'Befehl', en: 'Command' },
      { de: 'Kategorie', en: 'Category' },
      { de: 'Funktion', en: 'Function' },
    ],
    rows: [
      ['ip a / ip route', 'Netzwerk', 'IP-Adressen, Interfaces und Routing-Tabelle anzeigen'],
      ['ss -tulpen', 'Netzwerk', 'Offene TCP/UDP Listening-Ports inkl. Prozess-ID anzeigen'],
      ['dig / nslookup', 'DNS', 'DNS-Records (A, AAAA, MX, SRV, PTR, TXT) gezielt abfragen'],
      ['systemctl enable --now <svc>', 'systemd', 'Dienst sofort starten und Autostart aktivieren'],
      ['journalctl -u <svc> -xe', 'Logs', 'Fehlerprotokoll eines systemd-Dienstes detailliert prüfen'],
      ['df -h / df -i / du -sh *', 'Storage', 'Speicherplatz, Inode-Belegung und Ordnergrößen prüfen'],
      ['lvextend -r -L +20G /dev/vg/lv', 'LVM', 'Logical Volume inkl. Dateisystem online vergrößern'],
      ['chmod 750 / chown user:grp', 'Rechte', 'Zugriffsrechte oktal setzen (r=4, w=2, x=1) / Besitzer ändern'],
      ['ufw status verbose', 'Firewall', 'Aktive Ubuntu-Firewallregeln inkl. Default-Policy prüfen'],
      ['crontab -e / mount -a', 'Betrieb', 'Zeitgesteuerte Jobs pflegen / `/etc/fstab` sicher vor Reboot testen'],
    ],
  },
  {
    id: 'cs_ao2020_ops',
    category: 'os_cli',
    examPart: 'AP2',
    title: { de: 'AO-2020 Moderne Systemintegration: Kerberos, ITIL v4, Syslog & K8s', en: 'AO 2020 Modern Systems: Kerberos, ITIL v4, Syslog & K8s' },
    subtitle: {
      de: 'Hochfrequenz-Themen der aktuellen AP2 FISI Prüfungen kompakt zusammengefasst',
      en: 'High-frequency modern AP2 FISI concepts summarized for quick lookup',
    },
    columns: [
      { de: 'Thema', en: 'Topic' },
      { de: 'Kernkomponenten / Skala', en: 'Core Components / Scale' },
      { de: 'Prüfungshinweis', en: 'Exam Takeaway' },
    ],
    rows: [
      ['Kerberos (Port 88)', 'KDC = AS (TGT) + TGS (Service Ticket)', 'Kein Klartext-Passwort; max. 5 Min. NTP-Zeitabweichung!'],
      ['ITIL v4 Praktiken', 'Incident (schnell) · Problem (Ursache) · Change (CAB)', 'SLA (Kunde) · OLA (intern) · UC (Lieferant)'],
      ['Syslog (RFC 5424)', '0 Emerg · 1 Alert · 2 Crit · 3 Err · 4 Warn · 5 Notice · 6 Info · 7 Debug', 'Je kleiner die Zahl, desto kritischer das Ereignis!'],
      ['IEEE 802.1X', 'Supplicant (Client) → Authenticator (Switch/AP) → RADIUS', 'Basis für NAC & WPA3-Enterprise'],
      ['Kubernetes', 'Deployment → Pods · Service (Cluster-IP) · Ingress (HTTP/S)', 'Container teilen Host-Kernel; Persistenz über Volumes'],
      ['BSI IT-Grundschutz', 'Normal / Hoch / Sehr hoch + Maximumprinzip', 'Server erbt stets den höchsten Schutzbedarf aller Apps'],
    ],
  },

  // ==========================================================================
  // CATEGORY: WEB, CODE, SQL & SECURITY
  // ==========================================================================
  {
    id: 'cs_html_css',
    category: 'web_code_sql',
    examPart: 'AP1',
    title: { de: 'HTML5 Semantik & CSS3 (Box-Modell, Spezifität, Flexbox & Grid)', en: 'HTML5 Semantics & CSS3 (Box Model, Specificity, Flexbox & Grid)' },
    subtitle: {
      de: 'Grundgerüst moderner Webanwendungen, Formulare und responsives Layout auf einen Blick',
      en: 'Foundations of modern web structure, forms, and responsive layout at a glance',
    },
    columns: [
      { de: 'Konzept / Syntax', en: 'Concept / Syntax' },
      { de: 'Bereich', en: 'Domain' },
      { de: 'Bedeutung & Best Practice', en: 'Meaning & Best Practice' },
    ],
    rows: [
      ['<header>, <nav>, <main>, <article>, <footer>', 'HTML5 Semantik', 'Struktur statt Div-Suppe → Barrierefreiheit (Screenreader) & SEO'],
      ['<form method="POST" action="/login">', 'HTML5 Formulare', 'POST sendet sensible Daten im Body; GET hängt Suchparameter an URL'],
      ['<label for="id"> + required + type="email"', 'HTML5 UX', 'Verknüpft Beschriftung mit Input; Client-Validierung ersetzt NICHT Server-Prüfung!'],
      ['box-sizing: border-box', 'CSS3 Box-Modell', 'Content + Padding + Border passen exakt in `width`/`height` (Margin liegt außen)'],
      ['Spezifität: Inline > #id > .klasse > tag', 'CSS3 Kaskade', '(1,0,0,0) > (0,1,0,0) > (0,0,1,0) > (0,0,0,1) — `!important` möglichst vermeiden'],
      ['display: flex; justify-content; align-items', 'CSS3 Flexbox', '1-dimensionales Layout (Zeile oder Spalte) — ideal für Navbars & Kartenreihen'],
      ['display: grid; grid-template-columns', 'CSS3 Grid', '2-dimensionales Raster (Zeilen + Spalten gleichzeitig, z.B. `repeat(3, 1fr)`)'],
      ['@media (min-width: 768px) & rem / %', 'Responsive', 'Mobile-First Breakpoints und relative Größen statt starrer Pixelbreiten'],
    ],
  },
  {
    id: 'cs_javascript',
    category: 'web_code_sql',
    examPart: 'AP1/AP2',
    title: { de: 'JavaScript (ES6+, DOM, Events, Arrays, JSON & fetch)', en: 'JavaScript (ES6+, DOM, Events, Arrays, JSON & fetch)' },
    subtitle: {
      de: 'Client-Logik im Browser, sichere DOM-Manipulation und asynchrone REST-API-Kommunikation',
      en: 'Browser interactivity, safe DOM updates, and asynchronous REST API calls',
    },
    columns: [
      { de: 'Konstrukt / API', en: 'Construct / API' },
      { de: 'Typ', en: 'Type' },
      { de: 'Wirkung & Sicherheits-Hinweis', en: 'Effect & Security Note' },
    ],
    rows: [
      ['const / let (nie var)', 'Variablen', 'Block-Scope (`{}`); `const` für unveränderliche Bindungen bevorzugen'],
      ['=== vs. ==', 'Vergleich', '`===` prüft Wert UND Datentyp (`"5" === 5` → `false`); `==` wandelt Typen implizit um'],
      ['document.querySelector("#id")', 'DOM-Zugriff', 'Findet erstes Element per CSS-Selektor; `querySelectorAll` liefert alle Treffer'],
      ['el.textContent vs. el.innerHTML', 'DOM & Security', 'IMMER `textContent` für Nutzereingaben — `innerHTML` öffnet DOM-XSS-Lücken!'],
      ['el.addEventListener("click", fn)', 'Events', 'Reagiert sauber auf Klicks, `submit` (`e.preventDefault()`) oder Tastatur'],
      ['.map() / .filter() / .reduce()', 'Arrays', 'Funktionale Transformation ohne Original-Array zu mutieren'],
      ['JSON.parse() / JSON.stringify()', 'JSON', 'Wandelt JSON-Text ↔ JavaScript-Objekt für APIs & `localStorage`'],
      ['async / await fetch(url)', 'REST / HTTP', 'Asynchrone HTTP-Requests ohne UI-Freeze; immer `res.ok` prüfen!'],
    ],
  },
  {
    id: 'cs_php_java',
    category: 'web_code_sql',
    examPart: 'AP2',
    title: { de: 'PHP Backend-Security & Java OOP-Kompaktübersicht', en: 'PHP Backend Security & Java OOP Quick Reference' },
    subtitle: {
      de: 'Serverseitiges PHP (LAMP/LEMP, PDO, Hashing) und objektorientiertes Java (JVM, Klassen, Interfaces)',
      en: 'Server-side PHP (LAMP/LEMP, PDO, hashing) and object-oriented Java (JVM, classes, interfaces)',
    },
    columns: [
      { de: 'Sprache / Syntax', en: 'Language / Syntax' },
      { de: 'Konzept', en: 'Concept' },
      { de: 'Praxis & IHK-Regel', en: 'Practice & IHK Rule' },
    ],
    rows: [
      ['PHP: $pdo->prepare("... ?") + execute([$x])', 'SQLi-Schutz', 'Prepared Statements trennen SQL-Syntax und Daten strikt — Pflicht gegen SQL-Injection!'],
      ['PHP: password_hash($pw, PASSWORD_ARGON2ID)', 'Passwörter', 'Erzeugt automatischen Salt + starken Hash; Prüfung mit `password_verify()`'],
      ['PHP: htmlspecialchars($s, ENT_QUOTES)', 'XSS-Schutz', 'Maskiert `<script>` vor der HTML-Ausgabe im Browser'],
      ['PHP: session_start() + $_SESSION', 'Sessions', 'Speichert Login-Zustand auf dem Server; Cookie mit `HttpOnly`, `Secure`, `SameSite`'],
      ['Java: javac → Bytecode → JVM', 'Architektur', 'Plattformunabhängig („Write Once, Run Anywhere“) durch OS-spezifische JVM + JIT'],
      ['Java: private / protected / public', 'Kapselung', 'Attribute `private`, Zugriff über geprüfte Getter/Setter (Information Hiding)'],
      ['Java: extends (1×) vs. implements (n×)', 'Vererbung / OOP', 'Nur 1 Oberklasse erlaubt (`extends`), aber beliebig viele Interfaces (`implements`)'],
      ['Java: a.equals(b) statt a == b', 'Strings', '`==` vergleicht nur Objektreferenzen — Inhalte IMMER mit `.equals()` prüfen!'],
      ['Java: try { } catch (Exception e) { }', 'Fehlerbehandlung', 'Fängt Laufzeitfehler sauber ab; `finally` räumt Ressourcen (z.B. Streams) auf'],
    ],
  },
  {
    id: 'cs_sql_complete',
    category: 'web_code_sql',
    examPart: 'AP1/AP2',
    title: { de: 'SQL Komplett-Referenz (DDL, DML, DQL, DCL, JOINs & ACID)', en: 'Complete SQL Reference (DDL, DML, DQL, DCL, JOINs & ACID)' },
    subtitle: {
      de: 'Alle SQL-Befehlsgruppen, Ausführungsreihenfolge, JOIN-Arten, Indizes und Transaktionen',
      en: 'All SQL sub-languages, query execution order, JOIN types, indexes, and transactions',
    },
    columns: [
      { de: 'Befehl / Prinzip', en: 'Command / Principle' },
      { de: 'Gruppe', en: 'Category' },
      { de: 'Funktion & Prüfungsfalle', en: 'Function & Exam Trap' },
    ],
    rows: [
      ['CREATE / ALTER / DROP TABLE', 'DDL (Struktur)', 'Legt Tabellen, Spalten, Primary/Foreign Keys an oder löscht Struktur'],
      ['INSERT / UPDATE ... WHERE / DELETE ... WHERE', 'DML (Daten)', 'Achtung: `UPDATE`/`DELETE` ohne `WHERE` ändert/löscht ALLE Zeilen!'],
      ['GRANT / REVOKE', 'DCL (Rechte)', 'Vergibt oder entzieht Benutzerrechte nach Least Privilege'],
      ['FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY', 'DQL-Reihenfolge', '`WHERE` filtert Einzelzeilen; `HAVING` filtert Gruppen/Aggregate (`COUNT`, `SUM`)!'],
      ['INNER JOIN vs. LEFT JOIN', 'JOINs', 'INNER = nur Schnittmenge; LEFT = alle linken Zeilen (+ `WHERE b.id IS NULL` = Anti-Join)'],
      ['CREATE VIEW / CREATE INDEX', 'Performance', 'View = gespeicherte Abfrage; B-Tree-Index beschleunigt `WHERE`/`JOIN` (vermeidet Full Table Scan)'],
      ['BEGIN → COMMIT / ROLLBACK (ACID)', 'TCL / ACID', 'Atomicity (Alles/Nichts), Consistency, Isolation, Durability'],
      ['DECIMAL(10,2) vs. FLOAT', 'Datentypen', 'Geldbeträge IMMER als `DECIMAL` speichern (exakt), niemals als `FLOAT` (Rundungsfehler)!'],
    ],
  },
  {
    id: 'cs_http_owasp_crypto',
    category: 'web_code_sql',
    examPart: 'AP2',
    title: { de: 'HTTP-Statuscodes, OWASP-Abwehr & Kryptografie-Matrix', en: 'HTTP Status Codes, OWASP Defenses & Cryptography Matrix' },
    subtitle: {
      de: 'Web-Troubleshooting, häufigste Sicherheitslücken und moderne Verschlüsselungsverfahren',
      en: 'Web troubleshooting, top application attacks, and modern cryptographic algorithms',
    },
    columns: [
      { de: 'Code / Verfahren', en: 'Code / Mechanism' },
      { de: 'Kategorie', en: 'Category' },
      { de: 'Bedeutung & Abwehr', en: 'Meaning & Defense' },
    ],
    rows: [
      ['200 OK · 201 Created · 204 No Content', 'HTTP 2xx', 'Erfolgreiche Verarbeitung durch den Server'],
      ['301 Moved Permanently · 302 Found · 304', 'HTTP 3xx', 'Weiterleitung (z.B. HTTP → HTTPS) / Unverändert aus Browser-Cache'],
      ['400 Bad Req · 401 Unauth · 403 Forbidden · 404', 'HTTP 4xx', 'Client-Fehler: 401 = nicht eingeloggt; 403 = eingeloggt, aber keine Rechte!'],
      ['500 Internal · 502 Bad Gateway · 503 Unavail', 'HTTP 5xx', 'Server-/Backend-Fehler (z.B. 502 wenn PHP-FPM/Upstream-Socket fehlt)'],
      ['SQLi / XSS / CSRF', 'OWASP', 'SQLi → Prepared Statements · XSS → Output-Escaping + CSP · CSRF → Token + SameSite'],
      ['Symmetrisch (AES-256, ChaCha20)', 'Kryptografie', '1 geheimer Schlüssel; extrem schnell für Nutzdaten & BitLocker/TLS-Stream'],
      ['Asymmetrisch (RSA, ECC/Ed25519)', 'Kryptografie', 'Public/Private Keypair; löst Schlüsselaustausch (ECDHE) & digitale Signatur'],
      ['Hash (SHA-256 vs. Argon2id/bcrypt)', 'Integrität / PW', 'SHA-256 für Prüfsummen/Signaturen; Passwörter IMMER gesalzen mit Argon2id/bcrypt!'],
    ],
  },

  // ==========================================================================
  // CATEGORY: HARDWARE, STORAGE, BWL & LAW
  // ==========================================================================
  {
    id: 'cs_raid',
    category: 'hw_bwl',
    examPart: 'AP1/AP2',
    title: { de: 'RAID-Vergleichsmatrix (0, 1, 5, 6, 10)', en: 'RAID Comparison Matrix (0, 1, 5, 6, 10)' },
    subtitle: {
      de: 'Mindestanzahl Platten, Nutzkapazität (C = kleinste Platte) und Ausfallsicherheit',
      en: 'Minimum drives, usable capacity (C = smallest drive), and fault tolerance',
    },
    columns: [
      { de: 'Level', en: 'Level' },
      { de: 'Min. Platten', en: 'Min Drives' },
      { de: 'Nutzkapazität', en: 'Usable Capacity' },
      { de: 'Max. Ausfälle', en: 'Fault Tolerance' },
      { de: 'Typischer Einsatz', en: 'Typical Use Case' },
    ],
    rows: [
      ['RAID 0 (Striping)', '2', 'n × C (100 %)', '0 (Sofortverlust)', 'Temp / Scratch / Video-Cache'],
      ['RAID 1 (Mirroring)', '2', '1 × C (50 %)', 'n - 1 (bei 2: 1)', 'OS-Systemplatten, Boot-Volume'],
      ['RAID 5 (Single Parity)', '3', '(n - 1) × C', '1 beliebige Platte', 'Dateiserver, KMU-NAS (Achtung: URE bei >8 TB)'],
      ['RAID 6 (Dual Parity)', '4', '(n - 2) × C', '2 beliebige Platten', 'Große Archive, Enterprise-Storage'],
      ['RAID 10 (1+0)', '4 (gerade)', '(n / 2) × C (50 %)', '1 pro Spiegelpaar', 'Datenbanken, VM-Cluster (hohe IOPS)'],
    ],
  },
  {
    id: 'cs_cabling_greenit',
    category: 'hw_bwl',
    examPart: 'AP1/AP2',
    title: { de: 'EN 50173 Gebäudeverkabelung, PoE, PUE & AfA', en: 'EN 50173 Structured Cabling, PoE, PUE & AfA' },
    subtitle: {
      de: 'Primär/Sekundär/Tertiär, Glasfaser-Typen, PoE-Klassen und Green-IT-Kennzahlen',
      en: 'Primary/Secondary/Tertiary tiers, fiber standards, PoE classes, and Green IT metrics',
    },
    columns: [
      { de: 'Bereich / Kennzahl', en: 'Tier / Metric' },
      { de: 'Standard / Formel', en: 'Standard / Formula' },
      { de: 'Reichweite & Praxis', en: 'Reach & Practice' },
    ],
    rows: [
      ['Primärbereich (Campus)', 'Singlemode LWL (OS2, 9/125 µm, gelb)', 'Mehrere Kilometer, EMV-immun, Potenzialtrennung'],
      ['Sekundärbereich (Steig)', 'Multimode LWL (OM3/OM4, 50/125 µm)', 'Bis ~300–400 m bei 10 Gbit/s zwischen Etagen'],
      ['Tertiärbereich (Etage)', 'Twisted Pair Cat6A / Cat7 (RJ45)', 'Max. 100 m (90 m Verlegekabel + 10 m Patch)'],
      ['PoE (af / at / bt)', '802.3af 15,4 W · 802.3at 30 W · 802.3bt 60–90 W', 'Strom + Daten über Cat-Kabel (APs, VoIP, Kameras) — Switch-Budget prüfen!'],
      ['PUE-Wert (Green IT)', 'PUE = Gesamtenergie / IT-Energie', 'Ideal = 1,0; moderne RZs erreichen 1,2 – 1,4 (Kaltgangeinhausung)'],
      ['Lineare AfA', 'AfA/Jahr = Anschaffungskosten / Nutzungsdauer', 'Restbuchwert = Kosten − (Jahre × AfA/Jahr)'],
    ],
  },
  {
    id: 'cs_wiso_law',
    category: 'hw_bwl',
    examPart: 'AP1/AP2',
    title: { de: 'WiSo, Vertragsrecht & DSGVO Kompakt-Referenz', en: 'WiSo Labor Law, Contracts & GDPR Quick Reference' },
    subtitle: {
      de: 'Gesetzliche Fristen, Verträge, Mitbestimmung und Datenschutz-Paragrafen für AP1 & WiSo',
      en: 'Statutory deadlines, contract types, co-determination, and GDPR articles for AP1 & WiSo',
    },
    columns: [
      { de: 'Norm / Thema', en: 'Law / Topic' },
      { de: 'Kernregel', en: 'Core Rule' },
      { de: 'Prüfungskontext', en: 'Exam Context' },
    ],
    rows: [
      ['DSGVO Art. 5 / 28 / 32 / 33', 'Grundsätze, AV-Vertrag, TOMs, 72-Std-Meldepflicht', 'AP1 & AP2 Pflichtwissen (Cloud & Datenschutz)'],
      ['BBiG §§ 20, 22', 'Azubi-Probezeit 1–4 Monate; danach starker Kündigungsschutz', 'WiSo (AP2)'],
      ['BGB § 622', 'Grundkündigungsfrist 4 Wochen zum 15. oder Monatsende', 'WiSo (AP2)'],
      ['BetrVG § 87 (1) Nr. 6', 'Betriebsrat hat Mitbestimmung bei IT-Überwachungssystemen', 'WiSo & FISI (AP2)'],
      ['Werk- vs. Dienstvertrag', '§ 631 BGB schuldet Erfolg (Abnahme) | § 611 BGB schuldet Tätigkeit', 'AP1 & WiSo'],
      ['Gewährleistung vs. Garantie', 'Gewährleistung: 2 J. gesetzlich | Garantie: freiwillig', 'AP1 & WiSo'],
      ['5 Sozialversicherungen', 'KV, PV, RV, AV (~paritätisch) | UV (100 % Arbeitgeber)', 'WiSo (AP2)'],
      ['GmbH vs. OHG', 'GmbH: 25.000 € beschränkt | OHG: unbeschränkt & solidarisch privat', 'WiSo (AP2)'],
    ],
  },
];
