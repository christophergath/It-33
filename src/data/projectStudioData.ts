import type { LocalizedText } from '../types/core';

export interface ProjectChecklistItem {
  key: string;
  label: LocalizedText;
  hint: LocalizedText;
  mandatory: boolean;
}

export const PROJECT_CHECKLIST_ITEMS: ProjectChecklistItem[] = [
  {
    key: 'istAnalyse',
    label: { de: 'Saubere Ist-Analyse & konkretes Betriebsproblem', en: 'Clear Current-State Analysis & Business Problem' },
    hint: { de: 'Warum handelt der Betrieb? Konkrete Schwachstellen (Ausfallzeit, Sicherheit, Kosten) nennen.', en: 'State concrete pain points (downtime, security gaps, costs).' },
    mandatory: true,
  },
  {
    key: 'sollKonzept',
    label: { de: 'Messbares Soll-Konzept & Abnahmekriterien', en: 'Measurable Target Architecture & Acceptance Criteria' },
    hint: { de: 'Zielzustand messbar definieren (z. B. RTO < 30 Min., Ausfallschutz N+1).', en: 'Define measurable goals (e.g. RTO < 30 min, N+1 redundancy).' },
    mandatory: true,
  },
  {
    key: 'alternativen',
    label: { de: 'Mindestens 2–3 technische Lösungsalternativen verglichen', en: 'At Least 2–3 Technical Alternatives Evaluated' },
    hint: { de: 'WICHTIG: Keine vorweggenommene Produktentscheidung im Antrag ("Einführung von Tool XY" wird oft abgelehnt!).', en: 'CRITICAL: Never pre-decide one vendor product in the proposal!' },
    mandatory: true,
  },
  {
    key: 'nutzwertanalyse',
    label: { de: 'Objektive Entscheidungsmatrix (Nutzwertanalyse)', en: 'Objective Decision Matrix (Weighted Scoring)' },
    hint: { de: 'Gewichtete Kriterien (Technik, Sicherheit, Wartbarkeit, Preis) nachvollziehbar bewerten.', en: 'Score weighted criteria transparently.' },
    mandatory: true,
  },
  {
    key: 'wirtschaftlichkeit',
    label: { de: 'Kaufmännische Wirtschaftlichkeit (Kosten, TCO, Amortisation)', en: 'Commercial ROI / TCO / Payback Calculation' },
    hint: { de: 'Eigenleistung (Azubi-/Mitarbeiterstundensatz!), Hardware, Lizenzen und Amortisationsdauer berechnen.', en: 'Include internal labor rates, hardware, licenses, and payback period.' },
    mandatory: true,
  },
  {
    key: 'datenschutzSecurity',
    label: { de: 'IT-Sicherheit (BSI/TOMs) & Datenschutz (DSGVO/AVV)', en: 'IT Security (BSI/TOMs) & Data Protection (GDPR/DPA)' },
    hint: { de: 'Zugriffskonzept, Verschlüsselung, Logging und ggf. AV-Vertrag adressieren.', en: 'Address access control, encryption, logging, and DPA.' },
    mandatory: true,
  },
  {
    key: 'testprotokoll',
    label: { de: 'Strukturierter Testplan & Abnahmeprotokoll', en: 'Structured Test Plan & Sign-Off Protocol' },
    hint: { de: 'Funktionstests, Failover-Tests und Negativtests (z. B. Firewall-Block) dokumentieren.', en: 'Document functional, failover, and negative security tests.' },
    mandatory: true,
  },
  {
    key: 'uebergabeDoku',
    label: { de: 'Kunden-/Admin-Dokumentation & Projekt-Fazit (Soll/Ist-Abgleich)', en: 'Admin Handover Docs & Post-Project Review' },
    hint: { de: 'Zeitabweichungen ehrlich reflektieren und wirtschaftliches Fazit ziehen.', en: 'Reflect honestly on time variances and final business outcome.' },
    mandatory: true,
  },
];

export const PROJECT_TITLE_EXAMPLES: {
  good: LocalizedText;
  bad: LocalizedText;
  reason: LocalizedText;
}[] = [
  {
    bad: { de: 'Installation von Proxmox VE auf einem neuen Server', en: 'Installing Proxmox VE on a new server' },
    good: { de: 'Evaluation und Implementierung einer hochverfügbaren Virtualisierungslösung zur Konsolidierung der Altsysteme', en: 'Evaluation and implementation of a high-availability virtualization platform to consolidate legacy servers' },
    reason: { de: 'Offene Produktauswahl + klare Entscheidungskompetenz statt reinem Installations-Tutorial.', en: 'Open vendor evaluation + architectural decision-making instead of a click-through install.' },
  },
  {
    bad: { de: 'Austausch von 15 Arbeitsplatz-PCs in der Buchhaltung', en: 'Replacing 15 office PCs in Accounting' },
    good: { de: 'Konzeption und Einführung einer automatisierten Software- und OS-Verteilung (Deployment) für 120 Clients', en: 'Design and rollout of automated OS & software deployment for 120 endpoints' },
    reason: { de: 'Ausreichende fachliche Tiefe für FISI AO 2020 statt reiner Fleißarbeit.', en: 'Sufficient FISI architectural complexity instead of repetitive hardware swapping.' },
  },
];

