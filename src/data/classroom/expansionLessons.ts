import type { ClassroomLesson } from '../../types/classroom';

export const EXPANSION_FISI_LESSONS: ClassroomLesson[] = [
  // 44: Protokoll-Tiefgang: TCP-Handshake, DHCP DORA & HTTP/TLS
  {
    id: 'les_exp_protocols_flow',
    order: 44,
    stage: 'ap1',
    lernfeld: 'lf3',
    subject: 'netzwerk',
    moduleId: 'M1',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    estimatedMinutes: 10,
    title: {
      de: 'Protokoll-Tiefgang: TCP-3-Way-Handshake, DHCP DORA & TLS 1.3',
      en: 'Protocol Deep Dive: TCP 3-Way Handshake, DHCP DORA & TLS 1.3',
    },
    subtitle: {
      de: 'Verstehe jedes Paket, jede Sequenznummer und warum zuverlässige Netze niemals raten.',
      en: 'Trace every packet, sequence number, and handshake state from boot to encrypted web traffic.',
    },
    keyTakeaway: {
      de: 'TCP baut per SYN → SYN-ACK → ACK (3-Way) auf und zählt Bytes per SEQ/ACK; DHCP verteilt IPs per DORA (UDP 67/68); TLS 1.3 kombiniert ECDHE-Schlüsseltausch mit schnellem AES-GCM.',
      en: 'TCP establishes via SYN → SYN-ACK → ACK using SEQ/ACK counters; DHCP leases via DORA (UDP 67/68); TLS 1.3 pairs ECDHE key exchange with fast AES-GCM.',
    },
    learningObjectives: [
      { de: 'Den TCP-3-Way-Handshake inkl. SEQ/ACK-Hochzählung und Verbindungsabbau erklären', en: 'Explain TCP 3-way handshake, SEQ/ACK increments, and graceful teardown' },
      { de: 'Alle 4 DHCP-Schritte (DORA) sowie Lease-Timer T1 (50 %) und T2 (87,5 %) benennen', en: 'Name all 4 DHCP steps (DORA) plus T1 (50%) and T2 (87.5%) renewal timers' },
      { de: 'Den Unterschied zwischen verbindungsorientiert (TCP) und verbindungslos (UDP) sicher begründen', en: 'Contrast connection-oriented TCP vs. connectionless UDP cleanly' },
    ],
    everydayAnalogy: {
      title: { de: 'Telefonat mit Rückbestätigung statt Zettel in den Wind', en: 'Confirmed Phone Call vs. Postcards in the Wind' },
      story: {
        de: 'Bevor du am Telefon eine wichtige IBAN vorliest, prüfst du: „Hallo, hörst du mich?“ (SYN) → „Ja, ich höre dich, hörst du mich auch?“ (SYN-ACK) → „Super, los geht’s!“ (ACK). Genau so stellt TCP sicher, dass kein einziges Byte verloren geht!',
        en: 'Before reading critical numbers over a call, you verify both directions work ("Can you hear me?" → "Yes, you?" → "Great!"). That is the TCP 3-way handshake!',
      },
      mapping: [
        { everyday: { de: '„Hörst du mich?“', en: '"Can you hear me?"' }, itConcept: { de: 'TCP SYN (Start-SEQ)', en: 'TCP SYN (ISN)' } },
        { everyday: { de: '„Ja! Hörst du mich auch?“', en: '"Yes! Can you hear me?"' }, itConcept: { de: 'TCP SYN-ACK (ACK = SEQ + 1)', en: 'TCP SYN-ACK (ACK = SEQ + 1)' } },
        { everyday: { de: 'Paket verpasst → nochmal sagen', en: 'Missed word → repeat it' }, itConcept: { de: 'TCP Retransmission nach RTO', en: 'TCP Retransmission on RTO' } },
      ],
    },
    glossary: [
      { term: 'SEQ / ACK Nummer', simpleExplanation: { de: 'SEQ nummeriert jedes gesendete Byte; ACK sagt dem Partner exakt, welches Byte als Nächstes erwartet wird.', en: 'SEQ numbers sent bytes; ACK confirms the next expected byte.' } },
      { term: 'RTO (Retransmission Timeout)', simpleExplanation: { de: 'Wartezeit, nach der TCP ein unbestätigtes Paket automatisch erneut verschickt.', en: 'Timer triggering automatic TCP resend when no ACK arrives.' } },
      { term: 'TLS 1.3 (1-RTT)', simpleExplanation: { de: 'Moderne HTTPS-Verschlüsselung: braucht nur 1 Hin-und-Rückweg (1-RTT) und erzwingt Perfect Forward Secrecy (ECDHE).', en: 'Modern HTTPS requiring only 1 round-trip with mandatory forward secrecy.' } },
    ],
    readingSections: [
      {
        heading: { de: 'TCP-Zustandsautomat & Sequenznummern Schritt für Schritt', en: 'TCP State Machine & Sequence Numbers' },
        paragraphs: [
          {
            de: 'Vor dem ersten Datenbyte einigen sich Client und Server auf Start-Sequenznummern (ISN). Das SYN-Flag verbraucht logisch 1 Sequenznummer: Sendet der Client SYN mit SEQ = 1000, muss der Server mit ACK = 1001 antworten.',
            en: 'Before sending payload bytes, peers synchronize initial sequence numbers. SYN consumes 1 sequence number, so SEQ=1000 receives ACK=1001.',
          },
          {
            de: 'Geht ein Paket unterwegs verloren (z. B. überlasteter Router), bleibt das ACK aus. TCP wartet den Retransmission-Timer (RTO) ab und sendet das Segment erneut — UDP hingegen würde es kommentarlos ignorieren.',
            en: 'If a segment drops in transit, TCP detects the missing ACK and retransmits after RTO, whereas UDP never retries.',
          },
        ],
        formulaOrCommand: 'SYN (Seq=x) → SYN-ACK (Seq=y, Ack=x+1) → ACK (Seq=x+1, Ack=y+1) = ESTABLISHED',
        deepDive: {
          de: 'IHK-Prüfungstiefe: Beim Verbindungsabbau (FIN-ACK) wechselt die aktiv schließende Seite in TIME_WAIT (2 × MSL), um verspätete Pakete im Netz sauber abzufangen. Ein hartes Abbrechen ohne Handschlag erfolgt über das RST-Flag (Reset).',
          en: 'IHK Depth: Active closer enters TIME_WAIT (2×MSL) after FIN/ACK to catch delayed segments; abrupt termination uses RST.',
        },
      },
      {
        heading: { de: 'DHCP DORA, Lease-Timer & TLS-Hybrid-Prinzip', en: 'DHCP DORA, Lease Timers & Hybrid TLS' },
        paragraphs: [
          {
            de: 'Ein neuer Client ohne IP nutzt 0.0.0.0 als Quelle und 255.255.255.255 als Broadcast-Ziel (UDP 68 → 67). Nach DORA (Discover, Offer, Request, Acknowledge) läuft die Lease-Zeit: Bei 50 % (T1) fragt der Client per Unicast nach Verlängerung, bei 87,5 % (T2) per Broadcast.',
            en: 'A booting client sends Discover from 0.0.0.0 to 255.255.255.255 (UDP 68→67). At 50% lease (T1) it renews via Unicast; at 87.5% (T2) via Broadcast.',
          },
          {
            de: 'Sobald die TCP-Verbindung steht, startet bei HTTPS der TLS-1.3-Handshake: Zertifikatsprüfung + ECDHE-Schlüsseltausch (asymmetrisch) erzeugen einen gemeinsamen Sitzungsschlüssel für blitzschnelles symmetrisches AES-GCM.',
            en: 'Over established TCP, TLS 1.3 verifies the X.509 certificate and runs ECDHE to agree on a fast symmetric AES-GCM session key.',
          },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_proto_1',
        sentenceBefore: { de: 'Sendet ein Client ein TCP-SYN mit SEQ = 1000, antwortet der Server mit SYN-ACK und', en: 'When a client sends TCP SYN with SEQ=1000, the server replies with SYN-ACK and' },
        sentenceAfter: { de: '.', en: '.' },
        options: [{ de: 'ACK = 1001', en: 'ACK = 1001' }, { de: 'ACK = 1000', en: 'ACK = 1000' }, { de: 'ACK = 0', en: 'ACK = 0' }],
        correctIndex: 0,
        explanation: { de: 'Das SYN-Flag zählt wie 1 Byte — die Antwort-ACK ist daher immer SEQ + 1.', en: 'SYN consumes 1 sequence number, so ACK is always SEQ + 1.' },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK zu Protokoll-Abläufen fragt', en: 'What IHK Exams Test' },
      points: [
        { de: 'Sequenzdiagramm eines TCP-Handshakes oder DHCP-DORA-Ablaufs korrekt ergänzen.', en: 'Completing a TCP handshake or DHCP DORA sequence diagram.' },
        { de: 'Warum DHCP-Relay-Agents (IP-Helper) nötig sind, wenn DHCP-Server und Clients in verschiedenen VLANs sitzen (Router sperren Broadcasts!).', en: 'Why DHCP Relay Agents (ip helper-address) are required across VLANs.' },
      ],
    },
    interactiveLab: {
      type: 'packet_animator',
      preset: 'tcp_handshake',
      prompt: {
        de: 'Spiele den TCP-3-Way-Handshake Schritt für Schritt durch, schalte danach „Paketverlust simulieren“ ein und teste auch DHCP DORA & TLS 1.3!',
        en: 'Step through TCP 3-Way Handshake, toggle Packet Loss simulation, and explore DHCP DORA & TLS 1.3!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„DHCP nutzt TCP, weil die IP-Vergabe zuverlässig sein muss.“', en: '"DHCP uses TCP for reliability."' },
        rightUnderstanding: { de: 'Falsch! Ohne eigene IP-Adresse kann man keinen TCP-3-Way-Handshake führen — DHCP nutzt immer UDP (Ports 67 & 68)!', en: 'A host without an IP cannot complete a TCP handshake — DHCP always uses UDP 67/68!' },
      },
    ],
    workedExample: {
      title: { de: 'Lease-Verlängerung bei 8 Stunden DHCP-Lease-Time berechnen', en: 'Compute T1 and T2 Timers for an 8-Hour DHCP Lease' },
      steps: [
        { de: 'T1 (Renewal, Unicast) = 50 % von 8 h = nach 4 Stunden.', en: 'T1 (Unicast renewal) = 50% of 8h = 4 hours.' },
        { de: 'T2 (Rebind, Broadcast) = 87,5 % von 8 h = nach 7 Stunden.', en: 'T2 (Broadcast rebind) = 87.5% of 8h = 7 hours.' },
      ],
      result: { de: 'Nach 4 h fragt der Client direkt seinen Server; nach 7 h ruft er per Broadcast nach jedem erreichbaren DHCP-Server.', en: 'Unicast retry at 4h, broadcast rebind at 7h.' },
    },
    miniChecks: [
      {
        question: { de: 'In welchem TCP-Zustand sind beide Kommunikationspartner direkt nach Schritt 3 (ACK) des 3-Way-Handshakes?', en: 'Which TCP state do both peers enter after step 3 (ACK)?' },
        options: [{ de: 'LISTEN', en: 'LISTEN' }, { de: 'ESTABLISHED', en: 'ESTABLISHED' }, { de: 'TIME_WAIT', en: 'TIME_WAIT' }],
        correctIndex: 1,
        feedback: { de: 'Exakt! Nach SYN → SYN-ACK → ACK steht die Verbindung auf ESTABLISHED.', en: 'Exact! Both sides reach ESTABLISHED.' },
      },
      {
        question: { de: 'Warum funktioniert DHCP über eine Router-Grenze hinweg nur mit einem DHCP-Relay-Agent?', en: 'Why does DHCP across a router require a DHCP Relay Agent?' },
        options: [{ de: 'Router blockieren Layer-2/3-Broadcasts standardmäßig', en: 'Routers do not forward broadcasts by default' }, { de: 'Router verstehen kein UDP', en: 'Routers drop all UDP traffic' }, { de: 'DHCP funktioniert nur über Glasfaser', en: 'DHCP requires fiber' }],
        correctIndex: 0,
        feedback: { de: 'Perfekt! Der Relay-Agent wandelt den lokalen Broadcast in ein geroutetes Unicast-Paket zum zentralen DHCP-Server um.', en: 'Spot on! The relay converts the broadcast into a routed unicast packet.' },
      },
    ],
    feynmanKeywords: ['SYN', 'ACK', 'DORA', 'UDP', 'TLS', 'Broadcast'],
    nextAction: { label: { de: 'M1 Netzwerk-Theorie vertiefen', en: 'Drill M1 Networking' }, targetView: 'game-rapid-quiz' },
  },

  // 45: Routing, NAT/PAT & ARP im Detail
  {
    id: 'les_exp_routing_nat_arp',
    order: 45,
    stage: 'ap2',
    lernfeld: 'lf9',
    subject: 'netzwerk',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 10,
    title: {
      de: 'Routing, NAT/PAT & ARP im Detail: Routing-Tabellen & Longest-Prefix-Match',
      en: 'Routing, NAT/PAT & ARP Deep Dive: Routing Tables & Longest-Prefix-Match',
    },
    subtitle: {
      de: 'Wie Router bei mehreren passenden Einträgen entscheiden, was auf jedem Hop mit MAC & TTL passiert und wie OSPF vs. BGP ticken.',
      en: 'How routers select routes via Longest-Prefix-Match, rewrite L2 headers per hop, and run OSPF vs. BGP.',
    },
    keyTakeaway: {
      de: 'Longest-Prefix-Match gewinnt IMMER (z. B. /25 schlägt /24 schlägt /16 schlägt 0.0.0.0/0)! Auf jedem Router-Hop ändern sich Quell-/Ziel-MAC und TTL (−1), die IP-Adressen bleiben (ohne NAT) gleich!',
      en: 'Longest-Prefix-Match always wins (/25 beats /24 beats /16 beats 0.0.0.0/0). Every router hop rewrites MAC headers and decrements TTL by 1!',
    },
    learningObjectives: [
      { de: 'Eine Routing-Tabelle nach dem Longest-Prefix-Match-Prinzip auswerten', en: 'Evaluate a routing table using Longest-Prefix-Match' },
      { de: 'Statisches Routing, OSPF (IGP) und BGP (EGP) klar abgrenzen', en: 'Distinguish static routes, OSPF (IGP), and BGP (EGP)' },
      { de: 'SNAT/PAT (Masquerading) und DNAT (Port-Forwarding) sicher unterscheiden', en: 'Differentiate SNAT/PAT and DNAT (Port Forwarding)' },
    ],
    everydayAnalogy: {
      title: { de: 'Routing-Tabelle wie die Wegweiser am Flughafen', en: 'Routing Table Like Airport Signposts' },
      story: {
        de: 'Wenn ein Schild sagt „Alle Flüge → Terminal 1“ (/0), ein zweites „Europa → Gate B“ (/16) und ein drittes „München LH104 → Gate B12“ (/25), nimmst du natürlich das spezifischste Schild — genau das ist Longest-Prefix-Match!',
        en: 'You always follow the most specific sign ("Gate B12 for Munich") over generic ones ("All Flights"). That is Longest-Prefix-Match!',
      },
      mapping: [
        { everyday: { de: 'Genauestes Wegweiser-Schild', en: 'Most specific sign' }, itConcept: { de: 'Longest-Prefix-Match (höchstes /CIDR)', en: 'Longest Prefix Match' } },
        { everyday: { de: '„Sonstige Ziele → Ausgang“', en: '"All other destinations"' }, itConcept: { de: 'Default-Route 0.0.0.0/0 (::/0)', en: 'Default Route 0.0.0.0/0' } },
        { everyday: { de: 'Maximale Umstiege (Anti-Kreisel)', en: 'Max transfer hops' }, itConcept: { de: 'IPv4 TTL / IPv6 Hop-Limit (−1 pro Router)', en: 'TTL / Hop Limit' } },
      ],
    },
    glossary: [
      { term: 'Longest-Prefix-Match', simpleExplanation: { de: 'Passen mehrere Routen zur Ziel-IP, gewinnt immer die Route mit der längsten Subnetzmaske (höchste Präfixzahl).', en: 'When multiple routes match, the longest CIDR prefix wins.' } },
      { term: 'OSPF (Open Shortest Path First)', simpleExplanation: { de: 'Dynamisches Link-State-Routing-Protokoll im Firmennetz (IGP): berechnet schnellste Pfade nach Bandbreiten-Kosten (Dijkstra).', en: 'Interior link-state routing protocol using Dijkstra bandwidth cost.' } },
      { term: 'BGP (Border Gateway Protocol)', simpleExplanation: { de: 'Das Routing-Protokoll des Internets (EGP) zwischen Autonomen Systemen (AS) großer Provider.', en: 'Exterior routing protocol connecting Autonomous Systems across the Internet.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Was passiert auf Layer 2 und Layer 3 an jedem Router-Hop?', en: 'Layer 2 vs. Layer 3 Behavior at Every Router Hop' },
        paragraphs: [
          {
            de: 'Ein riesiger Aha-Moment für AP2: Wenn ein Paket von deinem PC über 3 Router ins Rechenzentrum reist, bleiben Quell-IP und Ziel-IP (ohne NAT) von Anfang bis Ende IDENTISCH. Der Ethernet-Frame (Layer 2) wird jedoch an JEDEM Router komplett ausgepackt und mit neuen Quell- und Ziel-MAC-Adressen für den nächsten Abschnitt neu verpackt!',
            en: 'Source and destination IPs stay unchanged end-to-end (without NAT), while Layer-2 MAC addresses are rewritten on every single router hop!',
          },
          {
            de: 'Gleichzeitig verringert jeder Router die TTL (Time to Live) um 1. Erreicht TTL den Wert 0, verwirft der Router das Paket und schickt ein „ICMP Time Exceeded“ zurück — so funktionieren Schleifenschutz UND traceroute!',
            en: 'Every router decrements TTL by 1; when TTL hits 0, the packet is dropped and ICMP Time Exceeded is returned (preventing loops and powering traceroute).',
          },
        ],
        formulaOrCommand: 'ip route show  |  ip neigh show (ARP-Cache)  |  traceroute / tracert',
        deepDive: {
          de: 'IHK-Prüfungstiefe: Administrative Distanz (AD) entscheidet nur bei IDENTISCHEM Präfix zwischen verschiedenen Protokollen: Connected (0) < Static (1) < eBGP (20) < OSPF (110) < RIP (120).',
          en: 'IHK Depth: Administrative Distance breaks ties only for identical prefixes: Connected (0) < Static (1) < OSPF (110) < RIP (120).',
        },
      },
      {
        heading: { de: 'SNAT / PAT vs. DNAT (Port-Forwarding)', en: 'SNAT/PAT vs. DNAT' },
        paragraphs: [
          {
            de: 'SNAT/PAT (Masquerading) übersetzt ausgehende private Quell-IPs über eindeutige Portnummern auf eine öffentliche WAN-IP. DNAT (Destination NAT / Port-Forwarding) übersetzt eingehende Anfragen auf die öffentliche WAN-IP:443 gezielt auf einen internen Webserver in der DMZ (z. B. 172.16.50.10:443).',
            en: 'SNAT/PAT translates outbound private IPs via ports; DNAT forwards inbound public WAN traffic to an internal DMZ server.',
          },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_route_1',
        sentenceBefore: { de: 'Passen sowohl 10.10.0.0/16 als auch 10.10.20.128/25 zur Ziel-IP 10.10.20.140, wählt der Router nach Longest-Prefix-Match zwingend', en: 'When both 10.10.0.0/16 and 10.10.20.128/25 match 10.10.20.140, Longest-Prefix-Match selects' },
        sentenceAfter: { de: '.', en: '.' },
        options: [{ de: '10.10.20.128/25', en: '10.10.20.128/25' }, { de: '10.10.0.0/16', en: '10.10.0.0/16' }, { de: '0.0.0.0/0', en: '0.0.0.0/0' }],
        correctIndex: 0,
        explanation: { de: '/25 ist spezifischer als /16 und /0 — das längste Präfix gewinnt immer!', en: '/25 is more specific than /16 or /0.' },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK zu Routing & NAT fragt', en: 'IHK Routing & NAT Questions' },
      points: [
        { de: 'Aus einer abgedruckten Routing-Tabelle den exakten Next-Hop für 3–4 Ziel-IPs bestimmen.', en: 'Determining the exact next-hop from a printed routing table.' },
        { de: 'Unterschied zwischen IGP (OSPF im eigenen Netz) und EGP (BGP zwischen Internet-Providern).', en: 'Comparing IGP (OSPF) vs. EGP (BGP).' },
      ],
    },
    interactiveLab: {
      type: 'vlan_routing_sim',
      preset: 'lpm',
      prompt: {
        de: 'Teste zuerst alle 4 Ziel-IPs im Longest-Prefix-Match-Modus und schalte dann auf „VLAN & Inter-VLAN Ping“, um Router-on-a-Stick und TTL-Dekrement live zu sehen!',
        en: 'Test all 4 IPs in Longest-Prefix-Match mode, then switch to VLAN & Inter-VLAN Ping!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Bei Routing-Tabellen gewinnt immer die erste Zeile von oben wie bei einer Firewall.“', en: '"Routing tables use first-match top-to-bottom like firewalls."' },
        rightUnderstanding: { de: 'Achtung Verwechslungsgefahr! Firewall-ACLs nutzen First-Match (Reihenfolge zählt!) — Routing-Tabellen nutzen IMMER Longest-Prefix-Match!', en: 'Firewalls use first-match; routing tables ALWAYS use Longest-Prefix-Match!' },
      },
    ],
    workedExample: {
      title: { de: 'Welcher Eintrag routet die Ziel-IP 10.10.20.15?', en: 'Which Route Matches 10.10.20.15?' },
      steps: [
        { de: 'Prüfe 10.10.20.128/25 (Bereich .128–.255): passt NICHT für .15.', en: '10.10.20.128/25 covers .128–.255 → no match.' },
        { de: 'Prüfe 10.10.20.0/24 (Bereich .0–.255): PASST (/24)!', en: '10.10.20.0/24 matches (/24).' },
        { de: '10.10.0.0/16 und 0.0.0.0/0 passen auch, sind aber kürzer → /24 gewinnt!', en: '/16 and /0 also match, but /24 is longest → /24 wins!' },
      ],
      result: { de: 'Direkte Zustellung über eth1.20 (10.10.20.0/24).', en: 'Forwarded directly via eth1.20 (10.10.20.0/24).' },
    },
    miniChecks: [
      {
        question: { de: 'Was verändert ein Router an einem IPv4-Paket beim Weiterleiten (ohne NAT)?', en: 'What does a router modify on a forwarded IPv4 packet (without NAT)?' },
        options: [{ de: 'TTL wird um 1 verringert und der Layer-2-Ethernet-Header (MACs) neu geschrieben', en: 'Decrements TTL by 1 and rewrites Layer-2 MAC headers' }, { de: 'Er ersetzt die Ziel-IP durch seine eigene', en: 'Replaces destination IP with its own' }, { de: 'Er verdoppelt die TCP-Portnummer', en: 'Doubles the TCP port' }],
        correctIndex: 0,
        feedback: { de: 'Goldrichtig! MACs gelten nur im lokalen Segment, TTL sinkt pro Hop um 1.', en: 'Correct! MACs change per link and TTL decrements by 1.' },
      },
      {
        question: { de: 'Welches Protokoll steuert das Routing zwischen verschiedenen Autonomen Systemen im Internet?', en: 'Which routing protocol connects Autonomous Systems on the Internet?' },
        options: [{ de: 'ARP', en: 'ARP' }, { de: 'BGP', en: 'BGP' }, { de: 'DHCP', en: 'DHCP' }],
        correctIndex: 1,
        feedback: { de: 'Genau! BGP (Border Gateway Protocol) ist das Rückgrat des globalen Internets.', en: 'Correct! BGP powers global Internet routing.' },
      },
    ],
    feynmanKeywords: ['Longest-Prefix-Match', 'TTL', 'MAC', 'OSPF', 'NAT'],
    nextAction: { label: { de: 'Subnetting & Netzwerk im Rechen-Labor üben', en: 'Practice Subnetting in Calc Lab' }, targetView: 'calc-lab' },
  },

  // 46: Netzwerkanalyse & Wireshark-Praxis
  {
    id: 'les_exp_wireshark_analysis',
    order: 46,
    stage: 'ap2',
    lernfeld: 'lf9',
    subject: 'netzwerk',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 9,
    title: {
      de: 'Netzwerkanalyse & Wireshark-Praxis: Mitschnitte lesen & Fehler entlarven',
      en: 'Packet Analysis & Wireshark Practice: Reading Captures & Spotting Faults',
    },
    subtitle: {
      de: 'Wie du in 30 Sekunden aus einem Paketmitschnitt erkennst, ob ARP, DNS, Firewall oder der Server schuld ist.',
      en: 'Diagnose ARP, DNS, firewall, and port-scan anomalies in seconds from packet captures.',
    },
    keyTakeaway: {
      de: 'Wireshark zeigt die nackte Wahrheit auf dem Kabel: Unbeantwortetes ARP = falsches Gateway/toter Link · DNS NXDOMAIN = fehlender A-Record · TCP RST = Port zu · SYN-ACK = Port offen!',
      en: 'Packets never lie: unanswered ARP = bad gateway/link · DNS NXDOMAIN = missing record · TCP RST = closed port · SYN-ACK = open port!',
    },
    learningObjectives: [
      { de: 'Die 3 Wireshark-Fenster (Paketliste, Protokollbaum, Hex/ASCII) systematisch lesen', en: 'Read the 3 Wireshark panes (packet list, protocol tree, hex/ASCII)' },
      { de: 'Display-Filter gezielt einsetzen (tcp, dns, arp, http, ip.addr == ...)', en: 'Apply Wireshark display filters effectively' },
      { de: 'Typische Störungs- und Sicherheitsmuster (ARP-Timeout, NXDOMAIN, SYN-Scan) identifizieren', en: 'Spot ARP timeouts, NXDOMAIN, and SYN scans in captures' },
    ],
    everydayAnalogy: {
      title: { de: 'Wireshark wie das Röntgengerät für Netzwerkleitungen', en: 'Wireshark as an X-Ray Machine for Network Cables' },
      story: {
        de: 'Wenn ein Benutzer sagt „Das Internet geht nicht!“, ist das so ungenau wie „Mein Bauch tut weh“. Wireshark röntgt jedes einzelne Datenpaket und zeigt sofort, ob schon die Frage nach der Tür (ARP), das Telefonbuch (DNS) oder der Zielserver streikt.',
        en: 'Instead of guessing when "the Internet is broken", Wireshark X-rays the wire and pinpoints the exact failing layer.',
      },
      mapping: [
        { everyday: { de: 'Kamera an allen Spuren', en: 'Camera on every lane' }, itConcept: { de: 'Promiscuous Mode / Port-Mirroring (SPAN)', en: 'Promiscuous Mode / SPAN Port' } },
        { everyday: { de: 'Suchlupe nur für rote Autos', en: 'Filter for red cars only' }, itConcept: { de: 'Wireshark Display Filter (z. B. dns || tcp.port == 443)', en: 'Display Filter' } },
      ],
    },
    glossary: [
      { term: 'SPAN / Mirror-Port', simpleExplanation: { de: 'Switch-Funktion, die den gesamten Datenverkehr eines Ports zusätzlich an den Analyse-Laptop kopiert (sonst sieht man am Switch nur eigenen Traffic & Broadcasts!).', en: 'Switch port mirroring copying traffic to a capture host.' } },
      { term: 'Display Filter', simpleExplanation: { de: 'Blendet in der Ansicht nur relevante Pakete ein (z. B. arp, dns, tcp.flags.syn == 1), ohne Pakete aus dem Mitschnitt zu löschen.', en: 'Filters displayed packets without discarding captured frames.' } },
      { term: 'NXDOMAIN', simpleExplanation: { de: 'DNS-Fehlercode 3 („Non-Existent Domain“): Der abgefragte Hostname existiert in der DNS-Zone nicht.', en: 'DNS response code 3 meaning domain/record does not exist.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Warum du am Switch ohne SPAN-Port fremde Pakete nicht siehst', en: 'Why Switched Networks Need SPAN Ports for Captures' },
        paragraphs: [
          {
            de: 'Ein moderner Switch sendet Unicast-Frames gezielt NUR an den Port mit der passenden Ziel-MAC. Wenn du Wireshark auf deinem Admin-Laptop startest, siehst du deshalb standardmäßig nur deinen eigenen Verkehr und Broadcasts (ARP, DHCP). Um den Verkehr eines Servers mitzuschneiden, richtest du am Switch einen Mirror-/SPAN-Port ein — oder führst direkt auf dem Linux-Server tcpdump aus!',
            en: 'Switches deliver unicast frames only to the target port. To inspect another host, configure a switch SPAN/mirror port or capture directly with tcpdump.',
          },
        ],
        formulaOrCommand: 'tcpdump -i eth0 -w capture.pcap port 53 or port 443',
        deepDive: {
          de: 'DSGVO- & Datenschutz-Hinweis (IHK-Lieblingsfrage!): Paketmitschnitte enthalten oft personenbezogene Daten (IPs, Nutzernamen, unverschlüsselte Mails). Ohne Betriebsvereinbarung, konkreten Störungsanlass und schnelle Löschung droht ein Verstoß gegen DSGVO & Telekommunikationsgeheimnis!',
          en: 'GDPR Compliance: Packet captures contain personal data — require clear authorization, incident scope, and prompt deletion.',
        },
      },
      {
        heading: { de: 'Die 4 wichtigsten IHK-Fehlerbilder im Mitschnitt', en: '4 Must-Know Fault Signatures in Captures' },
        paragraphs: [
          {
            de: '1) Mehrfache ARP-Requests ohne Antwort → falsches Standardgateway oder Kabel/VLAN defekt. 2) DNS-Antwort NXDOMAIN → Tippfehler oder fehlender A-Record. 3) TCP [RST, ACK] → Zielport geschlossen / Dienst gestoppt. 4) Viele [TCP Retransmission] → Paketverlust, fehlerhaftes Kabel oder überlastete Leitung.',
            en: '1) Unanswered ARP → wrong gateway/link; 2) DNS NXDOMAIN → missing DNS record; 3) TCP RST → closed port; 4) Retransmissions → packet loss.',
          },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_ws_1',
        sentenceBefore: { de: 'Um auf einem Managed Switch den Unicast-Datenverkehr eines anderen Servers mit Wireshark mitzuschneiden, konfiguriert man einen', en: 'To capture another server’s unicast traffic on a managed switch, an admin configures a' },
        sentenceAfter: { de: '.', en: '.' },
        options: [{ de: 'SPAN- / Mirror-Port', en: 'SPAN / Mirror Port' }, { de: 'DHCP-Lease', en: 'DHCP Lease' }, { de: 'NAT-Pool', en: 'NAT Pool' }],
        correctIndex: 0,
        explanation: { de: 'Nur ein Mirror-/SPAN-Port spiegelt fremden Unicast-Traffic auf den Analyse-Port.', en: 'Only port mirroring copies foreign unicast frames to the analyzer port.' },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK zu Netzwerkanalyse fragt', en: 'IHK Packet Analysis Questions' },
      points: [
        { de: 'Abgedruckten Wireshark- oder tcpdump-Auszug interpretieren und die Störungsursache benennen.', en: 'Interpreting a printed Wireshark or tcpdump snippet.' },
        { de: 'Datenschutzrechtliche Grenzen beim Einsatz von Sniffern im Unternehmen erklären.', en: 'Explaining legal/privacy limits of network sniffing.' },
      ],
    },
    interactiveLab: {
      type: 'wireshark_inspector',
      preset: 'arp_gateway_fail',
      prompt: {
        de: 'Löse alle 4 Wireshark-Fälle: Filter testen, Protokoll-Felder anklicken (achte auf den Hex-Dump!) und das fehlerhafte Paket als Befund melden!',
        en: 'Solve all 4 Wireshark cases: test filters, click protocol fields to highlight hex bytes, and report the root-cause packet!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Im Hex-Dump kann man HTTPS-Passwörter im Klartext lesen.“', en: '"You can read HTTPS passwords in plaintext inside the hex dump."' },
        rightUnderstanding: { de: 'Nein! Bei HTTPS (TLS) siehst du nur IP/Port und SNI-Domain — die eigentlichen HTTP-Daten sind im Hex-Dump komplett verschlüsselter Datenmüll!', en: 'TLS encrypts all HTTP payload bytes — only metadata (IPs, ports, SNI) remains visible!' },
      },
    ],
    workedExample: {
      title: { de: 'Diagnose in 20 Sekunden: Ping auf IP klappt, Browser-Aufruf scheitert', en: 'IP Ping Works, Browser Fails' },
      steps: [
        { de: '1. Display-Filter „dns“ setzen.', en: 'Apply display filter "dns".' },
        { de: '2. Antwort auf Query A erp.firma.local zeigt RCODE 3 (NXDOMAIN).', en: 'Query response shows RCODE 3 (NXDOMAIN).' },
        { de: '3. Ursache: Netzwerk/Routing ist gesund — es fehlt lediglich der DNS A-Record!', en: 'Root cause: missing DNS A record, not routing!' },
      ],
      result: { de: 'A-Record im DNS-Server anlegen → Störung sofort behoben.', en: 'Create DNS A record → issue resolved immediately.' },
    },
    miniChecks: [
      {
        question: { de: 'Welcher TCP-Antworttyp zeigt bei einem Port-Scan an, dass ein Port GESCHLOSSEN ist?', en: 'Which TCP reply indicates a CLOSED port during a scan?' },
        options: [{ de: 'SYN, ACK', en: 'SYN, ACK' }, { de: 'RST, ACK', en: 'RST, ACK' }, { de: 'DNS NXDOMAIN', en: 'DNS NXDOMAIN' }],
        correctIndex: 1,
        feedback: { de: 'Richtig! RST (Reset) lehnt den Verbindungsaufbau ab = Port ist geschlossen.', en: 'Correct! RST signals a closed port.' },
      },
      {
        question: { de: 'Wofür steht der Ethernet-EtherType 0x0806 im Wireshark-Frame?', en: 'What does EtherType 0x0806 identify?' },
        options: [{ de: 'ARP', en: 'ARP' }, { de: 'IPv6', en: 'IPv6' }, { de: 'HTTP', en: 'HTTP' }],
        correctIndex: 0,
        feedback: { de: 'Merke die 3 Klassiker: 0x0800 = IPv4, 0x0806 = ARP, 0x86DD = IPv6!', en: '0x0800 = IPv4, 0x0806 = ARP, 0x86DD = IPv6!' },
      },
    ],
    feynmanKeywords: ['SPAN', 'ARP', 'NXDOMAIN', 'RST', 'Display Filter'],
    nextAction: { label: { de: 'Störungen im Incident Terminal lösen', en: 'Solve Tickets in Incident Terminal' }, targetView: 'game-incident-terminal' },
  },

  // 47: VoIP, SIP, RTP, QoS & PoE-Budget
  {
    id: 'les_exp_voip_sip_poe',
    order: 47,
    stage: 'ap2',
    lernfeld: 'lf9',
    subject: 'netzwerk',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'calculation',
    estimatedMinutes: 8,
    title: {
      de: 'VoIP-Telefonie, SIP/RTP, QoS (DSCP) & PoE-Leistungsbudget',
      en: 'VoIP Telephony, SIP/RTP, QoS (DSCP) & PoE Power Budgeting',
    },
    subtitle: {
      de: 'Warum moderne Firmen über das Netzwerkkabel telefonieren, wieso Sprache UDP + QoS braucht und wie man PoE-Switch-Budgets plant.',
      en: 'How enterprise IP phones use SIP, UDP/RTP, QoS prioritization, and PoE switch budgets.',
    },
    keyTakeaway: {
      de: 'SIP (Port 5060/5061) baut den Anruf auf und ab; RTP über UDP transportiert die Sprache; QoS (DSCP EF 46) verhindert Stottern; PoE-Standards: af (15,4 W), at (30 W), bt (60–90 W)!',
      en: 'SIP (5060/5061) signals calls; RTP over UDP carries voice; QoS DSCP EF (46) prevents jitter; PoE: af 15.4W, at 30W, bt 60–90W!',
    },
    learningObjectives: [
      { de: 'Aufgabenteilung zwischen SIP (Signalisierung) und RTP/SRTP (Sprachdaten) erklären', en: 'Explain separation between SIP signaling and RTP voice media' },
      { de: 'QoS-Kennzahlen (Latenz < 150 ms, Jitter < 30 ms, DSCP EF) anwenden', en: 'Apply VoIP QoS thresholds (latency <150ms, jitter <30ms, DSCP EF)' },
      { de: 'Ein PoE-Switch-Leistungsbudget für Telefone und Access Points berechnen', en: 'Calculate a PoE switch power budget accurately' },
    ],
    everydayAnalogy: {
      title: { de: 'QoS wie die Rettungsgasse auf der Autobahn', en: 'QoS Like an Emergency Lane on a Highway' },
      story: {
        de: 'Wenn gleichzeitig ein 50-GB-Backup (schwerer LKW) und ein wichtiges Kundentelefonat (Krankenwagen) durch denselben Switch müssen, sorgt QoS dafür, dass die winzigen Sprachpakete sofort auf die Überholspur dürfen!',
        en: 'QoS gives tiny voice packets a dedicated express lane ahead of bulk backups so conversations never stutter.',
      },
      mapping: [
        { everyday: { de: 'Anklingeln & Auflegen', en: 'Ringing & hanging up' }, itConcept: { de: 'SIP (INVITE, 200 OK, ACK, BYE)', en: 'SIP Signaling' } },
        { everyday: { de: 'Eigentliches Gespräch', en: 'Actual speech' }, itConcept: { de: 'RTP / SRTP über UDP', en: 'RTP / SRTP over UDP' } },
        { everyday: { de: 'Rettungsgasse', en: 'Emergency lane' }, itConcept: { de: 'QoS (DSCP EF / Voice-VLAN)', en: 'QoS (DSCP EF / Voice VLAN)' } },
      ],
    },
    glossary: [
      { term: 'Jitter', simpleExplanation: { de: 'Schwankung der Paket-Laufzeiten. Hoher Jitter lässt Stimmen abgehackt klingen (Gegenmittel: Jitter-Buffer & QoS).', en: 'Variation in packet arrival delay causing choppy audio.' } },
      { term: 'PoE-Klassen (802.3af/at/bt)', simpleExplanation: { de: 'af (PoE): 15,4 W am Port (~12,95 W am Gerät); at (PoE+): 30 W (~25,5 W nutzbar); bt (PoE++): 60–90 W.', en: 'af=15.4W, at=30W, bt=60–90W sourced per switch port.' } },
    ],
    readingSections: [
      {
        heading: { de: 'SIP + RTP + Voice-VLAN: Saubere Unternehmens-Telefonie', en: 'SIP + RTP + Voice VLAN Architecture' },
        paragraphs: [
          {
            de: 'SIP nutzt Textnachrichten ähnlich wie HTTP (INVITE, 180 Ringing, 200 OK, ACK, BYE) auf Port 5060 (unverschlüsselt) bzw. 5061 (SIPS mit TLS). Sobald abgenommen wird, fließt die Sprache direkt über RTP (verschlüsselt: SRTP) auf dynamischen UDP-Ports.',
            en: 'SIP manages call setup on port 5060/5061 (TLS); voice packets travel via UDP RTP/SRTP.',
          },
          {
            de: 'Ein G.711-Sprachkanal benötigt netto 64 kbit/s — inklusive IP/UDP/RTP/Ethernet-Overhead rechnet man in der IHK-Praxis mit rund 87–100 kbit/s pro Richtung und Gespräch!',
            en: 'G.711 needs 64 kbps raw audio — roughly 87–100 kbps per direction including headers.',
          },
        ],
        formulaOrCommand: 'PoE-Gesamtbudget ≥ Σ(Geräteanzahl × Max-Leistung) + 20 % Reserve',
        deepDive: {
          de: 'IHK-Rechenfalle PoE: Immer unterscheiden zwischen Leistung am Switch-Port (PSE: 15,4 W / 30 W) und garantierter Leistung am Endgerät (PD: 12,95 W / 25,5 W — der Rest geht als Wärme im 100-m-Kupferkabel verloren!).',
          en: 'IHK PoE Trap: Distinguish PSE port power (15.4W / 30W) from PD delivered power (12.95W / 25.5W after cable loss).',
        },
      },
      {
        heading: { de: 'PoE-Switch-Budget richtig dimensionieren', en: 'Sizing PoE Switch Power Budgets' },
        paragraphs: [
          {
            de: 'Ein 24-Port-PoE+-Switch hat oft NICHT 24 × 30 W = 720 W Netzteil, sondern z. B. nur 370 W Gesamtbudget! Prüfe in Beschaffungsaufgaben immer das Gesamt-PoE-Budget gegen die Summe aller angeschlossenen Telefone, WLAN-APs und Kameras.',
            en: 'A 24-port PoE+ switch often has a 370W shared budget rather than 24×30W — always sum actual device loads plus headroom.',
          },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_voip_1',
        sentenceBefore: { de: 'Für die eigentliche Echtzeit-Sprachübertragung nutzt VoIP das Protokoll', en: 'For real-time voice payload delivery, VoIP uses' },
        sentenceAfter: { de: 'auf Basis von UDP.', en: 'running over UDP.' },
        options: [{ de: 'RTP (bzw. SRTP)', en: 'RTP (or SRTP)' }, { de: 'SMTP', en: 'SMTP' }, { de: 'FTP', en: 'FTP' }],
        correctIndex: 0,
        explanation: { de: 'SIP übernimmt nur das Klingeln/Auflegen — RTP transportiert die Sprache!', en: 'SIP signals calls; RTP carries the audio stream!' },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK zu VoIP & PoE fragt', en: 'IHK VoIP & PoE Exam Focus' },
      points: [
        { de: 'Warum ein eigenes Voice-VLAN + QoS (DSCP EF) eingerichtet wird (Sicherheit gegen Abhören + Priorisierung).', en: 'Why a dedicated Voice VLAN + QoS DSCP EF is standard practice.' },
        { de: 'Berechnung, ob ein 370-W-PoE-Switch für 20 Telefone (à 7 W) und 8 WLAN-APs (à 22 W) ausreicht.', en: 'Verifying if a 370W PoE switch suffices for phones and Wi-Fi APs.' },
      ],
    },
    interactiveLab: {
      type: 'packet_animator',
      preset: 'voip_sip',
      prompt: {
        de: 'Verfolge im Paket-Animator den kompletten VoIP-Anruf: SIP INVITE → 180 Ringing → 200 OK → direkter RTP-Sprachstrom!',
        en: 'Step through the full VoIP call flow: SIP INVITE → 180 Ringing → 200 OK → direct RTP stream!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„SIP transportiert auch die Sprachdaten des Telefongesprächs.“', en: '"SIP carries the actual voice audio packets."' },
        rightUnderstanding: { de: 'Falsch! SIP ist nur die Signalisierung (Auf-/Abbau). Die Sprachdaten laufen über RTP (verschlüsselt: SRTP)!', en: 'SIP only signals call setup/teardown; RTP/SRTP carries voice!' },
      },
    ],
    workedExample: {
      title: { de: 'Reicht ein 370-W-PoE-Switch für 20 IP-Telefone (7 W) + 8 APs (22 W)?', en: 'Is a 370W PoE Switch Enough for 20 Phones (7W) + 8 APs (22W)?' },
      steps: [
        { de: 'Telefone: 20 × 7 W = 140 W.', en: 'Phones: 20 × 7W = 140W.' },
        { de: 'Access Points: 8 × 22 W = 176 W.', en: 'APs: 8 × 22W = 176W.' },
        { de: 'Summe: 140 W + 176 W = 316 W (< 370 W → 54 W Reserve = ca. 15 %).', en: 'Total: 316W (< 370W, leaving 54W headroom).' },
      ],
      result: { de: 'Ja, 316 W passen sauber in das 370-W-PoE-Budget!', en: 'Yes, 316W fits safely within the 370W budget!' },
    },
    miniChecks: [
      {
        question: { de: 'Welcher PoE-Standard liefert bis zu 30 W pro Switch-Port (ca. 25,5 W am Endgerät)?', en: 'Which PoE standard sources up to 30W per switch port?' },
        options: [{ de: 'IEEE 802.3af (PoE)', en: 'IEEE 802.3af (PoE)' }, { de: 'IEEE 802.3at (PoE+)', en: 'IEEE 802.3at (PoE+)' }, { de: 'IEEE 802.1Q', en: 'IEEE 802.1Q' }],
        correctIndex: 1,
        feedback: { de: 'Genau! af = 15,4 W, at (PoE+) = 30 W, bt (PoE++) = 60–90 W!', en: 'Correct! 802.3at (PoE+) supplies 30W.' },
      },
      {
        question: { de: 'Was bezeichnet „Jitter“ in der VoIP-Telefonie?', en: 'What does "jitter" mean in VoIP?' },
        options: [{ de: 'Schwankungen der Paketlaufzeiten', en: 'Variation in packet delay' }, { de: 'Die Telefonnummer des Anrufers', en: 'Caller phone number' }, { de: 'Die Kabellänge in Metern', en: 'Cable length in meters' }],
        correctIndex: 0,
        feedback: { de: 'Richtig! Hoher Jitter führt zu stotternder Sprache und wird durch QoS minimiert.', en: 'Correct! High jitter degrades audio quality.' },
      },
    ],
    feynmanKeywords: ['SIP', 'RTP', 'UDP', 'QoS', 'PoE', 'Jitter'],
    nextAction: { label: { de: 'Leistung & Strom im Rechen-Labor', en: 'Practice Power Math' }, targetView: 'calc-lab' },
  },

  // 48: Rechenzentrum-Profi: SAN, NAS, USV (VFD/VI/VFI) & IPMI/iLO
  {
    id: 'les_exp_san_ups_datacenter',
    order: 48,
    stage: 'ap2',
    lernfeld: 'lf7',
    subject: 'hardware',
    moduleId: 'M5',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 9,
    title: {
      de: 'Rechenzentrum-Profi: SAN (FC/iSCSI/MPIO), NAS, USV (VFD/VI/VFI) & IPMI/iLO',
      en: 'Datacenter Pro: SAN (FC/iSCSI/MPIO), NAS, UPS (VFD/VI/VFI) & IPMI/iLO',
    },
    subtitle: {
      de: 'Block- vs. File-Storage, die 3 offiziellen USV-Klassen nach IEC 62040-3 und Fernwartung auch bei abgestürztem Betriebssystem.',
      en: 'Block vs. file storage, IEC 62040-3 UPS topologies, and out-of-band BMC management.',
    },
    keyTakeaway: {
      de: 'NAS = Dateiebene (SMB/NFS) · SAN = Blockebene (iSCSI/Fibre Channel + MPIO) · USV-Klassen: VFD (Offline, 4–10 ms), VI (Line-Interactive, 2–4 ms), VFI (Online-Doppelwandler, 0 ms Umschaltzeit für Server)!',
      en: 'NAS = file-level (SMB/NFS) · SAN = block-level (iSCSI/FC + MPIO) · UPS: VFD (offline), VI (line-interactive), VFI (online double-conversion, 0 ms for servers)!',
    },
    learningObjectives: [
      { de: 'DAS, NAS (SMB/NFS) und SAN (iSCSI/Fibre Channel) nach Zugriffsart & Einsatz unterscheiden', en: 'Compare DAS, NAS, and SAN by access level and use case' },
      { de: 'Die 3 USV-Klassen VFD (Klasse 3), VI (Klasse 2) und VFI (Klasse 1) korrekt zuordnen', en: 'Classify VFD, VI, and VFI UPS topologies' },
      { de: 'Den Nutzen von Out-of-Band-Management (IPMI, iLO, iDRAC) im getrennten MGMT-VLAN erklären', en: 'Explain Out-of-Band BMC (IPMI/iLO/iDRAC) in an isolated management VLAN' },
    ],
    everydayAnalogy: {
      title: { de: 'NAS wie ein gemeinsamer Aktenschrank, SAN wie eine direkt eingebaute Turbo-Festplatte', en: 'NAS Like a Shared Filing Cabinet, SAN Like a Direct Raw Disk' },
      story: {
        de: 'Beim NAS bittest du den Verwalter: „Gib mir die Datei Rechnung.pdf“ (File-Level). Beim SAN bekommt dein Datenbank-Server rohe Speicherblöcke (LUNs) über zwei redundante Wege (MPIO) — für das Betriebssystem sieht das SAN wie eine extrem schnelle lokale Festplatte aus!',
        en: 'NAS serves named files over SMB/NFS; SAN presents raw block LUNs over redundant paths (MPIO) appearing like local drives.',
      },
      mapping: [
        { everyday: { de: 'Datei anfordern', en: 'Request a file' }, itConcept: { de: 'NAS (SMB / NFS — File-Level)', en: 'NAS (File-Level)' } },
        { everyday: { de: 'Rohe Festplatte über Netz', en: 'Raw disk over network' }, itConcept: { de: 'SAN (iSCSI / Fibre Channel — Block-Level)', en: 'SAN (Block-Level)' } },
        { everyday: { de: 'Strom-Dauerfilter ohne Lücke', en: 'Zero-gap power filter' }, itConcept: { de: 'USV VFI (Online-Doppelwandler, 0 ms)', en: 'UPS VFI (Online, 0 ms)' } },
      ],
    },
    glossary: [
      { term: 'MPIO (Multipath I/O)', simpleExplanation: { de: 'Zwei getrennte Netzwerk-/Fibre-Channel-Pfade zwischen Server und SAN — fällt ein Switch oder Kabel aus, läuft Storage unterbrechungsfrei weiter!', en: 'Redundant I/O paths between servers and SAN storage.' } },
      { term: 'USV VFI (Online / Klasse 1)', simpleExplanation: { de: 'Voltage and Frequency Independent: Strom fließt IMMER über Gleichrichter → Akku → Wechselrichter → 0 ms Umschaltzeit und Schutz vor Spannungsschwankungen!', en: 'Online double-conversion UPS with 0 ms transfer time.' } },
      { term: 'BMC / iLO / iDRAC (IPMI)', simpleExplanation: { de: 'Eigener kleiner Verwaltungs-Computer auf dem Server-Mainboard: ermöglicht BIOS-Zugriff, Neustart und Sensor-Monitoring, selbst wenn Windows/Linux abgestürzt ist!', en: 'Dedicated out-of-band controller providing BIOS/power access even when the OS is down.' } },
    ],
    readingSections: [
      {
        heading: { de: 'DAS vs. NAS vs. SAN — Wann kauft man was?', en: 'DAS vs. NAS vs. SAN Selection' },
        paragraphs: [
          {
            de: 'DAS (Direct Attached Storage) hängt direkt im oder am einzelnen Server (günstig, aber nicht leicht teilbar). NAS (Network Attached Storage) stellt Datei-Freigaben über SMB/NFS im LAN bereit — perfekt für Bürodateien & Backups. SAN (Storage Area Network) liefert rohe Block-LUNs über dediziertes iSCSI-Ethernet oder Fibre Channel (FC) — unverzichtbar für Virtualisierungs-Cluster (VMware/Proxmox HA) und Datenbanken!',
            en: 'DAS attaches directly; NAS serves SMB/NFS files; SAN serves block LUNs over dedicated iSCSI/FC networks for VM clusters and DBs.',
          },
        ],
        formulaOrCommand: 'VFD (Offline, 4–10ms)  <  VI (Line-Interactive, 2–4ms)  <  VFI (Online, 0ms — Server-Standard)',
        deepDive: {
          de: 'IHK-Security-Regel für iLO/iDRAC/IPMI: Out-of-Band-Management-Schnittstellen dürfen NIEMALS ins normale Office-LAN oder gar ins Internet! Sie gehören zwingend in ein streng per Firewall isoliertes Management-VLAN (Zugriff nur per Jump-Host + MFA).',
          en: 'IHK Security Rule: Never expose IPMI/iLO/iDRAC to office LAN or Internet — isolate in a strict Management VLAN!',
        },
      },
      {
        heading: { de: 'USV-Klassen nach IEC 62040-3 sicher unterscheiden', en: 'IEC 62040-3 UPS Classes' },
        paragraphs: [
          {
            de: 'VFD (Offline / Klasse 3): Günstig für einzelne Büro-PCs, schaltet erst bei Stromausfall in 4–10 ms um. VI (Line-Interactive / Klasse 2): Regelt leichte Spannungsschwankungen (AVR), Umschaltzeit 2–4 ms — gut für kleine Switches/NAS. VFI (Online-Doppelwandler / Klasse 1): 0 ms Umschaltzeit, filtert JEDE Netzstörung — Pflicht für kritische Rechenzentrums-Server!',
            en: 'VFD (4–10ms) for desktops; VI (2–4ms) for small gear; VFI (0ms double-conversion) mandatory for mission-critical servers.',
          },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_rz_1',
        sentenceBefore: { de: 'Welche USV-Klasse nach IEC 62040-3 bietet 0 ms Umschaltzeit durch dauerhafte Doppelwandlung?', en: 'Which IEC 62040-3 UPS class guarantees 0 ms transfer time via continuous double conversion?' },
        sentenceAfter: { de: '', en: '' },
        options: [{ de: 'VFI (Online-USV, Klasse 1)', en: 'VFI (Online UPS, Class 1)' }, { de: 'VFD (Offline-USV, Klasse 3)', en: 'VFD (Offline UPS, Class 3)' }, { de: 'VI (Line-Interactive, Klasse 2)', en: 'VI (Line-Interactive, Class 2)' }],
        correctIndex: 0,
        explanation: { de: 'VFI (Voltage and Frequency Independent) wandelt dauerhaft doppelt → 0 ms Umschaltzeit!', en: 'VFI continuously converts AC→DC→AC for zero transfer delay!' },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK zu Storage & USV fragt', en: 'IHK Storage & UPS Questions' },
      points: [
        { de: 'Warum man bei iSCSI-SAN Jumbo Frames (MTU 9000) und ein eigenes Storage-VLAN + MPIO nutzt.', en: 'Why iSCSI SANs use dedicated VLANs, MPIO, and Jumbo Frames (MTU 9000).' },
        { de: 'Wofür die USV eigentlich da ist: Nicht für tagelangen Betrieb, sondern um kurze Ausfälle zu überbrücken oder Server sauber kontrolliert herunterzufahren (oder bis der Diesel-Generator anläuft!).', en: 'UPS bridges short outages and triggers graceful shutdown (or generator cutover).' },
      ],
    },
    interactiveLab: {
      type: 'raid_failure_sim',
      prompt: {
        de: 'Simuliere im Storage-Labor Laufwerksausfälle in RAID 1, 5, 6 & 10 — die ideale Ergänzung zur redundanten SAN- & USV-Planung!',
        en: 'Simulate drive failures across RAID 1, 5, 6, and 10 alongside your SAN & UPS redundancy design!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„iSCSI ist ein Dateisystem wie NTFS.“', en: '"iSCSI is a file system like NTFS."' },
        rightUnderstanding: { de: 'Nein! iSCSI ist ein Transportprotokoll (TCP Port 3260), das rohe SCSI-Blockbefehle über IP-Netzwerke überträgt!', en: 'iSCSI transports raw block-level SCSI commands over TCP/IP (port 3260)!' },
      },
    ],
    workedExample: {
      title: { de: 'Auswahl für einen 3-Knoten-Virtualisierungscluster mit Live-Migration', en: 'Storage & UPS Architecture for a 3-Node VM Cluster' },
      steps: [
        { de: 'Storage: Dual-Controller-SAN via 10G-iSCSI + MPIO über 2 getrennte Storage-Switches.', en: 'Dual-controller 10G iSCSI SAN with MPIO over dual switches.' },
        { de: 'Strom: Zwei redundante Netzteile pro Server an getrennten VFI-Online-USV-Kreisen (A/B-Feed).', en: 'Dual server PSUs wired to separate VFI online UPS feeds (A/B).' },
        { de: 'Verwaltung: iDRAC/iLO im separaten Management-VLAN.', en: 'BMC/iDRAC isolated in a dedicated Management VLAN.' },
      ],
      result: { de: 'Kein Single Point of Failure (SPOF) bei Strom, Storage oder Netzwerk!', en: 'Zero Single Point of Failure across power, storage, and network!' },
    },
    miniChecks: [
      {
        question: { de: 'Auf welcher Ebene stellt ein SAN (iSCSI / Fibre Channel) Speicher für Server bereit?', en: 'At what level does a SAN expose storage to servers?' },
        options: [{ de: 'Blockebene (LUNs)', en: 'Block level (LUNs)' }, { de: 'Dateiebene (SMB-Freigabe)', en: 'File level (SMB share)' }, { de: 'Anwendungsebene (HTTP)', en: 'Application level (HTTP)' }],
        correctIndex: 0,
        feedback: { de: 'Exakt! SAN = Block-Level (LUN), NAS = File-Level (SMB/NFS).', en: 'Correct! SAN = block level, NAS = file level.' },
      },
      {
        question: { de: 'Wofür sorgt IPMI / iLO / iDRAC im Rechenzentrum?', en: 'What capability do IPMI, iLO, and iDRAC provide?' },
        options: [{ de: 'Out-of-Band-Fernwartung (Power/BIOS/Konsole) auch bei abgestürztem OS', en: 'Out-of-band BIOS, power, and console access even if the OS crashes' }, { de: 'Automatische WLAN-Verschlüsselung', en: 'Automatic Wi-Fi encryption' }, { de: 'SQL-Normalisierung', en: 'SQL normalization' }],
        correctIndex: 0,
        feedback: { de: 'Richtig! Damit sparst du dir nachts die Fahrt ins Rechenzentrum!', en: 'Spot on!' },
      },
    ],
    feynmanKeywords: ['SAN', 'NAS', 'MPIO', 'VFI', 'IPMI', 'Blockebene'],
    nextAction: { label: { de: 'RAID & USV im Rechen-Labor üben', en: 'Practice RAID & UPS Math' }, targetView: 'calc-lab' },
  },

  // 49: Bash-Skripting & Automatisierung für FISI
  {
    id: 'les_exp_bash_scripting',
    order: 49,
    stage: 'ap2',
    lernfeld: 'lf5',
    subject: 'programmierung',
    moduleId: 'M3',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 9,
    title: {
      de: 'Bash-Skripting & Linux-Automatisierung: Variablen, $?, Schleifen & Cron',
      en: 'Bash Scripting & Linux Automation: Variables, $?, Loops & Cron',
    },
    subtitle: {
      de: 'Wie du wiederkehrende Backups, Log-Prüfungen und Dienst-Neustarts sauber in 10 Zeilen Bash automatisierst.',
      en: 'Automate backups, health checks, and log rotations cleanly with Bash scripts and cron.',
    },
    keyTakeaway: {
      de: 'Shebang #!/bin/bash + chmod +x · Keine Leerzeichen bei Zuweisung (VAR="wert") · $? liefert den Exit-Code des letzten Befehls (0 = OK!) · >> hängt an Logs an!',
      en: 'Shebang #!/bin/bash + chmod +x · No spaces around = · $? holds last exit code (0 = OK!) · >> appends without overwriting!',
    },
    learningObjectives: [
      { de: 'Shebang, Variablen, Command Substitution $(...) und Exit-Codes ($?) sicher lesen', en: 'Read shebang, variables, $(...) substitution, and $? exit codes' },
      { de: 'Bedingungen (if [ ... ]) und Schleifen (for) in Bash-Skripten nachvollziehen', en: 'Trace Bash if-conditions and for-loops accurately' },
      { de: 'Cron-Zeitpläne (Minute Stunde Tag Monat Wochentag) richtig deuten', en: 'Interpret standard 5-field cron schedules' },
    ],
    everydayAnalogy: {
      title: { de: 'Bash-Skript wie eine Makro-Checkliste mit Ampel-Rückmeldung', en: 'Bash Script Like an Automated Checklist With Traffic Lights' },
      story: {
        de: 'Statt jeden Abend um 23 Uhr per Hand 4 Befehle einzutippen, schreibst du sie einmal in eine Datei (backup.sh). Nach jedem Schritt schaut das Skript auf die Ampel ($?): Grün (0) → „Erfolg ins Logbuch“, Rot (≠ 0) → „Alarm senden!“',
        en: 'Instead of typing 4 commands nightly, put them in backup.sh and check the traffic light ($?): 0 means green/OK, non-zero triggers an alert.',
      },
      mapping: [
        { everyday: { de: 'Start-Anweisung für den Interpreter', en: 'Interpreter header' }, itConcept: { de: '#!/bin/bash (Shebang)', en: '#!/bin/bash (Shebang)' } },
        { everyday: { de: 'Grüne / Rote Ampel', en: 'Green / red light' }, itConcept: { de: 'Exit-Code $? (0 = Erfolg, 1–255 = Fehler)', en: 'Exit Code $? (0 = Success)' } },
        { everyday: { de: 'Wecker für automatische Jobs', en: 'Recurring alarm clock' }, itConcept: { de: 'crontab / systemd-timer', en: 'crontab / systemd timer' } },
      ],
    },
    glossary: [
      { term: 'Exit-Code ($?)', simpleExplanation: { de: 'Jeder Linux-Befehl gibt eine Zahl zurück: 0 = alles erfolgreich; ungleich 0 = Fehler aufgetreten.', en: 'Return status of the last command: 0 means success, non-zero indicates error.' } },
      { term: 'Cron-Syntax (5 Felder)', simpleExplanation: { de: 'Minute (0–59) · Stunde (0–23) · Tag (1–31) · Monat (1–12) · Wochentag (0–7). Beispiel: 30 2 * * * = täglich um 02:30 Uhr.', en: 'Min Hour Day Month Weekday — e.g., 30 2 * * * runs daily at 02:30.' } },
      { term: 'Umleitung (> vs. >> vs. 2>&1)', simpleExplanation: { de: '> überschreibt Datei, >> hängt unten an, 2>&1 leitet auch Fehlermeldungen (stderr) in denselben Kanal um!', en: '> overwrites, >> appends, 2>&1 redirects stderr into stdout.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die 4 klassischen Bash-Syntax-Fallen (IHK-Wissen!)', en: '4 Classic Bash Syntax Traps' },
        paragraphs: [
          {
            de: '1) Bei Variablenzuweisungen dürfen KEINE Leerzeichen um das = stehen: DATUM="2026" (richtig), DATUM = "2026" (Fehler!). 2) Beim Auslesen steht ein $ davor: echo "$DATUM". 3) In [ ... ]-Klammern MÜSSEN innen Leerzeichen stehen: if [ $? -eq 0 ]; then.',
            en: 'No spaces around = in assignments, prefix reads with $, and always put spaces inside [ ... ] test brackets.',
          },
          {
            de: '4) Zahlen vergleicht man in [ ... ] mit -eq (gleich), -ne (ungleich), -gt (größer), -lt (kleiner) — NICHT mit > (das würde eine Datei anlegen!).',
            en: 'Compare integers with -eq, -ne, -gt, -lt (never bare > inside [ ], which redirects output to a file!).',
          },
        ],
        formulaOrCommand: '30 2 * * 1-5 /usr/local/bin/backup.sh >> /var/log/backup.log 2>&1',
        deepDive: {
          de: 'Profi-Härtung für Skripte: Mit „set -euo pipefail“ ganz oben bricht ein Skript bei Fehlern oder Tippfehlern in Variablennamen sofort ab, statt mit leerem Pfad gefährliche Befehle (wie rm -rf /$UNDEF) auszuführen!',
          en: 'Hardening: "set -euo pipefail" aborts immediately on errors or unset variables.',
        },
      },
      {
        heading: { de: 'Cronjobs sicher planen', en: 'Scheduling Reliable Cron Jobs' },
        paragraphs: [
          {
            de: 'In Cron-Umgebungen ist der PATH oft stark eingeschränkt — verwende in produktiven Skripten daher immer absolute Pfade (z. B. /usr/bin/tar statt nur tar) und leite Ausgaben plus Fehler (2>&1) in eine Logdatei um.',
            en: 'Always use absolute paths in cron scripts and capture both stdout and stderr (2>&1) into a log file.',
          },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_bash_1',
        sentenceBefore: { de: 'Welcher Exit-Code in der Bash-Variable $? signalisiert, dass der vorherige Befehl FEHLERFREI durchgelaufen ist?', en: 'Which exit code in $? indicates the previous command succeeded with zero errors?' },
        sentenceAfter: { de: '', en: '' },
        options: [{ de: '0', en: '0' }, { de: '1', en: '1' }, { de: '200', en: '200' }],
        correctIndex: 0,
        explanation: { de: 'Unter Linux/Unix bedeutet Exit-Code 0 immer Erfolg; alles ungleich 0 ist ein Fehlercode.', en: 'In Unix/Linux, exit code 0 always means success.' },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK zu Bash & Cron fragt', en: 'IHK Bash & Cron Questions' },
      points: [
        { de: 'Ein abgedrucktes Backup- oder Benutzer-Skript Zeile für Zeile erklären oder einen Fehler (z. B. > statt >>) korrigieren.', en: 'Tracing or fixing a short backup script (e.g., > vs >>).' },
        { de: 'Einen Cron-Ausdruck wie „0 3 * * 0“ in Klartext übersetzen (jeden Sonntag um 03:00 Uhr).', en: 'Translating cron expressions like "0 3 * * 0" into plain language.' },
      ],
    },
    interactiveLab: {
      type: 'code_uml_stepper',
      preset: 'bash_backup',
      prompt: {
        de: 'Klicke im Code-Stepper Zeile für Zeile durch das FISI-Bash-Backup-Skript und beobachte DATUM, Exit-Code $? und die Log-Ausgabe!',
        en: 'Step line-by-line through the FISI Bash backup script and watch DATUM, $?, and log output!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Exit-Code 1 bedeutet wahr/erfolgreich wie bei Booleans.“', en: '"Exit code 1 means true/success."' },
        rightUnderstanding: { de: 'Umgekehrt in der Shell! 0 = Erfolg (kein Fehler), 1–255 = Fehlercode!', en: 'In POSIX shells, 0 = success and 1–255 = error!' },
      },
    ],
    workedExample: {
      title: { de: 'Cron-Zeile lesen: 15 4 * * 1-5 /opt/backup.sh', en: 'Decode Cron Line: 15 4 * * 1-5 /opt/backup.sh' },
      steps: [
        { de: 'Minute = 15 · Stunde = 4 → 04:15 Uhr.', en: 'Minute 15, Hour 4 → 04:15.' },
        { de: 'Tag = * (jeder), Monat = * (jeder), Wochentag = 1-5 (Montag bis Freitag).', en: 'Days/Months = *, Weekday 1–5 = Mon–Fri.' },
      ],
      result: { de: 'Das Skript läuft montags bis freitags jeweils um 04:15 Uhr.', en: 'Runs Monday through Friday at 04:15.' },
    },
    miniChecks: [
      {
        question: { de: 'Was passiert, wenn du in einem nächtlichen Backup-Skript „echo OK > /var/log/backup.log“ statt „>>“ verwendest?', en: 'What happens if you use single > instead of >> on a log file?' },
        options: [{ de: 'Die gesamte bisherige Logdatei wird jede Nacht überschrieben', en: 'The entire previous log file is overwritten every night' }, { de: 'Das Log wird doppelt verschlüsselt', en: 'The log is encrypted twice' }, { de: 'Es gibt keinen Unterschied', en: 'No difference' }],
        correctIndex: 0,
        feedback: { de: 'Genau! > überschreibt, >> hängt sauber unten an!', en: 'Correct! > truncates/overwrites, >> appends!' },
      },
      {
        question: { de: 'Wann läuft der Cronjob „0 23 * * 0“?', en: 'When does "0 23 * * 0" execute?' },
        options: [{ de: 'Jeden Sonntag um 23:00 Uhr', en: 'Every Sunday at 23:00' }, { de: 'Jeden Tag um 00:23 Uhr', en: 'Every day at 00:23' }, { de: 'Jeden 23. des Monats', en: '23rd of every month' }],
        correctIndex: 0,
        feedback: { de: 'Perfekt! Minute 0, Stunde 23, Wochentag 0 (Sonntag).', en: 'Spot on! 23:00 every Sunday.' },
      },
    ],
    feynmanKeywords: ['Shebang', '$?', 'chmod', 'Cron', '>>'],
    nextAction: { label: { de: 'Linux- & CLI-Tickets im Incident Terminal üben', en: 'Practice CLI Tickets in Incident Terminal' }, targetView: 'game-incident-terminal' },
  },

  // 50: Windows-Enterprise: AD FSMO, DNS-SRV, WDS/Intune & WSUS
  {
    id: 'les_exp_windows_enterprise',
    order: 50,
    stage: 'ap2',
    lernfeld: 'lf10a',
    subject: 'windows',
    moduleId: 'M3',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 9,
    title: {
      de: 'Windows-Enterprise: AD FSMO-Rollen, DNS-SRV, WDS/Intune & WSUS',
      en: 'Windows Enterprise: AD FSMO Roles, DNS SRV, WDS/Intune & WSUS',
    },
    subtitle: {
      de: 'Wie Unternehmen 500 Windows-PCs zentral ausrollen, patchen und Active Directory hochverfügbar betreiben.',
      en: 'Deploy and patch 500 endpoints centrally and keep Active Directory resilient.',
    },
    keyTakeaway: {
      de: 'AD braucht zwingend DNS (SRV-Records)! Immer mindestens 2 Domain Controller betreiben! Deployment: WDS/MDT (On-Prem PXE) oder Microsoft Intune/Autopilot (Cloud MDM); Patch-Management: WSUS mit Test-Ring!',
      en: 'AD relies on DNS SRV records; always run ≥2 Domain Controllers; deploy via WDS/MDT (PXE) or Intune Autopilot; stage patches in WSUS test rings!',
    },
    learningObjectives: [
      { de: 'Warum DNS (inkl. _ldap & _kerberos SRV-Records) die Lebensader von Active Directory ist', en: 'Explain why DNS SRV records are essential to Active Directory' },
      { de: 'Die 5 FSMO-Rollen im Überblick sowie den Global Catalog (GC) einordnen', en: 'Summarize the 5 FSMO roles and Global Catalog' },
      { de: 'Unattended OS-Deployment (PXE/WDS vs. Intune Autopilot) und gestuftes WSUS-Patching planen', en: 'Plan automated OS deployment and staged WSUS patching' },
    ],
    everydayAnalogy: {
      title: { de: 'Deployment & WSUS wie eine Fahrzeug-Flottenwerkstatt', en: 'Deployment & WSUS Like a Fleet Service Center' },
      story: {
        de: 'Niemand installiert 200 Firmen-Laptops einzeln per USB-Stick! Über PXE-Netzwerkboot (WDS/MDT) oder Cloud-Autopilot (Intune) richtet sich jeder Laptop vollautomatisch ein. Und neue Updates (WSUS) testet man erst an 5 Test-Wagen (Pilotgruppe), bevor alle 200 Autos sie bekommen!',
        en: 'Instead of hand-installing 200 laptops via USB, PXE/WDS or Autopilot automates setup, and WSUS validates updates on a pilot ring before fleet rollout!',
      },
      mapping: [
        { everyday: { de: 'Wegweiser zum nächsten Chef', en: 'Directory to find managers' }, itConcept: { de: 'DNS SRV-Records (_ldap._tcp / _kerberos._tcp)', en: 'DNS SRV Records' } },
        { everyday: { de: 'Automatische Serien-Auslieferung', en: 'Automated assembly line' }, itConcept: { de: 'WDS/MDT (PXE) & Intune Autopilot', en: 'WDS/MDT & Intune Autopilot' } },
        { everyday: { de: 'Erst an 5 Test-PCs prüfen', en: 'Test on 5 pilot PCs first' }, itConcept: { de: 'WSUS Testgruppe → Produktivgruppe', en: 'WSUS Pilot Ring → Production' } },
      ],
    },
    glossary: [
      { term: 'FSMO-Rollen (5 Rollen)', simpleExplanation: { de: '5 besondere Aufgaben im AD, die jeweils nur EIN DC gleichzeitig hält (z. B. PDC-Emulator für Zeit/Passwörter, RID-Master für eindeutige SIDs, Schema-Master).', en: '5 single-master AD roles (PDC Emulator, RID, Infrastructure, Schema, Domain Naming).' } },
      { term: 'PXE (Preboot Execution Environment)', simpleExplanation: { de: 'Netzwerkboot über DHCP + TFTP: Ein leerer PC zieht sich sein Windows-Setup-Image direkt vom WDS-Server übers Kabel!', en: 'Network booting via DHCP + TFTP to install OS images over LAN.' } },
      { term: 'WSUS (Windows Server Update Services)', simpleExplanation: { de: 'Zentraler Update-Server im Firmennetz: lädt Updates nur 1× aus dem Internet, erlaubt Freigabe erst nach Test und spart massiv Bandbreite.', en: 'Central update caching and staged approval server.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Active Directory Redundanz, DNS-SRV & Kerberos-Zeit', en: 'AD Redundancy, DNS SRV & Kerberos Time Sync' },
        paragraphs: [
          {
            de: 'Meldet sich ein Windows-Client an der Domäne an, fragt er zuerst den internen DNS nach dem SRV-Eintrag _ldap._tcp.dc._msdcs.firma.local. Steht beim Client fälschlich 8.8.8.8 als DNS, scheitert jeder Domänen-Beitritt sofort!',
            en: 'Domain clients locate DCs via internal DNS SRV records — pointing a client at external DNS (8.8.8.8) immediately breaks AD logon.',
          },
          {
            de: 'Auch die Uhrzeit ist kritisch: Kerberos-Tickets lehnen Anmeldungen ab, sobald die Zeitabweichung zwischen Client und PDC-Emulator mehr als 5 Minuten beträgt (daher immer NTP sauber konfigurieren!).',
            en: 'Kerberos rejects logins if clock skew exceeds 5 minutes — sync PDC Emulator cleanly with NTP.',
          },
        ],
        formulaOrCommand: 'netdom query fsmo  |  gpupdate /force  |  dcdiag /v',
        deepDive: {
          de: 'IHK-Prüfungstiefe Sysprep: Bevor ein Windows-Master-Image geklont wird, MUSS „sysprep /generalize“ laufen, damit jeder geklonte PC eine eigene eindeutige SID (Security Identifier) bekommt!',
          en: 'IHK Depth: Always run sysprep /generalize before capturing an OS image to avoid duplicate machine SIDs.',
        },
      },
      {
        heading: { de: 'WDS/MDT vs. Intune Autopilot & WSUS-Ringe', en: 'WDS/MDT vs. Intune Autopilot & WSUS Rings' },
        paragraphs: [
          {
            de: 'Für lokale Netze eignet sich WDS/MDT (PXE-Boot, lokale Images, 100 % On-Prem). Für verteilte Home-Office-Laptops punktet Microsoft Intune + Autopilot (Hardware-Hash registriert → Laptop wird direkt vom Händler an den Mitarbeiter geliefert und richtet sich über Internet selbst ein).',
            en: 'WDS/MDT fits on-prem LANs via PXE; Intune Autopilot excels for remote/hybrid endpoints over the Internet.',
          },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_winent_1',
        sentenceBefore: { de: 'Wie groß darf die Zeitabweichung zwischen Client und Domain Controller bei Kerberos maximal sein?', en: 'What is the default maximum Kerberos clock skew allowed between client and Domain Controller?' },
        sentenceAfter: { de: '', en: '' },
        options: [{ de: '5 Minuten', en: '5 minutes' }, { de: '60 Minuten', en: '60 minutes' }, { de: '24 Stunden', en: '24 hours' }],
        correctIndex: 0,
        explanation: { de: 'Kerberos verhindert Replay-Angriffe über Zeitstempel — ab > 5 Minuten Abweichung scheitert der Login!', en: 'Kerberos timestamps reject tickets beyond 5 minutes skew to block replay attacks.' },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK zu Windows-Enterprise fragt', en: 'IHK Windows Enterprise Questions' },
      points: [
        { de: 'Warum man in WSUS Updates zuerst in einer IT-Testgruppe freigibt (Vermeidung flächendeckender Ausfälle durch fehlerhafte Patches).', en: 'Why staged WSUS pilot groups prevent fleet-wide patch outages.' },
        { de: 'Vorteile von 2 Domain Controllern (Ausfallsicherheit bei Wartung/Hardwaredefekt, Lastverteilung).', en: 'Why at least 2 DCs are mandatory for resilience.' },
      ],
    },
    interactiveLab: {
      type: 'windows_ntfs_gpo',
      prompt: {
        de: 'Prüfe im Windows-Admin-Labor das Zusammenspiel aus NTFS-, Freigabe-Rechten und GPO-Reihenfolge (LSDOU)!',
        en: 'Test NTFS, SMB share intersection, and GPO LSDOU precedence in the Windows Admin lab!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Auf einem Domänen-Client trage ich als zweiten DNS einfach 8.8.8.8 für Internet-Speed ein.“', en: '"Adding 8.8.8.8 as secondary DNS on a domain PC speeds up Internet."' },
        rightUnderstanding: { de: 'Schwerer Praxis- und Prüfungsfehler! Windows fragt oft direkt den 2. DNS — 8.8.8.8 kennt deine internen AD-SRV-Records nicht → sporadische Anmelde- & GPO-Ausfälle!', en: '8.8.8.8 does not host internal AD SRV records, causing random logon and GPO failures!' },
      },
    ],
    workedExample: {
      title: { de: 'Rollout-Konzept für 120 neue Arbeitsplatz-PCs', en: 'Rollout Concept for 120 New Workstations' },
      steps: [
        { de: '1. Referenz-Image erstellen und per sysprep /generalize bereinigen.', en: 'Build golden image and run sysprep /generalize.' },
        { de: '2. Automatisches Deployment via WDS/MDT (PXE) inkl. automatischem AD-Domain-Join.', en: 'Deploy via PXE (WDS/MDT) with automated AD join.' },
        { de: '3. Software, Laufwerke & Sicherheitsrichtlinien per GPO + WSUS-Test-/Produktivgruppe steuern.', en: 'Apply GPO policies and staged WSUS update rings.' },
      ],
      result: { de: 'Einheitliche, sichere und reproduzierbare Clients statt stundenlanger Handarbeit!', en: 'Consistent, secure, repeatable deployment across all 120 PCs!' },
    },
    miniChecks: [
      {
        question: { de: 'Welcher DNS-Eintragstyp ermöglicht Windows-Clients das automatische Auffinden eines Active-Directory-Domain-Controllers?', en: 'Which DNS record type allows clients to locate Active Directory Domain Controllers?' },
        options: [{ de: 'SRV-Record', en: 'SRV Record' }, { de: 'MX-Record', en: 'MX Record' }, { de: 'PTR-Record', en: 'PTR Record' }],
        correctIndex: 0,
        feedback: { de: 'Exakt! SRV-Records (_ldap._tcp, _kerberos._tcp) sind Pflicht für Active Directory.', en: 'Correct! SRV records locate AD services.' },
      },
      {
        question: { de: 'Warum muss vor dem Klonen eines Windows-Master-Images „sysprep /generalize“ ausgeführt werden?', en: 'Why run sysprep /generalize before cloning a Windows image?' },
        options: [{ de: 'Um doppelte Maschinen-SIDs im Active Directory zu verhindern', en: 'To prevent duplicate machine SIDs in Active Directory' }, { de: 'Um die Festplatte zu verschlüsseln', en: 'To encrypt the disk' }, { de: 'Um den RAM zu verdoppeln', en: 'To double RAM' }],
        correctIndex: 0,
        feedback: { de: 'Genau! Jeder Rechner braucht eine eindeutige SID.', en: 'Spot on!' },
      },
    ],
    feynmanKeywords: ['FSMO', 'SRV', 'Kerberos', 'PXE', 'WSUS', 'Sysprep'],
    nextAction: { label: { de: 'M3 Server & OS im Quiz festigen', en: 'Drill M3 Server & OS' }, targetView: 'game-rapid-quiz' },
  },

  // 51: UML-Diagramme sicher lesen (Use-Case, Aktivität, Sequenz, Klasse)
  {
    id: 'les_exp_uml_diagrams',
    order: 51,
    stage: 'ap1',
    lernfeld: 'lf5',
    subject: 'programmierung',
    moduleId: 'M7',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    estimatedMinutes: 8,
    title: {
      de: 'UML-Diagramme für die IHK lesen: Use-Case, Aktivität, Sequenz & Klasse',
      en: 'Reading UML Diagrams for IHK Exams: Use-Case, Activity, Sequence & Class',
    },
    subtitle: {
      de: 'Pfeilrichtungen, <<include>> vs. <<extend>>, Multiplizitäten (1..*) und Sichtbarkeiten (+ / - / #) endlich glasklar!',
      en: 'Master arrow directions, <<include>> vs. <<extend>>, multiplicities (1..*), and visibility markers (+ / - / #).',
    },
    keyTakeaway: {
      de: 'Use-Case: <<include>> = Pflicht (Pfeil weg vom Basis-Fall), <<extend>> = Optional (Pfeil hin zum Basis-Fall) · Klasse: + public, - private, # protected · Komposition ◆ = stirbt mit dem Ganzen!',
      en: 'Use-Case: <<include>> = mandatory, <<extend>> = optional · Class: + public, - private, # protected · Composition ◆ = strong lifecycle ownership!',
    },
    learningObjectives: [
      { de: '<<include>> und <<extend>> inkl. Pfeilrichtung im Use-Case-Diagramm sicher unterscheiden', en: 'Distinguish <<include>> vs. <<extend>> arrow directions' },
      { de: 'Sichtbarkeiten (+, -, #), Vererbung (──▷), Aggregation (◇) und Komposition (◆) im Klassendiagramm lesen', en: 'Read visibility, inheritance, aggregation, and composition in class diagrams' },
      { de: 'Abläufe in Sequenz- und Aktivitätsdiagrammen zeitlich korrekt nachvollziehen', en: 'Trace message order in sequence and activity diagrams' },
    ],
    everydayAnalogy: {
      title: { de: 'UML wie Architektur-Pläne eines Hauses für verschiedene Gewerke', en: 'UML Like Specialized Blueprints of One Building' },
      story: {
        de: 'Der Bauherr will wissen, wer welche Räume nutzt (Use-Case). Der Elektriker braucht die exakte Reihenfolge beim Einschalten (Sequenzdiagramm). Und der Statiker schaut auf die Bauteile und was fest zusammengehört (Klassendiagramm)!',
        en: 'Use-Case shows who uses the system, Sequence shows step-by-step message order, and Class shows building blocks and relationships.',
      },
      mapping: [
        { everyday: { de: 'Wer macht was mit dem System?', en: 'Who does what?' }, itConcept: { de: 'Use-Case-Diagramm (Anwendungsfall)', en: 'Use-Case Diagram' } },
        { everyday: { de: 'Zeitlicher Nachrichtenverlauf', en: 'Timeline of messages' }, itConcept: { de: 'Sequenzdiagramm (von oben nach unten)', en: 'Sequence Diagram' } },
        { everyday: { de: 'Bauplan aus Klassen & Beziehungen', en: 'Blueprint of classes' }, itConcept: { de: 'Klassendiagramm (+ / - / ◆ / 1..*)', en: 'Class Diagram' } },
      ],
    },
    glossary: [
      { term: '<<include>> vs. <<extend>>', simpleExplanation: { de: '<<include>> läuft IMMER mit (z. B. Ticket erstellen → immer Authentifizieren). <<extend>> läuft nur OPTIONAL/bei Bedarf (z. B. Datei anhängen → erweitert Ticket erstellen).', en: '<<include>> always executes; <<extend>> is optional.' } },
      { term: 'Aggregation (◇) vs. Komposition (◆)', simpleExplanation: { de: 'Leere Raute ◇ (Aggregation): Teile überleben alleine (Mitarbeiter in Abteilung). Gefüllte Raute ◆ (Komposition): Teile existieren nicht ohne das Ganze (Rechnungspositionen einer Rechnung).', en: 'Hollow diamond ◇ = loose part-of; filled diamond ◆ = strong ownership.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die 3 häufigsten UML-Diagramme in AP1 & AP2', en: 'The 3 Most Tested UML Diagrams in AP1 & AP2' },
        paragraphs: [
          {
            de: '1) Use-Case-Diagramm: Rechteck = Systemgrenze, Strichmännchen = Akteur (immer AUSSEN!), Oval = Anwendungsfall. 2) Sequenzdiagramm: Objekte oben, gestrichelte Lebenslinien nach unten (Zeit läuft von oben nach unten!), gefüllte Pfeilspitze = synchroner Aufruf, gestrichelter Rückpfeil = Antwort.',
            en: 'Use-Case maps actors outside the box to ovals inside; Sequence diagrams trace time top-to-bottom with solid calls and dashed returns.',
          },
          {
            de: '3) Klassendiagramm: Drei Fächer pro Kasten — oben Klassenname, Mitte Attribute (- ip: String), unten Methoden (+ neustarten(): void). Vererbung nutzt ein leeres Dreieck (──▷) von der Unterklasse zur Oberklasse!',
            en: 'Class boxes hold Name, Attributes (- private), and Methods (+ public); inheritance points a hollow triangle to the parent class.',
          },
        ],
        formulaOrCommand: '+ public  |  - private  |  # protected  |  ◇ Aggregation  |  ◆ Komposition  |  ──▷ Vererbung',
        deepDive: {
          de: 'IHK-Merktrick für Multiplizitäten: Lies immer an der ZIELSEITE! Steht bei Server „1“ und bei VM „0..*“, dann gilt: Ein Server hostet 0 bis beliebig viele VMs, und jede VM gehört genau zu 1 Server.',
          en: 'Read multiplicities at the opposite end: Server 1 ── 0..* VM means 1 server hosts 0 to many VMs.',
        },
      },
      {
        heading: { de: 'Aktivitätsdiagramm (Workflows & Parallelität)', en: 'Activity Diagrams & Parallel Forks' },
        paragraphs: [
          {
            de: 'Das Aktivitätsdiagramm beschreibt Geschäfts- und IT-Prozesse: gefüllter Kreis = Start, Kreis mit Ring = Ende, Raute = Verzweigung ([Bedingung]), dicker schwarzer Balken = Parallelisierung (Fork) und Zusammenführung (Join).',
            en: 'Activity diagrams model workflows with start/end dots, decision diamonds, and thick bars for parallel fork/join.',
          },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_uml_1',
        sentenceBefore: { de: 'Welche Raute steht im UML-Klassendiagramm für eine starke Existenzabhängigkeit (Komposition)?', en: 'Which diamond symbol represents strong lifecycle ownership (Composition) in UML?' },
        sentenceAfter: { de: '', en: '' },
        options: [{ de: 'Gefüllte schwarze Raute (◆)', en: 'Filled diamond (◆)' }, { de: 'Leere weiße Raute (◇)', en: 'Hollow diamond (◇)' }, { de: 'Leeres Dreieck (▷)', en: 'Hollow triangle (▷)' }],
        correctIndex: 0,
        explanation: { de: 'Merke: Gefüllte Raute ◆ = stark gebunden (Komposition); leere Raute ◇ = locker (Aggregation).', en: 'Filled ◆ = composition; hollow ◇ = aggregation.' },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK zu UML fragt', en: 'IHK UML Questions' },
      points: [
        { de: 'Zuordnen, ob es sich um ein Strukturdiagramm (Klasse) oder Verhaltensdiagramm (Use-Case, Sequenz, Aktivität) handelt.', en: 'Distinguishing Structure (Class) vs. Behavior (Use-Case, Sequence, Activity) diagrams.' },
        { de: 'Aus einem abgedruckten Use-Case- oder Klassendiagramm konkrete Aussagen auf Wahr/Falsch prüfen.', en: 'Evaluating true/false statements from a printed UML diagram.' },
      ],
    },
    interactiveLab: {
      type: 'code_uml_stepper',
      preset: 'uml',
      prompt: {
        de: 'Klicke dich im UML-Diagramm-Explorer durch Use-Case-, Sequenz- und Klassendiagramm und löse alle 3 Prüfungs-Klick-Aufgaben!',
        en: 'Explore Use-Case, Sequence, and Class diagrams in the UML Explorer and solve all 3 exam prompts!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Bei <<extend>> zeigt der Pfeil vom Basis-Use-Case zur Erweiterung.“', en: '"In <<extend>>, the arrow points from base to extension."' },
        rightUnderstanding: { de: 'Genau umgekehrt! Bei <<extend>> zeigt der gestrichelte Pfeil VON der optionalen Erweiterung HIN zum Basis-Use-Case!', en: 'In <<extend>>, the arrow points FROM the optional extension TO the base use case!' },
      },
    ],
    workedExample: {
      title: { de: 'Klassendiagramm lesen: Kunde (1) ── (0..*) Ticket', en: 'Reading Customer (1) ── (0..*) Ticket' },
      steps: [
        { de: '1. Ein Kunde kann 0, 1 oder beliebig viele Support-Tickets erstellen (0..*).', en: 'One customer can open 0 to many tickets (0..*).' },
        { de: '2. Jedes Support-Ticket gehört eindeutig zu genau einem Kunden (1).', en: 'Every ticket belongs to exactly 1 customer (1).' },
      ],
      result: { de: 'Klassische 1:n-Beziehung (entspricht einem Fremdschlüssel kunden_id in der Tabelle tickets!).', en: 'Classic 1:n relationship (maps to a foreign key in SQL!).' },
    },
    miniChecks: [
      {
        question: { de: 'Welches Zeichen markiert im UML-Klassendiagramm ein privates Attribut (Datenkapselung)?', en: 'Which symbol denotes a private attribute in a UML class diagram?' },
        options: [{ de: '+ (Plus)', en: '+ (plus)' }, { de: '- (Minus)', en: '- (minus)' }, { de: '# (Raute)', en: '# (hash)' }],
        correctIndex: 1,
        feedback: { de: 'Richtig! - = private, + = public, # = protected.', en: 'Correct! - is private.' },
      },
      {
        question: { de: 'Wo stehen Akteure (z. B. Mitarbeiter, Kunde) in einem korrekten UML-Use-Case-Diagramm?', en: 'Where are actors placed in a valid UML Use-Case diagram?' },
        options: [{ de: 'Immer außerhalb der Systemgrenze', en: 'Always outside the system boundary' }, { de: 'Immer im Inneren des Rechtecks', en: 'Inside the system box' }, { de: 'Auf der gestrichelten Lebenslinie', en: 'On a dashed lifeline' }],
        correctIndex: 0,
        feedback: { de: 'Exakt! Akteure interagieren von außen mit dem System.', en: 'Exact! Actors always sit outside the system boundary.' },
      },
    ],
    feynmanKeywords: ['include', 'extend', 'Komposition', 'Aggregation', 'private', 'Multiplizität'],
    nextAction: { label: { de: 'M7 DB & Code Quiz starten', en: 'Drill M7 DB & Code' }, targetView: 'game-rapid-quiz' },
  },

  // 52: Angriffstechniken & Abwehr in der Praxis
  {
    id: 'les_exp_attacks_defense',
    order: 52,
    stage: 'ap2',
    lernfeld: 'lf11a',
    subject: 'sicherheit',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 10,
    title: {
      de: 'Angriffstechniken & Abwehr: SQLi, XSS, ARP-Spoofing & Ransomware',
      en: 'Attack Vectors & Defense: SQLi, XSS, ARP Spoofing & Ransomware',
    },
    subtitle: {
      de: 'Wie reale Angriffe technisch funktionieren — und mit welchen präzisen Gegenmaßnahmen du in der AP2 volle Punkte holst.',
      en: 'See how real attacks execute and which exact technical defenses neutralize each threat.',
    },
    keyTakeaway: {
      de: 'SQLi → Prepared Statements · XSS → Output-Encoding + CSP + HttpOnly · ARP-Spoofing → DAI + DHCP Snooping + TLS · Ransomware → Least Privilege + VLAN-Segmentierung + 3-2-1-1-0 Immutable Backup!',
      en: 'SQLi → Prepared Statements · XSS → Output Encoding + CSP + HttpOnly · ARP Spoofing → DAI + TLS · Ransomware → Least Privilege + Segmentation + 3-2-1-1-0 Immutable Backup!',
    },
    learningObjectives: [
      { de: 'SQL-Injection und Cross-Site Scripting (XSS) am Code-Beispiel erkennen und abwehren', en: 'Spot and remediate SQL Injection and XSS in web apps' },
      { de: 'ARP-Spoofing / Man-in-the-Middle im lokalen Netz und Switch-Schutz (DAI) erklären', en: 'Explain LAN ARP Spoofing/MITM and Dynamic ARP Inspection (DAI)' },
      { de: 'Eine mehrschichtige Ransomware-Abwehr (Defense-in-Depth + SIEM/SOC) begründen', en: 'Design Defense-in-Depth protection against ransomware' },
    ],
    everydayAnalogy: {
      title: { de: 'Defense-in-Depth wie eine mittelalterliche Burg mit 4 Schutzringen', en: 'Defense-in-Depth Like a Castle With 4 Defensive Rings' },
      story: {
        de: 'Verlässt man sich nur auf ein einziges Schloss (z. B. nur Virenscanner), reicht ein falscher Klick für den Totalschaden. Eine sichere IT hat Wassergraben (Firewall), Ausweiskontrolle (MFA & Least Privilege), getrennte Räume (VLANs) und einen feuersicheren Zweitschlüssel außerhalb (Immutable Offline-Backup)!',
        en: 'Never rely on a single wall: layer firewalling, MFA, Least Privilege, VLAN segmentation, and offline immutable backups.',
      },
      mapping: [
        { everyday: { de: 'Gefälschter Befehl auf Formular', en: 'Forged command on a form' }, itConcept: { de: 'SQL-Injection → Prepared Statements', en: 'SQLi → Prepared Statements' } },
        { everyday: { de: 'Falscher Postbote im Hausflur', en: 'Fake mail carrier in hallway' }, itConcept: { de: 'ARP-Spoofing → DAI + TLS', en: 'ARP Spoofing → DAI + TLS' } },
        { everyday: { de: 'Tresor außerhalb der Burg', en: 'Vault outside the castle' }, itConcept: { de: '3-2-1-1-0 Immutable Offline-Backup', en: '3-2-1-1-0 Immutable Backup' } },
      ],
    },
    glossary: [
      { term: 'Prepared Statement', simpleExplanation: { de: 'Parametrisierte SQL-Abfrage: Befehl und Benutzereingabe werden strikt getrennt übertragen — SQL-Injection wird technisch unmöglich!', en: 'Parameterized query separating SQL structure from user values.' } },
      { term: 'SIEM (Security Information & Event Management)', simpleExplanation: { de: 'Zentrale Sicherheits-Leitstelle: sammelt Logs von Firewalls, Servern & AD und erkennt Angriffsmuster (z. B. 500 fehlgeschlagene Logins in 1 Minute) in Echtzeit.', en: 'Central log correlation platform detecting threats in real time.' } },
      { term: 'IDS vs. IPS', simpleExplanation: { de: 'IDS (Intrusion Detection) meldet Angriffe passiv per Alarm; IPS (Intrusion Prevention) steht inline und blockiert verdächtige Pakete sofort aktiv!', en: 'IDS alerts passively; IPS actively blocks malicious packets inline.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Web-Angriffe verstehen: SQL-Injection vs. XSS vs. CSRF', en: 'Web Attacks: SQLi vs. XSS vs. CSRF' },
        paragraphs: [
          {
            de: 'Bei SQL-Injection (SQLi) schleust ein Angreifer SQL-Syntax wie \' OR \'1\'=\'1\' -- ein, um die Datenbank zu manipulieren (Abwehr: Prepared Statements!). Bei XSS (Cross-Site Scripting) landet schädliches JavaScript im Browser anderer Nutzer und stiehlt Session-Cookies (Abwehr: Output-Encoding, HttpOnly-Cookie, CSP!).',
            en: 'SQLi injects SQL into the database (fix: Prepared Statements); XSS injects JavaScript into victim browsers (fix: Output Encoding, HttpOnly, CSP).',
          },
          {
            de: 'Bei CSRF (Cross-Site Request Forgery) löst eine fremde Webseite heimlich eine Aktion im Namen eines eingeloggten Nutzers aus (Abwehr: CSRF-Token & SameSite-Cookie-Flag!).',
            en: 'CSRF tricks an authenticated browser into submitting unwanted actions (fix: CSRF tokens + SameSite cookies).',
          },
        ],
        formulaOrCommand: 'SQLi → Prepared Statements  |  XSS → Encoding + CSP + HttpOnly  |  CSRF → Token + SameSite',
        deepDive: {
          de: 'IHK-Prüfungstiefe Ransomware: Moderne Gruppen nutzen „Double Extortion“ — sie stehlen die Daten erst unbemerkt (Vertraulichkeitsverlust → 72h-DSGVO-Meldepflicht!) und verschlüsseln sie erst danach (Verfügbarkeitsverlust).',
          en: 'Double Extortion Ransomware exfiltrates data before encrypting, triggering GDPR 72h breach notification even if backups restore cleanly.',
        },
      },
      {
        heading: { de: 'Netz- & Infrastruktur-Angriffe: ARP-Spoofing & Ransomware-Killchain', en: 'Network & Enterprise Attacks: ARP Spoofing & Ransomware' },
        paragraphs: [
          {
            de: 'Weil ARP auf Layer 2 keine Authentifizierung prüft, kann ein Angreifer im selben VLAN behaupten, er sei das Standardgateway (Man-in-the-Middle). Gegenmaßnahmen: Dynamic ARP Inspection (DAI) + DHCP Snooping am Switch sowie konsequentes TLS!',
            en: 'Unauthenticated ARP enables LAN MITM; defeat it with switch DAI, DHCP Snooping, and TLS.',
          },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_sec_1',
        sentenceBefore: { de: 'Welches Cookie-Attribut verhindert, dass JavaScript bei einem XSS-Angriff das Session-Cookie auslesen kann?', en: 'Which cookie flag prevents JavaScript from reading a session cookie during an XSS attack?' },
        sentenceAfter: { de: '', en: '' },
        options: [{ de: 'HttpOnly', en: 'HttpOnly' }, { de: 'Expires', en: 'Expires' }, { de: 'Max-Age', en: 'Max-Age' }],
        correctIndex: 0,
        explanation: { de: 'HttpOnly blendet das Cookie komplett vor document.cookie aus!', en: 'HttpOnly hides cookies from document.cookie!' },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK zu Angriff & Abwehr fragt', en: 'IHK Security Defense Questions' },
      points: [
        { de: 'Für eine konkrete Sicherheitslücke (z. B. SQLi oder Ransomware) die exakte technische UND organisatorische Gegenmaßnahme nennen.', en: 'Naming precise technical AND organizational countermeasures.' },
        { de: 'Unterschied zwischen IDS (erkennt/alarmiert) und IPS (blockiert aktiv inline) abgrenzen.', en: 'Contrasting IDS (detect/alert) vs. IPS (block inline).' },
      ],
    },
    interactiveLab: {
      type: 'attack_defense_sim',
      preset: 'sqli',
      prompt: {
        de: 'Probiere alle 4 Angriffe (SQLi, ARP-Spoofing, XSS, Ransomware) erst „Ungeschützt“ aus und schalte dann „Abwehr AKTIV“ ein!',
        en: 'Run all 4 attacks in Vulnerable mode first, then toggle Defense ON to see exact technical mitigation!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Gegen SQL-Injection reicht es, das Wort DROP zu verbieten.“', en: '"Blocking the word DROP prevents SQL injection."' },
        rightUnderstanding: { de: 'Blacklists sind immer umgehbar (SELECT/UNION/Kommentare/Schreibweisen)! Nur Prepared Statements lösen das Problem an der Wurzel!', en: 'Blacklists are easily bypassed — only Prepared Statements fix SQLi at the root!' },
      },
    ],
    workedExample: {
      title: { de: 'Notfall-Checkliste nach Ransomware-Verdacht auf einem Client', en: 'Immediate Response Checklist for Suspected Ransomware' },
      steps: [
        { de: '1. Isolieren: Netzwerkkabel ziehen / WLAN trennen (NICHT sofort hart ausschalten, falls Forensik RAM braucht).', en: 'Isolate network immediately (unplug cable / disable Wi-Fi).' },
        { de: '2. Umfang prüfen: SIEM/Logs auf Ausbreitung prüfen, betroffene Konten/Kerberos-Tickets sperren.', en: 'Check SIEM/logs for lateral movement and reset credentials.' },
        { de: '3. Meldung & Restore: DSB prüfen (72h-Frist DSGVO) und saubere Neuinstallation + Restore aus Immutable Backup.', en: 'Assess 72h GDPR notification and restore cleanly from immutable backup.' },
      ],
      result: { de: 'Strukturiertes Incident-Response verhindert Panik und rettet das Firmennetz!', en: 'Structured incident response contains impact and enables clean recovery!' },
    },
    miniChecks: [
      {
        question: { de: 'Was ist die wirksamste technische Maßnahme gegen SQL-Injection?', en: 'What is the most effective defense against SQL Injection?' },
        options: [{ de: 'Prepared Statements (Parametrisierte Abfragen)', en: 'Prepared Statements (Parameterized Queries)' }, { de: 'RAID 5 auf dem Datenbankserver', en: 'RAID 5 on the DB server' }, { de: 'Größerer RAM', en: 'More RAM' }],
        correctIndex: 0,
        feedback: { de: 'Goldrichtig! Prepared Statements trennen SQL-Code strikt von Nutzereingaben.', en: 'Exact! Prepared statements separate SQL syntax from data.' },
      },
      {
        question: { de: 'Worin liegt der Hauptunterschied zwischen IDS und IPS?', en: 'What is the main difference between IDS and IPS?' },
        options: [{ de: 'IDS meldet Angriffe nur; IPS blockiert sie aktiv inline', en: 'IDS alerts passively; IPS actively blocks inline' }, { de: 'IDS ist für Windows, IPS für Linux', en: 'IDS is for Windows, IPS for Linux' }, { de: 'Es gibt keinen Unterschied', en: 'No difference' }],
        correctIndex: 0,
        feedback: { de: 'Genau! Detection (Erkennung) vs. Prevention (Verhinderung)!', en: 'Spot on! Detection vs. Prevention.' },
      },
    ],
    feynmanKeywords: ['Prepared Statements', 'HttpOnly', 'DAI', 'Immutable', 'IDS', 'IPS'],
    nextAction: { label: { de: 'M6 IT-Security im Quiz trainieren', en: 'Practice M6 Security Quiz' }, targetView: 'game-rapid-quiz' },
  },

  // 53: Software-Lizenzen, Urheberrecht & IT-Vertragsrecht (BGB)
  {
    id: 'les_exp_licenses_it_law',
    order: 53,
    stage: 'pruefung',
    lernfeld: 'lf12a',
    subject: 'bwl_wiso',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 8,
    title: {
      de: 'Software-Lizenzen (GPL/MIT/CAL), Urheberrecht & IT-Vertragsrecht (BGB)',
      en: 'Software Licenses (GPL/MIT/CAL), Copyright & German IT Contract Law',
    },
    subtitle: {
      de: 'Open-Source-Copyleft, Windows-Server-CALs, Mängelrüge nach HGB und Rechte bei Lieferverzug rechtssicher anwenden.',
      en: 'Navigate GPL copyleft, Windows Server CALs, B2B defect inspection (HGB), and delivery default.',
    },
    keyTakeaway: {
      de: 'GPL = strenges Copyleft (Weiterentwicklung muss wieder GPL sein) · MIT/Apache = permissiv (auch proprietär nutzbar) · B2B-Kauf (§ 377 HGB): unverzügliche Prüf- & Rügepflicht! · Mangel → zuerst Recht auf Nacherfüllung!',
      en: 'GPL = strong copyleft · MIT/Apache = permissive · B2B (§ 377 HGB) requires prompt inspection/notice · Defects start with right to cure (Nacherfüllung)!',
    },
    learningObjectives: [
      { de: 'Open-Source-Lizenzen (MIT/Apache vs. GPL) und kommerzielle Lizenzmodelle (User-/Device-CAL, Core, SaaS) abgrenzen', en: 'Compare MIT/Apache vs. GPL and commercial licensing (CAL, Core, SaaS)' },
      { de: 'Rechte bei Sachmangel (Nacherfüllung vor Rücktritt/Minderung) und Lieferverzug anwenden', en: 'Apply statutory defect remedies and delivery default rules' },
      { de: 'Die kaufmännische Untersuchungs- und Rügepflicht (§ 377 HGB) bei Hardware-Lieferungen anwenden', en: 'Apply B2B goods inspection rules (§ 377 HGB)' },
    ],
    everydayAnalogy: {
      title: { de: 'MIT vs. GPL wie ein kostenloses Rezept mit oder ohne „Weitergabe-Pflicht“', en: 'MIT vs. GPL Like a Free Recipe With or Without a Share-Alike Rule' },
      story: {
        de: 'Bei MIT/Apache schenkt dir der Koch ein Rezept — du darfst es verbessern und dein fertiges Gericht geheim verkaufen. Bei GPL schenkt er es dir unter einer Bedingung: Wenn du das Gericht weitergibst, MUSST du auch dein verbessertes Rezept wieder für alle offenlegen (Copyleft)!',
        en: 'MIT lets you sell a closed derivative; GPL requires sharing your modified source under the same open license (copyleft).',
      },
      mapping: [
        { everyday: { de: 'Frei nutzbar, nur Namen nennen', en: 'Free with attribution' }, itConcept: { de: 'MIT / Apache 2.0 / BSD (Permissiv)', en: 'MIT / Apache 2.0 (Permissive)' } },
        { everyday: { de: 'Weiterentwicklung muss offen bleiben', en: 'Derivatives must stay open' }, itConcept: { de: 'GNU GPL (Copyleft)', en: 'GNU GPL (Copyleft)' } },
        { everyday: { de: 'Eintrittskarte pro Nutzer/Gerät', en: 'Access ticket per user/device' }, itConcept: { de: 'User-CAL vs. Device-CAL', en: 'User CAL vs. Device CAL' } },
      ],
    },
    glossary: [
      { term: 'User-CAL vs. Device-CAL', simpleExplanation: { de: 'User-CAL lohnt sich, wenn 1 Mitarbeiter mehrere Geräte (PC + Laptop + Handy) nutzt; Device-CAL lohnt sich im Schichtbetrieb (3 Mitarbeiter teilen sich 1 PC!).', en: 'User CAL fits 1 user with many devices; Device CAL fits shift workers sharing 1 PC.' } },
      { term: 'Nacherfüllung (§ 439 BGB)', simpleExplanation: { de: 'Bei einem Sachmangel hat der Verkäufer grundsätzlich ZUERST das Recht auf Reparatur oder Ersatzlieferung (2 Versuche), bevor Rücktritt oder Minderung greift!', en: 'Primary remedy for defective goods: repair or replacement before refund/price reduction.' } },
      { term: '§ 377 HGB (Rügepflicht)', simpleExplanation: { de: 'Beim B2B-Handelskauf müssen IT-Lieferungen unverzüglich geprüft und offene Mängel sofort gerügt werden — sonst gilt die Ware als genehmigt!', en: 'B2B buyers must inspect deliveries promptly and report obvious defects immediately.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Lizenz-Fallen im Unternehmensalltag (AP2-Klassiker)', en: 'Enterprise Licensing Pitfalls (AP2 Classic)' },
        paragraphs: [
          {
            de: 'Windows Server wird heute nach physischen CPU-Kernen (Core-Lizenzen, mind. 16 Cores pro Server) PLUS Zugriffslizenzen (CALs) lizenziert. Im 3-Schicht-Betrieb einer Lagerhalle mit 30 Mitarbeitern an 10 Terminals sind 10 Device-CALs dreimal günstiger als 30 User-CALs!',
            en: 'Windows Server requires core licenses plus CALs. For 30 shift workers sharing 10 terminals, 10 Device CALs beat 30 User CALs!',
          },
          {
            de: 'Im deutschen Urheberrecht (UrhG) entsteht der Schutz automatisch mit der Erstellung des Programms — ohne Anmeldung. Das Urheberrecht selbst ist unübertragbar; verkauft werden lediglich Nutzungsrechte (einfach oder ausschließlich).',
            en: 'Copyright arises automatically upon creation and cannot be transferred — only usage rights (non-exclusive/exclusive) are licensed.',
          },
        ],
        formulaOrCommand: '3-Schicht-Betrieb (viele User, wenige PCs) → Device-CAL  |  1 User mit PC+Laptop+Handy → User-CAL',
        deepDive: {
          de: 'IHK-Prüfungstiefe Lieferverzug: Ist ein fixer Kalendertag vereinbart („Lieferung am 15.05.“), tritt Verzug ohne Mahnung sofort ein. Bei offenen Terminen ist eine Mahnung nötig; für Rücktritt oder Schadensersatz statt Leistung braucht es i. d. R. eine angemessene Nachfrist!',
          en: 'Delivery default: calendar-dated deadlines trigger default automatically; otherwise set a reminder + reasonable grace period before rescission.',
        },
      },
      {
        heading: { de: 'Schlechtleistung (Sachmangel) im B2B-Einkauf', en: 'Defective Hardware in B2B Purchasing' },
        paragraphs: [
          {
            de: 'Kommen 10 neue Switches mit eingedrücktem Gehäuse an, gilt im B2B-Geschäft (beide Kaufleute) § 377 HGB: Sofort kontrollieren und schriftlich rügen! Primäres Recht ist die Nacherfüllung (Nachbesserung oder Ersatzlieferung). Erst wenn diese 2× scheitert oder verweigert wird, darfst du zurücktreten, den Preis mindern oder Schadensersatz fordern.',
            en: 'Under § 377 HGB, inspect B2B shipments immediately and report defects. Cure (repair/replacement) comes first; rescission or price reduction follows if cure fails.',
          },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_law_1',
        sentenceBefore: { de: 'In einer Fabrik teilen sich 60 Schichtarbeiter 15 fest installierte PCs. Welche Windows-Server-Zugriffslizenz ist wirtschaftlicher?', en: 'In a factory, 60 shift workers share 15 fixed PCs. Which Windows Server CAL is more cost-effective?' },
        sentenceAfter: { de: '', en: '' },
        options: [{ de: '15 Device-CALs', en: '15 Device CALs' }, { de: '60 User-CALs', en: '60 User CALs' }, { de: '60 Core-Lizenzen', en: '60 Core Licenses' }],
        correctIndex: 0,
        explanation: { de: '15 Geräte sind deutlich günstiger als 60 Benutzer → Device-CAL!', en: '15 devices cost far less than 60 users → Device CALs!' },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK zu Recht & Lizenzen fragt', en: 'IHK Law & Licensing Questions' },
      points: [
        { de: 'Begründen, warum eine Firma bei einem proprietären Verkaufsprodukt vorsichtig mit GPL-Code sein muss (Copyleft!).', en: 'Why proprietary software must avoid embedding GPL copyleft code.' },
        { de: 'Unterschied vorrangige Rechte (Nacherfüllung) vs. nachrangige Rechte (Rücktritt, Minderung) bei Hardware-Defekten.', en: 'Primary (cure) vs. secondary (rescission/reduction) defect rights.' },
      ],
    },
    interactiveLab: {
      type: 'biz_psych_coach',
      preset: 'nwa',
      prompt: {
        de: 'Nutze die Entscheidungsmatrix, um Lizenzkosten (Open Source vs. Kommerziell) gegen Support-SLA abzuwägen!',
        en: 'Use the weighted decision coach to compare Open Source vs. Commercial license cost and SLA!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Bei einem defekten Server kann ich sofort vom Vertrag zurücktreten und mein Geld verlangen.“', en: '"If a new server is defective, I can demand an immediate refund right away."' },
        rightUnderstanding: { de: 'Nein! Nach deutschem BGB gilt Vorrang der Nacherfüllung — der Lieferant darf zuerst reparieren oder ein Ersatzgerät liefern!', en: 'Under German BGB, the seller gets the right to cure (repair/replace) first!' },
      },
    ],
    workedExample: {
      title: { de: 'Lizenz-Entscheidung für ein gemischtes Unternehmen', en: 'Choosing CALs for a Hybrid Company' },
      steps: [
        { de: 'Büro (40 Mitarbeiter mit je Laptop + Handy + PC): 40 User-CALs (statt 120 Device-CALs!).', en: 'Office (40 staff × 3 devices): 40 User CALs.' },
        { de: 'Lager (30 Schichtarbeiter an 10 Terminals): 10 Device-CALs (statt 30 User-CALs!).', en: 'Warehouse (30 shift workers on 10 terminals): 10 Device CALs.' },
      ],
      result: { de: 'Kombination aus 40 User-CALs + 10 Device-CALs spart 100 Lizenzen!', en: 'Combining 40 User + 10 Device CALs saves 100 licenses!' },
    },
    miniChecks: [
      {
        question: { de: 'Was kennzeichnet das „Copyleft“-Prinzip der GNU GPL?', en: 'What defines the GNU GPL "Copyleft" principle?' },
        options: [{ de: 'Abgeleitete veröffentlichte Software muss wieder unter derselben offenen Lizenz stehen', en: 'Distributed derivative works must stay under the same open license' }, { de: 'Die Software darf nicht kostenlos sein', en: 'Software cannot be free' }, { de: 'Der Quellcode bleibt geheim', en: 'Source code stays secret' }],
        correctIndex: 0,
        feedback: { de: 'Exakt! Copyleft sorgt dafür, dass freie Software frei bleibt.', en: 'Correct! Copyleft preserves source openness.' },
      },
      {
        question: { de: 'Was verlangt § 377 HGB beim B2B-Kauf von IT-Hardware?', en: 'What does § 377 HGB require in B2B hardware purchases?' },
        options: [{ de: 'Unverzügliche Prüfung der Lieferung und sofortige Mängelrüge', en: 'Prompt inspection and immediate defect notification' }, { de: '5 Jahre Herstellergarantie', en: '5-year manufacturer warranty' }, { de: 'Zahlung in bar', en: 'Cash payment' }],
        correctIndex: 0,
        feedback: { de: 'Genau! Wer im B2B-Handelskauf zu spät rügt, verliert seine Mängelrechte!', en: 'Correct! Late notice waives obvious defect claims in B2B.' },
      },
    ],
    feynmanKeywords: ['GPL', 'Copyleft', 'Device-CAL', 'Nacherfüllung', 'HGB'],
    nextAction: { label: { de: 'M8 WiSo & Recht im Quiz', en: 'Drill M8 WiSo & Law' }, targetView: 'game-rapid-quiz' },
  },

  // 54: IT-Wirtschaftlichkeit & Kennzahlen (Break-Even, Amortisation, TCO, MTBF/SLA)
  {
    id: 'les_exp_it_economics_kpi',
    order: 54,
    stage: 'pruefung',
    lernfeld: 'lf12a',
    subject: 'bwl_wiso',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'calculation',
    estimatedMinutes: 9,
    title: {
      de: 'IT-Wirtschaftlichkeit & Kennzahlen: Break-Even, Amortisation, TCO & MTBF/SLA',
      en: 'IT Economics & KPIs: Break-Even, Payback, TCO, CapEx/OpEx & MTBF/SLA',
    },
    subtitle: {
      de: 'Alle Pflicht-Rechnungen für AP2 und den Wirtschaftlichkeits-Teil deiner 50-%-Projektdokumentation!',
      en: 'Every business calculation you need for AP2 and the ROI section of your 50% capstone project.',
    },
    keyTakeaway: {
      de: 'Amortisationsdauer = Investition ÷ jährliche Einsparung · Make-or-Buy Break-Even: K_fix1 + k_var1·x = K_fix2 + k_var2·x · Verfügbarkeit = MTBF ÷ (MTBF + MTTR)!',
      en: 'Payback = Investment ÷ Annual Savings · Break-Even sets total costs equal · Availability = MTBF ÷ (MTBF + MTTR)!',
    },
    learningObjectives: [
      { de: 'Amortisationsdauer und ROI für das IHK-Abschlussprojekt sicher berechnen', en: 'Calculate payback period and ROI for the IHK capstone project' },
      { de: 'Make-or-Buy (On-Prem CapEx vs. Cloud OpEx) inkl. Break-Even-Punkt vergleichen', en: 'Compare On-Prem (CapEx) vs. Cloud (OpEx) using Break-Even' },
      { de: 'Verfügbarkeit aus MTBF und MTTR berechnen', en: 'Calculate system availability from MTBF and MTTR' },
    ],
    everydayAnalogy: {
      title: { de: 'CapEx vs. OpEx wie Auto kaufen vs. Auto leasen', en: 'CapEx vs. OpEx Like Buying vs. Leasing a Car' },
      story: {
        de: 'Kaufst du einen eigenen Server (CapEx), zahlst du am Anfang einen großen Betrag, danach nur kleine monatliche Betriebskosten. Mietest du Cloud-Server (OpEx), startest du mit 0 € Investition, zahlst aber jeden Monat Miete — der Break-Even zeigt exakt den Monat, ab dem der Kauf günstiger wird!',
        en: 'Buying (CapEx) costs more upfront with lower monthly fees; Cloud (OpEx) starts at €0 upfront with steady monthly cost. Break-Even reveals the exact crossover month!',
      },
      mapping: [
        { everyday: { de: 'Einmaliger Kaufpreis', en: 'Upfront purchase' }, itConcept: { de: 'CapEx (Investitionskosten)', en: 'CapEx (Capital Expenditure)' } },
        { everyday: { de: 'Monatliche Miete / Abo', en: 'Monthly subscription' }, itConcept: { de: 'OpEx (laufende Betriebskosten)', en: 'OpEx (Operating Expenditure)' } },
        { everyday: { de: 'Wann hat es sich bezahlt gemacht?', en: 'When does it pay back?' }, itConcept: { de: 'Amortisationsdauer (Payback)', en: 'Payback Period' } },
      ],
    },
    glossary: [
      { term: 'MTBF & MTTR', simpleExplanation: { de: 'MTBF (Mean Time Between Failures) = durchschnittliche Laufzeit bis zum Ausfall. MTTR (Mean Time To Repair) = durchschnittliche Reparaturzeit.', en: 'MTBF = average uptime between failures; MTTR = average repair time.' } },
      { term: 'Break-Even-Point', simpleExplanation: { de: 'Schnittpunkt zweier Kostenkurven (z. B. On-Prem vs. Cloud): Ab genau dieser Laufzeit oder Stückzahl ist Variante A günstiger als Variante B.', en: 'Exact point where two cost options become equal.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Amortisation & Break-Even für dein 50-%-Projekt', en: 'Payback & Break-Even for Your 50% Capstone' },
        paragraphs: [
          {
            de: 'In jeder IHK-Projektdokumentation fragen Prüfer: „Lohnt sich dein Projekt finanziell?“ Rechne einfach deine Projektkosten (40 h × interner Stundensatz + Hardware) gegen die jährliche Einsparung (z. B. gesparte Lizenzkosten oder eingesparte Admin-Stunden).',
            en: 'Compare total project cost (40h internal labor + hardware) against annual savings to prove business value cleanly.',
          },
          {
            de: 'Bei Make-or-Buy (z. B. eigener Server 6.000 € + 100 €/Monat Strom vs. Cloud 350 €/Monat) setzt du beide Gleichungen gleich: 6.000 + 100·m = 350·m → 6.000 = 250·m → m = 24 Monate! Ab dem 25. Monat spart der eigene Server Geld.',
            en: 'Set On-Prem (6000 + 100m) equal to Cloud (350m) → 250m = 6000 → Break-Even at 24 months!',
          },
        ],
        formulaOrCommand: 'Amortisation = Investition / Einsparung_Jahr  |  Verfügbarkeit V = MTBF / (MTBF + MTTR)',
        deepDive: {
          de: 'Prüfer-Pluspunkt: Wenn zwei Systeme in Reihe geschaltet sind (beide müssen laufen), multiplizieren sich ihre Verfügbarkeiten (V_ges = V1 × V2 — sinkt!). Bei paralleler Redundanz (HA-Cluster) gilt: V_ges = 1 − (1 − V1)·(1 − V2) — steigt massiv!',
          en: 'Series availability multiplies (V1×V2 drops); parallel HA redundancy computes 1 − (1−V1)(1−V2) (rises dramatically!).',
        },
      },
      {
        heading: { de: 'TCO (Total Cost of Ownership) statt Blindflug beim Kaufpreis', en: 'TCO Over Sticker Price' },
        paragraphs: [
          {
            de: 'Ein billiger Server für 1.500 €, der 400 W frisst und keine Vor-Ort-Wartung hat, ist über 5 Jahre oft deutlich teurer als ein effizienter 2.200-€-Server mit 150 W! TCO zählt IMMER Anschaffung + Strom + Kühlung + Lizenzen + Wartung + Schulung zusammen.',
            en: 'TCO adds hardware, electricity, cooling, licenses, support, and training over the full 3–5 year lifecycle.',
          },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_eco_1',
        sentenceBefore: { de: 'Die Formel zur Berechnung der technischen Verfügbarkeit aus MTBF und MTTR lautet', en: 'The formula for availability from MTBF and MTTR is' },
        sentenceAfter: { de: '.', en: '.' },
        options: [{ de: 'MTBF ÷ (MTBF + MTTR)', en: 'MTBF ÷ (MTBF + MTTR)' }, { de: 'MTTR ÷ MTBF', en: 'MTTR ÷ MTBF' }, { de: 'MTBF × MTTR', en: 'MTBF × MTTR' }],
        correctIndex: 0,
        explanation: { de: 'Verfügbarkeit = Betriebszeit geteilt durch Gesamtzeit (Betriebszeit + Reparaturzeit)!', en: 'Availability = uptime divided by total time (uptime + downtime)!' },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK zu Wirtschaftlichkeit fragt', en: 'IHK Economics Exam Focus' },
      points: [
        { de: 'Break-Even zwischen Cloud-Abo (OpEx) und On-Prem-Kauf (CapEx) in Monaten berechnen.', en: 'Computing Cloud vs. On-Prem break-even in months.' },
        { de: 'Amortisationsdauer im Fachgespräch frei vorrechnen können!', en: 'Explaining your project payback period aloud during the oral defense!' },
      ],
    },
    interactiveLab: {
      type: 'biz_psych_coach',
      preset: 'nwa',
      prompt: {
        de: 'Gewichte im Entscheidungs-Labor Kosten (TCO) vs. Verfügbarkeit (MTBF/HA) und sieh, wie deine Nutzwertanalyse reagiert!',
        en: 'Adjust Cost (TCO) vs. Availability weighting in the decision lab!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Bei meinem 40-Stunden-Abschlussprojekt sind nur Hardwarekosten echte Kosten — meine eigene Arbeitszeit kostet ja nichts.“', en: '"My 40 project hours are free; only hardware counts."' },
        rightUnderstanding: { de: 'Ganz wichtiger Punktabzug-Klassiker! Auch interne Azubi-/Admin-Stunden MÜSSEN mit dem betrieblichen Stundensatz (z. B. 45–80 €/h) in die Projektkosten eingerechnet werden!', en: 'Always include internal labor hours × company hourly rate in your project cost calculation!' },
      },
    ],
    workedExample: {
      title: { de: 'Amortisation einer neuen Open-Source-Firewall (Investition: 4.800 €)', en: 'Payback of a New Firewall Project (€4,800 Investment)' },
      steps: [
        { de: 'Projektkosten: 40 h × 60 €/h = 2.400 € + Hardware 2.400 € = 4.800 € gesamt.', en: 'Labor 40h×€60 (€2,400) + Hardware (€2,400) = €4,800.' },
        { de: 'Bisherige Lizenzkosten der alten Firewall: 3.200 €/Jahr (fallen weg!).', en: 'Saved old license fees: €3,200/year.' },
        { de: 'Amortisation = 4.800 € ÷ 3.200 €/Jahr = 1,5 Jahre (18 Monate).', en: 'Payback = €4,800 ÷ €3,200 = 1.5 years (18 months).' },
      ],
      result: { de: 'Das Projekt amortisiert sich nach nur 18 Monaten — ein Spitzen-Argument fürs Fachgespräch!', en: 'Pays back in just 18 months — a winning argument for your oral defense!' },
    },
    miniChecks: [
      {
        question: { de: 'On-Prem kostet 6.000 € einmalig + 100 €/Monat. Cloud kostet 350 €/Monat (0 € Start). Nach wie vielen Monaten sind beide exakt gleich teuer?', en: 'On-Prem costs €6,000 + €100/mo; Cloud costs €350/mo. After how many months do they break even?' },
        options: [{ de: '12 Monate', en: '12 months' }, { de: '24 Monate', en: '24 months' }, { de: '60 Monate', en: '60 months' }],
        correctIndex: 1,
        feedback: { de: 'Perfekt! Ersparnis pro Monat = 250 € → 6.000 ÷ 250 = 24 Monate!', en: 'Exact! €250/mo difference → €6,000 ÷ €250 = 24 months!' },
      },
      {
        question: { de: 'Ein Server hat MTBF = 990 h und MTTR = 10 h. Wie hoch ist seine Verfügbarkeit?', en: 'A server has MTBF = 990h and MTTR = 10h. What is its availability?' },
        options: [{ de: '99,0 %', en: '99.0%' }, { de: '90,0 %', en: '90.0%' }, { de: '99,9 %', en: '99.9%' }],
        correctIndex: 0,
        feedback: { de: 'Genau! 990 ÷ (990 + 10) = 990 ÷ 1000 = 0,99 = 99,0 %!', en: 'Spot on! 990 / 1000 = 99.0%!' },
      },
    ],
    feynmanKeywords: ['Break-Even', 'Amortisation', 'CapEx', 'OpEx', 'MTBF', 'TCO'],
    nextAction: { label: { de: 'Im IHK-Prüfungssimulator testen', en: 'Test in IHK Exam Simulator' }, targetView: 'game-exam-simulator' },
  },

  // 55: Umschulungs-Kompass (LF1–LF12) & Mündliche Fachgespräch-Rhetorik
  {
    id: 'les_exp_umschulung_rhetoric',
    order: 55,
    stage: 'pruefung',
    lernfeld: 'lf1',
    subject: 'lernpsychologie',
    moduleId: 'M8',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    estimatedMinutes: 8,
    title: {
      de: 'Umschulungs-Kompass (LF1–LF12) & Mündliche Fachgespräch-Rhetorik',
      en: 'Retraining Roadmap (LF1–LF12) & Oral Defense Rhetoric',
    },
    subtitle: {
      de: 'Dein 21-Monate-Fahrplan von Tag 1 bis zur IHK-Urkunde — plus Rhetorik-Techniken für schwierige Prüferfragen.',
      en: 'Your 21-month roadmap from day one to certification — plus calm rhetoric for tough examiner questions.',
    },
    keyTakeaway: {
      de: 'AP1 (LF1–LF6) zählt 20 %, AP2 schriftlich (LF7–LF12a + WiSo) zählt 30 %, und dein Projekt + Fachgespräch zählt 50 %! Im Fachgespräch gilt: Strukturiert antworten, ehrlich bei Lücken bleiben, laut mitdenken!',
      en: 'AP1 (LF1–LF6) = 20%, AP2 written (LF7–LF12a + WiSo) = 30%, Capstone + Oral Defense = 50%! Stay structured, honest, and think aloud during the oral exam!',
    },
    learningObjectives: [
      { de: 'Die zeitliche Gewichtung von AP1 (20 %), AP2 schriftlich (30 %) und Projekt/Fachgespräch (50 %) sicher überblicken', en: 'Understand AO-2020 weighting: AP1 20%, AP2 written 30%, Project 50%' },
      { de: 'Souveräne Antwort-Strukturen für kritische Prüferfragen („Warum nicht Alternative X?“) anwenden', en: 'Use structured response formulas for critical examiner questions' },
      { de: 'Typische Blackout-Situationen im Fachgespräch rhetorisch sicher abfangen', en: 'Recover gracefully from memory blanks in the oral defense' },
    ],
    everydayAnalogy: {
      title: { de: 'Das Fachgespräch wie ein kollegiales Fachgespräch unter Admins statt ein Verhör', en: 'Oral Defense Like a Peer Architecture Chat, Not an Interrogation' },
      story: {
        de: 'IHK-Prüfer sind selbst IT-Praktiker und wollen NICHT, dass du durchfällst! Sie wollen sehen, dass du dein Projekt wirklich selbst verstanden hast, Entscheidungen begründen kannst und bei einem Problem systematisch vorgehst — wie ein echter Kollege im IT-Team.',
        en: 'IHK examiners are fellow IT professionals checking that you truly understand your decisions and think systematically like a real sysadmin.',
      },
      mapping: [
        { everyday: { de: 'Klare 3-Satz-Antwort', en: 'Clear 3-sentence reply' }, itConcept: { de: 'Kernaussage → Begründung → Praxisbezug', en: 'Core Answer → Rationale → Example' } },
        { everyday: { de: 'Kurze Denkpause gewinnen', en: 'Buying calm thinking time' }, itConcept: { de: 'Frage kurz wiederholen / einordnen', en: 'Paraphrase the question aloud' } },
      ],
    },
    glossary: [
      { term: 'Gestreckte Abschlussprüfung (AO 2020)', simpleExplanation: { de: 'AP1 nach ca. der Hälfte (20 % der Endnote, kann nicht einzeln durchgefallen werden, zählt aber voll rein!) + AP2 am Ende (80 %, davon 50 % Projekt!).', en: 'Two-part IHK exam: AP1 (20%) mid-way + AP2 (80%, including 50% project).' } },
      { term: 'Sperrfach-Regel', simpleExplanation: { de: 'Im 50-%-Projektteil (Doku + Präsentation/Fachgespräch) MUSST du mindestens 50 Punkte erreichen — darunter ist nicht bestanden, ohne mündliche Nachprüfung!', en: 'You must score ≥50 points in the 50% project section to pass.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Der 21-Monate-Umschulungs-Kompass (LF1 bis LF12a)', en: 'The 21-Month Retraining Compass (LF1–LF12a)' },
        paragraphs: [
          {
            de: 'Monat 1–9 (LF1–LF6 → AP1): Sicheres Fundament in Hardware, Elektrotechnik, Office, OSI, IPv4, Linux, BWL & DSGVO aufbauen. Frühzeitig alte Rechenaufgaben (Bandbreite, Strom, Bezugskalkulation) trainieren!',
            en: 'Months 1–9 (LF1–LF6 → AP1): Build rock-solid foundations in hardware, power math, OSI, IPv4, Linux, business, and GDPR.',
          },
          {
            de: 'Monat 10–15 (LF7–LF11a → FISI-Tiefe): VLSM, IPv6, VLAN/Routing, Windows Server/AD, Virtualisierung, Storage/SAN, Firewalls/PKI & SQL meistern. Monat 16–21 (Praktikum + LF12a): Realistisches 40-h-Abschlussprojekt wählen, sauber dokumentieren und 15-Minuten-Vortrag 5× laut mit Stoppuhr üben!',
            en: 'Months 10–15 (LF7–LF11a): Master core FISI infrastructure. Months 16–21: Execute your 40h capstone, document cleanly, and rehearse your 15-min talk aloud!',
          },
        ],
        formulaOrCommand: 'AP1 (20 %) + AP2 Teil 1 (10 %) + AP2 Teil 2 (10 %) + WiSo (10 %) + Projekt (50 %) = 100 %',
        deepDive: {
          de: 'Rhetorik-Goldregel bei Blackout im Fachgespräch: Sag niemals panisch „Keine Ahnung!“. Sag stattdessen ruhig: „Der exakte RFC-Name fällt mir gerade nicht ein, aber das technische Prinzip dahinter ist…“ — Prüfer geben dafür fast immer volle oder Teilpunkte!',
          en: 'Never panic and say "No idea!" — explain the underlying technical principle calmly to earn strong partial or full credit.',
        },
      },
      {
        heading: { de: 'Die 4-Schritt-Formel für jede Prüferfrage', en: '4-Step Formula for Any Examiner Question' },
        paragraphs: [
          {
            de: '1) Ausreden lassen & 2 Sekunden atmen. 2) Klare direkte Antwort in Satz 1. 3) Technische oder wirtschaftliche Begründung („weil…“). 4) Optional Bezug zum eigenen Projekt herstellen. Vermeide ausschweifendes Raten — kurze, präzise Fachsätze wirken sofort souverän!',
            en: '1) Listen fully & breathe; 2) Direct answer first; 3) Technical/business reason; 4) Tie back to your project.',
          },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_rhet_1',
        sentenceBefore: { de: 'Wie viel Prozent der gesamten FISI-Abschlussnote (AO 2020) machen betriebliches Projekt, Dokumentation, Präsentation und Fachgespräch zusammen aus?', en: 'What percentage of the total AO-2020 FISI final grade does the capstone project + oral defense represent?' },
        sentenceAfter: { de: '', en: '' },
        options: [{ de: '50 %', en: '50%' }, { de: '20 %', en: '20%' }, { de: '10 %', en: '10%' }],
        correctIndex: 0,
        explanation: { de: 'Volle 50 % deiner Abschlussnote liegen im Projektteil — deshalb lohnt sich eine Top-Vorbereitung hier doppelt!', en: 'A full 50% of your final grade comes from the capstone + oral defense!' },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Häufigste Fragen im IHK-Fachgespräch', en: 'Most Common Oral Defense Questions' },
      points: [
        { de: '„Warum haben Sie sich für Produkt A statt Produkt B entschieden?“ (Nutzwertanalyse + TCO nennen!).', en: '"Why did you choose Product A over B?" (Cite weighted matrix + TCO!).' },
        { de: '„Was wäre passiert, wenn Ihre Lösung mitten im Betrieb ausfällt?“ (Backup, HA & Rollback-Plan parat haben!).', en: '"What if your solution fails in production?" (Have backup, HA & rollback ready!).' },
      ],
    },
    interactiveLab: {
      type: 'biz_psych_coach',
      preset: 'blackout',
      prompt: {
        de: 'Übe die 4-7-8-Atemtechnik im Anti-Blackout-Coach — perfekt für die 5 Minuten vor deiner mündlichen IHK-Prüfung!',
        en: 'Practice the 4-7-8 calm breathing cadence before your oral defense!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Wenn ich eine Detailfrage nicht weiß, rate ich einfach irgendwas Fachliches.“', en: '"If I don’t know a detail, I should bluff something technical."' },
        rightUnderstanding: { de: 'Prüfer merken Bluffen in 2 Sekunden! Ehrlichkeit + logisches Herleiten („Das habe ich nicht getestet, ich würde es über … prüfen“) wirkt 10× professioneller!', en: 'Examiners spot bluffing instantly — honest, logical troubleshooting earns far more respect and points!' },
      },
    ],
    workedExample: {
      title: { de: 'Prüfer fragt: „Warum haben Sie kein RAID 0 für den Datenbankserver genommen?“', en: 'Examiner: "Why not RAID 0 for the DB server?"' },
      steps: [
        { de: 'Satz 1 (Kernaussage): „Weil RAID 0 keinerlei Redundanz bietet.“', en: 'Core answer: "Because RAID 0 offers zero redundancy."' },
        { de: 'Satz 2 (Begründung): „Fällt eine einzige SSD aus, sind alle Kundendaten sofort verloren.“', en: 'Rationale: "A single failed drive destroys all data."' },
        { de: 'Satz 3 (Projektbezug): „Deshalb habe ich RAID 10 gewählt — hohe IOPS plus Ausfallsicherheit.“', en: 'Project link: "That is why I chose RAID 10 for both IOPS and resilience."' },
      ],
      result: { de: 'Knapp, fachlich unangreifbar, volle Punktzahl!', en: 'Crisp, technically airtight, full marks!' },
    },
    miniChecks: [
      {
        question: { de: 'Welche Mindestpunktzahl musst du im 50-%-Projektteil zwingend erreichen, um die FISI-Prüfung zu bestehen?', en: 'What minimum score is mandatory in the 50% project section to pass?' },
        options: [{ de: '30 Punkte', en: '30 points' }, { de: '50 Punkte (Sperrfach)', en: '50 points (blocking requirement)' }, { de: '75 Punkte', en: '75 points' }],
        correctIndex: 1,
        feedback: { de: 'Genau! Unter 50 Punkten im Projektteil gilt die Prüfung als nicht bestanden.', en: 'Correct! Below 50 points in the project section fails the exam.' },
      },
      {
        question: { de: 'Wie reagierst du am professionellsten, wenn dir im Fachgespräch ein Detailbegriff kurz nicht einfällt?', en: 'What is the most professional response if a specific term slips your mind?' },
        options: [{ de: 'Ehrlich sagen und stattdessen den technischen Ablauf / Lösungsweg ruhig herleiten', en: 'Be honest and calmly walk through the underlying technical principle' }, { de: 'Sofort abbrechen', en: 'Stop the exam' }, { de: 'Einen Fachbegriff erfinden', en: 'Invent a fake term' }],
        correctIndex: 0,
        feedback: { de: 'Souverän gelöst! Genau so reagieren echte Systemintegratoren.', en: 'Composed and professional!' },
      },
    ],
    feynmanKeywords: ['50 %', 'AP1', 'AP2', 'Sperrfach', 'Nutzwertanalyse', 'Rollback'],
    nextAction: { label: { de: 'Im IHK-Prüfungssimulator testen', en: 'Test in IHK Exam Simulator' }, targetView: 'game-exam-simulator' },
  },
];
