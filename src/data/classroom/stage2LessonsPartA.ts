import type { ClassroomLesson } from '../../types/classroom';

export const STAGE_2_LESSONS_A: ClassroomLesson[] = [
  // =========================================================================
  // 23. CIDR, Subnetting & VLSM-Meisterklasse (LEGACY ID: les_m1_vlsm_ipv6)
  // =========================================================================
  {
    id: 'les_m1_vlsm_ipv6',
    order: 23,
    stage: 'ap2',
    subject: 'netzwerk',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'calculation',
    estimatedMinutes: 16,
    title: {
      de: 'CIDR, Subnetting & VLSM-Meisterklasse',
      en: 'CIDR, Subnetting & VLSM Mastery',
    },
    subtitle: {
      de: 'IPv4-Netze mit der 32-Bit-Grenze zuschneiden, Host-Größen berechnen und VLSM-Pläne fehlerfrei erstellen',
      en: 'Carve IPv4 networks along the 32-bit boundary, compute host sizes, and build VLSM plans cleanly',
    },
    keyTakeaway: {
      de: 'Immer 2^(32 − Präfix) − 2 nutzbare Hosts! Bei VLSM zuerst das GRÖSSTE Teilnetz vergeben — niemals überlappen.',
      en: 'Always 2^(32 − prefix) − 2 usable hosts! In VLSM, allocate the LARGEST subnet first — never overlap.',
    },
    everydayAnalogy: {
      title: {
        de: 'Einen großen Kuchen gerecht nach Hunger schneiden',
        en: 'Slicing a large cake fairly according to appetite',
      },
      story: {
        de: 'Stell dir vor, du hast eine 256-Stück-Torte (ein /24-Netz) für vier Abteilungen: Vertrieb braucht 100 Stücke, Technik 50, Verwaltung 20 und der Router-Link nur 2. Wenn du vier gleich große Viertel schneidest (je 64 Stücke), reicht es für den Vertrieb nicht, während der Router 62 Stücke verschwendet. Mit VLSM schneidest du jedes Stück in der kleinstmöglichen Zweierpotenz — immer zuerst für die hungrigste Gruppe!',
        en: 'Imagine a 256-slice cake (a /24 network) for four departments: Sales needs 100 slices, Tech 50, Admin 20, and a router link just 2. Cutting four equal quarters (64 each) starves Sales while the router wastes 62 slices. With VLSM, you cut the smallest power-of-two slice for each group — always largest first!',
      },
      mapping: [
        { everyday: { de: 'Gesamte 256-Stück-Torte', en: 'Whole 256-slice cake' }, itConcept: { de: 'Basisnetz 192.168.10.0/24 (256 Adressen)', en: 'Base network 192.168.10.0/24 (256 addresses)' } },
        { everyday: { de: 'Tortenrand links & rechts', en: 'Left & right cake edges' }, itConcept: { de: 'Netz-ID (erste IP) & Broadcast (letzte IP)', en: 'Network ID (first IP) & Broadcast (last IP)' } },
        { everyday: { de: 'Kleinste passende Zweierpotenz', en: 'Smallest fitting power of two' }, itConcept: { de: 'Blockgröße 2^Hostbits ≥ Bedarf + 2', en: 'Block size 2^hostBits ≥ needed + 2' } },
        { everyday: { de: 'Größte Gruppe zuerst bedienen', en: 'Serve the biggest group first' }, itConcept: { de: 'VLSM-Sortierung absteigend nach Hosts', en: 'VLSM sorting descending by hosts' } },
      ],
    },
    glossary: [
      { term: 'CIDR (/24 bis /30)', simpleExplanation: { de: 'Anzahl der führenden Einsen in der Subnetzmaske (Netzanteil).', en: 'Count of leading ones in the subnet mask (network portion).' } },
      { term: 'Magic Number (Sprungweite)', simpleExplanation: { de: '256 minus das interessante Masken-Oktett = Abstand zwischen Teilnetzen.', en: '256 minus the interesting mask octet = step size between subnets.' } },
      { term: 'VLSM', simpleExplanation: { de: 'Variable Length Subnet Masking: unterschiedlich große Teilnetze im selben Adressraum.', en: 'Variable Length Subnet Masking: differently sized subnets in the same space.' } },
      { term: 'Point-to-Point (/30)', simpleExplanation: { de: 'Kleinstes klassisches Router-Transfernetz: /30 hat 4 Adressen (2 nutzbare Hosts).', en: 'Smallest classic router transfer net: /30 has 4 addresses (2 usable hosts).' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die 32-Bit-Grenze zwischen Netz und Host', en: 'The 32-Bit Boundary Between Network and Host' },
        paragraphs: [
          {
            de: 'Jede IPv4-Adresse besteht aus 32 Bits (4 Oktette à 8 Bits). Das CIDR-Präfix /n gibt an, wie viele Bits links fest zum Netz gehören. Die übrigen h = 32 − n Bits rechts dürfen frei für Endgeräte (Hosts) vergeben werden.',
            en: 'Every IPv4 address has 32 bits (4 octets of 8 bits). The CIDR prefix /n specifies how many left bits identify the network. The remaining h = 32 − n right bits address individual hosts.',
          },
          {
            de: 'Pro Teilnetz sind immer genau zwei Adressen reserviert: die allererste (alle Host-Bits = 0) ist die Netz-ID, die allerletzte (alle Host-Bits = 1) ist die Broadcast-Adresse. Deshalb gilt: Nutzbare Hosts = 2^h − 2.',
            en: 'Two addresses per subnet are always reserved: the very first (all host bits = 0) is the Network ID, and the very last (all host bits = 1) is the Broadcast address. Thus Usable Hosts = 2^h − 2.',
          },
        ],
        formulaOrCommand: 'Host-Bits h = 32 - CIDR  |  Blockgröße = 2^h  |  Nutzbare Hosts = 2^h - 2  |  Sprungweite = 256 - Oktett',
      },
      {
        heading: { de: 'Das 4-Schritte-Rezept für VLSM in der IHK-Prüfung', en: 'The 4-Step VLSM Recipe for the IHK Exam' },
        paragraphs: [
          {
            de: 'In fast jeder AP2-Prüfung wartet eine VLSM-Tabelle: Basisnetz vorgegeben, drei bis fünf Abteilungen mit Host-Anforderungen. Wer streng nach diesem Algorithmus rechnet, holt sichere volle Punktzahl:',
            en: 'Almost every AP2 exam includes a VLSM table with a base network and 3–5 departments. Follow this strict algorithm for guaranteed full points:',
          },
        ],
        bulletPoints: [
          { de: '1. Abteilungen absteigend nach Host-Bedarf sortieren (größtes Netz zuerst!).', en: '1. Sort departments descending by host count (largest first!).' },
          { de: '2. Für jedes Netz kleinstes h suchen, sodass 2^h − 2 ≥ Bedarf (inkl. Router-Gateway, falls angegeben!).', en: '2. Find smallest h where 2^h − 2 ≥ required (include router gateway if stated!).' },
          { de: '3. Netz-ID = Startadresse; Broadcast = Netz-ID + Blockgröße − 1; Nutzbereich = Netz-ID + 1 bis Broadcast − 1.', en: '3. Net ID = start; Broadcast = Net ID + block − 1; Usable = Net ID + 1 to Broadcast − 1.' },
          { de: '4. Nächstes Netz startet exakt bei (alter Broadcast + 1) — sauber ausgerichtet an der Blockgröße!', en: '4. Next subnet starts at (old Broadcast + 1) — aligned cleanly to its block size!' },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK beim Subnetting besonders gern prüft', en: 'What the IHK Loves Testing in Subnetting' },
      points: [
        { de: '„Inklusive Default-Gateway“ oder „Reserve von 20 %“: Immer vorher zum Host-Bedarf addieren, bevor du die Zweierpotenz wählst!', en: '"Including default gateway" or "20% growth reserve": always add before choosing the power of two!' },
        { de: 'Netz-Zugehörigkeit: Liegen 172.16.19.200/22 und 172.16.20.5/22 im selben Netz? Sprungweite im 3. Oktett = 256 − 252 = 4 → Netz 172.16.16.0 bis 172.16.19.255 → NEIN, verschiedene Netze!', en: 'Same-subnet check: Are 172.16.19.200/22 and 172.16.20.5/22 in the same subnet? Step in 3rd octet = 4 → 172.16.16.0–172.16.19.255 → NO!' },
        { de: 'Ausrichtung (Alignment): Ein /26 (Block 64) darf im letzten Oktett NUR bei .0, .64, .128 oder .192 starten — niemals bei .32!', en: 'Alignment: A /26 (block 64) may ONLY start at .0, .64, .128, or .192 — never at .32!' },
      ],
    },
    interactiveLab: {
      type: 'cidr_slider',
      preset: '26',
      prompt: {
        de: 'Ziehe den CIDR-Schieberegler von /24 bis /30 und beobachte in Echtzeit die 32-Bit-Grenze, die Subnetzmaske, nutzbare Hosts und wie das /24-Netz in Blöcke zerlegt wird!',
        en: 'Drag the CIDR slider from /24 to /30 and watch the 32-bit boundary, subnet mask, usable hosts, and /24 block subdivisions update live!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: 'Für 64 Clients reicht ein /26-Netz, weil 2^6 = 64 ist.', en: 'A /26 subnet fits 64 clients because 2^6 = 64.' },
        rightUnderstanding: { de: 'Falsch! Netz-ID und Broadcast gehen ab → 64 − 2 = nur 62 nutzbare Hosts. Für 64 Clients brauchst du zwingend ein /25 (126 Hosts)!', en: 'Wrong! Subtract Network ID and Broadcast → only 62 usable hosts. 64 clients strictly require a /25 (126 hosts)!' },
      },
      {
        wrongThought: { de: 'Bei VLSM kann ich einfach in der Reihenfolge der Aufgabenliste (erst 10, dann 100 Hosts) starten.', en: 'In VLSM I can allocate in prompt order (10 then 100 hosts).' },
        rightUnderstanding: { de: 'Das führt zu Alignment-Fehlern! Ein /25 darf nur bei .0 oder .128 beginnen. Deshalb IMMER das größte Teilnetz zuerst vergeben.', en: 'That breaks alignment! A /25 can only start at .0 or .128. ALWAYS allocate the largest subnet first.' },
      },
    ],
    workedExample: {
      title: { de: 'VLSM aus 192.168.50.0/24 für 100, 50 und 20 Hosts', en: 'VLSM from 192.168.50.0/24 for 100, 50, and 20 Hosts' },
      steps: [
        { de: '1. Größtes Netz (100 Hosts): 2^7 − 2 = 126 ≥ 100 → /25 (Block 128). Netz .0/25, Hosts .1–.126, Broadcast .127.', en: '1. Largest (100 hosts): /25 (block 128). Net .0/25, hosts .1–.126, broadcast .127.' },
        { de: '2. Zweites Netz (50 Hosts): 2^6 − 2 = 62 ≥ 50 → /26 (Block 64). Netz .128/26, Hosts .129–.190, Broadcast .191.', en: '2. Second (50 hosts): /26 (block 64). Net .128/26, hosts .129–.190, broadcast .191.' },
        { de: '3. Drittes Netz (20 Hosts): 2^5 − 2 = 30 ≥ 20 → /27 (Block 32). Netz .192/27, Hosts .193–.222, Broadcast .223.', en: '3. Third (20 hosts): /27 (block 32). Net .192/27, hosts .193–.222, broadcast .223.' },
      ],
      result: { de: 'Freie Reserve für später: 192.168.50.224/27 (.224 bis .255, 30 Hosts frei).', en: 'Free reserve remaining: 192.168.50.224/27 (.224 to .255, 30 hosts free).' },
    },
    miniChecks: [
      {
        question: { de: 'Wie viele nutzbare Host-Adressen bietet ein /27-Subnetz?', en: 'How many usable host addresses does a /27 subnet provide?' },
        options: [{ de: '32', en: '32' }, { de: '30', en: '30' }, { de: '62', en: '62' }, { de: '14', en: '14' }],
        correctIndex: 1,
        feedback: { de: 'Perfekt! 32 − 27 = 5 Host-Bits → 2^5 − 2 = 30 nutzbare Hosts.', en: 'Perfect! 32 − 27 = 5 host bits → 2^5 − 2 = 30 usable hosts.' },
      },
      {
        question: { de: 'Welche Subnetzmaske gehört zu /26?', en: 'Which subnet mask corresponds to /26?' },
        options: [{ de: '255.255.255.128', en: '255.255.255.128' }, { de: '255.255.255.192', en: '255.255.255.192' }, { de: '255.255.255.224', en: '255.255.255.224' }, { de: '255.255.255.240', en: '255.255.255.240' }],
        correctIndex: 1,
        feedback: { de: 'Genau! 2 Bits im letzten Oktett gesetzt: 128 + 64 = 192.', en: 'Right! 2 bits set in the last octet: 128 + 64 = 192.' },
      },
    ],
    nextAction: {
      label: { de: 'Subnetting im Rechen-Labor üben', en: 'Practice Subnetting in Calc Lab' },
      targetView: 'calc-lab',
    },
  },

  // =========================================================================
  // 24. IPv6 komplett & RFC 5952
  // =========================================================================
  {
    id: 'les_s2_ipv6_mastery',
    order: 24,
    stage: 'ap2',
    subject: 'netzwerk',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 13,
    title: {
      de: 'IPv6 komplett: Präfixe, SLAAC & RFC-5952-Kürzung',
      en: 'IPv6 Complete: Prefixes, SLAAC & RFC 5952 Shortening',
    },
    subtitle: {
      de: '128-Bit-Adressen sicher kürzen, Global Unicast von Link-Local unterscheiden und NDP statt ARP verstehen',
      en: 'Compress 128-bit addresses cleanly, tell Global Unicast from Link-Local, and grasp NDP vs. ARP',
    },
    keyTakeaway: {
      de: 'Führende Nullen in jedem 16-Bit-Block weglassen, die LÄNGSTE reine Null-Gruppe EINMAL durch :: ersetzen — kein Broadcast mehr, stattdessen Multicast (ff00::/8)!',
      en: 'Drop leading zeros in each 16-bit group, replace the LONGEST all-zero run ONCE with :: — no broadcast anymore, only Multicast (ff00::/8)!',
    },
    everydayAnalogy: {
      title: {
        de: 'Weltweite Hausnummern für jedes Sandkorn der Erde',
        en: 'Global street addresses for every grain of sand on Earth',
      },
      story: {
        de: 'IPv4 hat rund 4,3 Milliarden Adressen — zu wenig für 8 Milliarden Menschen mit Handy, Laptop und Smart-TV. Deshalb mussten wir Tricks wie NAT bauen. IPv6 hat 2^128 Adressen: Jedes Gerät bekommt wieder eine echte Adresse, und ein normales Heimnetz (/64) hat mehr Adressen als das gesamte alte IPv4-Internet zusammen.',
        en: 'IPv4 only has ~4.3 billion addresses — forcing NAT workarounds. IPv6 offers 2^128 addresses: every device gets its own real address, and a single /64 LAN holds more addresses than the entire IPv4 internet.',
      },
      mapping: [
        { everyday: { de: 'Postanschrift weltweit erreichbar', en: 'Worldwide postal address' }, itConcept: { de: 'Global Unicast (2000::/3)', en: 'Global Unicast (2000::/3)' } },
        { everyday: { de: 'Interne Firmen-Hauspost', en: 'Internal office mail' }, itConcept: { de: 'Unique Local ULA (fc00::/7, meist fd00::/8)', en: 'Unique Local ULA (fc00::/7, mostly fd00::/8)' } },
        { everyday: { de: 'Zuruf im selben Zimmer', en: 'Calling across the same room' }, itConcept: { de: 'Link-Local (fe80::/10, nicht routbar)', en: 'Link-Local (fe80::/10, non-routable)' } },
        { everyday: { de: 'Durchsage nur an eine Gruppe', en: 'Announcement to one group' }, itConcept: { de: 'Multicast (ff00::/8) — ersetzt Broadcast', en: 'Multicast (ff00::/8) — replaces Broadcast' } },
      ],
    },
    glossary: [
      { term: 'fe80::/10 (Link-Local)', simpleExplanation: { de: 'Hat jedes IPv6-Interface automatisch; gilt nur im lokalen Segment (nicht geroutet).', en: 'Auto-assigned on every IPv6 interface; valid only on the local link.' } },
      { term: 'SLAAC', simpleExplanation: { de: 'Stateless Address Autoconfiguration: Client baut IPv6 selbst aus Router-Advertisement (/64) + Interface-ID.', en: 'Client forms its own IPv6 from Router Advertisement (/64) + Interface ID.' } },
      { term: 'NDP (ICMPv6)', simpleExplanation: { de: 'Neighbor Discovery Protocol: ersetzt ARP, prüft doppelte Adressen (DAD) und findet Router.', en: 'Replaces ARP, runs Duplicate Address Detection (DAD), and discovers routers.' } },
      { term: '::1', simpleExplanation: { de: 'IPv6-Loopback-Adresse (entspricht 127.0.0.1 bei IPv4).', en: 'IPv6 loopback address (equivalent to IPv4 127.0.0.1).' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die zwei goldenen Kürzungsregeln (RFC 5952)', en: 'The Two Golden Compression Rules (RFC 5952)' },
        paragraphs: [
          {
            de: 'Eine vollständige IPv6-Adresse besteht aus 8 Hexadezimal-Blöcken à 16 Bits. Zwei feste Regeln machen sie kurz und eindeutig:',
            en: 'A full IPv6 address has 8 hexadecimal 16-bit blocks. Two strict rules shorten it unambiguously:',
          },
        ],
        bulletPoints: [
          { de: 'Regel 1 (Führende Nullen): Nullen LINKS im Block weglassen (0042 → 42, 0000 → 0). Nullen RECHTS bleiben immer (0420 → 420)!', en: 'Rule 1 (Leading zeros): Drop zeros on the LEFT of each block. Never drop trailing zeros!' },
          { de: 'Regel 2 (Doppel-Doppelpunkt ::): Die längste Kette aus ≥ 2 Null-Blöcken darf EINMAL durch :: ersetzt werden (bei Gleichstand links).', en: 'Rule 2 (Double colon ::): Replace the longest run of ≥ 2 zero blocks ONCE with :: (leftmost wins on tie).' },
        ],
        formulaOrCommand: '2001:0db8:0000:0000:0000:0000:0042:0001  ==>  2001:db8::42:1',
      },
      {
        heading: { de: 'Aufbau eines /64-Netzes & Privacy Extensions', en: 'Anatomy of a /64 Network & Privacy Extensions' },
        paragraphs: [
          {
            de: 'Standard-LANs sind bei IPv6 immer /64: Die ersten 48 Bits sind das globale Standort-Präfix, Bits 49–64 die Subnetz-ID (65.536 VLANs!), und die letzten 64 Bits die Interface-ID.',
            en: 'Standard IPv6 LANs are always /64: 48-bit site prefix, 16-bit subnet ID (65,536 subnets), and 64-bit Interface ID.',
          },
          {
            de: 'Statt EUI-64 (direkt aus der MAC-Adresse) nutzen moderne Clients heute wechselnde zufällige Interface-IDs (Privacy Extensions, RFC 8981), damit niemand Geräte weltweit tracken kann.',
            en: 'Instead of MAC-derived EUI-64, modern clients use randomized rotating Interface IDs (Privacy Extensions, RFC 8981) to prevent tracking.',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Lieblingsfragen zu IPv6', en: 'Favorite IHK Exam Questions on IPv6' },
      points: [
        { de: 'Präfixe auswendig: 2000::/3 = Global Unicast, fc00::/7 (fd00::/8) = ULA, fe80::/10 = Link-Local, ff00::/8 = Multicast, ::1 = Loopback.', en: 'Know prefixes cold: 2000::/3 Global Unicast, fc00::/7 ULA, fe80::/10 Link-Local, ff00::/8 Multicast, ::1 Loopback.' },
        { de: 'Warum darf :: nur EINMAL vorkommen? Sonst weiß man beim Rückrechnen auf 8 Blöcke nicht, wie viele Null-Blöcke an welcher Stelle fehlen!', en: 'Why only ONE ::? Otherwise expanding back to 8 blocks is ambiguous!' },
        { de: 'Migration: Dual-Stack (IPv4 + IPv6 parallel), Tunneling (6in4) und Translation (NAT64/DNS64).', en: 'Transition: Dual-Stack (parallel IPv4+IPv6), Tunneling (6in4), and Translation (NAT64/DNS64).' },
      ],
    },
    interactiveLab: {
      type: 'ipv6_compressor',
      prompt: {
        de: 'Teste die IPv6-Kürzungsmaschine: Wähle eine Beispiel-Adresse oder gib eine eigene 8-Block-IPv6 ein und prüfe Schritt für Schritt die RFC-5952-Kompression sowie die Adressklasse!',
        en: 'Try the IPv6 Compressor: pick a preset or enter an 8-block IPv6 address to inspect RFC 5952 compression step by step and identify the address scope!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '2001:0db8:0000:0000:0001:0000:0000:0005 kürzt man zu 2001:db8::1::5.', en: '2001:0db8:0000:0000:0001:0000:0000:0005 shortens to 2001:db8::1::5.' },
        rightUnderstanding: { de: 'Zwei :: sind ungültig! Bei zwei gleich langen Null-Ketten gewinnt nach RFC 5952 die linke: 2001:db8::1:0:0:5.', en: 'Two :: are illegal! On a tie, RFC 5952 compresses the leftmost run: 2001:db8::1:0:0:5.' },
      },
      {
        wrongThought: { de: 'IPv6 nutzt Broadcast-Pakete, um die MAC-Adresse des Gateways per ARP zu finden.', en: 'IPv6 uses Broadcast packets to find the gateway MAC via ARP.' },
        rightUnderstanding: { de: 'Bei IPv6 gibt es weder ARP noch Broadcast! Stattdessen erledigt NDP (ICMPv6) das über Multicast.', en: 'IPv6 has neither ARP nor Broadcast! NDP over ICMPv6 handles discovery via Multicast.' },
      },
    ],
    workedExample: {
      title: { de: 'Expandieren: fe80::a00:27ff:fe12:3456', en: 'Expanding: fe80::a00:27ff:fe12:3456' },
      steps: [
        { de: '1. Vorhandene Blöcke zählen: 1 links (fe80) + 4 rechts = 5 Blöcke.', en: '1. Count existing blocks: 1 left + 4 right = 5 blocks.' },
        { de: '2. Fehlende Blöcke für :: = 8 − 5 = 3 Blöcke à 0000.', en: '2. Missing zero blocks for :: = 8 − 5 = 3 blocks of 0000.' },
        { de: '3. Jeden Block vorne mit Nullen auf 4 Hex-Zeichen auffüllen (a00 → 0a00).', en: '3. Left-pad each block to 4 hex digits (a00 → 0a00).' },
      ],
      result: { de: 'Vollform: fe80:0000:0000:0000:0a00:27ff:fe12:3456 (Link-Local).', en: 'Full form: fe80:0000:0000:0000:0a00:27ff:fe12:3456 (Link-Local).' },
    },
    miniChecks: [
      {
        question: { de: 'Wofür steht das IPv6-Präfix fe80::/10?', en: 'What does the IPv6 prefix fe80::/10 represent?' },
        options: [{ de: 'Global Unicast', en: 'Global Unicast' }, { de: 'Link-Local (nur im eigenen Segment)', en: 'Link-Local (local link only)' }, { de: 'Multicast', en: 'Multicast' }, { de: 'Loopback', en: 'Loopback' }],
        correctIndex: 1,
        feedback: { de: 'Richtig! fe80::/10 ist die automatische Link-Local-Adresse jedes Interfaces.', en: 'Correct! fe80::/10 is every interface’s automatic Link-Local address.' },
      },
      {
        question: { de: 'Wie lautet die kürzeste RFC-5952-Schreibweise von 2001:0db8:0000:0000:0010:0000:0000:0000?', en: 'What is the shortest RFC 5952 form of 2001:0db8:0000:0000:0010:0000:0000:0000?' },
        options: [{ de: '2001:db8::10:0:0:0', en: '2001:db8::10:0:0:0' }, { de: '2001:db8:0:0:10::', en: '2001:db8:0:0:10::' }, { de: '2001:db8::1::', en: '2001:db8::1::' }, { de: '2001:db8:0:0:1::', en: '2001:db8:0:0:1::' }],
        correctIndex: 1,
        feedback: { de: 'Stark! Rechts stehen DREI Null-Blöcke (länger als links zwei) und 0010 bleibt 10!', en: 'Spot on! Three zero blocks on the right beat two on the left, and 0010 stays 10!' },
      },
    ],
    nextAction: {
      label: { de: 'Netzwerk-Quiz vertiefen', en: 'Practice Network Quiz' },
      targetView: 'game-rapid-quiz',
    },
  },

  // =========================================================================
  // 25. VLAN (802.1Q), STP, Routing & Enterprise-WLAN
  // =========================================================================
  {
    id: 'les_s2_vlan_routing_wlan',
    order: 25,
    stage: 'ap2',
    subject: 'netzwerk',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 14,
    title: {
      de: 'VLAN (802.1Q), STP, Routing & Enterprise-WLAN',
      en: 'VLAN (802.1Q), STP, Routing & Enterprise WLAN',
    },
    subtitle: {
      de: 'Broadcast-Domänen per VLAN trennen, Loops mit STP stoppen, Routen dynamisch lernen und WLAN mit 802.1X absichern',
      en: 'Segment broadcast domains with VLANs, stop loops with STP, route dynamically, and secure WLAN with 802.1X',
    },
    keyTakeaway: {
      de: 'Access-Port = 1 VLAN (untagged für Endgeräte), Trunk-Port = mehrere VLANs (802.1Q-Tag zwischen Switches). Kommunikation zwischen VLANs braucht zwingend Layer 3 (Router / L3-Switch)!',
      en: 'Access port = 1 VLAN (untagged for endpoints), Trunk port = multiple VLANs (802.1Q-tagged between switches). Inter-VLAN traffic strictly requires Layer 3!',
    },
    everydayAnalogy: {
      title: {
        de: 'Ein Bürogebäude mit getrennten Fluren und bunten Schlüsselkarten',
        en: 'An office building with separate hallways and color-coded badges',
      },
      story: {
        de: 'Statt für Gäste, Buchhaltung und VoIP drei getrennte Häuser zu bauen, nutzt du EIN Gebäude (einen Switch) mit farbigen Zugangskarten (VLAN-IDs). Wer durch den gemeinsamen Fahrstuhl zwischen Etagen fährt (Trunk-Kabel), trägt seine Karte sichtbar (802.1Q-Tag). Will jemand von der Buchhaltung in den Gästebereich wechseln, muss er erst an der Sicherheits-Pforte (Router / Firewall) vorbei.',
        en: 'Instead of three separate houses for Guests, Finance, and VoIP, you use ONE switch with color-coded badges (VLAN IDs). Riding the shared elevator between switches (Trunk) requires wearing your badge visibly (802.1Q tag). Crossing between zones passes the security desk (Router / Firewall).',
      },
      mapping: [
        { everyday: { de: 'Bürotür für genau eine Abteilung', en: 'Office door for one department' }, itConcept: { de: 'Access-Port (untagged, 1 VLAN)', en: 'Access port (untagged, 1 VLAN)' } },
        { everyday: { de: 'Gemeinsamer Fahrstuhl mit Badge', en: 'Shared elevator with visible badge' }, itConcept: { de: 'Trunk-Port (tagged nach IEEE 802.1Q, +4 Byte)', en: 'Trunk port (IEEE 802.1Q tagged, +4 bytes)' } },
        { everyday: { de: 'Kreisverkehr-Ampel gegen Dauerstau', en: 'Roundabout blocker against gridlock' }, itConcept: { de: 'Spanning Tree Protocol (STP / RSTP 802.1w)', en: 'Spanning Tree Protocol (STP / RSTP 802.1w)' } },
        { everyday: { de: 'Persönlicher Dienstausweis am WLAN-Tor', en: 'Personal badge at the Wi-Fi gate' }, itConcept: { de: 'WPA3-Enterprise + IEEE 802.1X + RADIUS', en: 'WPA3-Enterprise + IEEE 802.1X + RADIUS' } },
      ],
    },
    glossary: [
      { term: 'IEEE 802.1Q', simpleExplanation: { de: 'Standard für VLAN-Tagging: fügt 4 Bytes (inkl. 12-Bit VLAN-ID: 1–4094) in den Ethernet-Frame ein.', en: 'VLAN tagging standard inserting 4 bytes (12-bit VLAN ID 1–4094) into Ethernet frames.' } },
      { term: 'RSTP (802.1w)', simpleExplanation: { de: 'Rapid Spanning Tree: verhindert Layer-2-Broadcast-Stürme bei redundanten Switch-Verbindungen durch Blockieren eines Loop-Ports.', en: 'Prevents Layer-2 broadcast storms on redundant switch topologies by blocking loop ports.' } },
      { term: 'OSPF vs. BGP', simpleExplanation: { de: 'OSPF = internes Link-State-Routing (Kosten nach Bandbreite); BGP = externes Internet-Routing zwischen Autonomen Systemen.', en: 'OSPF = internal link-state routing; BGP = external internet routing between Autonomous Systems.' } },
      { term: 'IEEE 802.1X + RADIUS', simpleExplanation: { de: 'Port-basierte Authentifizierung: Jeder Nutzer meldet sich mit eigenem Konto/Zertifikat am RADIUS-Server an statt mit einem gemeinsamen PSK.', en: 'Port-based auth: each user/device authenticates individually against a RADIUS server instead of sharing one PSK.' } },
    ],
    readingSections: [
      {
        heading: { de: 'VLAN-Design, Inter-VLAN-Routing & Loop-Schutz', en: 'VLAN Design, Inter-VLAN Routing & Loop Prevention' },
        paragraphs: [
          {
            de: 'Ein VLAN teilt einen physischen Switch logisch in mehrere getrennte Broadcast-Domänen (Sicherheit, weniger Broadcast-Last, klare Trennung von Management, Clients, VoIP und Gästen). Endgeräte hängen an Access-Ports (untagged).',
            en: 'A VLAN logically splits a physical switch into separate broadcast domains (security, less noise, clean separation of Management, Clients, VoIP, Guests). Endpoints connect to untagged Access ports.',
          },
          {
            de: 'Zwischen Switches oder zum Router verbindet ein Trunk-Port mehrere VLANs über ein Kabel (IEEE 802.1Q). Verbindet man zwei Switches redundant ohne LACP und ohne STP/RSTP, kreisen Broadcasts endlos (Broadcast-Sturm).',
            en: 'Between switches or to a router, a Trunk carries multiple VLANs on one cable (802.1Q). Redundant links without LACP or STP/RSTP trigger immediate broadcast storms.',
          },
        ],
        formulaOrCommand: 'Inter-VLAN: Router-on-a-Stick (Subinterfaces eth0.10 / eth0.20) oder Layer-3-Switch (SVI)',
      },
      {
        heading: { de: 'Enterprise-WLAN: Kanäle, WPA3 & 802.1X', en: 'Enterprise WLAN: Channels, WPA3 & 802.1X' },
        paragraphs: [
          {
            de: 'Im 2,4-GHz-Band arbeiten nur die Kanäle 1, 6, 11 überlappungsfrei. 5 GHz und 6 GHz (Wi-Fi 6E/7) bieten weit mehr Kanäle und Tempo, durchdringen Wände aber schwächer.',
            en: 'In 2.4 GHz, use non-overlapping channels 1, 6, 11. The 5 GHz and 6 GHz bands offer far more clean channels and throughput with shorter range through walls.',
          },
          {
            de: 'Für Firmen ist WPA2/WPA3-Personal (PSK) ungeeignet, da bei Mitarbeiterwechsel überall das Kennwort geändert werden müsste. Standard ist WPA3-Enterprise mit 802.1X (EAP-TLS) und RADIUS.',
            en: 'Personal PSK fails in enterprises when staff leave. Standard is WPA3-Enterprise with 802.1X (EAP-TLS) and RADIUS.',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Typische IHK-Fallen bei VLAN, Routing & WLAN', en: 'Typical IHK Traps in VLAN, Routing & WLAN' },
      points: [
        { de: 'VLAN allein verschlüsselt NICHT und trennt nur auf Layer 2 — Zugriffsregeln zwischen VLANs (z. B. Gäste isolieren) brauchen Layer-3-Firewall/ACLs.', en: 'VLANs do NOT encrypt and only separate Layer 2 — inter-VLAN rules need L3 firewall policies.' },
        { de: 'Standard-VLAN 1 niemals für Produktivverkehr nutzen — ungenutztes Native VLAN verhindert VLAN-Hopping.', en: 'Never use default VLAN 1 for production traffic — an unused Native VLAN prevents VLAN hopping.' },
        { de: 'LACP (IEEE 802.3ad) bündelt mehrere Links zu einem logischen Trunk (Redundanz + Gesamtbandbreite), ohne dass STP blockiert.', en: 'LACP (IEEE 802.3ad) bonds parallel links into one logical trunk without STP blocking.' },
      ],
    },
    interactiveLab: {
      type: 'osi_encapsulation',
      prompt: {
        de: 'Verfolge im OSI-Reise-Visualizer, wie auf Layer 2 Ethernet-Header (inkl. 802.1Q VLAN-Tag) und auf Layer 3 IP-Routing-Header um die Nutzdaten gelegt werden!',
        en: 'Trace in the OSI Packet Visualizer how Layer 2 Ethernet frames (including 802.1Q VLAN tags) and Layer 3 IP headers wrap the payload!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: 'Zwei PCs im selben VLAN an verschiedenen Switches brauchen immer einen Router.', en: 'Two PCs in the same VLAN on different switches always need a router.' },
        rightUnderstanding: { de: 'Nein! Ein 802.1Q-Trunk zwischen den Switches reicht — sie bleiben in derselben Layer-2-Broadcast-Domäne.', en: 'No! An 802.1Q trunk keeps them in the same Layer-2 broadcast domain.' },
      },
      {
        wrongThought: { de: 'Versteckte SSID und MAC-Filter machen ein Firmen-WLAN sicher.', en: 'Hidden SSID and MAC filtering make corporate Wi-Fi secure.' },
        rightUnderstanding: { de: 'Beides lässt sich in Sekunden mitschneiden und fälschen. Echte Sicherheit liefern nur WPA3-Enterprise + 802.1X + getrenntes Gäste-VLAN.', en: 'Both are trivially sniffed and spoofed. Real security comes from WPA3-Enterprise + 802.1X + isolated Guest VLAN.' },
      },
    ],
    workedExample: {
      title: { de: 'Switch-Port-Plan für Büro-PC + Multi-SSID Access Point', en: 'Switch Port Plan for Office PC + Multi-SSID Access Point' },
      steps: [
        { de: '1. Port 1 (Büro-PC): Access-Port im VLAN 10 (Mitarbeiter, untagged).', en: '1. Port 1 (Office PC): Access port in VLAN 10 (Staff, untagged).' },
        { de: '2. Port 24 (Access Point mit Firmen- + Gäste-SSID): Trunk-Port (tagged VLAN 10 + VLAN 99 Gäste, Management VLAN 50).', en: '2. Port 24 (AP with Staff + Guest SSIDs): Trunk port (tagged VLAN 10 + 99, Mgmt VLAN 50).' },
        { de: '3. Firewall am L3-Gateway: VLAN 99 darf NUR Port 80/443/53 ins WAN, Block auf alle RFC-1918-Netze!', en: '3. L3 Firewall: VLAN 99 may ONLY reach WAN 80/443/53; block all internal RFC 1918 subnets!' },
      ],
      result: { de: 'Saubere L2-Trennung per 802.1Q plus harte L3-Isolation an der Firewall.', en: 'Clean L2 segmentation via 802.1Q plus strict L3 isolation at the firewall.' },
    },
    miniChecks: [
      {
        question: { de: 'Welcher Port-Typ verbindet zwei Switches miteinander, wenn 4 VLANs über ein Kabel laufen sollen?', en: 'Which port type links two switches carrying 4 VLANs over one cable?' },
        options: [{ de: 'Access-Port', en: 'Access port' }, { de: 'Trunk-Port (IEEE 802.1Q)', en: 'Trunk port (IEEE 802.1Q)' }, { de: 'Loopback-Port', en: 'Loopback port' }, { de: 'Console-Port', en: 'Console port' }],
        correctIndex: 1,
        feedback: { de: 'Genau! Trunk-Ports markieren Frames mit dem 4-Byte 802.1Q-VLAN-Tag.', en: 'Right! Trunk ports tag frames with the 4-byte 802.1Q VLAN header.' },
      },
      {
        question: { de: 'Welches Protokoll verhindert bei redundanten Switch-Verbindungen einen Broadcast-Sturm?', en: 'Which protocol prevents broadcast storms on redundant switch links?' },
        options: [{ de: 'DHCP', en: 'DHCP' }, { de: 'RSTP / STP (Spanning Tree)', en: 'RSTP / STP (Spanning Tree)' }, { de: 'DNS', en: 'DNS' }, { de: 'SNMP', en: 'SNMP' }],
        correctIndex: 1,
        feedback: { de: 'Treffer! STP/RSTP erkennt Schleifen und versetzt redundante Ports in den Blocking-Zustand.', en: 'Spot on! STP/RSTP detects loops and blocks redundant ports until failover.' },
      },
    ],
    nextAction: {
      label: { de: 'Incident-Terminal spielen', en: 'Play Incident Terminal' },
      targetView: 'game-incident-terminal',
    },
  },

  // =========================================================================
  // 26. Windows Server & Active Directory (AD DS, AGDLP, Kerberos)
  // =========================================================================
  {
    id: 'les_s2_windows_server_ad',
    order: 26,
    stage: 'ap2',
    subject: 'windows',
    moduleId: 'M3',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 14,
    title: {
      de: 'Windows Server & Active Directory (AD DS, AGDLP & Kerberos)',
      en: 'Windows Server & Active Directory (AD DS, AGDLP & Kerberos)',
    },
    subtitle: {
      de: 'Domänencontroller, OUs, das AGDLP-Berechtigungsprinzip und Kerberos-Tickets glasklar verstehen',
      en: 'Master Domain Controllers, OUs, the AGDLP permission model, and Kerberos authentication tickets',
    },
    keyTakeaway: {
      de: 'AGDLP = Accounts → Globale Gruppen (Rollen) → Domänenlokale Gruppen (Ressourcen) → Permissions! Und ohne funktionierendes DNS bricht Active Directory sofort zusammen.',
      en: 'AGDLP = Accounts → Global Groups (roles) → Domain Local Groups (resources) → Permissions! Without working DNS, Active Directory breaks immediately.',
    },
    everydayAnalogy: {
      title: {
        de: 'Der Freizeitpark mit zentraler Kasse und Stempel-Bändchen',
        en: 'A theme park with a central ticket booth and wristbands',
      },
      story: {
        de: 'Statt an jeder Achterbahn neu deinen Ausweis zu zeigen (lokale Konten auf 200 PCs), gibt es mit Active Directory EINE zentrale Kasse (Domain Controller). Morgens zeigst du einmal deinen Ausweis und bekommst ein fälschungssicheres Tages-Bändchen (Kerberos-TGT). Damit winkt dich jede Achterbahn (Dateiserver, Drucker, Intranet) automatisch durch — Single Sign-On!',
        en: 'Instead of showing ID at every ride (local accounts on 200 PCs), Active Directory provides ONE central booth (Domain Controller). Show ID once in the morning and receive an unforgeable wristband (Kerberos TGT) that grants automatic access to file servers, printers, and apps — Single Sign-On!',
      },
      mapping: [
        { everyday: { de: 'Zentrale Park-Verwaltung', en: 'Central park management' }, itConcept: { de: 'Domain Controller (DC) mit AD DS & DNS', en: 'Domain Controller (DC) with AD DS & DNS' } },
        { everyday: { de: 'Park-Zonen (Kinderland, Action)', en: 'Park zones' }, itConcept: { de: 'Organisationseinheiten (OUs) für GPOs & Delegation', en: 'Organizational Units (OUs) for GPOs & delegation' } },
        { everyday: { de: 'Tages-Eintritts-Bändchen', en: 'All-day wristband' }, itConcept: { de: 'Kerberos TGT (Ticket Granting Ticket, Port 88)', en: 'Kerberos TGT (Ticket Granting Ticket, port 88)' } },
        { everyday: { de: 'Abteilungs-Gruppe → Türschlüssel', en: 'Department group → door key' }, itConcept: { de: 'AGDLP-Verschachtelung (G → DL → NTFS)', en: 'AGDLP nesting (G → DL → NTFS)' } },
      ],
    },
    glossary: [
      { term: 'AD DS & LDAP', simpleExplanation: { de: 'Zentrale Verzeichnisdatenbank für Benutzer, Computer und Gruppen (LDAP 389 / LDAPS 636).', en: 'Central directory database for users, computers, and groups (LDAP 389 / LDAPS 636).' } },
      { term: 'OU (Organisationseinheit)', simpleExplanation: { de: 'Container im AD zum Strukturieren und Verknüpfen von Gruppenrichtlinien (GPOs) — keine Berechtigungsgruppe!', en: 'AD container for organizing objects and linking GPOs — NOT a security group!' } },
      { term: 'Kerberos (Port 88)', simpleExplanation: { de: 'Ticket-basiertes Single-Sign-On im AD; erfordert synchrone Uhrzeit (NTP, max. 5 Min Abweichung!).', en: 'Ticket-based SSO in AD; requires synchronized clocks (NTP, max 5 min skew!).' } },
      { term: 'FSMO-Rollen', simpleExplanation: { de: '5 spezielle Master-Rollen in der AD-Gesamtstruktur (u. a. PDC-Emulator für Zeit/Passwörter, RID-Master).', en: '5 special master roles in an AD forest (incl. PDC Emulator for time/passwords, RID Master).' } },
    ],
    readingSections: [
      {
        heading: { de: 'Das AGDLP-Prinzip (Prüfungs-Klassiker!)', en: 'The AGDLP Principle (Classic Exam Topic!)' },
        paragraphs: [
          {
            de: 'NTFS-Rechte vergibt man niemals direkt an einzelne Benutzer — bei Jobwechsel oder 500 Mitarbeitern entsteht Chaos. Das strukturierte AGDLP-Modell löst das sauber:',
            en: 'Never assign NTFS permissions directly to individual users. The structured AGDLP model scales cleanly:',
          },
        ],
        bulletPoints: [
          { de: 'A (Account): Benutzer „Lisa“ anlegen.', en: 'A (Account): Create user "Lisa".' },
          { de: 'G (Global Group): Lisa kommt in die Rollen-Gruppe „GG_Vertrieb“.', en: 'G (Global Group): Add Lisa to role group "GG_Sales".' },
          { de: 'DL (Domain Local Group): „GG_Vertrieb“ wird Mitglied der Ressourcen-Gruppe „DL_Ordner_Angebote_Modify“.', en: 'DL (Domain Local Group): Nest "GG_Sales" inside resource group "DL_Share_Quotes_Modify".' },
          { de: 'P (Permission): Nur die DL-Gruppe erhält das NTFS-Recht „Ändern (Modify)“ auf dem Ordner!', en: 'P (Permission): Grant NTFS Modify ONLY to the DL group!' },
        ],
        formulaOrCommand: 'User (A)  -->  GG_Abteilung (G)  -->  DL_Ressource_Recht (DL)  -->  NTFS-ACL (P)',
      },
      {
        heading: { de: 'DNS, Redundanz (2 DCs) & Kerberos-Zeit', en: 'DNS, Redundancy (2 DCs) & Kerberos Time Sync' },
        paragraphs: [
          {
            de: 'Clients finden ihren Domain Controller über SRV-Einträge im internen AD-DNS (_ldap._tcp, _kerberos._tcp). Deshalb verteilt DHCP immer den internen DC-DNS — niemals 8.8.8.8 als Zweit-DNS am Client!',
            en: 'Clients locate Domain Controllers via internal DNS SRV records (_ldap._tcp, _kerberos._tcp). Always assign internal DC DNS via DHCP — never add 8.8.8.8 as secondary DNS on clients!',
          },
          {
            de: 'Produktiv laufen immer mindestens ZWEI Domain Controller (Multi-Master-Replikation), damit Anmeldung, DNS und GPOs bei einem Serverausfall weiterlaufen.',
            en: 'Production always runs at least TWO Domain Controllers (multi-master replication) so logins, DNS, and GPOs survive a failure.',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK zu Windows Server & AD fragt', en: 'What the IHK Asks About Windows Server & AD' },
      points: [
        { de: 'OU vs. Sicherheitsgruppe: OUs strukturieren Objekte und verknüpfen GPOs; Sicherheitsgruppen vergeben Zugriffsrechte auf Ressourcen.', en: 'OU vs. Security Group: OUs organize and link GPOs; Security Groups grant resource permissions.' },
        { de: 'Warum scheitert Login bei 10 Min falscher Uhrzeit? Kerberos lehnt Tickets bei > 5 Min Abweichung ab (Replay-Schutz) → Lösung: NTP-Sync über PDC-Emulator.', en: 'Why do logins fail when a clock is 10 min off? Kerberos rejects >5 min skew (replay defense) → fix via PDC Emulator NTP.' },
        { de: 'Windows Server Core (ohne GUI): kleinere Angriffsfläche, weniger RAM, seltener Patch-Neustarts.', en: 'Windows Server Core (no GUI): smaller attack surface, lower RAM usage, fewer GUI patch reboots.' },
      ],
    },
    interactiveLab: {
      type: 'windows_ntfs_gpo',
      prompt: {
        de: 'Teste im Windows-Rechte- & GPO-Labor, wie effektive Gruppenberechtigungen (inkl. explizitem Verweigern) und die GPO-Verarbeitungsreihenfolge LSDOU zusammenwirken!',
        en: 'Explore in the Windows Rights & GPO Lab how effective group permissions (including explicit Deny) and GPO LSDOU precedence interact!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: 'Ich kann einer OU direkt NTFS-Leserechte auf einem Dateiserver geben.', en: 'I can assign NTFS Read permissions directly to an OU.' },
        rightUnderstanding: { de: 'Geht nicht! OUs sind keine Sicherheitsprinzipale. Rechte erhalten immer Sicherheitsgruppen (nach AGDLP die DL-Gruppe).', en: 'Not possible! OUs are not security principals. Always assign permissions to Security Groups (DL in AGDLP).' },
      },
      {
        wrongThought: { de: 'Als zweiten DNS-Server trage ich bei Domänen-Clients sicherheitshalber 8.8.8.8 ein.', en: 'I will set 8.8.8.8 as secondary DNS on domain clients for safety.' },
        rightUnderstanding: { de: 'Falle! Fragt Windows den öffentlichen DNS nach der AD-Domäne, brechen Anmeldung und GPOs ab. Öffentliche DNS gehören nur als Forwarder auf den DC!', en: 'Trap! Public DNS cannot resolve internal AD SRV records. Configure public DNS only as Forwarders on the DC!' },
      },
    ],
    workedExample: {
      title: { de: 'AGDLP-Konzept für einen neuen Azubi in der Buchhaltung', en: 'AGDLP Setup for a New Accounting Apprentice' },
      steps: [
        { de: '1. Konto anlegen: a.meyer in OU=Buchhaltung,OU=Benutzer,DC=firma,DC=local.', en: '1. Create a.meyer in OU=Accounting,OU=Users,DC=corp,DC=local.' },
        { de: '2. Rollen-Gruppe: a.meyer wird Mitglied in GG_Buchhaltung.', en: '2. Add a.meyer to role group GG_Accounting.' },
        { de: '3. Ressourcen-Gruppe: GG_Buchhaltung wird Mitglied in DL_FS_Rechnungen_RW.', en: '3. Nest GG_Accounting inside DL_FS_Invoices_RW.' },
        { de: '4. Ordner-ACL: DL_FS_Rechnungen_RW erhält NTFS „Ändern“ (Modify) auf \\\\FS01\\Rechnungen.', en: '4. Grant DL_FS_Invoices_RW NTFS Modify on \\\\FS01\\Invoices.' },
      ],
      result: { de: 'Bei Abteilungswechsel genügt EIN Gruppenwechsel — alle Dateirechte passen sich automatisch an!', en: 'On department transfer, ONE group change updates every file permission automatically!' },
    },
    miniChecks: [
      {
        question: { de: 'Wofür steht „DL“ im Microsoft-Berechtigungsmodell AGDLP?', en: 'What does "DL" stand for in the Microsoft AGDLP model?' },
        options: [{ de: 'Download-Link', en: 'Download Link' }, { de: 'Domänenlokale Gruppe (für die Ressource)', en: 'Domain Local Group (for the resource)' }, { de: 'Direktes Login', en: 'Direct Login' }, { de: 'Datenbank-Log', en: 'Database Log' }],
        correctIndex: 1,
        feedback: { de: 'Genau! Accounts → Global → Domain Local → Permissions.', en: 'Exact! Accounts → Global → Domain Local → Permissions.' },
      },
      {
        question: { de: 'Welcher Dienst ist unverzichtbar, damit Clients den Domain Controller finden?', en: 'Which service is mandatory for clients to locate a Domain Controller?' },
        options: [{ de: 'FTP', en: 'FTP' }, { de: 'DNS (mit AD-SRV-Records)', en: 'DNS (with AD SRV records)' }, { de: 'SMTP', en: 'SMTP' }, { de: 'Telnet', en: 'Telnet' }],
        correctIndex: 1,
        feedback: { de: 'Richtig! Ohne AD-integriertes DNS funktioniert kein Kerberos und kein LDAP-Lookup.', en: 'Correct! Without AD-integrated DNS, neither Kerberos nor LDAP discovery works.' },
      },
    ],
    nextAction: {
      label: { de: 'AD-Wissen im Quiz testen', en: 'Test AD Knowledge in Quiz' },
      targetView: 'game-rapid-quiz',
    },
  },

  // =========================================================================
  // 27. GPO (LSDOU), NTFS vs. Freigaberechte & DFS
  // =========================================================================
  {
    id: 'les_s2_gpo_ntfs_dfs',
    order: 27,
    stage: 'ap2',
    subject: 'windows',
    moduleId: 'M3',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 13,
    title: {
      de: 'GPO-Vererbung (LSDOU), NTFS vs. Freigaberechte & DFS',
      en: 'GPO Precedence (LSDOU), NTFS vs. Share Rights & DFS',
    },
    subtitle: {
      de: 'Effektive Windows-Zugriffsrechte fehlerfrei berechnen, Gruppenrichtlinien steuern und Fileserver mit DFS abstrahieren',
      en: 'Compute effective Windows access accurately, control Group Policy precedence, and abstract shares with DFS',
    },
    keyTakeaway: {
      de: 'Bei Netzwerkzugriff gewinnt die RESTRIKTIVERE Seite aus NTFS und Freigabe; innerhalb einer Ebene addieren sich Rechte — aber EXPLIZITES VERWEIGERN (Deny) schlägt ALLES! Bei GPOs gewinnt die letzte Ebene (L → S → D → OU).',
      en: 'Over the network, the MORE RESTRICTIVE of NTFS and Share wins; within one layer permissions add up — but EXPLICIT DENY overrides EVERYTHING! In GPOs, last applied wins (L → S → D → OU).',
    },
    everydayAnalogy: {
      title: {
        de: 'Zwei Türen hintereinander: Haustür (Freigabe) und Tresortür (NTFS)',
        en: 'Two doors in a row: Front Door (Share) and Vault Door (NTFS)',
      },
      story: {
        de: 'Wer übers Netz auf eine Datei zugreift, muss durch ZWEI Türen: Erst die Haustür (SMB-Freigabe), danach die Tresortür (NTFS). Steht an der Haustür „Nur anschauen (Lesen)“, hilft dir der Tresorschlüssel (NTFS Vollzugriff) nichts — du darfst nur lesen! Deshalb öffnet man die Haustür auf „Authentifizierte Benutzer: Ändern“ und regelt alle Details sicher an der Tresortür (NTFS).',
        en: 'Network file access passes TWO doors: Front Door (SMB Share) and Vault Door (NTFS). If the Front Door says "Read only", Vault Full Control cannot help you! Best practice: set Share to "Authenticated Users: Change" and enforce granular security via NTFS.',
      },
      mapping: [
        { everyday: { de: 'Haustür (nur für Netzwerk-Zugriffe)', en: 'Front door (network visitors only)' }, itConcept: { de: 'SMB-Freigabeberechtigung (Share)', en: 'SMB Share Permission' } },
        { everyday: { de: 'Tresortür (gilt immer, lokal & Netz)', en: 'Vault door (always applies)' }, itConcept: { de: 'NTFS-Dateisystemberechtigung (ACL)', en: 'NTFS File System Permission (ACL)' } },
        { everyday: { de: 'Hausverbot-Schild an der Tür', en: 'Banned sign on the door' }, itConcept: { de: 'Explizites Verweigern (Deny) schlägt Allow', en: 'Explicit Deny overrides Allow' } },
        { everyday: { de: 'Einheitliches Wegweiser-Schild', en: 'Unified signpost' }, itConcept: { de: 'DFS-Namespace (\\\\firma.local\\Daten)', en: 'DFS Namespace (\\\\corp.local\\Data)' } },
      ],
    },
    glossary: [
      { term: 'LSDOU', simpleExplanation: { de: 'GPO-Verarbeitungsreihenfolge: Lokal → Site → Domäne → OU (die letzte gewinnt bei Konflikten).', en: 'GPO order: Local → Site → Domain → OU (last applied wins on conflict).' } },
      { term: 'gpupdate /force & gpresult /r', simpleExplanation: { de: 'CMD-Befehle zum sofortigen Neuladen bzw. Prüfen wirksamer Gruppenrichtlinien.', en: 'CMD commands to force-refresh or inspect applied Group Policies.' } },
      { term: 'ABE (Access-Based Enumeration)', simpleExplanation: { de: 'Blendet in SMB-Freigaben Ordner aus, für die der Benutzer keine Leserechte hat.', en: 'Hides folders in SMB shares where the user has no read permission.' } },
      { term: 'DFS-N & DFS-R', simpleExplanation: { de: 'DFS-Namespace vereinheitlicht Freigabepfade; DFS-Replikation synchronisiert Daten zwischen Standorten.', en: 'DFS Namespace unifies share paths; DFS Replication syncs folders across sites.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die 3 Rechenregeln für effektive Windows-Berechtigungen', en: 'The 3 Rules for Effective Windows Permissions' },
        paragraphs: [
          {
            de: 'Rechne effektive Zugriffsrechte in der Prüfung immer streng nach diesen drei Schritten:',
            en: 'Always compute effective Windows permissions in three clean steps:',
          },
        ],
        bulletPoints: [
          { de: '1. NTFS-Summe: Alle Allow-Rechte aller Gruppen des Benutzers addieren; ein explizites Deny sperrt dieses Recht.', en: '1. Sum NTFS: Union all Allow entries across the user’s groups; any explicit Deny overrides Allow.' },
          { de: '2. Freigabe-Summe: Genauso alle Share-Allow-Rechte addieren; ein Share-Deny sperrt ebenfalls.', en: '2. Sum Share: Union all Share Allow entries; any Share Deny overrides.' },
          { de: '3. Schnittmenge (Minimum): Über das Netzwerk gilt das RESTRIKTIVERE Ergebnis aus Schritt 1 und 2 (lokal am Server zählt nur NTFS!).', en: '3. Intersection (Minimum): Over the network, take the MORE RESTRICTIVE of Step 1 and Step 2 (local login checks NTFS only!).' },
        ],
        formulaOrCommand: 'Effektiv (Netz) = MIN( Sum_NTFS_ohne_Deny , Sum_Share_ohne_Deny )',
      },
      {
        heading: { de: 'GPO-Vererbung, Vererbung deaktivieren & Erzwungen', en: 'GPO Inheritance, Block Inheritance & Enforced' },
        paragraphs: [
          {
            de: 'GPOs laufen in der Reihenfolge L → S → D → OU → Unter-OU. Spätere Ebenen überschreiben frühere Konflikte. Auf einer OU kann „Vererbung deaktivieren“ gesetzt werden — eine als „Erzwungen“ (Enforced) markierte Domänen-GPO durchbricht das jedoch trotzdem!',
            en: 'GPOs apply in L → S → D → OU order; later levels win conflicts. "Block Inheritance" stops parent GPOs — unless a parent GPO is marked "Enforced", which overrides everything!',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungswissen zu Dateiservern & GPOs', en: 'IHK Exam Highlights for File Servers & GPOs' },
      points: [
        { de: 'Best Practice: Freigabe = „Authentifizierte Benutzer: Ändern“ (NICHT Vollzugriff!), feine Rechte über AGDLP im NTFS.', en: 'Best practice: Share = Authenticated Users: Change (NOT Full Control!), granular control via AGDLP in NTFS.' },
        { de: 'NTFS „Ändern“ (Modify) vs. „Vollzugriff“: Nur Vollzugriff erlaubt das Ändern von ACLs/Besitz — Mitarbeiter bekommen max. „Ändern“.', en: 'Modify vs. Full Control: Only Full Control lets users alter ACLs/ownership — grant staff Modify at most.' },
        { de: 'Computerkonfiguration greift beim Boot (vor Login); Benutzerkonfiguration erst bei der Anmeldung.', en: 'Computer GPO settings apply at boot; User settings apply at logon.' },
      ],
    },
    interactiveLab: {
      type: 'windows_ntfs_gpo',
      prompt: {
        de: 'Klicke im Labor beliebige NTFS- und Share-Rechte (inkl. explizitem Verweigern!) an und prüfe das effektive Ergebnis sowie die GPO-Priorität LSDOU!',
        en: 'Toggle NTFS and Share permissions (including explicit Deny!) in the lab to inspect the resulting effective access and GPO LSDOU priority!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: 'Wenn eine Gruppe „Lesen“ hat und eine andere „Schreiben“, gewinnt das restriktivste Recht.', en: 'If one group has Read and another has Write, the most restrictive wins.' },
        rightUnderstanding: { de: 'Falsch! Innerhalb von NTFS ADDIEREN sich Zulassen-Rechte (Lesen + Schreiben). Restriktiv (Minimum) wird erst beim Vergleich NTFS vs. Freigabe gerechnet!', en: 'Wrong! Within NTFS, Allow permissions ADD UP. Restrictive intersection applies only between NTFS and Share!' },
      },
      {
        wrongThought: { de: '„Vererbung deaktivieren“ auf einer OU blockt garantiert jede Domänen-GPO.', en: 'Block Inheritance on an OU blocks every domain GPO.' },
        rightUnderstanding: { de: 'Eine als „Erzwungen“ (Enforced) markierte Domänen-GPO setzt sich immer durch!', en: 'An Enforced domain GPO always overrides Block Inheritance!' },
      },
    ],
    workedExample: {
      title: { de: 'Effektive Rechte über SMB berechnen', en: 'Calculating Effective SMB Access' },
      steps: [
        { de: '1. Tom ist in „Vertrieb“ (NTFS: Ändern, Share: Lesen) und „Projektleiter“ (NTFS: Lesen, Share: Ändern).', en: '1. Tom is in Sales (NTFS: Modify, Share: Read) and Lead (NTFS: Read, Share: Change).' },
        { de: '2. NTFS-Summe: Ändern + Lesen = Ändern.', en: '2. NTFS sum: Modify + Read = Modify.' },
        { de: '3. Share-Summe: Lesen + Ändern = Ändern.', en: '3. Share sum: Read + Change = Change.' },
        { de: '4. Schnittmenge: MIN(Ändern, Ändern) = Ändern.', en: '4. Intersection: MIN(Modify, Change) = Modify/Change.' },
      ],
      result: { de: 'Tom darf lesen, anlegen und ändern — aber keine Berechtigungen verstellen!', en: 'Tom can read, create, and modify files — but cannot alter ACLs!' },
    },
    miniChecks: [
      {
        question: { de: 'Ein User hat NTFS „Vollzugriff“ und Share „Lesen“. Was darf er über das Netzwerk?', en: 'A user has NTFS Full Control and Share Read. What can they do over the network?' },
        options: [{ de: 'Vollzugriff', en: 'Full Control' }, { de: 'Nur Lesen', en: 'Read only' }, { de: 'Ändern', en: 'Modify' }, { de: 'Kein Zugriff', en: 'No access' }],
        correctIndex: 1,
        feedback: { de: 'Genau! Zwischen NTFS und Freigabe gewinnt immer die restriktivere Seite.', en: 'Right! Between NTFS and Share, the more restrictive side always wins.' },
      },
      {
        question: { de: 'In welcher Reihenfolge werden Windows-Gruppenrichtlinien (GPOs) verarbeitet?', en: 'In what order are Windows Group Policies (GPOs) processed?' },
        options: [{ de: 'OU → Domäne → Site → Lokal', en: 'OU → Domain → Site → Local' }, { de: 'Lokal → Site → Domäne → OU (LSDOU)', en: 'Local → Site → Domain → OU (LSDOU)' }, { de: 'Domäne → Lokal → OU → Site', en: 'Domain → Local → OU → Site' }, { de: 'Alphabetisch', en: 'Alphabetically' }],
        correctIndex: 1,
        feedback: { de: 'Perfekt gemerkt: LSDOU — und die letzte Ebene überschreibt frühere Konflikte!', en: 'Nailed it: LSDOU — and the last level wins on conflicts!' },
      },
    ],
    nextAction: {
      label: { de: 'OS- & Rechte-Quiz starten', en: 'Start OS & Rights Quiz' },
      targetView: 'game-rapid-quiz',
    },
  },

  // =========================================================================
  // 28. Linux-Server-Administration (systemd, cron, SSH-Keys, LVM, nftables)
  // =========================================================================
  {
    id: 'les_s2_linux_server_admin',
    order: 28,
    stage: 'ap2',
    subject: 'linux',
    moduleId: 'M3',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 14,
    title: {
      de: 'Linux-Server-Admin: systemd, SSH-Keys, Cron, LVM & Firewall',
      en: 'Linux Server Admin: systemd, SSH Keys, Cron, LVM & Firewall',
    },
    subtitle: {
      de: 'Dienste steuern, Logs mit journalctl prüfen, SSH absichern, Speicher flexibel mit LVM verwalten und Jobs automatisieren',
      en: 'Control services, inspect journalctl logs, harden SSH, resize volumes with LVM, and automate cron jobs',
    },
    keyTakeaway: {
      de: 'systemctl enable --now startet sofort UND nach Reboot; SSH gehört auf Public-Key-Auth ohne Root-Passwort-Login; LVM erlaubt nahtloses Vergrößern von Partitionen im Betrieb!',
      en: 'systemctl enable --now starts immediately AND across reboots; harden SSH with public keys and no root password login; LVM lets you resize volumes online!',
    },
    everydayAnalogy: {
      title: {
        de: 'Der Maschinenraum eines Kreuzfahrtschiffs',
        en: 'The engine room of a cruise ship',
      },
      story: {
        de: 'Ein Linux-Server hat keinen bunten Desktop, sondern einen blitzschnellen Maschinenraum. „systemd“ ist der Chefingenieur, der Motoren startet und überwacht. „journalctl“ ist das Logbuch. „Cron“ ist die Zeitschaltuhr für Nacht-Backups. Und „LVM“ sind flexible Tanks: Wird ein Tank voll, schraubst du eine neue Platte dazu und vergrößerst ihn im laufenden Betrieb.',
        en: 'A Linux server skips the desktop for a high-efficiency engine room. "systemd" is the chief engineer starting services. "journalctl" is the logbook. "Cron" is the nightly backup timer. And "LVM" acts like expandable tanks: add a new drive and grow volumes live.',
      },
      mapping: [
        { everyday: { de: 'Chefingenieur für alle Motoren', en: 'Chief engineer for all engines' }, itConcept: { de: 'systemd (systemctl start / enable / status)', en: 'systemd (systemctl start / enable / status)' } },
        { everyday: { de: 'Zentrales Schiffs-Logbuch', en: 'Central ship logbook' }, itConcept: { de: 'journalctl -u nginx -f', en: 'journalctl -u nginx -f' } },
        { everyday: { de: 'Zeitschaltuhr für Nacht-Jobs', en: 'Timer for nightly tasks' }, itConcept: { de: 'cron / systemd-timer (m h dom mon dow)', en: 'cron / systemd-timer (m h dom mon dow)' } },
        { everyday: { de: 'Flexible Speicher-Tanks', en: 'Flexible storage tanks' }, itConcept: { de: 'LVM (PV → VG → LV)', en: 'LVM (PV → VG → LV)' } },
      ],
    },
    glossary: [
      { term: 'systemctl enable vs. start', simpleExplanation: { de: 'start = jetzt starten; enable = automatisch beim Booten starten (enable --now = beides!).', en: 'start = run now; enable = autostart at boot (enable --now = both!).' } },
      { term: 'SSH-Key-Auth (Ed25519)', simpleExplanation: { de: 'Public Key liegt auf dem Server (~/.ssh/authorized_keys); Private Key bleibt geheim am Client.', en: 'Public Key goes on the server (~/.ssh/authorized_keys); Private Key stays secret on the client.' } },
      { term: 'LVM (PV → VG → LV)', simpleExplanation: { de: 'Physische Platten (PV) → Speicherpool (VG) → flexible logische Partitionen (LV) inkl. Snapshots.', en: 'Physical Volumes (PV) → Volume Group (VG) → flexible Logical Volumes (LV) with snapshots.' } },
      { term: 'ufw / nftables', simpleExplanation: { de: 'Linux-Host-Firewall im Kernel (nftables löst iptables ab; ufw ist die einfache Ubuntu-Oberfläche).', en: 'Linux kernel host firewall (nftables succeeds iptables; ufw is Ubuntu’s frontend).' } },
    ],
    readingSections: [
      {
        heading: { de: 'systemd, Logs & Cron-Syntax sicher lesen', en: 'Reading systemd, Logs & Cron Syntax Safely' },
        paragraphs: [
          {
            de: 'Fast alle modernen Linux-Distributionen nutzen systemd als PID 1. Mit systemctl status <dienst> prüfst du den Zustand; mit journalctl -u <dienst> findest du Fehlerursachen sekundenschnell.',
            en: 'Modern Linux distros run systemd as PID 1. Check health with systemctl status and trace issues via journalctl -u <service>.',
          },
          {
            de: 'Für zeitgesteuerte Jobs nutzt man crontab -e mit 5 Feldern: Minute (0–59), Stunde (0–23), Tag des Monats (1–31), Monat (1–12), Wochentag (0–7, 0/7 = Sonntag).',
            en: 'Scheduled jobs in crontab -e use 5 fields: Minute, Hour, Day of Month, Month, Day of Week (0/7 = Sunday).',
          },
        ],
        formulaOrCommand: '30 2 * * 1-5 /usr/local/bin/backup.sh   # Mo-Fr um 02:30 Uhr\nsystemctl enable --now ssh && journalctl -u ssh -n 30',
      },
      {
        heading: { de: 'SSH-Härtung (/etc/ssh/sshd_config) & LVM-Schichten', en: 'SSH Hardening (/etc/ssh/sshd_config) & LVM Layers' },
        paragraphs: [
          {
            de: 'Pflicht-Härtung für SSH-Server: PermitRootLogin no, PasswordAuthentication no (erst nachdem ssh-copy-id getestet wurde!), plus Fail2Ban und Firewall-Beschränkung.',
            en: 'Core SSH hardening: PermitRootLogin no, PasswordAuthentication no (after verifying ssh-copy-id!), plus Fail2Ban and firewall IP restrictions.',
          },
          {
            de: 'LVM abstrahiert Festplatten: Physical Volume (PV) → Volume Group (VG) → Logical Volume (LV mit ext4/xfs) — erweiterbar ohne Datenverlust.',
            en: 'LVM abstracts storage: Physical Volume (PV) → Volume Group (VG) → Logical Volume (LV holding ext4/xfs) — expandable online.',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungswissen zur Linux-Server-Praxis', en: 'IHK Exam Highlights for Linux Server Ops' },
      points: [
        { de: 'Warum chmod 600 für ~/.ssh/id_ed25519 und 700 für ~/.ssh? OpenSSH verweigert Private Keys, die für Gruppe/Andere lesbar sind!', en: 'Why chmod 600 on ~/.ssh/id_ed25519 and 700 on ~/.ssh? OpenSSH refuses group/world-readable private keys!' },
        { de: 'systemctl reload vs. restart: reload liest Config unterbrechungsfrei neu; restart beendet und startet den Prozess neu.', en: 'reload applies config gracefully; restart stops and restarts the daemon.' },
        { de: 'SSH arbeitet hybrid: asymmetrisch für Authentifizierung/Schlüsseltausch, symmetrisch (AES) für die Sitzung.', en: 'SSH is hybrid: asymmetric auth/key exchange, symmetric AES for the session.' },
      ],
    },
    interactiveLab: {
      type: 'linux_chmod_fhs',
      preset: 'fhs',
      prompt: {
        de: 'Nutze den Linux-FHS-Explorer und chmod-Rechner: Prüfe, wo Konfigurationsdateien (/etc) und Logs (/var/log) liegen, und teste die Pflicht-Rechte 600 / 700 für SSH-Keys!',
        en: 'Use the Linux FHS Explorer & chmod Calculator: inspect /etc and /var/log, and verify 600 / 700 permissions for SSH keys!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: 'Ich kopiere meinen Private Key auf den Server, damit der Server mich erkennt.', en: 'I copy my Private Key onto the server.' },
        rightUnderstanding: { de: 'NIEMALS! Nur der PUBLIC Key (.pub) kommt auf den Server in ~/.ssh/authorized_keys. Der Private Key bleibt geheim!', en: 'NEVER! Only the PUBLIC key (.pub) goes into ~/.ssh/authorized_keys on the server.' },
      },
      {
        wrongThought: { de: 'systemctl start apache2 startet den Dienst auch nach einem Neustart wieder.', en: 'systemctl start apache2 persists after a reboot.' },
        rightUnderstanding: { de: 'Nein! Für Autostart beim Booten brauchst du zwingend systemctl enable apache2!', en: 'No! Persistent autostart requires systemctl enable apache2!' },
      },
    ],
    workedExample: {
      title: { de: 'SSH-Server sicher auf Key-Login umstellen', en: 'Hardening an SSH Server to Key-Only Login' },
      steps: [
        { de: '1. Am Client: ssh-keygen -t ed25519', en: '1. On client: ssh-keygen -t ed25519' },
        { de: '2. Public Key übertragen: ssh-copy-id admin@10.0.10.20 (Login im 2. Terminal prüfen!).', en: '2. Copy public key: ssh-copy-id admin@10.0.10.20 (verify in a 2nd terminal!).' },
        { de: '3. In /etc/ssh/sshd_config: PermitRootLogin no und PasswordAuthentication no.', en: '3. In /etc/ssh/sshd_config: PermitRootLogin no and PasswordAuthentication no.' },
        { de: '4. Prüfen & neu laden: sshd -t && systemctl reload ssh', en: '4. Validate & reload: sshd -t && systemctl reload ssh' },
      ],
      result: { de: 'Brute-Force-Passwortangriffe sind komplett ausgesperrt, ohne dich selbst auszusperren.', en: 'Brute-force password attacks are eliminated without locking yourself out.' },
    },
    miniChecks: [
      {
        question: { de: 'Wann läuft der Cronjob „0 4 * * 0 /root/backup.sh“?', en: 'When does the cron job "0 4 * * 0 /root/backup.sh" run?' },
        options: [{ de: 'Jeden Tag um 04:00 Uhr', en: 'Every day at 04:00' }, { de: 'Jeden Sonntag um 04:00 Uhr', en: 'Every Sunday at 04:00' }, { de: 'Jeden 4. des Monats', en: 'Every 4th of the month' }, { de: 'Alle 4 Minuten', en: 'Every 4 minutes' }],
        correctIndex: 1,
        feedback: { de: 'Genau! Minute 0, Stunde 4, jeder Tag/Monat, Wochentag 0 = Sonntag.', en: 'Right! Minute 0, hour 4, every day/month, weekday 0 = Sunday.' },
      },
      {
        question: { de: 'Welche Datei gehört beim SSH-Key-Login auf den Ziel-Server?', en: 'Which key belongs on the target server for SSH key login?' },
        options: [{ de: 'Private Key (id_ed25519)', en: 'Private Key (id_ed25519)' }, { de: 'Public Key (id_ed25519.pub) in authorized_keys', en: 'Public Key (id_ed25519.pub) in authorized_keys' }, { de: 'Beide Schlüssel', en: 'Both keys' }, { de: '/etc/shadow', en: '/etc/shadow' }],
        correctIndex: 1,
        feedback: { de: 'Perfekt! Der Public Key ist wie ein Vorhängeschloss, das nur dein geheimer Private Key öffnet.', en: 'Perfect! The Public Key acts like a padlock that only your Private Key opens.' },
      },
    ],
    nextAction: {
      label: { de: 'Im Incident-Terminal debuggen', en: 'Debug in Incident Terminal' },
      targetView: 'game-incident-terminal',
    },
  },

  // =========================================================================
  // 29. Virtualisierung, HA-Cluster & Container (LEGACY ID: les_m4_virtualization_containers)
  // =========================================================================
  {
    id: 'les_m4_virtualization_containers',
    order: 29,
    stage: 'ap2',
    subject: 'hardware',
    moduleId: 'M4',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 13,
    title: {
      de: 'Virtualisierung (Typ 1/2), HA-Cluster, Docker & Kubernetes',
      en: 'Virtualization (Type 1/2), HA Clusters, Docker & Kubernetes',
    },
    subtitle: {
      de: 'Hypervisor vs. Container sauber abgrenzen, Live-Migration verstehen und Snapshots niemals mit Backups verwechseln',
      en: 'Distinguish hypervisors from containers, grasp live migration, and never confuse snapshots with backups',
    },
    keyTakeaway: {
      de: 'VMs virtualisieren Hardware inkl. eigenem Gast-OS (stark isoliert); Container teilen sich den Host-Kernel (leichtgewichtig, Start in Millisekunden). Und: Ein Snapshot ist KEIN Backup!',
      en: 'VMs virtualize hardware with their own guest OS (strong isolation); Containers share the host kernel (lightweight, millisecond startup). And: A snapshot is NOT a backup!',
    },
    everydayAnalogy: {
      title: {
        de: 'Reihenhäuser (VMs) vs. Wohnungen im selben Mietshaus (Container)',
        en: 'Detached Houses (VMs) vs. Apartments in One Building (Containers)',
      },
      story: {
        de: 'Jede VM ist ein eigenes Reihenhaus mit eigenem Dach und eigener Heizung (eigenes Betriebssystem) — extrem sicher getrennt, aber größer und langsamer im Start. Container sind Wohnungen im selben Mietshaus: Sie teilen sich Fundament und Heizung (Host-Kernel), bringen nur ihre eigenen Möbel (App + Bibliotheken) mit und sind in Sekunden bezugsfertig.',
        en: 'Each VM is a detached house with its own roof and heating (full guest OS) — strongly isolated, but heavier. Containers are apartments sharing the foundation and heating (host kernel), bringing only their own app + libraries and starting in milliseconds.',
      },
      mapping: [
        { everyday: { de: 'Fundament direkt auf dem Boden', en: 'Direct foundation on land' }, itConcept: { de: 'Typ-1-Hypervisor Bare-Metal (Proxmox/KVM, ESXi, Hyper-V)', en: 'Type-1 Bare-Metal Hypervisor (Proxmox/KVM, ESXi, Hyper-V)' } },
        { everyday: { de: 'Hausboot auf einem anderen Schiff', en: 'Houseboat atop another ship' }, itConcept: { de: 'Typ-2-Hypervisor Hosted (VirtualBox, VMware Workstation)', en: 'Type-2 Hosted Hypervisor (VirtualBox, VMware Workstation)' } },
        { everyday: { de: 'Wohnung im selben Mietshaus', en: 'Apartment sharing the building' }, itConcept: { de: 'Docker-Container (Linux Namespaces & cgroups)', en: 'Docker Container (Linux Namespaces & cgroups)' } },
        { everyday: { de: 'Hausmeister, der Wohnungen verteilt', en: 'Building manager orchestrating units' }, itConcept: { de: 'Kubernetes (Orchestrierung, Auto-Healing, Scaling)', en: 'Kubernetes (Orchestration, Auto-Healing, Scaling)' } },
      ],
    },
    glossary: [
      { term: 'Typ-1 vs. Typ-2 Hypervisor', simpleExplanation: { de: 'Typ 1 läuft direkt auf Server-Hardware (Produktiv); Typ 2 läuft als App auf einem Host-OS (Tests/Schule).', en: 'Type 1 runs on bare-metal hardware (production); Type 2 runs on top of a host OS (testing).' } },
      { term: 'Live-Migration (vMotion)', simpleExplanation: { de: 'Verschieben einer laufenden VM auf einen anderen Host im Cluster ohne Ausfallzeit (Shared Storage nötig).', en: 'Moving a running VM to another host with zero downtime (requires shared storage).' } },
      { term: 'Thin vs. Thick Provisioning', simpleExplanation: { de: 'Thin belegt nur real genutzte Daten (Risiko Überbuchung); Thick reserviert sofort 100 %.', en: 'Thin allocates on demand (overcommit risk); Thick reserves 100% upfront.' } },
      { term: 'Snapshot ≠ Backup', simpleExplanation: { de: 'Ein Snapshot friert nur eine Delta-Datei auf demselben Storage ein — stirbt das Storage, sind VM UND Snapshot weg!', en: 'A snapshot only writes a delta on the same storage — if storage dies, VM AND snapshot vanish!' } },
    ],
    readingSections: [
      {
        heading: { de: 'Server-Konsolidierung, HA-Cluster & Quorum', en: 'Server Consolidation, HA Clusters & Quorum' },
        paragraphs: [
          {
            de: 'Durch Virtualisierung laufen 20 VMs auf zwei redundanten Typ-1-Hosts (Proxmox/ESXi/Hyper-V). Im HA-Cluster überwachen sich die Hosts per Heartbeat: Fällt Host A aus, startet Host B die VMs automatisch vom gemeinsamen Shared Storage (SAN/Ceph) neu — vorausgesetzt das Quorum (ungerade Knotenzahl, z. B. 3, gegen Split-Brain) steht.',
            en: 'Virtualization consolidates 20 VMs onto redundant Type-1 hosts. In an HA cluster, surviving nodes auto-restart failed VMs from shared storage (SAN/Ceph) as long as odd-node quorum prevents split-brain.',
          },
        ],
        formulaOrCommand: 'VM = Hardware -> Typ-1 Hypervisor -> Gast-OS -> App   |   Container = Hardware -> Host-OS -> Engine -> App',
      },
      {
        heading: { de: 'Docker-Konzepte: Image, Container & Volumes', en: 'Docker Concepts: Image, Container & Volumes' },
        paragraphs: [
          {
            de: 'Ein Docker-Image ist die unveränderliche Vorlage (Dockerfile). Ein Container ist die laufende Instanz. Persistente Daten (z. B. Datenbanken) gehören zwingend in Docker Volumes, da Container flüchtig sind!',
            en: 'A Docker Image is an immutable template; a Container is a running instance. Always store persistent data in Docker Volumes since containers are ephemeral!',
          },
        ],
        formulaOrCommand: 'docker run -d --name web -p 8080:80 -v webdata:/var/www/html nginx:alpine',
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungspunkte zu Virtualisierung & Containern', en: 'IHK Exam Highlights for Virtualization & Containers' },
      points: [
        { de: 'Wann VM statt Container? Wenn Windows + Linux gemischt auf einem Host laufen ODER maximale Kernel-Isolation nötig ist.', en: 'VM over Container when mixing Windows + Linux on one host OR needing strict kernel isolation.' },
        { de: 'Snapshots niemals wochenlang offen lassen: wachsende Delta-Dateien bremsen I/O und füllen das Storage.', en: 'Never leave snapshots open long-term: growing delta files degrade I/O and fill datastores.' },
        { de: 'Quorum im Cluster: 3 Knoten (oder 2 + Witness) verhindern „Split-Brain“ bei Netzwerktrennung.', en: '3 nodes (or 2 + Witness) guarantee quorum and prevent Split-Brain.' },
      ],
    },
    interactiveLab: {
      type: 'raid_failure_sim',
      prompt: {
        de: 'Simuliere im Ausfall-Labor, wie redundante Storage-Arrays (die Basis jedes HA-Clusters!) Festplattenausfälle überstehen — und wann Redundanz versagt!',
        en: 'Simulate in the Failure Lab how redundant storage arrays (the backbone of HA clusters!) survive drive failures — and when redundancy breaks!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: 'Ein VM-Snapshot vor dem Update ersetzt mein Backup.', en: 'A VM snapshot before patching replaces my backup.' },
        rightUnderstanding: { de: 'Falle! Ein Snapshot liegt auf demselben Storage — bei Hardware-Defekt oder Ransomware sind VM und Snapshot gleichzeitig weg.', en: 'Trap! A snapshot shares the same storage — hardware failure or ransomware wipes both.' },
      },
      {
        wrongThought: { de: 'Container booten genau wie VMs ein eigenes Betriebssystem.', en: 'Containers boot their own full OS like VMs.' },
        rightUnderstanding: { de: 'Nein! Container teilen sich den Host-Kernel (Namespaces + cgroups) und starten daher in Millisekunden.', en: 'No! Containers share the host kernel (namespaces + cgroups), starting in milliseconds.' },
      },
    ],
    workedExample: {
      title: { de: 'Dimensionierung eines 2-Node-HA-Clusters (N+1)', en: 'Sizing a 2-Node HA Cluster (N+1)' },
      steps: [
        { de: '1. Gesamtbedarf aller 10 VMs: 128 GB RAM.', en: '1. Total RAM for 10 VMs: 128 GB.' },
        { de: '2. N+1-Regel: Fällt Host 1 aus, muss Host 2 ALLE VMs allein tragen!', en: '2. N+1 rule: Host 2 must carry ALL VMs alone if Host 1 fails!' },
        { de: '3. +20 % Overhead/Reserve: 128 × 1,2 ≈ 154 GB → jeder Host erhält 192 GB (oder 256 GB) RAM.', en: '3. +20% overhead/headroom: ~154 GB → equip each host with 192 GB (or 256 GB) RAM.' },
      ],
      result: { de: 'Jeder Host ≥ 192 GB RAM (im Normalbetrieb ~40–50 % Last) + kleiner Witness für Quorum.', en: 'Each host ≥ 192 GB RAM (~40–50% normal load) + lightweight quorum witness.' },
    },
    miniChecks: [
      {
        question: { de: 'Welcher Hypervisor-Typ gehört in ein produktives Firmen-Rechenzentrum?', en: 'Which hypervisor type belongs in a production enterprise data center?' },
        options: [{ de: 'Typ-1-Hypervisor (Bare-Metal, z. B. Proxmox/ESXi)', en: 'Type-1 Hypervisor (Bare-Metal, e.g. Proxmox/ESXi)' }, { de: 'Typ-2-Hypervisor (VirtualBox)', en: 'Type-2 Hypervisor (VirtualBox)' }, { de: 'Browser-Emulator', en: 'Browser emulator' }, { de: 'BIOS-Simulator', en: 'BIOS simulator' }],
        correctIndex: 0,
        feedback: { de: 'Genau! Typ-1-Hypervisoren laufen direkt auf der Hardware ohne Host-OS-Overhead.', en: 'Right! Type-1 hypervisors run directly on bare-metal hardware.' },
      },
      {
        question: { de: 'Was ist der Hauptunterschied zwischen VM und Docker-Container?', en: 'What is the core difference between a VM and a Docker container?' },
        options: [{ de: 'Container brauchen immer Windows', en: 'Containers always require Windows' }, { de: 'Container teilen sich den Host-Kernel; VMs booten je ein eigenes Gast-OS', en: 'Containers share the host kernel; VMs boot their own guest OS' }, { de: 'VMs haben kein Netzwerk', en: 'VMs have no network' }, { de: 'Container sind langsamer', en: 'Containers are slower' }],
        correctIndex: 1,
        feedback: { de: 'Perfekt auf den Punkt gebracht!', en: 'Spot on!' },
      },
    ],
    nextAction: {
      label: { de: 'Virtualisierungs-Quiz spielen', en: 'Play Virtualization Quiz' },
      targetView: 'game-rapid-quiz',
    },
  },
];