export type OralDomainId = 'all' | 'network' | 'security' | 'virtualization' | 'storage' | 'server_itil' | 'business';

export interface FachgespraechCard {
  id: string;
  domain: Exclude<OralDomainId, 'all'>;
  difficulty: 1 | 2 | 3;
  question: LocalizedText;
  examinerTrap: LocalizedText;
  expectedCriteria: LocalizedText[];
  modelAnswer: LocalizedText;
}

export const FACHGESPRAECH_CARDS: FachgespraechCard[] = [
  // Network
  {
    id: 'fg_net_1',
    domain: 'network',
    difficulty: 2,
    question: {
      de: 'Sie trennen in Ihrem Projekt Management, Server und Clients über VLANs. Wie kommunizieren die VLANs miteinander und wie verhindern Sie, dass ein Client ins Management-VLAN gelangt?',
      en: 'You segment Management, Servers, and Clients with VLANs. How do VLANs communicate, and how do you stop clients reaching Management?',
    },
    examinerTrap: {
      de: 'Prüfer haken sofort nach: „Reicht ein normaler Layer-2-Switch für Inter-VLAN-Routing?" — Nein!',
      en: 'Examiners probe: "Does a plain Layer-2 switch perform inter-VLAN routing?" — No!',
    },
    expectedCriteria: [
      { de: 'Layer-3-Instanz benennen (Router-on-a-Stick mit 802.1Q-Subinterfaces oder L3-Switch mit SVIs)', en: 'Name Layer-3 routing (Router-on-a-Stick 802.1Q or L3 switch SVIs)' },
      { de: 'Zugriffskontrolle über Firewall-Regeln / ACLs am Layer-3-Übergang (Whitelist statt Any-Any)', en: 'Enforce ACLs/Firewall rules at Layer-3 gateway (whitelist)' },
      { de: 'Switch-Port-Hardening erwähnen (Access-Ports fest zuweisen, ungenutzte Ports shutdown, 802.1X)', en: 'Mention switch port hardening (static access ports, shutdown unused, 802.1X)' },
    ],
    modelAnswer: {
      de: 'VLANs trennen Broadcast-Domänen auf Layer 2. Für den Verkehr zwischen VLANs ist zwingend eine Layer-3-Instanz nötig — idealerweise eine Firewall (für Stateful Inspection) oder ein L3-Switch mit ACLs. Zwischen Client- und Management-VLAN gilt Deny-All; nur dedizierte Admin-Jump-Hosts dürfen per SSH/HTTPS ins Management-VLAN.',
      en: 'VLANs separate Layer-2 broadcast domains. Cross-VLAN routing requires Layer 3 — ideally a stateful firewall or L3 switch with ACLs. Client-to-Management is denied by default; only hardened admin jump hosts may access Management via SSH/HTTPS.',
    },
  },
  {
    id: 'fg_net_2',
    domain: 'network',
    difficulty: 2,
    question: {
      de: 'Warum haben Sie im Projekt IPv4 mit RFC-1918-Adressen genutzt und nicht direkt IPv6? Wie sähe eine Migration auf Dual-Stack aus?',
      en: 'Why did your project use private RFC-1918 IPv4 instead of IPv6? How would a Dual-Stack migration look?',
    },
    examinerTrap: {
      de: 'Prüfer fragen gerne: „Braucht man bei IPv6 noch NAT oder ARP?" — Nein! NDP ersetzt ARP, GUA/ULA ersetzt NAT.',
      en: 'Examiners ask: "Does IPv6 still need NAT or ARP?" — No! NDP replaces ARP.',
    },
    expectedCriteria: [
      { de: 'Bestandsumgebung & Kompatibilität begründen, aber IPv6-Zukunftsfähigkeit kennen', en: 'Justify legacy compatibility while showing IPv6 readiness' },
      { de: 'Dual-Stack erklären (IPv4 + IPv6 parallel auf denselben Interfaces, /64 Standard-Subnetze)', en: 'Explain Dual-Stack (parallel IPv4 + IPv6, /64 standard subnets)' },
      { de: 'SLAAC (ICMPv6 RA) vs. DHCPv6 sowie ULA (fd00::/8) vs. GUA (2000::/3) sauber benennen', en: 'Distinguish SLAAC vs. DHCPv6 and ULA (fd00::/8) vs. GUA (2000::/3)' },
    ],
    modelAnswer: {
      de: 'Da bestehende Fachanwendungen noch IPv4-gebunden sind, wurde zunächst RFC 1918 genutzt. Für die Migration empfiehlt sich Dual-Stack: Jedes VLAN erhält zusätzlich ein /64-Präfix (GUA vom Provider oder ULA fd00::/8 intern). Firewall-Regeln müssen zwingend für beide Protokollfamilien gepflegt werden!',
      en: 'Legacy apps required IPv4 first. Migration follows Dual-Stack: each VLAN receives a parallel /64 prefix (GUA or internal ULA fd00::/8), with matching firewall policies maintained for both IPv4 and IPv6.',
    },
  },
  {
    id: 'fg_net_3',
    domain: 'network',
    difficulty: 3,
    question: {
      de: 'Wie garantieren Sie Ausfallsicherheit am Netzwerk-Uplink (Switch ↔ Core / Router)? Was ist der Unterschied zwischen STP und LACP?',
      en: 'How do you guarantee uplink redundancy? What is the difference between STP and LACP?',
    },
    examinerTrap: {
      de: 'Falle: STP bündelt KEINE Bandbreite, sondern blockiert redundante Pfade gegen Switching-Loops!',
      en: 'Trap: STP does NOT aggregate bandwidth — it blocks redundant links to prevent loops!',
    },
    expectedCriteria: [
      { de: 'STP/RSTP (802.1w): Verhindert Layer-2-Broadcast-Stürme durch Blockieren redundanter Pfade (Failover, keine Bandbreiten-Addierung)', en: 'STP/RSTP prevents L2 loops by blocking redundant paths (failover only)' },
      { de: 'LACP (802.3ad): Bündelt mehrere physische Links logisch zu einem Kanal (Bandbreite + Redundanz)', en: 'LACP (802.3ad) aggregates multiple physical links logically (bandwidth + redundancy)' },
      { de: 'Für echte Switch-Ausfallsicherheit zusätzlich Stacking / MLAG oder Redundanz-Gateway (VRRP/HSRP)', en: 'True switch redundancy adds Stacking/MLAG or FHRP (VRRP/HSRP)' },
    ],
    modelAnswer: {
      de: 'STP/RSTP verhindert Broadcast-Stürme, indem es redundante Pfade blockiert und erst bei Ausfall umschaltet. LACP (802.3ad) bündelt dagegen zwei oder mehr Kabel aktiv zu einem logischen Link — so nutzen wir volle Bandbreite und überstehen Kabelausfälle unterbrechungsfrei.',
      en: 'STP/RSTP prevents switching loops by blocking redundant links until failover. LACP (802.3ad) actively bundles links into one logical channel, combining higher throughput with seamless link failover.',
    },
  },

  // Security
  {
    id: 'fg_sec_1',
    domain: 'security',
    difficulty: 2,
    question: {
      de: 'Welche konkreten TOMs nach Art. 32 DSGVO haben Sie in Ihrem Projekt umgesetzt — und wann bräuchten Sie einen AV-Vertrag (Art. 28)?',
      en: 'Which concrete GDPR Art. 32 TOMs did you implement — and when would you need a Data Processing Agreement (Art. 28)?',
    },
    examinerTrap: {
      de: 'Floskeln wie „wir haben eine Firewall" reichen nicht — Prüfer wollen konkrete Zuordnung zu den Schutzzielen!',
      en: 'Vague phrases like "we have a firewall" fail — map concrete measures to protection goals!',
    },
    expectedCriteria: [
      { de: 'Vertraulichkeit: TLS 1.3, Rollen/RBAC (Least Privilege), MFA, verschlüsselte Datenträger', en: 'Confidentiality: TLS 1.3, RBAC least privilege, MFA, disk encryption' },
      { de: 'Verfügbarkeit & Belastbarkeit: RAID, USV, 3-2-1-1-0 Backup + getestetes Restore', en: 'Availability: RAID, UPS, 3-2-1-1-0 backup with verified restores' },
      { de: 'AVV nach Art. 28 DSGVO sobald ein externer Dienstleister (Cloud, SaaS, Fernwartung) Zugriff auf personenbezogene Daten erhält', en: 'Art. 28 DPA whenever an external vendor (cloud, SaaS, remote support) can access personal data' },
    ],
    modelAnswer: {
      de: 'Für Vertraulichkeit sorgen TLS 1.3, SSH-Keys mit MFA und RBAC nach Least Privilege. Für Verfügbarkeit sorgen RAID, USV und ein unveränderliches (immutable) Backup. Ein AV-Vertrag nach Art. 28 DSGVO ist immer dann Pflicht, wenn Externe — etwa ein Cloud-Hoster oder ein Fernwartungspartner — auf personenbezogene Daten zugreifen könnten.',
      en: 'Confidentiality is enforced via TLS 1.3, key-based SSH with MFA, and least-privilege RBAC. Availability uses RAID, UPS, and immutable backups. An Art. 28 DPA is mandatory whenever any third party (cloud host or remote support vendor) can access personal data.',
    },
  },
  {
    id: 'fg_sec_2',
    domain: 'security',
    difficulty: 3,
    question: {
      de: 'Wie unterscheidet sich symmetrische von asymmetrischer Verschlüsselung — und wie kombiniert TLS 1.3 beide Verfahren?',
      en: 'How does symmetric differ from asymmetric encryption — and how does TLS 1.3 combine both?',
    },
    examinerTrap: {
      de: 'Prüfer fragen fast immer nach: „Was ist Perfect Forward Secrecy (PFS)?"',
      en: 'Examiners almost always follow up: "What is Perfect Forward Secrecy (PFS)?"',
    },
    expectedCriteria: [
      { de: 'Symmetrisch (AES-256-GCM / ChaCha20): sehr schnell für Nutzdaten, aber Schlüsselaustauschproblem', en: 'Symmetric (AES-256-GCM): fast for bulk traffic, key-exchange challenge' },
      { de: 'Asymmetrisch (RSA/ECDSA + X.509-Zertifikat): Authentifizierung des Servers & sicherer Schlüsselaustausch', en: 'Asymmetric (RSA/ECDSA + X.509): authenticates server & secures key exchange' },
      { de: 'TLS 1.3 nutzt ECDHE für ephemeren Sitzungsschlüssel → Perfect Forward Secrecy (alter Traffic bleibt selbst bei Key-Leak sicher)', en: 'TLS 1.3 enforces ECDHE ephemeral keys → PFS protects past sessions even if long-term private key leaks' },
    ],
    modelAnswer: {
      de: 'Im TLS-1.3-Handshake weist der Server seine Identität über ein X.509-Zertifikat (asymmetrisch) nach. Über ECDHE handeln Client und Server einen einmaligen symmetrischen Sitzungsschlüssel aus (Perfect Forward Secrecy). Alle Nutzdaten laufen anschließend hochperformant symmetrisch über AES-GCM oder ChaCha20.',
      en: 'During the TLS 1.3 handshake, the server proves identity via an X.509 certificate (asymmetric), then client and server negotiate an ephemeral symmetric session key via ECDHE (PFS). Bulk payload data then runs rapidly using AES-GCM or ChaCha20.',
    },
  },
  {
    id: 'fg_sec_3',
    domain: 'security',
    difficulty: 2,
    question: {
      de: 'Was ist der Unterschied zwischen IDS, IPS und einer WAF — und wo platzieren Sie diese im Netzwerk?',
      en: 'What differentiates IDS, IPS, and a WAF — and where do you place them?',
    },
    examinerTrap: {
      de: 'Falle: Ein IDS blockiert NICHT aktiv! Es erzeugt nur Alarme (False Positives vs. False Negatives kennen!).',
      en: 'Trap: An IDS does NOT actively block traffic — it only alerts!',
    },
    expectedCriteria: [
      { de: 'IDS: Passiv am Mirror-/SPAN-Port, erkennt Signaturen/Anomalien und alarmiert (z. B. ins SIEM)', en: 'IDS: Passive on SPAN/mirror port, alerts to SIEM' },
      { de: 'IPS: Sitzt inline im Datenpfad und verwirft bösartige Pakete aktiv (Risiko: False Positives können legitimen Betrieb stören)', en: 'IPS: Inline, drops malicious packets actively (watch false positives)' },
      { de: 'WAF: Arbeitet auf Layer 7 (HTTP/HTTPS) vor Webservern gegen SQLi, XSS & OWASP Top 10', en: 'WAF: Operates at Layer 7 (HTTP/S) protecting against SQLi, XSS & OWASP Top 10' },
    ],
    modelAnswer: {
      de: 'Ein IDS lauscht passiv und meldet Angriffe ans SIEM, ohne den Verkehr zu verlangsamen. Ein IPS steht inline und blockiert Pakete in Echtzeit. Für Webanwendungen in der DMZ ergänzt eine Layer-7-WAF den Schutz gezielt gegen SQL-Injection, XSS und Brute-Force.',
      en: 'An IDS monitors passively and alerts a SIEM without adding latency. An IPS sits inline and blocks packets in real time. A Layer-7 WAF sits in front of DMZ web apps to stop SQLi, XSS, and OWASP Top 10 attacks.',
    },
  },

  // Virtualization & Cloud
  {
    id: 'fg_virt_1',
    domain: 'virtualization',
    difficulty: 2,
    question: {
      de: 'Sie planen einen 2-Knoten-HA-Cluster. Welches Risiko besteht bei einem Netzwerkabbruch zwischen den Hosts — und wie lösen Sie es?',
      en: 'You plan a 2-node HA cluster. What risk arises if the cluster link breaks — and how do you solve it?',
    },
    examinerTrap: {
      de: 'Das Zauberwort lautet „Split-Brain" + „Quorum" + „3. Witness/QDevice" + „STONITH/Fencing"!',
      en: 'Key terms examiners listen for: Split-Brain, Quorum, 3rd Witness/QDevice, and STONITH/Fencing!',
    },
    expectedCriteria: [
      { de: 'Split-Brain-Gefahr benennen (beide Hosts halten sich für aktiv → Datenkorruption am Shared Storage)', en: 'Identify Split-Brain (both nodes assume active → shared storage corruption)' },
      { de: 'Quorum-Formel kennen: Mehrheit > 50 % der Stimmen; bei 2 Knoten unmöglich ohne 3. Stimme', en: 'Quorum requires > 50% votes; impossible with 2 equal nodes' },
      { de: 'Lösung: 3. Knoten oder leichtgewichtiger Witness/QDevice plus STONITH-Fencing (IPMI/PDU-Abschaltung)', en: 'Solution: 3rd node or lightweight Witness/QDevice plus STONITH fencing' },
    ],
    modelAnswer: {
      de: 'Bei einem 2-Knoten-Cluster droht Split-Brain: Verlieren beide Hosts die Heartbeat-Verbindung, versuchen beide dieselben VMs zu starten und zerstören das Shared Storage. Lösung: Ein dritter Knoten oder ein externer Witness/QDevice sorgt für eine ungerade Stimmenzahl (Quorum ≥ 2 von 3), ergänzt um STONITH-Fencing.',
      en: 'A 2-node cluster risks Split-Brain: if the heartbeat breaks, both hosts may start the same VMs and corrupt shared storage. Adding a 3rd node or external Witness/QDevice establishes an odd quorum (2 of 3), reinforced by STONITH fencing.',
    },
  },
  {
    id: 'fg_virt_2',
    domain: 'virtualization',
    difficulty: 2,
    question: {
      de: 'Wann entscheiden Sie sich im Betrieb für Docker-Container statt klassischer virtueller Maschinen?',
      en: 'When do you choose Docker containers over traditional virtual machines?',
    },
    examinerTrap: {
      de: 'Prüfer fragen nach: „Wo liegen die Daten eines Containers nach einem Neustart?" — Nur in Volumes/Bind-Mounts!',
      en: 'Follow-up trap: "Where does container data go on recreate?" — Only Volumes/Bind-Mounts persist!',
    },
    expectedCriteria: [
      { de: 'Architektur-Unterschied: VM virtualisiert Hardware inkl. eigenem Gast-OS; Container teilen sich den Host-Kernel (cgroups/namespaces)', en: 'VMs include full guest OS; containers share host kernel (cgroups/namespaces)' },
      { de: 'Pro Container: Sekunden-Start, geringer RAM-Overhead, konsistente Dev/Prod-Images', en: 'Container pros: instant boot, minimal overhead, immutable reproducible builds' },
      { de: 'Pro VM: Stärkere Sicherheits-Isolation, unterschiedliche OS-Kernel (z. B. Windows neben Linux)', en: 'VM pros: stronger kernel isolation, mixed OS types (Windows + Linux)' },
    ],
    modelAnswer: {
      de: 'Container eignen sich ideal für skalierbare Linux-Microservices, schnelle Deployments und geringen Ressourcenbedarf, da sie den Host-Kernel teilen. Klassische VMs bleiben erste Wahl bei strikter Mandantentrennung, gemischten OS-Welten (Windows AD + Linux) oder strengen Compliance-Vorgaben.',
      en: 'Containers excel for scalable Linux microservices, fast CI/CD rollouts, and low overhead by sharing the host kernel. VMs remain preferred for strict multi-tenant isolation, mixed OS workloads, or heavy compliance boundaries.',
    },
  },

  // Storage & Backup
  {
    id: 'fg_sto_1',
    domain: 'storage',
    difficulty: 2,
    question: {
      de: 'Sie haben ein RAID 6 eingerichtet — reicht das als Schutz vor Datenverlust? Und wie schützt Ihr Backup-Konzept gegen Ransomware?',
      en: 'You configured RAID 6 — is that sufficient against data loss? And how does your backup stop ransomware?',
    },
    examinerTrap: {
      de: 'Niemals sagen „RAID ist ein Backup"! RAID schützt nur vor Hardware-Plattenausfall (Verfügbarkeit).',
      en: 'Never claim RAID is a backup! RAID only guards against physical drive failure.',
    },
    expectedCriteria: [
      { de: 'Klar abgrenzen: RAID erhöht Verfügbarkeit bei Disk-Ausfall, schützt aber NICHT vor Ransomware, versehentlichem Löschen oder Brand', en: 'Distinguish: RAID provides hardware availability, NOT protection from ransomware/deletion/fire' },
      { de: '3-2-1-1-0-Regel nennen (3 Kopien, 2 Medien, 1 Offsite, 1 Offline/Immutable, 0 Fehler im Restore-Test)', en: 'Cite 3-2-1-1-0 rule (immutable/air-gapped copy + verified restores)' },
      { de: 'RTO & RPO aus den Geschäftsanforderungen ableiten + Backup-Server aus der produktiven AD-Domäne herauslösen!', en: 'Derive RTO/RPO from business impact + keep backup server off the production AD domain!' },
    ],
    modelAnswer: {
      de: 'RAID 6 schützt ausschließlich gegen den gleichzeitigen Ausfall von bis zu zwei Festplatten, niemals vor Ransomware oder Bedienfehlern. Gegen Ransomware setzen wir die 3-2-1-1-0-Regel um: mindestens eine unveränderliche (Immutable/WORM) oder Air-Gap-Kopie, einen Backup-Server außerhalb der Windows-Domäne und dokumentierte Restore-Tests.',
      en: 'RAID 6 only survives up to two simultaneous disk failures, never ransomware or human error. Against ransomware we enforce 3-2-1-1-0: an immutable/air-gapped copy, a backup server isolated from the AD domain, and scheduled restore drills.',
    },
  },
  {
    id: 'fg_sto_2',
    domain: 'storage',
    difficulty: 3,
    question: {
      de: 'Erklären Sie den Unterschied zwischen NAS und SAN — und warum schaltet man bei iSCSI-SAN oft Jumbo Frames & MPIO ein?',
      en: 'Explain NAS vs. SAN — and why do iSCSI SANs often use Jumbo Frames & MPIO?',
    },
    examinerTrap: {
      de: 'Prüfer prüfen: „Welche MTU haben Jumbo Frames und wo muss sie überall gesetzt sein?" — MTU 9000 durchgängig auf allen beteiligten Ports/Switches!',
      en: 'Follow-up: "What MTU are Jumbo Frames and where must it be configured?" — MTU 9000 end-to-end!',
    },
    expectedCriteria: [
      { de: 'NAS = File-Level-Zugriff (SMB/NFS) über reguläres LAN; SAN = Block-Level (LUNs) über FC oder dediziertes iSCSI-Netz', en: 'NAS = file-level (SMB/NFS); SAN = block-level LUNs via FC or dedicated iSCSI' },
      { de: 'Jumbo Frames (MTU 9000 statt 1500) reduzieren Header-Overhead & CPU-Last bei großen Storage-Blöcken', en: 'Jumbo Frames (MTU 9000) lower packet overhead & CPU load for large blocks' },
      { de: 'MPIO (Multipath I/O) sorgt für Redundanz und Lastverteilung über mindestens zwei getrennte Pfade/Switches', en: 'MPIO provides path redundancy and load balancing across separate switches' },
    ],
    modelAnswer: {
      de: 'Ein NAS stellt Dateien über SMB/NFS bereit, während ein SAN rohe Datenblöcke (LUNs) direkt ans Betriebssystem oder den Hypervisor liefert. Bei iSCSI steigern durchgehende Jumbo Frames (MTU 9000) die Effizienz, während MPIO über getrennte Subnetze/Switches sowohl Ausfallsicherheit als auch höheren Durchsatz garantiert.',
      en: 'NAS exposes files over SMB/NFS, whereas SAN presents raw block LUNs directly to servers/hypervisors. For iSCSI, end-to-end Jumbo Frames (MTU 9000) reduce framing overhead, while MPIO across redundant paths delivers failover and throughput.',
    },
  },

  // Server, Linux & ITIL
  {
    id: 'fg_srv_1',
    domain: 'server_itil',
    difficulty: 2,
    question: {
      de: 'Wie überwachen Sie Ihr neu eingeführtes System im Produktivbetrieb? Warum reicht ein einfacher ICMP-Ping im Monitoring nicht aus?',
      en: 'How will you monitor your newly deployed system in production? Why is ICMP Ping alone insufficient?',
    },
    examinerTrap: {
      de: 'Prüfer lieben die Folgefrage: „Welches Protokoll nutzen Sie für Switch-Metriken — SNMPv2c oder SNMPv3?" — Immer SNMPv3 authPriv!',
      en: 'Follow-up favorite: "SNMPv2c or SNMPv3?" — Always SNMPv3 authPriv!',
    },
    expectedCriteria: [
      { de: 'Ping prüft nur Layer-3-Erreichbarkeit — ein abgestürzter Dienst (HTTP 500, volle Platte, gestoppte DB) bleibt unbemerkt', en: 'Ping only tests L3 reachability — misses crashed services, full disks, or HTTP 500s' },
      { de: 'Konkrete Metriken nennen: CPU, RAM, Disk-Füllstand, Dienst-Status, Zertifikatsablauf, Backup-Erfolg', en: 'Name real metrics: CPU, RAM, disk %, service health, TLS cert expiry, backup status' },
      { de: 'Sichere Protokolle (SNMPv3 authPriv, HTTPS-Exporter/Agent) + Schwellenwerte (Warning/Critical) + Alarmierung (Ticket/Mail)', en: 'Secure collection (SNMPv3 authPriv / TLS agent) + Warning/Critical thresholds + alerting' },
    ],
    modelAnswer: {
      de: 'Ein Ping beweist nur, dass der IP-Stack antwortet — nicht, dass Webserver, Datenbank oder Festplattenplatz gesund sind. Produktiv überwachen wir Dienste aktiv auf Anwendungsebene, Systemmetriken per Agent/SNMPv3 (authPriv) und Zertifikatslaufzeiten mit gestuften Warning/Critical-Schwellenwerten inklusive automatischer Ticket-Erstellung.',
      en: 'Ping only proves the IP stack responds, not that services, DBs, or disk space are healthy. Production monitoring checks application endpoints, host metrics via TLS agents or SNMPv3 (authPriv), and cert expiry with tiered Warning/Critical alerts.',
    },
  },
  {
    id: 'fg_srv_2',
    domain: 'server_itil',
    difficulty: 2,
    question: {
      de: 'Ein Linux-Server meldet „No space left on device", obwohl die physische Platte erweitert wurde. Wie lösen Sie das mit LVM im laufenden Betrieb?',
      en: 'A Linux server reports "No space left on device" after expanding the virtual disk. How do you fix this online with LVM?',
    },
    examinerTrap: {
      de: 'Falle: Oft vergessen Azubis, dass nach `lvextend` auch das Dateisystem (ext4/xfs) vergrößert werden muss (`-r`)!',
      en: 'Trap: Forgetting to expand the filesystem after `lvextend` (use `-r` or `resize2fs`/`xfs_growfs`)!',
    },
    expectedCriteria: [
      { de: 'LVM-Schichten korrekt nennen: Physical Volume (PV) → Volume Group (VG) → Logical Volume (LV) → Filesystem', en: 'Name LVM stack: PV → VG → LV → Filesystem' },
      { de: 'Befehlsfolge kennen: Partition/PV erweitern (`pvresize`), LV + Dateisystem online vergrößern (`lvextend -r -l +100%FREE`)', en: 'Commands: `pvresize` then `lvextend -r -l +100%FREE`' },
      { de: 'Vorab-Sicherheit: Snapshot/Backup + `df -h` / `df -i` (auch Inode-Erschöpfung prüfen!)', en: 'Check `df -h` and `df -i` (inodes!) and ensure backup exists first' },
    ],
    modelAnswer: {
      de: 'Zuerst prüfe ich mit `df -h` und `df -i` Speicherplatz und Inodes. Anschließend vergrößere ich das Physical Volume (`pvresize`), prüfe freien Platz in der Volume Group (`vgs`) und erweitere das Logical Volume samt ext4/XFS-Dateisystem online in einem Schritt per `lvextend -r -l +100%FREE /dev/vg/lv`.',
      en: 'First I verify space and inodes via `df -h` and `df -i`. Then I expand the PV (`pvresize`), verify free VG space (`vgs`), and grow both the LV and filesystem online via `lvextend -r -l +100%FREE /dev/vg/lv`.',
    },
  },

  // Business & Law (Kaufmännischer Teil!)
  {
    id: 'fg_biz_1',
    domain: 'business',
    difficulty: 2,
    question: {
      de: 'Ihre Projektkosten betragen 4.800 € (Hardware + Ihre 40 Projektstunden). Wie begründen Sie gegenüber der Geschäftsführung, dass sich das Projekt wirtschaftlich lohnt?',
      en: 'Your project costs €4,800 (hardware + 40 hours labor). How do you justify ROI to executive management?',
    },
    examinerTrap: {
      de: 'Viele Azubis vergessen ihren eigenen internen Stundensatz in der Projektkalkulation — Prüfer bemängeln das sofort!',
      en: 'Many apprentices forget to price their own 40 internal hours — examiners always catch this!',
    },
    expectedCriteria: [
      { de: 'Vollständige Projektkosten (CapEx: Hardware/Lizenzen + interne Personalkosten 40h × Stundensatz; OpEx: Strom/Wartung)', en: 'Full cost model (CapEx + 40h internal labor + ongoing OpEx)' },
      { de: 'Amortisationsrechnung vorrechnen: Investition / jährliche Einsparung (z. B. gesparte Admin-Stunden, Strom oder Ausfallkosten)', en: 'Calculate payback: Investment / Annual Savings (admin time, power, downtime avoided)' },
      { de: 'Qualitative Nutzenfaktoren ergänzen (DSGVO-Compliance, weniger Ausfallrisiko, Skalierbarkeit)', en: 'Add qualitative benefits (GDPR compliance, reduced outage risk, scalability)' },
    ],
    modelAnswer: {
      de: 'Ich stelle die Gesamtkosten (Hardware, Lizenzen und meine 40 Projektstunden zum internen Verrechnungssatz) den messbaren Einsparungen gegenüber — etwa 3 Stunden Admin-Aufwand pro Woche weniger (~7.800 €/Jahr) oder vermiedene Ausfallkosten. Damit amortisiert sich das Projekt in unter 8 Monaten und senkt zusätzlich unser Sicherheitsrisiko.',
      en: 'I compare total costs (hardware, licenses, and my 40 hours at internal labor rate) against measurable annual savings (e.g., 3 saved admin hours/week ≈ €7,800/year plus reduced downtime). The solution pays back in under 8 months while lowering compliance risk.',
    },
  },
  {
    id: 'fg_biz_2',
    domain: 'business',
    difficulty: 2,
    question: {
      de: 'Sie haben in Ihrem Projekt eine Nutzwertanalyse erstellt. Warum reicht es nicht aus, einfach das billigste Angebot zu wählen — und wo liegen die Grenzen einer Nutzwertanalyse?',
      en: 'You built a weighted scoring matrix. Why not just pick the cheapest offer — and what are the limits of weighted scoring?',
    },
    examinerTrap: {
      de: 'Prüfer testen kritisches Denken: „Ist eine Nutzwertanalyse 100 % objektiv?" — Nein, Gewichtung & Punktvergabe enthalten subjektive Anteile!',
      en: 'Examiners test critical thinking: "Is weighted scoring 100% objective?" — No, weights and ratings carry subjectivity!',
    },
    expectedCriteria: [
      { de: 'Billigstes Angebot ignoriert versteckte Folgekosten (TCO), fehlende Features, schlechte SLAs oder Sicherheitsmängel', en: 'Cheapest quote ignores TCO, missing features, weak SLAs, or security gaps' },
      { de: 'Vorteil NWA: Macht qualitative & quantitative Kriterien transparent vergleichbar', en: 'Pro: Makes qualitative and quantitative criteria transparently comparable' },
      { de: 'Grenze NWA: Subjektive Gewichtung — daher Kriterien vorab mit Fachabteilung/Auftraggeber abstimmen + K.o.-Kriterien definieren!', en: 'Limit: Subjective weighting — mitigate by agreeing weights upfront with stakeholders + defining hard knock-out criteria!' },
    ],
    modelAnswer: {
      de: 'Der reine Kaufpreis blendet Betriebskosten (TCO), Support-SLAs und Sicherheitsfunktionen aus. Die Nutzwertanalyse macht diese Faktoren nachvollziehbar vergleichbar. Ihre Grenze liegt in der subjektiven Gewichtung — deshalb wurden die Kriterien vorab mit der IT-Leitung festgelegt und durch feste K.o.-Kriterien (z. B. DSGVO-Konformität) abgesichert.',
      en: 'Upfront price ignores TCO, SLA quality, and security capabilities. Weighted scoring makes these criteria transparently comparable. Because weights can be subjective, we aligned them with stakeholders beforehand and paired them with mandatory knock-out criteria.',
    },
  },
];
