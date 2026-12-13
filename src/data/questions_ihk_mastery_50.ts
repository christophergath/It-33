import type { Question } from '../types/curriculum';

/**
 * 50 Psychometrically Balanced IHK FISI Mastery Questions (DE/EN)
 * - Balanced distractor lengths (zero "longest-answer-is-correct" cueing)
 * - Plausible technical misconceptions across M4 (10), M5 (8), M2 (7), M1 (7), M3 (6), M6 (6), M8 (6)
 */
export const QUESTIONS_IHK_MASTERY_50: Question[] = [
  // =========================================================================
  // M4: CLOUD & VIRTUALISIERUNG (10 Fragen)
  // =========================================================================
  {
    id: 'im50_m4_1',
    moduleId: 'M4',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Worin liegt der wesentliche Architekturunterschied zwischen Containern (z. B. Docker) und klassischen virtuellen Maschinen?',
      en: 'What is the core architectural difference between containers (e.g., Docker) and classic virtual machines?',
    },
    options: [
      {
        de: 'Container emulieren pro Instanz ein eigenes BIOS inklusive virtuellem PCI-Bus und eigenem Gast-Kernel',
        en: 'Containers emulate an individual BIOS per instance including a virtual PCI bus and dedicated guest kernel',
      },
      {
        de: 'Container teilen sich den Host-OS-Kernel und isolieren Prozesse per Namespaces und cgroups',
        en: 'Containers share the host OS kernel and isolate processes via namespaces and cgroups',
      },
      {
        de: 'Virtuelle Maschinen teilen sich denselben Betriebssystem-Kernel, trennen jedoch nur Dateipfade',
        en: 'Virtual machines share the exact same OS kernel while only separating filesystem mount paths',
      },
      {
        de: 'Container benötigen zwingend einen Typ-1-Hypervisor auf Bare-Metal-Hardware ohne Host-Betriebssystem',
        en: 'Containers strictly require a Type-1 bare-metal hypervisor running without any host operating system',
      },
    ],
    correctIndices: [1],
    distractorFeedback: {
      0: {
        de: 'Das beschreibt eine vollvirtualisierte VM, nicht einen Container.',
        en: 'That describes a full virtual machine, not a container.',
      },
      3: {
        de: 'Container laufen auf einem Host-Betriebssystem (z. B. Linux), nicht direkt als Bare-Metal-Hypervisor.',
        en: 'Containers run on top of a host OS (e.g., Linux), not directly as a bare-metal hypervisor.',
      },
    },
    explanation: {
      de: 'Container nutzen den Kernel des Host-Betriebssystems gemeinsam und trennen Prozesse, Netzwerke und Ressourcen über Linux-Namespaces und cgroups. Dadurch starten sie in Millisekunden und verbrauchen deutlich weniger RAM als VMs mit eigenem Gast-OS.',
      en: 'Containers share the host OS kernel and isolate processes, networking, and resources via Linux namespaces and cgroups, giving fast startup and low memory overhead compared to full guest-OS VMs.',
    },
    tags: ['Docker', 'Container', 'Virtualisierung'],
  },
  {
    id: 'im50_m4_2',
    moduleId: 'M4',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'In einem Kubernetes-Cluster soll eine Webanwendung nach dem Ausfall eines Pods automatisch neu gestartet und auf 3 Replikate gehalten werden. Welche Ressource übernimmt das?',
      en: 'In a Kubernetes cluster, a web app must automatically recreate failed Pods and maintain 3 replicas. Which resource handles this?',
    },
    options: [
      {
        de: 'Ein Kubernetes-Ingress, der eingehenden HTTPS-Traffic terminiert und an externe Loadbalancer weiterleitet',
        en: 'A Kubernetes Ingress terminating inbound HTTPS traffic and forwarding it to external load balancers',
      },
      {
        de: 'Eine ConfigMap, die Umgebungsvariablen und Konfigurationsdateien zentral im Cluster-Speicher ablegt',
        en: 'A ConfigMap storing environment variables and configuration files centrally inside cluster storage',
      },
      {
        de: 'Ein Deployment (mit ReplicaSet), das den Soll-Zustand der Pod-Anzahl fortlaufend überwacht',
        en: 'A Deployment (with ReplicaSet) that continuously reconciles the desired Pod replica count',
      },
      {
        de: 'Ein PersistentVolumeClaim, der dauerhaften Blockspeicher unabhängig vom Pod-Lebenszyklus anfordert',
        en: 'A PersistentVolumeClaim requesting durable block storage independent of individual Pod lifecycles',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Ein Deployment steuert über ein ReplicaSet den gewünschten Zustand (Desired State) und ersetzt ausgefallene Pods automatisch, bis die konfigurierte Replikat-Anzahl wieder erreicht ist.',
      en: 'A Deployment manages a ReplicaSet to enforce the desired replica state and automatically recreates failed Pods.',
    },
    tags: ['Kubernetes', 'Deployment', 'Cloud'],
  },
  {
    id: 'im50_m4_3',
    moduleId: 'M4',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Ein Unternehmen bucht eine verwaltete Datenbank als PaaS-Dienst in der Public Cloud. Wofür bleibt der Kunde im Shared-Responsibility-Modell weiterhin selbst verantwortlich?',
      en: 'A company subscribes to a managed PaaS database in the public cloud. Under the Shared Responsibility Model, what remains the customer’s duty?',
    },
    options: [
      {
        de: 'Austausch defekter Server-Netzteile und Wartung der physischen Zutrittskontrolle im Rechenzentrum',
        en: 'Replacing failed server power supplies and maintaining physical access controls inside the data center',
      },
      {
        de: 'Einspielen von Sicherheits-Updates für den zugrundeliegenden Bare-Metal-Hypervisor und Storage-Nodes',
        en: 'Applying security patches to the underlying bare-metal hypervisor and clustered storage nodes',
      },
      {
        de: 'Konfiguration der Datenbank-Zugriffsrechte, Verschlüsselung sensibler Daten und Anwendungslogik',
        en: 'Configuring database access permissions, protecting sensitive customer data, and application logic',
      },
      {
        de: 'Klimatisierung der Serverracks sowie redundante Anbindung an mehrere regionale Stromversorger',
        en: 'Cooling server racks and maintaining redundant connections to multiple regional power utilities',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Bei PaaS betreibt der Cloud-Anbieter Hardware, Hypervisor, OS und Datenbank-Engine. Der Kunde bleibt immer für seine Daten, Benutzerrechte, Rollen und die eigene Anwendung verantwortlich.',
      en: 'With PaaS, the cloud provider manages hardware, hypervisor, OS, and DB runtime. The customer remains responsible for data classification, IAM permissions, and application logic.',
    },
    tags: ['Cloud', 'PaaS', 'Shared Responsibility'],
  },
  {
    id: 'im50_m4_4',
    moduleId: 'M4',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 3,
    type: 'single',
    prompt: {
      de: 'Welche Voraussetzung ist für eine unterbrechungsfreie Live-Migration (z. B. vMotion) einer laufenden VM zwischen zwei Hypervisor-Hosts typischerweise erforderlich?',
      en: 'Which prerequisite is typically required for a zero-downtime live migration (e.g., vMotion) of a running VM between two hypervisor hosts?',
    },
    options: [
      {
        de: 'Die virtuelle Maschine muss vor dem Verschieben sauber heruntergefahren und als OVA-Archiv exportiert werden',
        en: 'The virtual machine must be gracefully shut down first and exported as a compressed OVA archive',
      },
      {
        de: 'Beide Hosts greifen auf gemeinsamen Shared Storage zu und besitzen kompatible CPU-Befehlssätze',
        en: 'Both hosts share access to common shared storage and expose compatible CPU instruction sets',
      },
      {
        de: 'Alle laufenden Anwendungen in der VM müssen zuvor manuell auf eine zweite IP-Adresse umkonfiguriert werden',
        en: 'All running applications inside the VM must be manually reconfigured to a second IP address beforehand',
      },
      {
        de: 'Beide Hypervisor-Hosts müssen zwingend über ein direktes Fibre-Channel-Kabel ohne Switch gekoppelt sein',
        en: 'Both hypervisor hosts must be linked via a direct point-to-point Fibre Channel cable without a switch',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Bei einer Live-Migration wird der Arbeitsspeicher im laufenden Betrieb über das Netzwerk kopiert. Gemeinsamer Speicher (SAN/NAS) und kompatible CPU-Features (z. B. EVC) verhindern Abstürze beim Umschalten.',
      en: 'Live migration transfers VM RAM over the network while running; shared storage (SAN/NAS) and compatible CPU instruction sets ensure seamless cutover.',
    },
    tags: ['Virtualisierung', 'Live-Migration', 'HA'],
  },
  {
    id: 'im50_m4_5',
    moduleId: 'M4',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Ein Administrator legt virtuelle Festplatten mit Thin Provisioning statt Thick Provisioning an. Welches konkrete Betriebsrisiko muss dabei aktiv überwacht werden?',
      en: 'An administrator creates virtual disks using Thin Provisioning instead of Thick Provisioning. Which operational risk must be actively monitored?',
    },
    options: [
      {
        de: 'Speicher-Überbuchung (Overcommitment), wodurch VMs bei voll laufendem Datastore plötzlich anhalten können',
        en: 'Storage overcommitment, which can cause running VMs to pause or crash if the underlying datastore fills up',
      },
      {
        de: 'Automatischer Verlust der RAID-Redundanz, weil Thin-Disks keine Paritätsblöcke auf dem Host erlauben',
        en: 'Automatic loss of RAID redundancy because thin virtual disks disallow parity blocks on host storage',
      },
      {
        de: 'Sofortige Reservierung des kompletten Maximalplatzes, was jede weitere VM auf dem Datastore blockiert',
        en: 'Immediate reservation of the entire maximum disk quota, blocking any additional VMs on that datastore',
      },
      {
        de: 'Vollständige Unfähigkeit zur Erstellung von VM-Snapshots während laufender Wartungsfenster',
        en: 'Complete inability to create hypervisor-level VM snapshots during scheduled maintenance windows',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Thin Provisioning belegt physisch nur tatsächlich geschriebene Blöcke. Werden mehr virtuelle Kapazitäten vergeben als physisch vorhanden sind, droht bei 100 % Auslastung ein harter VM-Stillstand — daher ist Storage-Monitoring Pflicht.',
      en: 'Thin provisioning allocates physical blocks on demand. Overcommitting storage without monitoring can exhaust the datastore and halt running VMs.',
    },
    tags: ['Virtualisierung', 'Thin Provisioning', 'Storage'],
  },
  {
    id: 'im50_m4_6',
    moduleId: 'M4',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Ein Team verwaltet Serverkonfigurationen per Infrastructure as Code (z. B. Ansible). Was bedeutet das Kernprinzip der Idempotenz?',
      en: 'A team manages server configurations with Infrastructure as Code (e.g., Ansible). What does the core principle of idempotency mean?',
    },
    options: [
      {
        de: 'Jedes Playbook darf aus Sicherheitsgründen pro Server genau einmal ausgeführt und danach gelöscht werden',
        en: 'For security reasons, every playbook may only execute once per server and must be purged afterward',
      },
      {
        de: 'Mehrfaches Ausführen derselben Konfiguration führt stets zum identischen Zielzustand ohne Seiteneffekte',
        en: 'Running the same configuration repeatedly always converges to the exact same desired state safely',
      },
      {
        de: 'Änderungen werden ausschließlich interaktiv per SSH-Dialog abgefragt und niemals automatisiert angewendet',
        en: 'Changes are prompted interactively over SSH dialogs and are never applied in unattended automation runs',
      },
      {
        de: 'Alle Zielserver werden bei jedem Lauf vollständig neu formatiert und anschließend aus dem Backup geladen',
        en: 'Every target server is completely wiped on each run and subsequently restored from a full disk backup',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Idempotenz bedeutet, dass wiederholte Durchläufe eines IaC-Skripts nur dann Änderungen vornehmen, wenn der Ist-Zustand vom Soll-Zustand abweicht — ein erneuter Lauf erzeugt keine doppelten Einträge oder Fehler.',
      en: 'Idempotency guarantees that applying a playbook multiple times produces the same target state without duplicating entries or causing unintended side effects.',
    },
    tags: ['IaC', 'Ansible', 'DevOps'],
  },
  {
    id: 'im50_m4_7',
    moduleId: 'M4',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Wann ist ein Multi-AZ-Deployment (mehrere Availability Zones) in einer Cloud-Region gegenüber einem Single-AZ-Setup die richtige Wahl?',
      en: 'When is a Multi-AZ deployment (multiple Availability Zones) within a cloud region preferable to a Single-AZ setup?',
    },
    options: [
      {
        de: 'Wenn die Anwendung ausschließlich lokale Offline-Verarbeitung ohne Internetanbindung auf dem Client ausführt',
        en: 'When the application runs strictly offline on local client hardware with no network dependency',
      },
      {
        de: 'Wenn der Ausfall eines kompletten Rechenzentrums-Brandabschnitts ohne Service-Ausfall abgefangen werden soll',
        en: 'When the failure of an entire data center building must be absorbed without application downtime',
      },
      {
        de: 'Wenn die Cloud-Lizenzkosten durch Verzicht auf jegliche Datenreplikation um mindestens die Hälfte sinken sollen',
        en: 'When cloud licensing costs must be cut in half by eliminating all forms of data replication',
      },
      {
        de: 'Wenn ein einziges Server-Rack ausreicht, solange zwei virtuelle Netzwerkkarten im selben Host aktiv sind',
        en: 'When a single physical server rack suffices as long as two virtual NICs are active on one host',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Availability Zones sind physisch getrennte Rechenzentren innerhalb einer Region mit eigener Strom- und Netzanbindung. Multi-AZ schützt zuverlässig vor Gebäude-, Strom- oder Kühlungsausfällen.',
      en: 'Availability Zones are physically isolated data centers within one region with independent power and networking, protecting workloads from single-facility outages.',
    },
    tags: ['Cloud', 'Multi-AZ', 'Hochverfügbarkeit'],
  },
  {
    id: 'im50_m4_8',
    moduleId: 'M4',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Warum sollten Datenbankdateien in Docker-Containern in einem Named Volume statt im beschreibbaren Container-Layer gespeichert werden?',
      en: 'Why should database files in Docker containers be stored in a Named Volume instead of the container’s writable layer?',
    },
    options: [
      {
        de: 'Container-Layer unterstützen grundsätzlich keine Dateien größer als 64 Megabyte im regulären Betrieb',
        en: 'Writable container layers fundamentally cannot hold individual files larger than 64 megabytes',
      },
      {
        de: 'Named Volumes entkoppeln Daten vom Container-Lebenszyklus, sodass sie beim Neuanlegen erhalten bleiben',
        en: 'Named volumes decouple data from the container lifecycle so data persists across container recreations',
      },
      {
        de: 'Daten im Container-Layer werden automatisch ohne Passwort über Port 80 im lokalen Netzwerk freigegeben',
        en: 'Files stored in the container layer are automatically exposed without passwords on local port 80',
      },
      {
        de: 'Named Volumes kompilieren SQL-Abfragen automatisch in Maschinencode für den Host-Prozessor',
        en: 'Named volumes automatically compile SQL queries into native machine code for the host CPU',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Der beschreibbare Layer eines Containers ist flüchtig (ephemeral) und geht beim Löschen oder Aktualisieren des Containers verloren. Volumes persistieren Daten sicher außerhalb des Containers.',
      en: 'A container’s writable layer is ephemeral and deleted when the container is removed. Named volumes persist database data independently.',
    },
    tags: ['Docker', 'Volumes', 'Container'],
  },
  {
    id: 'im50_m4_9',
    moduleId: 'M4',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    difficulty: 1,
    type: 'single',
    prompt: {
      de: 'Welcher Vorteil zeichnet einen Typ-1-Hypervisor (z. B. ESXi, Proxmox/KVM) im Serverbetrieb gegenüber einem Typ-2-Hypervisor (z. B. VirtualBox) aus?',
      en: 'What is the primary server-side advantage of a Type-1 hypervisor (e.g., ESXi, Proxmox/KVM) over a Type-2 hypervisor (e.g., VirtualBox)?',
    },
    options: [
      {
        de: 'Ein Typ-1-Hypervisor benötigt zwingend Windows 11 als grafische Oberfläche für jede einzelne virtuelle Maschine',
        en: 'A Type-1 hypervisor strictly requires Windows 11 as a graphical desktop host for every virtual machine',
      },
      {
        de: 'Ein Typ-1-Hypervisor läuft direkt auf der Hardware ohne vollwertiges Host-Desktop-OS und minimiert Overhead',
        en: 'A Type-1 hypervisor runs directly on hardware without a full desktop host OS, minimizing resource overhead',
      },
      {
        de: 'Ein Typ-1-Hypervisor kann pro physischem Server maximal zwei virtuelle Maschinen gleichzeitig ausführen',
        en: 'A Type-1 hypervisor can execute a maximum of two virtual machines simultaneously per physical server',
      },
      {
        de: 'Ein Typ-1-Hypervisor speichert alle VMs ausschließlich im flüchtigen Arbeitsspeicher ohne Festplatte',
        en: 'A Type-1 hypervisor keeps all virtual machines strictly inside volatile RAM without persistent disks',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Typ-1-Hypervisoren (Bare-Metal) greifen direkt auf CPU, RAM und Storage zu. Dadurch entfällt der Overhead eines vollständigen Host-Desktop-Betriebssystems, was Stabilität und Performance im Rechenzentrum steigert.',
      en: 'Type-1 bare-metal hypervisors schedule directly on hardware without a desktop host OS layer, providing higher efficiency and stability in production.',
    },
    tags: ['Hypervisor', 'Virtualisierung', 'Rechenzentrum'],
  },
  {
    id: 'im50_m4_10',
    moduleId: 'M4',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche Aufgabe übernimmt ein Kubernetes-Ingress-Controller vor mehreren internen Web-Services?',
      en: 'What role does a Kubernetes Ingress Controller perform in front of multiple internal web services?',
    },
    options: [
      {
        de: 'Er verteilt eingehenden HTTP/HTTPS-Verkehr anhand von Hostnamen und URL-Pfaden auf interne Services',
        en: 'It routes incoming HTTP/HTTPS traffic by hostname and URL path to the appropriate internal services',
      },
      {
        de: 'Er verschlüsselt lokale Festplatten-Partitionen auf den Worker-Nodes mittels BitLocker oder LUKS',
        en: 'It encrypts local disk partitions on worker nodes using full-disk BitLocker or LUKS volumes',
      },
      {
        de: 'Er ersetzt den internen Cluster-DNS-Dienst und weist jedem Pod manuell eine statische MAC-Adresse zu',
        en: 'It replaces internal cluster DNS and manually assigns static hardware MAC addresses to each Pod',
      },
      {
        de: 'Er synchronisiert Container-Images über FTP zwischen dem Entwickler-Laptop und den Worker-Nodes',
        en: 'It synchronizes container images over FTP between developer laptops and production worker nodes',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Ein Ingress arbeitet auf Layer 7 (HTTP/HTTPS) und erlaubt pfad- und hostbasiertes Routing sowie zentrale TLS-Terminierung über eine einzige öffentliche IP-Adresse.',
      en: 'An Ingress operates at Layer 7 (HTTP/HTTPS), enabling host/path-based routing and centralized TLS termination behind a single external entry point.',
    },
    tags: ['Kubernetes', 'Ingress', 'Reverse Proxy'],
  },

  // =========================================================================
  // M5: STORAGE, RAID & BACKUP (8 Fragen)
  // =========================================================================
  {
    id: 'im50_m5_1',
    moduleId: 'M5',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Wofür steht die moderne 3-2-1-1-0-Backup-Regel bei den letzten beiden Ziffern („1“ und „0“) im Schutz gegen Ransomware?',
      en: 'In the modern 3-2-1-1-0 backup rule against ransomware, what do the final two digits ("1" and "0") stand for?',
    },
    options: [
      {
        de: '1 tägliche Vollsicherung auf demselben NAS-System und 0 Stunden maximale Laufzeit pro Backup-Job',
        en: '1 daily full backup kept on the same NAS unit and 0 hours maximum runtime per backup job',
      },
      {
        de: '1 unveränderliche (Immutable) oder Offline-Kopie sowie 0 Fehler bei getesteten Wiederherstellungen',
        en: '1 immutable or air-gapped offline copy plus 0 errors during verified restore tests',
      },
      {
        de: '1 zentrales Administratorkonto für alle Server und 0 externe Cloud-Dienstleister im gesamten Konzern',
        en: '1 shared administrator account across all servers and 0 external cloud providers in the enterprise',
      },
      {
        de: '1 physisches Magnetband pro Abteilung und 0 Prozent Datenkompression während der Übertragung',
        en: '1 physical magnetic tape per department and 0 percent data compression during network transfer',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: '3 Kopien, 2 Medientypen, 1 Offsite-Kopie, 1 Offline-/Immutable-Kopie (schutzsicher vor Ransomware-Löschung) und 0 Fehler nach regelmäßig getesteten Restores.',
      en: '3 copies, 2 media types, 1 offsite copy, 1 offline/immutable copy (ransomware-proof), and 0 errors in verified restore drills.',
    },
    tags: ['Backup', '3-2-1-1-0', 'Ransomware'],
  },
  {
    id: 'im50_m5_2',
    moduleId: 'M5',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Ein Kollege meint: „Wir machen stündlich Storage-Snapshots, also brauchen wir kein separates Backup mehr.“ Warum ist diese Aussage fachlich falsch?',
      en: 'A colleague claims: "We take hourly storage snapshots, so we no longer need separate backups." Why is this technically wrong?',
    },
    options: [
      {
        de: 'Snapshots können aus technischen Gründen niemals einzelne Dateien, sondern nur komplette Treiber sichern',
        en: 'Snapshots can technically never protect individual files and only capture kernel device drivers',
      },
      {
        de: 'Snapshots liegen auf demselben Speichersystem und gehen bei Hardware-Totalausfall oder Brand mit verloren',
        en: 'Snapshots reside on the same storage array and are lost together with the primary data if the hardware fails',
      },
      {
        de: 'Snapshots lassen sich nur nach einem vollständigen Neustart des gesamten Firmennetzwerks wieder öffnen',
        en: 'Snapshots can only be mounted after performing a complete cold reboot of the entire company network',
      },
      {
        de: 'Snapshots verdoppeln bei jeder Ausführung sofort die physisch belegte Datenmenge auf der Festplatte',
        en: 'Snapshots immediately double the physically consumed disk space on the array on every execution',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Snapshots speichern meist nur Änderungszeiger (Copy-on-Write) auf demselben Array. Sie ermöglichen blitzschnelle Rollbacks, ersetzen aber niemals eine physisch getrennte Backup-Kopie.',
      en: 'Snapshots are pointer-based states on the same storage system. They allow rapid rollbacks, but never replace an independent offsite backup.',
    },
    tags: ['Snapshots', 'Backup', 'Storage'],
  },
  {
    id: 'im50_m5_3',
    moduleId: 'M5',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Im Notfallhandbuch eines ERP-Systems stehen RPO = 15 Minuten und RTO = 2 Stunden. Was genau bedeuten diese beiden Kennzahlen?',
      en: 'An ERP disaster recovery plan specifies RPO = 15 minutes and RTO = 2 hours. What do these two metrics define?',
    },
    options: [
      {
        de: 'Das System darf maximal 15 Minuten ausfallen und danach höchstens 2 Stunden alte Daten verlieren',
        en: 'The system may be offline for at most 15 minutes and may lose up to 2 hours of transaction data',
      },
      {
        de: 'Es dürfen maximal 15 Minuten Datenverlust entstehen; die Wiederherstellung darf höchstens 2 Stunden dauern',
        en: 'At most 15 minutes of data may be lost, and service restoration must complete within 2 hours',
      },
      {
        de: 'Das Backup darf höchstens 15 Minuten laufen und muss danach mindestens 2 Stunden lang verifiziert werden',
        en: 'The backup job may run for at most 15 minutes and must be verified for at least 2 hours afterward',
      },
      {
        de: 'Die USV muss mindestens 15 Minuten überbrücken und die Akkus müssen binnen 2 Stunden wieder voll laden',
        en: 'The UPS battery must sustain load for 15 minutes and recharge back to full capacity within 2 hours',
      },
    ],
    correctIndices: [1],
    distractorFeedback: {
      0: {
        de: 'Klassische IHK-Falle! RPO (Point) = maximaler Datenverlust-Zeitraum; RTO (Time) = maximale Ausfallzeit bis Wiederanlauf.',
        en: 'Classic exam trap! RPO (Point) = max tolerable data loss; RTO (Time) = max tolerable downtime.',
      },
    },
    explanation: {
      de: 'RPO (Recovery Point Objective) definiert den maximal tolerierbaren Datenverlust (Alter des letzten Sicherungspunkts). RTO (Recovery Time Objective) legt die maximal erlaubte Ausfallzeit bis zum Wiederanlauf fest.',
      en: 'RPO (Recovery Point Objective) defines maximum tolerable data loss; RTO (Recovery Time Objective) defines maximum acceptable downtime before restoration.',
    },
    tags: ['RPO', 'RTO', 'BCM'],
  },
  {
    id: 'im50_m5_4',
    moduleId: 'M5',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Worin unterscheidet sich Blockspeicher (z. B. iSCSI / Fibre Channel SAN) grundsätzlich von Dateispeicher (z. B. SMB / NFS NAS)?',
      en: 'How does block storage (e.g., iSCSI / Fibre Channel SAN) fundamentally differ from file storage (e.g., SMB / NFS NAS)?',
    },
    options: [
      {
        de: 'Dateispeicher überträgt ausschließlich unverschlüsselte Textdateien, während Blockspeicher nur Videos speichert',
        en: 'File storage only transfers unencrypted text files whereas block storage is limited to video streams',
      },
      {
        de: 'Blockspeicher stellt rohe LUNs bereit, die der Server selbst formatiert; Dateispeicher liefert fertige Freigaben',
        en: 'Block storage exposes raw LUNs formatted by the server; file storage serves pre-formatted shared folders',
      },
      {
        de: 'Blockspeicher funktioniert ausschließlich lokal per USB-Kabel, während Dateispeicher stets Fibre Channel nutzt',
        en: 'Block storage only works locally over USB cables while file storage exclusively relies on Fibre Channel',
      },
      {
        de: 'Dateispeicher verwaltet die Festplatten-Sektoren direkt auf dem Client-OS statt auf dem Storage-Controller',
        en: 'File storage lets each client OS directly manage raw disk sectors instead of the storage controller',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Ein SAN (iSCSI/FC) reicht rohe Speicherblöcke (LUNs) durch, auf denen der Host sein eigenes Dateisystem (z. B. NTFS, ext4, VMFS) anlegt. Ein NAS (SMB/NFS) verwaltet das Dateisystem selbst und gibt Ordner frei.',
      en: 'A SAN exposes raw block LUNs where the host manages the filesystem (NTFS/ext4/VMFS). A NAS manages its own filesystem and exposes network file shares.',
    },
    tags: ['SAN', 'NAS', 'iSCSI'],
  },
  {
    id: 'im50_m5_5',
    moduleId: 'M5',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche Aufgabe erfüllt eine konfigurierte Hot-Spare-Festplatte in einem produktiven RAID-5-Server?',
      en: 'What is the purpose of a configured hot-spare drive inside a production RAID 5 server?',
    },
    options: [
      {
        de: 'Sie erweitert die nutzbare Nettokapazität des RAID-5-Verbunds dauerhaft um eine zusätzliche Festplattengröße',
        en: 'It permanently increases the usable net capacity of the RAID 5 array by one extra drive size',
      },
      {
        de: 'Sie springt bei einem Plattenausfall sofort automatisch ein und startet den Rebuild ohne manuellen Eingriff',
        en: 'It automatically takes over upon a drive failure and initiates the array rebuild without manual intervention',
      },
      {
        de: 'Sie speichert ausschließlich tägliche Vollsicherungen getrennt vom laufenden RAID-Controller',
        en: 'It exclusively stores daily full backups completely isolated from the running RAID controller',
      },
      {
        de: 'Sie dient als Schreib-Cache mit doppelter Drehzahl, um die Paritätsberechnung vollständig abzuschalten',
        en: 'It acts as a high-speed write cache that completely disables parity calculation across the array',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Eine Hot-Spare-Platte läuft betriebsbereit im Server mit und verkürzt die kritische „Degraded“-Phase, indem der Controller bei einem Defekt unmittelbar den automatischen Rebuild startet.',
      en: 'A hot spare stays powered and ready so the RAID controller immediately begins rebuilding after a failure, minimizing exposure time in degraded mode.',
    },
    tags: ['RAID', 'Hot Spare', 'Hochverfügbarkeit'],
  },
  {
    id: 'im50_m5_6',
    moduleId: 'M5',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 3,
    type: 'single',
    prompt: {
      de: 'Warum erhöht ein modernes Dateisystem wie ZFS durch End-to-End-Prüfsummen und regelmäßiges Scrubbing die Datensicherheit über klassisches Hardware-RAID hinaus?',
      en: 'Why does a modern filesystem like ZFS with end-to-end checksums and periodic scrubbing improve data integrity beyond classic hardware RAID?',
    },
    options: [
      {
        de: 'Es erkennt und repariert schleichende Bit-Fehler (Silent Data Corruption / Bit Rot) automatisch aus Redundanz',
        en: 'It detects and self-heals silent data corruption (bit rot) automatically using redundant data blocks',
      },
      {
        de: 'Es komprimiert jede Festplatte verlustfrei auf genau ein Zehntel ihrer ursprünglichen physischen Größe',
        en: 'It losslessly compresses every physical hard drive down to exactly one tenth of its original size',
      },
      {
        de: 'Es macht Firewalls überflüssig, da Dateisystem-Prüfsummen eingehende Netzwerkangriffe automatisch blockieren',
        en: 'It eliminates the need for firewalls because filesystem checksums block inbound network exploits',
      },
      {
        de: 'Es ersetzt die USV-Batterie, indem Schreibvorgänge ohne Stromversorgung im Arbeitsspeicher gehalten werden',
        en: 'It replaces UPS batteries by holding dirty writes inside volatile system memory without power',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Klassisches RAID erkennt meist nur ganze Plattenausfälle, aber keine still gekippten Bits (Bit Rot). ZFS prüft Datenblöcke bei jedem Lesevorgang und Scrub gegen Prüfsummen und repariert defekte Blöcke selbstständig.',
      en: 'Traditional RAID handles full disk failures but can miss silent bit rot. ZFS verifies checksums on reads and scrubs, self-healing corrupted blocks from parity or mirrors.',
    },
    tags: ['ZFS', 'Bit Rot', 'Storage'],
  },
  {
    id: 'im50_m5_7',
    moduleId: 'M5',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Worin liegt der wesentliche Vorteil einer Inline-Deduplizierung gegenüber einer Post-Process-Deduplizierung im Backup-Speicher?',
      en: 'What is the main advantage of inline deduplication compared to post-process deduplication on a backup target?',
    },
    options: [
      {
        de: 'Inline-Deduplizierung benötigt keine CPU-Leistung oder RAM auf dem Backup-Server während der Sicherung',
        en: 'Inline deduplication requires zero CPU or RAM overhead on the backup appliance during ingestion',
      },
      {
        de: 'Doppelte Datenblöcke werden schon vor dem Schreiben verworfen, sodass weniger Zwischenspeicher benötigt wird',
        en: 'Duplicate blocks are eliminated before hitting disk, reducing the required landing-zone storage capacity',
      },
      {
        de: 'Inline-Deduplizierung verschlüsselt alle Datenblöcke automatisch mit einem öffentlichen X.509-Zertifikat',
        en: 'Inline deduplication automatically encrypts every incoming data block using a public X.509 certificate',
      },
      {
        de: 'Post-Process-Deduplizierung kann grundsätzlich nur für Textdokumente und niemals für VM-Images genutzt werden',
        en: 'Post-process deduplication can fundamentally only process text documents and never VM disk images',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Inline-Deduplizierung prüft Blöcke bereits im Datenstrom vor dem Schreiben und spart so teuren Staging-Speicher (bei etwas höherer CPU-/RAM-Last während des Backup-Fensters).',
      en: 'Inline deduplication identifies duplicates on the fly before writing to disk, saving landing-zone capacity at the cost of higher real-time CPU/RAM usage.',
    },
    tags: ['Deduplizierung', 'Backup', 'Storage'],
  },
  {
    id: 'im50_m5_8',
    moduleId: 'M5',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche Eigenschaft macht einen WORM-Speicher (Write Once, Read Many) besonders wertvoll für Revisionssicherheit (GoBD) und Ransomware-Abwehr?',
      en: 'Which property makes WORM storage (Write Once, Read Many) especially valuable for compliance archiving and ransomware defense?',
    },
    options: [
      {
        de: 'Einmal geschriebene Daten können bis zum Ablauf der Aufbewahrungsfrist weder geändert noch gelöscht werden',
        en: 'Once written, stored data cannot be modified or deleted until the configured retention period expires',
      },
      {
        de: 'Der Speicher löscht automatisch alle Daten nach dem ersten erfolgreichen Lesevorgang durch einen Benutzer',
        en: 'The storage automatically erases every file immediately after the first successful read by any user',
      },
      {
        de: 'Die Daten werden ausschließlich unkomprimiert auf drei parallelen NVMe-SSDs ohne Dateisystem abgelegt',
        en: 'Data is stored strictly uncompressed across three parallel NVMe SSDs without any filesystem layer',
      },
      {
        de: 'Administratoren können ältere Dateiversionen jederzeit spurlos überschreiben, um Speicherplatz freizugeben',
        en: 'Administrators can silently overwrite older file versions at any time to reclaim free disk space',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'WORM (oder S3 Object Lock im Compliance-Modus) verhindert selbst mit Administratorrechten das vorzeitige Überschreiben oder Verschlüsseln von Backups und Archivdaten.',
      en: 'WORM (such as S3 Object Lock in Compliance mode) prevents tampering, encryption, or premature deletion—even with compromised admin credentials.',
    },
    tags: ['WORM', 'GoBD', 'Backup'],
  },

  // =========================================================================
  // M2: HARDWARE & ELEKTROTECHNIK (7 Fragen)
  // =========================================================================
  {
    id: 'im50_m2_1',
    moduleId: 'M2',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Warum wird in produktiven Servern ECC-Arbeitsspeicher (Error-Correcting Code) statt Standard-Desktop-RAM eingesetzt?',
      en: 'Why is ECC memory (Error-Correcting Code) used in production servers instead of standard desktop RAM?',
    },
    options: [
      {
        de: 'ECC-RAM verdoppelt die maximale Taktfrequenz des Speichercontrollers gegenüber regulärem DDR5-RAM',
        en: 'ECC RAM doubles the maximum clock frequency of the memory controller compared to standard DDR5 RAM',
      },
      {
        de: 'ECC-RAM erkennt und korrigiert 1-Bit-Speicherfehler im Betrieb und verhindert stille Datenkorruption',
        en: 'ECC RAM detects and corrects single-bit memory errors on the fly, preventing silent data corruption',
      },
      {
        de: 'ECC-RAM behält seinen gesamten Inhalt auch nach einem vollständigen Stromausfall dauerhaft gespeichert',
        en: 'ECC RAM permanently retains its complete contents even after a total power loss on the server',
      },
      {
        de: 'ECC-RAM benötigt keine Kühlung und senkt die Leistungsaufnahme des Servers um über 50 Prozent',
        en: 'ECC RAM requires no airflow cooling and reduces overall server power consumption by over 50 percent',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'ECC-Module besitzen zusätzliche Prüfbits (SEC-DED): 1-Bit-Fehler werden transparent korrigiert, 2-Bit-Fehler sicher erkannt, sodass Server nicht abstürzen oder kaputte Daten auf Disk schreiben.',
      en: 'ECC uses extra parity bits (SEC-DED) to silently correct 1-bit flips and detect 2-bit errors, preventing crashes and silent data corruption.',
    },
    tags: ['ECC', 'RAM', 'Server-Hardware'],
  },
  {
    id: 'im50_m2_2',
    moduleId: 'M2',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Warum erzielt eine NVMe-SSD über PCIe deutlich höhere IOPS und geringere Latenzen als eine klassische SATA-SSD mit AHCI?',
      en: 'Why does an NVMe SSD over PCIe achieve much higher IOPS and lower latency than a classic SATA SSD using AHCI?',
    },
    options: [
      {
        de: 'NVMe nutzt direkte PCIe-Lanes und unterstützt bis zu 64.000 parallele Befehlswarteschlangen statt nur einer',
        en: 'NVMe connects directly over PCIe lanes and supports up to 64,000 parallel command queues instead of one',
      },
      {
        de: 'NVMe-SSDs rotieren mechanisch mit 15.000 Umdrehungen pro Minute und nutzen magnetische Schreibleseköpfe',
        en: 'NVMe SSDs spin mechanically at 15,000 RPM and utilize dual magnetic read-write actuator heads',
      },
      {
        de: 'SATA-SSDs übertragen Daten grundsätzlich seriell mit maximal 100 Mbit/s wie Fast-Ethernet-Schnittstellen',
        en: 'SATA SSDs transfer data serially at a maximum of 100 Mbit/s similar to Fast Ethernet interfaces',
      },
      {
        de: 'NVMe umgeht das Betriebssystem vollständig und speichert Dateien direkt im Level-1-Cache des Prozessors',
        en: 'NVMe bypasses the operating system completely and stores files directly inside the CPU Level-1 cache',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'AHCI wurde für langsame Magnetfestplatten entworfen (1 Queue mit 32 Befehlen, max. ~600 MB/s bei SATA III). NVMe spricht Flash direkt über PCIe mit zigtausend parallelen Queues an.',
      en: 'AHCI was designed for spinning disks (1 queue of 32 commands, ~600 MB/s SATA cap). NVMe talks directly over PCIe with up to 64K queues of 64K commands each.',
    },
    tags: ['NVMe', 'PCIe', 'Storage-Hardware'],
  },
  {
    id: 'im50_m2_3',
    moduleId: 'M2',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Ein moderner Wi-Fi-6E-Access-Point benötigt 24 Watt über das Netzwerkkabel. Welcher PoE-Mindeststandard muss am Switch-Port bereitstehen?',
      en: 'A modern Wi-Fi 6E access point draws 24 watts over the Ethernet cable. Which minimum PoE standard must the switch port provide?',
    },
    options: [
      {
        de: 'IEEE 802.3af (PoE), da dieser Standard bis zu 15,4 Watt am Switch-Port und 12,95 Watt am Endgerät liefert',
        en: 'IEEE 802.3af (PoE), since it supplies up to 15.4 watts at the switch port and 12.95 watts at the device',
      },
      {
        de: 'IEEE 802.3at (PoE+), da dieser bis zu 30 Watt am Switch-Port und 25,5 Watt am Endgerät bereitstellt',
        en: 'IEEE 802.3at (PoE+), since it delivers up to 30 watts at the switch port and 25.5 watts at the device',
      },
      {
        de: 'IEEE 802.1Q (VLAN), da das Tagging-Protokoll gleichzeitig die Stromversorgung auf Adernpaar 4 aktiviert',
        en: 'IEEE 802.1Q (VLAN), since the tagging protocol simultaneously activates power delivery on cable pair 4',
      },
      {
        de: 'IEEE 802.3u (Fast Ethernet), da 100-Mbit-Links eine höhere Kabelspannung für Access Points erlauben',
        en: 'IEEE 802.3u (Fast Ethernet), because 100 Mbit links allow higher line voltage for wireless access points',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'PoE-Klassen für die IHK: 802.3af (PoE) = max. 12,95 W am Gerät; 802.3at (PoE+) = max. 25,5 W am Gerät; 802.3bt (PoE++ Typ 3/4) = bis 51 W bzw. 71 W am Gerät.',
      en: 'PoE tiers: 802.3af = 12.95 W at PD; 802.3at (PoE+) = 25.5 W at PD; 802.3bt (PoE++) = up to 51 W / 71 W at PD. Thus 24 W requires at least 802.3at.',
    },
    tags: ['PoE', '802.3at', 'Netzwerk-Hardware'],
  },
  {
    id: 'im50_m2_4',
    moduleId: 'M2',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche USV-Klassifizierung nach IEC 62040-3 schützt kritische Server komplett ohne Umschaltzeit (0 ms) auch vor Frequenzschwankungen?',
      en: 'Which UPS classification under IEC 62040-3 protects critical servers with zero transfer time (0 ms) even against frequency fluctuations?',
    },
    options: [
      {
        de: 'VFD (Offline / Standby), weil die Last im Normalbetrieb direkt über einen Bypass am öffentlichen Netz hängt',
        en: 'VFD (Offline / Standby), because the load stays directly on utility mains via a bypass during normal operation',
      },
      {
        de: 'VI (Line-Interactive), weil ein automatischer Spannungsregler (AVR) Spannungsspitzen mechanisch umschaltet',
        en: 'VI (Line-Interactive), because an automatic voltage regulator switches taps mechanically on voltage dips',
      },
      {
        de: 'VFI (Online-Doppelwandler), weil der Strom dauerhaft über Gleichrichter, Akku-Bus und Wechselrichter fließt',
        en: 'VFI (Online Double-Conversion), because power flows continuously through rectifier, battery bus, and inverter',
      },
      {
        de: 'PDU (Power Distribution Unit), weil die intelligente Steckdosenleiste Stromausfälle über Kondensatoren puffert',
        en: 'PDU (Power Distribution Unit), because smart rack power strips buffer blackouts via onboard capacitors',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Bei einer Online-USV (VFI = Voltage and Frequency Independent) versorgt der Wechselrichter die Server permanent aus dem Gleichstromzwischenkreis — bei Netzausfall entsteht exakt 0 ms Umschaltzeit.',
      en: 'An Online Double-Conversion UPS (VFI) continuously powers loads from its inverter, decoupling voltage and frequency with 0 ms switchover.',
    },
    tags: ['USV', 'VFI', 'Elektrotechnik'],
  },
  {
    id: 'im50_m2_5',
    moduleId: 'M2',
    examPart: 'AP1/AP2',
    taskKind: 'calculation',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Ein Rechenzentrum benötigt insgesamt 150 kW elektrische Gesamtleistung, davon entfallen 100 kW auf die eigentliche IT-Hardware. Wie hoch ist der PUE-Wert und was bedeutet er?',
      en: 'A data center draws 150 kW total facility power, of which 100 kW powers IT equipment. What is its PUE value and meaning?',
    },
    options: [
      {
        de: 'PUE = 0,67 — je näher der Wert an 0 liegt, desto effizienter arbeitet die Gebäudekühlung',
        en: 'PUE = 0.67 — the closer the value approaches 0, the more efficiently facility cooling operates',
      },
      {
        de: 'PUE = 1,50 — pro 1 Watt IT-Leistung werden zusätzlich 0,50 Watt für Kühlung, USV und Licht verbraucht',
        en: 'PUE = 1.50 — for every 1 watt of IT load, an additional 0.50 watts go to cooling, UPS, and lighting',
      },
      {
        de: 'PUE = 2,50 — die IT-Hardware verbraucht insgesamt 250 Prozent mehr Energie als die Klimaanlage',
        en: 'PUE = 2.50 — IT hardware consumes 250 percent more total energy than the air conditioning plant',
      },
      {
        de: 'PUE = 1,00 — der gesamte Strom fließt verlustfrei ohne jeden Kühlungs- oder Wandlungsaufwand in die Server',
        en: 'PUE = 1.00 — all electrical power flows directly into servers with zero cooling or conversion loss',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'PUE = Gesamtleistung / IT-Leistung = 150 kW / 100 kW = 1,50. Das theoretische Optimum ist 1,0 (alles fließt in die IT). Werte unter 1,0 sind physikalisch unmöglich.',
      en: 'PUE = Total Facility Power / IT Equipment Power = 150 / 100 = 1.50. The theoretical ideal is 1.0; values below 1.0 are impossible.',
    },
    tags: ['PUE', 'Green IT', 'Rechenzentrum'],
  },
  {
    id: 'im50_m2_6',
    moduleId: 'M2',
    examPart: 'AP1',
    taskKind: 'calculation',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Auf dem Typenschild einer USV stehen 1.500 VA Scheinleistung bei einem Leistungsfaktor cos φ = 0,8. Wie hoch ist die maximal anschließbare Wirkleistung in Watt?',
      en: 'A UPS nameplate states 1,500 VA apparent power with a power factor cos φ = 0.8. What is the maximum real power load in watts?',
    },
    options: [
      {
        de: '1.875 W, da die Scheinleistung durch den Leistungsfaktor geteilt wird (1.500 / 0,8)',
        en: '1,875 W, because apparent power is divided by the power factor (1,500 / 0.8)',
      },
      {
        de: '1.500 W, da Voltampere und Watt bei Wechselstrom-Schaltnetzteilen stets exakt identisch sind',
        en: '1,500 W, because volt-amperes and watts are always identical on AC switching power supplies',
      },
      {
        de: '1.200 W, da die Wirkleistung P = S × cos φ = 1.500 VA × 0,8 berechnet wird',
        en: '1,200 W, because real power is calculated as P = S × cos φ = 1,500 VA × 0.8',
      },
      {
        de: '900 W, da bei USV-Anlagen pauschal 40 Prozent Blindleistung abgezogen werden müssen',
        en: '900 W, because UPS calculations always subtract a flat 40 percent reactive power margin',
      },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Wirkleistung P (W) = Scheinleistung S (VA) × Leistungsfaktor cos φ = 1.500 × 0,8 = 1.200 W. Eine häufige Prüfungsfalle ist es, durch 0,8 zu teilen statt zu multiplizieren.',
      en: 'Real power P (W) = Apparent power S (VA) × cos φ = 1,500 × 0.8 = 1,200 W.',
    },
    tags: ['Elektrotechnik', 'Scheinleistung', 'USV'],
  },
  {
    id: 'im50_m2_7',
    moduleId: 'M2',
    examPart: 'AP1',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche konkrete Schutzmaßnahme verhindert elektrostatische Entladungsschäden (ESD) beim Einbau eines neuen Server-Mainboards am zuverlässigsten?',
      en: 'Which protective measure most reliably prevents electrostatic discharge (ESD) damage when installing a new server motherboard?',
    },
    options: [
      {
        de: 'Tragen eines geerdeten ESD-Armbands auf einer leitfähigen Antistatik-Matte mit Ableitwiderstand',
        en: 'Wearing a grounded ESD wrist strap on a dissipative antistatic mat with a safety bleed resistor',
      },
      {
        de: 'Arbeiten auf einem trockenen Kunstfaser-Teppich bei möglichst geringer Luftfeuchtigkeit unter 15 Prozent',
        en: 'Working on a dry synthetic carpet in a room kept at very low relative humidity below 15 percent',
      },
      {
        de: 'Eingeschaltetes Netzteil am Server belassen, damit die Lüfter statische Ladungen aus dem Gehäuse blasen',
        en: 'Leaving the server power supply switched on so chassis fans blow static charge away from components',
      },
      {
        de: 'Reinigen der goldenen Kontaktpins mit normalem Leitungswasser unmittelbar vor dem Einsetzen',
        en: 'Wiping the gold-plated motherboard contacts with regular tap water right before installation',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Ein geerdetes ESD-Armband (mit integriertem 1-MΩ-Schutzwiderstand) und eine ESD-Matte sorgen für kontrollierten Potenzialausgleich und schützen empfindliche CMOS-Bauteile vor unsichtbaren Entladungen.',
      en: 'A grounded ESD wrist strap (with a built-in 1 MΩ safety resistor) and ESD mat safely equalize potential without damaging sensitive silicon components.',
    },
    tags: ['ESD', 'Hardware', 'Arbeitssicherheit'],
  },

  // =========================================================================
  // M1: NETZWERK PRÜFUNGSFALLEN (7 Fragen)
  // =========================================================================
  {
    id: 'im50_m1_1',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche Eigenschaft gilt zwingend für eine IPv6 Link-Local-Adresse aus dem Bereich fe80::/10?',
      en: 'Which property strictly applies to an IPv6 Link-Local address in the fe80::/10 range?',
    },
    options: [
      {
        de: 'Sie wird von jedem Router standardmäßig ins Internet weitergeleitet, sobald NAT aktiviert wurde',
        en: 'It is forwarded to the public Internet by default as soon as a router enables NAT translation',
      },
      {
        de: 'Sie ist nur im eigenen lokalen Netzwerksegment gültig und wird von Routern niemals weitergeleitet',
        en: 'It is valid only within the local link segment and is never forwarded across routers',
      },
      {
        de: 'Sie darf in einem Firmennetz ausschließlich manuell durch einen zentralen DHCPv6-Server vergeben werden',
        en: 'It may only be assigned manually by a centralized DHCPv6 server inside enterprise networks',
      },
      {
        de: 'Sie ersetzt die IPv6-Loopback-Adresse ::1 für alle lokalen Prozessverbindungen innerhalb des Hosts',
        en: 'It replaces the ::1 loopback address for all internal local process connections on the host',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Link-Local-Adressen (fe80::/10) werden automatisch auf jedem IPv6-Interface generiert, dienen u. a. für NDP und als Default-Gateway-Ziel, verlassen aber niemals das lokale Link-Segment.',
      en: 'Link-local addresses (fe80::/10) are auto-configured on every IPv6 interface for local communication (NDP, gateways) and are never routed off-link.',
    },
    tags: ['IPv6', 'Link-Local', 'Routing'],
  },
  {
    id: 'im50_m1_2',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Wie erfährt ein IPv6-Client bei SLAAC (Stateless Address Autoconfiguration) das globale Netzwerkpräfix und seinen Standard-Router?',
      en: 'Under IPv6 SLAAC (Stateless Address Autoconfiguration), how does a client learn its global network prefix and default router?',
    },
    options: [
      {
        de: 'Über einen klassischen Layer-2-Broadcast per ARP-Request an die Adresse 255.255.255.255',
        en: 'Through a classic Layer-2 broadcast ARP request sent to the address 255.255.255.255',
      },
      {
        de: 'Über ICMPv6 Neighbor Discovery (Router Solicitation / Router Advertisement) per Multicast',
        en: 'Through ICMPv6 Neighbor Discovery (Router Solicitation / Router Advertisement) via multicast',
      },
      {
        de: 'Über eine unverschlüsselte DNS-Zonenübertragung (AXFR) über TCP-Port 53 vom Nameserver',
        en: 'Through an unencrypted DNS zone transfer (AXFR) requested over TCP port 53 from the nameserver',
      },
      {
        de: 'Über ein SNMP-Trap-Paket, das der zentrale Switch beim Einstecken des Patchkabels verschickt',
        en: 'Through an SNMP trap packet pushed by the central switch when the patch cable is plugged in',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Bei SLAAC sendet der Client eine ICMPv6 Router Solicitation (RS) an All-Routers-Multicast (ff02::2) und erhält vom Router ein Router Advertisement (RA) mit Präfix und Gateway-Info.',
      en: 'With SLAAC, the host sends an ICMPv6 Router Solicitation to ff02::2 and receives a Router Advertisement carrying the prefix and gateway details.',
    },
    tags: ['IPv6', 'SLAAC', 'NDP'],
  },
  {
    id: 'im50_m1_3',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Zwei Switches sind über einen IEEE 802.1Q Trunk-Port verbunden. Was passiert mit Ethernet-Frames, die zum konfigurierten Native VLAN gehören?',
      en: 'Two switches are linked over an IEEE 802.1Q trunk port. What happens to Ethernet frames belonging to the configured Native VLAN?',
    },
    options: [
      {
        de: 'Sie werden auf dem Trunk ungetaggt (ohne 4-Byte 802.1Q-Header) übertragen und müssen auf beiden Seiten übereinstimmen',
        en: 'They traverse the trunk untagged (without a 4-byte 802.1Q header) and must match on both ends',
      },
      {
        de: 'Sie werden vom Switch automatisch mit einem doppelten 8-Byte-VLAN-Tag versehen und priorisiert',
        en: 'They are automatically encapsulated with a double 8-byte VLAN tag and prioritized by QoS',
      },
      {
        de: 'Sie werden auf Trunk-Ports grundsätzlich verworfen, weil Trunks nur geroutete Layer-3-Pakete tragen',
        en: 'They are always dropped on trunk links because trunks only carry routed Layer-3 IP packets',
      },
      {
        de: 'Sie werden automatisch in alle vorhandenen VLANs gleichzeitig geflutet, um Routing zu sparen',
        en: 'They are automatically flooded into every existing VLAN simultaneously to eliminate routing',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Das Native VLAN wird über einen 802.1Q-Trunk ungetaggt übertragen. Ein Native-VLAN-Mismatch zwischen zwei Switches führt zu Sicherheitsrisiken (VLAN Hopping) und Verbindungsstörungen.',
      en: 'The Native VLAN crosses an 802.1Q trunk untagged. A native VLAN mismatch between switches causes connectivity errors and VLAN-hopping security risks.',
    },
    tags: ['VLAN', '802.1Q', 'Switching'],
  },
  {
    id: 'im50_m1_4',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welches konkrete Problem verhindert das Spanning Tree Protocol (STP / RSTP) in einem redundant verkabelten Layer-2-Switch-Netzwerk?',
      en: 'Which specific problem does the Spanning Tree Protocol (STP / RSTP) prevent in a redundantly cabled Layer-2 switch network?',
    },
    options: [
      {
        de: 'IPv4-Adressknappheit im öffentlichen Internet durch dynamische Übersetzung privater Adressbereiche',
        en: 'Public IPv4 address exhaustion on the Internet by dynamically translating private address ranges',
      },
      {
        de: 'Broadcast-Stürme und instabile MAC-Adresstabellen durch logisches Blockieren redundanter Schleifenpfade',
        en: 'Broadcast storms and MAC table flapping by logically blocking redundant switching loop paths',
      },
      {
        de: 'Man-in-the-Middle-Angriffe auf HTTPS-Verbindungen durch Validierung von Server-Zertifikatsketten',
        en: 'Man-in-the-middle attacks on HTTPS sessions by validating server X.509 certificate chains',
      },
      {
        de: 'Paketfragmentierung auf Glasfaserstrecken durch automatische Erhöhung der Ethernet-MTU auf 9.000 Byte',
        en: 'Packet fragmentation on fiber links by automatically increasing Ethernet MTU to 9,000-byte jumbo frames',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Ethernet-Frames haben keine TTL. Bei physischen Schleifen kreisen Broadcasts endlos und legen das gesamte LAN lahm. STP/RSTP wählt eine Root-Bridge und blockiert redundante Ports logisch als Backup.',
      en: 'Ethernet frames lack a TTL field, so Layer-2 loops trigger endless broadcast storms. STP/RSTP elects a Root Bridge and blocks redundant paths until needed.',
    },
    tags: ['STP', 'RSTP', 'Layer 2'],
  },
  {
    id: 'im50_m1_5',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Ein interner Webserver (10.10.20.5:443) in der DMZ soll über die öffentliche Firewall-IP von außen erreichbar sein. Welche NAT-Art wird konfiguriert?',
      en: 'An internal DMZ web server (10.10.20.5:443) must be reachable from the Internet via the public firewall IP. Which NAT type is configured?',
    },
    options: [
      {
        de: 'SNAT / Masquerading, weil dabei die Quell-IP externer Clients durch die DMZ-Adresse ersetzt wird',
        en: 'SNAT / Masquerading, because the source IP of external clients is replaced by the DMZ address',
      },
      {
        de: 'DNAT (Port-Forwarding), weil die öffentliche Ziel-IP eingehender Pakete auf die DMZ-IP umgesetzt wird',
        en: 'DNAT (Port Forwarding), because the public destination IP of inbound packets is translated to the DMZ IP',
      },
      {
        de: 'DHCP-Relay, weil der Router eingehende HTTPS-Anfragen erst mit einer neuen Lease versehen muss',
        en: 'DHCP Relay, because the router must assign a fresh address lease to every inbound HTTPS request',
      },
      {
        de: 'ARP-Proxy, weil externe Internet-Router direkt die MAC-Adresse des internen Webservers auflösen müssen',
        en: 'ARP Proxy, because external Internet routers must resolve the internal web server’s MAC address directly',
      },
    ],
    correctIndices: [1],
    distractorFeedback: {
      0: {
        de: 'SNAT (Source NAT) wird für ausgehenden Traffic interner Clients ins Internet genutzt; eingehende Server-Freigaben nutzen DNAT!',
        en: 'SNAT translates outbound client source IPs; publishing an internal server to inbound traffic uses DNAT!',
      },
    },
    explanation: {
      de: 'DNAT (Destination NAT) ändert die Ziel-IP (und ggf. den Zielport) eingehender Pakete auf den internen Server. SNAT/PAT ändert dagegen die Quell-IP ausgehender Verbindungen.',
      en: 'DNAT rewrites the destination IP/port of inbound packets toward the internal server, whereas SNAT/PAT rewrites outbound client source addresses.',
    },
    tags: ['NAT', 'DNAT', 'Firewall'],
  },
  {
    id: 'im50_m1_6',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 3,
    type: 'single',
    prompt: {
      de: 'Nach dem Einschalten eines IPsec-VPN-Tunnels hängen große Downloads, während kurze Pings funktionieren. Ein Admin hat ICMP auf der Firewall komplett gesperrt. Was ist die wahrscheinlichste Ursache?',
      en: 'After enabling an IPsec VPN tunnel, large downloads stall while small pings work. An admin blocked all ICMP on the firewall. What is the most likely cause?',
    },
    options: [
      {
        de: 'Path MTU Discovery (PMTUD) scheitert, weil ICMP „Fragmentation Needed“ verworfen wird und Pakete zu groß sind',
        en: 'Path MTU Discovery (PMTUD) fails because ICMP "Fragmentation Needed" messages are dropped on oversized packets',
      },
      {
        de: 'Der DNS-Server kann ohne ICMP-Echo-Replies keine AAAA-Einträge mehr über UDP-Port 53 ausliefern',
        en: 'The DNS server can no longer return AAAA records over UDP port 53 without ICMP Echo replies',
      },
      {
        de: 'IPsec benötigt zwingend ICMP-Pakete als Transportprotokoll für den gesamten verschlüsselten Nutzdatenstrom',
        en: 'IPsec strictly relies on ICMP packets as the outer transport protocol for all encrypted user payloads',
      },
      {
        de: 'TCP-Verbindungen wechseln ohne ICMP automatisch auf UDP und verlieren dadurch ihre Flusskontrolle',
        en: 'TCP sessions automatically fall back to UDP whenever ICMP is blocked, losing window flow control',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'VPN-Overhead verkleinert die effektive MTU (z. B. von 1500 auf ~1400 Byte). Blockiert eine Firewall pauschal alle ICMP-Fehlermeldungen (Typ 3 Code 4 bzw. ICMPv6 Packet Too Big), funktioniert PMTUD nicht — „MTU Black Hole“!',
      en: 'VPN headers shrink effective MTU. Blindly blocking all ICMP drops "Fragmentation Needed" / "Packet Too Big" notices, breaking PMTUD and causing a black hole for large packets.',
    },
    tags: ['MTU', 'PMTUD', 'VPN'],
  },
  {
    id: 'im50_m1_7',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Wie grenzen sich die dynamischen Routing-Protokolle OSPF und BGP in ihrer Einsatzrolle voneinander ab?',
      en: 'How do the dynamic routing protocols OSPF and BGP differ in their primary network roles?',
    },
    options: [
      {
        de: 'OSPF ist ein Interior Gateway Protocol (IGP) innerhalb eines AS; BGP verbindet autonome Systeme (EGP)',
        en: 'OSPF is an Interior Gateway Protocol (IGP) inside an AS; BGP exchanges routes between autonomous systems (EGP)',
      },
      {
        de: 'BGP arbeitet ausschließlich auf Layer 2 zwischen Access-Switches; OSPF routet das globale Internet-Backbone',
        en: 'BGP operates strictly at Layer 2 between access switches while OSPF routes the global Internet backbone',
      },
      {
        de: 'OSPF wählt Routen rein anhand der Hop-Anzahl bis maximal 15 Hops; BGP nutzt ausschließlich statische Einträge',
        en: 'OSPF selects paths strictly by hop count up to 15 hops while BGP only uses manually entered static routes',
      },
      {
        de: 'Beide Protokolle sind identische Link-State-Verfahren und unterscheiden sich nur durch IPv4 versus IPv6',
        en: 'Both protocols are identical link-state algorithms differing solely in IPv4 versus IPv6 address support',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'OSPF (Link-State, Metrik = Kosten/Bandbreite) ist ein klassisches IGP innerhalb einer Organisation. BGP (Path-Vector, TCP Port 179) ist das zentrale EGP für das globale Internet-Routing zwischen Autonomen Systemen.',
      en: 'OSPF is a link-state IGP used inside an Autonomous System; BGP (TCP 179) is the path-vector EGP connecting Autonomous Systems across the Internet.',
    },
    tags: ['OSPF', 'BGP', 'Routing'],
  },

  // =========================================================================
  // M3: LINUX & SERVER-ADMINISTRATION (6 Fragen)
  // =========================================================================
  {
    id: 'im50_m3_1',
    moduleId: 'M3',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Das Linux-Verzeichnis /tmp besitzt die Rechte drwxrwxrwt (Oktal 1777). Was bewirkt das abschließende „t“ (Sticky Bit)?',
      en: 'The Linux directory /tmp has permissions drwxrwxrwt (octal 1777). What does the trailing "t" (Sticky Bit) enforce?',
    },
    options: [
      {
        de: 'Jede neu erstellte Datei in /tmp wird automatisch mit Root-Rechten ausgeführt, sobald jemand sie anklickt',
        en: 'Every newly created file inside /tmp automatically executes with root privileges whenever it is opened',
      },
      {
        de: 'Benutzer dürfen zwar Dateien anlegen, aber ausschließlich ihre eigenen Dateien (oder als root) wieder löschen',
        en: 'Users may create files in /tmp, yet may only delete or rename their own files (unless acting as root)',
      },
      {
        de: 'Dateien in /tmp werden nach exakt 60 Sekunden automatisch komprimiert und ins Verzeichnis /var verschoben',
        en: 'Files stored in /tmp are automatically compressed after 60 seconds and relocated into the /var folder',
      },
      {
        de: 'Nur Mitglieder der Gruppe wheel dürfen Dateien im Verzeichnis /tmp lesen oder neue Unterordner anlegen',
        en: 'Only members of the wheel group are allowed to read files or create new subdirectories inside /tmp',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Ohne Sticky Bit dürfte bei Schreibrechten auf ein Verzeichnis (777) jeder Benutzer fremde Dateien darin löschen. Das Sticky Bit (1xxx) schränkt das Löschen/Umbenennen auf Dateibesitzer, Verzeichnisbesitzer und root ein.',
      en: 'Without the sticky bit, write permission on a shared directory allows anyone to delete other users’ files. The sticky bit restricts deletion to the file owner, directory owner, or root.',
    },
    tags: ['Linux', 'Sticky Bit', 'chmod'],
  },
  {
    id: 'im50_m3_2',
    moduleId: 'M3',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Warum trägt das Linux-Programm /usr/bin/passwd das SUID-Bit (-rwsr-xr-x) und welches Risiko entsteht bei unsauber gesetztem SUID?',
      en: 'Why does /usr/bin/passwd carry the SUID bit (-rwsr-xr-x), and what risk arises from improperly configured SUID binaries?',
    },
    options: [
      {
        de: 'Das Programm läuft temporär mit den Rechten des Dateibesitzers (root), was bei Fehlern Privilege Escalation erlaubt',
        en: 'The program runs temporarily with the file owner’s privileges (root), risking privilege escalation if flawed',
      },
      {
        de: 'Das SUID-Bit sperrt die Datei vollständig gegen jegliche Ausführung durch normale angemeldete Benutzerkonten',
        en: 'The SUID bit completely blocks execution of the binary for all standard non-administrative user accounts',
      },
      {
        de: 'Das SUID-Bit verschlüsselt das Programm automatisch im Arbeitsspeicher und verhindert Remote-SSH-Zugriffe',
        en: 'The SUID bit automatically encrypts the binary in system memory and disables remote SSH logins',
      },
      {
        de: 'Das Programm übernimmt beim Start immer die primäre Benutzergruppe des zuletzt angemeldeten SSH-Clients',
        en: 'Upon startup, the program always inherits the primary group ID of the most recent SSH client session',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Mit SUID darf ein normaler Benutzer über `passwd` sein Passwort in `/etc/shadow` ändern, weil der Prozess mit Besitzerrechten (`root`) läuft. Unsichere SUID-Programme sind ein klassischer Privilege-Escalation-Vektor.',
      en: 'SUID lets regular users update `/etc/shadow` via `passwd` by running with the binary owner’s (root) EUID. Misconfigured SUID binaries are a classic privilege-escalation risk.',
    },
    tags: ['Linux', 'SUID', 'Security'],
  },
  {
    id: 'im50_m3_3',
    moduleId: 'M3',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Was geschieht unter Linux, wenn die ursprüngliche Datei gelöscht wird, auf die zuvor ein Hardlink und ein Softlink (Symlink) angelegt wurden?',
      en: 'Under Linux, what happens when the original file is deleted after both a hard link and a symbolic link (symlink) were created to it?',
    },
    options: [
      {
        de: 'Beide Verknüpfungen verlieren sofort ihren Zugriff, weil der Inode zusammen mit dem ersten Dateinamen gelöscht wird',
        en: 'Both links immediately lose access because the inode is wiped as soon as the original filename is removed',
      },
      {
        de: 'Der Hardlink bleibt vollständig lesbar (selber Inode), während der Symlink ins Leere zeigt (dangling link)',
        en: 'The hard link remains fully readable (same inode), whereas the symlink becomes a broken dangling link',
      },
      {
        de: 'Der Symlink behält die Daten dauerhaft im eigenen Pfad-Header, während der Hardlink eine leere Datei öffnet',
        en: 'The symlink retains the file payload inside its path header while the hard link opens an empty file',
      },
      {
        de: 'Das Betriebssystem verweigert das Löschen der Originaldatei grundsätzlich, solange ein Symlink existiert',
        en: 'The operating system strictly refuses to delete the original file as long as any symlink points to it',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Ein Hardlink verweist direkt auf denselben Inode — die Daten werden erst freigegeben, wenn der Link-Counter auf 0 fällt. Ein Symlink speichert nur den Pfadnamen und bricht ab, wenn das Ziel gelöscht wird.',
      en: 'A hard link shares the same inode, so data persists until the link count hits 0. A symlink only stores a path string and breaks when the target disappears.',
    },
    tags: ['Linux', 'Inode', 'Links'],
  },
  {
    id: 'im50_m3_4',
    moduleId: 'M3',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    difficulty: 1,
    type: 'single',
    prompt: {
      de: 'Ein Administrator führt auf einem Linux-Server `systemctl enable nginx` aus. Was ist danach der genaue Zustand des Dienstes?',
      en: 'An administrator runs `systemctl enable nginx` on a Linux server. What is the exact state of the service immediately afterward?',
    },
    options: [
      {
        de: 'Der Dienst wird sofort gestartet, startet nach dem nächsten Server-Neustart jedoch nicht mehr automatisch',
        en: 'The service starts immediately, yet will not start automatically after the next server reboot',
      },
      {
        de: 'Der Dienst ist für den automatischen Systemstart aktiviert, läuft aber erst nach `start` oder `--now`',
        en: 'The service is enabled to launch automatically at boot, yet does not run immediately without `start` or `--now`',
      },
      {
        de: 'Der Dienst wird dauerhaft maskiert, sodass kein Benutzer und kein Boot-Skript ihn mehr starten kann',
        en: 'The service is permanently masked so neither users nor boot scripts can start it anymore',
      },
      {
        de: 'Die Konfigurationsdatei wird ohne Dienstneustart neu eingelesen und alle offenen Verbindungen bleiben aktiv',
        en: 'The configuration file is reloaded gracefully without restarting the daemon or dropping active sessions',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: '`systemctl enable` legt nur die Boot-Symlinks an, startet den Dienst aber noch nicht! Erst `systemctl enable --now nginx` (oder ein separates `systemctl start nginx`) startet ihn sofort.',
      en: '`systemctl enable` only configures autostart symlinks; add `--now` or run `systemctl start` to launch the service immediately.',
    },
    tags: ['Linux', 'systemd', 'Administration'],
  },
  {
    id: 'im50_m3_5',
    moduleId: 'M3',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'In einer Active-Directory-Domäne schlägt plötzlich die Kerberos-Anmeldung auf genau einem Windows-Server fehl. Welche typische Ursache sollte zuerst geprüft werden?',
      en: 'In an Active Directory domain, Kerberos authentication suddenly fails on one specific Windows server. Which classic root cause should be checked first?',
    },
    options: [
      {
        de: 'Abweichende Systemzeit von mehr als 5 Minuten zwischen dem betroffenen Server und dem Domain Controller',
        en: 'System clock skew exceeding 5 minutes between the affected member server and the Domain Controller',
      },
      {
        de: 'Fehlender HTTP-Proxy im Webbrowser des Servers, da Kerberos Tickets ausschließlich über Port 8080 abruft',
        en: 'Missing HTTP proxy configuration in the server browser since Kerberos fetches tickets on port 8080',
      },
      {
        de: 'Deaktiviertes IPv4-Broadcast-Routing, weil Kerberos Ticket-Anfragen immer per Subnetz-Broadcast verteilt',
        en: 'Disabled IPv4 broadcast routing because Kerberos always distributes ticket requests via subnet broadcasts',
      },
      {
        de: 'Zu niedrige Bildschirmauflösung der RDP-Sitzung, wodurch die grafische Anmeldemaske Tickets abschneidet',
        en: 'Low RDP display resolution causing the graphical sign-in prompt to truncate Kerberos ticket strings',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Kerberos schützt über Zeitstempel in Tickets gegen Replay-Angriffe. Standardmäßig toleriert Active Directory maximal 5 Minuten Zeitdifferenz (NTP-Synchronisation über den PDC-Emulator prüfen!).',
      en: 'Kerberos embeds timestamps to defeat replay attacks. By default, AD allows a maximum 5-minute clock skew—always verify NTP sync.',
    },
    tags: ['Active Directory', 'Kerberos', 'NTP'],
  },
  {
    id: 'im50_m3_6',
    moduleId: 'M3',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Mit welchem Befehl untersucht man auf einem modernen Linux-System mit systemd gezielt die neuesten Fehlermeldungen nur des Dienstes `sshd`?',
      en: 'Which command lets you inspect the most recent error logs specifically for the `sshd` service on a modern systemd Linux server?',
    },
    options: [
      {
        de: '`journalctl -u sshd -p err -n 50` zum Filtern nach Unit-Name, Fehler-Priorität und Zeilenanzahl',
        en: '`journalctl -u sshd -p err -n 50` filtering by unit name, error priority level, and line count',
      },
      {
        de: '`iptables -L sshd --errors` zum Auslesen der systemd-Protokolldatenbank aus dem Kernel-Paketfilter',
        en: '`iptables -L sshd --errors` reading the systemd journal database directly from the kernel packet filter',
      },
      {
        de: '`chmod -R err /etc/ssh` zum Aktivieren der automatischen Konsolenausgabe aller SSH-Anmeldefehler',
        en: '`chmod -R err /etc/ssh` enabling automatic console printing of all failed SSH login attempts',
      },
      {
        de: '`df -h sshd` zum Anzeigen der letzten 50 Fehlerzeilen aus dem binären Systemd-Dienstprotokoll',
        en: '`df -h sshd` displaying the last 50 error lines recorded inside the binary systemd service journal',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: '`journalctl` liest das zentrale systemd-Journal: `-u` filtert nach der Unit (`sshd`), `-p err` nach Priorität Error (oder höher) und `-n 50` begrenzt auf die letzten 50 Einträge.',
      en: '`journalctl -u sshd -p err -n 50` filters systemd logs by unit (`-u`), severity (`-p`), and recent count (`-n`).',
    },
    tags: ['Linux', 'journalctl', 'Troubleshooting'],
  },

  // =========================================================================
  // M6: IT-SECURITY & KRYPTOGRAFIE (6 Fragen)
  // =========================================================================
  {
    id: 'im50_m6_1',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Warum garantiert TLS 1.3 durch zwingende Nutzung von ephemerem Diffie-Hellman (ECDHE) standardmäßig Perfect Forward Secrecy (PFS)?',
      en: 'Why does TLS 1.3 guarantee Perfect Forward Secrecy (PFS) by mandating ephemeral Diffie-Hellman (ECDHE)?',
    },
    options: [
      {
        de: 'Jede Sitzung handelt kurzlebige Schlüssel neu aus, sodass ein später geleakter Server-Key alte Mitschnitte nicht entschlüsselt',
        en: 'Each session negotiates short-lived keys, so a later leaked server private key cannot decrypt past captures',
      },
      {
        de: 'Der Server verzichtet in TLS 1.3 vollständig auf X.509-Zertifikate und verschlüsselt nur noch mit Base64',
        en: 'The server drops X.509 certificates completely in TLS 1.3 and encodes traffic exclusively with Base64',
      },
      {
        de: 'Alle Sitzungsschlüssel werden dauerhaft im öffentlichen DNS-TXT-Record gespeichert und monatlich rotiert',
        en: 'All session keys are stored permanently inside public DNS TXT records and rotated once per month',
      },
      {
        de: 'Der Browser und der Server verwenden für alle Kunden denselben statischen AES-Schlüssel aus dem Zertifikat',
        en: 'Browser and server reuse the exact same static AES key embedded inside the server certificate for every user',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Perfect Forward Secrecy schützt aufgezeichneten Datenverkehr gegen nachträgliche Kompromittierung des langfristigen privaten Server-Schlüssels, weil jede Verbindung eigene flüchtige Sitzungsschlüssel vereinbart.',
      en: 'PFS ensures that even if the server’s long-term private key is compromised later, previously recorded traffic cannot be decrypted because each session used ephemeral keys.',
    },
    tags: ['TLS 1.3', 'PFS', 'Kryptografie'],
  },
  {
    id: 'im50_m6_2',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Alice sendet Bob eine digital signierte (nicht verschlüsselte) E-Mail. Welchen Schlüssel nutzt Alice zum Signieren und welchen Bob zum Prüfen?',
      en: 'Alice sends Bob a digitally signed (unencrypted) email. Which key does Alice use to sign and which does Bob use to verify?',
    },
    options: [
      {
        de: 'Alice signiert mit Bobs öffentlichem Schlüssel; Bob prüft die Signatur mit seinem eigenen privaten Schlüssel',
        en: 'Alice signs with Bob’s public key; Bob verifies the signature using his own private key',
      },
      {
        de: 'Alice signiert mit ihrem eigenen privaten Schlüssel; Bob prüft die Signatur mit Alices öffentlichem Schlüssel',
        en: 'Alice signs with her own private key; Bob verifies the signature using Alice’s public key',
      },
      {
        de: 'Alice signiert mit ihrem öffentlichen Schlüssel; Bob prüft die Signatur mit dem privaten Schlüssel der CA',
        en: 'Alice signs with her public key; Bob verifies the signature using the Certificate Authority’s private key',
      },
      {
        de: 'Beide verwenden für die digitale Signatur denselben symmetrischen AES-256-Schlüssel ohne Hash-Funktion',
        en: 'Both parties use the exact same symmetric AES-256 key for the digital signature without hashing',
      },
    ],
    correctIndices: [1],
    distractorFeedback: {
      0: {
        de: 'Achtung Verwechslungsgefahr! Mit Bobs öffentlichem Schlüssel wird *verschlüsselt* (Vertraulichkeit), nicht *signiert* (Integrität/Authentizität)!',
        en: 'Watch out! Encrypting for Bob uses Bob’s public key; signing to prove it came from Alice uses Alice’s private key!',
      },
    },
    explanation: {
      de: 'Merksatz für die IHK: Verschlüsseln = öffentlicher Schlüssel des Empfängers. Signieren = privater Schlüssel des Absenders (Prüfung über öffentlichen Schlüssel des Absenders).',
      en: 'Exam rule: Encrypt = recipient’s public key. Sign = sender’s private key (verified with sender’s public key).',
    },
    tags: ['PKI', 'Signatur', 'Asymmetrisch'],
  },
  {
    id: 'im50_m6_3',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 3,
    type: 'single',
    prompt: {
      de: 'Welchen datenschutz- und performancebezogenen Vorteil bietet OCSP Stapling gegenüber einer klassischen Live-OCSP-Abfrage durch den Browser?',
      en: 'What privacy and performance advantage does OCSP Stapling offer over a classic live OCSP lookup by the browser?',
    },
    options: [
      {
        de: 'Der Webserver liefert eine signierte Statusantwort der CA direkt im TLS-Handshake mit, ohne CA-Tracking des Clients',
        en: 'The web server attaches a CA-signed status response directly in the TLS handshake without leaking client browsing to the CA',
      },
      {
        de: 'Der Browser lädt beim Systemstart pauschal alle jemals weltweit widerrufenen Zertifikate als Textdatei herunter',
        en: 'The browser downloads a single text file of every revoked certificate worldwide upon every operating system boot',
      },
      {
        de: 'Die Zertifizierungsstelle darf gesperrte Zertifikate damit auch nach Ablauf der Gültigkeit weiter als gültig markieren',
        en: 'The Certificate Authority can mark expired certificates as valid indefinitely without issuing renewals',
      },
      {
        de: 'Der Client muss für die Zertifikatsprüfung keinen TLS-Handshake mehr durchführen und verbindet sich per HTTP',
        en: 'The client skips the TLS handshake completely for revocation checks and connects over plain HTTP instead',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Beim OCSP Stapling holt der Webserver periodisch eine signierte OCSP-Antwort seiner CA ab und heftet („stapled“) sie an den TLS-Handshake. Das spart Client-Latenz und verhindert, dass die CA sieht, welche Websites Nutzer besuchen.',
      en: 'With OCSP Stapling, the server fetches and caches a signed CA revocation status and presents it during TLS handshake—cutting latency and preserving user privacy.',
    },
    tags: ['PKI', 'OCSP Stapling', 'TLS'],
  },
  {
    id: 'im50_m6_4',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Ein Angreifer schleust schädliches JavaScript in ein unzureichend gefiltertes Kommentarfeld einer Web-App ein, sodass es im Browser anderer Besucher läuft. Um welchen Angriff handelt es sich?',
      en: 'An attacker injects malicious JavaScript into an unsanitized comment field of a web app so it executes in other visitors’ browsers. Which attack is this?',
    },
    options: [
      {
        de: 'Stored Cross-Site Scripting (XSS), weil fremder Skriptcode dauerhaft gespeichert und im Client-Browser ausgeführt wird',
        en: 'Stored Cross-Site Scripting (XSS), because attacker script is persisted and executed in victim browsers',
      },
      {
        de: 'SQL-Injection (SQLi), weil der eingeschleuste JavaScript-Code direkt neue Tabellen im Datenbank-Server anlegt',
        en: 'SQL Injection (SQLi), because injected JavaScript code directly creates new tables on the database server',
      },
      {
        de: 'ARP-Spoofing, weil das Kommentarfeld gefälschte MAC-Adressen an den Webserver im Rechenzentrum übermittelt',
        en: 'ARP Spoofing, because the comment field sends forged MAC addresses to the data center web server',
      },
      {
        de: 'Cross-Site Request Forgery (CSRF), weil der Browser des Opfers ohne Skript-Einschleusung fremde Formulare absendet',
        en: 'Cross-Site Request Forgery (CSRF), because the victim browser submits forged requests without script injection',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Wird bösartiger JavaScript-Code serverseitig gespeichert und an andere Nutzer ausgeliefert, liegt Stored XSS vor. Gegenmaßnahmen: kontextabhängiges Output-Encoding und Content Security Policy (CSP).',
      en: 'Persisting malicious script that executes in other users’ browsers is Stored XSS. Mitigate via context-aware output encoding and CSP.',
    },
    tags: ['XSS', 'OWASP', 'Web-Security'],
  },
  {
    id: 'im50_m6_5',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welches Grundprinzip unterscheidet eine Zero-Trust-Sicherheitsarchitektur fundamental vom klassischen Perimeter-Modell („Burg & Burggraben“)?',
      en: 'Which core principle fundamentally separates a Zero Trust security architecture from the classic perimeter ("castle-and-moat") model?',
    },
    options: [
      {
        de: 'Geräte im internen Firmen-LAN erhalten nach der VPN-Einwahl automatisch uneingeschränkten Zugriff auf alle Server',
        en: 'Devices inside the corporate LAN receive automatic unrestricted access to all servers once connected via VPN',
      },
      {
        de: 'Kein Zugriff wird allein aufgrund der Netzwerkposition vertraut; jede Anfrage wird authentifiziert und minimal berechtigt',
        en: 'No request is trusted based on network location alone; every access is continuously verified with least privilege',
      },
      {
        de: 'Externe Firewalls und Verschlüsselung werden abgeschaltet, weil interne Datenbanken nur über Intranet-DNS erreichbar sind',
        en: 'External firewalls and encryption are disabled because internal databases are only listed in intranet DNS',
      },
      {
        de: 'Alle Benutzer erhalten identische lokale Administratorrechte, um den Supportaufwand bei Berechtigungen zu senken',
        en: 'All employees receive identical local administrator accounts to minimize IT helpdesk permission tickets',
      },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Zero Trust („Never Trust, Always Verify“) verlässt sich nicht auf ein vermeintlich sicheres internes Netz, sondern setzt auf starke Identitäten (MFA), Geräteprüfung, Mikrosegmentierung und Least Privilege.',
      en: 'Zero Trust ("Never Trust, Always Verify") removes implicit trust from internal network location, enforcing continuous verification, MFA, microsegmentation, and least privilege.',
    },
    tags: ['Zero Trust', 'Security', 'Architektur'],
  },
  {
    id: 'im50_m6_6',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Worin liegt der wesentliche Unterschied zwischen einem IPS (Intrusion Prevention System) und einem SIEM-System?',
      en: 'What is the essential difference between an IPS (Intrusion Prevention System) and a SIEM platform?',
    },
    options: [
      {
        de: 'Ein IPS blockiert verdächtigen Netzwerkverkehr inline in Echtzeit; ein SIEM sammelt und korreliert Logs systemweit',
        en: 'An IPS blocks suspicious network traffic inline in real time; a SIEM aggregates and correlates logs across systems',
      },
      {
        de: 'Ein SIEM ersetzt alle physischen Switches im LAN; ein IPS erstellt ausschließlich monatliche PDF-Compliance-Berichte',
        en: 'A SIEM replaces all physical LAN switches while an IPS exclusively generates monthly PDF compliance reports',
      },
      {
        de: 'Ein IPS speichert ausschließlich Passwort-Hashes der Active-Directory-Domäne; ein SIEM verteilt Windows-Updates',
        en: 'An IPS exclusively stores Active Directory password hashes while a SIEM deploys Windows security updates',
      },
      {
        de: 'Beide Systeme führen exakt dieselbe Paketfilterung auf Layer 3 aus und unterscheiden sich nur durch die Lizenzform',
        en: 'Both systems perform identical Layer-3 packet filtering and differ only in commercial software licensing',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Ein IPS steht direkt im Datenpfad (inline) und verwirft Angriffe sofort. Ein SIEM führt Protokolle von Firewalls, Servern, Endpoints und Cloud-Diensten zusammen, um komplexe Angriffsketten per Korrelation zu erkennen.',
      en: 'An IPS operates inline to drop malicious packets immediately, whereas a SIEM centralizes and correlates log telemetry across infrastructure to detect multi-stage attacks.',
    },
    tags: ['SIEM', 'IPS', 'SOC'],
  },

  // =========================================================================
  // M8: WISO, RECHT, DATENSCHUTZ & PROJEKTMANAGEMENT (6 Fragen)
  // =========================================================================
  {
    id: 'im50_m8_1',
    moduleId: 'M8',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Nach einem Sicherheitsvorfall wurden Kundendaten (Namen, Adressen, Bankverbindungen) abgegriffen. Innerhalb welcher Frist muss die Meldung nach Art. 33 DSGVO an die Aufsichtsbehörde erfolgen?',
      en: 'Following a breach, customer data (names, addresses, bank details) was exfiltrated. Within what deadline must the supervisory authority be notified under GDPR Art. 33?',
    },
    options: [
      {
        de: 'Unverzüglich und möglichst binnen 72 Stunden nach Bekanntwerden der Datenschutzverletzung',
        en: 'Without undue delay and, where feasible, within 72 hours after becoming aware of the breach',
      },
      {
        de: 'Spätestens innerhalb von 14 Werktagen nach Abschluss einer externen forensischen Prüfung',
        en: 'Within 14 business days at the latest after completing an external forensic investigation',
      },
      {
        de: 'Erst zum Ende des laufenden Geschäftsjahres gesammelt im jährlichen Datenschutzbericht',
        en: 'Only at the end of the current fiscal year bundled inside the annual privacy compliance report',
      },
      {
        de: 'Eine Meldung ist nur erforderlich, wenn mehr als 10.000 betroffene Datensätze entwendet wurden',
        en: 'Notification is only legally required when more than 10,000 individual records have been stolen',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Gemäß Art. 33 DSGVO muss eine Verletzung des Schutzes personenbezogener Daten unverzüglich und möglichst innerhalb von 72 Stunden an die zuständige Datenschutz-Aufsichtsbehörde gemeldet werden (außer sie führt voraussichtlich zu keinem Risiko).',
      en: 'GDPR Article 33 requires notifying the competent supervisory authority without undue delay and ideally within 72 hours of becoming aware of a personal data breach.',
    },
    tags: ['DSGVO', 'Art. 33', 'Datenschutz'],
  },
  {
    id: 'im50_m8_2',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Ein Unternehmen lässt seine Lohnabrechnung inklusive Mitarbeiterdaten von einem externen Cloud-Dienstleister verarbeiten. Welcher Vertrag ist nach Art. 28 DSGVO zwingend erforderlich?',
      en: 'A company processes payroll including employee personal data through an external cloud vendor. Which agreement is mandatory under GDPR Art. 28?',
    },
    options: [
      {
        de: 'Ein Auftragsverarbeitungsvertrag (AVV), der Weisungsbefugnis, Zweckbindung und TOMs verbindlich regelt',
        en: 'A Data Processing Agreement (DPA / AVV) binding instructions, purpose limitation, and technical safeguards',
      },
      {
        de: 'Ein mündlicher Dienstvertrag ohne schriftliche Anlage, da der Cloud-Anbieter alleinige Verantwortung trägt',
        en: 'An informal verbal service contract without written annex because the cloud vendor assumes sole liability',
      },
      {
        de: 'Ein Kaufvertrag nach § 433 BGB mit Eigentumsvorbehalt an den übermittelten Mitarbeiter-Datensätzen',
        en: 'A sales contract under civil code § 433 granting retention of title over transmitted employee records',
      },
      {
        de: 'Ein Tarifvertrag mit dem Betriebsrat, weil die DSGVO für externe Cloud-Hoster nicht anwendbar ist',
        en: 'A collective bargaining agreement with the works council since GDPR does not apply to external cloud hosts',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Sobald ein externer Dienstleister personenbezogene Daten weisungsgebunden im Auftrag verarbeitet (Hosting, SaaS, Lohnbüro, Wartung), ist ein AVV nach Art. 28 DSGVO Pflicht.',
      en: 'Whenever a third party processes personal data on your behalf (hosting, SaaS, payroll, remote maintenance), a Data Processing Agreement (AVV) under GDPR Art. 28 is mandatory.',
    },
    tags: ['DSGVO', 'AVV', 'Recht'],
  },
  {
    id: 'im50_m8_3',
    moduleId: 'M8',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Worin liegt der zentrale rechtliche Unterschied zwischen einem Werkvertrag (§ 631 BGB) und einem Dienstvertrag (§ 611 BGB) bei IT-Projekten?',
      en: 'What is the central legal difference between a contract for work (Werkvertrag, § 631 BGB) and a service contract (Dienstvertrag, § 611 BGB) in IT projects?',
    },
    options: [
      {
        de: 'Beim Werkvertrag wird ein abnahmefähiger Erfolg geschuldet; beim Dienstvertrag nur die fachgerechte Tätigkeit',
        en: 'A contract for work owes a deliverable outcome with acceptance; a service contract owes diligent effort only',
      },
      {
        de: 'Beim Dienstvertrag gilt immer eine dreijährige Gewährleistung auf Softwarefehler; beim Werkvertrag entfällt sie',
        en: 'A service contract always carries a three-year software defect warranty while a contract for work has none',
      },
      {
        de: 'Werkverträge dürfen ausschließlich mit Angestellten geschlossen werden; Dienstverträge nur mit IT-Systemhäusern',
        en: 'Contracts for work may only be signed with salaried staff whereas service contracts are limited to agencies',
      },
      {
        de: 'Beim Dienstvertrag erfolgt die Bezahlung erst nach vollständiger Abnahme; beim Werkvertrag stets im Voraus',
        en: 'Service contracts are only paid after formal final acceptance whereas contracts for work are always prepaid',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Werkvertrag = Erfolgsverpflichtung + Abnahme + Mängelhaftung (z. B. Erstellung einer individuellen App nach Pflichtenheft). Dienstvertrag = Tätigkeitsverpflichtung ohne Erfolgsgarantie (z. B. IT-Beratung auf Stundenbasis).',
      en: 'Werkvertrag owes a defined result with formal acceptance and defect liability; Dienstvertrag owes professional effort (e.g., hourly consulting) without guaranteeing a specific outcome.',
    },
    tags: ['Vertragsrecht', 'BGB', 'WISO'],
  },
  {
    id: 'im50_m8_4',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 1,
    type: 'single',
    prompt: {
      de: 'Wie kann ein Berufsausbildungsverhältnis während der Probezeit nach § 22 BBiG beendet werden?',
      en: 'Under German vocational training law (§ 22 BBiG), how may an apprenticeship contract be terminated during the probationary period?',
    },
    options: [
      {
        de: 'Jederzeit schriftlich von beiden Vertragsparteien ohne Einhalten einer Frist und ohne Angabe von Gründen',
        en: 'At any time in writing by either party without observing a notice period and without stating reasons',
      },
      {
        de: 'Ausschließlich durch den Ausbildungsbetrieb mit einer festen gesetzlichen Kündigungsfrist von vier Wochen',
        en: 'Exclusively by the training company while observing a fixed statutory notice period of four weeks',
      },
      {
        de: 'Nur nach vorheriger schriftlicher Genehmigung durch den zuständigen Prüfungsausschuss der IHK',
        en: 'Only after obtaining prior written approval from the responsible IHK examination committee',
      },
      {
        de: 'Mündlich per Telefonanruf, sofern gleichzeitig ein wichtiger Grund für eine fristlose Kündigung vorliegt',
        en: 'Verbally over the phone provided that a severe cause justifying immediate dismissal is stated',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Nach § 22 Abs. 1 BBiG kann das Ausbildungsverhältnis während der Probezeit (1 bis 4 Monate) jederzeit ohne Einhalten einer Kündigungsfrist schriftlich (und ohne Begründung) von beiden Seiten gekündigt werden.',
      en: 'Under § 22 BBiG, either party may terminate the apprenticeship in writing at any time during probation without notice or reasons.',
    },
    tags: ['BBiG', 'Arbeitsrecht', 'WISO'],
  },
  {
    id: 'im50_m8_5',
    moduleId: 'M8',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Welche Aufgabenverteilung gilt im agilen Framework Scrum zwischen Product Owner und Scrum Master?',
      en: 'Which separation of duties applies between the Product Owner and Scrum Master in Scrum?',
    },
    options: [
      {
        de: 'Der Product Owner priorisiert das Product Backlog (Wert); der Scrum Master beseitigt Hindernisse und coacht den Prozess',
        en: 'The Product Owner prioritizes the Product Backlog (value); the Scrum Master removes impediments and coaches the process',
      },
      {
        de: 'Der Scrum Master legt die fachlichen Anforderungen und das Budget fest; der Product Owner programmiert die Sprints',
        en: 'The Scrum Master defines business requirements and budget while the Product Owner writes production sprint code',
      },
      {
        de: 'Beide Rollen dürfen disziplinarische Abmahnungen aussprechen und verteilen täglich einzelne Code-Zeilen an Entwickler',
        en: 'Both roles act as disciplinary managers and assign individual lines of code to developers every morning',
      },
      {
        de: 'Der Product Owner moderiert ausschließlich die Retrospektive; der Scrum Master genehmigt die Kundenrechnungen',
        en: 'The Product Owner exclusively facilitates retrospectives while the Scrum Master approves client invoices',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'In Scrum verantwortet der Product Owner das „Was“ (maximierter Produktwert & Product Backlog), während der Scrum Master als Servant Leader für das „Wie“ (Scrum-Prozess, Impediments beseitigen) sorgt.',
      en: 'The Product Owner owns the "What" (maximizing product value and backlog priority), while the Scrum Master serves the team by coaching Scrum practices and removing impediments.',
    },
    tags: ['Scrum', 'Projektmanagement', 'Agil'],
  },
  {
    id: 'im50_m8_6',
    moduleId: 'M8',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    prompt: {
      de: 'Woran erkennt man in einem Netzplan (CPM) zweifelsfrei die Vorgänge auf dem kritischen Pfad?',
      en: 'In a Critical Path Method (CPM) network diagram, how do you unambiguously identify activities on the critical path?',
    },
    options: [
      {
        de: 'An einem Gesamtpuffer (GP) von 0, sodass jede Verzögerung dieser Vorgänge direkt den Projektendtermin verschiebt',
        en: 'By a Total Float (GP) of 0, meaning any delay on these tasks directly postpones the project finish date',
      },
      {
        de: 'An der kürzesten Einzeldauer im gesamten Projekt, weil kurze Arbeitspakete besonders fehleranfällig sind',
        en: 'By the shortest individual duration in the project, since short work packages are most prone to errors',
      },
      {
        de: 'An einem freien Puffer von mindestens 5 Tagen, damit genügend Reserve für unvorhergesehene Risiken bleibt',
        en: 'By a Free Float of at least 5 days so enough schedule reserve remains for unforeseen project risks',
      },
      {
        de: 'An den höchsten Sachkosten pro Arbeitspaket unabhängig von den zeitlichen Abhängigkeiten im Netzplan',
        en: 'By the highest material budget per work package regardless of schedule dependencies in the network diagram',
      },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Vorgänge auf dem kritischen Pfad haben keinen zeitlichen Spielraum: Gesamtpuffer GP = SAZ − FAZ = SEZ − FEZ = 0. Verzögert sich auch nur einer davon, verlängert sich das Gesamtprojekt.',
      en: 'Critical-path tasks have zero slack (Total Float = 0). Any delay on a critical task directly delays the overall project completion date.',
    },
    tags: ['CPM', 'Netzplan', 'Projektmanagement'],
  },
];
