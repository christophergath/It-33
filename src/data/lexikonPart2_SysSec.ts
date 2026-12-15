import type { LexikonEntry } from './lexikonTypes';

/**
 * Mega-Lexikon Teil 2:
 * - Server, Betriebssysteme, Active Directory, Linux, Virtualisierung, Cloud & ITIL (14 Einträge)
 * - Hardware, Storage, SAN/NAS, RAID, Backup, CPS/IoT (10 Einträge)
 * - IT-Sicherheit, Kryptografie, PKI, Firewall/DMZ/VPN, BSI IT-Grundschutz & DSGVO (14 Einträge)
 */
export const LEXIKON_PART2_SYS_SEC: LexikonEntry[] = [
  // =========================================================================
  // SERVER, BETRIEBSSYSTEME, AD, VIRTUALISIERUNG & CLOUD
  // =========================================================================
  {
    id: 'lex_active_directory',
    term: 'Active Directory (AD DS, OU, GPO, AGDLP & FSMO)',
    aliases: ['Domänencontroller', 'LDAP', 'Gruppenrichtlinien', 'Forest', 'Tree', 'AGDLP'],
    letter: 'A',
    category: 'server_cloud',
    examParts: ['AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 9', 'LF 10'],
    shortDef: 'Zentraler Verzeichnisdienst von Microsoft Windows Server zur Verwaltung von Benutzern, Computern, Gruppen, Berechtigungen und Gruppenrichtlinien (GPOs).',
    deepDive:
      'Active Directory Domain Services (AD DS) organisiert Objekte hierarchisch in Gesamtstruktur (Forest) → Baum (Tree) → Domäne → Organisationseinheiten (OUs). OUs dienen zur Strukturierung (z. B. Abteilungen/Standorte), Delegierung von Admin-Rechten und zum Verknüpfen von Gruppenrichtlinien (GPOs). Die Verarbeitung von GPOs folgt der LSDOU-Regel (Lokal → Site → Domäne → OU; die letzte angewendete Richtlinie gewinnt, außer bei „Erzwungen“). Das Best-Practice-Berechtigungsmodell ist AGDLP: Accounts → Globale Gruppe (Rolle/Abteilung) → Domänenlokale Gruppe (Ressourcenrecht) → Permissions (NTFS-Rechte).',
    formulaOrSyntax:
      'AGDLP: Account → Global Group → Domain Local Group → Permission\nGPO-Verarbeitung: L (Lokal) → S (Site) → D (Domäne) → OU\nFSMO-Rollen (5): Schema-Master, Domänennamen-Master (Forest) | PDC-Emulator, RID-Master, Infrastruktur-Master (Domäne)\nPorts: DNS 53 · Kerberos 88 · LDAP 389 / LDAPS 636 · SMB 445',
    workedExample:
      'Mitarbeiterin „Anna“ → Globale Gruppe `G_Buchhaltung` → Domänenlokale Gruppe `DL_Ordner_Fibu_RW` → NTFS-Berechtigung „Ändern“ auf `\\srv01\fibu`. Bei Wechsel in eine andere Abteilung muss nur ihre globale Gruppe geändert werden!',
    examTrap:
      'OUs sind KEINE Sicherheitsgruppen — man kann keine NTFS-Dateirechte direkt an eine OU vergeben! Und bei kombinierten Freigabe- + NTFS-Rechten gilt stets das RESTRIKTIVERE Recht (effektive Schnittmenge), wobei „Verweigern“ (Deny) immer Vorrang vor „Zulassen“ hat.',
    relatedIds: ['lex_kerberos_auth', 'lex_dns_records', 'lex_ntfs_linux_rechte'],
  },
  {
    id: 'lex_kerberos_auth',
    term: 'Kerberos v5 (Authentifizierung & Single Sign-On)',
    aliases: ['KDC', 'TGT', 'TGS', 'Service Ticket', 'Port 88'],
    letter: 'K',
    category: 'server_cloud',
    examParts: ['AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 9', 'LF 10', 'LF 11'],
    shortDef: 'Ticket-basiertes Authentifizierungsprotokoll (TCP/UDP Port 88) im Active Directory für Single Sign-On ohne Passwortübertragung im Klartext.',
    deepDive:
      'Kerberos nutzt ein vertrauenswürdiges Key Distribution Center (KDC, auf dem Domänencontroller), bestehend aus Authentication Server (AS) und Ticket Granting Server (TGS). 1) Client authentifiziert sich beim AS (Zeitstempel mit Passwort-Hash verschlüsselt) und erhält ein Ticket Granting Ticket (TGT). 2) Will der Client auf einen Fileserver zugreifen, legt er das TGT beim TGS vor und erhält ein Service Ticket für genau diesen Server. 3) Der Client präsentiert das Service Ticket dem Fileserver — ohne jemals sein Passwort an den Fileserver zu senden!',
    formulaOrSyntax:
      '1) Client ↔ AS:  Erhält TGT (Ticket Granting Ticket)\n2) Client ↔ TGS: Tauscht TGT gegen Service Ticket\n3) Client ↔ Zielserver: Zugriff mit Service Ticket (SSO)\nPflicht-Voraussetzung: Zeitabweichung ≤ 5 Minuten (NTP Port 123)!',
    workedExample:
      'Nach einem Stromausfall geht die Uhr eines Clients 12 Minuten nach → Domänenanmeldung schlägt fehl (Replay-Schutz von Kerberos lehnt Zeitstempel ab). Lösung: NTP-Sync (`w32tm /resync`).',
    examTrap:
      'Kerberos schützt über verschlüsselte Zeitstempel vor Replay-Angriffen — deshalb ist eine funktionierende NTP-Zeitsynchronisation im gesamten AD zwingend!',
    relatedIds: ['lex_active_directory', 'lex_dns_records', 'lex_8021x_nac'],
  },
  {
    id: 'lex_ntfs_linux_rechte',
    term: 'Dateirechte: Linux (chmod/chown/rwx) & Windows (NTFS/Freigabe)',
    aliases: ['Oktalrechte', 'umask', 'ACL', 'SUID', 'Vererbung', 'Least Privilege'],
    letter: 'D',
    category: 'server_cloud',
    examParts: ['AP1', 'AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 4', 'LF 9', 'LF 10'],
    shortDef: 'Zugriffskontrolle auf Dateien und Verzeichnisse in Linux (User/Group/Others als rwx-Oktalwerte) und Windows (NTFS + SMB-Freigabe).',
    deepDive:
      'Unter Linux hat jede Datei einen Besitzer (u = User), eine Gruppe (g = Group) und Alle anderen (o = Others) mit je 3 Bits: Read (r=4), Write (w=2), Execute (x=1). Bei Ordnern bedeutet `x` das Recht, in den Ordner zu wechseln (`cd`), während `r` nur das Auflisten erlaubt. Unter Windows existieren bei Netzlaufwerken zwei Ebenen: Freigaberecht (SMB) und Dateisystemrecht (NTFS). Best Practice: Freigabe auf „Authentifizierte Benutzer: Ändern/Vollzugriff“ setzen und die feingranulare Steuerung sauber über NTFS-Rechte und AGDLP-Gruppen abbilden.',
    formulaOrSyntax:
      'Linux Oktal: r = 4 | w = 2 | x = 1\nchmod 750 datei → u=rwx (7), g=r-x (5), o=--- (0)\nchmod 640 datei → u=rw- (6), g=r-- (4), o=--- (0)\nchown -R max:it-team /srv/share\nWindows Effektivrecht = Schnittmenge(Freigabe, NTFS) — „Verweigern“ schlägt „Zulassen“!',
    workedExample:
      'Ein Skript `/opt/backup.sh` soll für Besitzer `root` voll nutzbar, für Gruppe `ops` les- & ausführbar und für alle anderen gesperrt sein:\n`chown root:ops /opt/backup.sh && chmod 750 /opt/backup.sh`.',
    examTrap:
      'Bei Windows-Rechten gilt: Ist ein Benutzer in zwei Gruppen (eine erlaubt Lesen, die andere Ändern), ADDIEREN sich die Zulassungen (= Ändern). Ein explizites „Verweigern“ sticht jedoch IMMER alles aus!',
    relatedIds: ['lex_active_directory', 'lex_linux_systemd_lvm', 'lex_schutzziele_cia'],
  },
  {
    id: 'lex_linux_systemd_lvm',
    term: 'Linux Server: systemd, LVM, Cron & Paketverwaltung',
    aliases: ['systemctl', 'journalctl', 'Logical Volume Manager', 'fstab', 'apt', 'ssh'],
    letter: 'L',
    category: 'server_cloud',
    examParts: ['AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 9', 'LF 10'],
    shortDef: 'Zentrale Linux-Administrationswerkzeuge für Dienste (systemd), flexible Festplattenverwaltung (LVM), Automatisierung (cron) und Logs (journalctl).',
    deepDive:
      'Moderne Linux-Distributionen (Debian, Ubuntu, RHEL, SUSE) steuern Dienste über `systemd` (Unit-Files unter `/etc/systemd/system/`). LVM (Logical Volume Manager) legt eine flexible Abstraktionsschicht zwischen Festplatten und Dateisystemen: Physische Datenträger (PV = Physical Volume) werden zu einem Pool (VG = Volume Group) zusammengefasst und flexibel in logische Partitionen (LV = Logical Volume) aufgeteilt — dadurch lassen sich Volumes im laufenden Betrieb ohne Ausfallzeit vergrößern (`lvextend -r`) oder für Snapshots einfrieren.',
    formulaOrSyntax:
      'systemd: systemctl status|start|restart|enable --now nginx\nLogs:    journalctl -u nginx -n 50 --no-pager\nLVM:     PV (pvcreate) → VG (vgcreate) → LV (lvcreate) → Dateisystem (mkfs.ext4)\nOnline-Vergrößerung: lvextend -r -L +20G /dev/vg_data/lv_web\nCron:    Min(0-59) Std(0-23) Tag(1-31) Mon(1-12) Wochentag(0-7) Befehl',
    workedExample:
      'Cronjob jeden Sonntag um 02:30 Uhr: `30 2 * * 0 /usr/local/bin/backup.sh`.\nVor jedem Reboot nach `/etc/fstab`-Änderung IMMER `mount -a` testen, sonst bootet der Server im Emergency-Mode!',
    examTrap:
      'LVM allein bietet KEINE Ausfallsicherheit wie RAID! In der Praxis liegt LVM fast immer AUF einem Hardware- oder Software-RAID.',
    relatedIds: ['lex_ntfs_linux_rechte', 'lex_raid_level', 'lex_docker_kubernetes'],
  },
  {
    id: 'lex_virtualisierung_hypervisor',
    term: 'Virtualisierung (Hypervisor Typ 1 vs. Typ 2, Live-Migration & HA)',
    aliases: ['Bare-Metal', 'Proxmox', 'VMware ESXi', 'Hyper-V', 'KVM', 'vMotion', 'Snapshot'],
    letter: 'V',
    category: 'server_cloud',
    examParts: ['AP1', 'AP2-T1'],
    lernfelder: ['LF 2', 'LF 10'],
    shortDef: 'Abstraktion physischer Server-Hardware in mehrere isolierte virtuelle Maschinen (VMs) über einen Hypervisor für bessere Auslastung, Flexibilität und Hochverfügbarkeit.',
    deepDive:
      'Ein Typ-1-Hypervisor (Bare-Metal, z. B. VMware ESXi, Proxmox/KVM, Microsoft Hyper-V) läuft direkt auf der Server-Hardware ohne träges Host-Betriebssystem — maximale Performance und Standard in Rechenzentren. Ein Typ-2-Hypervisor (Hosted, z. B. VirtualBox, VMware Workstation) läuft als Programm auf Windows/Linux/macOS und eignet sich für Test-/Entwicklungsumgebungen. Vorteile der Server-Virtualisierung: Konsolidierung (weniger Strom/Kühlung = Green IT), Hardware-Unabhängigkeit, schnelle Bereitstellung aus Templates, Live-Migration im Betrieb (Shared Storage nötig!) und automatischer HA-Neustart auf einem anderen Cluster-Host bei Hardwareausfall.',
    formulaOrSyntax:
      'Typ 1 (Bare-Metal): Hardware → Hypervisor → VMs (Produktiv-RZ)\nTyp 2 (Hosted):     Hardware → Host-OS → Hypervisor → VMs (Test/Client)\nCluster-Voraussetzung für Live-Migration & HA: Shared Storage (SAN/NAS/Ceph) + redundantes Cluster-Netzwerk',
    workedExample:
      'Wartung an Host 1: Alle 12 produktiven VMs werden per Live-Migration (z. B. vMotion) ohne Downtime auf Host 2 verschoben → Host 1 wird gepatcht und neu gestartet.',
    examTrap:
      'Ein VM-Snapshot ist KEIN Backup! Snapshots liegen auf demselben Storage wie die VM, bremsen bei langer Lebensdauer die I/O-Performance aus und gehen bei Storage-Defekt komplett mit verloren!',
    relatedIds: ['lex_docker_kubernetes', 'lex_storage_das_nas_san', 'lex_backup_32110'],
  },
  {
    id: 'lex_docker_kubernetes',
    term: 'Container (Docker) & Orchestrierung (Kubernetes)',
    aliases: ['Image', 'Dockerfile', 'Pod', 'Ingress', 'Microservices', 'Volume'],
    letter: 'C',
    category: 'server_cloud',
    examParts: ['AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 10'],
    shortDef: 'Leichtgewichtige Anwendungskapselung auf Basis eines geteilten Host-OS-Kernels (Docker) sowie automatisierte Cluster-Steuerung (Kubernetes).',
    deepDive:
      'Anders als VMs bringen Container KEIN eigenes Gast-Betriebssystem und keinen eigenen Kernel mit, sondern teilen sich den Kernel des Host-Betriebssystems (isoliert durch Linux Namespaces & cgroups). Dadurch starten Container in Millisekunden, verbrauchen minimalen RAM/Speicher und laufen überall identisch („Build once, run anywhere“). Weil Container flüchtig (ephemeral) sind, werden persistente Daten über Volumes ausgelagert. Kubernetes (K8s) orchestriert hunderte Container über mehrere Server-Nodes: Deployment (Soll-Zustand/Replicas) → Pods (kleinste Einheit) → Service (interne stabile IP) → Ingress (HTTP/HTTPS-Routing von außen).',
    formulaOrSyntax:
      'VM:        Hardware → Hypervisor → Gast-OS (voll) → App (GB groß, Boot: Sek–Min)\nContainer: Hardware → Host-OS → Container-Engine → App + Libs (MB groß, Start: ms)\nDocker CLI: docker build -t app:1.0 . | docker run -d -p 8080:80 -v data:/var/lib/data app:1.0',
    workedExample:
      'Ein Kubernetes-Deployment definiert `replicas: 3`. Stürzt ein Node ab, startet der K8s-Scheduler den ausgefallenen Pod automatisch auf einem gesunden Node neu (Self-Healing).',
    examTrap:
      'Container bieten eine schwächere Sicherheitsisolation als VMs (geteilter Kernel!). Hochsensible Mandanten trennt man daher oft zusätzlich per VM.',
    relatedIds: ['lex_virtualisierung_hypervisor', 'lex_cloud_service_modelle', 'lex_linux_systemd_lvm'],
  },
  {
    id: 'lex_cloud_service_modelle',
    term: 'Cloud Computing (IaaS, PaaS, SaaS & Bereitstellungsmodelle)',
    aliases: ['Public Cloud', 'Private Cloud', 'Hybrid Cloud', 'Shared Responsibility', 'Vendor Lock-in'],
    letter: 'C',
    category: 'server_cloud',
    examParts: ['AP1', 'AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 4', 'LF 10', 'LF 11'],
    shortDef: 'Bedarfsgerechte IT-Ressourcen über das Netzwerk, gestaffelt nach Verantwortungsgrad (On-Prem → IaaS → PaaS → SaaS) und Betriebsmodell.',
    deepDive:
      'Die NIST-Cloud-Merkmale: On-Demand Self-Service, Broad Network Access, Resource Pooling, Rapid Elasticity (automatisches Skalieren) und Measured Service (Pay-per-Use). Servicemodelle bestimmen, was der Anbieter verwaltet und was beim Kunden bleibt (Shared Responsibility Model): Bei IaaS (z. B. AWS EC2, Azure VMs) liefert der Provider Hardware/Hypervisor — der Kunde patcht OS & Apps. Bei PaaS (z. B. Managed SQL, App Service) kümmert sich der Provider zusätzlich um OS/Runtime — der Kunde pflegt Code & Daten. Bei SaaS (z. B. Microsoft 365, Nextcloud Hosting) nutzt der Kunde die fertige Software — Verantwortung für Benutzerrechte, MFA & DSGVO/AV-Vertrag bleibt IMMER beim Kunden!',
    formulaOrSyntax:
      'On-Premises: Alles beim Kunden (HW, Virtualisierung, OS, App, Daten)\nIaaS:        Provider = HW + Hypervisor | Kunde = OS, Middleware, App, Daten\nPaaS:        Provider = bis Runtime/OS  | Kunde = eigene App + Daten\nSaaS:        Provider = bis Software    | Kunde = Daten, Konten, Berechtigungen, DSGVO',
    workedExample:
      'DSGVO-Check bei US-Cloud-SaaS: 1) AV-Vertrag nach Art. 28 DSGVO abschließen, 2) EU-Rechenzentrumsstandort wählen, 3) Rechtsgrundlage für Drittlandtransfer (EU-US Data Privacy Framework / SCC) + Verschlüsselung prüfen.',
    examTrap:
      'Auch bei SaaS ist der Auftraggeber (das eigene Unternehmen) gegenüber der DSGVO IMMER datenschutzrechtlich verantwortlich — man kann Verantwortung nie an die Cloud „abgeben“!',
    relatedIds: ['lex_dsgvo_grundlagen', 'lex_break_even_deckungsbeitrag', 'lex_virtualisierung_hypervisor'],
  },
  {
    id: 'lex_itil_service_mgmt',
    term: 'ITIL v4: Incident, Problem, Change, SLA, OLA & UC',
    aliases: ['Service Desk', 'First Level Support', 'Workaround', 'Root Cause', 'CAB', 'Prioritätsmatrix'],
    letter: 'I',
    category: 'server_cloud',
    examParts: ['AP1', 'AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 6', 'LF 10'],
    shortDef: 'Best-Practice-Framework für IT-Service-Management zur strukturierten Bearbeitung von Störungen, Ursachenanalysen und Systemänderungen.',
    deepDive:
      'In IHK-Prüfungen ist die saubere Trennung der ITIL-Praktiken essenziell: Incident Management stellt den gestörten Normalbetrieb so SCHNELL wie möglich wieder her (notfalls per Workaround!). Problem Management sucht dagegen nachhaltig nach der eigentlichen Grundursache (Root Cause) wiederkehrender Incidents (Known Error Database). Change Enablement steuert Änderungen (Standard-, Normal-, Emergency-Change; Genehmigung ggf. durch CAB) risikoarm. Vertragsebenen: SLA (Service Level Agreement mit dem externen/internen Kunden), OLA (Operational Level Agreement zwischen internen IT-Teams) und UC (Underpinning Contract mit externen Lieferanten/ISPs).',
    formulaOrSyntax:
      'Incident = Störung schnell beheben (Workaround OK)\nProblem  = Grundursache (Root Cause) dauerhaft beseitigen\nChange   = Kontrollierte Änderung an IT-Systemen (Risikobewertung + Rollback-Plan)\nTicket-Priorität = Auswirkung (Impact) × Dringlichkeit (Urgency)',
    workedExample:
      'Drucker im Lager fällt jede Woche aus: 1st-Level startet Spooler neu (= Incident gelöst). 2nd-Level findet veralteten Treiber als Ursache (= Problem) und plant Treiber-Update am Wochenende (= Change).',
    examTrap:
      'Ein OLA oder UC darf niemals schlechtere Reaktionszeiten haben als der dem Kunden zugesicherte SLA — sonst ist der SLA vertraglich nicht einhaltbar!',
    relatedIds: ['lex_hochverfuegbarkeit_sla', 'lex_monitoring_syslog_snmp'],
  },
  {
    id: 'lex_monitoring_syslog_snmp',
    term: 'Monitoring: SNMP, Syslog (RFC 5424) & SIEM',
    aliases: ['OID', 'MIB', 'Trap', 'Severity', 'Checkmk', 'Prometheus', 'Zabbix'],
    letter: 'M',
    category: 'server_cloud',
    examParts: ['AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 10', 'LF 11'],
    shortDef: 'Proaktive Überwachung von Servern, Switches und Sicherheitsereignissen per Polling/Traps (SNMP), zentralem Logging (Syslog) und Korrelation (SIEM).',
    deepDive:
      'SNMP (Simple Network Management Protocol) fragt Gerätestatus (CPU, Port-Traffic, Temperatur, Lüfter) über eindeutige OIDs aus einer MIB ab (UDP Port 161 = Polling; UDP Port 162 = aktive Alarmmeldung „Trap“). Achtung: SNMPv1/v2c senden Community-Strings im Klartext — produktiv IMMER SNMPv3 (mit Authentifizierung & Verschlüsselung) einsetzen! Syslog (UDP 514 oder verschlüsselt TLS TCP 6514) sammelt Protokolle zentral auf einem Log-Server mit 8 Schweregraden (0 Emergency bis 7 Debug — je kleiner die Zahl, desto kritischer!). Ein SIEM korreliert Logs aus Firewall, AD und Servern in Echtzeit zur Angriffserkennung.',
    formulaOrSyntax:
      'SNMP: UDP 161 (Get/Set Polling) | UDP 162 (Traps) — produktiv nur SNMPv3!\nSyslog Severities (RFC 5424):\n0 Emergency · 1 Alert · 2 Critical · 3 Error · 4 Warning · 5 Notice · 6 Info · 7 Debug',
    workedExample:
      'Merkspruch Syslog (0→7): „Ein Alter Chef Erklärt Wichtige Neue IT-Dinge“ (Emerg, Alert, Crit, Err, Warn, Notice, Info, Debug).',
    examTrap:
      'In Syslog ist Level 0 der SCHLIMMSTE Notfall (System unbrauchbar) und Level 7 das harmloseste Debug-Log — oft in Prüfungen genau umgekehrt als Falle gestellt!',
    relatedIds: ['lex_itil_service_mgmt', 'lex_firewall_dmz', 'lex_hochverfuegbarkeit_sla'],
  },

  // =========================================================================
  // HARDWARE, STORAGE, RAID, BACKUP & CPS/IOT
  // =========================================================================
  {
    id: 'lex_raid_level',
    term: 'RAID-Level (0, 1, 5, 6, 10 & Hot-Spare)',
    aliases: ['Striping', 'Mirroring', 'Parität', 'Nutzkapazität', 'URE', 'Rebuild'],
    letter: 'R',
    category: 'hw_storage',
    examParts: ['AP1', 'AP2-T1'],
    lernfelder: ['LF 2', 'LF 10'],
    shortDef: 'Verbund mehrerer Festplatten/SSDs zur Steigerung der Ausfallsicherheit (Verfügbarkeit) und/oder Lese-/Schreibgeschwindigkeit.',
    deepDive:
      'In Hardware-RAIDs bestimmt stets die KLEINSTE eingesetzte Platte (C_min) die nutzbare Größe pro Laufwerk! RAID 0 (Striping) verteilt Blöcke ohne Redundanz — schnell, aber bei 1 Defekt sind 100 % der Daten weg. RAID 1 (Mirroring) spiegelt 1:1 — ideal für OS-Bootplatten. RAID 5 verteilt 1 Paritätsblock über alle Platten (min. 3 Platten, 1 Ausfall erlaubt) — Achtung: bei sehr großen HDDs (> 8 TB) steigt während des langen Rebuilds das Risiko eines zweiten Ausfalls/URE → dort RAID 6 (2 Paritäten, min. 4 Platten, 2 Ausfälle erlaubt) wählen! RAID 10 (Stripe aus Spiegeln, min. 4 gerade) kombiniert hohe IOPS mit schnellem Rebuild — optimal für Datenbanken. Eine Hot-Spare-Platte liegt als Reserve im Server und startet den Rebuild sofort automatisch.',
    formulaOrSyntax:
      'RAID 0  (min. 2): Kapazität = n × C_min        | Ausfälle: 0\nRAID 1  (min. 2): Kapazität = 1 × C_min        | Ausfälle: n − 1\nRAID 5  (min. 3): Kapazität = (n − 1) × C_min  | Ausfälle: 1 beliebige\nRAID 6  (min. 4): Kapazität = (n − 2) × C_min  | Ausfälle: 2 beliebige\nRAID 10 (min. 4): Kapazität = (n / 2) × C_min  | Ausfälle: 1 je Spiegelpaar',
    workedExample:
      'Server mit 6 × 4-TB-SSDs im RAID 6 + 1 Hot-Spare (= 7 Platten gesamt):\nHot-Spare zählt NICHT zur Nutzkapazität! Nutzbar = (6 − 2) × 4 TB = 16 TB (≈ 14,55 TiB).',
    examTrap:
      'GOLDENE IHK-REGEL: „RAID ersetzt KEIN Backup!“ RAID schützt nur vor Hardware-Plattenausfall (Verfügbarkeit), aber NICHT vor Ransomware, versehentlichem Löschen, Feuer oder Dateisystem-Korruption!',
    relatedIds: ['lex_backup_32110', 'lex_storage_das_nas_san', 'lex_si_iec_praefixe'],
  },
  {
    id: 'lex_backup_32110',
    term: 'Backup-Strategien (Voll, Inkrementell, Differenziell & 3-2-1-1-0)',
    aliases: ['Datensicherung', 'Großvater-Vater-Sohn', 'Immutable Backup', 'Air-Gap', 'Restore-Test'],
    letter: 'B',
    category: 'hw_storage',
    examParts: ['AP1', 'AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 4', 'LF 10', 'LF 11'],
    shortDef: 'Planmäßige Datensicherung zum Schutz vor Datenverlust und Ransomware inkl. Sicherungsarten, Generationenprinzip und 3-2-1-1-0-Regel.',
    deepDive:
      'Die drei Sicherungsarten unterscheiden sich über das Archiv-Bit (bzw. Zeitstempel): Vollsicherung sichert alles und löscht das Archiv-Bit (langsamste Sicherung, schnellster Restore: 1 Satz). Inkrementelle Sicherung sichert nur Änderungen seit der LETZTEN Sicherung (Voll oder Inkrementell) und löscht das Archiv-Bit → sehr schnell & platzsparend, aber beim Restore wird die Vollsicherung + ALLE Inkremente in lückenloser Kette benötigt! Differenzielle Sicherung sichert alle Änderungen seit der letzten VOLLSICHERUNG und lässt das Archiv-Bit unverändert → wächst täglich an, aber für den Restore reichen exakt 2 Sätze (letzte Voll + letzte Diff). Die moderne 3-2-1-1-0-Regel schützt gezielt gegen Ransomware: 3 Kopien, auf 2 verschiedenen Medien, 1 Offsite (anderer Brandabschnitt/Standort), 1 Offline/Air-Gapped oder unveränderbar (Immutable/WORM), 0 Fehler durch regelmäßige Restore-Tests!',
    formulaOrSyntax:
      'Restore-Sätze:\nVoll:         1 Satz (letztes Vollbackup)\nDifferenziell: 2 Sätze (letztes Voll + letztes Diff)\nInkrementell:  1 + k Sätze (letztes Voll + ALLE k Inkremente seitdem)\n3-2-1-1-0: 3 Kopien · 2 Medien · 1 Offsite · 1 Offline/Immutable · 0 Restore-Fehler',
    workedExample:
      'Sonntag Voll, Mo–Sa Inkrementell → Ausfall am Donnerstag: Für den Restore werden Sonntag (Voll) + Mo + Di + Mi benötigt. Bei Differenziell nur Sonntag + Mittwoch!',
    examTrap:
      'Das Generationenprinzip (GVS: Großvater = Monat/Jahr, Vater = Woche, Sohn = Tag) erlaubt das Zurückspringen auf ältere Stände (z. B. wenn Malware erst nach 14 Tagen entdeckt wird).',
    relatedIds: ['lex_rpo_rto', 'lex_raid_level', 'lex_bsi_grundschutz'],
  },
  {
    id: 'lex_rpo_rto',
    term: 'RPO & RTO (Desaster Recovery & BCM)',
    aliases: ['Recovery Point Objective', 'Recovery Time Objective', 'Wiederanlaufzeit', 'Notfallmanagement'],
    letter: 'R',
    category: 'hw_storage',
    examParts: ['AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 4', 'LF 10', 'LF 11'],
    shortDef: 'Die zwei zentralen Notfall-Kennzahlen: RPO = maximal tolerierbarer Datenverlust (Zeit rückwärts), RTO = maximal zulässige Ausfalldauer (Zeit vorwärts).',
    deepDive:
      'Im Business Continuity Management (BCM) legen RPO und RTO fest, welche Backup- und Hochverfügbarkeitstechnik wirtschaftlich notwendig ist. RPO (Recovery Point Objective) bestimmt das Sicherungsintervall: Bei RPO = 1 Stunde muss mindestens stündlich gesichert/repliziert werden (maximal 1 Stunde verlorene Daten). RTO (Recovery Time Objective) bestimmt die Geschwindigkeit der Wiederherstellung: Bei RTO = 15 Minuten reicht ein langsamer Band-Restore (Tape) niemals aus — hier braucht man ein Warm-/Hot-Standby oder Cluster-Failover!',
    formulaOrSyntax:
      'RPO (Rückwärts vor Ausfall) = Max. Datenverlustzeit → bestimmt Backup-/Replikations-Intervall\nRTO (Vorwärts ab Ausfall)   = Max. Wiederanlaufzeit → bestimmt Restore-/Failover-Technik',
    workedExample:
      'Tägliches Backup um 02:00 Uhr, Servercrash um 14:00 Uhr → Daten von 12 Stunden verloren (effektiver RPO-Verlust = 12 h). Wenn RPO = 4 h gefordert ist, müssen 4-stündliche Snapshots/Transaktionslog-Backups her.',
    examTrap:
      'Eselsbrücke: RPO = „Point“ (Zeitpunkt des letzten Backups → Datenverlust). RTO = „Time“ (Zeitdauer bis alles wieder läuft → Downtime).',
    relatedIds: ['lex_backup_32110', 'lex_hochverfuegbarkeit_sla'],
  },
  {
    id: 'lex_storage_das_nas_san',
    term: 'Storage-Architekturen: DAS, NAS & SAN (iSCSI / FC)',
    aliases: ['Direct Attached Storage', 'Network Attached Storage', 'Storage Area Network', 'LUN', 'SMB', 'NFS'],
    letter: 'S',
    category: 'hw_storage',
    examParts: ['AP2-T1'],
    lernfelder: ['LF 10'],
    shortDef: 'Unterscheidung zwischen lokalem Speicher (DAS), dateibasiertem Netzwerkspeicher (NAS) und blockbasiertem Hochleistungsspeicher (SAN).',
    deepDive:
      'DAS (Direct Attached Storage) ist direkt an genau einen Server angeschlossen (SATA, SAS, NVMe) — günstig, aber nicht direkt zwischen Cluster-Hosts teilbar. NAS (Network Attached Storage) stellt Dateien über das normale LAN auf Dateiebene bereit (Protokolle: SMB/CIFS für Windows, NFS für Linux) — das NAS verwaltet das Dateisystem selbst. SAN (Storage Area Network) stellt rohen Blockspeicher (LUNs) über ein dediziertes Hochgeschwindigkeitsnetz (Fibre Channel oder iSCSI über dediziertes 10G/25G-Ethernet-VLAN mit Multipathing MPIO) bereit — der Server bindet die LUN wie eine lokale Festplatte ein und formatiert sie selbst (optimal für VMware/Hyper-V-Cluster & Datenbanken).',
    formulaOrSyntax:
      'DAS: Direkt am Server (SAS/NVMe) — kein Shared Storage\nNAS: Dateiebene (File-Level: SMB / NFS) über normales LAN\nSAN: Blockebene (Block-Level: iSCSI / Fibre Channel / NVMe-oF) — dediziertes Storage-Netz',
    workedExample:
      '3 ESXi-Hosts benötigen gemeinsamen Speicher für vMotion + HA → redundantes iSCSI-SAN (2 getrennte Storage-Switches, MPIO, Jumbo Frames MTU 9000).',
    examTrap:
      'NAS = Dateiebene (File-Level), SAN = Blockebene (Block-Level)! Bei iSCSI unbedingt dediziertes Netzwerk/VLAN (keinen Produktiv-Client-Traffic mischen) + Multipathing nennen!',
    relatedIds: ['lex_raid_level', 'lex_virtualisierung_hypervisor'],
  },
  {
    id: 'lex_uefi_gpt_tpm',
    term: 'UEFI, GPT, Secure Boot & TPM 2.0',
    aliases: ['BIOS', 'MBR', 'BitLocker', 'GUID Partition Table', 'Hardware-Wurzel'],
    letter: 'U',
    category: 'hw_storage',
    examParts: ['AP1', 'AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 2', 'LF 4'],
    shortDef: 'Moderne Firmware-, Partitionierungs- und Sicherheitsstandards für PCs und Server (Pflichtbasis für Windows 11 & Festplattenverschlüsselung).',
    deepDive:
      'UEFI löst das veraltete 16-Bit-BIOS ab: grafische Oberfläche, Netzwerk-/Maus-Support, schneller Boot und Unterstützung für GPT (GUID Partition Table). Während MBR maximal 4 primäre Partitionen und Festplatten bis 2 TiB unterstützt, erlaubt GPT bis zu 128 Partitionen (unter Windows) und Datenträger weit über 2 TiB (bis Zettabyte) plus redundante Partitionstabelle am Ende der Platte. Secure Boot prüft beim Start kryptografische Signaturen von Bootloader und Treibern gegen Rootkits/Bootkits. Das TPM 2.0 (Trusted Platform Module) ist ein Krypto-Chip auf dem Mainboard/in der CPU, der BitLocker-Schlüssel sicher verwahrt und Manipulationen am Bootvorgang erkennt.',
    formulaOrSyntax:
      'MBR (veraltet): max. 2 TiB, max. 4 primäre Partitionen\nGPT (modern):   > 2 TiB (64-Bit LBA), bis 128 Partitionen, CRC32-Prüfsumme + Backup-Header\nWindows 11 Pflicht: UEFI + Secure Boot + TPM 2.0',
    workedExample:
      'Eine neue 4-TB-Festplatte zeigt nach der Initialisierung nur 2 TB nutzbaren Speicher an → Ursache: versehentlich als MBR statt GPT initialisiert!',
    examTrap:
      'BitLocker-Wiederherstellungsschlüssel (48-stellig) im Unternehmen IMMER zentral im Active Directory / Intune sichern — sonst droht bei Mainboard-Defekt totaler Datenverlust!',
    relatedIds: ['lex_kryptografie_verfahren', 'lex_hardware_cpu_ram_pcie'],
  },
  {
    id: 'lex_hardware_cpu_ram_pcie',
    term: 'PC- & Server-Hardware (CPU, ECC-RAM, PCIe & NVMe)',
    aliases: ['Taktfrequenz', 'Kerne', 'Threads', 'Cache', 'DDR5', 'ECC', 'Schnittstellen'],
    letter: 'H',
    category: 'hw_storage',
    examParts: ['AP1'],
    lernfelder: ['LF 2'],
    shortDef: 'Zentrale Hardware-Komponenten von Arbeitsplätzen und Servern: Rechenleistung, Fehlerkorrektur-Speicher und serielle Hochgeschwindigkeitsbusse.',
    deepDive:
      'Bei Server-RAM ist ECC (Error-Correcting Code) Pflicht: Zusätzliche Prüfbits erkennen 2-Bit-Fehler und korrigieren 1-Bit-Speicherfehler sofort im Betrieb, was stille Datenkorruption und Abstürze verhindert. Moderne SSDs nutzen NVMe über PCIe-Lanes (x4) statt des alten SATA-III-Flaschenhalses (max. 600 MB/s). Bei CPUs beeinflussen Kerne/Threads (SMT/Hyper-Threading), Taktfrequenz, IPC (Befehle pro Takt) und die Cache-Hierarchie (L1 extrem schnell/klein → L2 → L3 geteilt) die reale Leistung. Ergonomie nach ArbStättV: entspiegelter Monitor (mind. 24–27 Zoll), 50–80 cm Sehabstand, oberste Bildzeile leicht unter Augenhöhe, ≥ 500 Lux Beleuchtung.',
    formulaOrSyntax:
      'SATA III: max. ~600 MB/s (6 Gbit/s, 8b/10b-Codierung)\nPCIe 4.0 x4 (NVMe): ~7.000 MB/s | PCIe 5.0 x4: ~14.000 MB/s\nUSB 3.2 Gen 1: 5 Gbit/s | Gen 2: 10 Gbit/s | USB4 / TB4: 40 Gbit/s',
    workedExample:
      'Einbau von 2× 16 GB RAM im Dual-Channel-Betrieb verdoppelt die Speicherbandbreite gegenüber 1× 32 GB (Slots laut Handbuch meist A2 + B2 bestücken).',
    examTrap:
      'Flüchtiger Speicher (RAM, CPU-Cache) verliert Daten bei Stromausfall; nicht-flüchtiger Speicher (SSD/NAND, HDD, ROM/UEFI) behält sie!',
    relatedIds: ['lex_uefi_gpt_tpm', 'lex_ohm_elektrotechnik', 'lex_pue_green_it'],
  },
  {
    id: 'lex_cps_iot_mqtt',
    term: 'Cyber-physische Systeme (CPS), IoT & MQTT',
    aliases: ['Sensor', 'Aktor', 'A/D-Wandler', 'Broker', 'Publish/Subscribe', 'Edge Computing', 'Industrie 4.0'],
    letter: 'C',
    category: 'hw_storage',
    examParts: ['AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 7'],
    shortDef: 'Vernetzung physischer Sensoren und Aktoren mit IT-Systemen über leichtgewichtige Protokolle wie MQTT und lokale Vorverarbeitung (Edge).',
    deepDive:
      'Cyber-physische Systeme verbinden die reale Welt (Sensoren erfassen Temperatur, Druck, Bewegung → A/D-Wandler digitalisiert das Analogsignal) mit Software und Aktoren (Motoren, Ventile, Relais). Das wichtigste IoT-Protokoll in IHK-Prüfungen (LF 7) ist MQTT (TCP Port 1883, verschlüsselt MQTTS Port 8883): Es arbeitet NICHT direkt Client-zu-Client, sondern entkoppelt über das Publish/Subscribe-Muster mit einem zentralen Broker und hierarchischen Topics (z. B. `halle1/sensor04/temp`). Drei QoS-Stufen regeln die Zustellgarantie: QoS 0 (höchstens einmal), QoS 1 (mindestens einmal), QoS 2 (genau einmal). Edge Computing verarbeitet Daten nah am Sensor, um Latenz und WAN-Bandbreite zu sparen.',
    formulaOrSyntax:
      'MQTT (TCP 1883 / TLS 8883): Publisher → [MQTT Broker] → Subscriber\nWildcards: + (genau 1 Ebene, z. B. halle1/+/temp) | # (alle Unterebenen, z. B. halle1/#)\nQoS: 0 = At most once | 1 = At least once | 2 = Exactly once',
    workedExample:
      'IoT-Sicherheit: Sensoren immer in ein isoliertes OT/IoT-VLAN packen, MQTTS (TLS 8883) + Client-Zertifikate erzwingen, Standardpasswörter ändern und keinen direkten Internetzugang erlauben!',
    examTrap:
      'Bei MQTT kennt der Publisher seine Subscriber NICHT — alle Kommunikation läuft ausschließlich über Topics am Broker!',
    relatedIds: ['lex_vlan_8021q', 'lex_http_rest_api', 'lex_firewall_dmz'],
  },

  // =========================================================================
  // IT-SICHERHEIT, KRYPTOGRAFIE, FIREWALL/VPN, BSI & DSGVO
  // =========================================================================
  {
    id: 'lex_schutzziele_cia',
    term: 'Schutzziele der IT-Sicherheit (CIA + Erweiterungen)',
    aliases: ['Vertraulichkeit', 'Integrität', 'Verfügbarkeit', 'Authentizität', 'Verbindlichkeit'],
    letter: 'S',
    category: 'security_dsgvo',
    examParts: ['AP1', 'AP2-T2'],
    lernfelder: ['LF 4', 'LF 11'],
    shortDef: 'Die drei Grundwerte der Informationssicherheit (CIA: Vertraulichkeit, Integrität, Verfügbarkeit) plus Authentizität und Verbindlichkeit.',
    deepDive:
      'Jede Sicherheitsmaßnahme in der IHK-Prüfung lässt sich exakt einem oder mehreren Schutzzielen zuordnen: 1) Vertraulichkeit (Confidentiality): Nur Befugte dürfen Daten lesen (Maßnahmen: Verschlüsselung AES/TLS/BitLocker, Berechtigungen/RBAC, VPN, Bildschirmsperre). 2) Integrität (Integrity): Daten sind vollständig, korrekt und unverfälscht (Maßnahmen: Hashwerte SHA-256, digitale Signatur, Prüfsummen, Schreibschutz/WORM). 3) Verfügbarkeit (Availability): Systeme und Daten stehen bei Bedarf bereit (Maßnahmen: RAID, USV, Cluster/HA, Backup, DDoS-Schutz). Erweiterte Ziele: Authentizität (Echtheit des Absenders via Zertifikat/MFA) und Verbindlichkeit / Nichtabstreitbarkeit (digitale Signatur, revisionssichere Logs).',
    formulaOrSyntax:
      'C = Vertraulichkeit → Verschlüsselung, Zugriffsrechte, VPN\nI = Integrität      → Hash (SHA-256), Digitale Signatur, Prüfsummen\nA = Verfügbarkeit   → RAID, Backup, USV, Redundanz, Cluster',
    workedExample:
      'Ransomware verschlüsselt einen Fileserver und stiehlt vorab Kundendaten (Double Extortion) → verletzt sowohl Verfügbarkeit (Dateien blockiert) als auch Vertraulichkeit (Datenabfluss) und Integrität (Dateien verändert)!',
    examTrap:
      'Ein Hashwert (SHA-256) sichert die INTEGRITÄT, niemals die Vertraulichkeit (er verschlüsselt den Klartext nicht reversibel)!',
    relatedIds: ['lex_kryptografie_verfahren', 'lex_bsi_grundschutz', 'lex_dsgvo_grundlagen'],
  },
  {
    id: 'lex_kryptografie_verfahren',
    term: 'Kryptografie: Symmetrisch, Asymmetrisch, Hybrid & Hash',
    aliases: ['AES', 'RSA', 'ECC', 'SHA-256', 'Argon2id', 'Digitale Signatur', 'Diffie-Hellman'],
    letter: 'K',
    category: 'security_dsgvo',
    examParts: ['AP1', 'AP2-T2'],
    lernfelder: ['LF 4', 'LF 11'],
    shortDef: 'Kryptografische Grundverfahren für Verschlüsselung, Schlüsselaustausch, Integritätsprüfung und digitale Signaturen.',
    deepDive:
      '1) Symmetrische Verschlüsselung (AES-256, ChaCha20): Ein einziger geheimer Schlüssel ver- UND entschlüsselt — extrem schnell für große Datenmengen, aber das Schlüsselaustausch-Problem bleibt. 2) Asymmetrische Verschlüsselung (RSA ≥ 3072 Bit, ECC/Ed25519): Schlüsselpaar aus Public Key (öffentlich) und Private Key (streng geheim). Für Vertraulichkeit verschlüsselt man mit dem Public Key des EMPFÄNGERS (nur sein Private Key entschlüsselt). Für eine Digitale Signatur verschlüsselt man den Hashwert mit dem eigenen PRIVATE Key (jeder prüft mit dem Public Key → Integrität + Authentizität!). 3) Hybride Verschlüsselung (TLS 1.3, PGP, VPN): Verbindet beides — asymmetrisch (ECDHE) wird ein einmaliger Sitzungsschlüssel vereinbart, die Nutzdaten laufen dann rasant symmetrisch (AES-GCM). 4) Hashing: Einwegfunktion (SHA-256 für Dateien; für Passwörter zwingend langsame, gesalzene Verfahren wie Argon2id oder bcrypt!).',
    formulaOrSyntax:
      'Verschlüsseln (Vertraulichkeit): Public Key des Empfängers → entschlüsseln mit Private Key des Empfängers\nSignieren (Integrität + Echtheit): Hash + Private Key des Senders → prüfen mit Public Key des Senders\nTLS 1.3 (Hybrid): ECDHE (Perfect Forward Secrecy) + AES-256-GCM + SHA-384',
    workedExample:
      'Warum Perfect Forward Secrecy (PFS via ECDHE)? Selbst wenn der private Zertifikatsschlüssel eines Servers Jahre später gestohlen wird, lassen sich früher mitgeschnittene TLS-Sitzungen nachträglich NICHT entschlüsseln!',
    examTrap:
      'MD5 und SHA-1 sind kryptografisch gebrochen (Kollisionen) — für Sicherheitszwecke niemals empfehlen! Und Passwörter werden niemals „verschlüsselt“ gespeichert, sondern gesalzen gehasht (Argon2id/bcrypt)!',
    relatedIds: ['lex_pki_zertifikate', 'lex_schutzziele_cia', 'lex_vpn_ipsec_wireguard'],
  },
  {
    id: 'lex_pki_zertifikate',
    term: 'PKI, X.509-Zertifikate, CA, CRL & OCSP',
    aliases: ['Public Key Infrastructure', 'Certification Authority', 'Chain of Trust', 'Let’s Encrypt', 'TLS'],
    letter: 'P',
    category: 'security_dsgvo',
    examParts: ['AP2-T2'],
    lernfelder: ['LF 4', 'LF 11'],
    shortDef: 'Vertrauensinfrastruktur zur Ausstellung, Prüfung und Sperrung digitaler X.509-Zertifikate gegen Man-in-the-Middle-Angriffe.',
    deepDive:
      'Ein Public Key allein beweist noch nicht, wem er gehört. Eine vertrauenswürdige Zertifizierungsstelle (CA = Certification Authority) prüft die Identität und signiert den Public Key samt Domainnamen (CN/SAN), Gültigkeitsdauer und Aussteller in einem X.509-Zertifikat. Der Browser vertraut der vorinstallierten Root-CA → diese signiert die Intermediate-CA → diese signiert das Server-Zertifikat (Zertifikatskette / Chain of Trust). Wird ein Private Key kompromittiert, muss das Zertifikat vor Ablauf gesperrt werden: Clients prüfen Sperrungen über CRL (Certificate Revocation List) oder schneller in Echtzeit über OCSP / OCSP Stapling.',
    formulaOrSyntax:
      'Chain of Trust: Root-CA (Offline) → Intermediate-CA → End-Entity-Zertifikat (Server/User)\nAntrag: Private Key bleibt IMMER lokal! Nur CSR (Certificate Signing Request + Public Key) geht an CA!\nSperrprüfung: CRL (Sperrliste) oder OCSP / OCSP Stapling (Echtzeit)',
    workedExample:
      'Ablauf Webserver-Zertifikat: 1) Schlüsselpaar erzeugen → 2) CSR erstellen → 3) CA validiert Domain (z. B. ACME/Let’s Encrypt) → 4) Signiertes Zertifikat installieren.',
    examTrap:
      'Der Private Key wird NIEMALS an die CA geschickt — die CA erhält ausschließlich den CSR (mit dem Public Key)!',
    relatedIds: ['lex_kryptografie_verfahren', 'lex_8021x_nac', 'lex_email_security'],
  },
  {
    id: 'lex_firewall_dmz',
    term: 'Firewall (Paketfilter, Stateful, NGFW) & DMZ-Architektur',
    aliases: ['Demilitarisierte Zone', 'Whitelist', 'Implicit Deny', 'IDS', 'IPS', 'Bastion Host'],
    letter: 'F',
    category: 'security_dsgvo',
    examParts: ['AP1', 'AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 4', 'LF 9', 'LF 11'],
    shortDef: 'Kontrollierte Trennung von Netzwerkzonen nach dem Whitelist-Prinzip inkl. Pufferzone (DMZ) für öffentlich erreichbare Server.',
    deepDive:
      'Firewalls prüfen Netzwerkverkehr anhand geordneter Regeln (First Match Wins!) mit abschließender Standardregel „Implicit Deny“ (Alles verboten, was nicht explizit erlaubt ist = Whitelisting). Paketfilter (Stateless) prüfen nur IP/Port pro Einzelpaket. Stateful Inspection verfolgt zusätzlich Verbindungszustände (TCP-State-Table → Rückpakete erlaubter ausgehender Verbindungen dürfen automatisch zurück). Next-Generation Firewalls (NGFW) analysieren zusätzlich Anwendungsinhalte (Deep Packet Inspection, Layer 7), IPS und Malware. Öffentlich erreichbare Dienste (Webserver, Mail-Relay, Reverse Proxy) stehen IMMER in einer DMZ (Demilitarisierten Zone), niemals im internen LAN: Wird ein DMZ-Server gehackt, blockiert die innere Firewall den Direktzugriff auf AD, Fileserver und Clients! Die sicherste Variante ist die zweistufige DMZ mit zwei Firewalls verschiedener Hersteller.',
    formulaOrSyntax:
      'Internet ↔ [Äußere FW] ↔ [DMZ: Web/Proxy/Mail] ↔ [Innere FW] ↔ [Internes LAN: AD/DB/Clients]\nRegel-Prinzip: Spezifische Allow-Regeln oben → ganz unten: DENY ANY ANY (Whitelist)\nIDS = Intrusion Detection (nur Alarm) | IPS = Intrusion Prevention (blockiert aktiv!)',
    workedExample:
      'Typische DMZ-Regel: Internet → DMZ-Webserver TCP 443 ALLOW; DMZ-Webserver → Interner DB-Server TCP 5432 ALLOW; DMZ → Internes LAN ANY DENY.',
    examTrap:
      'Die Datenbank mit Kundendaten steht NICHT in der DMZ, sondern im internen LAN (oder eigener Backend-Zone)! Nur der Webserver/Reverse Proxy steht in der DMZ.',
    relatedIds: ['lex_vpn_ipsec_wireguard', 'lex_nat_pat', 'lex_reverse_proxy_lb'],
  },
  {
    id: 'lex_vpn_ipsec_wireguard',
    term: 'VPN: Site-to-Site vs. End-to-Site, IPsec & WireGuard',
    aliases: ['Tunnelmodus', 'Transportmodus', 'ESP', 'IKEv2', 'OpenVPN', 'Split Tunneling'],
    letter: 'V',
    category: 'security_dsgvo',
    examParts: ['AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 9', 'LF 11'],
    shortDef: 'Verschlüsselter Netzwerktunnel über unsichere öffentliche Netze zur Anbindung von Standorten (Site-to-Site) oder Homeoffice-Clients (End-to-Site).',
    deepDive:
      'Ein VPN kapselt und verschlüsselt interne Pakete für den Transport durch das Internet. Site-to-Site verbindet zwei Standorte dauerhaft über ihre Gateways/Firewalls. End-to-Site (Remote Access / Roadwarrior) verbindet einzelne mobile Mitarbeiter mit dem Firmennetz. Bei IPsec (Layer 3) unterscheidet man den Tunnelmodus (gesamtes Original-IP-Paket inkl. Header wird verschlüsselt & neu gekapselt — Standard für Gateways) vom Transportmodus (nur Nutzdaten verschlüsselt, Original-IP sichtbar). ESP (Encapsulating Security Payload) liefert Verschlüsselung + Integrität; IKEv2 (UDP 500/4500) handelt die Schlüssel aus. Moderne Alternativen: WireGuard (UDP 51820, extrem schlank & schnell im Kernel) und SSL/TLS-VPN (OpenVPN, TCP/UDP 443, durchdringt strenge Hotel-Firewalls).',
    formulaOrSyntax:
      'IPsec: IKEv2 (UDP 500 / NAT-T UDP 4500) + ESP (IP-Protokoll 50)\nWireGuard: UDP 51820 (ChaCha20 + Curve25519)\nFull Tunneling: ALLER Traffic durch Firma (sicherer, mehr Last)\nSplit Tunneling: Nur Firmennetz durch Tunnel, Internet direkt (Risiko ohne Schutz)',
    workedExample:
      'Zentrale Oldenburg (10.10.0.0/16) ↔ Filiale Bremen (10.20.0.0/16): Site-to-Site IPsec-Tunnelmodus mit IKEv2 + Zertifikaten (nie nur kurzes PSK!).',
    examTrap:
      'Site-to-Site VPN funktioniert NICHT sauber, wenn beide Standorte denselben privaten IP-Adressbereich nutzen (z. B. beide 192.168.1.0/24 → IP-Kollision)!',
    relatedIds: ['lex_firewall_dmz', 'lex_kryptografie_verfahren', 'lex_ipv4_cidr'],
  },
  {
    id: 'lex_8021x_nac',
    term: 'IEEE 802.1X, RADIUS & NAC (Netzwerkzugangskontrolle)',
    aliases: ['Supplicant', 'Authenticator', 'Authentication Server', 'EAP-TLS', 'Port Security'],
    letter: '0–9',
    category: 'security_dsgvo',
    examParts: ['AP2-T2'],
    lernfelder: ['LF 9', 'LF 11'],
    shortDef: 'Standardisierte Authentifizierung an LAN-Switchports und im Enterprise-WLAN, bevor ein Gerät überhaupt eine IP-Adresse oder Netzzugang erhält.',
    deepDive:
      'Mit IEEE 802.1X verhindert man, dass Unbefugte an einer freien Netzwerkdose (z. B. im Konferenzraum) einfach ihren Laptop einstecken und ins Firmennetz gelangen. Drei Rollen arbeiten zusammen: 1) Supplicant (Endgerät mit Zertifikat/Zugangsdaten), 2) Authenticator (Switch oder Access Point — blockiert den Port bis zur Freigabe), 3) Authentication Server (RADIUS-Server, z. B. Windows NPS oder FreeRADIUS, prüft gegen AD/CA). Bei erfolgreicher Prüfung (am sichersten per EAP-TLS mit Geräte-/Nutzerzertifikat) schaltet der Switch den Port frei und weist dynamisch das passende VLAN zu (unbekannte Geräte landen z. B. im isolierten Gäste- oder Quarantäne-VLAN).',
    formulaOrSyntax:
      'Supplicant (Client) ──EAPoL──► Authenticator (Switch/AP) ──RADIUS (UDP 1812)──► Authentication Server (AD/CA)',
    workedExample:
      'Ein firmeneigenes Notebook steckt an Dose 14 → Zertifikat gültig → Switch schaltet Port automatisch in VLAN 10 (Mitarbeiter). Ein Gast-Laptop ohne Zertifikat landet automatisch in VLAN 50 (Gast-Internet).',
    examTrap:
      'Im Gegensatz zu statischer MAC-Port-Security (leicht zu spoofen!) ist 802.1X mit EAP-TLS kryptografisch fälschungssicher.',
    relatedIds: ['lex_wlan_standards', 'lex_pki_zertifikate', 'lex_vlan_8021q'],
  },
  {
    id: 'lex_bsi_grundschutz',
    term: 'BSI IT-Grundschutz, Schutzbedarf & Risikoanalyse',
    aliases: ['BSI-Standard 200-1', '200-2', '200-3', 'ISMS', 'Maximumprinzip', 'Kumulationseffekt', 'Verteilungseffekt'],
    letter: 'B',
    category: 'security_dsgvo',
    examParts: ['AP1', 'AP2-T2'],
    lernfelder: ['LF 4', 'LF 11'],
    shortDef: 'Methodik des Bundesamts für Sicherheit in der Informationstechnik zum Aufbau eines ISMS und zur systematischen Schutzbedarfsfeststellung.',
    deepDive:
      'Der BSI IT-Grundschutz (Standards 200-1 ISMS, 200-2 Methodik, 200-3 Risikoanalyse, 200-4 BCM) klassifiziert Geschäftsprozesse, Anwendungen und IT-Systeme in drei Schutzbedarfskategorien: Normal (begrenzte, überschaubare Schäden), Hoch (beträchtliche Schäden) und Sehr hoch (existenzbedrohende Schäden / Gefahr für Leib und Leben). Bei der Vererbung von Anwendungen auf Server/Netze gelten drei berühmte Prüfungsprinzipien: 1) Maximumprinzip: Ein Server erbt stets den HÖCHSTEN Schutzbedarf aller darauf laufenden Anwendungen. 2) Kumulationseffekt: Mehrere „normale“ Anwendungen auf demselben Host können sich in der Summe zu „hoch“ aufschaukeln. 3) Verteilungseffekt: Wird eine kritische Anwendung redundant auf mehrere Systeme verteilt, kann der Verfügbarkeitsbedarf pro Einzelsystem sinken.',
    formulaOrSyntax:
      'Schutzbedarfskategorien: Normal · Hoch · Sehr hoch (jeweils für C, I und A getrennt!)\nMaximumprinzip: Server-Bedarf = max(App₁, App₂, …)\nRisiko = Eintrittswahrscheinlichkeit × Schadensausmaß\nRisikostrategien: Vermeiden · Vermindern · Übertragen (Versicherung) · Akzeptieren',
    workedExample:
      'Auf einem VM-Host laufen Intranet (C: normal), Buchhaltung (C: hoch) und Lohnabrechnung (C: sehr hoch) → Nach dem Maximumprinzip hat der VM-Host den Schutzbedarf „sehr hoch“ für Vertraulichkeit!',
    examTrap:
      'Bei „hohem“ oder „sehr hohem“ Schutzbedarf reicht der Standard-Grundschutz-Baustein allein oft nicht — dann fordert das BSI eine ergänzende Risikoanalyse (BSI 200-3)!',
    relatedIds: ['lex_schutzziele_cia', 'lex_dsgvo_grundlagen', 'lex_backup_32110'],
  },
  {
    id: 'lex_dsgvo_grundlagen',
    term: 'DSGVO (Art. 5, 6, 15–20, 28, 32, 33 & BDSG)',
    aliases: ['Datenschutz', 'AV-Vertrag', 'TOM', 'Datenschutzbeauftragter', 'Meldepflicht 72h', 'Privacy by Design'],
    letter: 'D',
    category: 'security_dsgvo',
    examParts: ['AP1', 'AP2-T2', 'WiSo'],
    lernfelder: ['LF 4', 'LF 11'],
    shortDef: 'EU-Datenschutz-Grundverordnung zum Schutz personenbezogener Daten — Kernpflichtwissen in AP1, AP2 und WiSo.',
    deepDive:
      'Personenbezogene Daten sind alle Informationen, die eine natürliche Person identifizieren (Name, E-Mail, Personalnummer, IP-Adresse, Kennzeichen). Verarbeitung ist grundsätzlich verboten, außer es liegt eine Rechtsgrundlage nach Art. 6 vor (Einwilligung, Vertragserfüllung, rechtliche Pflicht, berechtigtes Interesse). Kernartikel für die IHK-Prüfung: Art. 5 (Grundsätze: Rechtmäßigkeit, Zweckbindung, Datenminimierung, Richtigkeit, Speicherbegrenzung, Integrität/Vertraulichkeit, Rechenschaftspflicht), Art. 15–20 (Betroffenenrechte: Auskunft, Berichtigung, Löschung/„Recht auf Vergessenwerden“, Datenübertragbarkeit), Art. 25 (Privacy by Design & Default), Art. 28 (Auftragsverarbeitungsvertrag / AVV bei Cloud/externer IT), Art. 30 (Verzeichnis von Verarbeitungstätigkeiten), Art. 32 (TOMs: technische und organisatorische Maßnahmen) und Art. 33 (Meldung von Datenschutzpannen an die Aufsichtsbehörde binnen 72 Stunden!). Nach § 38 BDSG ist ein Datenschutzbeauftragter ab 20 Personen Pflicht, die ständig automatisiert personenbezogene Daten verarbeiten.',
    formulaOrSyntax:
      'Art. 5:  Grundsätze (Zweckbindung, Datenminimierung, Speicherbegrenzung…)\nArt. 28: AV-Vertrag (zwingend bei Cloud, SaaS, externem Rechenzentrum/Support)\nArt. 32: TOMs (Zutritts-, Zugangs-, Zugriffs-, Weitergabekontrolle, Pseudonymisierung)\nArt. 33: 72-Stunden-Meldepflicht bei Datenpanne an Aufsichtsbehörde\n§ 38 BDSG: Betrieblicher DSB ab 20 regelmäßig datenverarbeitenden Mitarbeitern',
    workedExample:
      'Ein unverschlüsseltes Firmen-Notebook mit Kundendaten wird im Zug gestohlen → Risiko für Betroffene → innerhalb von 72 Stunden Meldung an den Landesdatenschutzbeauftragten (Niedersachsen: LfD) + Information der Betroffenen (Art. 34). Wäre BitLocker aktiv gewesen, entfällt das Risiko in der Regel!',
    examTrap:
      'Verwechsle niemals Pseudonymisierung (Zuordnung über getrennte Tabelle noch möglich → bleibt DSGVO-relevant!) mit Anonymisierung (Rückschluss unmöglich → fällt aus der DSGVO heraus!).',
    relatedIds: ['lex_bsi_grundschutz', 'lex_cloud_service_modelle', 'lex_schutzziele_cia'],
  },
  {
    id: 'lex_owasp_websecurity',
    term: 'OWASP Top 10: SQL-Injection, XSS, CSRF & Broken Access Control',
    aliases: ['SQLi', 'Cross-Site Scripting', 'Prepared Statements', 'Output Escaping', 'CSP', 'SameSite'],
    letter: 'O',
    category: 'security_dsgvo',
    examParts: ['AP2-T2'],
    lernfelder: ['LF 5', 'LF 8', 'LF 11'],
    shortDef: 'Die wichtigsten Sicherheitslücken in Webanwendungen und ihre zwingenden technischen Gegenmaßnahmen.',
    deepDive:
      '1) SQL-Injection (SQLi): Ungefilterte Nutzereingaben werden direkt in einen SQL-String konkateniert (z. B. `\' OR 1=1 --`) und verändern die Abfragelogik. Einzige sichere Standardabwehr: Prepared Statements (parametrisierte Abfragen), weil SQL-Code und Nutzdaten strikt getrennt werden! 2) Cross-Site Scripting (XSS — Stored, Reflected, DOM): Angreifer schleust JavaScript (`<script>...`) ein, das im Browser des Opfers läuft (Session-Cookie-Diebstahl). Abwehr: kontextgerechtes Output-Escaping (`htmlspecialchars`, `textContent` statt `innerHTML`), Content Security Policy (CSP) und `HttpOnly`-Cookies. 3) CSRF (Cross-Site Request Forgery): Fremde Website löst im Namen eines eingeloggten Nutzers Aktionen aus. Abwehr: Anti-CSRF-Token + `SameSite=Strict/Lax`-Cookie. 4) Broken Access Control: Nutzer ändert ID in der URL (`/rechnung?id=42`) und sieht fremde Daten — Abwehr: serverseitige Autorisierungsprüfung bei jedem Request!',
    formulaOrSyntax:
      'SQLi  → Prepared Statements (z. B. PDO prepare/execute) + Least-Privilege DB-User\nXSS   → Output-Escaping + textContent + CSP + Cookie-Flag HttpOnly\nCSRF  → CSRF-Token + Cookie-Flag SameSite=Lax/Strict\nCookies sicher: Secure; HttpOnly; SameSite=Lax',
    workedExample:
      'Unsicher: `"SELECT * FROM users WHERE name = \'" + input + "\'"`\nSicher:   `$stmt = $pdo->prepare("SELECT * FROM users WHERE name = ?"); $stmt->execute([$input]);`',
    examTrap:
      'Clientseitige Validierung (JavaScript/HTML `required`) ist NUR Benutzerkomfort — NIEMALS Sicherheit, da jeder Angreifer sie per curl/DevTools umgehen kann!',
    relatedIds: ['lex_sql_komplett', 'lex_http_rest_api', 'lex_schutzziele_cia'],
  },
  {
    id: 'lex_email_security',
    term: 'E-Mail-Sicherheit: SPF, DKIM, DMARC, S/MIME & PGP',
    aliases: ['Phishing', 'Spoofing', 'DNS TXT', 'Ende-zu-Ende-Verschlüsselung', 'STARTTLS'],
    letter: 'E',
    category: 'security_dsgvo',
    examParts: ['AP2-T2'],
    lernfelder: ['LF 4', 'LF 9', 'LF 11'],
    shortDef: 'Schutz vor gefälschten Absenderadressen (E-Mail-Spoofing/Phishing) per DNS-Einträgen sowie Transport- vs. Ende-zu-Ende-Verschlüsselung.',
    deepDive:
      'SMTP prüft Absenderadressen von Haus aus nicht. Drei DNS-TXT-Mechanismen schützen Domänen: 1) SPF (Sender Policy Framework): Liste aller autorisierten IP-Adressen/Mailserver, die für eine Domain senden dürfen. 2) DKIM (DomainKeys Identified Mail): Der sendende Mailserver signiert jede E-Mail kryptografisch mit seinem Private Key; der Empfänger prüft die Signatur über den Public Key im DNS (sichert Integrität). 3) DMARC: Richtlinie im DNS, was bei fehlgeschlagenem SPF/DKIM passieren soll (`p=none`, `p=quarantine` → Spam, `p=reject` → abweisen) inkl. Reporting. Für vertrauliche Inhalte unterscheidet man Transportverschlüsselung (STARTTLS zwischen Servern — Mail liegt auf Servern im Klartext) von Ende-zu-Ende-Verschlüsselung (S/MIME mit X.509-CA-Zertifikaten oder OpenPGP mit Web of Trust).',
    formulaOrSyntax:
      'SPF   (DNS TXT): Welche Server-IPs dürfen für meine Domain senden?\nDKIM  (DNS TXT): Kryptografische Signatur der Mail (Public Key im DNS)\nDMARC (DNS TXT): Regel bei Fehler (p=none | quarantine | reject) + Alignment\nTransport: STARTTLS | Ende-zu-Ende: S/MIME (PKI/CA) oder PGP',
    workedExample:
      'SPF-Eintrag: `v=spf1 mx ip4:203.0.113.10 -all` (`-all` = Hard Fail: alle anderen Absender-IPs ablehnen).',
    examTrap:
      'SPF, DKIM und DMARC verschlüsseln den E-Mail-Inhalt NICHT — sie verhindern ausschließlich Absenderfälschung (Spoofing) und sichern Authentizität/Integrität!',
    relatedIds: ['lex_dns_records', 'lex_pki_zertifikate', 'lex_kryptografie_verfahren'],
  },
];
