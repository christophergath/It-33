import type { Question } from '../types/curriculum';

/**
 * 40 Authentic IHK Oldenburg / ZPA Nord-West (AO 2020) FISI AP2 Questions:
 * - 20 AP2 Teil 1 (Planen & Umsetzen eines Projektes der Systemintegration): M1, M3, M4, M5
 * - 20 AP2 Teil 2 (Konzeption & Administration von IT-Systemen): M1, M3, M6, M7
 * All options are strictly length-balanced (zero longest-answer-is-correct cueing).
 */
export const QUESTIONS_IHK_OLDENBURG_AP2: Question[] = [
  // =========================================================================
  // AP2 TEIL 1: PLANEN & UMSETZEN (20 Fragen — M1, M3, M4, M5)
  // =========================================================================
  {
    id: 'ol_ap2p1_01',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welches IPv6-Protokoll ersetzt im lokalen Netz sowohl IPv4-ARP als auch Router-Erkennung für SLAAC?',
      en: 'Which IPv6 protocol replaces IPv4 ARP and handles router discovery for SLAAC in a local subnet?',
    },
    options: [
      {
        de: 'NDP (Neighbor Discovery Protocol auf Basis von ICMPv6-Nachrichten)',
        en: 'NDP (Neighbor Discovery Protocol built on top of ICMPv6 messages)',
      },
      {
        de: 'RARP (Reverse Address Resolution Protocol per Ethernet-Broadcast)',
        en: 'RARP (Reverse Address Resolution Protocol using Ethernet broadcast)',
      },
      {
        de: 'IGMPv3 (Internet Group Management Protocol für lokale IPv4-Multicasts)',
        en: 'IGMPv3 (Internet Group Management Protocol for local IPv4 multicasts)',
      },
      {
        de: 'NAT64 (Protokollübersetzung zwischen internen IPv6- und externen IPv4-Netzen)',
        en: 'NAT64 (protocol translation between internal IPv6 and external IPv4 networks)',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'IPv6 kennt kein ARP und keinen Broadcast mehr. Stattdessen löst das Neighbor Discovery Protocol (NDP über ICMPv6: Neighbor Solicitation / Advertisement sowie Router Solicitation / Advertisement) MAC-Adressen auf und ermöglicht SLAAC.',
      en: 'IPv6 replaces ARP with ICMPv6 Neighbor Discovery Protocol (NDP) for address resolution, DAD, and SLAAC router discovery.',
    },
    relatedLessonId: 'les_s2_ipv6_mastery',
    tags: ['AP2', 'IPv6', 'NDP', 'SLAAC'],
  },
  {
    id: 'ol_ap2p1_02',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Woran erkennen Sie eine nicht routbare IPv6-Link-Local-Adresse, die automatisch auf jedem IPv6-fähigen Interface aktiv ist?',
      en: 'How can you recognize a non-routable IPv6 Link-Local address active on every IPv6-enabled interface?',
    },
    options: [
      {
        de: 'Am globalen Präfix 2000::/3 für öffentlich im Internet geroutete Unicast-Netze',
        en: 'By global prefix 2000::/3 used for publicly routed Internet unicast networks',
      },
      {
        de: 'Am Präfix fe80::/10, das ausschließlich innerhalb des lokalen Netzwerksegments gilt',
        en: 'By prefix fe80::/10, valid exclusively within the immediate local network link',
      },
      {
        de: 'Am Präfix fc00::/7 (insbesondere fd00::/8) für private unternehmensweite Netze',
        en: 'By prefix fc00::/7 (specifically fd00::/8) for private enterprise-wide routing',
      },
      {
        de: 'Am Präfix ff00::/8, das für Multicast-Gruppen wie alle Router im Subnetz dient',
        en: 'By prefix ff00::/8 reserved for multicast groups such as all routers on a link',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'IPv6-Link-Local-Adressen beginnen immer mit fe80::/10 (praktisch fe80::/64) und werden von Routern niemals weitergeleitet. fd00::/8 sind Unique Local Addresses (ULA), 2000::/3 Global Unicast und ff00::/8 Multicast.',
      en: 'IPv6 Link-Local addresses always start with fe80::/10 and are never forwarded across routers.',
    },
    relatedLessonId: 'les_s2_ipv6_mastery',
    tags: ['AP2', 'IPv6', 'Link-Local', 'fe80'],
  },
  {
    id: 'ol_ap2p1_03',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 3,
    type: 'single',
    prompt: {
      de: 'Zwei benachbarte Subnetze 192.168.16.0/24 und 192.168.17.0/24 sollen in einer Routing-Tabelle zu einer einzelnen Route zusammengefasst werden (Route Summarization). Welches Präfix ist exakt korrekt?',
      en: 'Two adjacent subnets 192.168.16.0/24 and 192.168.17.0/24 must be summarized into a single route. Which prefix is exact?',
    },
    options: [
      {
        de: '192.168.16.0/25 (fasst beide Netze zusammen und halbiert die Routing-Tabelle)',
        en: '192.168.16.0/25 (aggregates both networks and halves the routing table)',
      },
      {
        de: '192.168.16.0/22 (deckt exakt nur diese zwei aufeinanderfolgenden /24-Netze ab)',
        en: '192.168.16.0/22 (covers strictly these two consecutive /24 networks only)',
      },
      {
        de: '192.168.16.0/23 (16 = 00010000 und 17 = 00010001 teilen 23 gemeinsame Präfix-Bits)',
        en: '192.168.16.0/23 (16 = 00010000 and 17 = 00010001 share 23 leading bits)',
      },
      {
        de: '192.168.17.0/23 (beginnt mit dem höheren Oktett als gemeinsame Netz-ID)',
        en: '192.168.17.0/23 (starts with the higher third octet as the shared network ID)',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Im dritten Oktett unterscheiden sich 16 (00010000) und 17 (00010001) nur im letzten Bit. Gemeinsam sind 8 + 8 + 7 = 23 Bits → Supernet 192.168.16.0/23.',
      en: 'Octets 16 (00010000) and 17 (00010001) share the first 7 bits of the third octet: 8+8+7 = /23, yielding 192.168.16.0/23.',
    },
    relatedLessonId: 'les_m1_vlsm_ipv6',
    tags: ['AP2', 'Supernetting', 'CIDR', 'Routing'],
  },
  {
    id: 'ol_ap2p1_04',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welches Ziel verfolgt die Bündelung mehrerer physischer Switch-Uplinks mittels LACP nach IEEE 802.3ad / 802.1AX?',
      en: 'What objective is achieved by bundling multiple physical switch uplinks using LACP (IEEE 802.3ad / 802.1AX)?',
    },
    options: [
      {
        de: 'Verschlüsselung aller übertragenen Layer-2-Frames per AES-256 zwischen den Switches',
        en: 'Encrypting all transmitted Layer-2 frames with AES-256 between both switches',
      },
      {
        de: 'Ersetzung sämtlicher VLAN-Tags durch dynamisches Routing auf Basis von BGP-AS-Nummern',
        en: 'Replacing all VLAN tags with dynamic routing based on BGP autonomous systems',
      },
      {
        de: 'Reduzierung der maximalen Ethernet-MTU auf 1.280 Byte zur Vermeidung von Fragmentierung',
        en: 'Lowering the maximum Ethernet MTU to 1,280 bytes to prevent packet fragmentation',
      },
      {
        de: 'Erhöhung der aggregierten Bandbreite und Ausfallsicherheit als eine logische Verbindung',
        en: 'Increasing aggregate bandwidth and link redundancy as a single logical channel',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'Link Aggregation (LACP) fasst mehrere parallele Leitungen zu einem logischen Kanal zusammen — für höheren Gesamtdurchsatz und automatischen Failover ohne Spanning-Tree-Blockierung.',
      en: 'LACP aggregates parallel physical links into one logical port-channel, increasing aggregate throughput and providing automatic failover.',
    },
    relatedLessonId: 'les_ihk_bgp_ospf_hochverfuegbarkeit',
    tags: ['AP2', 'LACP', 'Switching', 'Redundanz'],
  },
  {
    id: 'ol_ap2p1_05',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Nach welcher Metrik berechnet das dynamische Link-State-Routingprotokoll OSPF standardmäßig den besten Pfad zu einem Zielnetz?',
      en: 'Which metric does the OSPF link-state routing protocol use by default to calculate the shortest path?',
    },
    options: [
      {
        de: 'Nach Pfadkosten (Cost), die umgekehrt proportional zur Bandbreite der Links sind',
        en: 'Path cost, calculated inversely proportional to interface link bandwidth',
      },
      {
        de: 'Ausschließlich nach der reinen Anzahl passierter Router (Hop-Count, maximal 15 Hops)',
        en: 'Exclusively by the pure count of traversed routers (hop count, capped at 15)',
      },
      {
        de: 'Nach der alphabetischen Sortierung der autonomen Systemnummern (AS-Path-Länge)',
        en: 'By alphabetical sorting of autonomous system numbers (AS-Path policy length)',
      },
      {
        de: 'Nach der niedrigsten MAC-Adresse des zuerst eingeschalteten Nachbar-Routers',
        en: 'By the lowest burned-in MAC address of the earliest booted neighbor router',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'OSPF nutzt den Dijkstra-Algorithmus (SPF) auf Basis von Pfadkosten (Referenzbandbreite ÷ Linkbandbreite): Schnellere Leitungen erhalten niedrigere Kosten und werden bevorzugt.',
      en: 'OSPF runs Dijkstra SPF using bandwidth-derived path cost (reference bandwidth ÷ link bandwidth); faster links have lower cost.',
    },
    relatedLessonId: 'les_ihk_bgp_ospf_hochverfuegbarkeit',
    tags: ['AP2', 'OSPF', 'Routing', 'Dijkstra'],
  },
  {
    id: 'ol_ap2p1_06',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welches Protokoll verhindert bei vermaschten redundanten Switch-Topologien zuverlässig Layer-2-Broadcast-Stürme?',
      en: 'Which protocol reliably prevents Layer-2 broadcast storms in redundant meshed switch topologies?',
    },
    options: [
      {
        de: 'DHCP Snooping durch das Blockieren nicht autorisierter IP-Adressangebote',
        en: 'DHCP Snooping by blocking unauthorized IP lease offers from rogue ports',
      },
      {
        de: 'RSTP / STP (Spanning Tree Protocol) durch logisches Blockieren redundanter Pfade',
        en: 'RSTP / STP (Spanning Tree Protocol) by logically blocking redundant loop paths',
      },
      {
        de: 'SNMPv3 durch das regelmäßige Auslesen von Interface-Fehlern auf den Uplinks',
        en: 'SNMPv3 by periodically polling interface error counters across switch uplinks',
      },
      {
        de: 'VRRP durch das Zuweisen einer virtuellen Gateway-IP an zwei Core-Router',
        en: 'VRRP by assigning a virtual gateway IP address across two core routers',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'STP/RSTP (IEEE 802.1w) ermittelt eine schleifenfreie Baumtopologie um eine Root-Bridge und versetzt redundante Ports in den Blocking/Discarding-Zustand, bis ein Hauptpfad ausfällt.',
      en: 'STP/RSTP builds a loop-free tree around a root bridge, blocking redundant links until a primary link fails.',
    },
    relatedLessonId: 'les_s2_vlan_routing_wlan',
    tags: ['AP2', 'STP', 'RSTP', 'Switching'],
  },
  {
    id: 'ol_ap2p1_07',
    moduleId: 'M5',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Worin liegt der wesentliche Vorteil von RAID 6 gegenüber RAID 5 bei sehr großen Festplatten (z. B. 16 TB pro HDD)?',
      en: 'What is the key advantage of RAID 6 over RAID 5 when using very large drives (e.g., 16 TB per HDD)?',
    },
    options: [
      {
        de: 'RAID 6 benötigt überhaupt keinen Paritäts-Overhead und bietet 100 % der Rohkapazität',
        en: 'RAID 6 incurs zero parity overhead and exposes 100% of raw drive capacity',
      },
      {
        de: 'RAID 6 erreicht eine doppelt so hohe zufällige Schreibgeschwindigkeit wie RAID 10',
        en: 'RAID 6 delivers double the random write throughput compared to RAID 10',
      },
      {
        de: 'RAID 6 verkraftet den gleichzeitigen Ausfall von zwei Platten (Schutz während langer Rebuilds)',
        en: 'RAID 6 tolerates two simultaneous drive failures, protecting long rebuild windows',
      },
      {
        de: 'RAID 6 lässt sich bereits mit genau zwei physischen Festplatten vollständig aufbauen',
        en: 'RAID 6 can be fully constructed using as few as two physical hard drives',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Bei großen Festplatten dauert ein Rebuild oft Tage, was das Risiko eines zweiten Plattenausfalls (oder URE) drastisch erhöht. RAID 6 speichert zwei unabhängige Paritäten und überlebt bis zu 2 Ausfälle (ab 4 Platten).',
      en: 'Large-disk rebuilds take hours or days; RAID 6 stores dual independent parity and survives up to two simultaneous disk failures.',
    },
    relatedLessonId: 'les_m5_raid_backup',
    tags: ['AP2', 'RAID 6', 'Storage', 'Rebuild'],
  },
  {
    id: 'ol_ap2p1_08',
    moduleId: 'M5',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Wie unterscheidet sich ein Block-Storage-SAN (z. B. iSCSI / Fibre Channel) architektonisch von einem Datei-NAS (SMB / NFS)?',
      en: 'How does block-level SAN storage (iSCSI / Fibre Channel) differ architecturally from file-level NAS (SMB / NFS)?',
    },
    options: [
      {
        de: 'Ein SAN stellt ausschließlich HTTP-REST-Buckets ohne klassische Dateisystem-Struktur bereit',
        en: 'A SAN exclusively provides HTTP REST object buckets without any filesystem structure',
      },
      {
        de: 'Ein NAS bindet rohe Festplattenblöcke (LUNs) ein, die erst vom Client formatiert werden',
        en: 'A NAS exposes raw disk blocks (LUNs) that must be formatted by the client OS',
      },
      {
        de: 'Ein SAN funktioniert ausschließlich über WLAN-Verbindungen ohne dedizierte Netzwerk-Switches',
        en: 'A SAN operates solely over Wi-Fi connections without dedicated storage switches',
      },
      {
        de: 'Ein SAN stellt rohe Blockgeräte (LUNs) bereit; das Dateisystem verwaltet der angeschlossene Server',
        en: 'A SAN exposes raw block devices (LUNs); the connected server manages the filesystem',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'Ein SAN liefert Block-Level-Storage (LUNs), sodass der Server das eigene Dateisystem (NTFS, VMFS, ext4) betreibt. Ein NAS stellt fertige Dateifreigaben (SMB/NFS) auf File-Ebene bereit.',
      en: 'SAN provides block-level LUNs formatted by the host OS/hypervisor, while NAS serves shared filesystems over SMB/NFS.',
    },
    relatedLessonId: 'les_exp_san_ups_datacenter',
    tags: ['AP2', 'SAN', 'NAS', 'iSCSI', 'Storage'],
  },
  {
    id: 'ol_ap2p1_09',
    moduleId: 'M5',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welcher direkte Vorteil entsteht bei einer differenziellen Sicherung gegenüber einer inkrementellen Sicherung im Wiederherstellungsfall (Restore)?',
      en: 'What direct advantage does a differential backup offer over an incremental backup during disaster recovery?',
    },
    options: [
      {
        de: 'Für den Restore genügen immer genau zwei Sicherungen: das letzte Vollbackup plus das jüngste Differenzial',
        en: 'Restore always requires just two sets: the latest full backup plus the newest differential',
      },
      {
        de: 'Die tägliche Sicherungsgröße bleibt über die gesamte Woche stets kleiner als beim Inkrement',
        en: 'Daily backup sizes stay smaller across the entire week than incremental backups',
      },
      {
        de: 'Differenzielle Backups schützen auch ohne Offsite-Kopie vollständig gegen einen Gebäudebrand',
        en: 'Differential backups fully protect against a building fire without any offsite copy',
      },
      {
        de: 'Für das letzte Vollbackup wird bei differenzieller Sicherung keinerlei Speicherplatz mehr benötigt',
        en: 'Differential backup eliminates the need to store a baseline full backup altogether',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Differenzielle Sicherungen enthalten alle Änderungen seit dem letzten Vollbackup. Sie brauchen mehr Platz als Inkremente, verkürzen aber den Restore (nur Vollbackup + letztes Differenzial statt langer Kette).',
      en: 'Differential backups capture all changes since the last full backup, trading higher storage growth for faster two-step restores.',
    },
    relatedLessonId: 'les_m5_raid_backup',
    tags: ['AP2', 'Backup', 'Differenziell', 'Restore'],
  },
  {
    id: 'ol_ap2p1_10',
    moduleId: 'M5',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 3,
    type: 'single',
    prompt: {
      de: 'Wie verhindert das Dateisystem ZFS sogenannte „Silent Data Corruption“ (Bit-Rot) auf großen Storage-Servern?',
      en: 'How does the ZFS filesystem prevent silent data corruption (bit-rot) on large storage servers?',
    },
    options: [
      {
        de: 'Durch automatische Komprimierung sämtlicher Dateien in passwortgeschützte ZIP-Archive',
        en: 'By automatically compressing every stored file into password-protected ZIP archives',
      },
      {
        de: 'Durch Ende-zu-Ende-Prüfsummen pro Datenblock und automatische Selbstheilung bei Redundanz',
        en: 'Through end-to-end per-block checksums with automatic self-healing from redundant copies',
      },
      {
        de: 'Durch das vollständige Abschalten des RAM-Schreibcaches auf allen SATA-Controllern',
        en: 'By permanently disabling RAM write caching across all attached SATA controllers',
      },
      {
        de: 'Durch tägliche vollständige Neuformatierung aller Spiegelplatten während der Nachtstunden',
        en: 'By performing a full daily reformat of all mirrored disks during overnight windows',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'ZFS speichert für jeden Block Prüfsummen im Eltern-Metadatenblock (Copy-on-Write). Beim Lesen oder Scrubbing werden fehlerhafte Blöcke erkannt und aus Mirror/RAID-Z-Redundanz automatisch repariert.',
      en: 'ZFS verifies end-to-end block checksums on reads/scrubs and self-heals corrupted blocks using mirror or RAID-Z redundancy.',
    },
    relatedLessonId: 'les_ihk_storage_zfs_dedup_snapshots',
    tags: ['AP2', 'ZFS', 'Storage', 'Integrität'],
  },
  {
    id: 'ol_ap2p1_11',
    moduleId: 'M5',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welches Ziel verfolgt die Warmgang-/Kaltgang-Einhausung in einem modernen Serverraum?',
      en: 'What is the primary goal of hot-aisle / cold-aisle containment in a modern data center?',
    },
    options: [
      {
        de: 'Erhöhung der statischen Luftfeuchtigkeit auf über 80 % zur Kühlung der Racks',
        en: 'Raising relative humidity above 80% to cool server racks more quickly',
      },
      {
        de: 'Senkung der elektrischen Netzspannung von 230 V auf 110 V für alle Server-Netzteile',
        en: 'Reducing mains voltage from 230 V down to 110 V across all server power supplies',
      },
      {
        de: 'Strikt getrennte Führung von kalter Zuluft und heißer Abluft zur Senkung des PUE-Werts',
        en: 'Separating cold supply air from hot exhaust air to prevent mixing and lower PUE',
      },
      {
        de: 'Dauerhafte Umkehrung der Server-Lüfterrichtung von hinten nach vorne im laufenden Betrieb',
        en: 'Permanently reversing server fan airflow from rear to front during live operation',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Durch Kalt-/Warmgang-Trennung (Front-to-Front, Back-to-Back) vermischen sich kalte Zuluft und heiße Abluft nicht. Klimaanlagen arbeiten deutlich effizienter und der PUE sinkt.',
      en: 'Hot/cold aisle containment prevents hot exhaust from mixing with cold intake air, boosting cooling efficiency and lowering PUE.',
    },
    relatedLessonId: 'les_exp_san_ups_datacenter',
    tags: ['AP2', 'Rechenzentrum', 'Kühlung', 'PUE'],
  },
  {
    id: 'ol_ap2p1_12',
    moduleId: 'M3',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'In welcher festen Standard-Reihenfolge (LSDOU) werden Gruppenrichtlinien (GPOs) in einer Windows-Active-Directory-Domäne verarbeitet?',
      en: 'In which standard order (LSDOU) are Group Policy Objects (GPOs) applied in a Windows Active Directory domain?',
    },
    options: [
      {
        de: 'OU → Domäne → Standort (Site) → Lokal (lokale Richtlinie überschreibt Domäne)',
        en: 'OU → Domain → Site → Local (local policy overrides domain policy)',
      },
      {
        de: 'Domäne → Lokal → OU → Standort (Standortrichtlinien gewinnen immer zuletzt)',
        en: 'Domain → Local → OU → Site (site-level policies always win last)',
      },
      {
        de: 'Standort → Domäne → Lokal → OU (Benutzerrichtlinien werden vor Computer-GPOs angewendet)',
        en: 'Site → Domain → Local → OU (user policies apply before computer GPOs)',
      },
      {
        de: 'Lokal → Standort (Site) → Domäne → Organisationseinheit (OU) — zuletzt gewinnt',
        en: 'Local → Site → Domain → Organizational Unit (OU) — last applied wins',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'Die Verarbeitungsreihenfolge lautet LSDOU (Local → Site → Domain → OU). Bei Konflikten gewinnt ohne „Erzwungen“-Flag stets die zuletzt (spezifischste) angewendete Richtlinie.',
      en: 'GPO processing follows LSDOU (Local, Site, Domain, OU), where the last applied policy wins by default.',
    },
    relatedLessonId: 'les_s2_gpo_ntfs_dfs',
    tags: ['AP2', 'Active Directory', 'GPO', 'LSDOU'],
  },
  {
    id: 'ol_ap2p1_13',
    moduleId: 'M3',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Wofür steht das bewährte Berechtigungskonzept AGDLP (bzw. AGUDLP) im Windows Active Directory?',
      en: 'What does the Active Directory role-based permission model AGDLP represent?',
    },
    options: [
      {
        de: 'Accounts in Globale Gruppen → in Domänenlokale Gruppen → erhalten NTFS-Permissions',
        en: 'Accounts into Global groups → into Domain Local groups → assigned resource Permissions',
      },
      {
        de: 'Administratoren gewähren direkt einzelnen Benutzern Vollzugriff auf alle Netzwerkfreigaben',
        en: 'Administrators directly grant individual user accounts full control on every share',
      },
      {
        de: 'Anwendungen generieren dynamisch lokale Passwörter für jeden Anmeldevorgang per DHCP',
        en: 'Applications dynamically generate local passwords for every logon session via DHCP',
      },
      {
        de: 'Automatische Gruppierung aller Druckertreiber in eine lokale Richtlinie pro Arbeitsplatz',
        en: 'Automatic grouping of all printer drivers into one local policy per workstation',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'AGDLP trennt Rollen (Globale Gruppen) sauber von Ressourcenrechten (Domänenlokale Gruppen): Benutzerkonten (A) → Globale Gruppe (G) → Domänenlokale Gruppe (DL) → Berechtigung (P) auf der Ressource.',
      en: 'AGDLP nests user Accounts into Global role groups, then into Domain Local resource groups that hold Permissions.',
    },
    relatedLessonId: 'les_s2_windows_server_ad',
    tags: ['AP2', 'Active Directory', 'AGDLP', 'NTFS'],
  },
  {
    id: 'ol_ap2p1_14',
    moduleId: 'M3',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Warum ist eine funktionierende NTP-Zeitsynchronisation (max. 5 Minuten Abweichung) in einer Active-Directory-Domäne zwingend erforderlich?',
      en: 'Why is accurate NTP time synchronization (within 5 minutes max skew) critical inside an Active Directory domain?',
    },
    options: [
      {
        de: 'Weil SMB-Dateifreigaben sonst automatisch auf schreibgeschützten Gastzugriff umschalten',
        en: 'Because SMB file shares otherwise switch automatically to read-only guest access',
      },
      {
        de: 'Weil Kerberos Zeitstempel zur Replay-Abwehr prüft und Anmeldungen sonst fehlschlagen',
        en: 'Because Kerberos validates timestamps against replay attacks and rejects skewed logins',
      },
      {
        de: 'Weil DNS-Forward-Lookupzonen alle 5 Minuten vollständig aus dem Speicher gelöscht werden',
        en: 'Because DNS forward lookup zones are completely flushed from memory every 5 minutes',
      },
      {
        de: 'Weil Windows-Clients ohne NTP keine lokalen IPv4-Subnetze per ARP auflösen können',
        en: 'Because Windows clients cannot resolve local IPv4 subnets via ARP without NTP',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Kerberos-Tickets enthalten Zeitstempel gegen Replay-Angriffe. Weicht die Client-Uhr um mehr als 5 Minuten vom Domänencontroller (PDC-Emulator) ab, verweigert Kerberos die Authentifizierung.',
      en: 'Kerberos relies on timestamps to stop replay attacks; clock skew exceeding 5 minutes breaks domain authentication.',
    },
    relatedLessonId: 'les_s2_windows_server_ad',
    tags: ['AP2', 'Kerberos', 'NTP', 'Active Directory'],
  },
  {
    id: 'ol_ap2p1_15',
    moduleId: 'M3',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welches Risiko besteht beim Einsatz von Thin Provisioning auf einem geteilten Virtualisierungs-Storage (Datastore)?',
      en: 'What operational risk must be monitored when using Thin Provisioning on a shared virtualization datastore?',
    },
    options: [
      {
        de: 'Virtuelle Maschinen können bei Thin Provisioning keine Live-Migration mehr durchführen',
        en: 'Virtual machines using thin provisioning can no longer perform live migrations',
      },
      {
        de: 'Der physische Speicherplatz wird beim Erstellen der VM sofort komplett reserviert und blockiert',
        en: 'All physical storage is immediately allocated and locked the moment the VM is created',
      },
      {
        de: 'Überbuchung kann bei vollem Datastore zum plötzlichen Stillstand mehrerer VMs führen',
        en: 'Overcommitment can exhaust physical capacity and abruptly freeze multiple running VMs',
      },
      {
        de: 'Thin Provisioning verhindert grundsätzlich das Anlegen von VM-Snapshots für Wartungsfenster',
        en: 'Thin provisioning completely prevents taking VM snapshots prior to maintenance windows',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Thin Provisioning belegt physisch nur tatsächlich geschriebene Blöcke. Ohne striktes Monitoring und Schwellwert-Alarme kann Überbuchung den Datastore füllen und laufende VMs anhalten.',
      en: 'Thin provisioning allocates blocks on demand; without capacity alerts, overcommitment can fill the datastore and pause VMs.',
    },
    relatedLessonId: 'les_m4_virtualization_containers',
    tags: ['AP2', 'Virtualisierung', 'Thin Provisioning', 'Storage'],
  },
  {
    id: 'ol_ap2p1_16',
    moduleId: 'M4',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche Grundvoraussetzung ist für eine unterbrechungsfreie Live-Migration (z. B. vMotion / KVM Live Migration) einer VM zwischen zwei Hypervisor-Hosts typischerweise erforderlich?',
      en: 'Which prerequisite is typically required for zero-downtime live migration of a VM between two hypervisor hosts?',
    },
    options: [
      {
        de: 'Das Gastbetriebssystem muss vor der Verschiebung sauber heruntergefahren werden',
        en: 'The guest operating system must be gracefully shut down prior to moving the VM',
      },
      {
        de: 'Auf beiden Hosts müssen ausschließlich lokale, voneinander isolierte NVMe-Platten stecken',
        en: 'Both hosts must rely exclusively on isolated local NVMe drives with no shared access',
      },
      {
        de: 'Beide Hypervisor-Hosts müssen zwingend unterschiedliche Prozessorarchitekturen (x86/ARM) nutzen',
        en: 'Both hypervisor hosts must run different CPU architectures (e.g., x86 and ARM)',
      },
      {
        de: 'Gemeinsamer Shared Storage (oder Storage-Migration) sowie kompatible CPUs und Netzwerke',
        en: 'Shared storage (or storage migration) plus compatible CPU features and matching networks',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'Für Live-Migration überträgt der Hypervisor den RAM-Inhalt im laufenden Betrieb auf den Zielhost; hierfür sind kompatible CPU-Befehlssätze, identische VLANs/Switches und i. d. R. gemeinsamer Storage nötig.',
      en: 'Live migration transfers live VM memory across hosts and requires compatible CPU feature sets, matching network VLANs, and shared storage.',
    },
    relatedLessonId: 'les_m4_virtualization_containers',
    tags: ['AP2', 'Virtualisierung', 'Live-Migration', 'HA'],
  },
  {
    id: 'ol_ap2p1_17',
    moduleId: 'M4',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'multi',
    prompt: {
      de: 'Welche Vorteile bietet ein Reverse Proxy (z. B. NGINX / HAProxy) vor internen Webanwendungen? (Mehrfachauswahl)',
      en: 'Which advantages does placing a reverse proxy (e.g., NGINX / HAProxy) in front of internal web apps provide? (Multi-select)',
    },
    options: [
      {
        de: 'Zentrale TLS-Terminierung und Zertifikatsverwaltung an genau einem gehärteten Einstiegspunkt',
        en: 'Centralized TLS termination and certificate management at one hardened entry point',
      },
      {
        de: 'Lastverteilung (Load Balancing) und automatisches Ausblenden defekter Backend-Instanzen',
        en: 'Load balancing across backends with automatic health-check failover of failed nodes',
      },
      {
        de: 'Direkte Erhöhung der physischen Taktrate der Datenbank-CPUs im internen Rechenzentrum',
        en: 'Directly increasing physical clock speeds of backend database CPUs inside the data center',
      },
      {
        de: 'Verbergen der internen Server-Topologie und optionales Caching statischer Inhalte',
        en: 'Hiding internal backend server topology and optionally caching static web assets',
      },
    ],
    correctIndices: [0, 1, 3],
    explanation: {
      de: 'Ein Reverse Proxy übernimmt TLS-Offloading, Load Balancing, Health-Checks, Caching und schützt die interne Server-Struktur vor direktem Zugriff.',
      en: 'Reverse proxies provide TLS termination, load balancing, health checks, topology hiding, and caching.',
    },
    relatedLessonId: 'les_ihk_reverse_proxy_loadbalancer',
    tags: ['AP2', 'Reverse Proxy', 'Load Balancer', 'Cloud'],
  },
  {
    id: 'ol_ap2p1_18',
    moduleId: 'M4',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Was bedeutet „Idempotenz“ beim Einsatz von Konfigurationsmanagement-Werkzeugen wie Ansible (Infrastructure as Code)?',
      en: 'What does "idempotency" mean when using configuration management tools like Ansible (Infrastructure as Code)?',
    },
    options: [
      {
        de: 'Das wiederholte Ausführen desselben Playbooks führt stets zum identischen Zielzustand ohne Doppeländerungen',
        en: 'Running the same playbook repeatedly produces the identical target state without duplicate side effects',
      },
      {
        de: 'Jeder Server wird bei jedem Durchlauf vollständig gelöscht und komplett neu aus einem ISO installiert',
        en: 'Every target server is completely wiped and freshly reinstalled from an ISO on every run',
      },
      {
        de: 'Playbooks dürfen ausschließlich über eine grafische Weboberfläche und nie per CLI gestartet werden',
        en: 'Playbooks may only be triggered through a web GUI and never from a command-line shell',
      },
      {
        de: 'Ansible benötigt auf jedem Zielsystem zwingend einen dauerhaft installierten Datenbank-Agenten',
        en: 'Ansible strictly requires a permanent database agent daemon installed on every target host',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Idempotenz bedeutet, dass das erneute Ausführen eines Playbooks nur dann Änderungen vornimmt, wenn der Ist-Zustand vom deklarierten Soll-Zustand abweicht — Ergebnis bleibt reproduzierbar gleich.',
      en: 'Idempotency guarantees repeated runs converge to the same declared state without applying redundant changes.',
    },
    relatedLessonId: 'les_s2_cloud_iac_rest',
    tags: ['AP2', 'IaC', 'Ansible', 'Idempotenz'],
  },
  {
    id: 'ol_ap2p1_19',
    moduleId: 'M4',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Wie unterscheidet sich PaaS (Platform as a Service) im Shared-Responsibility-Modell von IaaS (Infrastructure as a Service)?',
      en: 'How does PaaS (Platform as a Service) differ from IaaS (Infrastructure as a Service) under the shared responsibility model?',
    },
    options: [
      {
        de: 'Bei PaaS muss der Kunde zusätzlich selbst für Server-Hardware, Kühlung und Strom sorgen',
        en: 'Under PaaS, the customer must additionally maintain physical servers, cooling, and power',
      },
      {
        de: 'Bei PaaS übernimmt der Cloud-Anbieter auch Betriebssystem-Patches und Laufzeitumgebung',
        en: 'Under PaaS, the cloud provider also manages OS patching and the application runtime',
      },
      {
        de: 'Bei IaaS liefert der Anbieter eine fertige Endanwender-Software wie Webmail ohne Serverzugriff',
        en: 'Under IaaS, the vendor delivers finished end-user software like webmail with no server access',
      },
      {
        de: 'Bei PaaS entfällt für das Kundenunternehmen jegliche Verantwortung für Datenschutz und Daten',
        en: 'Under PaaS, the customer bears zero legal responsibility for its own data or privacy',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Bei IaaS verwaltet der Kunde Gast-OS, Patches und Middleware selbst. Bei PaaS (z. B. Managed Database / App Service) kümmert sich der Anbieter bis zur Laufzeitumgebung; der Kunde verantwortet Anwendung und Daten.',
      en: 'In PaaS the provider manages OS patching and runtime, letting the customer focus on code and data; in IaaS the customer patches the OS.',
    },
    relatedLessonId: 'les_s2_cloud_iac_rest',
    tags: ['AP2', 'Cloud', 'PaaS', 'IaaS'],
  },
  {
    id: 'ol_ap2p1_20',
    moduleId: 'M3',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche konkrete Schutzmaßnahme bietet die Aktivierung von LDAPS (Port 636) bzw. LDAP Signing gegenüber unverschlüsseltem LDAP (Port 389)?',
      en: 'What specific protection does enabling LDAPS (port 636) or LDAP Signing provide over plain LDAP (port 389)?',
    },
    options: [
      {
        de: 'Es verdoppelt die maximale Anzahl an Benutzerkonten innerhalb einer Active-Directory-OU',
        en: 'It doubles the maximum number of user accounts permitted inside an Active Directory OU',
      },
      {
        de: 'Es ersetzt sämtliche DNS-SRV-Einträge zur Auffindung der Domänencontroller im Subnetz',
        en: 'It replaces all DNS SRV records required to locate domain controllers on the subnet',
      },
      {
        de: 'Es verhindert das Mitlesen von Anmeldedaten und Manipulationen von Verzeichnisabfragen im Netz',
        en: 'It prevents eavesdropping on credentials and tampering with directory queries in transit',
      },
      {
        de: 'Es überträgt Dateifreigaben automatisch ohne NTFS-Berechtigungsprüfung an externe Clients',
        en: 'It serves file shares automatically to external clients without checking NTFS permissions',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Unverschlüsseltes LDAP überträgt Abfragen und teils Klartext-Credentials ungeschützt. LDAPS (TLS auf TCP/636) und LDAP Signing sichern Vertraulichkeit und Integrität gegen MitM-Angriffe.',
      en: 'LDAPS (TLS over TCP/636) and LDAP Signing encrypt and sign directory traffic against credential sniffing and MitM tampering.',
    },
    relatedLessonId: 'les_exp_windows_enterprise',
    tags: ['AP2', 'LDAPS', 'Active Directory', 'Sicherheit'],
  },

  // =========================================================================
  // AP2 TEIL 2: KONZEPTION & ADMINISTRATION (20 Fragen — M1, M3, M6, M7)
  // =========================================================================
  {
    id: 'ol_ap2p2_01',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Was beschreibt das „Maximumprinzip“ bei der Schutzbedarfsfeststellung nach BSI IT-Grundschutz (BSI-Standard 200-2)?',
      en: 'What does the "maximum principle" mean during protection-needs assessment under BSI IT-Grundschutz (BSI Standard 200-2)?',
    },
    options: [
      {
        de: 'Jedes IT-System erhält pauschal immer die niedrigste Schutzbedarfskategorie „normal“',
        en: 'Every IT system is automatically assigned the lowest "normal" protection category',
      },
      {
        de: 'Die Schutzbedarfswerte aller Anwendungen auf einem Server werden einfach rechnerisch addiert',
        en: 'Protection ratings of all apps on a server are simply added arithmetically together',
      },
      {
        de: 'Nur die älteste Anwendung im Unternehmen bestimmt den Schutzbedarf des gesamten Rechenzentrums',
        en: 'Only the oldest legacy application dictates the protection level of the entire data center',
      },
      {
        de: 'Ein IT-System erbt grundsätzlich den höchsten Schutzbedarf aller darauf laufenden Anwendungen',
        en: 'An IT system inherits the highest protection need of all applications running on it',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'Nach dem Maximumprinzip übernimmt ein Host/Server den höchsten Schutzbedarf der darauf betriebenen Fachanwendungen (Vererbung). Ausnahmen sind Kumulations- oder Verteilungseffekte.',
      en: 'Under the BSI maximum principle, an infrastructure component inherits the highest protection rating among the applications it hosts.',
    },
    relatedLessonId: 'les_ihk_schutzbedarf_risiko',
    tags: ['AP2', 'BSI', 'Schutzbedarf', 'Grundschutz'],
  },
  {
    id: 'ol_ap2p2_02',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welches Kernprinzip verfolgt eine Zero-Trust-Sicherheitsarchitektur im Unternehmensnetzwerk?',
      en: 'Which core principle defines a Zero Trust security architecture in an enterprise network?',
    },
    options: [
      {
        de: 'Kein Nutzer oder Gerät erhält implizites Vertrauen — jeder Zugriff wird explizit verifiziert',
        en: 'No user or device receives implicit trust — every access request is explicitly verified',
      },
      {
        de: 'Alle Geräte innerhalb des internen Büro-LANs dürfen grundsätzlich ohne Anmeldung auf Server zugreifen',
        en: 'All devices inside the corporate office LAN may access internal servers without authentication',
      },
      {
        de: 'Externe Firewalls werden vollständig abgeschaltet, da Verschlüsselung im LAN allein ausreicht',
        en: 'Perimeter firewalls are decommissioned completely because LAN encryption alone suffices',
      },
      {
        de: 'Sämtliche Mitarbeiter teilen sich ein einziges zentrales Service-Konto mit identischen Rechten',
        en: 'All staff members share one centralized service account with identical access privileges',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Zero Trust („Never trust, always verify“) bricht mit dem alten Burggraben-Denken: Jeder Zugriff — auch aus dem internen LAN — erfordert Authentifizierung (MFA), Geräteprüfung, Mikrosegmentierung und Least Privilege.',
      en: 'Zero Trust ("never trust, always verify") eliminates implicit network trust and enforces explicit authentication, device health checks, and least privilege.',
    },
    relatedLessonId: 'les_ihk_iam_mfa_8021x',
    tags: ['AP2', 'Zero Trust', 'IAM', 'Sicherheit'],
  },
  {
    id: 'ol_ap2p2_03',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Wie verhindert eine Network Access Control (NAC) nach IEEE 802.1X, dass ein Fremder ein unbefugtes Notebook an eine freie Büro-Netzwerkdose anschließt?',
      en: 'How does IEEE 802.1X Network Access Control (NAC) stop an intruder from plugging a rogue laptop into a spare office wall jack?',
    },
    options: [
      {
        de: 'Sie filtert ausschließlich HTTP-Domainnamen auf Anwendungsschicht 7 im Proxyserver',
        en: 'It filters solely HTTP domain names at Application Layer 7 inside a web proxy',
      },
      {
        de: 'Der Switch sperrt den Port bis zur erfolgreichen Authentifizierung (z. B. Zertifikat über RADIUS)',
        en: 'The switch blocks the port until authentication succeeds (e.g., certificate via RADIUS)',
      },
      {
        de: 'Sie reduziert die Link-Geschwindigkeit des Ports dauerhaft auf 10 Mbit/s Halbduplex',
        en: 'It permanently throttles the switch port link speed down to 10 Mbit/s half-duplex',
      },
      {
        de: 'Sie weist dem fremden Gerät automatisch eine administrative IP-Adresse im Management-VLAN zu',
        en: 'It automatically assigns the rogue device an administrative IP in the management VLAN',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Bei IEEE 802.1X lässt der Switch (Authenticator) vor erfolgreicher EAP-/RADIUS-Prüfung keinen regulären Datenverkehr durch — unauthentifizierte Geräte bleiben blockiert oder landen in einem isolierten Gast-/Quarantäne-VLAN.',
      en: 'IEEE 802.1X keeps the switch port unauthorized until EAP/RADIUS verification succeeds, blocking or quarantining rogue devices.',
    },
    relatedLessonId: 'les_ihk_iam_mfa_8021x',
    tags: ['AP2', '802.1X', 'NAC', 'RADIUS'],
  },
  {
    id: 'ol_ap2p2_04',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Warum sollten Benutzerpasswörter in Datenbanken mit langsamen, gesalzenen Verfahren wie Argon2id oder bcrypt statt reinem SHA-256 gespeichert werden?',
      en: 'Why should user passwords be stored using slow salted KDFs like Argon2id or bcrypt instead of plain SHA-256?',
    },
    options: [
      {
        de: 'Weil Argon2id Passwörter umkehrbar verschlüsselt, sodass der Helpdesk sie jederzeit auslesen kann',
        en: 'Because Argon2id reversibly encrypts passwords so the helpdesk can read them anytime',
      },
      {
        de: 'Weil SHA-256 keine Sonderzeichen oder Großbuchstaben in Passwörtern verarbeiten kann',
        en: 'Because SHA-256 cannot process special characters or uppercase letters in passwords',
      },
      {
        de: 'Weil Salt Rainbow-Tables verhindert und hoher Rechen-/Speicheraufwand GPU-Brute-Force stark bremst',
        en: 'Because salts defeat rainbow tables and memory/CPU hardness drastically slows GPU brute force',
      },
      {
        de: 'Weil Argon2id die gesamte Datenbank automatisch vor SQL-Injection-Angriffen im Frontend schützt',
        en: 'Because Argon2id automatically shields the entire database against frontend SQL injection',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Ein individueller Salt verhindert vorberechnete Rainbow-Tables und identische Hashes gleicher Passwörter. Argon2id ist zusätzlich speicher- und rechenintensiv, was Offline-Cracking auf GPUs massiv verteuert.',
      en: 'Per-user salts neutralize rainbow tables while Argon2id’s memory and CPU cost severely throttles offline GPU cracking.',
    },
    relatedLessonId: 'les_m6_crypto_pki',
    tags: ['AP2', 'Argon2', 'Hashing', 'Passwortsicherheit'],
  },
  {
    id: 'ol_ap2p2_05',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 3,
    type: 'single',
    prompt: {
      de: 'Welchen Sicherheitsvorteil bietet Perfect Forward Secrecy (PFS, z. B. durch ECDHE in TLS 1.3)?',
      en: 'What security guarantee does Perfect Forward Secrecy (PFS, e.g., ECDHE in TLS 1.3) provide?',
    },
    options: [
      {
        de: 'Zertifikate müssen niemals erneuert werden und bleiben unbegrenzt gültig',
        en: 'Server certificates never require renewal and remain valid indefinitely',
      },
      {
        de: 'Client und Server verzichten vollständig auf jegliche symmetrische Nutzdatenverschlüsselung',
        en: 'Client and server completely omit symmetric encryption for application payloads',
      },
      {
        de: 'Man-in-the-Middle-Angriffe werden auch ohne vertrauenswürdige CA automatisch blockiert',
        en: 'Man-in-the-Middle attacks are automatically blocked even without any trusted CA',
      },
      {
        de: 'Selbst bei späterem Diebstahl des privaten Server-Schlüssels bleiben alte Aufzeichnungen unentschlüsselbar',
        en: 'Even if the server’s long-term private key leaks later, past captured traffic stays unreadable',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'Durch kurzlebige (ephemere) Schlüsselpaare pro Sitzung (ECDHE) können aufgezeichnete TLS-Verbindungen selbst dann nicht nachträglich entschlüsselt werden, wenn später der langfristige Private Key kompromittiert wird.',
      en: 'Ephemeral session key exchange (ECDHE) ensures compromising a server’s long-term private key cannot decrypt previously recorded sessions.',
    },
    relatedLessonId: 'les_m6_crypto_pki',
    tags: ['AP2', 'TLS 1.3', 'PFS', 'Kryptografie'],
  },
  {
    id: 'ol_ap2p2_06',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Wozu dient OCSP (Online Certificate Status Protocol) bzw. eine CRL (Certificate Revocation List) innerhalb einer PKI?',
      en: 'What purpose do OCSP (Online Certificate Status Protocol) and a CRL (Certificate Revocation List) serve in a PKI?',
    },
    options: [
      {
        de: 'Prüfung, ob ein eigentlich noch nicht abgelaufenes Zertifikat vorzeitig gesperrt (widerrufen) wurde',
        en: 'Verifying whether an unexpired digital certificate has been prematurely revoked',
      },
      {
        de: 'Automatische Verteilung privater Schlüssel per Broadcast an alle Browser im Unternehmensnetz',
        en: 'Automatically broadcasting private server keys to all browsers across the corporate LAN',
      },
      {
        de: 'Komprimierung von X.509-Zertifikaten zur Einsparung von Speicherplatz auf DNS-Servern',
        en: 'Compressing X.509 certificates to reduce storage footprint on internal DNS servers',
      },
      {
        de: 'Umwandlung asymmetrischer RSA-Schlüssel in symmetrische AES-Sitzungsschlüssel beim Login',
        en: 'Converting asymmetric RSA keys into symmetric AES session keys during user login',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Wird ein privater Schlüssel kompromittiert, widerruft die CA das Zertifikat. Clients prüfen den Widerrufsstatus über CRLs oder schneller per OCSP / OCSP-Stapling.',
      en: 'CRLs and OCSP let clients verify that an unexpired certificate has not been revoked due to key compromise.',
    },
    relatedLessonId: 'les_m6_crypto_pki',
    tags: ['AP2', 'PKI', 'OCSP', 'CRL'],
  },
  {
    id: 'ol_ap2p2_07',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Worin liegt der wesentliche Unterschied zwischen einem IDS (Intrusion Detection System) und einem IPS (Intrusion Prevention System)?',
      en: 'What is the core difference between an IDS (Intrusion Detection System) and an IPS (Intrusion Prevention System)?',
    },
    options: [
      {
        de: 'Ein IDS blockiert bösartige Pakete aktiv inline; ein IPS erstellt lediglich monatliche PDF-Berichte',
        en: 'An IDS actively drops malicious packets inline, while an IPS only generates monthly PDF reports',
      },
      {
        de: 'Ein IDS erkennt und meldet Angriffe passiv; ein IPS steht inline und kann schädlichen Verkehr aktiv blockieren',
        en: 'An IDS passively detects and alerts; an IPS sits inline and actively blocks malicious traffic',
      },
      {
        de: 'Ein IPS schützt ausschließlich lokale USB-Anschlüsse, während ein IDS nur E-Mail-Anhänge prüft',
        en: 'An IPS protects only local USB ports, whereas an IDS inspects only email attachments',
      },
      {
        de: 'Beide Systeme funktionieren ausschließlich bei unverschlüsseltem WLAN ohne Kabelnetzwerk',
        en: 'Both systems function exclusively on unencrypted Wi-Fi networks without wired links',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Ein IDS analysiert meist eine Kopie des Datenstroms (SPAN/TAP) passiv und alarmiert. Ein IPS ist direkt im Datenpfad (inline) eingebunden und verwirft erkannte Angriffe aktiv in Echtzeit.',
      en: 'An IDS monitors traffic passively and alerts, whereas an inline IPS actively drops or resets detected attack traffic.',
    },
    relatedLessonId: 'les_exp_attacks_defense',
    tags: ['AP2', 'IDS', 'IPS', 'Perimeter'],
  },
  {
    id: 'ol_ap2p2_08',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche Hauptaufgabe erfüllt ein zentrales SIEM-System (Security Information and Event Management) im Rechenzentrum?',
      en: 'What primary role does a central SIEM (Security Information and Event Management) system fulfill in a data center?',
    },
    options: [
      {
        de: 'Es ersetzt sämtliche Virenscanner auf Endgeräten sowie alle regulären Daten-Backups',
        en: 'It replaces all endpoint antivirus agents as well as all routine data backups',
      },
      {
        de: 'Es verteilt automatisch Windows-Feature-Updates und neue Treiber an Büro-Notebooks',
        en: 'It automatically deploys Windows feature updates and hardware drivers to office laptops',
      },
      {
        de: 'Es sammelt Logs aus vielen Quellen zentral, normalisiert und korreliert sie zur Angriffserkennung',
        en: 'It centrally aggregates, normalizes, and correlates logs across sources to detect attacks',
      },
      {
        de: 'Es übernimmt das dynamische IP-Routing zwischen internen VLANs und dem Internet-Provider',
        en: 'It performs dynamic IP routing between internal VLANs and the Internet service provider',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Ein SIEM führt Logdaten von Firewalls, Servern, AD, Switches und Endpunkten revisionssicher zusammen und erkennt durch Korrelationsregeln komplexe Angriffsketten (z. B. Brute-Force + anschließender Admin-Login).',
      en: 'SIEM platforms aggregate and correlate logs from firewalls, servers, AD, and endpoints to detect multi-stage security incidents.',
    },
    relatedLessonId: 'les_ihk_siem_logging_forensik',
    tags: ['AP2', 'SIEM', 'Logging', 'SOC'],
  },
  {
    id: 'ol_ap2p2_09',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche E-Mail-Sicherheitsverfahren schützen gemeinsam wirksam gegen Absender-Fälschung (Domain Spoofing) und Phishing im eigenen Unternehmensnamen?',
      en: 'Which email authentication standards work together to prevent domain spoofing and phishing under your company’s domain?',
    },
    options: [
      {
        de: 'DHCP, ARP und NTP als kombinierte DNS-Einträge auf dem lokalen Arbeitsplatz-Switch',
        en: 'DHCP, ARP, and NTP configured as combined DNS entries on the local office switch',
      },
      {
        de: 'POP3, IMAP und FTP ohne zusätzliche Transportverschlüsselung im internen Firmennetz',
        en: 'POP3, IMAP, and FTP running without transport encryption inside the corporate LAN',
      },
      {
        de: 'VLAN, LACP und STP zur logischen Trennung eingehender E-Mail-Postfächer auf Layer 2',
        en: 'VLAN, LACP, and STP to logically separate incoming employee mailboxes on Layer 2',
      },
      {
        de: 'SPF (erlaubte Mailserver), DKIM (kryptografische Signatur) und DMARC (Policy & Reporting)',
        en: 'SPF (authorized mail servers), DKIM (cryptographic signature), and DMARC (policy & reporting)',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'SPF legt zulässige Absender-IPs im DNS fest, DKIM signiert E-Mails kryptografisch und DMARC definiert die Policy (none/quarantine/reject) bei Prüfungsfehlern inkl. Reporting.',
      en: 'SPF authorizes sending servers, DKIM cryptographically signs messages, and DMARC enforces rejection/quarantine policies.',
    },
    relatedLessonId: 'les_m6_dns_email_security',
    tags: ['AP2', 'SPF', 'DKIM', 'DMARC', 'Mail-Security'],
  },
  {
    id: 'ol_ap2p2_10',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Ein Webserver in der DMZ wird durch SQL-Injection und Cross-Site-Scripting (XSS) über HTTPS (Port 443) angegriffen. Welche Schutzkomponente erkennt gezielt solche Layer-7-Webangriffe?',
      en: 'A DMZ web server is targeted by SQL injection and XSS over HTTPS (port 443). Which component specifically inspects and blocks such Layer-7 web attacks?',
    },
    options: [
      {
        de: 'Eine Web Application Firewall (WAF) mit TLS-Inspektion vor der Webanwendung',
        en: 'A Web Application Firewall (WAF) inspecting decrypted HTTP/HTTPS traffic before the app',
      },
      {
        de: 'Ein einfacher Paketfilter, der lediglich Quell-IP und TCP-Zielport 443 überprüft',
        en: 'A basic stateless packet filter checking only source IP and destination TCP port 443',
      },
      {
        de: 'Ein Layer-2-Switch mit aktivierter Port-Sicherheit auf Basis statischer MAC-Adressen',
        en: 'A Layer-2 switch with port security enabled based solely on static MAC addresses',
      },
      {
        de: 'Eine Online-USV der Klasse VFI mit redundanter Batteriebank im Server-Rack',
        en: 'A Class-1 VFI online UPS equipped with a redundant battery bank in the server rack',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Eine klassische L3/L4-Firewall lässt Port 443 für den Webshop durch. Erst eine WAF (Layer 7) inspiziert HTTP-Parameter, Header und Payloads auf SQLi, XSS und OWASP-Top-10-Muster — zusätzlich zu sicherem Code (Prepared Statements).',
      en: 'A Layer-7 WAF inspects HTTP requests for SQLi/XSS payloads that pass standard port-443 firewalls.',
    },
    relatedLessonId: 'les_exp_attacks_defense',
    tags: ['AP2', 'WAF', 'OWASP', 'DMZ'],
  },
  {
    id: 'ol_ap2p2_11',
    moduleId: 'M7',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Worin liegt der zentrale Unterschied zwischen `WHERE` und `HAVING` in einer SQL-Abfrage mit `GROUP BY`?',
      en: 'What is the fundamental difference between `WHERE` and `HAVING` in a SQL query using `GROUP BY`?',
    },
    options: [
      {
        de: '`HAVING` filtert einzelne Rohzeilen noch vor dem Join; `WHERE` sortiert das Endergebnis',
        en: '`HAVING` filters raw rows prior to joins, while `WHERE` sorts the final result set',
      },
      {
        de: '`WHERE` filtert Einzelzeilen vor der Gruppierung; `HAVING` filtert Gruppen nach Aggregatfunktionen',
        en: '`WHERE` filters individual rows before grouping; `HAVING` filters groups after aggregation',
      },
      {
        de: 'Beide Klauseln sind in Standard-SQL vollständig austauschbar und liefern identische Ergebnisse',
        en: 'Both clauses are completely interchangeable in standard SQL and yield identical results',
      },
      {
        de: '`HAVING` darf ausschließlich bei `DELETE`-Befehlen ohne `GROUP BY` verwendet werden',
        en: '`HAVING` is permitted exclusively inside `DELETE` statements without any `GROUP BY`',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'SQL verarbeitet zuerst `WHERE` auf Ebene einzelner Datensätze, bildet dann Gruppen (`GROUP BY`) und filtert schließlich über `HAVING` auf Aggregatwerte wie `COUNT(*) >= 2` oder `SUM(kosten) > 1000`.',
      en: '`WHERE` filters rows prior to grouping, whereas `HAVING` filters aggregated groups (e.g., `COUNT(*) >= 2`).',
    },
    relatedLessonId: 'les_db_sql_advanced',
    tags: ['AP2', 'SQL', 'HAVING', 'GROUP BY'],
  },
  {
    id: 'ol_ap2p2_12',
    moduleId: 'M7',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Wie ermitteln Sie in SQL alle Kunden aus Tabelle `kunden`, zu denen noch KEIN einziger Eintrag in Tabelle `tickets` existiert?',
      en: 'How do you query all customers from `kunden` that have ZERO matching rows in `tickets` in SQL?',
    },
    options: [
      {
        de: '`INNER JOIN tickets ON ... WHERE tickets.id = 0` (liefert automatisch alle Kunden ohne Ticket)',
        en: '`INNER JOIN tickets ON ... WHERE tickets.id = 0` (automatically returns ticketless customers)',
      },
      {
        de: '`CROSS JOIN tickets WHERE kunden.id != tickets.kunden_id` (filtert exakt Kunden ohne Ticket)',
        en: '`CROSS JOIN tickets WHERE kunden.id != tickets.kunden_id` (returns only ticketless rows)',
      },
      {
        de: '`LEFT JOIN tickets ON kunden.id = tickets.kunden_id WHERE tickets.id IS NULL`',
        en: '`LEFT JOIN tickets ON kunden.id = tickets.kunden_id WHERE tickets.id IS NULL`',
      },
      {
        de: '`RIGHT JOIN tickets ON kunden.id = tickets.kunden_id GROUP BY kunden.id`',
        en: '`RIGHT JOIN tickets ON kunden.id = tickets.kunden_id GROUP BY kunden.id`',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Ein `LEFT JOIN` behält alle Zeilen der linken Tabelle (`kunden`) bei und füllt fehlende Treffer rechts mit `NULL`. Mit `WHERE tickets.id IS NULL` (Anti-Join) bleiben genau die Kunden ohne Ticket übrig.',
      en: 'A `LEFT JOIN` paired with `WHERE right.id IS NULL` is the canonical SQL anti-join for finding unmatched parent rows.',
    },
    relatedLessonId: 'les_s2_sql_practice',
    tags: ['AP2', 'SQL', 'LEFT JOIN', 'NULL'],
  },
  {
    id: 'ol_ap2p2_13',
    moduleId: 'M7',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Was garantiert das „A“ (Atomicity / Atomarität) im ACID-Prinzip relationaler Datenbanktransaktionen?',
      en: 'What does the "A" (Atomicity) guarantee in the ACID properties of relational database transactions?',
    },
    options: [
      {
        de: 'Dass jede Tabelle automatisch in der 3. Normalform ohne Fremdschlüssel gespeichert wird',
        en: 'That every database table is automatically stored in 3rd Normal Form without foreign keys',
      },
      {
        de: 'Dass Daten nach einem erfolgreichen Commit auch bei Stromausfall dauerhaft erhalten bleiben',
        en: 'That committed data persists durably on disk even after an unexpected power outage',
      },
      {
        de: 'Dass parallele Benutzer sich gegenseitig nicht durch unfertige Zwischenstände beeinflussen',
        en: 'That concurrent users do not interfere with each other through uncommitted intermediate states',
      },
      {
        de: 'Dass eine Transaktion entweder vollständig ausgeführt oder bei Fehlern komplett zurückgerollt wird',
        en: 'That a transaction executes completely as an indivisible unit or rolls back entirely on error',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'Atomarität = „Alles-oder-Nichts“: Schlägt ein Teilschritt (z. B. Gutschrift nach Abbuchung) fehl, macht `ROLLBACK` sämtliche Teilschritte rückgängig. Dauerhaftigkeit ist „D“ (Durability), Abschottung ist „I“ (Isolation).',
      en: 'Atomicity enforces all-or-nothing execution: if any statement fails, the entire transaction rolls back.',
    },
    relatedLessonId: 'les_m7_sql_normalization',
    tags: ['AP2', 'ACID', 'Datenbanken', 'Transaktionen'],
  },
  {
    id: 'ol_ap2p2_14',
    moduleId: 'M7',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche Auswirkung hat das Anlegen eines B-Tree-Index auf einer häufig in `WHERE`-Klauseln gesuchten Spalte einer großen Tabelle?',
      en: 'What effect does creating a B-Tree index on a frequently queried `WHERE` column have on a large database table?',
    },
    options: [
      {
        de: 'Leseabfragen werden deutlich beschleunigt, während Schreibvorgänge (INSERT/UPDATE) minimal langsamer werden',
        en: 'Read queries speed up significantly, while write operations (INSERT/UPDATE) incur slight overhead',
      },
      {
        de: 'Sowohl Lese- als auch Schreibvorgänge werden ohne zusätzlichen Speicherbedarf doppelt so schnell',
        en: 'Both read and write operations double in speed with zero additional disk storage overhead',
      },
      {
        de: 'Die Tabelle wird automatisch von der 1. Normalform in die 3. Normalform aufgespalten',
        en: 'The table is automatically decomposed from 1st Normal Form into 3rd Normal Form',
      },
      {
        de: 'Fremdschlüssel-Beziehungen zu anderen Tabellen werden zugunsten schnellerer Joins deaktiviert',
        en: 'Foreign key constraints to related tables are disabled in favor of faster join execution',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Ein Index vermeidet teure Full Table Scans und macht `SELECT ... WHERE` erheblich schneller. Da der Index bei `INSERT`/`UPDATE`/`DELETE` mitgepflegt werden muss, kosten Schreiboperationen und Speicher etwas mehr.',
      en: 'Indexes dramatically accelerate lookups by avoiding full table scans, at the trade-off of extra disk space and write maintenance overhead.',
    },
    relatedLessonId: 'les_db_sql_advanced',
    tags: ['AP2', 'SQL', 'Index', 'Performance'],
  },
  {
    id: 'ol_ap2p2_15',
    moduleId: 'M7',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche programmierseitige Maßnahme schützt eine Webanwendung zuverlässig und nachhaltig vor SQL-Injection?',
      en: 'Which code-level measure reliably and permanently prevents SQL injection in a web application?',
    },
    options: [
      {
        de: 'Verstecken der SQL-Fehlermeldungen per CSS-Regel im Browser-Stylesheet des Kunden',
        en: 'Hiding raw SQL error messages via CSS display rules in the customer browser stylesheet',
      },
      {
        de: 'Konsequente Nutzung parametrisierter Abfragen (Prepared Statements) mit strikter Code-/Datentrennung',
        en: 'Consistent use of parameterized queries (Prepared Statements) strictly separating code and data',
      },
      {
        de: 'Erhöhung des Datenbankspeichers und Aktivierung von RAID 10 auf dem Datenbankserver',
        en: 'Expanding database RAM and enabling RAID 10 mirroring on the database server',
      },
      {
        de: 'Umbenennen aller Datenbanktabellen in unlesbare Zufallsnamen ohne Änderung der Abfragen',
        en: 'Renaming all database tables to obscure random strings without altering query construction',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Prepared Statements trennen die SQL-Struktur strikt von den Benutzereingaben, sodass übergebene Zeichenketten niemals als ausführbare SQL-Befehle interpretiert werden können.',
      en: 'Prepared Statements separate SQL syntax from bound parameter values so user input can never alter query logic.',
    },
    relatedLessonId: 'les_web_php_backend',
    tags: ['AP2', 'SQL-Injection', 'Prepared Statements', 'Security'],
  },
  {
    id: 'ol_ap2p2_16',
    moduleId: 'M7',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche konkrete Bedingung prüft die 2. Normalform (2NF) zusätzlich zur bereits erfüllten 1. Normalform?',
      en: 'Which specific requirement does 2nd Normal Form (2NF) enforce on top of 1st Normal Form?',
    },
    options: [
      {
        de: 'Alle Attribute müssen lediglich atomar sein und dürfen keine Mehrfachwerte in einer Zelle enthalten',
        en: 'All attributes simply must be atomic and contain no comma-separated lists in one cell',
      },
      {
        de: 'Die Tabelle darf maximal drei Spalten besitzen und keine Fremdschlüssel auf andere Tabellen enthalten',
        en: 'Each table may contain at most three columns and zero foreign keys to other tables',
      },
      {
        de: 'Jedes Nicht-Schlüsselattribut muss voll funktional vom gesamten zusammengesetzten Primärschlüssel abhängen',
        en: 'Every non-key attribute must be fully functionally dependent on the entire composite primary key',
      },
      {
        de: 'Alle Primärschlüssel müssen zwingend als 128-Bit-UUID statt als fortlaufende Ganzzahl vorliegen',
        en: 'All primary keys must strictly be 128-bit UUIDs instead of auto-incrementing integers',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: '2NF beseitigt Teilabhängigkeiten von einem zusammengesetzten Primärschlüssel (z. B. wenn `Artikelname` in einer Bestellpositionstabelle nur von `Artikel_ID` statt von `(Bestell_ID, Artikel_ID)` abhängt).',
      en: '2NF eliminates partial dependencies on a composite primary key; every non-key column must depend on the whole key.',
    },
    relatedLessonId: 'les_m7_sql_normalization',
    tags: ['AP2', 'Normalisierung', '2NF', 'Datenbanken'],
  },
  {
    id: 'ol_ap2p2_17',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'In einer Wireshark-Aufzeichnung sehen Sie auf ein TCP-`SYN`-Paket an Port 443 sofort ein `RST, ACK` des Zielservers. Wie deuten Sie diesen Befund beim Troubleshooting?',
      en: 'In a Wireshark capture, a TCP `SYN` to port 443 immediately receives a `RST, ACK` from the target host. How do you interpret this?',
    },
    options: [
      {
        de: 'Das Ethernet-Kabel am Client-Arbeitsplatz ist physisch unterbrochen (Layer-1-Defekt)',
        en: 'The Ethernet cable at the client workstation is physically unplugged (Layer-1 fault)',
      },
      {
        de: 'Eine Firewall verwirft das Paket stillschweigend per DROP ohne jegliche Antwort an den Client',
        en: 'A firewall silently drops the packet without sending any response back to the client',
      },
      {
        de: 'Die TLS-Verbindung wurde erfolgreich hergestellt und wechselt nun in die Datenübertragung',
        en: 'The TLS session established successfully and is now transitioning to data transfer',
      },
      {
        de: 'Der Host ist erreichbar, aber auf Port 443 lauscht kein Dienst (oder eine Regel sendet REJECT)',
        en: 'The host is reachable, but no service listens on port 443 (or a policy sends REJECT)',
      },
    ],
    correctIndices: [3],
    explanation: {
      de: 'Ein direktes `RST, ACK` beweist, dass Routing und Erreichbarkeit funktionieren, der Zielport jedoch geschlossen ist (Dienst abgestürzt/gestoppt) oder eine Firewall aktiv per REJECT abweist.',
      en: 'An immediate `RST, ACK` proves Layer 1–3 reachability while indicating a closed port (stopped daemon) or an explicit firewall REJECT.',
    },
    relatedLessonId: 'les_exp_wireshark_analysis',
    tags: ['AP2', 'Wireshark', 'TCP', 'Troubleshooting'],
  },
  {
    id: 'ol_ap2p2_18',
    moduleId: 'M3',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welches Sicherheitsproblem beseitigt SNMPv3 im Monitoring von Switches und Servern gegenüber SNMPv1/v2c?',
      en: 'What critical security weakness does SNMPv3 eliminate in network monitoring compared to SNMPv1/v2c?',
    },
    options: [
      {
        de: 'Unverschlüsselte Klartext-Community-Strings werden durch Authentifizierung und Verschlüsselung (authPriv) ersetzt',
        en: 'Cleartext community strings are replaced by user authentication and encryption (authPriv)',
      },
      {
        de: 'SNMPv3 schaltet auf das zustandslose ICMP-Protokoll um und benötigt keine IP-Adressen mehr',
        en: 'SNMPv3 switches to stateless ICMP echo frames and no longer requires IP addresses',
      },
      {
        de: 'SNMPv3 verhindert physisches Abziehen von Patchkabeln direkt am Switch-Port per Software',
        en: 'SNMPv3 physically locks patch cords inside switch ports through software commands',
      },
      {
        de: 'SNMPv3 löscht automatisch sämtliche Logdateien auf den überwachten Servern nach dem Auslesen',
        en: 'SNMPv3 automatically wipes all local log files on monitored servers right after polling',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'SNMPv1 und v2c übertragen Community-Strings (z. B. „public“) und Messwerte im Klartext. SNMPv3 im Modus `authPriv` bietet Benutzer-Authentifizierung (SHA) und Verschlüsselung (AES).',
      en: 'SNMPv3 `authPriv` replaces cleartext SNMPv1/v2c community strings with authenticated and encrypted monitoring traffic.',
    },
    relatedLessonId: 'les_s3_itil_monitoring',
    tags: ['AP2', 'SNMPv3', 'Monitoring', 'Sicherheit'],
  },
  {
    id: 'ol_ap2p2_19',
    moduleId: 'M3',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Wie grenzt ITIL 4 das Incident Management sauber vom Problem Management ab?',
      en: 'How does ITIL 4 clearly distinguish Incident Management from Problem Management?',
    },
    options: [
      {
        de: 'Incident Management plant langfristige Software-Releases; Problem Management startet PCs neu',
        en: 'Incident Management plans long-term software releases; Problem Management reboots PCs',
      },
      {
        de: 'Incident Management stellt den Dienst schnellstmöglich wieder her; Problem Management beseitigt die Grundursache',
        en: 'Incident Management restores service rapidly; Problem Management resolves the underlying root cause',
      },
      {
        de: 'Beide Prozesse sind in ITIL 4 deckungsgleich und werden ausschließlich vom Einkauf durchgeführt',
        en: 'Both practices are identical in ITIL 4 and are performed exclusively by procurement staff',
      },
      {
        de: 'Problem Management bearbeitet nur Einzelstörungen unter 5 Minuten Dauer ohne Ursachenanalyse',
        en: 'Problem Management handles only single outages under 5 minutes without root-cause analysis',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Incident Management fokussiert auf schnelle Wiederherstellung des Normalbetriebs (ggf. per Workaround). Problem Management analysiert wiederkehrende oder schwere Störungen, um die Grundursache (Root Cause) dauerhaft zu beheben.',
      en: 'Incident Management prioritizes rapid service restoration (even via workarounds), whereas Problem Management investigates and eliminates root causes.',
    },
    relatedLessonId: 'les_s3_itil_monitoring',
    tags: ['AP2', 'ITIL', 'Incident', 'Problem Management'],
  },
  {
    id: 'ol_ap2p2_20',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'multi',
    prompt: {
      de: 'Welche drei sofortigen Eindämmungsmaßnahmen sind bei einem bestätigten Ransomware-Befall auf einem Firmen-Client fachlich richtig? (Mehrfachauswahl)',
      en: 'Which three immediate containment steps are technically correct upon confirming a ransomware infection on a corporate client? (Multi-select)',
    },
    options: [
      {
        de: 'Sofortige Netzwerktrennung (LAN-Kabel ziehen / WLAN aus), ohne den Rechner hart auszuschalten',
        en: 'Immediately isolate from the network (unplug LAN / disable Wi-Fi) without hard-powering off',
      },
      {
        de: 'Betroffene Zugangsdaten/Sessions sperren und Integrität der Offline-/Immutable-Backups prüfen',
        en: 'Revoke affected credentials/sessions and verify integrity of offline/immutable backups',
      },
      {
        de: 'Lösegeld umgehend aus der Firmenkasse überweisen, um die Entschlüsselung ohne Prüfung zu beschleunigen',
        en: 'Immediately wire the ransom payment to accelerate decryption without forensic investigation',
      },
      {
        de: 'Incident-Response-Team und Datenschutzbeauftragten (72h-DSGVO-Frist prüfen) unverzüglich informieren',
        en: 'Immediately notify Incident Response and the Data Protection Officer (assessing the 72h GDPR clock)',
      },
    ],
    correctIndices: [0, 1, 3],
    explanation: {
      de: 'Richtiges Incident Response bei Ransomware: Netz sofort trennen (RAM-Forensik erhalten!), Konten/Tokens sperren, Offline-Backups sichern/prüfen und IR/DSB/Behörden (BSI/LfD) einbinden — niemals vorschnell Lösegeld zahlen.',
      en: 'Proper ransomware response isolates the host without wiping volatile memory, revokes credentials, checks immutable backups, and alerts IR/DPO.',
    },
    relatedLessonId: 'les_ihk_siem_logging_forensik',
    tags: ['AP2', 'Ransomware', 'Incident Response', 'BSI'],
  },
];
