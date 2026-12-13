import type { ClassroomLesson } from '../../types/classroom';

export const STAGE_1_LESSONS: ClassroomLesson[] = [
  // 12: OSI & TCP/IP (preserves existing ID les_m1_osi_tcp!)
  {
    id: 'les_m1_osi_tcp',
    order: 12,
    stage: 'ap1',
    subject: 'netzwerk',
    moduleId: 'M1',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    estimatedMinutes: 8,
    title: {
      de: 'Das OSI-7-Schichten-Modell, TCP/IP & die wichtigsten Ports',
      en: 'OSI 7-Layer Model, TCP/IP Stack & Essential Ports',
    },
    subtitle: {
      de: 'Wie Datenpakete wie verschachtelte Briefumschläge durch Switches, Router und das Internet reisen.',
      en: 'How data packets travel like nested envelopes through switches, routers, and the Internet.',
    },
    keyTakeaway: {
      de: 'Schicht 1 = Kabel/Bit · Schicht 2 = Switch/MAC (Frame) · Schicht 3 = Router/IP (Paket) · Schicht 4 = TCP/UDP & Ports (Segment)!',
      en: 'Layer 1 = Cable/Bits · Layer 2 = Switch/MAC (Frame) · Layer 3 = Router/IP (Packet) · Layer 4 = TCP/UDP Ports (Segment)!',
    },
    everydayAnalogy: {
      title: { de: 'Datenversand wie ein Einschreiben per Post', en: 'Networking Like Registered Mail' },
      story: {
        de: 'Du schreibst einen Brief (Layer 7: HTTP-Daten), legst ihn in einen Briefumschlag mit „Abteilung Buchhaltung“ (Layer 4: Port 443), schreibst die Straßenadresse drauf (Layer 3: IP-Adresse), die Post packt ihn in die lokale Lieferkiste für den nächsten Transporter (Layer 2: MAC-Adresse) und der LKW fährt über die Straße (Layer 1: Kabel)!',
        en: 'Letter = L7 payload, department = L4 port, street address = L3 IP, local delivery bin = L2 MAC, highway = L1 cable!',
      },
      mapping: [
        { everyday: { de: 'Briefinhalt', en: 'Letter content' }, itConcept: { de: 'Layer 7 Anwendung (HTTP, DNS, SSH)', en: 'Layer 7 Application' } },
        { everyday: { de: 'Abteilung / Zimmernummer', en: 'Room / department' }, itConcept: { de: 'Layer 4 Port (443, 22, 53)', en: 'Layer 4 Port' } },
        { everyday: { de: 'Weltweite Postadresse', en: 'Global street address' }, itConcept: { de: 'Layer 3 IP-Adresse (Router)', en: 'Layer 3 IP (Router)' } },
        { everyday: { de: 'Lokaler Kurier im Gebäude', en: 'Local courier' }, itConcept: { de: 'Layer 2 MAC-Adresse (Switch)', en: 'Layer 2 MAC (Switch)' } },
      ],
    },
    glossary: [
      { term: 'Kapselung (Encapsulation)', simpleExplanation: { de: 'Jede Schicht fügt beim Senden ihren eigenen Header (Kopfzeile) um die Daten hinzu. Der Empfänger packt sie von L1 bis L7 wieder aus.', en: 'Each layer wraps the payload with its own header while sending.' } },
      { term: 'TCP vs. UDP', simpleExplanation: { de: 'TCP ist das „Einschreiben mit Rückschein“ (3-Way-Handshake SYN/SYN-ACK/ACK, garantiert vollständig). UDP ist die „Postkarte“ (rasend schnell, aber ohne Empfangsbestätigung — ideal für VoIP, DNS, Gaming).', en: 'TCP guarantees delivery via 3-way handshake; UDP is fast and connectionless.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Alle 7 Schichten mit Merksatz („All People Seem To Need Data Processing“)', en: 'All 7 Layers With Mnemonic' },
        paragraphs: [
          {
            de: '7 Anwendung (HTTP, HTTPS, SSH, DNS, SMTP) · 6 Darstellung (TLS-Verschlüsselung, UTF-8, Kompression) · 5 Sitzung (Session-Steuerung) · 4 Transport (TCP/UDP, Ports, Segmente) · 3 Vermittlung (IPv4/IPv6, Routing, Pakete) · 2 Sicherung (Ethernet, MAC, VLAN, Switch, Frames) · 1 Bitübertragung (Kupfer, Glasfaser, WLAN-Funk, Hub, Bits).',
            en: 'L7 Application · L6 Presentation · L5 Session · L4 Transport · L3 Network · L2 Data Link · L1 Physical.',
          },
          {
            de: 'Pflicht-Ports für jede Prüfung: 22 (SSH), 25 (SMTP), 53 (DNS UDP/TCP), 67/68 (DHCP), 80 (HTTP), 443 (HTTPS), 445 (SMB), 3389 (RDP), 5432 (PostgreSQL).',
            en: 'Must-know ports: 22 SSH, 53 DNS, 67/68 DHCP, 80 HTTP, 443 HTTPS, 445 SMB, 3389 RDP.',
          },
        ],
        formulaOrCommand: 'TCP-Handshake: Client --SYN--> Server --SYN-ACK--> Client --ACK--> Verbunden!',
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK dazu fragt', en: 'What IHK Exams Test' },
      points: [
        { de: 'Zuordnung von Geräten zu OSI-Schichten: Hub/Repeater = L1, Switch/Bridge = L2, Router/L3-Switch = L3.', en: 'Mapping Hub (L1), Switch (L2), and Router (L3).' },
        { de: 'Begründen, warum Voice-over-IP (Telefonie) UDP statt TCP nutzt (Nachsenden alter Sprachpakete erzeugt stotternde Latenz!).', en: 'Why VoIP uses UDP over TCP (retransmissions ruin real-time audio).' },
      ],
    },
    interactiveLab: {
      type: 'osi_encapsulation',
      prompt: {
        de: 'Klicke „Kapselung abspielen“ und verfolge live, wie deine Web-Anfrage von Schicht 7 bis zum Bitstrom auf Schicht 1 verpackt wird!',
        en: 'Play the encapsulation animation from Layer 7 all the way down to raw Layer 1 bits!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Ein normaler Switch routet nach IP-Adressen.“', en: '"A standard switch routes by IP address."' },
        rightUnderstanding: { de: 'Nein! Ein klassischer Layer-2-Switch kennt nur MAC-Adressen (MAC-Tabelle). Erst ein Router (Layer 3) liest IP-Adressen!', en: 'L2 switches forward strictly by MAC address; Routers handle Layer 3 IPs!' },
      },
    ],
    workedExample: {
      title: { de: 'Warum nutzt DNS normalerweise UDP Port 53?', en: 'Why Does DNS Normally Use UDP Port 53?' },
      steps: [
        { de: 'Eine DNS-Anfrage („Welche IP hat example.de?“) passt in ein winziges Paket.', en: 'A DNS query fits in a tiny single packet.' },
        { de: 'Ohne TCP-3-Way-Handshake spart UDP 2 komplette Hin-und-Her-Wege (Latenz!).', en: 'Skipping the TCP 3-way handshake saves round-trip latency.' },
      ],
      result: { de: 'Schnelle Namensauflösung über UDP 53 (TCP 53 nur bei großen Antworten / Zonentransfers).', en: 'Fast lookup via UDP 53 (TCP 53 for large responses/zone transfers).' },
    },
    miniChecks: [
      {
        question: { de: 'Auf welcher OSI-Schicht arbeitet ein klassischer Router?', en: 'Which OSI layer does a classic router operate on?' },
        options: [{ de: 'Schicht 2 (MAC)', en: 'Layer 2 (MAC)' }, { de: 'Schicht 3 (IP / Vermittlung)', en: 'Layer 3 (Network / IP)' }, { de: 'Schicht 4 (Ports)', en: 'Layer 4 (Ports)' }],
        correctIndex: 1,
        feedback: { de: 'Richtig! Router vermitteln IP-Pakete auf Layer 3.', en: 'Correct! Routers forward IP packets at Layer 3.' },
      },
    ],
    nextAction: { label: { de: 'OSI & Port Matcher spielen', en: 'Play OSI & Port Matcher' }, targetView: 'game-rapid-quiz' },
  },

  // 13: Netzwerk-Hardware & Strukturierte Verkabelung (EN 50173, Glasfaser)
  {
    id: 'les_s1_cabling_en50173',
    order: 13,
    stage: 'ap1',
    subject: 'netzwerk',
    moduleId: 'M1',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    estimatedMinutes: 7,
    title: {
      de: 'Netzwerk-Hardware & Verkabelung: Cat6A, EN 50173 (90+10 m) & Glasfaser',
      en: 'Network Hardware & Structured Cabling: Cat6A, EN 50173 & Fiber',
    },
    subtitle: {
      de: 'Kupfer vs. Glasfaser (Singlemode OS2 vs. Multimode OM4), PoE und die 100-Meter-Grenze im Gebäude.',
      en: 'Copper vs. Singlemode/Multimode fiber, PoE power classes, and the 90+10 m permanent link limit.',
    },
    keyTakeaway: {
      de: 'EN 50173 Tertiärverkabelung (Kupfer): max. 90 m Verlegekabel + 10 m Patchkabel = 100 m gesamt! Für > 100 m oder Blitzschutz: Glasfaser!',
      en: 'EN 50173 Copper Limit: 90 m permanent link + 10 m patch cords = 100 m total. Use Fiber for >100 m or EMI immunity!',
    },
    everydayAnalogy: {
      title: { de: 'Primär-, Sekundär- & Tertiärverkabelung wie Autobahn, Bundesstraße & Einfahrt', en: 'Cabling Tiers Like Highways, Main Roads & Driveways' },
      story: {
        de: 'Zwischen Gebäuden (Primär) liegt die Lichtgeschwindigkeits-Autobahn aus Glasfaser. Im Treppenhaus zwischen den Etagen (Sekundär) laufen dicke Steigleitungen. Und auf der Etage vom Verteiler bis zur Schreibtisch-Dose (Tertiär) liegt Kupferkabel (max. 90 m + Patchkabel)!',
        en: 'Campus backbone = highway (fiber), building risers = main roads, floor-to-desk = local copper driveways (≤100 m).',
      },
      mapping: [
        { everyday: { de: 'Zwischen Gebäuden (Campus)', en: 'Between buildings' }, itConcept: { de: 'Primärverkabelung (Glasfaser OS2)', en: 'Primary / Campus Backbone' } },
        { everyday: { de: 'Zwischen Etagen (Steigleitung)', en: 'Between floors' }, itConcept: { de: 'Sekundärverkabelung (OM4/OS2)', en: 'Secondary / Riser Backbone' } },
        { everyday: { de: 'Etagenverteiler → Schreibtisch', en: 'Floor switch → desk' }, itConcept: { de: 'Tertiärverkabelung (Cat6A/Cat7 ≤ 100 m)', en: 'Tertiary / Horizontal Cabling' } },
      ],
    },
    glossary: [
      { term: 'Singlemode (OS2, gelb)', simpleExplanation: { de: 'Winziger 9-µm-Kern + Laserlicht: schafft 10–40+ km fast ohne Dämpfung (Gebäudeverbindung / Weitverkehr).', en: '9 µm core with laser — reaches 10–40+ km.' } },
      { term: 'Multimode (OM3/OM4, türkis/violett)', simpleExplanation: { de: 'Dickerer 50-µm-Kern + LED/VCSEL: günstigere Transceiver, perfekt im Gebäude/Rechenzentrum bis ~300–550 m bei 10 Gbit/s.', en: '50 µm core — cost-effective inside buildings up to ~400 m.' } },
      { term: 'PoE (Power over Ethernet)', simpleExplanation: { de: 'Liefert Daten UND Strom über dasselbe Netzwerkkabel (IEEE 802.3af = 15,4 W, 802.3at PoE+ = 30 W) — ideal für WLAN-Access-Points & IP-Kameras!', en: 'Delivers data and power over one Ethernet cable for APs and IP cameras.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Warum Glasfaser Kupfer schlägt — und wann Kupfer bleibt', en: 'When to Choose Fiber vs. Copper' },
        paragraphs: [
          {
            de: 'Vorteile Glasfaser (LWL): Immun gegen elektromagnetische Störungen (Fabrikhallen!), keine Potentialausgleichs-Probleme zwischen Gebäuden (Blitzschutz!), extrem hohe Reichweite & Abhörsicherheit. Nachteil: Kein PoE möglich, teurere SFP+-Module und Spleißtechnik.',
            en: 'Fiber is EMI-immune, electrically isolated between buildings, and long-range — but cannot carry PoE and costs more to terminate.',
          },
          {
            de: 'Schirmung bei Kupfer (S/FTP): S = Geflechtschirm um das gesamte Kabel, F = Folienschirm um jedes Adernpaar (Twisted Pair). Cat6A schafft volle 10 Gbit/s auf 100 m (500 MHz)!',
            en: 'S/FTP combines outer braid shielding with foil around each twisted pair. Cat6A delivers 10 Gbps at 100 m.',
          },
        ],
        formulaOrCommand: 'EN 50173: 90 m Permanent Link + 10 m Patch = 100 m  |  OS2 = 9 µm (gelb)  |  OM4 = 50 µm (violett)',
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK dazu fragt', en: 'What IHK Exams Test' },
      points: [
        { de: 'Warum zwei Gebäude IMMER per Glasfaser verbunden werden (Potentialunterschiede, Blitzschutz, Distanz > 100 m).', en: 'Why inter-building links always use fiber (ground loops, lightning, distance).' },
        { de: 'Unterscheidung Collision Domain (Switch trennt sie pro Port!) vs. Broadcast Domain (erst Router oder VLAN trennt sie!).', en: 'Collision domain (split by switch) vs. broadcast domain (split by router/VLAN).' },
      ],
    },
    interactiveLab: {
      type: 'osi_encapsulation',
      prompt: {
        de: 'Springe im OSI-Visualizer auf Schicht 2 (Switch/MAC) und Schicht 1 (Kabel/Glasfaser) und vergleiche, welche Informationen wo sichtbar sind!',
        en: 'Jump to Layer 2 and Layer 1 in the OSI Visualizer to see how hardware handles frames and bits!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Multimode schafft größere Entfernungen als Singlemode, weil es ‚Multi‘ heißt.“', en: '"Multimode reaches farther than Singlemode."' },
        rightUnderstanding: { de: 'Genau umgekehrt! Bei Multimode prallen viele Lichtstrahlen an den Wänden ab (Modendispersion → max. ~550 m). Singlemode führt EINEN geraden Laserstrahl über 40+ km!', en: 'Singlemode carries one straight laser beam for 40+ km; Multimode suffers modal dispersion after ~400–550 m.' },
      },
    ],
    workedExample: {
      title: { de: 'Auswahl für 250 m Verbindung zwischen Lagerhalle und Büro', en: '250 m Link Between Warehouse and Office' },
      steps: [
        { de: '1. Distanz 250 m > 100 m → Kupfer (Cat6A/7) scheidet aus.', en: '250 m exceeds 100 m copper limit.' },
        { de: '2. Zwei getrennte Gebäude → Glasfaser schützt vor Potentialunterschieden.', en: 'Two separate buildings require electrical isolation via fiber.' },
        { de: '3. Wahl: Singlemode OS2 (zukunftssicher für 10/40/100 Gbit/s).', en: 'Choose Singlemode OS2 for future-proof bandwidth.' },
      ],
      result: { de: 'Singlemode-Glasfaser (OS2) mit LC-Duplex-Steckern und SFP+-Modulen.', en: 'Singlemode OS2 fiber with LC duplex connectors and SFP+ transceivers.' },
    },
    miniChecks: [
      {
        question: { de: 'Wie lang darf ein verlegtes Kupfer-Kabel (Permanent Link) laut EN 50173 maximal sein?', en: 'What is the maximum permanent link length for copper under EN 50173?' },
        options: [{ de: '50 Meter', en: '50 m' }, { de: '90 Meter (+ 10 m Patchkabel)', en: '90 m (+ 10 m patch cords)' }, { de: '300 Meter', en: '300 m' }],
        correctIndex: 1,
        feedback: { de: 'Exakt! 90 m fest verlegt + max. 10 m Patchkabel = 100 m Channel.', en: 'Exact! 90 m permanent + 10 m patch = 100 m.' },
      },
    ],
    nextAction: { label: { de: 'M1-Netzwerk-Theorie üben', en: 'Drill M1 Networking' }, targetView: 'game-rapid-quiz' },
  },

  // 14: IPv4 Grundlagen, DHCP (DORA), DNS & NAT
  {
    id: 'les_s1_ipv4_dhcp_dns',
    order: 14,
    stage: 'ap1',
    subject: 'netzwerk',
    moduleId: 'M1',
    examPart: 'AP1',
    taskKind: 'theory',
    estimatedMinutes: 8,
    title: {
      de: 'IPv4 verstehen: Private Netze (RFC 1918), DHCP (DORA), DNS & NAT',
      en: 'IPv4 Fundamentals: Private Ranges (RFC 1918), DHCP (DORA), DNS & NAT',
    },
    subtitle: {
      de: 'Was passiert in den ersten 2 Sekunden, wenn du dein Handy ins WLAN einloggst?',
      en: 'What happens in the first 2 seconds when a device joins a Wi-Fi or corporate LAN?',
    },
    keyTakeaway: {
      de: 'Private Netze: 10.0.0.0/8 · 172.16.0.0/12 · 192.168.0.0/16 · DHCP-Ablauf = DORA (Discover, Offer, Request, Acknowledge) · NAT übersetzt privat ↔ öffentlich!',
      en: 'Private ranges: 10/8, 172.16/12, 192.168/16. DHCP = DORA. NAT translates private IPs to public IPs!',
    },
    everydayAnalogy: {
      title: { de: 'DHCP, DNS & NAT wie ein Hotel-Check-in', en: 'DHCP, DNS & NAT as a Hotel Check-In' },
      story: {
        de: 'Du kommst neu ins Hotel (WLAN) und rufst an der Rezeption (DHCP): „Habt ihr ein Zimmer frei?“ → Du bekommst Zimmer 42 (IP 192.168.10.42) auf Zeit (Lease). Dein Telefonbuch übersetzt Namen in Nummern (DNS). Und alle Briefe nach draußen tragen die eine Hotel-Adresse (NAT)!',
        en: 'Reception hands you a temporary room number (DHCP lease), the phonebook maps names to numbers (DNS), and outgoing mail uses the hotel street address (NAT).',
      },
      mapping: [
        { everyday: { de: 'Rezeption vergibt Zimmer auf Zeit', en: 'Front desk assigns room' }, itConcept: { de: 'DHCP (DORA + Lease Time)', en: 'DHCP (DORA + Lease)' } },
        { everyday: { de: 'Telefonbuch Name → Nummer', en: 'Phonebook' }, itConcept: { de: 'DNS (Domain → IP, Port 53)', en: 'DNS (Port 53)' } },
        { everyday: { de: 'Eine Hotel-Adresse für 100 Gäste', en: 'One public address for 100 guests' }, itConcept: { de: 'NAT / PAT am Router', en: 'NAT / PAT on Router' } },
      ],
    },
    glossary: [
      { term: 'DORA (DHCP)', simpleExplanation: { de: 'Discover (Client ruft per Broadcast) → Offer (Server bietet IP an) → Request (Client wählt aus) → Acknowledge (Server bestätigt IP + Maske + Gateway + DNS).', en: 'Discover, Offer, Request, Acknowledge — the 4-step DHCP handshake.' } },
      { term: 'ARP', simpleExplanation: { de: 'Address Resolution Protocol: Fragt im lokalen Netz per Broadcast „Wer hat IP 192.168.10.1? Sag mir deine MAC-Adresse!“', en: 'Resolves a local IPv4 address into a Layer-2 MAC address.' } },
      { term: 'NAT / PAT (Masquerading)', simpleExplanation: { de: 'Übersetzt viele private Firmen-IPs über verschiedene Portnummern auf eine einzige öffentliche Router-IP fürs Internet.', en: 'Maps many private IPs onto one public IP using port numbers.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die 3 privaten RFC-1918-Bereiche (Auswendig lernen!)', en: 'The 3 Private RFC 1918 Ranges' },
        paragraphs: [
          {
            de: '10.0.0.0 – 10.255.255.255 (10.0.0.0/8, riesige Konzernnetze) · 172.16.0.0 – 172.31.255.255 (172.16.0.0/12, mittlere Netze — Achtung: 172.32.x.x ist schon öffentlich!) · 192.168.0.0 – 192.168.255.255 (192.168.0.0/16, Heim- & KMU-Netze). Diese Adressen werden im öffentlichen Internet NIEMALS geroutet!',
            en: '10.0.0.0/8, 172.16.0.0/12 (172.16–172.31), and 192.168.0.0/16 are private and never routed on the public Internet.',
          },
        ],
        formulaOrCommand: 'DHCP = D-O-R-A  |  DNS A-Record = IPv4  |  AAAA-Record = IPv6  |  MX = Mailserver',
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK dazu fragt', en: 'What IHK Exams Test' },
      points: [
        { de: 'Welche 4 Pflichtdaten ein DHCP-Server typischerweise verteilt: IP-Adresse, Subnetzmaske, Standardgateway, DNS-Server.', en: '4 core DHCP options: IP, Subnet Mask, Default Gateway, DNS Server.' },
        { de: 'Unterschied SNAT/PAT (Client surft raus) vs. DNAT/Port-Forwarding (Internet-Nutzer erreicht Webserver in der DMZ).', en: 'Outbound PAT vs. inbound DNAT / Port Forwarding.' },
      ],
    },
    interactiveLab: {
      type: 'cidr_slider',
      preset: 'ipv4_basic',
      prompt: {
        de: 'Wähle die 3 privaten RFC-1918-Beispiel-IPs oben im CIDR-Slider aus und bewege den Regler auf /24, /16 und /8!',
        en: 'Select each of the 3 RFC 1918 example IPs and drag the CIDR slider between /24, /16, and /8!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„172.50.1.1 ist eine private IP-Adresse.“', en: '"172.50.1.1 is a private IP."' },
        rightUnderstanding: { de: 'Falsch! Privat ist NUR 172.16.0.0 bis 172.31.255.255 — ab 172.32.0.0 sind es öffentliche Adressen!', en: 'Only 172.16.0.0–172.31.255.255 is private!' },
      },
    ],
    workedExample: {
      title: { de: 'Neuer Laptop startet im Firmen-LAN (DHCP-Ablauf)', en: 'New Laptop Boots on Corporate LAN' },
      steps: [
        { de: '1. Discover (Broadcast 255.255.255.255): „Hallo, ist ein DHCP-Server da?“', en: 'Discover broadcast searches for DHCP server.' },
        { de: '2. Offer: DHCP-Server bietet 192.168.10.55/24 + Gateway .1 + DNS .2 an.', en: 'Server offers 192.168.10.55/24 + gateway + DNS.' },
        { de: '3. Request → 4. Acknowledge (ACK): IP für 8 Stunden (Lease) fest zugeteilt.', en: 'Client requests it and server confirms via ACK.' },
      ],
      result: { de: 'Gerät ist in unter 1 Sekunde voll netzwerkfähig!', en: 'Device is online in under 1 second!' },
    },
    miniChecks: [
      {
        question: { de: 'In welcher Reihenfolge läuft der DHCP-Handshakes ab?', en: 'What is the exact order of the DHCP handshake?' },
        options: [{ de: 'Discover → Offer → Request → Acknowledge (DORA)', en: 'Discover → Offer → Request → Acknowledge (DORA)' }, { de: 'SYN → ACK → FIN', en: 'SYN → ACK → FIN' }, { de: 'Request → Discover → Offer → ACK', en: 'Request → Discover → Offer → ACK' }],
        correctIndex: 0,
        feedback: { de: 'Perfekt gemerkt: DORA!', en: 'Spot on: DORA!' },
      },
    ],
    nextAction: { label: { de: 'Subnetting Studio testen', en: 'Try Subnetting Studio' }, targetView: 'calc-lab' },
  },

  // 15: Linux Einstieg & Dateisystem (FHS)
  {
    id: 'les_s1_linux_basics',
    order: 15,
    stage: 'ap1',
    subject: 'linux',
    moduleId: 'M3',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    estimatedMinutes: 8,
    title: {
      de: 'Linux-Einstieg ohne Angst: Verzeichnisbaum (FHS), Terminal & Pipes',
      en: 'Linux Without Fear: Filesystem Tree (FHS), Terminal & Pipes',
    },
    subtitle: {
      de: 'Warum es unter Linux kein C:\\ gibt und wie du mit 10 Grundbefehlen jeden Server souverän steuerst.',
      en: 'Why Linux has no C:\\ drive and how 10 core commands give you total server control.',
    },
    keyTakeaway: {
      de: 'Alles beginnt bei / (Root). Konfigurationen liegen in /etc, Logs in /var/log, Nutzerdaten in /home — und die Pipe (|) verkettet Befehle wie ein Fließband!',
      en: 'Everything starts at / (root). Configs live in /etc, logs in /var/log, user files in /home, and | pipes output between tools!',
    },
    everydayAnalogy: {
      title: { de: 'Linux-Dateisystem wie ein umgedrehter Baum + Pipe wie ein Fließband', en: 'Linux FHS as an Inverted Tree & Pipes as an Assembly Line' },
      story: {
        de: 'Statt Laufwerksbuchstaben (C:, D:) hat Linux EINE einzige Wurzel / ganz oben, von der alle Äste abzweigen (/etc, /home, /var). Selbst ein USB-Stick wird einfach an einen Ast „angehängt“ (gemountet, z. B. /mnt/usb). Und mit | (Pipe) schiebst du das Ergebnis von Befehl 1 direkt in Befehl 2!',
        en: 'One root (/) branches into /etc, /home, and /var. Even USB drives mount into this tree, and | chains commands like a conveyor belt.',
      },
      mapping: [
        { everyday: { de: 'Baumwurzel', en: 'Tree root' }, itConcept: { de: '/ (Root-Verzeichnis)', en: '/ (Root directory)' } },
        { everyday: { de: 'Schaltzentrale / Einstellungen', en: 'Control settings' }, itConcept: { de: '/etc (Konfigurationsdateien)', en: '/etc (Config files)' } },
        { everyday: { de: 'Logbuch / Flugschreiber', en: 'Flight recorder' }, itConcept: { de: '/var/log (Fehlerprotokolle)', en: '/var/log (System logs)' } },
      ],
    },
    glossary: [
      { term: 'Pipe (|)', simpleExplanation: { de: 'Leitet die Text-Ausgabe links direkt als Eingabe an den Befehl rechts weiter (z. B. cat /var/log/syslog | grep -i error).', en: 'Sends stdout of the left command as stdin to the right command.' } },
      { term: 'sudo', simpleExplanation: { de: '„Superuser Do“ — führt genau EINEN Befehl mit Root-Adminrechten aus, ohne dauerhaft als Root angemeldet zu sein.', en: 'Runs a single command with elevated root privileges.' } },
      { term: 'Paketmanager (apt / dnf)', simpleExplanation: { de: 'Der sichere App-Store im Terminal: sudo apt update && sudo apt install nginx installiert Software inkl. Abhängigkeiten und Updates.', en: 'Installs and updates verified software packages automatically.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die 10 unverzichtbaren Linux-Befehle (sofort anwendbar)', en: '10 Essential Linux Commands' },
        paragraphs: [
          {
            de: 'Navigation: pwd (Wo bin ich?), ls -la (Alle Dateien inkl. versteckter .dateien & Rechte), cd /etc (Ordner wechseln). Dateien: cp (kopieren), mv (verschieben/umbenennen), rm -r (löschen — Vorsicht!), mkdir (Ordner erstellen).',
            en: 'Navigation: pwd, ls -la, cd. Files: cp, mv, rm -r, mkdir.',
          },
          {
            de: 'Lesen & Suchen: cat (ganze Datei ausgeben), tail -f /var/log/syslog (Log live mitverfolgen!), grep -i "fail" datei (Zeilen mit Suchwort filtern), > überschreibt eine Datei, >> hängt unten an!',
            en: 'Inspection: cat, tail -f (live logs), grep (search), > (overwrite redirect), >> (append redirect).',
          },
        ],
        formulaOrCommand: 'tail -n 50 /var/log/auth.log | grep "Failed password" > alarm.txt',
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK zu Linux-Basics fragt', en: 'IHK Linux Basics Questions' },
      points: [
        { de: 'Unterschied Umleitung > (überschreibt Zieldatei!) vs. >> (hängt an) vs. | (reicht an nächsten Befehl weiter).', en: 'Difference between > (overwrite), >> (append), and | (pipe).' },
        { de: 'Bedeutung von /etc/fstab (automatisches Mounten beim Start) und /etc/hosts (lokale Namensauflösung).', en: 'Purpose of /etc/fstab and /etc/hosts.' },
      ],
    },
    interactiveLab: {
      type: 'linux_chmod_fhs',
      preset: 'fhs',
      prompt: {
        de: 'Klicke im Linux-Verzeichnisbaum alle 5 Standard-Ordner (/etc, /var/log, /home, /bin, /proc) durch und lerne ihren Zweck!',
        en: 'Explore all 5 core Linux FHS directories in the interactive tree!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Bei Linux ist Groß- und Kleinschreibung egal wie bei Windows.“', en: '"Linux filenames are case-insensitive like Windows."' },
        rightUnderstanding: { de: 'Falsch! Linux ist streng case-sensitive: Backup.sh und backup.sh sind zwei völlig verschiedene Dateien!', en: 'Linux is strictly case-sensitive: Backup.sh and backup.sh are separate files!' },
      },
    ],
    workedExample: {
      title: { de: 'Fehlgeschlagene SSH-Logins in 1 Zeile zählen', en: 'Count Failed SSH Logins in 1 Line' },
      steps: [
        { de: '1. grep "Failed" /var/log/auth.log filtert alle Fehlversuche.', en: 'Filter failed lines from /var/log/auth.log.' },
        { de: '2. | wc -l zählt exakt die Zeilenanzahl.', en: 'Pipe to wc -l to count lines.' },
      ],
      result: { de: 'grep "Failed" /var/log/auth.log | wc -l', en: 'grep "Failed" /var/log/auth.log | wc -l' },
    },
    miniChecks: [
      {
        question: { de: 'In welchem Verzeichnis sucht ein Linux-Admin zuerst nach System- & Dienst-Fehlermeldungen?', en: 'Where does a Linux admin look first for system and service error logs?' },
        options: [{ de: '/home', en: '/home' }, { de: '/var/log', en: '/var/log' }, { de: '/bin', en: '/bin' }],
        correctIndex: 1,
        feedback: { de: 'Genau! /var/log ist die erste Anlaufstelle für jedes Troubleshooting.', en: 'Correct! /var/log stores system logs.' },
      },
    ],
    nextAction: { label: { de: 'Linux-Tickets im Incident Terminal lösen', en: 'Solve Linux Tickets' }, targetView: 'game-incident-terminal' },
  },

  // 16: Linux Rechte & Benutzer (preserves existing ID les_m3_linux_permissions!)
  {
    id: 'les_m3_linux_permissions',
    order: 16,
    stage: 'ap1',
    subject: 'linux',
    moduleId: 'M3',
    examPart: 'AP1/AP2',
    taskKind: 'calculation',
    estimatedMinutes: 7,
    title: {
      de: 'Linux-Rechte (chmod 750/644), Eigentümer (chown) & Benutzerverwaltung',
      en: 'Linux Permissions (chmod 750/644), Ownership (chown) & Users',
    },
    subtitle: {
      de: 'Oktalzahlen im Kopf ausrechnen (4-2-1-Regel) und SSH-Keys sicher schützen.',
      en: 'Calculate octal permissions mentally (4-2-1 rule) and lock down SSH keys properly.',
    },
    keyTakeaway: {
      de: 'Merke 4-2-1: r (Read) = 4 · w (Write) = 2 · x (Execute) = 1. Drei Ziffern = Owner · Group · Other (z. B. 750 = rwxr-x---)!',
      en: 'Remember 4-2-1: r=4, w=2, x=1 across Owner · Group · Other (e.g., 750 = rwxr-x---)!',
    },
    everydayAnalogy: {
      title: { de: 'Dateirechte wie ein Tagebuch in einer WG', en: 'File Permissions Like a Diary in a Shared Apartment' },
      story: {
        de: 'Für jede Datei gibt es 3 Personenkreise: 1) Du selbst (Owner), 2) deine WG-Freunde (Group), 3) alle Fremden auf der Straße (Other). Für jeden entscheidest du einzeln: Darf lesen (4)? Darf reinschreiben (2)? Darf das Programm starten (1)? Einfach die erlaubten Zahlen addieren!',
        en: 'Every file sets Read (4), Write (2), and Execute (1) separately for You (Owner), Your Team (Group), and Everyone Else (Other).',
      },
      mapping: [
        { everyday: { de: 'Reinschauen / Lesen', en: 'Read it' }, itConcept: { de: 'r = 4', en: 'r = 4' } },
        { everyday: { de: 'Ändern / Löschen', en: 'Edit it' }, itConcept: { de: 'w = 2', en: 'w = 2' } },
        { everyday: { de: 'Programm starten / Ordner betreten', en: 'Run / enter folder' }, itConcept: { de: 'x = 1', en: 'x = 1' } },
      ],
    },
    glossary: [
      { term: 'chmod', simpleExplanation: { de: 'Change Mode: Ändert Lese-/Schreib-/Ausführungsrechte (z. B. chmod 600 ~/.ssh/id_ed25519 oder chmod +x skript.sh).', en: 'Changes file read/write/execute permissions.' } },
      { term: 'chown', simpleExplanation: { de: 'Change Owner: Ändert Besitzer und Gruppe einer Datei (z. B. sudo chown www-data:www-data /var/www).', en: 'Changes file owner and group.' } },
      { term: '/etc/passwd vs. /etc/shadow', simpleExplanation: { de: '/etc/passwd listet alle Benutzer (für jeden lesbar). Die echten Passwort-Hashes liegen streng geschützt (640/600) in /etc/shadow!', en: '/etc/passwd lists accounts; actual password hashes live safely in /etc/shadow.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die 4 wichtigsten Praxis-Rechtecodes auf einen Blick', en: '4 Essential Real-World Permission Codes' },
        paragraphs: [
          {
            de: '644 (rw-r--r--): Standard für Konfig- und Textdateien. 755 (rwxr-xr-x): Standard für Ordner und öffentliche Skripte. 750 (rwxr-x---): Admin-Ordner — Fremde bleiben komplett ausgesperrt! 600 (rw-------): Pflicht für private SSH-Schlüssel (sonst verweigert SSH aus Sicherheitsgründen den Login!).',
            en: '644 for standard files, 755 for directories/scripts, 750 for private team scripts, 600 for SSH private keys.',
          },
        ],
        formulaOrCommand: 'r=4, w=2, x=1  |  chmod 750 backup.sh  |  chown admin:ops backup.sh',
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK dazu fragt', en: 'What IHK Exams Test' },
      points: [
        { de: 'Umrechnung von -rwxr-x--- in Oktal (750) und umgekehrt.', en: 'Converting -rwxr-x--- to 750 and vice versa.' },
        { de: 'Warum das erste Zeichen bei ls -l ein „d“ (Directory), „-“ (Datei) oder „l“ (Symlink) zeigt.', en: 'Reading the leading file-type character (d, -, l) in ls -l.' },
      ],
    },
    interactiveLab: {
      type: 'linux_chmod_fhs',
      preset: 'chmod',
      prompt: {
        de: 'Klicke die Checkboxen für Owner, Group & Other an und baue 644, 750 und 600 nach — probiere auch 777 aus!',
        en: 'Toggle Owner, Group, and Other bits to build 644, 750, and 600 live!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Wenn etwas nicht läuft, mache ich einfach chmod 777 auf alles!“', en: '"Just run chmod 777 to fix permission errors!"' },
        rightUnderstanding: { de: 'Absolutes No-Go in der Praxis und in der IHK! 777 erlaubt jedem Systembenutzer und Angreifer, Skripte zu manipulieren.', en: 'Never use 777 in production — it lets any local user or attacker hijack files!' },
      },
    ],
    workedExample: {
      title: { de: 'Skript soll von Owner voll genutzt, von Gruppe gelesen & ausgeführt, von anderen gesperrt werden', en: 'Owner Full, Group Read+Exec, Others None' },
      steps: [
        { de: 'Owner: r + w + x = 4 + 2 + 1 = 7.', en: 'Owner: 4+2+1 = 7.' },
        { de: 'Group: r + x = 4 + 0 + 1 = 5.', en: 'Group: 4+0+1 = 5.' },
        { de: 'Other: nichts = 0.', en: 'Other: 0.' },
      ],
      result: { de: 'chmod 750 skript.sh (-rwxr-x---)', en: 'chmod 750 script.sh (-rwxr-x---)' },
    },
    miniChecks: [
      {
        question: { de: 'Welcher Oktalcode entspricht -rw-r-----?', en: 'Which octal code matches -rw-r-----?' },
        options: [{ de: '640', en: '640' }, { de: '750', en: '750' }, { de: '644', en: '644' }],
        correctIndex: 0,
        feedback: { de: 'Exakt! rw- = 4+2 = 6, r-- = 4, --- = 0 → 640!', en: 'Exact! 6, 4, 0 → 640!' },
      },
    ],
    nextAction: { label: { de: 'Linux-Rechte im Quiz festigen', en: 'Drill M3 Server/OS' }, targetView: 'game-rapid-quiz' },
  },

  // 17: PowerShell & Windows-Automatisierung
  {
    id: 'les_s1_powershell',
    order: 17,
    stage: 'ap1',
    subject: 'windows',
    moduleId: 'M3',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    estimatedMinutes: 7,
    title: {
      de: 'PowerShell für Einsteiger: Verb-Noun-Cmdlets & Objekt-Pipeline',
      en: 'PowerShell Basics: Verb-Noun Cmdlets & Object Pipeline',
    },
    subtitle: {
      de: 'Warum moderne Windows-Admins statt hundert Klicks lieber eine klare Zeile PowerShell tippen.',
      en: 'Replace 100 repetitive clicks with one readable PowerShell pipeline.',
    },
    keyTakeaway: {
      de: 'PowerShell-Befehle folgen immer dem Muster Verb-Substantiv (Get-Service, Stop-Process) und reichen echte OBJEKTE durch die Pipeline (|) weiter!',
      en: 'PowerShell uses Verb-Noun cmdlets (Get-Service, Test-NetConnection) and pipes structured OBJECTS, not raw text!',
    },
    everydayAnalogy: {
      title: { de: 'Objekt-Pipeline wie beschriftete Schubladen statt lose Zettel', en: 'Object Pipeline Like Labeled Drawers' },
      story: {
        de: 'Während ältere Konsolen nur reinen Text ausspucken, liefert dir PowerShell fertige Karteikarten mit klaren Feldern (Name, Status, CPU). Du kannst einfach sagen: „Gib mir alle Karten, wo Status = Stopped ist, und starte sie neu!“',
        en: 'PowerShell passes structured cards with named properties (.Status, .CPU) so you can filter cleanly without fragile text parsing.',
      },
      mapping: [
        { everyday: { de: 'Was soll getan werden?', en: 'Action verb' }, itConcept: { de: 'Verb (Get, Set, New, Remove, Test)', en: 'Verb (Get, Set, New, Test)' } },
        { everyday: { de: 'Womit?', en: 'Target resource' }, itConcept: { de: 'Substantiv (Service, NetIPAddress, ADUser)', en: 'Noun (Service, ADUser)' } },
      ],
    },
    glossary: [
      { term: 'Cmdlet', simpleExplanation: { de: 'Ein eingebauter PowerShell-Befehl nach dem Schema Verb-Substantiv (z. B. Get-Process).', en: 'Built-in Verb-Noun PowerShell command.' } },
      { term: 'ExecutionPolicy', simpleExplanation: { de: 'Sicherheitsregel, ob lokale/signierte .ps1-Skripte ausgeführt werden dürfen (z. B. RemoteSigned).', en: 'Policy controlling script execution safety.' } },
    ],
    readingSections: [
      {
        heading: { de: '5 PowerShell-Einzeiler, die dich im Praktikum wie einen Profi wirken lassen', en: '5 High-Impact PowerShell One-Liners' },
        paragraphs: [
          {
            de: 'Netzwerk-Port prüfen (viel besser als ping!): Test-NetConnection server01 -Port 443. Gestoppte Dienste finden: Get-Service | Where-Object {$_.Status -eq "Stopped"}. Neue Benutzer aus CSV anlegen: Import-Csv users.csv | ForEach-Object { New-ADUser ... }.',
            en: 'Use Test-NetConnection -Port 443 to verify TCP ports, Where-Object to filter properties, and Import-Csv for bulk admin automation.',
          },
        ],
        formulaOrCommand: 'Test-NetConnection 192.168.10.5 -Port 5432  |  Get-Service Spooler | Restart-Service',
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK zu Automatisierung fragt', en: 'IHK Automation Focus' },
      points: [
        { de: 'Warum Skripting (PowerShell / Bash) im Betrieb Fehler minimiert und 100 User genauso schnell anlegt wie 1 User.', en: 'Why scripting ensures repeatability and eliminates manual typos.' },
        { de: 'Bedeutung der Pipe (|) und des Vergleichsoperators -eq (equal), -gt (greater than), -ne (not equal).', en: 'PowerShell comparison operators (-eq, -ne, -gt) instead of ==.' },
      ],
    },
    interactiveLab: {
      type: 'windows_ntfs_gpo',
      prompt: {
        de: 'Kombiniere im Windows-Admin-Labor NTFS- und Freigaberechte (dieselben Rechte lassen sich per PowerShell mit Get-Acl / Set-Acl automatisieren!).',
        en: 'Explore effective NTFS & Share permissions in the Windows Admin lab!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„In PowerShell vergleiche ich Werte mit == wie in Python.“', en: '"PowerShell checks equality with ==."' },
        rightUnderstanding: { de: 'Achtung! PowerShell nutzt -eq (gleich), -ne (ungleich), -lt (kleiner), -gt (größer)!', en: 'PowerShell uses -eq, -ne, -lt, -gt!' },
      },
    ],
    workedExample: {
      title: { de: 'Prüfen, ob Webserver auf Port 443 antwortet', en: 'Check HTTPS Port 443 Reachability' },
      steps: [
        { de: 'Befehl: Test-NetConnection web01.firma.local -Port 443.', en: 'Run Test-NetConnection web01.firma.local -Port 443.' },
        { de: 'Ausgabe „TcpTestSucceeded : True“ beweist: DNS, Routing, Firewall UND Webserver-Port funktionieren!', en: 'TcpTestSucceeded: True confirms DNS, routing, firewall, and service!' },
      ],
      result: { de: 'In 2 Sekunden 4 Fehlerquellen auf einmal geprüft!', en: '4 layers verified in 2 seconds!' },
    },
    miniChecks: [
      {
        question: { de: 'Welches PowerShell-Cmdlet prüft gezielt, ob ein bestimmter TCP-Port (z. B. 443) offen ist?', en: 'Which PowerShell cmdlet tests whether a specific TCP port is reachable?' },
        options: [{ de: 'Test-NetConnection -Port 443', en: 'Test-NetConnection -Port 443' }, { de: 'Get-Clipboard', en: 'Get-Clipboard' }, { de: 'Clear-Host', en: 'Clear-Host' }],
        correctIndex: 0,
        feedback: { de: 'Genau! Test-NetConnection (kurz: tnc) ist das wichtigste Netzwerk-Cmdlet unter Windows.', en: 'Correct! Test-NetConnection verifies TCP ports.' },
      },
    ],
    nextAction: { label: { de: 'M3 Server & OS üben', en: 'Practice M3 Server/OS' }, targetView: 'game-rapid-quiz' },
  },

  // 18: Algorithmen, Struktogramme (Nassi-Shneiderman) & PAP
  {
    id: 'les_s1_algorithms_struktogramm',
    order: 18,
    stage: 'ap1',
    subject: 'programmierung',
    moduleId: 'M7',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    estimatedMinutes: 8,
    title: {
      de: 'Algorithmen, Struktogramme (Nassi-Shneiderman) & PAP lesen',
      en: 'Algorithms, Nassi-Shneiderman Diagrams & Flowcharts (PAP)',
    },
    subtitle: {
      de: 'Auch ohne Programmier-Vorkenntnisse jede IHK-Schleife und Verzweigung mit einer Schreibtisch-Test-Tabelle knacken!',
      en: 'Trace any IHK loop, branch, or pseudocode reliably using a trace table.',
    },
    keyTakeaway: {
      de: 'Jedes Programm der Welt besteht aus nur 3 Bausteinen: 1) Sequenz (nacheinander), 2) Verzweigung (WENN/SONST), 3) Schleife (SOLANGE/FÜR)!',
      en: 'Every algorithm consists of just 3 blocks: Sequence, Selection (IF/ELSE), and Loops (WHILE/FOR)!',
    },
    everydayAnalogy: {
      title: { de: 'Algorithmus wie ein Kochrezept — und Trace-Tabelle wie dein Notizzettel', en: 'Algorithm Like a Recipe & Trace Table Like a Scratchpad' },
      story: {
        de: 'Ein Kochrezept sagt Schritt für Schritt: „Solange noch Teig in der Schüssel ist → backe einen Pfannkuchen.“ Wenn du dir auf einem Zettel nach jeder Runde aufschreibst, wie viele Pfannkuchen schon fertig sind (Variablen-Tabelle), machst du NIE wieder einen Flüchtigkeitsfehler!',
        en: 'Tracking each variable in a scratchpad table step-by-step makes tracing any loop effortless.',
      },
      mapping: [
        { everyday: { de: 'Schritt 1, dann Schritt 2', en: 'Step 1 then Step 2' }, itConcept: { de: 'Sequenz (Rechteck)', en: 'Sequence' } },
        { everyday: { de: 'Wenn es regnet → Schirm, sonst Brille', en: 'If raining → umbrella' }, itConcept: { de: 'Verzweigung (IF / ELSE)', en: 'Selection (IF/ELSE)' } },
        { everyday: { de: 'Wiederholen bis Schüssel leer', en: 'Repeat until empty' }, itConcept: { de: 'Kopf- vs. fußgesteuerte Schleife', en: 'Pre-test vs. post-test loop' } },
      ],
    },
    glossary: [
      { term: 'Kopfgesteuerte Schleife (WHILE)', simpleExplanation: { de: 'Prüft die Bedingung VOR dem Durchlauf → läuft 0-mal oder öfter (falls Bedingung von Anfang an falsch ist!).', en: 'Checks condition BEFORE body → runs 0 or more times.' } },
      { term: 'Fußgesteuerte Schleife (DO-WHILE)', simpleExplanation: { de: 'Prüft erst AM ENDE → läuft garantiert mindestens 1-mal durch!', en: 'Checks condition AFTER body → always runs at least once!' } },
      { term: 'PAP vs. Struktogramm', simpleExplanation: { de: 'PAP (Programmablaufplan) nutzt Pfeile und Rauten (Entscheidungen). Das Struktogramm (Nassi-Shneiderman) stapelt rechteckige Blöcke ohne Pfeile!', en: 'Flowcharts use arrows/diamonds; Nassi-Shneiderman diagrams stack nested blocks.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die Schreibtisch-Test-Methode (Garantie für volle IHK-Punkte)', en: 'The Desk-Check Trace Table Method' },
        paragraphs: [
          {
            de: 'Zeichne in der Prüfung neben jedes Struktogramm sofort eine kleine Tabelle mit einer Spalte pro Variable (z. B. i | summe | Bedingung). Rechne niemals 5 Schleifendurchläufe nur im Kopf — ein einziger „Off-by-One“-Fehler (< vs. <=) kostet sonst die Lösung!',
            en: 'Always draw one column per variable and write every single loop iteration down to avoid off-by-one (< vs. <=) errors.',
          },
        ],
        formulaOrCommand: 'WHILE (kopfgesteuert): ≥ 0 Durchläufe  |  DO-WHILE (fußgesteuert): ≥ 1 Durchlauf',
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK zu Pseudocode & Struktogrammen fragt', en: 'IHK Algorithm Questions' },
      points: [
        { de: 'Endwert einer Variable nach einer Zählschleife bestimmen (oft Array-Durchlauf, Minimum/Maximum oder Summe).', en: 'Determining final variable output after a loop over an array.' },
        { de: 'Unterschied Array-Index startet bei 0 (erste Position = arr[0], letzte = arr[laenge - 1]).', en: '0-based array indexing (first element arr[0], last arr[len-1]).' },
      ],
    },
    interactiveLab: {
      type: 'db_norm_algo',
      preset: 'algo',
      prompt: {
        de: 'Klicke im Struktogramm-Stepper Schritt für Schritt durch die Schleife und beobachte, wie sich i, summe und die Bedingung i <= 4 verändern!',
        en: 'Step through the Nassi-Shneiderman loop line-by-line and watch variables update live!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Bei i <= 4 hört die Schleife auf, wenn i = 4 ist.“', en: '"i <= 4 stops before running 4."' },
        rightUnderstanding: { de: 'Nein! <= bedeutet „kleiner ODER GLEICH“ — der Durchlauf mit i = 4 wird noch komplett ausgeführt, erst bei i = 5 bricht die Schleife ab!', en: '<= includes 4! The loop exits only when i reaches 5.' },
      },
    ],
    workedExample: {
      title: { de: 'Summe der Zahlen 1 bis 4 berechnen', en: 'Sum Numbers 1 Through 4' },
      steps: [
        { de: 'Start: summe = 0, i = 1.', en: 'Start: sum = 0, i = 1.' },
        { de: 'i=1 → summe=1 · i=2 → summe=3 · i=3 → summe=6 · i=4 → summe=10.', en: '1 → 3 → 6 → 10.' },
        { de: 'i=5: Bedingung 5 <= 4 ist FALSCH → Ende!', en: 'i=5 fails condition → Exit!' },
      ],
      result: { de: 'Ausgabe: summe = 10', en: 'Output: sum = 10' },
    },
    miniChecks: [
      {
        question: { de: 'Wie oft wird eine fußgesteuerte Schleife (DO-WHILE) mindestens durchlaufen?', en: 'How many times does a post-test (DO-WHILE) loop execute at minimum?' },
        options: [{ de: '0-mal', en: '0 times' }, { de: 'Mindestens 1-mal', en: 'At least 1 time' }, { de: 'Immer 10-mal', en: 'Always 10 times' }],
        correctIndex: 1,
        feedback: { de: 'Richtig! Weil die Prüfung erst am Ende (im Fuß) steht, läuft der Körper immer mindestens einmal.', en: 'Correct! The condition is checked at the bottom.' },
      },
    ],
    nextAction: { label: { de: 'M7 DB & Code Quiz starten', en: 'Practice M7 DB & Code' }, targetView: 'game-rapid-quiz' },
  },

  // 19: Python, JSON & CSV für Systemintegratoren
  {
    id: 'les_s1_python_json',
    order: 19,
    stage: 'ap1',
    subject: 'programmierung',
    moduleId: 'M7',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    estimatedMinutes: 7,
    title: {
      de: 'Python, JSON & CSV für Admins: Skripte lesen & Daten austauschen',
      en: 'Python, JSON & CSV for Sysadmins: Reading Scripts & Data Formats',
    },
    subtitle: {
      de: 'Variablen, Listen, Dictionaries und warum JSON heute das Universal-Format aller REST-APIs ist.',
      en: 'Variables, lists, dicts, and why JSON powers every modern API and automation tool.',
    },
    keyTakeaway: {
      de: 'Python strukturiert Blöcke durch EINRÜCKUNG (4 Leerzeichen) statt geschweifter Klammern. JSON speichert Daten als Schlüssel-Wert-Paare {"hostname": "srv01"}!',
      en: 'Python uses indentation for blocks. JSON represents structured data as {"key": value} objects and [arrays]!',
    },
    everydayAnalogy: {
      title: { de: 'CSV wie eine Excel-Tabelle, JSON wie ein verschachtelter Steckbrief', en: 'CSV Like a Flat Table, JSON Like a Nested Profile Card' },
      story: {
        de: 'CSV trennt flache Werte einfach mit Komma oder Semikolon (Name;IP;RAM). Sobald ein Server aber mehrere Netzwerkkarten mit jeweils mehreren IP-Adressen hat, wird CSV unübersichtlich — genau dafür gibt es JSON mit {Objekten} und [Listen]!',
        en: 'CSV handles flat rows; JSON handles nested objects and arrays cleanly for APIs and configs.',
      },
      mapping: [
        { everyday: { de: 'Einkaufsliste (geordnet)', en: 'Ordered shopping list' }, itConcept: { de: 'Liste / Array [10, 20, 30]', en: 'List / Array [10, 20, 30]' } },
        { everyday: { de: 'Steckbrief mit Feldern', en: 'Labeled profile card' }, itConcept: { de: 'Dictionary / JSON-Objekt {"ram": 32}', en: 'Dict / JSON Object {"ram": 32}' } },
      ],
    },
    glossary: [
      { term: 'Datentypen', simpleExplanation: { de: 'int (Ganzzahl 42), float (Kommazahl 3.14), str (Text "Server"), bool (True/False).', en: 'int, float, str, and bool primitive types.' } },
      { term: 'JSON', simpleExplanation: { de: 'JavaScript Object Notation: schlankes Textformat für APIs (Schlüssel immer in doppelten Anführungszeichen "key": "wert", kein Komma nach dem letzten Element!).', en: 'Lightweight text format using double-quoted keys and no trailing commas.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Python-Admin-Skript in 6 Zeilen verstehen', en: 'Reading a 6-Line Python Admin Script' },
        paragraphs: [
          {
            de: 'Ein Python-Skript liest sich fast wie Englisch: for srv in server_liste: prüft jeden Server der Reihe nach. Mit if srv["ram"] < 16: filterst du kritische Hosts heraus und gibst eine Warnung per print() aus.',
            en: 'Python loops read like plain English: iterate over a list of dicts, check a threshold with if, and alert.',
          },
        ],
        formulaOrCommand: 'for srv in servers:\n    if srv["ram_gb"] < 16:\n        print("Upgrade nötig:", srv["name"])',
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK zu Datenformaten & Code fragt', en: 'IHK Data Format Questions' },
      points: [
        { de: 'Syntaxfehler in einem JSON-Snippet erkennen (einfache Anführungszeichen oder überflüssiges Komma am Ende!).', en: 'Spotting invalid JSON (single quotes or trailing commas).' },
        { de: 'Vergleich JSON (kompakt, modern, REST) vs. XML (ausführlicher, Tags <server>…</server>, Schema-Validierung via XSD).', en: 'Comparing JSON vs. XML.' },
      ],
    },
    interactiveLab: {
      type: 'db_norm_algo',
      preset: 'algo',
      prompt: {
        de: 'Verfolge im Struktogramm-Stepper die exakt gleiche Schleifenlogik, die auch hinter einer Python-while-Schleife steckt!',
        en: 'Trace the exact loop mechanics behind a Python while-loop in the interactive stepper!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„In JSON darf ich einfache Anführungszeichen {\'name\': \'srv1\'} nutzen.“', en: '"Single quotes are valid in JSON."' },
        rightUnderstanding: { de: 'Falsch! Laut JSON-Standard sind ausschließlich DOPPELTE Anführungszeichen {"name": "srv1"} gültig!', en: 'JSON strictly requires DOUBLE quotes for keys and strings!' },
      },
    ],
    workedExample: {
      title: { de: 'Gültiges JSON für einen Firmen-Server', en: 'Valid JSON Object for a Server' },
      steps: [
        { de: 'Schlüssel & Strings in doppelten Anführungszeichen, Zahlen und Booleans ohne.', en: 'Double-quote keys/strings; leave numbers and booleans unquoted.' },
        { de: '{"hostname": "db-01", "ram_gb": 64, "aktiv": true, "vlans": [10, 20]}', en: '{"hostname": "db-01", "ram_gb": 64, "active": true, "vlans": [10, 20]}' },
      ],
      result: { de: '100 % valides, maschinenlesbares JSON!', en: '100% valid JSON!' },
    },
    miniChecks: [
      {
        question: { de: 'Welcher JSON-Ausdruck ist syntaktisch KORREKT?', en: 'Which JSON snippet is syntactically VALID?' },
        options: [{ de: '{"port": 443, "tls": true}', en: '{"port": 443, "tls": true}' }, { de: "{'port': 443, 'tls': True}", en: "{'port': 443, 'tls': True}" }, { de: '{"port": 443,}', en: '{"port": 443,}' }],
        correctIndex: 0,
        feedback: { de: 'Richtig! Doppelte Anführungszeichen, kleingeschriebenes true und kein Komma am Ende.', en: 'Correct! Double quotes, lowercase true, no trailing comma.' },
      },
    ],
    nextAction: { label: { de: 'M7 Code- & DB-Quiz starten', en: 'Drill M7 Code & DB' }, targetView: 'game-rapid-quiz' },
  },

  // 20: BWL Einkauf, Bezugskalkulation, Nutzwertanalyse & AfA
  {
    id: 'les_s1_bwl_procurement',
    order: 20,
    stage: 'ap1',
    subject: 'bwl_wiso',
    moduleId: 'M8',
    examPart: 'AP1/AP2',
    taskKind: 'calculation',
    estimatedMinutes: 8,
    title: {
      de: 'IT-Einkauf & BWL: Bezugskalkulation, Nutzwertanalyse & AfA',
      en: 'IT Procurement & Business Math: Landed Cost, Weighted Scoring & Depreciation',
    },
    subtitle: {
      de: 'Angebote sauber vergleichen (Rabatt, Skonto, Versand), Entscheidungen mit Zahlen begründen und Hardware abschreiben.',
      en: 'Compare vendor quotes (discount, cash discount, freight), build weighted scorecards, and depreciate hardware.',
    },
    keyTakeaway: {
      de: 'Bezugskalkulation immer in der festen Kette: Listenpreis − Rabatt = Zieleinkaufspreis − Skonto = Bareinkaufspreis + Bezugskosten = Bezugspreis!',
      en: 'Landed Cost chain: List Price − Trade Discount = Target Price − Cash Discount (Skonto) = Cash Price + Freight = Landed Price!',
    },
    everydayAnalogy: {
      title: { de: 'Nutzwertanalyse wie der Vergleich von zwei Traum-Autos', en: 'Weighted Scoring Like Comparing Two Cars' },
      story: {
        de: 'Auto A ist billig, aber unsicher. Auto B kostet etwas mehr, hat aber Top-Sicherheit. Du vergibst Gewichte (z. B. 40 % Preis, 60 % Sicherheit — Summe immer 100 %!) und Punkte von 1–10. So entsteht eine objektive, vor dem Chef und IHK-Prüfer verteidigbare Entscheidung!',
        en: 'Assign percentage weights totaling 100% and score each option 1–10 for an objective, defensible decision.',
      },
      mapping: [
        { everyday: { de: 'Mengenrabatt sofort abziehen', en: 'Volume discount first' }, itConcept: { de: 'Rabatt → Zieleinkaufspreis', en: 'Trade Discount → Target Price' } },
        { everyday: { de: 'Belohnung fürs schnelle Zahlen', en: 'Fast-payment bonus' }, itConcept: { de: 'Skonto → Bareinkaufspreis', en: 'Cash Discount (Skonto)' } },
        { everyday: { de: 'Versand & Aufbau drauf', en: 'Shipping & setup added' }, itConcept: { de: '+ Bezugskosten = Bezugspreis', en: '+ Freight = Landed Cost' } },
      ],
    },
    glossary: [
      { term: 'Skonto', simpleExplanation: { de: 'Preisnachlass (meist 2–3 %) bei schneller Zahlung (z. B. innerhalb von 10 Tagen). Wird IMMER vom Zieleinkaufspreis berechnet, NACH dem Rabatt!', en: 'Early-payment discount applied AFTER trade discount.' } },
      { term: 'Lineare AfA', simpleExplanation: { de: 'Absetzung für Abnutzung: Anschaffungskosten geteilt durch Nutzungsdauer in Jahren (z. B. 6.000 € Server ÷ 3 Jahre = 2.000 € pro Jahr).', en: 'Straight-line depreciation: cost divided evenly over useful years.' } },
      { term: 'TCO (Total Cost of Ownership)', simpleExplanation: { de: 'Gesamtkosten über die gesamte Lebensdauer: Kaufpreis + Strom + Lizenzen + Wartung + Schulung (nicht nur der billigste Kaufpreis!).', en: 'All lifetime costs: purchase + power + licenses + maintenance.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die Bezugskalkulation — Rabatt & Skonto niemals addieren!', en: 'Never Add Trade Discount and Skonto Percentages Together!' },
        paragraphs: [
          {
            de: 'Klassische Prüfungsfalle: 10 % Rabatt und 2 % Skonto sind NICHT 12 %! Rechne nacheinander: 1.000 € × 0,90 = 900 € Zieleinkaufspreis. Davon 2 % Skonto abziehen: 900 € × 0,98 = 882 € Bareinkaufspreis. Erst ganz am Ende kommen Versand/Bezugskosten drauf (auf Versand gibt es kein Skonto!).',
            en: '10% discount + 2% Skonto ≠ 12%! Apply sequentially: 1000 × 0.90 = 900, then 900 × 0.98 = 882, then add shipping.',
          },
        ],
        formulaOrCommand: 'Bezugspreis = (Listenpreis × (1 − Rabatt)) × (1 − Skonto) + Bezugskosten',
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK dazu fragt', en: 'What IHK Exams Test' },
      points: [
        { de: 'Vollständiger Angebotsvergleich zweier Lieferanten (netto — Umsatzsteuer ist für Unternehmen ein durchlaufender Posten!).', en: 'Comparing two vendor quotes net of VAT.' },
        { de: 'Gewichtete Nutzwertanalyse in AP1 UND im 50-%-Abschlussprojekt Pflicht!', en: 'Weighted scoring matrix required in AP1 and your 50% capstone project!' },
      ],
    },
    interactiveLab: {
      type: 'biz_psych_coach',
      preset: 'nwa',
      prompt: {
        de: 'Verschiebe den Gewichtungs-Schieberegler zwischen Kosten und Ausfallsicherheit und beobachte, ab welchem Prozentwert Anbieter B Anbieter A überholt!',
        en: 'Slide the Cost vs. HA weighting and watch the winning vendor flip in real time!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„10 % Rabatt + 2 % Skonto = 12 % Gesamtabzug.“', en: '"10% discount + 2% Skonto = 12% off."' },
        rightUnderstanding: { de: 'Falsch! Skonto bezieht sich auf den bereits rabattierten Zieleinkaufspreis → 0,90 × 0,98 = 0,882 (11,8 % statt 12 %)!', en: 'Apply multiplicatively: 0.90 × 0.98 = 0.882 (11.8% total)!' },
      },
    ],
    workedExample: {
      title: { de: 'Server-Angebot: 2.000 € netto, 10 % Rabatt, 2 % Skonto, 50 € Versand', en: '€2,000 Server, 10% Discount, 2% Skonto, €50 Shipping' },
      steps: [
        { de: 'Zieleinkaufspreis: 2.000 € − 10 % = 1.800 €.', en: 'Target price: €2,000 − 10% = €1,800.' },
        { de: 'Bareinkaufspreis: 1.800 € − 2 % (36 €) = 1.764 €.', en: 'Cash price: €1,800 − 2% (€36) = €1,764.' },
        { de: 'Bezugspreis: 1.764 € + 50 € Versand = 1.814 €.', en: 'Landed price: €1,764 + €50 = €1,814.' },
      ],
      result: { de: 'Der exakte Bezugspreis beträgt 1.814,00 € netto.', en: 'Exact net landed cost is €1,814.00.' },
    },
    miniChecks: [
      {
        question: { de: 'Worauf wird der Skonto in der Bezugskalkulation berechnet?', en: 'Which figure is Skonto (cash discount) calculated on?' },
        options: [{ de: 'Auf den Listenpreis inkl. Versand', en: 'List price plus shipping' }, { de: 'Auf den Zieleinkaufspreis (nach Abzug des Rabatts)', en: 'Target price (after trade discount)' }, { de: 'Nur auf die Mehrwertsteuer', en: 'Only on VAT' }],
        correctIndex: 1,
        feedback: { de: 'Perfekt! Erst Rabatt abziehen → Zieleinkaufspreis → dann Skonto abziehen!', en: 'Correct! Deduct trade discount first, then apply Skonto.' },
      },
    ],
    nextAction: { label: { de: 'BWL-Rechenaufgaben im Rechen-Labor üben', en: 'Practice Business Math in Calc Lab' }, targetView: 'calc-lab' },
  },

  // 21: Lastenheft, Pflichtenheft, Verträge & Lizenzen
  {
    id: 'les_s1_contracts_specs',
    order: 21,
    stage: 'ap1',
    subject: 'bwl_wiso',
    moduleId: 'M8',
    examPart: 'AP1',
    taskKind: 'theory',
    estimatedMinutes: 6,
    title: {
      de: 'Lastenheft vs. Pflichtenheft, IT-Verträge (Werk/Dienst) & SLA',
      en: 'Requirements vs. Functional Specs, Contracts & SLAs',
    },
    subtitle: {
      de: 'Wer schreibt was? Wann schuldet man Erfolg statt nur Bemühung? Und was garantiert ein SLA?',
      en: 'Who writes which spec, Result vs. Effort contracts, and Service Level Agreements.',
    },
    keyTakeaway: {
      de: 'Lastenheft = WAS & WOFÜR (vom Auftraggeber/Kunden) · Pflichtenheft = WIE & WOMIT (vom Auftragnehmer/IT-Dienstleister)!',
      en: 'Lastenheft = WHAT & WHY (Client) · Pflichtenheft = HOW & WITH WHAT (Contractor)!',
    },
    everydayAnalogy: {
      title: { de: 'Hausbau: Wunschliste (Lastenheft) vs. Bauplan (Pflichtenheft)', en: 'House Building: Wish List vs. Architectural Blueprint' },
      story: {
        de: 'Du gehst zum Architekten und sagst: „Ich will ein Haus mit 4 Zimmern und Garage“ (Lastenheft = dein Problem/Wunsch). Der Architekt zeichnet den exakten technischen Bauplan mit Wandstärken und Materialien (Pflichtenheft = die technische Lösung)!',
        en: 'Your wish list ("4 bedrooms + garage") is the Lastenheft; the architect’s technical blueprint is the Pflichtenheft!',
      },
      mapping: [
        { everyday: { de: 'Wunschliste des Kunden', en: 'Client wish list' }, itConcept: { de: 'Lastenheft (WAS & WOFÜR)', en: 'Lastenheft (Requirements)' } },
        { everyday: { de: 'Technischer Bauplan', en: 'Technical blueprint' }, itConcept: { de: 'Pflichtenheft (WIE & WOMIT)', en: 'Pflichtenheft (Design Spec)' } },
      ],
    },
    glossary: [
      { term: 'Werkvertrag (§ 631 BGB)', simpleExplanation: { de: 'Geschuldet ist ein konkreter ERFOLG (z. B. fertig eingerichtetes Netzwerk mit Abnahmeprotokoll). Erst bei Abnahme wird gezahlt!', en: 'Contractor owes a guaranteed finished result with formal sign-off.' } },
      { term: 'Dienstvertrag (§ 611 BGB)', simpleExplanation: { de: 'Geschuldet ist eine fachgerechte TÄTIGKEIT (z. B. IT-Beratung auf Stundenbasis oder Arbeitsvertrag), kein garantierter Projekterfolg.', en: 'Contractor owes diligent effort/time, not a fixed deliverable.' } },
      { term: 'SLA (Service Level Agreement)', simpleExplanation: { de: 'Vertragliche Qualitätszusage zwischen Kunde und Dienstleister (z. B. 99,9 % Verfügbarkeit, Reaktionszeit < 2 h bei P1-Störung).', en: 'Contractual uptime and response-time guarantee.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Gewährleistung vs. Garantie & Software-Lizenzen', en: 'Statutory Warranty vs. Guarantee & Software Licenses' },
        paragraphs: [
          {
            de: 'Gewährleistung (Sachmängelhaftung) ist GESETZLICH (2 Jahre bei Neuware gegenüber Verbrauchern; zuerst Recht auf Nacherfüllung = Reparatur oder Ersatzlieferung). Garantie ist eine FREIWILLIGE Zusatzleistung des Herstellers.',
            en: 'Gewährleistung is statutory (mandatory by law); Garantie is a voluntary manufacturer promise.',
          },
          {
            de: 'Lizenzen: Proprietär (Kauf/Abo, Quellcode geheim), Open Source MIT/Apache (sehr frei, auch kommerziell nutzbar) vs. GPL (Copyleft: abgeleitete Software muss ebenfalls offen bleiben!).',
            en: 'Proprietary vs. permissive Open Source (MIT/Apache) vs. Copyleft (GPL).',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK dazu fragt', en: 'What IHK Exams Test' },
      points: [
        { de: 'Zuordnung von konkreten IT-Aufträgen zu Werkvertrag, Dienstvertrag, Kaufvertrag oder Mietvertrag (Cloud SaaS!).', en: 'Classifying IT contracts (Werk-, Dienst-, Kauf-, Mietvertrag).' },
        { de: 'Berechnung erlaubter Ausfallzeit bei 99,9 % SLA (0,1 % von 8.760 h = 8,76 Stunden pro Jahr!).', en: 'Calculating allowed downtime for 99.9% SLA (8.76 hours/year).' },
      ],
    },
    interactiveLab: {
      type: 'biz_psych_coach',
      preset: 'nwa',
      prompt: {
        de: 'Nutze den Entscheidungs-Regler, um die vertragliche Ausfallsicherheit (SLA) gegen den Preis abzuwägen!',
        en: 'Use the weighted decision slider to balance SLA availability against contract cost!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Das Pflichtenheft schreibt der Kunde.“', en: '"The customer writes the Pflichtenheft."' },
        rightUnderstanding: { de: 'Eselsbrücke: Der Kunde hat eine LAST (Problem) → Lastenheft. Der Dienstleister hat die PFLICHT es zu lösen → Pflichtenheft!', en: 'Mnemonic: Client has the burden (Last) → Lastenheft; Contractor has the duty (Pflicht) → Pflichtenheft!' },
      },
    ],
    workedExample: {
      title: { de: 'Erlaubte Ausfallzeit bei 99,9 % Jahres-SLA', en: 'Allowed Downtime at 99.9% Annual SLA' },
      steps: [
        { de: '1 Jahr = 365 × 24 h = 8.760 Stunden.', en: '1 year = 8,760 hours.' },
        { de: 'Erlaubter Ausfall = 0,1 % = 0,001 × 8.760 h = 8,76 h.', en: '0.1% × 8,760 = 8.76 hours.' },
      ],
      result: { de: 'Maximal 8 Stunden und 45 Minuten Ausfall pro Jahr erlaubt.', en: 'Max 8 hours 45 minutes downtime per year.' },
    },
    miniChecks: [
      {
        question: { de: 'Wer erstellt das Lastenheft und was beschreibt es?', en: 'Who creates the Lastenheft and what does it describe?' },
        options: [{ de: 'Der Auftraggeber (Kunde) — WAS & WOFÜR', en: 'The client — WHAT & WHY' }, { de: 'Der Auftragnehmer — WIE & WOMIT', en: 'The contractor — HOW & WITH WHAT' }, { de: 'Die IHK', en: 'The IHK' }],
        correctIndex: 0,
        feedback: { de: 'Perfekt! Kunde = Lastenheft (WAS), IT-Firma = Pflichtenheft (WIE).', en: 'Spot on!' },
      },
    ],
    nextAction: { label: { de: 'M8 WiSo & PM Quiz starten', en: 'Practice M8 WiSo & PM' }, targetView: 'game-rapid-quiz' },
  },

  // 22: DSGVO & Informationssicherheit (CIA, TOMs, AVV)
  {
    id: 'les_s1_dsgvo_cia',
    order: 22,
    stage: 'ap1',
    subject: 'sicherheit',
    moduleId: 'M6',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    estimatedMinutes: 7,
    title: {
      de: 'DSGVO & IT-Sicherheit Basis: CIA-Schutzziele, TOMs, AVV & 72h-Pflicht',
      en: 'GDPR & InfoSec Basics: CIA Triad, TOMs, DPA & 72h Breach Rule',
    },
    subtitle: {
      de: 'Die rechtlichen Grundlagen, die jeder IT-Mitarbeiter vom ersten Tag an kennen muss.',
      en: 'Core privacy and security rules every IT professional must master from day one.',
    },
    keyTakeaway: {
      de: 'CIA-Triade: Vertraulichkeit · Integrität · Verfügbarkeit. Personenbezogene Daten sind verboten, AUSSER es gibt eine Rechtsgrundlage (Art. 6 DSGVO)!',
      en: 'CIA Triad: Confidentiality, Integrity, Availability. Personal data requires a legal basis (GDPR Art. 6)!',
    },
    everydayAnalogy: {
      title: { de: 'CIA-Schutzziele wie ein verschlossener Tresor im Bankgebäude', en: 'CIA Triad as a Bank Vault' },
      story: {
        de: 'Vertraulichkeit = Nur Berechtigte kennen den Code (kein Fremder liest mit). Integrität = Niemand kann unbemerkt eine Null an deinen Kontostand hängen. Verfügbarkeit = Wenn du Geld abheben willst, ist der Automat auch wirklich online!',
        en: 'Confidentiality keeps outsiders out, Integrity prevents tampering, Availability ensures access when needed.',
      },
      mapping: [
        { everyday: { de: 'Nur Berechtigte dürfen lesen', en: 'Only authorized readers' }, itConcept: { de: 'Vertraulichkeit (Verschlüsselung, Rechte)', en: 'Confidentiality (Encryption, ACLs)' } },
        { everyday: { de: 'Unverfälscht & echt', en: 'Untampered & genuine' }, itConcept: { de: 'Integrität (Hashwerte, Signaturen)', en: 'Integrity (Hashes, Signatures)' } },
        { everyday: { de: 'Immer erreichbar, wenn gebraucht', en: 'Ready when needed' }, itConcept: { de: 'Verfügbarkeit (RAID, USV, Backup)', en: 'Availability (RAID, UPS, Backup)' } },
      ],
    },
    glossary: [
      { term: 'TOMs (Art. 32 DSGVO)', simpleExplanation: { de: 'Technische und organisatorische Maßnahmen zum Schutz von Daten (z. B. Zutrittskontrolle per Chipkarte, BitLocker, Passwortrichtlinie, Clean-Desk-Policy).', en: 'Technical and Organizational Measures protecting personal data.' } },
      { term: 'AVV (Art. 28 DSGVO)', simpleExplanation: { de: 'Auftragsverarbeitungsvertrag: Zwingend nötig, sobald ein externer Dienstleister (z. B. Cloud-Hoster, Lohnbüro) personenbezogene Daten für dich verarbeitet!', en: 'Data Processing Agreement required whenever an external vendor processes personal data.' } },
      { term: '72-Stunden-Meldepflicht', simpleExplanation: { de: 'Bei einer Datenpanne (z. B. unverschlüsselter Firmen-Laptop geklaut!) muss innerhalb von 72 Stunden die Datenschutz-Aufsichtsbehörde informiert werden.', en: 'Data breaches must be reported to authorities within 72 hours.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Wann braucht ein Unternehmen einen Datenschutzbeauftragten (DSB)?', en: 'When Is a Data Protection Officer (DPO) Mandatory in Germany?' },
        paragraphs: [
          {
            de: 'Nach § 38 BDSG (deutsche Ergänzung zur DSGVO): Sobald mindestens 20 Personen ständig mit der automatisierten Verarbeitung personenbezogener Daten beschäftigt sind (oder bei besonders sensiblen Daten/Kerntätigkeit). Wichtig: Der IT-Leiter darf NICHT gleichzeitig DSB sein (Interessenkonflikt — man darf sich nicht selbst kontrollieren!).',
            en: 'In Germany (§ 38 BDSG), mandatory at ≥20 employees regularly processing personal data. The IT Manager cannot be DPO (conflict of interest).',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK zu DSGVO & Schutzmaßnahmen fragt', en: 'What IHK Exams Test' },
      points: [
        { de: 'Zuordnung konkreter Maßnahmen zu CIA: BitLocker → Vertraulichkeit, SHA-256-Hash → Integrität, RAID/USV → Verfügbarkeit.', en: 'Mapping controls to C, I, or A.' },
        { de: 'Grundsätze nach Art. 5 DSGVO: Zweckbindung, Datenminimierung, Speicherbegrenzung (Löschkonzept!).', en: 'GDPR Art. 5 principles: purpose limitation, data minimization, storage limitation.' },
      ],
    },
    interactiveLab: {
      type: 'crypto_firewall',
      prompt: {
        de: 'Teste im Hash-Avalanche-Labor das Schutzziel INTEGRITÄT: Ändere 1 Zeichen und sieh, wie Manipulation sofort auffliegt!',
        en: 'Test INTEGRITY in the Hash Avalanche Lab by changing 1 character!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Eine IP-Adresse ist nur eine Zahl und nicht personenbezogen.“', en: '"An IP address is not personal data."' },
        rightUnderstanding: { de: 'Falsch! Auch dynamische IP-Adressen, Personalnummern und Kundennummern sind laut EuGH/DSGVO personenbezogene Daten!', en: 'IP addresses, employee IDs, and customer IDs ARE personal data under GDPR!' },
      },
    ],
    workedExample: {
      title: { de: 'Laptop im Zug gestohlen — was tun?', en: 'Company Laptop Stolen on Train' },
      steps: [
        { de: 'Fall A (mit BitLocker verschlüsselt): Risiko für Betroffene gering → Passwörter/Tokens sperren, Vorfall intern dokumentieren.', en: 'Encrypted with BitLocker: revoke tokens, log incident.' },
        { de: 'Fall B (unverschlüsselt mit Kundendaten): Sofort DSB einschalten + Meldung an Aufsichtsbehörde binnen 72 Stunden (Art. 33 DSGVO)!', en: 'Unencrypted with customer data: notify DPO and authority within 72h!' },
      ],
      result: { de: 'BitLocker spart im Ernstfall Bußgelder und Imageschaden!', en: 'Full-disk encryption prevents severe GDPR breaches!' },
    },
    miniChecks: [
      {
        question: { de: 'Innerhalb welcher Frist muss eine meldepflichtige Datenschutzverletzung der Aufsichtsbehörde gemeldet werden?', en: 'Within what timeframe must a reportable GDPR data breach be notified?' },
        options: [{ de: '14 Tage', en: '14 days' }, { de: '72 Stunden', en: '72 hours' }, { de: '6 Monate', en: '6 months' }],
        correctIndex: 1,
        feedback: { de: 'Exakt! 72 Stunden ab Bekanntwerden (Art. 33 DSGVO).', en: 'Correct! 72 hours under GDPR Art. 33.' },
      },
    ],
    nextAction: { label: { de: 'M6 IT-Security Quiz starten', en: 'Practice M6 Security' }, targetView: 'game-rapid-quiz' },
  },
];
