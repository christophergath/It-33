import type { ClassroomLesson } from '../../types/classroom';

/**
 * 5 High-Yield IHK FISI Lessons (Part A, Orders 64–68):
 * 64. Netzwerktopologien, Duplex & Zugriffsverfahren (CSMA/CD vs. CSMA/CA) [einstieg · LF3]
 * 65. Schutzbedarfsanalyse, Risikomanagement & Notfallplanung (BSI 200-2/200-4) [ap1 · LF4]
 * 66. Git-Versionskontrolle, Softwaretests & Clean Code für Admins [ap1 · LF5]
 * 67. Moderne Schnittstellen, Displays & Peripherie (USB-C, DisplayPort, Drucker) [ap1 · LF2]
 * 68. Dynamisches Routing & Hochverfügbarkeit: OSPF, BGP, LACP & HSRP/VRRP [ap2 · LF9]
 */
export const IHK_EXPANSION_LESSONS_A: ClassroomLesson[] = [
  // =========================================================================
  // 64. NETZWERKTOPOLOGIEN, DUPLEX & ZUGRIFFSVERFAHREN
  // =========================================================================
  {
    id: 'les_ihk_netzwerk_topologien',
    order: 64,
    stage: 'einstieg',
    lernfeld: 'lf3',
    subject: 'netzwerk',
    moduleId: 'M1',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    estimatedMinutes: 20,
    title: {
      de: 'Netzwerktopologien, Duplex & Zugriffsverfahren (CSMA/CD vs. CSMA/CA)',
      en: 'Network Topologies, Duplex Modes & Access Control (CSMA/CD vs. CSMA/CA)',
    },
    subtitle: {
      de: 'Stern, Ring, Bus, Masche, Voll-/Halbduplex und wie Geräte im Kabel oder WLAN geordnet sprechen',
      en: 'Star, ring, bus, mesh, full/half duplex, and how wired and wireless devices avoid collisions',
    },
    keyTakeaway: {
      de: 'Heutige LANs nutzen fast immer eine physische Sterntopologie mit Switches (Vollduplex = keine Kollisionen). Im WLAN teilen sich alle die Luft — deshalb verhindert CSMA/CA Kollisionen im Voraus!',
      en: 'Modern LANs use a physical star topology with full-duplex switches (collision-free). Wi-Fi shares the air medium, so CSMA/CA avoids collisions beforehand!',
    },
    learningObjectives: [
      {
        de: 'Physische und logische Topologien (Stern, Bus, Ring, Baum, Voll-/Teilmasche) anhand von Ausfallsicherheit und Kabelbedarf vergleichen',
        en: 'Compare physical and logical topologies (star, bus, ring, tree, full/partial mesh) by resilience and cabling cost',
      },
      {
        de: 'Die Vollmaschen-Formel n·(n−1)/2 sicher anwenden und Single Points of Failure (SPOF) erkennen',
        en: 'Apply the full-mesh link formula n·(n−1)/2 and identify Single Points of Failure (SPOF)',
      },
      {
        de: 'Simplex, Halbduplex und Vollduplex sowie Kollisions- vs. Broadcast-Domänen klar voneinander abgrenzen',
        en: 'Distinguish simplex, half-duplex, and full-duplex plus collision vs. broadcast domains',
      },
      {
        de: 'CSMA/CD (klassisches Kabel-Ethernet) und CSMA/CA (WLAN inkl. RTS/CTS) prüfungssicher erklären',
        en: 'Explain CSMA/CD (legacy wired Ethernet) vs. CSMA/CA (Wi-Fi including RTS/CTS) for exams',
      },
    ],
    everydayAnalogy: {
      title: {
        de: 'Wie Kinder auf dem Schulhof miteinander sprechen',
        en: 'How Kids Talk to Each Other in the Schoolyard',
      },
      story: {
        de: 'Stell dir fünf Kinder auf dem Schulhof vor, die sich Nachrichten weitergeben wollen. Wenn alle an einem einzigen Seil-Telefon hängen (Bus), darf immer nur ein Kind reden — reden zwei gleichzeitig, gibt es nur Kabelsalat. Mit einem netten Lehrer in der Mitte (Stern-Switch) kann jedes Kind direkt über die Mitte sprechen.',
        en: 'Imagine five kids in a schoolyard passing messages. Sharing one string telephone (bus) means only one kid can talk at a time. With a helpful coordinator in the middle (star switch), everyone gets a clean private line.',
      },
      simpleStory: [
        {
          de: 'Stell dir vor, deine Schulklasse spielt Stille Post — aber diesmal wollt ihr wirklich schnell und sicher Nachrichten austauschen. Ihr könnt euch dafür ganz unterschiedlich aufstellen: im Kreis (Ring), alle an einer einzigen langen Schnur (Bus), alle um einen Lehrer in der Mitte herum (Stern) oder so, dass jedes Kind eine eigene Schnur zu jedem anderen Kind spannt (Vollmasche). Genau diese Aufstellung nennt man in der IT eine Netzwerktopologie!',
          en: 'Imagine your school class wants to pass messages quickly and safely. You can stand in a circle (ring), along one shared string (bus), around a teacher in the middle (star), or stretch a private string between every pair of kids (full mesh). In IT, that exact layout is called a network topology!',
        },
        {
          de: 'Wenn ihr alle in einem dunklen Zimmer per Funkgerät sprecht (wie im WLAN), könnt ihr euch nicht sehen. Bevor ein Kind losplappert, horcht es kurz in den Raum, wartet einen winzigen Moment und sagt erst dann seinen Satz — sonst reden zwei Kinder gleichzeitig und niemand versteht ein Wort. Genau so funktioniert CSMA/CA im WLAN: Erst lauschen, kurz warten, dann sprechen und am Ende ein kurzes „Verstanden!“ zurückbekommen.',
          en: 'When everyone talks on walkie-talkies in a dark room (like Wi-Fi), you cannot see each other. Before speaking, a kid listens quietly, waits a tiny random moment, and only then speaks — otherwise two voices collide. That is exactly how Wi-Fi CSMA/CA works: listen first, wait briefly, speak, and wait for an acknowledgement.',
        },
        {
          de: 'Bei einem modernen Kabel mit einem Switch in der Mitte ist es noch viel cooler: Jedes Kind hat zwei getrennte Rohre zum Lehrer — eins zum Hineinsprechen und eins zum Zuhören (Vollduplex). Dadurch kann jedes Kind gleichzeitig reden und zuhören, ganz ohne Zusammenstöße!',
          en: 'With modern cables and a central switch it is even better: every kid has two separate tubes to the teacher — one for speaking and one for listening (full duplex). Everyone can talk and listen at the exact same time with zero collisions!',
        },
      ],
      howItWorksSteps: [
        {
          de: '1. Form wählen (Topologie): Im Büro stehen alle PCs sternförmig an einem Switch — geht ein PC-Kabel kaputt, arbeiten alle anderen problemlos weiter.',
          en: '1. Pick the layout (topology): Office PCs connect in a star to a switch — if one cable breaks, every other PC keeps working.',
        },
        {
          de: '2. Richtung festlegen (Duplex): Beim Walkie-Talkie spricht immer nur einer (Halbduplex); beim Telefon können beide gleichzeitig reden (Vollduplex).',
          en: '2. Set the direction (duplex): Walkie-talkies take turns (half duplex); telephones let both sides talk at once (full duplex).',
        },
        {
          de: '3. Verkehrsregeln einhalten (CSMA): Teilen sich mehrere Geräte ein Medium (WLAN oder alter Hub), horchen sie zuerst, ob die Leitung frei ist.',
          en: '3. Follow traffic rules (CSMA): Whenever devices share one medium (Wi-Fi or old hub), they listen first before transmitting.',
        },
        {
          de: '4. Ausfallschutz planen (Masche): Wichtige Server oder Rechenzentren bekommen mehrere Wege (vermascht), damit kein einzelnes Kabel alles lahmlegt.',
          en: '4. Plan redundancy (mesh): Core switches and data centers get multiple paths (meshed) so no single broken cable stops everything.',
        },
      ],
      ahaMoment: {
        de: 'Aha-Moment: Die Topologie ist der Straßenplan deines Netzwerks — ein Stern ist super übersichtlich, eine Masche ist wie mehrere Ausweichstraßen bei Stau, und Vollduplex ist eine zweispurige Autobahn statt einer engen Einbahnstraße!',
        en: 'Aha moment: Topology is your network road map — a star is neat and simple, a mesh gives detour roads when one breaks, and full duplex turns a one-lane bridge into a two-lane highway!',
      },
      mapping: [
        { everyday: { de: 'Alle Kinder verbunden mit einem Lehrer in der Mitte', en: 'All kids linked to a teacher in the middle' }, itConcept: { de: 'Sterntopologie (PCs am Switch)', en: 'Star Topology (PCs on a Switch)' } },
        { everyday: { de: 'Walkie-Talkie („Over!“) vs. normales Telefon', en: 'Walkie-talkie ("Over!") vs. normal telephone' }, itConcept: { de: 'Halbduplex vs. Vollduplex', en: 'Half-Duplex vs. Full-Duplex' } },
        { everyday: { de: 'Erst lauschen, ob jemand redet, bevor man spricht', en: 'Listening before speaking in a shared room' }, itConcept: { de: 'CSMA/CA (Carrier Sense Multiple Access / Collision Avoidance)', en: 'CSMA/CA (Collision Avoidance in Wi-Fi)' } },
        { everyday: { de: 'Mehrere Brücken über einen Fluss als Ausweichroute', en: 'Multiple bridges across a river as detour routes' }, itConcept: { de: 'Vermaschte Topologie / Redundanz (kein SPOF)', en: 'Mesh Topology / Redundancy (no SPOF)' } },
      ],
    },
    glossary: [
      { term: 'Physische vs. logische Topologie', simpleExplanation: { de: 'Physisch = wie die Kabel real verlegt sind; logisch = wie die Datenpakete tatsächlich fließen (z. B. ein Hub ist physisch ein Stern, aber logisch ein Bus).', en: 'Physical = how cables are wired; logical = how data actually flows (e.g., a hub is a physical star but logical bus).' } },
      { term: 'SPOF (Single Point of Failure)', simpleExplanation: { de: 'Ein einzelnes Bauteil (z. B. ein einziger Core-Switch), dessen Ausfall das gesamte Netzwerk lahmlegt.', en: 'A single component (such as one sole core switch) whose failure takes down the entire network.' } },
      { term: 'Kollisionsdomäne', simpleExplanation: { de: 'Netzwerkbereich, in dem zwei gleichzeitig gesendete Frames kollidieren können. Jeder Switch-Port bildet seine eigene Kollisionsdomäne!', en: 'Network segment where simultaneous frames can collide. Every switch port creates its own collision domain!' } },
      { term: 'CSMA/CD vs. CSMA/CA', simpleExplanation: { de: 'CD = Collision Detection (erkennen & abbrechen im alten Kabel-Bus); CA = Collision Avoidance (vorher vermeiden im WLAN, weil man während des Sendens nicht gleichzeitig hören kann).', en: 'CD = Collision Detection (legacy wired bus); CA = Collision Avoidance (Wi-Fi, because radios cannot listen while transmitting).' } },
      { term: 'Hidden-Node-Problem', simpleExplanation: { de: 'Zwei WLAN-Clients sehen beide den Access Point, aber nicht einander — sie senden gleichzeitig. Lösung: RTS/CTS-Reservierung!', en: 'Two Wi-Fi clients see the Access Point but not each other and collide. Solved by RTS/CTS handshaking!' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die 5 klassischen Netzwerktopologien & die Vollmaschen-Formel', en: 'The 5 Classic Network Topologies & Full-Mesh Formula' },
        paragraphs: [
          {
            de: 'In der IHK-Abschlussprüfung müssen Sie Netzwerktopologien nicht nur benennen, sondern fundiert nach Ausfallsicherheit, Erweiterbarkeit, Leitungsaufwand und Kosten bewerten. Während Bus- und Ringtopologien im klassischen LAN heute fast vollständig durch den Stern (Access-Ebene) und vermaschte Strukturen (Core/Distribution/WAN) abgelöst wurden, tauchen alle fünf Formen regelmäßig in Vergleichs- und Rechenaufgaben auf.',
            en: 'In IHK exams you must not only name topologies but evaluate them by resilience, scalability, cable count, and cost. While bus and ring LANs have been replaced by stars (access) and meshes (core/WAN), all five appear frequently in comparison and calculation tasks.',
          },
          {
            de: 'Bei einer Vollmasche (Full Mesh) ist jeder der n Knoten direkt mit jedem anderen Knoten verbunden. Das garantiert maximale Ausfallsicherheit ohne zentralen SPOF, lässt den Verkabelungs- und Portaufwand jedoch quadratisch explodieren. Im Rechenzentrum und Backbone setzt man daher meist eine Teilmasche (Partial Mesh) oder Spine-Leaf-Architektur ein.',
            en: 'In a full mesh, every one of n nodes links directly to every other node, giving maximum resilience without a central SPOF, though link counts grow quadratically. Data centers therefore favor partial meshes or spine-leaf fabrics.',
          },
        ],
        bulletPoints: [
          { de: 'Sterntopologie: Sehr leicht erweiterbar, defektes Endgerät stört niemanden — aber der zentrale Switch ist ein SPOF (Lösung: Switch-Stacking / redundanter Core).', en: 'Star: Easy to expand and isolates single cable faults — central switch is a SPOF (mitigated via stacking/dual cores).' },
          { de: 'Baumtopologie: Hierarchisch verbundene Sterne (Core → Distribution → Access), typisch für strukturierte Gebäudeverkabelung nach EN 50173.', en: 'Tree: Hierarchically linked stars (Core → Distribution → Access), standard for EN 50173 campus cabling.' },
          { de: 'Bus (historisch, Koax + Abschlusswiderstände) & Ring (Token Passing): Heute fast nur noch in Feldbussen (Industrie/CAN) oder redundanten Glasfaser-Ringen im WAN/MAN.', en: 'Bus (legacy coax with terminators) & Ring (token passing): Today mostly in industrial fieldbuses or resilient metro fiber rings.' },
        ],
        formulaOrCommand: 'Verbindungen bei Vollmasche:  V = n · (n − 1) / 2   (z. B. n = 6 Standorte → 6 · 5 / 2 = 15 Leitungen)',
        comparisonTable: {
          caption: { de: 'IHK-Vergleich der wichtigsten Netzwerktopologien', en: 'IHK Comparison of Core Network Topologies' },
          headers: [
            { de: 'Topologie', en: 'Topology' },
            { de: 'Ausfallsicherheit', en: 'Resilience' },
            { de: 'Kabelaufwand', en: 'Cabling Cost' },
            { de: 'Typischer Einsatz', en: 'Typical Use Case' },
          ],
          rows: [
            [
              { de: 'Stern', en: 'Star' },
              { de: 'Hoch bei Endgeräten, aber zentraler Switch = SPOF', en: 'High for endpoints, central switch = SPOF' },
              { de: 'Mittel (n Leitungen)', en: 'Medium (n links)' },
              { de: 'Büro-LAN (Access-Switch)', en: 'Office LAN (Access switch)' },
            ],
            [
              { de: 'Baum (Erweiterter Stern)', en: 'Tree (Extended Star)' },
              { de: 'Ausfall eines Verteilers trifft ganze Etage', en: 'Distributor outage affects one floor' },
              { de: 'Mittel, gut skalierbar', en: 'Medium, highly scalable' },
              { de: 'Campus / Gebäudeverkabelung', en: 'Campus / building cabling' },
            ],
            [
              { de: 'Teilmasche', en: 'Partial Mesh' },
              { de: 'Sehr hoch (mehrere Redundanzpfade)', en: 'Very high (redundant paths)' },
              { de: 'Hoch, aber wirtschaftlich', en: 'High yet economical' },
              { de: 'Core-Switches, WAN-Standorte', en: 'Core switches, WAN sites' },
            ],
            [
              { de: 'Vollmasche', en: 'Full Mesh' },
              { de: 'Maximal (kein SPOF)', en: 'Maximum (no SPOF)' },
              { de: 'Sehr hoch: n·(n−1)/2', en: 'Very high: n·(n−1)/2' },
              { de: 'Kleine HA-Cluster, SD-WAN-Kern', en: 'Small HA clusters, core SD-WAN' },
            ],
          ],
        },
      },
      {
        heading: { de: 'Betriebsarten: Simplex, Halbduplex und Vollduplex', en: 'Transmission Modes: Simplex, Half-Duplex, and Full-Duplex' },
        paragraphs: [
          {
            de: 'Die Übertragungsrichtung auf einer Leitung bestimmt direkt die effektiv nutzbare Bandbreite und ob Kollisionen überhaupt entstehen können. Moderne Twisted-Pair- und Glasfaser-Verbindungen an Switches laufen standardmäßig im Vollduplex-Modus (Auto-Negotiation), wodurch ein 1-Gbit/s-Port gleichzeitig 1 Gbit/s senden und 1 Gbit/s empfangen kann.',
            en: 'Transmission direction determines effective throughput and whether collisions can occur. Modern switch links negotiate Full Duplex automatically, allowing a 1 Gbps port to transmit 1 Gbps and receive 1 Gbps simultaneously.',
          },
        ],
        bulletPoints: [
          { de: 'Simplex (Einbahnstraße): Daten fließen strikt in eine Richtung (Beispiele: Rundfunk, GPS-Satellit, Tastatur zum PC).', en: 'Simplex (one-way): Data flows strictly in one direction (radio broadcast, GPS, keyboard to PC).' },
          { de: 'Halbduplex (Wechselbetrieb): Beide Richtungen möglich, aber nie gleichzeitig (Beispiele: Walkie-Talkie, WLAN, veralteter Hub).', en: 'Half-Duplex (alternating): Both directions possible, never simultaneously (walkie-talkie, Wi-Fi, legacy hub).' },
          { de: 'Vollduplex (Gegenbetrieb): Gleichzeitiges Senden und Empfangen über getrennte Adernpaare oder Fasern (Beispiele: Switch-Ethernet, Telefon).', en: 'Full-Duplex (simultaneous): Simultaneous send and receive over separate wire pairs or fibers (switched Ethernet, phone).' },
        ],
        deepDive: {
          de: 'FISI-Störungsfall Duplex-Mismatch: Steht ein Switch-Port fest auf „100/Full“ und die Netzwerkkarte auf „Auto“, fällt die Gegenseite auf „Half“ zurück! Folge: Extreme Late Collisions, lahmer Durchsatz (~5 Mbit/s statt 100) und CRC-Fehler im Interface-Log.',
          en: 'Classic troubleshooting trap (Duplex Mismatch): Hardcoding one side to Full while leaving the other on Auto forces Half Duplex on the Auto side — causing late collisions, CRC errors, and terrible throughput!',
        },
      },
      {
        heading: { de: 'Kollisionsdomänen vs. Broadcast-Domänen sauber trennen', en: 'Separating Collision Domains vs. Broadcast Domains' },
        paragraphs: [
          {
            de: 'Eine der häufigsten IHK-Skizzenaufgaben zeigt eine kleine Netzwerktopologie mit Hubs, Switches und einem Router und fragt: „Wie viele Kollisions- und wie viele Broadcast-Domänen gibt es hier?“ Mit zwei eisernen Regeln lösen Sie diese Aufgabe in zehn Sekunden fehlerfrei.',
            en: 'A staple IHK diagram question shows hubs, switches, and a router and asks how many collision and broadcast domains exist. Two ironclad rules solve it in ten seconds.',
          },
        ],
        bulletPoints: [
          { de: 'Hub (Layer 1): Vergrößert sowohl die Kollisions- als auch die Broadcast-Domäne — alle Ports teilen sich 1 Kollisionsdomäne.', en: 'Hub (Layer 1): Extends both collision and broadcast domains — all ports share 1 collision domain.' },
          { de: 'Switch (Layer 2): Trennt Kollisionsdomänen (jeder aktive Port = 1 eigene Kollisionsdomäne), leitet Broadcasts aber innerhalb desselben VLANs an alle Ports weiter.', en: 'Switch (Layer 2): Splits collision domains (each port = 1 collision domain), but floods broadcasts across the same VLAN.' },
          { de: 'Router / Layer-3-Switch / VLAN-Grenze: Trennen Broadcast-Domänen! Jeder Router-Port und jedes VLAN bildet eine eigene Broadcast-Domäne.', en: 'Router / L3 Switch / VLAN boundary: Separates broadcast domains! Every router interface and VLAN forms its own broadcast domain.' },
        ],
        formulaOrCommand: 'Merksatz:  Hub = 1 KD / 1 BD  |  Switch = je Port 1 KD, aber 1 BD (pro VLAN)  |  Router = trennt BD & KD',
      },
      {
        heading: { de: 'Zugriffsverfahren: CSMA/CD (Ethernet) vs. CSMA/CA (WLAN)', en: 'Medium Access Control: CSMA/CD (Ethernet) vs. CSMA/CA (Wi-Fi)' },
        paragraphs: [
          {
            de: 'Sobald sich mehrere Teilnehmer ein gemeinsames Übertragungsmedium teilen (Shared Medium), braucht es eine Gesprächsregel. Im alten Halbduplex-Ethernet nutzte man CSMA/CD: Geräte senden los, sobald die Leitung frei ist, messen aber gleichzeitig den Pegel. Bei einer Kollision senden sie ein Jam-Signal, brechen ab und warten eine zufällige Backoff-Zeit (Binary Exponential Backoff).',
            en: 'Whenever devices share a medium, access rules are mandatory. Legacy half-duplex Ethernet used CSMA/CD: stations transmit when idle, detect voltage collisions, send a jam signal, and back off randomly.',
          },
          {
            de: 'Im WLAN (IEEE 802.11) funktioniert Kollisionserkennung physikalisch nicht, weil die eigene Sendeantenne den viel schwächeren Empfangspegel fremder Stationen übertönt. Deshalb nutzt WLAN CSMA/CA (Collision Avoidance): Nach einer freien Pause (DIFS) wartet jedes Gerät eine zufällige Zeitspanne (Backoff), sendet das Datenpaket und wartet zwingend auf ein ACK des Empfängers. Bei versteckten Stationen (Hidden Nodes) reserviert RTS/CTS den Funkkanal vorab.',
            en: 'In Wi-Fi (IEEE 802.11), a transmitting radio drowns out faint incoming signals so collision detection fails. Wi-Fi therefore uses CSMA/CA: wait DIFS + random backoff, transmit, and require an explicit ACK. Optional RTS/CTS solves the Hidden Node problem.',
          },
        ],
        bulletPoints: [
          { de: 'CSMA/CD (Collision Detection): Im modernen Vollduplex-Switched-Ethernet faktisch inaktiv, da keine Kollisionen mehr auftreten.', en: 'CSMA/CD (Collision Detection): Effectively inactive on modern full-duplex switched Ethernet.' },
          { de: 'CSMA/CA (Collision Avoidance): Pflicht im WLAN — jedes Datenpaket erfordert ein ACK; bleibt es aus, wird erneut gesendet.', en: 'CSMA/CA (Collision Avoidance): Mandatory in Wi-Fi — every frame requires an ACK or gets retransmitted.' },
          { de: 'RTS/CTS (Request to Send / Clear to Send): Verhindert Kollisionen durch Hidden Nodes, kostet aber zusätzlichen Funk-Overhead.', en: 'RTS/CTS: Prevents Hidden Node collisions at the cost of extra airtime overhead.' },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_mesh_formula',
        sentenceBefore: { de: 'Für eine Vollmasche mit 5 Standorten werden nach der Formel n·(n−1)/2 genau', en: 'For a full mesh of 5 sites, the formula n·(n−1)/2 requires exactly' },
        sentenceAfter: { de: 'direkte Punkt-zu-Punkt-Verbindungen benötigt.', en: 'direct point-to-point links.' },
        options: [
          { de: '10 Verbindungen', en: '10 links' },
          { de: '20 Verbindungen', en: '20 links' },
          { de: '5 Verbindungen', en: '5 links' },
        ],
        correctIndex: 0,
        explanation: {
          de: '5 · (5 − 1) / 2 = 5 · 4 / 2 = 10 Verbindungen. Die Division durch 2 verhindert, dass A↔B doppelt gezählt wird.',
          en: '5 × (5 − 1) / 2 = 10 links. Dividing by 2 avoids double-counting each bidirectional link.',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungskern: Topologien & Medienzugriff', en: 'IHK Exam Core: Topologies & Access Control' },
      points: [
        { de: 'Unterscheide strikt physische Topologie (Kabelverlauf) und logische Topologie (Datenfluss) — ein Hub verkabelt sternförmig, verhält sich aber logisch wie ein Bus!', en: 'Distinguish physical vs. logical topology — a hub is wired like a star but behaves logically like a bus!' },
        { de: 'Bei WLAN-Planung immer begründen, warum CSMA/CA statt CSMA/CD nötig ist (Halbduplex-Funkmedium, Senden übertönt Empfangen, Hidden-Node-Problem).', en: 'In Wi-Fi questions always explain why CSMA/CA replaces CSMA/CD (half-duplex radio, cannot detect while transmitting, hidden nodes).' },
        { de: 'Jeder Switch-Port beendet eine Kollisionsdomäne; erst ein Router (oder VLAN) beendet eine Broadcast-Domäne.', en: 'Every switch port breaks up collision domains; only a router (or VLAN) separates broadcast domains.' },
      ],
    },
    references: [
      {
        title: { de: 'Wikipedia: Netzwerktopologie', en: 'Wikipedia: Network topology' },
        url: 'https://de.wikipedia.org/wiki/Topologie_(Rechnernetz)',
        source: 'Wikipedia',
        summary: { de: 'Übersicht zu physischen und logischen Topologien inkl. Vollmaschen-Berechnung.', en: 'Overview of physical and logical topologies including mesh math.' },
      },
      {
        title: { de: 'Wikipedia: CSMA/CA & Hidden-Node-Problem', en: 'Wikipedia: CSMA/CA & Hidden Node' },
        url: 'https://de.wikipedia.org/wiki/Carrier_Sense_Multiple_Access/Collision_Avoidance',
        source: 'Wikipedia',
        summary: { de: 'Detaillierte Funktionsweise von CSMA/CA, DIFS, Backoff und RTS/CTS im WLAN.', en: 'Detailed walkthrough of CSMA/CA, DIFS, backoff, and RTS/CTS in Wi-Fi.' },
      },
    ],
    interactiveLab: {
      type: 'vlan_routing_sim',
      preset: 'broadcast',
      prompt: {
        de: 'Teste in der interaktiven Topologie, wie weit ein Broadcast im Switch läuft und warum erst ein VLAN oder Router die Broadcast-Domäne begrenzt.',
        en: 'Test in the interactive topology how far a broadcast travels across switches and how VLANs or routers isolate broadcast domains.',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Ein Switch trennt Broadcast-Domänen genauso wie ein Router.“', en: '"A switch separates broadcast domains just like a router."' },
        rightUnderstanding: { de: 'Nein! Ohne VLANs leitet ein Switch jeden Broadcast an alle anderen Ports weiter. Ein Switch trennt nur Kollisionsdomänen!', en: 'No! Without VLANs a switch floods every broadcast to all other ports. A switch only separates collision domains!' },
      },
      {
        wrongThought: { de: '„Bei 6 Standorten braucht eine Vollmasche 6 × 5 = 30 Leitungen.“', en: '"6 sites in a full mesh need 6 × 5 = 30 links."' },
        rightUnderstanding: { de: 'Immer durch 2 teilen! Die Verbindung München–Berlin ist dieselbe wie Berlin–München → 6 × 5 / 2 = 15 Leitungen.', en: 'Always divide by 2! Link A–B is the same wire as B–A → 6 × 5 / 2 = 15 links.' },
      },
    ],
    workedExample: {
      title: { de: 'Kollisions- & Broadcast-Domänen in einer Zweigstelle zählen', en: 'Counting Collision & Broadcast Domains in a Branch Office' },
      steps: [
        { de: 'Aufbau: 1 Router verbindet über 2 LAN-Ports zwei Abteilungen (Switch A mit 8 PCs, Switch B mit 4 PCs und 1 alten 4-Port-Hub mit 3 Druckern).', en: 'Setup: 1 router connects two departments via 2 LAN interfaces (Switch A with 8 PCs; Switch B with 4 PCs plus 1 legacy hub with 3 printers).' },
        { de: 'Broadcast-Domänen: Der Router hat 2 aktive LAN-Interfaces (keine weiteren VLANs) → genau 2 Broadcast-Domänen.', en: 'Broadcast domains: The router has 2 active LAN interfaces (no extra VLANs) → exactly 2 broadcast domains.' },
        { de: 'Kollisionsdomänen an Switch A: 8 PC-Ports + 1 Uplink zum Router = 9 Kollisionsdomänen.', en: 'Collision domains on Switch A: 8 PC ports + 1 router uplink = 9 collision domains.' },
        { de: 'Kollisionsdomänen an Switch B: 4 PC-Ports + 1 Uplink zum Router + 1 Port zum Hub (alle 3 Drucker am Hub teilen sich diese eine KD!) = 6 Kollisionsdomänen.', en: 'Collision domains on Switch B: 4 PC ports + 1 router uplink + 1 hub port (all 3 printers on the hub share that single CD!) = 6 collision domains.' },
      ],
      result: { de: 'Insgesamt: 2 Broadcast-Domänen und 9 + 6 = 15 Kollisionsdomänen.', en: 'Total: 2 broadcast domains and 9 + 6 = 15 collision domains.' },
    },
    miniChecks: [
      {
        question: { de: 'Wie viele direkte Punkt-zu-Punkt-Verbindungen erfordert eine vollständig vermaschte Topologie mit 8 Standorten?', en: 'How many direct point-to-point links does a full mesh with 8 sites require?' },
        options: [
          { de: '28 Verbindungen', en: '28 links' },
          { de: '56 Verbindungen', en: '56 links' },
          { de: '16 Verbindungen', en: '16 links' },
          { de: '64 Verbindungen', en: '64 links' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Perfekt gerechnet: 8 · (8 − 1) / 2 = 8 · 7 / 2 = 28 Leitungen.',
          en: 'Spot on: 8 × (8 − 1) / 2 = 28 links.',
        },
      },
      {
        question: { de: 'Warum verwendet WLAN (IEEE 802.11) CSMA/CA statt CSMA/CD?', en: 'Why does Wi-Fi (IEEE 802.11) use CSMA/CA instead of CSMA/CD?' },
        options: [
          { de: 'Weil ein Funkmodul beim Senden das eigene Signal nicht von schwachen fremden Signalen trennen und Kollisionen daher nicht zuverlässig erkennen kann.', en: 'Because a radio cannot reliably detect weak incoming collisions while transmitting on the same frequency.' },
          { de: 'Weil WLAN grundsätzlich im Vollduplex-Modus arbeitet.', en: 'Because Wi-Fi always operates in full-duplex mode.' },
          { de: 'Weil CSMA/CD nur für IPv6 zugelassen ist.', en: 'Because CSMA/CD is only allowed for IPv6.' },
          { de: 'Weil WLAN keine MAC-Adressen verwendet.', en: 'Because Wi-Fi does not use MAC addresses.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! Im Funkmedium ist Kollisionserkennung unmöglich — daher vermeidet CSMA/CA Kollisionen per Backoff, ACK und optionalem RTS/CTS.',
          en: 'Exactly! Collision detection is infeasible on shared radio frequencies, so CSMA/CA avoids collisions via backoff, ACKs, and optional RTS/CTS.',
        },
      },
      {
        question: { de: 'Welche Aussage zu einem modernen Vollduplex-Switch ohne VLANs stimmt?', en: 'Which statement about a modern full-duplex switch without VLANs is true?' },
        options: [
          { de: 'Er trennt Kollisionsdomänen pro Port, bildet aber eine gemeinsame Broadcast-Domäne.', en: 'It separates collision domains per port, while keeping one shared broadcast domain.' },
          { de: 'Er trennt sowohl Kollisions- als auch Broadcast-Domänen pro Port.', en: 'It separates both collision and broadcast domains per port.' },
          { de: 'Alle Ports teilen sich eine einzige Kollisionsdomäne.', en: 'All ports share a single collision domain.' },
          { de: 'Er leitet Pakete anhand von IP-Routing-Tabellen weiter.', en: 'It forwards packets using IP routing tables.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! Jeder Switch-Port ist eine eigene Kollisionsdomäne; Broadcasts werden aber erst an einer Layer-3- bzw. VLAN-Grenze gestoppt.',
          en: 'Right! Each switch port is its own collision domain, whereas broadcasts only stop at a Layer-3 or VLAN boundary.',
        },
      },
    ],
    feynmanKeywords: ['Sterntopologie', 'Vollmasche', 'Vollduplex', 'Kollisionsdomäne', 'CSMA/CA', 'SPOF'],
    nextAction: { label: { de: 'Direkt im Netzwerk-Quiz üben', en: 'Practice in Network Quiz' }, targetView: 'game-rapid-quiz' },
  },

  // =========================================================================
  // 65. SCHUTZBEDARFSANALYSE, RISIKOMANAGEMENT & NOTFALLPLANUNG
  // =========================================================================
  {
    id: 'les_ihk_schutzbedarf_risiko',
    order: 65,
    stage: 'ap1',
    lernfeld: 'lf4',
    subject: 'sicherheit',
    moduleId: 'M6',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    estimatedMinutes: 20,
    title: {
      de: 'Schutzbedarfsanalyse, Risikomanagement & Notfallplanung (BSI 200-2 / 200-4)',
      en: 'Protection Needs Analysis, Risk Management & BCM (BSI 200-2 / 200-4)',
    },
    subtitle: {
      de: 'Schutzbedarf (Normal/Hoch/Sehr hoch), Maximumprinzip, Risikomatrix und Business Continuity (MTPD/RTO/RPO)',
      en: 'Protection levels, maximum principle, risk matrix, and business continuity (MTPD/RTO/RPO)',
    },
    keyTakeaway: {
      de: 'Erst wird der Schutzbedarf nach Vertraulichkeit, Integrität und Verfügbarkeit bestimmt (Maximumprinzip + Kumulation beachten!), dann steuert man Risiken gezielt mit 4 Strategien und sichert kritische Prozesse über BCM/Notfallpläne ab.',
      en: 'First determine protection needs for CIA (applying maximum and accumulation principles), then handle risks using 4 strategies and protect vital processes with BCM.',
    },
    learningObjectives: [
      {
        de: 'Die drei BSI-Schutzbedarfskategorien (Normal, Hoch, Sehr hoch) auf konkrete Geschäftsprozesse und IT-Systeme anwenden',
        en: 'Apply the three BSI protection levels (Normal, High, Very High) to business processes and IT assets',
      },
      {
        de: 'Maximumprinzip, Kumulationseffekt und Verteilungseffekt bei der Schutzbedarfsvererbung sauber unterscheiden',
        en: 'Distinguish Maximum Principle, Accumulation Effect, and Distribution Effect during protection inheritance',
      },
      {
        de: 'Risiken über Schadenshöhe × Eintrittswahrscheinlichkeit bewerten und die 4 Risikostrategien zuordnen',
        en: 'Evaluate risk via Impact × Likelihood and select among the 4 risk treatment strategies',
      },
      {
        de: 'Business Continuity Management (BSI 200-4) mit BIA, MTPD, RTO und RPO sicher erklären',
        en: 'Explain Business Continuity Management (BSI 200-4) including BIA, MTPD, RTO, and RPO',
      },
    ],
    everydayAnalogy: {
      title: {
        de: 'Der Schulrucksack, das Sparschwein und der Notfall-Schlüssel',
        en: 'The School Backpack, Piggy Bank, and Spare Key',
      },
      story: {
        de: 'Nicht jeder Gegenstand zu Hause braucht denselben Schutz: Deine alten Comic-Hefte liegen offen im Regal (Normal), dein Fahrrad bekommt ein gutes Schloss (Hoch), und das gesammelte Geburtstagsgeld kommt in den abgeschlossenen Tresor (Sehr hoch). Legst du aber den Tresorschlüssel in deinen normalen Schulrucksack, muss plötzlich auch der Rucksack extrem gut bewacht werden!',
        en: 'Not everything at home needs the same security: old comics sit on a shelf (Normal), your bike gets a strong lock (High), and birthday savings go in a locked safe (Very High). Put the safe key inside your backpack, and suddenly the backpack needs high protection too!',
      },
      simpleStory: [
        {
          de: 'Stell dir vor, du passt auf ein kleines Baumhaus auf. Darin liegen drei Dinge: ein paar alte Stifte, ein nagelneues Fahrrad und eine Kiste mit dem geheimen Schatz der ganzen Nachbarschaft. Du würdest niemals eine teure Alarmanlage nur für drei alte Stifte kaufen — aber für die Schatzkiste schon! Genau das ist in einer Firma die Schutzbedarfsanalyse: Man schaut zuerst, wie schlimm es wäre, wenn Daten weg, kaputt oder geklaut sind.',
          en: 'Imagine guarding a treehouse holding three things: old pencils, a brand-new bike, and the neighborhood treasure chest. You would never buy a bank alarm for old pencils — but you would for the treasure! In a company, that is Protection Needs Analysis: checking how bad it would be if data were lost, broken, or stolen.',
        },
        {
          de: 'Jetzt kommt der wichtigste Trick: Wenn auf demselben Computer ein harmloses Pausen-Spiel („Normal“) UND gleichzeitig die geheime Lohnliste aller Mitarbeiter („Sehr hoch“) liegt, wie stark muss der Computer geschützt werden? Natürlich „Sehr hoch“! Immer das wichtigste Teil bestimmt das Schloss für das ganze Gerät — das heißt Maximumprinzip.',
          en: 'Now comes the smartest rule: If one computer holds a harmless break-time game ("Normal") AND the confidential payroll list for every employee ("Very High"), how strong must the lock on that computer be? "Very High", of course! The most sensitive item sets the security bar for the whole machine — that is the Maximum Principle.',
        },
        {
          de: 'Und was, wenn trotz gutem Schloss doch einmal der Blitz einschlägt oder das Wasserrohr platzt? Dafür gibt es den Notfallplan (BCM): Schon vorher steht genau fest, wie lange der Laden höchstens stillstehen darf und wo der Ersatz-Schlüssel liegt, damit es blitzschnell weitergeht.',
          en: 'And what if lightning strikes or a pipe bursts despite a strong lock? That is what a Business Continuity Plan (BCM) is for: deciding in advance how long you can afford to be offline and exactly where the backup gear sits so you recover fast.',
        },
      ],
      howItWorksSteps: [
        {
          de: '1. Wert prüfen (Schutzbedarf): Für jedes Programm fragen: Wie schlimm wäre Ausspähen (Vertraulichkeit), Verfälschen (Integrität) oder Ausfall (Verfügbarkeit)?',
          en: '1. Assess value: For each app ask how severe theft (Confidentiality), tampering (Integrity), or outage (Availability) would be.',
        },
        {
          de: '2. Auf Geräte vererben: Ein Server erbt immer den höchsten Schutzbedarf aller Programme, die auf ihm laufen (Maximumprinzip).',
          en: '2. Inherit to hardware: A server inherits the highest protection requirement of all apps running on it (Maximum Principle).',
        },
        {
          de: '3. Gefahren abschätzen (Risiko): Wie wahrscheinlich passiert der Schaden und wie teuer wird er? Danach entscheiden: verhindern, verringern, versichern oder akzeptieren.',
          en: '3. Weigh threats (risk): How likely and costly is an incident? Then choose to avoid, reduce, transfer, or accept it.',
        },
        {
          de: '4. Notfall üben (BCM): Maximal tragbare Ausfallzeit (MTPD) festlegen und regelmäßig testen, ob Backups und Ersatzsysteme wirklich rechtzeitig anspringen.',
          en: '4. Rehearse emergencies (BCM): Define maximum tolerable downtime (MTPD) and test regularly that backups and failover systems work in time.',
        },
      ],
      ahaMoment: {
        de: 'Aha-Moment: Sicherheit kostet Geld — eine gute Schutzbedarfsanalyse sorgt dafür, dass du Kronjuwelen mit Tresoren schützt, statt dein Budget für Panzerglas vor dem Altpapierkorb zu verschwenden!',
        en: 'Aha moment: Security costs money — protection needs analysis ensures you put vaults around crown jewels instead of armored glass around the recycling bin!',
      },
      mapping: [
        { everyday: { de: 'Stifte (egal), Fahrrad (wichtig), Schatzkiste (extrem wichtig)', en: 'Pencils (low), bike (high), treasure chest (critical)' }, itConcept: { de: 'Schutzbedarf: Normal / Hoch / Sehr hoch (BSI)', en: 'Protection Levels: Normal / High / Very High (BSI)' } },
        { everyday: { de: 'Tresorschlüssel im normalen Rucksack macht den Rucksack super wichtig', en: 'Safe key inside a backpack makes the whole backpack critical' }, itConcept: { de: 'Maximumprinzip bei der Schutzbedarfsvererbung', en: 'Maximum Principle in protection inheritance' } },
        { everyday: { de: 'Viele kleine Risse zusammen lassen das Boot sinken', en: 'Many small leaks together sink the boat' }, itConcept: { de: 'Kumulationseffekt (mehrere „Normal“-Systeme → „Hoch“)', en: 'Accumulation Effect (multiple Normal systems → High)' } },
        { everyday: { de: 'Fahrradversicherung abschließen statt gar nicht mehr zu fahren', en: 'Buying bike insurance instead of never riding' }, itConcept: { de: 'Risikoübertragung (Cyber-Versicherung / Outsourcing)', en: 'Risk Transfer (cyber insurance / outsourcing)' } },
      ],
    },
    glossary: [
      { term: 'Maximumprinzip', simpleExplanation: { de: 'Ein IT-System (z. B. Hypervisor) erhält mindestens den höchsten Schutzbedarf aller Anwendungen, die darauf betrieben werden.', en: 'An IT system (e.g., hypervisor) inherits at least the highest protection level of any application running on it.' } },
      { term: 'Kumulationseffekt', simpleExplanation: { de: 'Mehrere einzelne Systeme mit „normalem“ Schutzbedarf addieren sich bei gleichzeitigem Ausfall (z. B. alle 50 VMs auf einem Host) zu einem „hohen“ Schutzbedarf.', en: 'Several "normal" workloads combined on one host accumulate into a "high" protection need if that single host fails.' } },
      { term: 'Verteilungseffekt', simpleExplanation: { de: 'Ein hochkritischer Dienst wird redundant auf mehrere unabhängige Systeme verteilt — dadurch sinkt der Verfügbarkeitsbedarf der einzelnen Maschine.', en: 'Spreading a critical service redundantly across independent nodes lowers the availability requirement of each individual node.' } },
      { term: 'BIA (Business Impact Analysis)', simpleExplanation: { de: 'Untersucht, welche Geschäftsprozesse überlebenswichtig sind und ab wie vielen Stunden Ausfall existenzbedrohende Schäden entstehen (MTPD).', en: 'Identifies vital business processes and how many hours of downtime cause existential damage (MTPD).' } },
      { term: 'MTPD (Max. Tolerable Period of Disruption)', simpleExplanation: { de: 'Maximal tragbare Ausfallzeit eines Prozesses. Die Wiederanlaufzeit (RTO) muss immer strikt kleiner als die MTPD sein!', en: 'Maximum tolerable downtime of a process. Recovery Time Objective (RTO) must always be strictly smaller than MTPD!' } },
    ],
    readingSections: [
      {
        heading: { de: 'Schutzbedarfskategorien nach BSI-Standard 200-2 (LF4 Kernstoff)', en: 'BSI Standard 200-2 Protection Levels (LF4 Core)' },
        paragraphs: [
          {
            de: 'Bevor in einem Unternehmen Firewalls gekauft oder Verschlüsselungen geplant werden, verlangt der BSI IT-Grundschutz (Standard 200-2) eine strukturierte Strukturanalyse und Schutzbedarfsfeststellung. Dabei wird für jedes Informations-Asset getrennt nach den drei Grundwerten Vertraulichkeit, Integrität und Verfügbarkeit (CIA) eingeschätzt, welche Schadensauswirkungen ein Sicherheitsvorfall hätte.',
            en: 'Before purchasing firewalls or encryption tools, BSI IT-Grundschutz (Standard 200-2) requires structural analysis and protection needs assessment across Confidentiality, Integrity, and Availability (CIA).',
          },
          {
            de: 'Typische Schadensszenarien in IHK-Aufgaben sind Verstöße gegen Gesetze/DSGVO, Beeinträchtigung des informationellen Selbstbestimmungsrechts, negative Außenwirkung (Reputationsverlust) sowie unmittelbare finanzielle Verluste. Entscheidend ist immer das realistische Worst-Case-Szenario pro Grundwert.',
            en: 'Classic exam damage scenarios include legal/GDPR violations, personal privacy harm, reputational damage, and direct financial loss — judged by the realistic worst case per CIA pillar.',
          },
        ],
        bulletPoints: [
          { de: 'Normal: Schadensauswirkungen sind begrenzt und überschaubar (z. B. öffentlicher Produktkatalog, internes Kantinenmenü).', en: 'Normal: Limited and manageable impact (e.g., public brochure, internal cafeteria menu).' },
          { de: 'Hoch: Schadensauswirkungen können beträchtlich sein (z. B. Kunden-CRM, ERP-Auftragsabwicklung, personenbezogene Personaldaten).', en: 'High: Considerable financial, legal, or reputational impact (e.g., CRM, ERP orders, HR personal records).' },
          { de: 'Sehr hoch: Schadensauswirkungen können existenziell oder lebensbedrohlich sein (z. B. Krankenhaus-OP-Steuerung, zentrale Produktionsanlage, geheime Patente).', en: 'Very High: Existential or life-threatening impact (e.g., hospital systems, core plant control, trade secrets).' },
        ],
        comparisonTable: {
          caption: { de: 'Die 3 Vererbungsregeln bei der Schutzbedarfsfeststellung', en: 'The 3 Inheritance Rules in Protection Needs Analysis' },
          headers: [
            { de: 'Prinzip', en: 'Principle' },
            { de: 'Wann greift es?', en: 'When does it apply?' },
            { de: 'Typisches FISI-Beispiel', en: 'Classic FISI Example' },
          ],
          rows: [
            [
              { de: 'Maximumprinzip', en: 'Maximum Principle' },
              { de: 'Anwendungen mit unterschiedlichem Bedarf auf demselben System', en: 'Apps with different levels sharing one asset' },
              { de: 'SQL-Server hostet Wiki (Normal) + Buchhaltung (Hoch) → Server = Hoch', en: 'SQL server hosts wiki (Normal) + finance (High) → Server = High' },
            ],
            [
              { de: 'Kumulationseffekt', en: 'Accumulation Effect' },
              { de: 'Viele „Normal“-Systeme hängen an einem einzigen Infrastruktur-Knoten', en: 'Many Normal workloads depend on one single host' },
              { de: 'Virtualisierungs-Host trägt 25 „normale“ VMs → Verfügbarkeit des Hosts steigt auf Hoch', en: 'Hypervisor runs 25 "normal" VMs → Host availability rises to High' },
            ],
            [
              { de: 'Verteilungseffekt', en: 'Distribution Effect' },
              { de: 'Kritische Anwendung läuft redundant auf mehreren unabhängigen Knoten', en: 'Critical app runs redundantly across independent nodes' },
              { de: 'Webshop (Hoch) läuft aktiv-aktiv auf 3 Nodes → einzelner Node braucht nur noch Normal', en: 'Webshop (High) runs active-active on 3 nodes → single node needs only Normal' },
            ],
          ],
        },
      },
      {
        heading: { de: 'Risikoanalyse & die 4 Strategien der Risikobehandlung', en: 'Risk Analysis & The 4 Risk Treatment Strategies' },
        paragraphs: [
          {
            de: 'Bei Schutzbedarf „Hoch“ oder „Sehr hoch“ reicht der Standard-Grundschutz allein nicht aus — hier folgt eine detaillierte Risikoanalyse (BSI-Standard 200-3). Ein Risiko ergibt sich aus dem Zusammenspiel von Eintrittswahrscheinlichkeit einer Gefährdung und der potenziellen Schadenshöhe.',
            en: 'For High or Very High assets, BSI Standard 200-3 mandates a risk analysis combining the likelihood of a threat with its potential business impact.',
          },
        ],
        bulletPoints: [
          { de: '1. Risikovermeidung: Die riskante Tätigkeit oder Technik komplett abschaffen (z. B. unsicheres Telnet oder veraltetes SMBv1 abschalten).', en: '1. Risk Avoidance: Eliminate the risky activity or tech altogether (e.g., disable legacy Telnet/SMBv1).' },
          { de: '2. Risikoverminderung (Mitigation): Technische & organisatorische Maßnahmen (TOMs) einführen, z. B. MFA, Firewall, Patch-Management, Offsite-Backup.', en: '2. Risk Reduction (Mitigation): Deploy technical/organizational controls like MFA, firewalls, patching, and backups.' },
          { de: '3. Risikoübertragung (Transfer): Finanziellen Schaden an Dritte auslagern (z. B. Cyber-Versicherung, SLA mit Vertragsstrafe an Cloud-Anbieter — Achtung: gesetzliche DSGVO-Haftung bleibt!).', en: '3. Risk Transfer: Shift financial exposure to a third party (cyber insurance, SLA penalties — note: GDPR legal accountability stays!).' },
          { de: '4. Risikoakzeptanz: Geringes Restrisiko bewusst und dokumentiert durch die Geschäftsleitung tragen, wenn Schutzmaßnahmen teurer wären als der mögliche Schaden.', en: '4. Risk Acceptance: Consciously accept and document minor residual risk when controls cost more than the potential loss.' },
        ],
        formulaOrCommand: 'Risiko = Eintrittswahrscheinlichkeit × Schadenshöhe   |   Restrisiko immer von der Leitung freigeben lassen!',
        deepDive: {
          de: 'Prüfungsklassiker Wirtschaftlichkeit: Maßnahmen müssen verhältnismäßig sein! Eine 80.000-€-Redundanzlösung gegen einen maximalen Jahresschaden von 2.000 € ist unwirtschaftlich — hier wird das Restrisiko dokumentiert akzeptiert oder günstig versichert.',
          en: 'Exam proportionality rule: Controls must be cost-effective! Spending €80,000 to prevent a €2,000 maximum annual loss is uneconomical — accept or insure instead.',
        },
      },
      {
        heading: { de: 'Business Continuity Management (BSI 200-4): BIA, MTPD, RTO & RPO', en: 'Business Continuity Management (BSI 200-4): BIA, MTPD, RTO & RPO' },
        paragraphs: [
          {
            de: 'IT-Sicherheit verhindert nicht jeden Brand, Wasserschaden oder Ransomware-Vorfall zu 100 %. Business Continuity Management (BCM) stellt sicher, dass ein Unternehmen auch im Krisenfall handlungsfähig bleibt. Ausgangspunkt ist die Business Impact Analysis (BIA), die zeitkritische Geschäftsprozesse priorisiert.',
            en: 'Security cannot prevent every fire, flood, or ransomware event 100%. Business Continuity Management (BCM) ensures business survival during crises, starting with a Business Impact Analysis (BIA) to rank time-critical processes.',
          },
        ],
        bulletPoints: [
          { de: 'MTPD (Maximum Tolerable Period of Disruption): Längste Ausfallzeit, nach der dem Unternehmen existenzielle Schäden drohen (z. B. 24 h).', en: 'MTPD: Maximum downtime before existential damage hits (e.g., 24 h).' },
          { de: 'RTO (Recovery Time Objective): Zielzeit für den Wiederanlauf (muss stets < MTPD sein, z. B. 4 h).', en: 'RTO: Target recovery time (must always be < MTPD, e.g., 4 h).' },
          { de: 'RPO (Recovery Point Objective): Maximal tolerierbarer Datenverlust in Zeit (z. B. 1 h → mindestens stündliche Backups/Replikation nötig).', en: 'RPO: Maximum tolerable data loss window (e.g., 1 h → requires hourly backups/replication).' },
          { de: 'Notfallhandbuch & Übungen: Kontaktlisten, Eskalationswege und Wiederanlaufpläne offline (gedruckt / außerhalb des betroffenen AD!) bereithalten und jährlich testen.', en: 'Runbooks & drills: Keep escalation contacts and recovery runbooks offline (printed / outside the compromised AD) and drill annually.' },
        ],
        formulaOrCommand: 'Wiederanlauf-Bedingung:  RTO < MTPD   |   Datenverlust-Limit:  Backup-Intervall ≤ RPO',
      },
      {
        heading: { de: 'IT-Grundschutz-Vorgehensweisen: Basis-, Standard- & Kern-Absicherung', en: 'BSI IT-Grundschutz Approaches: Basic, Standard & Core Protection' },
        paragraphs: [
          {
            de: 'Nicht jede kleine Firma kann sofort ein riesiges Sicherheitskonzept umsetzen. Der BSI-Standard 200-2 bietet deshalb drei maßgeschneiderte Einstiegswege, die in AP1 und AP2 oft direkt gegenübergestellt werden.',
            en: 'Not every small business can build a huge ISMS overnight. BSI 200-2 therefore offers three tailored paths frequently compared in AP1 and AP2.',
          },
        ],
        bulletPoints: [
          { de: 'Basis-Absicherung: Schneller Einstieg in der Breite (nur Basis-Anforderungen für die ganze Organisation) — danach Ausbau auf Standard.', en: 'Basic Protection: Broad, fast entry covering baseline controls across the whole organization.' },
          { de: 'Kern-Absicherung: Sofortiger Tiefenschutz für die absoluten „Kronjuwelen“ (kleiner hochkritischer Bereich) mit vollständiger Risikoanalyse.', en: 'Core Protection: Immediate deep protection for mission-critical crown jewels including full risk analysis.' },
          { de: 'Standard-Absicherung: Der klassische Vollweg für die gesamte Organisation — Grundlage für eine offizielle ISO-27001-Zertifizierung auf Basis von IT-Grundschutz.', en: 'Standard Protection: Comprehensive enterprise path and basis for official ISO 27001 / BSI certification.' },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_bsi_kumulation',
        sentenceBefore: { de: 'Wenn 20 Anwendungen mit normalem Schutzbedarf auf einem einzigen Hypervisor-Host laufen und dadurch dessen Verfügbarkeitsbedarf auf „Hoch“ steigt, nennt man das den', en: 'When 20 normal-priority apps run on one hypervisor host and raise the host’s availability requirement to High, this is called the' },
        sentenceAfter: { de: '.', en: '.' },
        options: [
          { de: 'Kumulationseffekt', en: 'Accumulation Effect' },
          { de: 'Verteilungseffekt', en: 'Distribution Effect' },
          { de: 'Spiegeleffekt', en: 'Mirror Effect' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'Beim Kumulationseffekt summieren sich viele Einzelschäden auf einem gemeinsamen Träger (Host/Switch/Kabel) zu einem höheren Gesamtschaden.',
          en: 'Accumulation occurs when multiple smaller impacts stack together on a single shared host or link.',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungskern LF4: Schutzbedarf & BCM', en: 'IHK Exam Core LF4: Protection Needs & BCM' },
      points: [
        { de: 'Immer alle drei CIA-Werte getrennt bewerten! Ein öffentlicher Webshop hat z. B. Vertraulichkeit „Normal“ (Katalog), aber Verfügbarkeit & Integrität „Hoch“ (Umsatz/Preise).', en: 'Always rate all three CIA pillars separately! A public webshop may have Normal confidentiality for product listings, yet High availability and integrity.' },
        { de: 'Bei Risikoübertragung (Versicherung/Cloud) niemals behaupten, die DSGVO-Verantwortung sei weg — die bleibt beim Verantwortlichen!', en: 'With risk transfer (insurance/cloud), GDPR legal accountability always remains with the data controller!' },
        { de: 'RTO muss immer strikt kleiner als MTPD sein; sonst ist das Unternehmen zahlungsunfähig, bevor das Backup zurückgespielt ist.', en: 'RTO must always be strictly smaller than MTPD; otherwise the business suffers existential harm before recovery finishes.' },
      ],
    },
    references: [
      {
        title: { de: 'BSI-Standard 200-2: IT-Grundschutz-Methodik', en: 'BSI Standard 200-2: IT-Grundschutz Methodology' },
        url: 'https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/IT-Grundschutz/BSI-Standards/BSI-Standard-200-2/bsi-standard-200-2_node.html',
        source: 'BSI',
        summary: { de: 'Offizielle Methodik zu Schutzbedarfsfeststellung, Vererbungsprinzipien und Absicherungswegen.', en: 'Official methodology for protection needs, inheritance principles, and security paths.' },
      },
      {
        title: { de: 'Wikipedia: Business Continuity Management', en: 'Wikipedia: Business Continuity Management' },
        url: 'https://de.wikipedia.org/wiki/Business_Continuity_Management',
        source: 'Wikipedia',
        summary: { de: 'Überblick über BIA, MTPD, RTO, RPO und Notfallmanagement nach BSI 200-4 / ISO 22301.', en: 'Overview of BIA, MTPD, RTO, RPO, and continuity planning.' },
      },
    ],
    interactiveLab: {
      type: 'crypto_firewall',
      prompt: {
        de: 'Prüfe im Sicherheits-Labor, wie technische Schutzmaßnahmen (Kryptografie & Firewall-Filter) ein identifiziertes Risiko konkret vermindern.',
        en: 'Explore in the security lab how technical controls (crypto & firewall filtering) actively mitigate identified risks.',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Ein Server bekommt einfach einen einzigen Gesamtwert für seinen Schutzbedarf.“', en: '"A server just gets one single overall protection rating."' },
        rightUnderstanding: { de: 'Falsch! Vertraulichkeit, Integrität und Verfügbarkeit werden getrennt eingestuft — ein öffentlicher Webserver kann V=Normal, I=Hoch, A=Hoch haben.', en: 'Wrong! Confidentiality, Integrity, and Availability are rated separately — a public web server can be C=Normal, I=High, A=High.' },
      },
      {
        wrongThought: { de: '„Eine Cyber-Versicherung verhindert den Hackerangriff (Risikovermeidung).“', en: '"Cyber insurance prevents the attack (risk avoidance)."' },
        rightUnderstanding: { de: 'Eine Versicherung verhindert nichts — sie überträgt nur den finanziellen Schaden (Risikoübertragung). Technische Schutzmaßnahmen (MFA, Backup) sind trotzdem Pflicht!', en: 'Insurance prevents nothing — it only transfers financial loss (risk transfer). Technical controls (MFA, backups) remain mandatory!' },
      },
    ],
    workedExample: {
      title: { de: 'Schutzbedarf eines Hypervisor-Servers bestimmen', en: 'Determining Protection Needs of a Hypervisor Server' },
      steps: [
        { de: 'Auf Host ESXi-01 laufen 3 VMs: VM-Intranet (V: Normal, I: Normal, A: Normal), VM-Lohnbuchhaltung (V: Sehr hoch, I: Hoch, A: Normal) und VM-ERP (V: Hoch, I: Hoch, A: Hoch).', en: 'Host ESXi-01 runs 3 VMs: Intranet (C: Normal, I: Normal, A: Normal), Payroll (C: Very High, I: High, A: Normal), and ERP (C: High, I: High, A: High).' },
        { de: 'Vertraulichkeit (Maximumprinzip): Max(Normal, Sehr hoch, Hoch) = Sehr hoch.', en: 'Confidentiality (Maximum Principle): Max(Normal, Very High, High) = Very High.' },
        { de: 'Integrität (Maximumprinzip): Max(Normal, Hoch, Hoch) = Hoch.', en: 'Integrity (Maximum Principle): Max(Normal, High, High) = High.' },
        { de: 'Verfügbarkeit (Maximum + Kumulation): Max(Normal, Normal, Hoch) = Hoch — da alle 3 VMs gleichzeitig ausfallen würden, mindestens Hoch (Redundanz/HA-Cluster einplanen!).', en: 'Availability (Maximum + Accumulation): Max(Normal, Normal, High) = High — since all 3 VMs fail together, at least High (plan HA cluster!).' },
      ],
      result: { de: 'Schutzbedarf ESXi-01: Vertraulichkeit = Sehr hoch, Integrität = Hoch, Verfügbarkeit = Hoch.', en: 'ESXi-01 protection profile: Confidentiality = Very High, Integrity = High, Availability = High.' },
    },
    miniChecks: [
      {
        question: { de: 'Ein kritischer Webshop (Verfügbarkeit: Hoch) wird auf drei unabhängige, georedundante Server verteilt. Welcher Effekt greift für den einzelnen Server?', en: 'A critical webshop (Availability: High) is spread across three independent geo-redundant servers. Which effect applies to a single server?' },
        options: [
          { de: 'Verteilungseffekt (Verfügbarkeitsbedarf pro Einzelserver sinkt)', en: 'Distribution Effect (single-server availability need decreases)' },
          { de: 'Kumulationseffekt', en: 'Accumulation Effect' },
          { de: 'Maximumprinzip', en: 'Maximum Principle' },
          { de: 'Kaskadeneffekt', en: 'Cascade Effect' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! Fällt einer der drei Server aus, übernehmen die anderen beiden — der Verteilungseffekt senkt den Verfügbarkeitsbedarf der Einzelmaschine.',
          en: 'Exactly! If one server fails, the other two keep serving traffic — the Distribution Effect reduces each individual node’s availability requirement.',
        },
      },
      {
        question: { de: 'Welche Risikostrategie liegt vor, wenn ein Unternehmen eine Cyber-Versicherung abschließt?', en: 'Which risk strategy is used when a company purchases cyber insurance?' },
        options: [
          { de: 'Risikoübertragung (Risk Transfer)', en: 'Risk Transfer' },
          { de: 'Risikovermeidung (Risk Avoidance)', en: 'Risk Avoidance' },
          { de: 'Risikoverminderung (Risk Reduction)', en: 'Risk Reduction' },
          { de: 'Risikoakzeptanz (Risk Acceptance)', en: 'Risk Acceptance' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! Die Versicherung übernimmt einen Teil des finanziellen Schadens — sie überträgt das wirtschaftliche Risiko.',
          en: 'Correct! Insurance shifts financial impact onto the insurer — classic Risk Transfer.',
        },
      },
      {
        question: { de: 'In der BIA wurde eine MTPD von 8 Stunden ermittelt. Welcher RTO-Wert ist fachlich zulässig?', en: 'The BIA determined an MTPD of 8 hours. Which RTO value is technically valid?' },
        options: [
          { de: 'RTO = 4 Stunden (strikte Bedingung: RTO < MTPD)', en: 'RTO = 4 hours (strict rule: RTO < MTPD)' },
          { de: 'RTO = 12 Stunden', en: 'RTO = 12 hours' },
          { de: 'RTO = 24 Stunden', en: 'RTO = 24 hours' },
          { de: 'RTO ist unabhängig von der MTPD', en: 'RTO is independent of MTPD' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Exakt! Der Wiederanlauf (RTO) muss abgeschlossen sein, bevor die maximal tolerierbare Ausfallzeit (MTPD) erreicht wird.',
          en: 'Exactly! Recovery (RTO) must finish before the maximum tolerable downtime (MTPD) is reached.',
        },
      },
    ],
    feynmanKeywords: ['Schutzbedarf', 'Maximumprinzip', 'Kumulationseffekt', 'Risikostrategien', 'MTPD', 'RTO'],
    nextAction: { label: { de: 'IT-Sicherheit im Quiz trainieren', en: 'Drill IT Security in Quiz' }, targetView: 'game-rapid-quiz' },
  },

  // =========================================================================
  // 66. GIT-VERSIONSKONTROLLE, SOFTWARETESTS & CLEAN CODE
  // =========================================================================
  {
    id: 'les_ihk_git_versionierung_test',
    order: 66,
    stage: 'ap1',
    lernfeld: 'lf5',
    subject: 'programmierung',
    moduleId: 'M7',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    estimatedMinutes: 19,
    title: {
      de: 'Git-Versionskontrolle, Softwaretests & Qualitätssicherung (Blackbox / Whitebox)',
      en: 'Git Version Control, Software Testing & QA (Black-Box / White-Box)',
    },
    subtitle: {
      de: 'Branches, Commits, Merge-Konflikte, Äquivalenzklassen, Grenzwertanalyse & Testpyramide für die IHK',
      en: 'Branches, commits, merge conflicts, equivalence classes, boundary values & test pyramid for exams',
    },
    keyTakeaway: {
      de: 'Git speichert jede Änderung an Skripten und Infrastruktur-Code (IaC) nachvollziehbar mit Zeitreise-Funktion; Blackbox-Tests prüfen Grenzen ohne Code-Kenntnis, Whitebox-Tests prüfen jeden Codepfad.',
      en: 'Git tracks every change to scripts and IaC with full rollback history; black-box tests verify boundaries without reading code, while white-box tests verify every code path.',
    },
    learningObjectives: [
      {
        de: 'Den Git-Workflow (Working Directory → Staging → Commit → Push/Pull) sowie Branching & Merging sicher erklären',
        en: 'Explain the Git workflow (Working Directory → Staging → Commit → Push/Pull), branching, and merging',
      },
      {
        de: 'Die 4 Teststufen (Unit-, Integrations-, System- und Abnahmetest) sauber voneinander abgrenzen',
        en: 'Distinguish the 4 test levels (Unit, Integration, System, and Acceptance testing)',
      },
      {
        de: 'Blackbox-Verfahren (Äquivalenzklassen & Grenzwertanalyse) an konkreten IHK-Beispielen anwenden',
        en: 'Apply black-box methods (equivalence partitioning & boundary value analysis) to concrete exam scenarios',
      },
      {
        de: 'Whitebox-Abdeckungsmaße (Anweisungs- vs. Zweigüberdeckung) und Regressionstests verstehen',
        en: 'Understand white-box coverage metrics (statement vs. branch coverage) and regression testing',
      },
    ],
    everydayAnalogy: {
      title: {
        de: 'Speicherstände im Videospiel & der Fahrrad-TÜV',
        en: 'Video Game Save Slots & the Bike Safety Inspection',
      },
      story: {
        de: 'Git ist wie ein perfektes Speicherstand-System in einem Spiel: Bevor du eine riskante Idee ausprobierst, legst du einen neuen Spielstand (Branch) an. Klappt es, übernimmst du den Fortschritt; geht etwas schief, springst du mit einem Klick zurück. Und Testen ist wie der Fahrrad-Check: Erst prüfst du nur die Klingel allein (Unit), dann ob Bremse und Rad zusammenpassen (Integration) und am Ende fährst du eine echte Proberunde (Abnahme)!',
        en: 'Git is like perfect save slots in a game: before trying a risky move, you save a separate branch. If it works, you merge it; if it breaks, you rewind in one click. Testing is like checking a bike: first check the bell alone (unit), then brakes + wheel together (integration), and finally take a real test ride (acceptance)!',
      },
      simpleStory: [
        {
          de: 'Stell dir vor, du schreibst mit zwei Freunden an einem riesigen Comic-Heft. Wenn alle einfach wild auf demselben Blatt herumradieren, entsteht Chaos — und plötzlich ist die coolste Zeichnung von gestern für immer weg! Mit Git hat jedes Kind eine eigene Kopie vom Heft, macht nach jeder fertigen Seite ein Foto (Commit) und schreibt kurz dazu, was neu ist. Wenn etwas schiefgeht, blättert ihr einfach zu einem älteren Foto zurück.',
          en: 'Imagine drawing a giant comic book with two friends. If everyone erases on the same sheet at once, chaos breaks out and yesterday’s best panel vanishes forever! With Git, each friend has their own copy, takes a snapshot after every finished page (commit) with a short note, and can rewind to any earlier snapshot anytime.',
        },
        {
          de: 'Noch besser sind sogenannte Branches (Zweige): Du willst ein verrücktes neues Ende ausprobieren, ohne das echte Heft zu zerstören? Dann malst du auf einem eigenen Neben-Blatt (Feature-Branch). Erst wenn alle Freunde das neue Ende gut finden, klebt ihr es sauber in das Hauptheft (Merge).',
          en: 'Even better are branches: want to test a wild new ending without ruining the main comic? Draw it on a side sheet (feature branch). Only once everyone likes it do you neatly glue it back into the main book (merge).',
        },
        {
          de: 'Bevor euer Heft oder ein neues Computerprogramm an Kunden geht, wird es clever getestet. Beim Blackbox-Test schaust du nicht ins Innere, sondern probierst fiese Randwerte aus — zum Beispiel bei „Alter 18 bis 65“ direkt die Zahlen 17, 18, 65 und 66! Beim Whitebox-Test öffnest du dagegen die Motorhaube und prüfst, ob wirklich jedes Kabel und jede Abzweigung im Programm einmal getestet wurde.',
          en: 'Before releasing your software to customers, you test it smartly. In black-box testing you skip the internals and poke the tricky edges — for "age 18 to 65", you test 17, 18, 65, and 66! In white-box testing you open the hood and make sure every single wire and branch in the code gets exercised.',
        },
      ],
      howItWorksSteps: [
        {
          de: '1. Änderungen markieren (git add): Du legst die geänderten Dateien in deinen „Versandkarton“ (Staging Area).',
          en: '1. Stage changes (git add): Place modified files into your shipping box (staging area).',
        },
        {
          de: '2. Speicherstand erstellen (git commit): Du versiegelst den Karton mit einer klaren Nachricht — ab jetzt lokal sicher gespeichert.',
          en: '2. Save snapshot (git commit): Seal the box with a clear message — now safely recorded locally.',
        },
        {
          de: '3. Teilen & Zusammenführen (git push / Merge): Du lädst deinen Branch hoch; im Team wird geprüft (Pull Request) und zusammengeführt.',
          en: '3. Share & merge (git push / merge): Upload your branch; teammates review (Pull Request) and merge it.',
        },
        {
          de: '4. Systematisch testen: Erst kleine Bausteine (Unit), dann Zusammenspiel (Integration), dann Grenzwerte (Blackbox) & Codepfade (Whitebox).',
          en: '4. Test systematically: Small units first, then integration, boundary values (black-box), and code paths (white-box).',
        },
      ],
      ahaMoment: {
        de: 'Aha-Moment: Nie wieder Dateien wie „Skript_final_v3_NEU_echt.ps1“! Mit Git hast du eine lückenlose Zeitmaschine, und mit Grenzwerttests findest du die meisten Programmfehler genau an den Rändern (wie 0, −1 oder 100).',
        en: 'Aha moment: Never name files "script_final_v3_REAL.ps1" again! Git gives you a lossless time machine, and boundary tests catch most bugs right at the edges (like 0, −1, or 100).',
      },
      mapping: [
        { everyday: { de: 'Gespeicherter Spielstand mit Notiz', en: 'Saved game checkpoint with note' }, itConcept: { de: 'Git Commit (SHA-Hash + Commit-Message)', en: 'Git Commit (SHA hash + message)' } },
        { everyday: { de: 'Eigener Entwurfszettel für Experimente', en: 'Separate scratch pad for experiments' }, itConcept: { de: 'Git Branch (z. B. feature/firewall-rules)', en: 'Git Branch (e.g. feature/firewall-rules)' } },
        { everyday: { de: 'Schuhgröße testen ohne die Nähmaschine zu kennen', en: 'Testing shoe fit without inspecting the sewing machine' }, itConcept: { de: 'Blackbox-Test (Äquivalenzklassen & Grenzwerte)', en: 'Black-Box Test (Equivalence Classes & Boundaries)' } },
        { everyday: { de: 'Motorhaube öffnen und jede Leitung durchmessen', en: 'Opening the hood and testing every wire' }, itConcept: { de: 'Whitebox-Test (Anweisungs-/Zweigüberdeckung)', en: 'White-Box Test (Statement/Branch Coverage)' } },
      ],
    },
    glossary: [
      { term: 'Verteiltes VCS (Git)', simpleExplanation: { de: 'Jeder Entwickler/Admin besitzt eine vollständige Kopie der gesamten Versionshistorie lokal — Arbeiten & Committen klappt auch offline!', en: 'Every user holds a full local copy of the entire commit history — committing and branching work completely offline!' } },
      { term: 'Merge-Konflikt', simpleExplanation: { de: 'Entsteht, wenn zwei Branches dieselbe Zeile derselben Datei unterschiedlich geändert haben. Ein Mensch entscheidet, welche Version gilt.', en: 'Occurs when two branches edit the exact same line differently; a human resolves which change wins.' } },
      { term: 'Äquivalenzklasse', simpleExplanation: { de: 'Gruppe von Eingabewerten, bei denen sich das Programm gleich verhalten soll (z. B. gültige Werte 1–100 vs. ungültig <1 und >100).', en: 'Group of inputs expected to behave identically (e.g. valid 1–100 vs. invalid <1 and >100).' } },
      { term: 'Grenzwertanalyse', simpleExplanation: { de: 'Testet gezielt genau auf und direkt neben Bereichsgrenzen (z. B. 0, 1, 100, 101), weil dort Off-by-One-Fehler (< vs. <=) lauern.', en: 'Tests directly on and adjacent to boundaries (e.g. 0, 1, 100, 101) where off-by-one bugs (< vs. <=) hide.' } },
      { term: 'Regressionstest', simpleExplanation: { de: 'Wiederholt bestehende Tests nach einer Änderung oder einem Bugfix, um sicherzustellen, dass nichts Altes kaputtgegangen ist.', en: 'Re-runs existing tests after a change or bugfix to ensure nothing previously working broke.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Git-Architektur & die wichtigsten Befehle für FISI-Admins', en: 'Git Architecture & Essential Commands for Sysadmins' },
        paragraphs: [
          {
            de: 'Auch Fachinformatiker für Systemintegration arbeiten heute täglich mit Git: Ansible-Playbooks, Terraform-Konfigurationen, PowerShell-/Bash-Skripte, Firewall-Regeln und Dockerfiles werden nach dem Prinzip „Infrastructure as Code“ (IaC) versioniert. Im Gegensatz zu älteren zentralen Systemen (wie SVN) ist Git dezentral — jedes lokale Repository enthält die komplette Historie.',
            en: 'Modern sysadmins rely on Git every day: Ansible playbooks, Terraform files, PowerShell/Bash scripts, and Dockerfiles are versioned as Infrastructure as Code (IaC). Unlike centralized SVN, Git is distributed — every clone contains the full history.',
          },
        ],
        bulletPoints: [
          { de: 'Die 3 lokalen Bereiche: Working Directory (Dateien auf Platte) → Staging Area / Index (git add) → Lokales Repository (git commit).', en: '3 local areas: Working Directory → Staging Area / Index (git add) → Local Repository (git commit).' },
          { de: 'Synchronisation mit Server (GitLab/GitHub): git clone (erstmalig), git pull (holen + mergen), git push (hochladen).', en: 'Remote sync (GitLab/GitHub): git clone (initial), git pull (fetch + merge), git push (upload).' },
          { de: 'Sicheres Arbeiten im Team: Neue Aufgaben auf eigenem Branch (git switch -c fix/backup), Code-Review per Merge/Pull Request, nie blind direkt auf main pushen!', en: 'Team hygiene: Create a branch (git switch -c fix/backup), review via Merge/Pull Request, never push untested directly to main!' },
        ],
        formulaOrCommand: 'git status  |  git add .  |  git commit -m "Fix Backup-Skript"  |  git switch -c feat/vlan  |  git push',
      },
      {
        heading: { de: 'Die 4 klassischen Teststufen (V-Modell / Testpyramide)', en: 'The 4 Classic Test Levels (V-Model / Test Pyramid)' },
        paragraphs: [
          {
            de: 'In der IHK-Prüfung (besonders AP1 und Projekt-Testkonzept) wird großer Wert auf strukturiertes Testen gelegt. Ein professionelles Testkonzept besteht aus klaren Testfällen mit Vorbedingung, Eingabedaten, erwartetem Ergebnis und tatsächlichem Ergebnis (Soll-Ist-Abgleich).',
            en: 'IHK exams and capstone test concepts emphasize structured testing: every test case defines preconditions, inputs, expected results, and actual outcomes.',
          },
        ],
        bulletPoints: [
          { de: '1. Komponententest (Unit-Test): Prüft kleinste Bausteine (einzelne Funktion/Methode) isoliert und automatisiert — am schnellsten & billigsten.', en: '1. Unit Test: Verifies isolated functions/methods automatically — fastest and cheapest.' },
          { de: '2. Integrationstest: Prüft das Zusammenspiel mehrerer Module oder Schnittstellen (z. B. Web-App ↔ Datenbank ↔ Active Directory).', en: '2. Integration Test: Verifies interfaces between components (e.g., Web App ↔ Database ↔ Active Directory).' },
          { de: '3. Systemtest: Prüft das Gesamtsystem in einer produktionsnahen Umgebung inkl. Last-, Performance- und Sicherheitstests.', en: '3. System Test: Validates the entire system end-to-end including load, performance, and security tests.' },
          { de: '4. Abnahmetest (UAT — User Acceptance Test): Kunde/Fachabteilung prüft gegen das Pflichtenheft und erteilt die formale Abnahme.', en: '4. User Acceptance Test (UAT): Customer validates against requirements specification for formal sign-off.' },
        ],
      },
      {
        heading: { de: 'Blackbox- vs. Whitebox-Testing im direkten IHK-Vergleich', en: 'Black-Box vs. White-Box Testing in IHK Exams' },
        paragraphs: [
          {
            de: 'Die Unterscheidung zwischen Blackbox und Whitebox ist ein sicherer Punktesammler. Beim Blackbox-Test kennt der Tester den Quellcode nicht und testet rein aus Sicht der Spezifikation (Eingabe → erwartete Ausgabe). Beim Whitebox-Test liegt der Quellcode offen, sodass gezielt Anweisungen, Verzweigungen (if/else) und Schleifen abgedeckt werden.',
            en: 'Distinguishing black-box vs. white-box testing is a reliable exam score-booster. Black-box tests rely solely on specifications without reading code; white-box tests inspect source code to cover statements and branches.',
          },
        ],
        comparisonTable: {
          caption: { de: 'Blackbox-Test vs. Whitebox-Test', en: 'Black-Box Test vs. White-Box Test' },
          headers: [
            { de: 'Merkmal', en: 'Criterion' },
            { de: 'Blackbox-Test', en: 'Black-Box Test' },
            { de: 'Whitebox-Test', en: 'White-Box Test' },
          ],
          rows: [
            [
              { de: 'Quellcode bekannt?', en: 'Source code visible?' },
              { de: 'Nein (nur Spezifikation / UI)', en: 'No (specs / UI only)' },
              { de: 'Ja (volle Code-Einsicht)', en: 'Yes (full code access)' },
            ],
            [
              { de: 'Typische Verfahren', en: 'Key Techniques' },
              { de: 'Äquivalenzklassen, Grenzwertanalyse', en: 'Equivalence classes, boundary values' },
              { de: 'Anweisungs- (C0) & Zweigüberdeckung (C1)', en: 'Statement (C0) & Branch (C1) coverage' },
            ],
            [
              { de: 'Typische Teststufe', en: 'Typical Level' },
              { de: 'System- & Abnahmetest', en: 'System & Acceptance testing' },
              { de: 'Unit- & Komponententest', en: 'Unit & Component testing' },
            ],
            [
              { de: 'Findet besonders gut', en: 'Best at catching' },
              { de: 'Fehlende Anforderungen, Randwertfehler', en: 'Missing requirements, boundary bugs' },
              { de: 'Toter Code, vergessene else-Pfade', en: 'Dead code, untested else-branches' },
            ],
          ],
        },
        deepDive: {
          de: 'Prüfungsdetail C0 vs. C1: 100 % Anweisungsüberdeckung (C0) bedeutet, jede Codezeile lief mindestens einmal — ein fehlender else-Zweig bleibt dabei unentdeckt! Erst 100 % Zweigüberdeckung (C1) prüft sowohl den True- als auch den False-Pfad jeder Bedingung.',
          en: 'Exam detail C0 vs. C1: 100% statement coverage (C0) runs every line at least once, which can still miss an implicit false branch. 100% branch coverage (C1) forces both true and false outcomes of every decision.',
        },
      },
      {
        heading: { de: 'CI/CD-Pipelines & saubere Testdokumentation im IT-Betrieb', en: 'CI/CD Pipelines & Clean Test Documentation in Operations' },
        paragraphs: [
          {
            de: 'In modernen Teams laufen Linter und automatisierte Tests bei jedem git push vollautomatisch in einer CI-Pipeline (Continuous Integration). Schlägt auch nur ein Test fehl, wird der Merge automatisch blockiert — kaputte Skripte oder fehlerhafte Konfigurationen landen gar nicht erst auf Produktivservern.',
            en: 'In modern teams, every git push triggers an automated CI (Continuous Integration) pipeline running linters and tests. Any failure blocks the merge before broken configs ever touch production.',
          },
        ],
        bulletPoints: [
          { de: 'CI (Continuous Integration): Automatisches Bauen & Testen nach jedem Commit.', en: 'CI (Continuous Integration): Automated build and testing on every commit.' },
          { de: 'CD (Continuous Delivery/Deployment): Automatisierte, wiederholbare Auslieferung auf Test- und Produktivumgebungen.', en: 'CD (Continuous Delivery/Deployment): Automated, repeatable rollouts to staging and production.' },
          { de: 'Geheimnisse niemals committen: Passwörter, API-Keys und private SSH-Keys gehören in .gitignore / Secret-Vaults — nie ins Git-Repo!', en: 'Never commit secrets: Passwords, API keys, and private keys belong in .gitignore / secret vaults — never in Git!' },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_git_boundary',
        sentenceBefore: { de: 'Wenn eine Eingabe nur Werte von 10 bis 50 erlaubt und der Tester gezielt 9, 10, 50 und 51 prüft, wendet er die', en: 'When an input allows values 10 to 50 and a tester specifically checks 9, 10, 50, and 51, they apply' },
        sentenceAfter: { de: 'an.', en: '.' },
        options: [
          { de: 'Grenzwertanalyse', en: 'Boundary Value Analysis' },
          { de: 'Zweigüberdeckung (Whitebox)', en: 'Branch Coverage (White-Box)' },
          { de: 'Lastsimulation', en: 'Load Simulation' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'Die Grenzwertanalyse prüft exakt an den Übergängen zwischen gültigen und ungültigen Äquivalenzklassen (9|10 und 50|51).',
          en: 'Boundary Value Analysis targets the exact transitions between valid and invalid equivalence classes (9|10 and 50|51).',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungskern: Git & Testverfahren', en: 'IHK Exam Core: Git & Testing' },
      points: [
        { de: 'Bei Äquivalenzklassen immer auch ungültige Klassen (z. B. < Minimum, > Maximum, falscher Datentyp/leer) mit testen!', en: 'Always include invalid equivalence classes (< min, > max, wrong type/empty) alongside valid ones!' },
        { de: 'git commit speichert NUR lokal im eigenen Repository — erst git push überträgt Commits auf den Remote-Server!', en: 'git commit saves locally only — git push is required to upload commits to the remote server!' },
        { de: '100 % Zweigüberdeckung (C1) schließt 100 % Anweisungsüberdeckung (C0) ein, umgekehrt gilt das nicht.', en: '100% branch coverage (C1) guarantees 100% statement coverage (C0), not vice versa.' },
      ],
    },
    references: [
      {
        title: { de: 'Wikipedia: Git (Versionsverwaltung)', en: 'Wikipedia: Git' },
        url: 'https://de.wikipedia.org/wiki/Git',
        source: 'Wikipedia',
        summary: { de: 'Funktionsweise verteilter Versionskontrolle, Commits, Branches und Merging.', en: 'How distributed version control, commits, branches, and merges work.' },
      },
      {
        title: { de: 'Wikipedia: Äquivalenzklassentest & Grenzwertanalyse', en: 'Wikipedia: Equivalence Partitioning' },
        url: 'https://de.wikipedia.org/wiki/%C3%84quivalenzklassentest',
        source: 'Wikipedia',
        summary: { de: 'Systematische Ableitung von Blackbox-Testfällen nach ISTQB-Standard.', en: 'Systematic black-box test case derivation following ISTQB principles.' },
      },
    ],
    interactiveLab: {
      type: 'code_uml_stepper',
      preset: 'array_max',
      prompt: {
        de: 'Verfolge im Code-Stepper jeden einzelnen Zweig (Whitebox-Sicht) und überlege, welche Eingabewerte nötig sind, um alle Pfade zu testen.',
        en: 'Trace every branch in the interactive code stepper (white-box view) and identify inputs that exercise all code paths.',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Nach git commit sehen meine Kollegen die Änderung sofort auf GitLab.“', en: '"After git commit my teammates immediately see the change on GitLab."' },
        rightUnderstanding: { de: 'Nein! git commit schreibt nur ins lokale Repository. Erst git push sendet die Commits an den Remote-Server.', en: 'No! git commit records locally only. You must run git push to publish commits to the remote server.' },
      },
      {
        wrongThought: { de: '„Ein Blackbox-Test liest den Quellcode und prüft jede if-Zeile.“', en: '"A black-box test reads source code and verifies every if-line."' },
        rightUnderstanding: { de: 'Genau andersherum: Code-Einsicht ist Whitebox (Glaskasten)! Blackbox testet von außen gegen die Spezifikation.', en: 'Opposite! Inspecting code is white-box (glass box); black-box tests purely from the outside against specs.' },
      },
    ],
    workedExample: {
      title: { de: 'Äquivalenzklassen & Grenzwerte für ein Rabatt-Feld (1 bis 99 Stück)', en: 'Equivalence Classes & Boundaries for Quantity (1 to 99 Items)' },
      steps: [
        { de: 'Spezifikation: Ein Webshop akzeptiert Bestellmengen von mindestens 1 bis maximal 99 Stück.', en: 'Spec: A shop accepts order quantities from at least 1 up to at most 99 items.' },
        { de: 'Äquivalenzklassen bilden: uÄK1 (ungültig: ≤ 0), gÄK (gültig: 1..99), uÄK2 (ungültig: ≥ 100), uÄK3 (kein Zahlenwert, z. B. „abc“).', en: 'Partition classes: Invalid ≤ 0, Valid 1..99, Invalid ≥ 100, Invalid non-numeric ("abc").' },
        { de: 'Grenzwerte auswählen: 0 (knapp ungültig), 1 (unterste gültige Grenze), 99 (oberste gültige Grenze), 100 (knapp ungültig).', en: 'Pick boundary values: 0 (just invalid), 1 (min valid), 99 (max valid), 100 (just invalid).' },
        { de: 'Zusätzlich 1 typischen Mittelwert (z. B. 25) testen — mit nur 5 Testfällen ist der komplette Wertebereich sauber abgesichert!', en: 'Add 1 normal value (e.g., 25) — just 5 test cases thoroughly cover the entire input range!' },
      ],
      result: { de: 'Testwerte: 0 (Fehler), 1 (OK), 25 (OK), 99 (OK), 100 (Fehler) + „abc“ (Fehler).', en: 'Test values: 0 (Error), 1 (OK), 25 (OK), 99 (OK), 100 (Error) + "abc" (Error).' },
    },
    miniChecks: [
      {
        question: { de: 'Welche Git-Befehlsfolge legt Änderungen in die Staging Area, erstellt einen lokalen Speicherstand und lädt ihn auf den Server?', en: 'Which Git command sequence stages changes, creates a local snapshot, and uploads it to the remote server?' },
        options: [
          { de: 'git add → git commit → git push', en: 'git add → git commit → git push' },
          { de: 'git push → git commit → git add', en: 'git push → git commit → git add' },
          { de: 'git pull → git merge → git init', en: 'git pull → git merge → git init' },
          { de: 'git commit → git add → git clone', en: 'git commit → git add → git clone' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! Erst stagen (add), dann lokal festschreiben (commit) und schließlich zum Remote-Server übertragen (push).',
          en: 'Exactly! Stage first (add), snapshot locally (commit), then upload to the remote (push).',
        },
      },
      {
        question: { de: 'Wozu dient ein Regressionstest nach einem Sicherheits-Patch?', en: 'What is the purpose of a regression test after applying a security patch?' },
        options: [
          { de: 'Sicherstellen, dass bisher funktionierende Funktionen durch die Änderung nicht kaputtgegangen sind.', en: 'Ensuring that previously working functionality was not broken by the change.' },
          { de: 'Prüfen, wie viele Benutzer sich gleichzeitig anmelden können.', en: 'Measuring how many concurrent users can log in.' },
          { de: 'Messen der Code-Kommentare pro Datei.', en: 'Counting code comments per file.' },
          { de: 'Löschen alter Git-Branches.', en: 'Deleting old Git branches.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! „Regression“ heißt Rückschritt — ein Regressionstest fängt ungewollte Nebeneffekte von Updates und Bugfixes ab.',
          en: 'Right! Regression tests catch unintended side effects where a fix breaks previously working features.',
        },
      },
      {
        question: { de: 'Welches Verfahren gehört eindeutig zum Whitebox-Testing?', en: 'Which technique clearly belongs to white-box testing?' },
        options: [
          { de: 'Zweigüberdeckung (C1-Test) anhand des Quellcodes', en: 'Branch coverage (C1) based on source code' },
          { de: 'Grenzwertanalyse an einem Webformular ohne Code-Einsicht', en: 'Boundary value analysis on a web form without code access' },
          { de: 'Usability-Test durch Endanwender', en: 'End-user usability testing' },
          { de: 'Äquivalenzklassenbildung aus dem Pflichtenheft', en: 'Equivalence partitioning from the requirements spec' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Perfekt! Zweigüberdeckung erfordert Einblick in alle Bedingungen im Quellcode und ist daher ein klassisches Whitebox-Verfahren.',
          en: 'Spot on! Branch coverage inspects every conditional in source code, making it a classic white-box method.',
        },
      },
    ],
    feynmanKeywords: ['Git', 'Commit', 'Branch', 'Blackbox', 'Grenzwertanalyse', 'Regressionstest'],
    nextAction: { label: { de: 'Code & Qualität im Quiz üben', en: 'Practice Code & QA Quiz' }, targetView: 'game-rapid-quiz' },
  },

  // =========================================================================
  // 67. MODERNE SCHNITTSTELLEN, DISPLAYS & PERIPHERIE
  // =========================================================================
  {
    id: 'les_ihk_drucker_peripherie_usbc',
    order: 67,
    stage: 'ap1',
    lernfeld: 'lf2',
    subject: 'hardware',
    moduleId: 'M2',
    examPart: 'AP1',
    taskKind: 'theory',
    estimatedMinutes: 18,
    title: {
      de: 'Schnittstellen, Displays & Drucker: USB-C/Thunderbolt, DisplayPort, Panels & Drucktechnik',
      en: 'Interfaces, Displays & Printers: USB-C/Thunderbolt, DisplayPort, Panels & Printing',
    },
    subtitle: {
      de: 'Arbeitsplatz-Technik für LF2/AP1: USB-PD, Daisy-Chaining, IPS/OLED, Laser vs. Tinte & Follow-Me-Printing',
      en: 'Workplace hardware for LF2/AP1: USB-PD, daisy-chaining, IPS/OLED, laser vs. inkjet & Follow-Me printing',
    },
    keyTakeaway: {
      de: 'Ein USB-C-Stecker verrät noch nicht die Geschwindigkeit — erst Standard (USB 3.2/USB4/Thunderbolt), Power Delivery und DisplayPort-Alt-Mode entscheiden, ob ein einziges Docking-Kabel Bild, Daten und Strom liefert!',
      en: 'A USB-C connector shape alone never guarantees speed — only the underlying protocol (USB 3.2/USB4/Thunderbolt), Power Delivery, and DisplayPort Alt Mode determine single-cable docking!',
    },
    learningObjectives: [
      {
        de: 'USB-Steckerform (Typ-A/C) sauber von Protokollstandards (USB 3.2, USB4, Thunderbolt 4) und USB-PD trennen',
        en: 'Separate physical USB connector shape (Type-A/C) from protocols (USB 3.2, USB4, Thunderbolt 4) and USB-PD',
      },
      {
        de: 'HDMI und DisplayPort (inkl. MST/Daisy-Chaining) sowie Monitor-Paneltypen (IPS, VA, TN, OLED) kundengerecht auswählen',
        en: 'Choose between HDMI and DisplayPort (including MST daisy-chaining) and display panels (IPS, VA, TN, OLED)',
      },
      {
        de: 'Laserdrucker und Tintenstrahldrucker anhand von Funktionsprinzip, Seitenkosten (TCO), Feinstaub & Einsatzzweck vergleichen',
        en: 'Compare laser vs. inkjet printers by technology, cost per page (TCO), emissions, and office suitability',
      },
      {
        de: 'Sicheres Netzwerkdrucken mit Follow-Me-Printing, IPP/AirPrint und Druckertreibern (PCL/PostScript) erklären',
        en: 'Explain secure office printing using Follow-Me printing, IPP, and printer languages (PCL/PostScript)',
      },
    ],
    everydayAnalogy: {
      title: {
        de: 'Der Universal-Stecker mit Superkräften & Stempel vs. Pinsel',
        en: 'The Superpower Plug & Stamp vs. Paintbrush',
      },
      story: {
        de: 'USB-C ist wie eine genormte Spielzeug-Steckdose: Der Stecker passt immer hinein — aber je nach Kabel dahinter fließt mal nur langsamer Strom, mal superschnelles Internet, mal sogar Strom UND zwei Monitore gleichzeitig! Und bei Druckern arbeitet der Tintenstrahler wie ein winziger Farbsprüher, während der Laserdrucker das Bild mit statischer Elektrizität und Hitze blitzschnell auf das Papier bügelt.',
        en: 'USB-C is like a standardized socket: the plug always fits, yet depending on the cable inside it may carry slow data, fast power, or power plus two monitors at once! And inkjet printers spray tiny ink droplets while laser printers iron toner powder onto paper using static charge and heat.',
      },
      simpleStory: [
        {
          de: 'Stell dir vor, alle Ladekabel zu Hause sehen genau gleich aus (oval und verdrehsicher — das ist USB-C). Aber Vorsicht: Nur weil zwei Kabel gleich aussehen, sind sie innen nicht gleich stark! Ein billiges Ladekabel schafft vielleicht nur langsame Daten wie ein Fahrradweg, während ein echtes Thunderbolt- oder USB4-Kabel wie eine 8-spurige Autobahn gleichzeitig Strom für den Laptop, 2 Monitore und eine schnelle Festplatte transportiert.',
          en: 'Imagine every charging cable at home looks identical (oval and reversible — that is USB-C). Watch out though: looking alike does not mean being equally strong inside! A cheap charging cord may move data at bicycle speed, while a Thunderbolt or USB4 cable acts like an 8-lane highway carrying laptop power, two monitors, and fast storage all at once.',
        },
        {
          de: 'Auch bei Bildschirmen und Druckern im Büro kommt es genau auf den Einsatzzweck an. Ein Grafik-Team braucht einen IPS-Monitor, damit Rot von schräg links genauso aussieht wie von vorn. Im Großraumbüro mit 500 Seiten am Tag wäre ein Tintenstrahldrucker viel zu langsam und zu teuer — hier kommt ein Laserdrucker zum Einsatz, der trockenes Tonerpulver mit einer heißen Walze in Sekunden fest aufs Papier brennt.',
          en: 'Office monitors and printers also depend on the job. Graphic designers need an IPS monitor so colors stay accurate from side angles. In a busy office printing 500 pages daily, a home inkjet would be slow and expensive — so offices use laser printers that fuse dry toner powder onto paper in seconds.',
        },
        {
          de: 'Und damit niemand aus Versehen die geheime Gehaltsabrechnung des Chefs aus dem offenen Druckerfach fischt, nutzt man heute Follow-Me-Printing: Der Druck wartet sicher auf dem Server, bis du deine Mitarbeiterkarte direkt am Drucker anhältst!',
          en: 'And so nobody accidentally grabs the boss’s confidential payroll sheet from an open tray, modern offices use Follow-Me Printing: jobs wait safely on the server until you tap your badge right at the printer!',
        },
      ],
      howItWorksSteps: [
        {
          de: '1. Stecker vs. Standard trennen: USB-C ist nur die Form — schau immer auf Datenrate (10/20/40 Gbit/s), Power Delivery (z. B. 100 W) und DisplayPort-Alt-Mode.',
          en: '1. Separate plug from protocol: USB-C is just the shape — always check speed (10/20/40 Gbps), Power Delivery (e.g. 100 W), and DP Alt Mode.',
        },
        {
          de: '2. Monitore clever verketten: Mit DisplayPort MST (Daisy-Chaining) verbindest du PC → Monitor 1 → Monitor 2 mit weniger Kabelsalat.',
          en: '2. Daisy-chain displays cleanly: DisplayPort MST links PC → Monitor 1 → Monitor 2 with far fewer cables.',
        },
        {
          de: '3. Passenden Drucker nach TCO wählen: Nicht nur den Kaufpreis vergleichen, sondern Seitenpreis (Toner/Tinte) × Druckvolumen über 3–5 Jahre!',
          en: '3. Pick printers by TCO: Compare not only purchase price, but cost per page × print volume over 3–5 years!',
        },
        {
          de: '4. Datenschutz am Drucker absichern: Follow-Me-Printing (Badge/PIN) schützt personenbezogene Ausdrucke gemäß DSGVO.',
          en: '4. Protect print privacy: Follow-Me Printing (badge/PIN) prevents GDPR leaks on shared output trays.',
        },
      ],
      ahaMoment: {
        de: 'Aha-Moment: Ein günstiger 79-€-Drucker kann im Büro über 3 Jahre tausende Euro teurer sein als ein 600-€-Laserdrucker — die wahren Kosten (TCO) stecken fast immer in den Verbrauchsmaterialien!',
        en: 'Aha moment: A cheap €79 printer can cost thousands more over 3 years than a €600 office laser printer — true TCO hides in ink and toner!',
      },
      mapping: [
        { everyday: { de: 'Ein einziges dickes Kabel versorgt Laptop + 2 Monitore + LAN', en: 'One single cable supplies laptop power + 2 monitors + LAN' }, itConcept: { de: 'USB-C Docking mit USB-PD + DisplayPort Alt Mode / Thunderbolt', en: 'USB-C Docking with USB-PD + DP Alt Mode / Thunderbolt' } },
        { everyday: { de: 'Lichterkette: ein Bildschirm steckt am nächsten', en: 'String lights: one monitor plugs into the next' }, itConcept: { de: 'DisplayPort MST (Daisy-Chaining)', en: 'DisplayPort MST (Daisy-Chaining)' } },
        { everyday: { de: 'Tonerpulver mit Hitze festbügeln', en: 'Ironing toner powder onto paper with heat' }, itConcept: { de: 'Elektrofotografie / Fixiereinheit im Laserdrucker', en: 'Electrophotography / Fuser unit in laser printers' } },
        { everyday: { de: 'Ausdruck startet erst nach Chipkarte am Gerät', en: 'Printing starts only after tapping badge at device' }, itConcept: { de: 'Follow-Me-Printing (Pull-Printing / DSGVO-Schutz)', en: 'Follow-Me Printing (Pull Printing / GDPR)' } },
      ],
    },
    glossary: [
      { term: 'USB Power Delivery (USB-PD)', simpleExplanation: { de: 'Standard zur intelligenten Stromversorgung über USB-C (bis 100 W bzw. 240 W bei EPR) — lädt Notebooks direkt über das Monitor- oder Dock-Kabel.', en: 'Smart power negotiation over USB-C (up to 100 W or 240 W EPR) powering laptops directly from docks or monitors.' } },
      { term: 'DisplayPort MST (Daisy-Chaining)', simpleExplanation: { de: 'Multi-Stream Transport erlaubt es, mehrere Monitore hintereinander an einem einzigen DisplayPort-Ausgang zu betreiben.', en: 'Multi-Stream Transport lets you chain multiple monitors in series from one DisplayPort output.' } },
      { term: 'IPS-Panel', simpleExplanation: { de: 'In-Plane Switching: Monitor-Technik mit stabilen Farben und weiten Blickwinkeln — Standard für ergonomische Büro- und Grafikmonitore.', en: 'In-Plane Switching panel offering accurate colors and wide viewing angles — standard for office & design monitors.' } },
      { term: 'PCL vs. PostScript', simpleExplanation: { de: 'Seitenbeschreibungssprachen für Drucker: PCL (HP) ist schnell für Bürotexte; PostScript (Adobe) liefert maximale Farb-/Layout-Präzision im Druckgewerbe.', en: 'Printer page languages: PCL is fast for office docs; PostScript delivers exact layout/color fidelity for publishing.' } },
      { term: 'Follow-Me-Printing (Pull-Printing)', simpleExplanation: { de: 'Druckaufträge landen in einer zentralen Warteschlange und werden erst nach Authentifizierung (Chipkarte/PIN) an einem beliebigen freien Drucker ausgegeben.', en: 'Print jobs wait in a central queue and release only after authenticating (badge/PIN) at any available printer.' } },
    ],
    readingSections: [
      {
        heading: { de: 'USB-C, USB4 & Thunderbolt 4: Steckerform ≠ Protokoll', en: 'USB-C, USB4 & Thunderbolt 4: Connector ≠ Protocol' },
        paragraphs: [
          {
            de: 'In modernen Büroarbeitsplätzen (LF2 / AP1) ersetzen USB-C-Dockingstations und Monitore mit integriertem USB-C-Hub die alten proprietären Docking-Anschlüsse. Eine häufige Prüfungs- und Praxisfalle ist die Verwechslung von USB-C (nur die mechanische Steckerform!) mit den dahinterliegenden Protokollen und Stromstärken.',
            en: 'In modern workplaces (LF2/AP1), USB-C docks and hub monitors replace proprietary docking ports. A common trap is confusing USB-C (merely the physical connector!) with the underlying speed and power protocols.',
          },
        ],
        bulletPoints: [
          { de: 'USB 3.2 Gen 1 (5 Gbit/s), Gen 2 (10 Gbit/s), Gen 2x2 (20 Gbit/s) vs. USB4 & Thunderbolt 4 (40 Gbit/s garantiert, PCIe-Tunneling, 2× 4K@60Hz).', en: 'USB 3.2 Gen 1 (5 Gbps), Gen 2 (10 Gbps), Gen 2x2 (20 Gbps) vs. USB4 & Thunderbolt 4 (40 Gbps guaranteed, PCIe tunneling, dual 4K@60Hz).' },
          { de: 'USB Power Delivery (USB-PD): Handelt Spannung/Strom (5–48 V, bis 240 W) sicher aus; ein 65-W-Dock lädt Ultrabooks, eine mobile Workstation braucht oft 100–140 W.', en: 'USB-PD negotiates voltage/current safely up to 240 W; ultrabooks need ~65 W while mobile workstations often need 100–140 W.' },
          { de: 'DisplayPort Alt Mode: Leitet native Videosignale über ausgewählte Adern des USB-C-Kabels direkt zum Monitor.', en: 'DisplayPort Alt Mode carries native video signals over dedicated lanes inside the USB-C cable.' },
        ],
        formulaOrCommand: '1-Kabel-Arbeitsplatz:  USB-C (TB4/USB4) = Daten (40 Gbit/s) + Video (DP Alt Mode) + Strom (USB-PD 100 W)',
      },
      {
        heading: { de: 'Video-Schnittstellen (DisplayPort vs. HDMI) & Monitor-Panels', en: 'Video Interfaces (DisplayPort vs. HDMI) & Display Panels' },
        paragraphs: [
          {
            de: 'Für Büro-Arbeitsplätze empfiehlt die IHK-Praxis fast immer DisplayPort (DP 1.4 / 2.1): Es ist lizenzkostenfrei, unterstützt Daisy-Chaining (MST) für Dual-Monitor-Setups und verriegelt mechanisch sicher. HDMI (2.0 / 2.1) dominiert dagegen bei Beamern, Konferenzraum-TVs und Consumer-Geräten.',
            en: 'For office desks, DisplayPort (1.4/2.1) is preferred: royalty-free, supports MST daisy-chaining for dual monitors, and locks mechanically. HDMI (2.0/2.1) dominates projectors and conference room TVs.',
          },
        ],
        comparisonTable: {
          caption: { de: 'Vergleich der wichtigsten Monitor-Paneltechnologien', en: 'Comparison of Common Monitor Panel Technologies' },
          headers: [
            { de: 'Panel', en: 'Panel' },
            { de: 'Stärken', en: 'Strengths' },
            { de: 'Schwächen', en: 'Weaknesses' },
            { de: 'Bester Einsatz', en: 'Best Fit' },
          ],
          rows: [
            [
              { de: 'IPS', en: 'IPS' },
              { de: 'Sehr gute Farbtreue, weite Blickwinkel (178°)', en: 'Accurate colors, wide viewing angles (178°)' },
              { de: 'Geringerer Kontrast als VA/OLED (IPS-Glow)', en: 'Lower contrast than VA/OLED' },
              { de: 'Standard für Büro, Entwicklung & Grafik', en: 'Standard for office, dev & design' },
            ],
            [
              { de: 'VA', en: 'VA' },
              { de: 'Hoher Kontrast, tiefes Schwarz', en: 'High contrast, deep blacks' },
              { de: 'Schmalere Blickwinkel, leichtes Schlieren', en: 'Narrower angles, slight smearing' },
              { de: 'Curved-Büromonitore, Multimedia', en: 'Curved office monitors, media' },
            ],
            [
              { de: 'OLED', en: 'OLED' },
              { de: 'Perfektes Schwarz, blitzschnelle Reaktion', en: 'True black, instant response' },
              { de: 'Hoher Preis, Einbrennrisiko bei statischen Menüs', en: 'Higher cost, burn-in risk on static UI' },
              { de: 'Video-/Farb-Mastering, High-End', en: 'Color grading, high-end media' },
            ],
          ],
        },
      },
      {
        heading: { de: 'Drucktechnologien im Büro: Laser vs. Tintenstrahl & TCO', en: 'Office Printing: Laser vs. Inkjet & TCO' },
        paragraphs: [
          {
            de: 'Ein Klassiker der Beschaffungsaufgaben in AP1 ist der Vergleich zwischen Laser- und Business-Tintenstrahldruckern. Beim Laserdrucker wird eine Bildtrommel elektrisch aufgeladen, per Laser/LED belichtet, mit trockenem Tonerpulver bestäubt, aufs Papier übertragen und bei ca. 180–200 °C in der Fixiereinheit eingeschmolzen.',
            en: 'A classic AP1 procurement task compares laser and business inkjet printers. Laser printers electrostatically charge a drum, expose it with laser/LED light, transfer dry toner onto paper, and fuse it at ~180–200 °C.',
          },
        ],
        bulletPoints: [
          { de: 'Laserdrucker: Sehr hohe Druckgeschwindigkeit, wischfester Text, niedrige Seitenkosten bei hohem Volumen; aber hohe Stromspitzen beim Aufheizen & Feinstaub/Ozon-Filter beachten (nicht direkt neben dem Kopf aufstellen!).', en: 'Laser: High speed, smudge-proof text, low cost per page at volume; watch high fuser power peaks and fine-dust emissions (place in ventilated area!).' },
          { de: 'Business-Tintenstrahl (Piezo/Cold-Print): Geringerer Stromverbrauch (keine Heizwalze), exzellenter Fotodruck, kein Toner-Feinstaub; aber Tinte kann bei seltenem Drucken eintrocknen.', en: 'Business Inkjet (cold print): Lower power draw (no fuser), great photos, no toner dust; nozzles can dry if left unused.' },
          { de: 'TCO-Rechnung (Total Cost of Ownership): Kaufpreis + (Seiten pro Jahr × Jahre × Seitenpreis) + Wartungskit + Stromkosten.', en: 'TCO formula: Purchase price + (pages/yr × years × cost/page) + maintenance kit + electricity.' },
        ],
        formulaOrCommand: 'TCO_Drucker = Anschaffung + (Druckvolumen_gesamt × Seitenpreis) + Wartung + Energie',
      },
      {
        heading: { de: 'Sicheres Netzwerkdrucken: Printserver, IPP & Follow-Me-Printing', en: 'Secure Network Printing: Print Servers, IPP & Follow-Me' },
        paragraphs: [
          {
            de: 'In Unternehmen mit mehr als zehn Arbeitsplätzen werden Drucker zentral über einen Printserver verwaltet und per Gruppenrichtlinie (GPO) oder Intune ausgerollt. Das moderne Standardprotokoll ist IPP / IPPS (Port 631 TCP, TLS-verschlüsselt), das veraltetes unverschlüsseltes RAW-Printing (Port 9100) ablöst.',
            en: 'In offices with over ten users, printers are managed via a central print server deployed via GPO or Intune. Modern IPP/IPPS (TCP 631 over TLS) replaces legacy unencrypted RAW Port 9100 printing.',
          },
        ],
        bulletPoints: [
          { de: 'Datenschutz (DSGVO): Sensible Personal- oder Kundendaten dürfen nicht unbeaufsichtigt im Ausgabefach liegen → Follow-Me-Printing mit RFID-Chipkarte oder PIN!', en: 'GDPR privacy: Sensitive HR or customer prints must never sit unattended in trays → Follow-Me Printing with RFID badge or PIN!' },
          { de: 'Ausfallsicherheit: Fällt Drucker A aus (Papierstau/Toner leer), holt der Mitarbeiter seinen Job einfach am Nachbardrucker B ab.', en: 'Resilience: If printer A jams or runs dry, the user simply badges in at printer B to release the job.' },
          { de: 'Drucker-Härtung: Standard-Admin-Passwort ändern, ungenutzte Dienste (Telnet/FTP/SNMPv1) abschalten, Drucker ins eigene Drucker-VLAN stecken!', en: 'Printer hardening: Change default admin password, disable Telnet/FTP/SNMPv1, and isolate printers in a dedicated Printer VLAN!' },
        ],
        deepDive: {
          de: 'FISI-Praxistipp: Multifunktionsdrucker enthalten oft interne Festplatten/SSDs (Scan-to-Mail, Druckpuffer). Vor Leasing-Rückgabe oder Entsorgung muss die interne Festplatte unbedingt verschlüsselt bzw. sicher gelöscht werden!',
          en: 'FISI pro tip: Multifunction printers contain internal SSDs/HDDs caching scans and print jobs. Always enable disk encryption and wipe them before lease return or disposal!',
        },
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_dp_mst',
        sentenceBefore: { de: 'Um zwei Monitore über nur ein Kabel vom Notebook in Reihe zu verbinden (Daisy-Chaining), benötigt man DisplayPort mit', en: 'To connect two monitors in series (daisy-chaining) from one notebook cable, you need DisplayPort with' },
        sentenceAfter: { de: '.', en: '.' },
        options: [
          { de: 'MST (Multi-Stream Transport)', en: 'MST (Multi-Stream Transport)' },
          { de: 'PoE (Power over Ethernet)', en: 'PoE (Power over Ethernet)' },
          { de: 'VGA-Splitter', en: 'VGA Splitter' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'DisplayPort MST überträgt mehrere unabhängige Bildsignale über einen Ausgang — ein passiver Splitter würde das Bild nur klonen.',
          en: 'DisplayPort MST carries independent display streams over one port, whereas a passive splitter only mirrors the image.',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungskern LF2: Arbeitsplatz & Peripherie', en: 'IHK Exam Core LF2: Workplace & Peripherals' },
      points: [
        { de: 'USB-C allein garantiert weder 40 Gbit/s noch Bildausgabe — im Angebot immer explizit USB-PD-Wattzahl und DisplayPort-Alt-Mode/Thunderbolt prüfen.', en: 'USB-C alone guarantees neither 40 Gbps nor video — always verify USB-PD wattage and DP Alt Mode/Thunderbolt in specs.' },
        { de: 'Bei Drucker-Vergleichen immer eine vollständige TCO-Rechnung über die Nutzungsdauer (z. B. 3–5 Jahre) aufstellen — nie nur nach dem Kaufpreis entscheiden!', en: 'Always calculate full multi-year TCO when comparing printers — never decide on sticker price alone!' },
        { de: 'Netzwerkdrucker sind vollwertige Mini-Computer im LAN → eigenes VLAN, Firmware-Updates, Follow-Me-Printing und Festplatten-Löschung bei Rückgabe.', en: 'Network printers are full networked computers → dedicated VLAN, firmware updates, Follow-Me printing, and disk wipe on lease return.' },
      ],
    },
    references: [
      {
        title: { de: 'Wikipedia: Universal Serial Bus (USB-C, USB4 & Power Delivery)', en: 'Wikipedia: USB-C & USB4' },
        url: 'https://de.wikipedia.org/wiki/Universal_Serial_Bus',
        source: 'Wikipedia',
        summary: { de: 'Übersicht über USB-Generationen, Datenraten, Alt-Modes und USB Power Delivery.', en: 'Overview of USB generations, speeds, Alt Modes, and Power Delivery.' },
      },
      {
        title: { de: 'Wikipedia: DisplayPort & Multi-Stream Transport', en: 'Wikipedia: DisplayPort' },
        url: 'https://de.wikipedia.org/wiki/DisplayPort',
        source: 'Wikipedia',
        summary: { de: 'Technik, Versionen und Daisy-Chaining (MST) im Vergleich zu HDMI.', en: 'Technology, versions, and MST daisy-chaining compared with HDMI.' },
      },
    ],
    interactiveLab: {
      type: 'hardware_mainboard',
      prompt: {
        de: 'Untersuche im Hardware-Inspektor die Schnittstellen, Busse und Leistungswerte eines modernen Arbeitsplatz-Systems.',
        en: 'Inspect modern workstation buses, interfaces, and performance characteristics in the hardware inspector.',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Jedes USB-C-Kabel überträgt automatisch 4K-Bild und 100 W Ladestrom.“', en: '"Every USB-C cable automatically carries 4K video and 100 W charging."' },
        rightUnderstanding: { de: 'Nein! Viele billige USB-C-Ladekabel haben nur USB-2.0-Datenleitungen (480 Mbit/s) und keinen eMarker-Chip für > 60 W oder Video.', en: 'No! Many cheap USB-C charging cables only wire USB 2.0 (480 Mbps) and lack eMarker chips for > 60 W or video.' },
      },
      {
        wrongThought: { de: '„Laserdrucker gehören direkt auf jeden Schreibtisch, damit niemand laufen muss.“', en: '"Put a laser printer on every single desk so nobody has to walk."' },
        rightUnderstanding: { de: 'Schlecht für Gesundheit (Feinstaub/Lärm), TCO (zig verschiedene Toner) und Datenschutz — zentrale Abteilungsdrucker mit Follow-Me-Printing sind wirtschaftlicher und sicherer.', en: 'Bad for health (dust/noise), TCO (many cartridges), and privacy — centralized department printers with Follow-Me Printing are cleaner and cheaper.' },
      },
    ],
    workedExample: {
      title: { de: 'TCO-Vergleich zweier Büro-Drucker über 3 Jahre (30.000 Seiten/Jahr)', en: '3-Year TCO Comparison of Two Office Printers (30,000 Pages/Year)' },
      steps: [
        { de: 'Gesamtvolumen in 3 Jahren: 3 × 30.000 = 90.000 Seiten.', en: 'Total 3-year volume: 3 × 30,000 = 90,000 pages.' },
        { de: 'Drucker A (günstig): Kaufpreis 250 €, Seitenpreis 0,04 € → 250 € + (90.000 × 0,04 €) = 250 € + 3.600 € = 3.850 €.', en: 'Printer A (cheap): €250 upfront, €0.04/page → €250 + €3,600 = €3,850.' },
        { de: 'Drucker B (Business-Laser): Kaufpreis 950 €, Seitenpreis 0,015 € → 950 € + (90.000 × 0,015 €) = 950 € + 1.350 € = 2.300 €.', en: 'Printer B (business laser): €950 upfront, €0.015/page → €950 + €1,350 = €2,300.' },
        { de: 'Ersparnis: 3.850 € − 2.300 € = 1.550 € günstiger trotz fast viermal höherem Kaufpreis!', en: 'Savings: €3,850 − €2,300 = €1,550 cheaper despite almost 4× higher sticker price!' },
      ],
      result: { de: 'Drucker B gewinnt die TCO-Analyse klar mit 1.550 € Gesamtersparnis.', en: 'Printer B clearly wins TCO with €1,550 total savings.' },
    },
    miniChecks: [
      {
        question: { de: 'Welche Maßnahme schützt vertrauliche Ausdrucke an einem zentralen Abteilungsdrucker am wirksamsten nach DSGVO?', en: 'Which measure best protects confidential documents on a shared department printer under GDPR?' },
        options: [
          { de: 'Follow-Me-Printing mit Authentifizierung per Chipkarte oder PIN direkt am Gerät', en: 'Follow-Me Printing with badge or PIN authentication right at the device' },
          { de: 'Wechsel von A4- auf Recycling-Papier', en: 'Switching to recycled paper' },
          { de: 'Aktivierung von unverschlüsseltem Port 9100', en: 'Enabling unencrypted Port 9100' },
          { de: 'Erhöhung der Druckauflösung auf 1200 dpi', en: 'Increasing DPI to 1200' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! Erst wenn die berechtigte Person direkt vor dem Drucker steht und sich ausweist, startet die Ausgabe.',
          en: 'Exactly! Output starts only once the authorized person is physically standing at the printer.',
        },
      },
      {
        question: { de: 'Welcher Paneltyp eignet sich am besten für ergonomische Büro- und Grafik-Arbeitsplätze mit hohen Ansprüchen an Blickwinkelstabilität und Farbtreue?', en: 'Which display panel type is best suited for ergonomic office and design workstations needing color accuracy and wide viewing angles?' },
        options: [
          { de: 'IPS-Panel', en: 'IPS panel' },
          { de: 'TN-Panel', en: 'TN panel' },
          { de: 'Röhrenmonitor (CRT)', en: 'CRT monitor' },
          { de: 'Monochrom-E-Ink', en: 'Monochrome E-Ink' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! IPS bietet natürliche Farben und 178°-Blickwinkel — ideal für lange Arbeitstage und Team-Blicke auf denselben Monitor.',
          en: 'Right! IPS delivers true colors and 178° viewing angles — ideal for office ergonomics and collaboration.',
        },
      },
      {
        question: { de: 'Was garantiert der Standard Thunderbolt 4 im Vergleich zu einem beliebigen einfachen USB-C-Anschluss?', en: 'What does Thunderbolt 4 guarantee compared to an arbitrary basic USB-C port?' },
        options: [
          { de: 'Mindestens 40 Gbit/s Datenrate, PCIe-Tunneling, Videoausgabe (bis 2× 4K@60Hz) und Ladefunktion über ein Kabel.', en: 'Guaranteed 40 Gbps bandwidth, PCIe tunneling, video output (up to dual 4K@60Hz), and power delivery over one cable.' },
          { de: 'Es funktioniert nur mit Apple-Geräten.', en: 'It only works with Apple devices.' },
          { de: 'Es überträgt ausschließlich Strom ohne Daten.', en: 'It only transmits power without data.' },
          { de: 'Es ersetzt automatisch die Netzwerkkarte ohne Treiber.', en: 'It replaces Ethernet without any controllers.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Exakt! Thunderbolt 4 schreibt klare Mindestfähigkeiten vor, während ein reiner USB-C-Port auch nur USB 2.0 liefern könnte.',
          en: 'Spot on! Thunderbolt 4 mandates strict minimum capabilities, whereas a plain USB-C port might only carry USB 2.0.',
        },
      },
    ],
    feynmanKeywords: ['USB-C', 'Power Delivery', 'DisplayPort MST', 'IPS', 'TCO', 'Follow-Me-Printing'],
    nextAction: { label: { de: 'Hardware-Wissen im Quiz prüfen', en: 'Test Hardware Knowledge' }, targetView: 'game-rapid-quiz' },
  },

  // =========================================================================
  // 68. DYNAMISCHES ROUTING & HOCHVERFÜGBARKEIT (OSPF, BGP, LACP, VRRP)
  // =========================================================================
  {
    id: 'les_ihk_bgp_ospf_hochverfuegbarkeit',
    order: 68,
    stage: 'ap2',
    lernfeld: 'lf9',
    subject: 'netzwerk',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 22,
    title: {
      de: 'Dynamisches Routing & Hochverfügbarkeit: OSPF, BGP, LACP (802.3ad) & HSRP/VRRP',
      en: 'Dynamic Routing & High Availability: OSPF, BGP, LACP (802.3ad) & HSRP/VRRP',
    },
    subtitle: {
      de: 'Wie große Netze automatisch Umleitungen finden, Leitungen bündeln und Gateway-Ausfälle unbemerkt auffangen',
      en: 'How enterprise networks reroute automatically, aggregate links, and fail over default gateways seamlessly',
    },
    keyTakeaway: {
      de: 'OSPF findet per Dijkstra den schnellsten Weg im Firmennetz (IGP), BGP verbindet Autonome Systeme im Internet (EGP), LACP bündelt mehrere Kabel logisch zu einer fetten Leitung, und VRRP/HSRP teilt eine virtuelle Gateway-IP zwischen zwei Routern!',
      en: 'OSPF computes shortest internal paths via Dijkstra (IGP), BGP connects Autonomous Systems across the internet (EGP), LACP bonds cables into one logical link, and VRRP/HSRP shares one virtual gateway IP across two routers!',
    },
    learningObjectives: [
      {
        de: 'Statisches vs. dynamisches Routing sowie IGP (OSPF) vs. EGP (BGP) anhand von Metrik, Protokoll und Einsatzgebiet unterscheiden',
        en: 'Distinguish static vs. dynamic routing and IGP (OSPF) vs. EGP (BGP) by metric, protocol, and scope',
      },
      {
        de: 'Link Aggregation mit LACP (IEEE 802.3ad) für Redundanz und höheren Gesamtdurchsatz planen',
        en: 'Design Link Aggregation using LACP (IEEE 802.3ad) for redundancy and aggregate bandwidth',
      },
      {
        de: 'First-Hop-Redundanz mit VRRP / HSRP (Virtuelle IP & MAC, Active/Standby, Priority) prüfungssicher erklären',
        en: 'Explain First-Hop Redundancy (VRRP/HSRP: virtual IP/MAC, active/standby, priority) for AP2 exams',
      },
      {
        de: 'Single Points of Failure (SPOF) in Unternehmensnetzen erkennen und schichtübergreifend beseitigen',
        en: 'Identify and eliminate Single Points of Failure (SPOF) across L2 and L3 enterprise topologies',
      },
    ],
    everydayAnalogy: {
      title: {
        de: 'Navigationsgerät mit Live-Stau, zweispurige Brücke & Ersatz-Torwart',
        en: 'Live-Traffic GPS, Two-Lane Bridge & Backup Goalkeeper',
      },
      story: {
        de: 'Statisches Routing ist wie eine auf Papier gedruckte Wegbeschreibung — ist die Straße gesperrt, steckst du fest. OSPF ist wie ein Live-Navi in deiner Stadt, das sofort eine freie Nebenstraße berechnet. BGP ist der internationale Flugplan zwischen ganzen Ländern. LACP legt zwei Brücken nebeneinander, und VRRP stellt einen zweiten Torwart direkt daneben, der in einer Sekunde einspringt, falls der erste umknickt!',
        en: 'Static routing is a printed paper map — hit a roadblock and you are stuck. OSPF is live city GPS rerouting instantly. BGP is international flight routing between countries. LACP puts two bridges side-by-side, and VRRP keeps a backup goalkeeper ready to dive in the instant the starter trips!',
      },
      simpleStory: [
        {
          de: 'Stell dir eine große Stadt mit zehn Kreuzungen (Routern) vor. Wenn der Bürgermeister auf jedes Straßenschild von Hand schreibt „Zum Bahnhof immer geradeaus“, dann funktioniert das nur, solange keine Baustelle auftaucht (statisches Routing). Besser ist ein schlaues Navi-System wie OSPF: Alle Kreuzungen funken sich ständig zu, welche Straße offen und wie breit sie ist, und finden automatisch immer den schnellsten Weg!',
          en: 'Picture a big city with ten intersections (routers). If the mayor hand-paints fixed signs ("Train station straight ahead"), any roadblock traps everyone (static routing). A smart live GPS like OSPF is much better: intersections constantly tell each other which roads are open and wide, automatically computing the fastest path!',
        },
        {
          de: 'Und was, wenn ein wichtiges Kabel zwischen zwei Gebäuden reißt? Mit LACP (Link Aggregation) bindest du einfach zwei oder vier Kabel wie ein dickes Seil zusammen. Fällt eins davon aus, fließt der Verkehr blitzschnell über die übrigen Kabel weiter — und solange alle heil sind, passen doppelt so viele Daten gleichzeitig durch!',
          en: 'And what if an important cable between two buildings snaps? With LACP (Link Aggregation), you bundle two or four cables into one thick logical pipe. If one snaps, traffic keeps flowing smoothly over the remaining wires — and while healthy, twice as much data flows!',
        },
        {
          de: 'Zum Schluss gibt es noch ein super schlaues Trick-Schild am Ausgang deines Netzwerks (Standard-Gateway): Alle PCs kennen nur eine einzige ausgedachte Adresse, zum Beispiel 192.168.10.1. Dahinter stehen aber heimlich ZWEI echte Router (VRRP). Der Chef-Router antwortet — und falls er Stromausfall hat, übernimmt der Ersatz-Router in weniger als einer Sekunde dieselbe Adresse, ohne dass irgendein PC etwas merkt!',
          en: 'Finally, there is a genius trick at your network exit (the default gateway): every PC only knows one shared virtual address, like 192.168.10.1. Secretly, TWO real routers share it (VRRP). The primary answers — and if its power dies, the backup claims the exact same address in under a second without any PC noticing!',
        },
      ],
      howItWorksSteps: [
        {
          de: '1. Wege im eigenen Netz automatisieren (OSPF): Alle Router tauschen ihren Netzplan aus (Link-State) und berechnen per Dijkstra-Algorithmus die kürzeste Route.',
          en: '1. Automate internal routes (OSPF): Routers share their full map (Link-State) and compute shortest paths via Dijkstra.',
        },
        {
          de: '2. Netze weltweit verbinden (BGP): Große Provider und Firmen-AS tauschen über TCP 179 ganze Präfixe anhand von Richtlinien (Policies/AS-Pfad) aus.',
          en: '2. Connect global networks (BGP): ISPs and enterprise Autonomous Systems exchange prefixes over TCP 179 using policies and AS paths.',
        },
        {
          de: '3. Kabel bündeln (LACP): Zwei 10-Gbit/s-Links werden zu einem 20-Gbit/s-Port-Channel — verhindert gleichzeitig STP-Blockaden!',
          en: '3. Bundle cables (LACP): Two 10 Gbps links form one 20 Gbps Port-Channel — avoiding STP blocking while adding redundancy!',
        },
        {
          de: '4. Gateway absichern (VRRP/HSRP): Zwei Router teilen sich eine virtuelle IP + virtuelle MAC; Hello-Pakete prüfen jede Sekunde, ob der Master noch lebt.',
          en: '4. Protect the gateway (VRRP/HSRP): Two routers share one virtual IP + MAC; hello packets check every second if the master is alive.',
        },
      ],
      ahaMoment: {
        de: 'Aha-Moment: Hochverfügbarkeit entsteht im Team — LACP schützt die Kabel (L2), VRRP schützt das Standard-Gateway (L3) und OSPF/BGP suchen neue Routen durch das ganze Netz!',
        en: 'Aha moment: True high availability is teamwork — LACP protects cables (L2), VRRP protects the default gateway (L3), and OSPF/BGP reroute across the whole network!',
      },
      mapping: [
        { everyday: { de: 'Live-Navi in der Stadt (sucht breiteste, freie Straße)', en: 'Live city GPS (picks widest open road)' }, itConcept: { de: 'OSPF (Link-State IGP, Metrik = Bandbreite/Kosten)', en: 'OSPF (Link-State IGP, metric = bandwidth cost)' } },
        { everyday: { de: 'Internationaler Flugplan zwischen Ländern', en: 'International flight network between countries' }, itConcept: { de: 'BGP (Path-Vector EGP zwischen Autonomen Systemen)', en: 'BGP (Path-Vector EGP between Autonomous Systems)' } },
        { everyday: { de: 'Zwei Brücken nebeneinander als gemeinsame Autobahn', en: 'Two parallel bridges acting as one highway' }, itConcept: { de: 'LACP / IEEE 802.3ad (Link Aggregation / EtherChannel)', en: 'LACP / IEEE 802.3ad (Link Aggregation)' } },
        { everyday: { de: 'Ersatz-Torwart mit derselben Rückennummer springt sofort ein', en: 'Backup goalkeeper wearing the same jersey dives in instantly' }, itConcept: { de: 'VRRP / HSRP (Virtuelle Gateway-IP & Failover)', en: 'VRRP / HSRP (Virtual Gateway IP & Failover)' } },
      ],
    },
    glossary: [
      { term: 'OSPF (Open Shortest Path First)', simpleExplanation: { de: 'Herstellerunabhängiges Link-State-Routing-Protokoll (IP-Protokoll 89, keine Ports). Nutzt Dijkstra und die Bandbreite als Metrik.', en: 'Open link-state IGP (IP protocol 89, no ports) using Dijkstra and interface bandwidth as its cost metric.' } },
      { term: 'BGP (Border Gateway Protocol)', simpleExplanation: { de: 'Das Routing-Protokoll des Internets (TCP Port 179). Verbindet Autonome Systeme (AS) anhand von Pfadlänge und Geschäfts-Policies.', en: 'The routing protocol of the internet (TCP 179), connecting Autonomous Systems using AS-path length and policies.' } },
      { term: 'LACP (IEEE 802.3ad / 802.1AX)', simpleExplanation: { de: 'Dynamisches Bündeln mehrerer physischer Switch-Ports zu einer einzigen logischen Verbindung (Ausfallsicherheit + Lastverteilung).', en: 'Dynamically aggregates multiple physical switch ports into one logical trunk for redundancy and load distribution.' } },
      { term: 'VRRP vs. HSRP', simpleExplanation: { de: 'Beide bieten redundante Standard-Gateways über eine virtuelle IP. VRRP (RFC 5798) ist herstellerneutral; HSRP ist Cisco-proprietär.', en: 'Both provide redundant default gateways via a virtual IP. VRRP (RFC 5798) is open-standard; HSRP is Cisco-proprietary.' } },
      { term: 'Administrative Distanz (AD)', simpleExplanation: { de: 'Vertrauenswürdigkeit einer Routing-Quelle (kleiner = besser): Directly Connected (0) < Static (1) < eBGP (20) < OSPF (110) < RIP (120).', en: 'Trustworthiness rank of a route source (lower wins): Connected (0) < Static (1) < eBGP (20) < OSPF (110) < RIP (120).' } },
    ],
    readingSections: [
      {
        heading: { de: 'Statisches vs. Dynamisches Routing: OSPF (IGP) und BGP (EGP)', en: 'Static vs. Dynamic Routing: OSPF (IGP) and BGP (EGP)' },
        paragraphs: [
          {
            de: 'In kleinen Zweigstellen mit nur einem Internet-Ausgang ist statisches Routing (z. B. Default Route 0.0.0.0/0 zum Gateway) einfach, sicher und ressourcenschonend. Sobald ein Unternehmen jedoch mehrere Standorte, redundante Leitungen oder viele Subnetze betreibt, pflegen Administratoren Routen nicht mehr von Hand — dynamische Routing-Protokolle übernehmen die Topologie-Erkennung und Konvergenz bei Leitungsausfall.',
            en: 'Small branch offices with one exit use static routing (0.0.0.0/0). Once enterprises run multiple sites or redundant links, dynamic routing protocols handle discovery and failover automatically.',
          },
        ],
        comparisonTable: {
          caption: { de: 'IHK-Vergleich: RIP vs. OSPF vs. BGP', en: 'IHK Comparison: RIP vs. OSPF vs. BGP' },
          headers: [
            { de: 'Protokoll', en: 'Protocol' },
            { de: 'Typ / Bereich', en: 'Type / Scope' },
            { de: 'Metrik / Entscheidung', en: 'Metric / Decision' },
            { de: 'Transport / Besonderheit', en: 'Transport / Key Fact' },
          ],
          rows: [
            [
              { de: 'RIP (v2)', en: 'RIP (v2)' },
              { de: 'Distance-Vector (IGP)', en: 'Distance-Vector (IGP)' },
              { de: 'Hop-Count (max. 15 Hops!)', en: 'Hop count (max 15 hops!)' },
              { de: 'UDP 520 · veraltet, ignoriert Bandbreite', en: 'UDP 520 · legacy, ignores link speed' },
            ],
            [
              { de: 'OSPF', en: 'OSPF' },
              { de: 'Link-State (IGP)', en: 'Link-State (IGP)' },
              { de: 'Kosten = Referenzbandbreite / Linkspeed', en: 'Cost = Ref Bandwidth / Link Speed' },
              { de: 'IP-Proto 89 (kein Port!) · Areas (Backbone Area 0)', en: 'IP proto 89 (no port!) · Areas (Area 0)' },
            ],
            [
              { de: 'BGP', en: 'BGP' },
              { de: 'Path-Vector (EGP)', en: 'Path-Vector (EGP)' },
              { de: 'AS-Pfad, Local Preference, Policies', en: 'AS-Path, Local Preference, Policies' },
              { de: 'TCP 179 (OSI L7!) · Internet-Backbone', en: 'TCP 179 (OSI L7!) · Internet backbone' },
            ],
          ],
        },
        formulaOrCommand: 'OSPF-Kosten = Referenzbandbreite / Schnittstellenbandbreite   (z. B. 1000 Mbit/s / 100 Mbit/s = Kosten 10)',
      },
      {
        heading: { de: 'Link Aggregation (LACP / IEEE 802.3ad): Bündeln ohne STP-Blockade', en: 'Link Aggregation (LACP / IEEE 802.3ad): Bundling Without STP Blocking' },
        paragraphs: [
          {
            de: 'Verbindet man zwei Switches einfach mit zwei normalen Patchkabeln, erkennt Spanning Tree (STP) eine Schleife und blockiert eine der beiden Leitungen komplett — die zweite Leitung liegt ungenutzt brach. Erst Link Aggregation (LACP) fasst bis zu 8 physische Links zu einem einzigen logischen Trunk (Port-Channel / Bond) zusammen.',
            en: 'Plugging two plain cables between two switches triggers Spanning Tree (STP) to block one link completely. Link Aggregation (LACP) combines up to 8 physical cables into one logical Port-Channel so STP sees a single healthy link.',
          },
        ],
        bulletPoints: [
          { de: 'Ausfallsicherheit: Reißt ein Kabel oder stirbt ein SFP-Modul, bleiben die übrigen Links sofort aktiv (Sub-Sekunden-Umschaltung).', en: 'Redundancy: If one cable or SFP fails, traffic shifts seamlessly to surviving links.' },
          { de: 'Durchsatz-Nuance (IHK-Falle!): Zwei gebündelte 1-Gbit/s-Links liefern 2 Gbit/s Gesamtdurchsatz für VIELE parallele Verbindungen — eine EINZELNE TCP-Session nutzt meist trotzdem maximal 1 Gbit/s (Hash-Verteilung nach MAC/IP/Port).', en: 'Throughput nuance (exam favorite!): Two 1 Gbps links deliver 2 Gbps aggregate across many parallel flows — a single TCP stream typically stays capped at 1 Gbps due to per-flow hashing.' },
          { de: 'Voraussetzungen: Alle Ports im Bündel müssen identische Geschwindigkeit, Vollduplex und gleiche VLAN-Konfiguration besitzen!', en: 'Prerequisites: All member ports must match speed, full duplex, and VLAN configuration!' },
        ],
      },
      {
        heading: { de: 'First-Hop-Redundanz: VRRP & HSRP für ausfallsichere Gateways', en: 'First-Hop Redundancy: VRRP & HSRP for Resilient Gateways' },
        paragraphs: [
          {
            de: 'Auf jedem Client steht genau ein Standard-Gateway (z. B. 10.10.20.1). Fällt dieser eine Router aus, sind alle Clients sofort vom Internet und anderen VLANs abgeschnitten — selbst wenn daneben ein zweiter Router steht! First-Hop Redundancy Protocols (FHRP) wie VRRP (offener Standard) und HSRP (Cisco) lösen dieses Problem elegant.',
            en: 'Every host has only one default gateway (e.g., 10.10.20.1). If that single router dies, clients lose external access even with a spare router next door. FHRPs like VRRP (open standard) and HSRP (Cisco) solve this cleanly.',
          },
        ],
        bulletPoints: [
          { de: 'Gemeinsame Virtuelle IP (VIP) & Virtuelle MAC: Router A hat z. B. .2, Router B hat .3 — beide teilen sich die virtuelle Gateway-IP .1.', en: 'Shared Virtual IP (VIP) & Virtual MAC: Router A uses .2, Router B uses .3 — both share virtual gateway .1.' },
          { de: 'Wahl des Master/Active-Routers: Der Router mit der höheren Priority (Standard 100, Bereich 1–254) übernimmt die VIP und antwortet auf ARP-Anfragen.', en: 'Master/Active election: Highest priority wins (default 100) and answers ARP for the virtual IP.' },
          { de: 'Failover: Bleiben die periodischen VRRP-Advertisements (Multicast 224.0.0.18, IP-Proto 112) aus, übernimmt der Backup-Router die VIP innerhalb von ~3 Sekunden (oder schneller mit BFD).', en: 'Failover: If VRRP advertisements (224.0.0.18, IP proto 112) stop, the backup assumes the VIP within ~3 seconds (faster with BFD).' },
        ],
        formulaOrCommand: 'Router A (.2, Prio 150 = Master)  +  Router B (.3, Prio 100 = Backup)  →  Clients nutzen VIP .1',
      },
      {
        heading: { de: 'Ganzheitliche Hochverfügbarkeit: Redundanz auf allen Ebenen denken', en: 'Holistic High Availability: Eliminating SPOFs on Every Layer' },
        paragraphs: [
          {
            de: 'In AP2-Entwurfsaufgaben sollen Sie oft bestehende Firmennetze auf „Single Points of Failure“ untersuchen und ein Hochverfügbarkeitskonzept skizzieren. Prüfen Sie dafür systematisch von Schicht 1 nach Schicht 7 jede einzelne Komponente.',
            en: 'AP2 design tasks frequently ask you to audit an enterprise network for SPOFs and propose an HA architecture. Audit systematically from Layer 1 up to Layer 7.',
          },
        ],
        bulletPoints: [
          { de: 'L1 (Strom & Kabel): Redundante Netzteile an zwei getrennten Stromkreisen/USVs, getrennte Kabeltrassen (Wege-Redundanz) zum Provider.', en: 'L1 (Power & Cables): Dual PSUs on separate UPS feeds, physically diverse fiber paths to ISPs.' },
          { de: 'L2 (Switching): Core-Switch-Stack / MLAG + LACP-Uplinks von jedem Etagenswitch zu beiden Core-Switches.', en: 'L2 (Switching): Core switch stack / MLAG + LACP uplinks from every access switch to both cores.' },
          { de: 'L3 (Routing & WAN): VRRP/HSRP-Firewall-Cluster (Aktiv/Passiv oder Aktiv/Aktiv) + zwei unabhängige ISP-Uplinks (z. B. Glasfaser + 5G/BGP).', en: 'L3 (Routing & WAN): VRRP/HSRP firewall cluster + dual independent ISPs (e.g., fiber + 5G/BGP).' },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_vrrp_vip',
        sentenceBefore: { de: 'Bei VRRP tragen alle Clients im Subnetz als Standard-Gateway nicht die echte Interface-IP eines einzelnen Routers ein, sondern die gemeinsame', en: 'With VRRP, clients configure their default gateway not to one router’s physical IP, but to the shared' },
        sentenceAfter: { de: '.', en: '.' },
        options: [
          { de: 'Virtuelle IP-Adresse (VIP)', en: 'Virtual IP address (VIP)' },
          { de: 'Broadcast-Adresse', en: 'Broadcast address' },
          { de: 'Loopback-Adresse (127.0.0.1)', en: 'Loopback address (127.0.0.1)' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'Fällt der Master-Router aus, wandert die virtuelle IP (samt virtueller MAC) nahtlos auf den Backup-Router — kein Client muss umkonfiguriert werden.',
          en: 'When the master fails, the virtual IP and MAC migrate seamlessly to the backup router with zero client changes.',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungskern AP2: Routing & Redundanz', en: 'IHK Exam Core AP2: Routing & Redundancy' },
      points: [
        { de: 'OSPF bewertet Links nach Bandbreite (schnelle 10G-Strecke schlägt langsame 100M-Strecke), während das alte RIP stur nur Hops zählt!', en: 'OSPF picks routes by bandwidth cost (a 10G path beats a 100M path), whereas legacy RIP blindly counts hops!' },
        { de: 'Herstellerneutralität in IHK-Konzepten: VRRP (RFC-Standard) und LACP (IEEE 802.3ad) funktionieren zwischen verschiedenen Switch-Herstellern (HSRP/PAgP sind Cisco-spezifisch).', en: 'Vendor neutrality matters in exams: VRRP and LACP work across mixed vendors, whereas HSRP/PAgP are Cisco-proprietary.' },
        { de: 'BGP läuft auf TCP Port 179 (Anwendungsschicht!), OSPF direkt auf IP-Protokoll 89 (ohne TCP/UDP-Port).', en: 'BGP rides over TCP 179 (Application layer!), while OSPF runs directly on IP protocol 89 (no TCP/UDP port).' },
      ],
    },
    references: [
      {
        title: { de: 'Wikipedia: Open Shortest Path First (OSPF)', en: 'Wikipedia: OSPF' },
        url: 'https://de.wikipedia.org/wiki/Open_Shortest_Path_First',
        source: 'Wikipedia',
        summary: { de: 'Link-State-Algorithmus (Dijkstra), Areas und Kosten-Metrik von OSPF.', en: 'Link-state Dijkstra algorithm, areas, and cost metrics in OSPF.' },
      },
      {
        title: { de: 'Wikipedia: Virtual Router Redundancy Protocol (VRRP)', en: 'Wikipedia: VRRP' },
        url: 'https://de.wikipedia.org/wiki/Virtual_Router_Redundancy_Protocol',
        source: 'Wikipedia',
        summary: { de: 'Funktionsweise von Master/Backup-Wahl, virtueller IP/MAC und Failover.', en: 'How Master/Backup election, virtual IP/MAC, and failover operate.' },
      },
    ],
    interactiveLab: {
      type: 'vlan_routing_sim',
      preset: 'ping',
      prompt: {
        de: 'Simuliere Inter-VLAN-Routing in der Topologie und überlege, wo Redundanz (LACP + VRRP) den Router-on-a-Stick als SPOF absichern würde.',
        en: 'Simulate inter-VLAN routing in the topology and identify where LACP + VRRP eliminate the single router as a SPOF.',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Mit 2× 1 Gbit/s LACP lädt ein einzelner PC eine Datei doppelt so schnell (2 Gbit/s) herunter.“', en: '"With 2× 1 Gbps LACP a single PC downloads one file at 2 Gbps."' },
        rightUnderstanding: { de: 'Falsch! Um Paket-Umordnung (Out-of-Order) zu vermeiden, schickt LACP denselben Datenstrom immer über dieselbe Leitung — erst mehrere parallele Clients/Sessions nutzen die vollen 2 Gbit/s.', en: 'Wrong! To avoid packet reordering, LACP hashes a single flow onto one member link — aggregate 2 Gbps is achieved across multiple concurrent flows.' },
      },
      {
        wrongThought: { de: '„BGP und OSPF sind austauschbar — beides macht einfach Routing.“', en: '"BGP and OSPF are interchangeable — both just route packets."' },
        rightUnderstanding: { de: 'OSPF ist ein schnelles IGP für das interne Firmennetz (Link-State); BGP ist das EGP zwischen Autonomen Systemen im Internet und steuert Routen nach Richtlinien (Policies).', en: 'OSPF is a fast internal IGP (Link-State); BGP is an external EGP between Autonomous Systems controlled by business policies.' },
      },
    ],
    workedExample: {
      title: { de: 'OSPF-Pfadentscheidung bei zwei Wegen zum Rechenzentrum', en: 'OSPF Path Choice Between Two Data Center Links' },
      steps: [
        { de: 'Referenzbandbreite: 10.000 Mbit/s (10 Gbit/s). Weg A (direkt): 1 Hop über 100 Mbit/s. Weg B (Umweg über R2): 2 Hops über jeweils 1.000 Mbit/s (1 Gbit/s).', en: 'Reference bandwidth: 10,000 Mbps. Path A (direct): 1 hop over 100 Mbps. Path B (via R2): 2 hops over 1,000 Mbps each.' },
        { de: 'Kosten Weg A: 10.000 / 100 = 100.', en: 'Cost Path A: 10,000 / 100 = 100.' },
        { de: 'Kosten Weg B: (10.000 / 1.000) + (10.000 / 1.000) = 10 + 10 = 20.', en: 'Cost Path B: (10,000 / 1,000) + (10,000 / 1,000) = 10 + 10 = 20.' },
        { de: 'Vergleich: Kosten 20 < 100 → OSPF wählt den schnelleren 2-Hop-Weg B (während das alte RIP fälschlich den lahmen 1-Hop-Weg A gewählt hätte!).', en: 'Comparison: Cost 20 < 100 → OSPF selects faster 2-hop Path B (whereas legacy RIP would blindly pick slow 1-hop Path A!).' },
      ],
      result: { de: 'OSPF routet über Weg B (Kosten 20) und nutzt Weg A nur automatisch als Fallback bei Ausfall.', en: 'OSPF routes via Path B (cost 20) and automatically fails over to Path A only if Path B drops.' },
    },
    miniChecks: [
      {
        question: { de: 'Welches Protokoll ist der herstellerunabhängige Standard für ein redundantes Standard-Gateway mit virtueller IP?', en: 'Which protocol is the vendor-neutral standard for a redundant default gateway sharing a virtual IP?' },
        options: [
          { de: 'VRRP (Virtual Router Redundancy Protocol)', en: 'VRRP (Virtual Router Redundancy Protocol)' },
          { de: 'HSRP (Cisco-proprietär)', en: 'HSRP (Cisco-proprietary)' },
          { de: 'DHCP', en: 'DHCP' },
          { de: 'STP', en: 'STP' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! VRRP (RFC 5798) funktioniert herstellerübergreifend zwischen z. B. OPNsense, Cisco, Juniper und Linux-Routern.',
          en: 'Exactly! VRRP (RFC 5798) interoperates across vendors including OPNsense, Cisco, Juniper, and Linux.',
        },
      },
      {
        question: { de: 'Warum bündelt man zwei Switch-Uplinks per LACP (IEEE 802.3ad), statt sie einfach ohne Konfiguration parallel einzustecken?', en: 'Why bundle two switch uplinks with LACP (IEEE 802.3ad) instead of just plugging both cables in?' },
        options: [
          { de: 'Ohne LACP blockiert Spanning Tree (STP) eine Leitung gegen Schleifen; mit LACP arbeiten beide Leitungen aktiv für Redundanz und höheren Gesamtdurchsatz.', en: 'Without LACP, STP blocks one link to prevent loops; LACP keeps both active for redundancy and aggregate bandwidth.' },
          { de: 'Weil LACP automatisch eine IPsec-Verschlüsselung aktiviert.', en: 'Because LACP automatically enables IPsec encryption.' },
          { de: 'Weil normale Patchkabel sonst nur Halbduplex laufen.', en: 'Because plain patch cables only run half duplex otherwise.' },
          { de: 'Weil LACP VLANs überflüssig macht.', en: 'Because LACP eliminates the need for VLANs.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Perfekt! LACP vereint beide physischen Links zu einem logischen Kanal — keine Schleife, doppelte Gesamtkapazität und sofortiger Ausfallschutz.',
          en: 'Spot on! LACP merges both cables into one logical channel — loop-free, doubled aggregate capacity, and instant failover.',
        },
      },
      {
        question: { de: 'Welches Protokoll verbindet Autonome Systeme (AS) zwischen Internet-Providern und nutzt TCP Port 179?', en: 'Which protocol connects Autonomous Systems (AS) across internet providers using TCP port 179?' },
        options: [
          { de: 'BGP (Border Gateway Protocol)', en: 'BGP (Border Gateway Protocol)' },
          { de: 'OSPF', en: 'OSPF' },
          { de: 'RIPv2', en: 'RIPv2' },
          { de: 'ARP', en: 'ARP' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! BGP ist das Exterior Gateway Protocol (EGP) des Internets und arbeitet über TCP 179.',
          en: 'Correct! BGP is the internet’s Exterior Gateway Protocol (EGP) operating over TCP 179.',
        },
      },
    ],
    feynmanKeywords: ['OSPF', 'BGP', 'LACP', 'VRRP', 'Virtuelle IP', 'SPOF'],
    nextAction: { label: { de: 'OSI, Ports & Routing trainieren', en: 'Practice OSI, Ports & Routing' }, targetView: 'game-rapid-quiz' },
  },
];
