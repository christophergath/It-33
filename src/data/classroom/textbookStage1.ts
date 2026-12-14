import type { TextbookExpansion } from './textbookTypes';

export const TEXTBOOK_STAGE_1: Record<string, TextbookExpansion> = {
  les_m1_osi_tcp: {
    extraReadingSections: [
      {
        heading: {
          de: 'Kapselung (Encapsulation), PDUs & TCP vs. UDP im Protokollvergleich',
          en: 'Encapsulation, PDUs & TCP vs. UDP Protocol Comparison',
        },
        paragraphs: [
          {
            de: 'Wenn ein Browser eine HTTPS-Seite anfordert, wandern die Daten von Schicht 7 nach Schicht 1 nach unten — jede Schicht verpackt das Paket der darüberliegenden Schicht mit ihrem eigenen Steuer-Header (Encapsulation). Entsprechend trägt die Dateneinheit (PDU — Protocol Data Unit) auf jeder Schicht einen eigenen Fachnamen: Daten (L5–L7) → Segment/Datagramm (L4 mit Quell-/Zielport) → Paket (L3 mit Quell-/Ziel-IP) → Frame/Rahmen (L2 mit Quell-/Ziel-MAC plus Prüfsumme FCS im Trailer!) → Bitstrom/Signale (L1). Beim Empfänger erfolgt exakt das umgekehrte Entpacken (Decapsulation).',
            en: 'When a browser fetches HTTPS data, payload flows down from Layer 7 to Layer 1 with each layer prepending its own header (Encapsulation). The Protocol Data Unit (PDU) changes name at every layer: Data (L5–L7) → Segment/Datagram (L4 ports) → Packet (L3 IPs) → Frame (L2 MACs + FCS trailer) → Bits (L1).',
          },
          {
            de: 'Auf Schicht 4 (Transport) stehen zwei gegensätzliche Protokolle zur Wahl: TCP (RFC 9293) arbeitet verbindungsorientiert mit 3-Wege-Handshake, Sequenznummern, Empfangsbestätigungen (ACKs), Flusskontrolle (Sliding Window) und Staukontrolle — garantiert also vollständige, reihenfolgetreue Zustellung (z. B. HTTPS, SSH, SMTP). UDP (RFC 768) verzichtet auf Handshake und Nachsendung (nur 8 Byte Header statt mindestens 20 Byte bei TCP) und minimiert Latenz — unverzichtbar für Echtzeit-Dienste wie VoIP (RTP), DNS-Abfragen, DHCP und Online-Gaming.',
            en: 'Layer 4 offers two contrasting protocols: TCP (RFC 9293) is connection-oriented with 3-way handshake, sequence numbers, ACKs, flow and congestion control for reliable delivery. UDP (RFC 768) uses a minimal 8-byte header with no handshake or retransmits for low-latency traffic like VoIP, DNS, and DHCP.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'OSI-Schichtenmodell vs. TCP/IP-Modell mit PDUs, Protokollen & Geräten',
            en: 'OSI Model vs. TCP/IP Model with PDUs, Protocols & Devices',
          },
          headers: [
            { de: 'OSI-Schicht', en: 'OSI Layer' },
            { de: 'PDU', en: 'PDU' },
            { de: 'Adressierung / Protokolle', en: 'Addressing / Protocols' },
            { de: 'Typische Geräte', en: 'Typical Devices' },
          ],
          rows: [
            [{ de: '7 Anwendung / 6 Darstellung / 5 Sitzung', en: '7 App / 6 Pres / 5 Session' }, { de: 'Daten', en: 'Data' }, { de: 'HTTPS, DNS, SSH, SMB, TLS, SMTP', en: 'HTTPS, DNS, SSH, SMB, TLS, SMTP' }, { de: 'Proxy, WAF, Application Gateway', en: 'Proxy, WAF, App Gateway' }],
            [{ de: '4 Transport', en: '4 Transport' }, { de: 'Segment (TCP) / Datagramm (UDP)', en: 'Segment / Datagram' }, { de: 'Ports (0–65535): TCP, UDP, QUIC', en: 'Ports (0–65535): TCP, UDP, QUIC' }, { de: 'Stateful Firewall, Load Balancer', en: 'Stateful Firewall, Load Balancer' }],
            [{ de: '3 Vermittlung (Network)', en: '3 Network' }, { de: 'Paket (Packet)', en: 'Packet' }, { de: 'IPv4, IPv6, ICMP, OSPF, BGP, IPsec', en: 'IPv4, IPv6, ICMP, OSPF, BGP' }, { de: 'Router, Layer-3-Switch', en: 'Router, Layer-3 Switch' }],
            [{ de: '2 Sicherung (Data Link)', en: '2 Data Link' }, { de: 'Frame (Rahmen)', en: 'Frame' }, { de: 'MAC-Adresse (48 Bit), Ethernet 802.3, VLAN 802.1Q, ARP', en: 'MAC (48-bit), Ethernet, 802.1Q, ARP' }, { de: 'Switch, Bridge, WLAN-AP', en: 'Switch, Bridge, Wi-Fi AP' }],
            [{ de: '1 Bitübertragung (Physical)', en: '1 Physical' }, { de: 'Bits / Symbole', en: 'Bits / Symbols' }, { de: 'Spannung, Lichtimpulse, Funk, RJ45, LWL', en: 'Voltage, light pulses, RF, RJ45, fiber' }, { de: 'Kabel, Repeater, Hub, Medienkonverter', en: 'Cables, Repeater, Hub, Transceiver' }],
          ],
        },
      },
      {
        heading: {
          de: 'Port-Bereiche nach IANA & Socket-Paarung (IP + Port + Protokoll)',
          en: 'IANA Port Ranges & Socket Pairing (IP + Port + Protocol)',
        },
        paragraphs: [
          {
            de: 'Eine IP-Adresse adressiert einen Host im Netzwerk — erst die 16-Bit-Portnummer (0 bis 65.535) adressiert den konkreten Dienst auf diesem Host. Die IANA gliedert Ports in drei Bereiche: Well-Known Ports (0–1023, für privilegierte Systemdienste wie 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS), Registered Ports (1024–49151, z. B. 3306 MySQL, 3389 RDP, 5432 PostgreSQL) und Dynamic/Ephemeral Ports (49152–65535), die ein Client-Betriebssystem dynamisch als Quellport wählt, damit mehrere Browser-Tabs parallel dieselbe Ziel-IP auf Port 443 ansprechen können.',
            en: 'An IP address identifies a host, while a 16-bit port (0–65,535) identifies the process/service. IANA divides ports into Well-Known (0–1023), Registered (1024–49151), and Ephemeral/Dynamic (49152–65535) used as client source ports so multiple concurrent connections stay distinct.',
          },
        ],
        formulaOrCommand:
          '5-Tupel einer TCP-Verbindung:\n  (Protokoll: TCP, Client-IP: 192.168.10.25, Client-Port: 54321, Server-IP: 93.184.216.34, Server-Port: 443)\nDiagnose: ss -tulpen   (Linux)   |   netstat -ano   (Windows)',
        deepDive: {
          de: 'Wichtige IHK-Details: DNS nutzt standardmäßig UDP 53 für normale Anfragen, schaltet aber bei Zonentransfers (AXFR) oder Antworten > 512 Byte (ohne EDNS0) auf TCP 53 um! Und ein Layer-2-Switch verändert beim Weiterleiten eines Frames weder Quell- noch Ziel-MAC — erst ein Layer-3-Router ersetzt die MAC-Adressen für den nächsten Hop, während die IP-Adressen Ende-zu-Ende gleich bleiben (ohne NAT).',
          en: 'IHK detail: DNS uses UDP 53 for standard queries and TCP 53 for zone transfers/large responses. A L2 switch never rewrites MAC addresses; a L3 router rewrites L2 MACs hop-by-hop while preserving end-to-end IPs.',
        },
      },
    ],
    references: [
      {
        title: { de: 'OSI-Modell (ISO/IEC 7498-1) — Alle 7 Schichten im Detail', en: 'OSI Model (ISO/IEC 7498-1)' },
        url: 'https://de.wikipedia.org/wiki/OSI-Modell',
        source: 'Wikipedia (DE)',
        summary: { de: 'Normgerechte Beschreibung der 7 Schichten, PDUs und Schnittstellen.', en: 'Full specification of the 7 layers, PDUs, and interfaces.' },
      },
      {
        title: { de: 'Transmission Control Protocol (RFC 9293)', en: 'TCP Specification (RFC 9293)' },
        url: 'https://datatracker.ietf.org/doc/html/rfc9293',
        source: 'IETF RFC 9293',
      },
      {
        title: { de: 'Liste der standardisierten Ports (IANA)', en: 'List of TCP/UDP Port Numbers' },
        url: 'https://de.wikipedia.org/wiki/Liste_der_standardisierten_Ports',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_s1_cabling_en50173: {
    extraReadingSections: [
      {
        heading: {
          de: 'Strukturierte Verkabelung nach EN 50173 / ISO/IEC 11801 (Primär, Sekundär, Tertiär)',
          en: 'Structured Cabling per EN 50173 / ISO 11801 (Primary, Secondary, Tertiary)',
        },
        paragraphs: [
          {
            de: 'Die europäische Normenreihe EN 50173 (entspricht ISO/IEC 11801) definiert den hersteller- und anwendungsneutralen Aufbau von Kommunikationskabelanlagen in drei streng hierarchischen Bereichen: Der Primärbereich (Campus-Backbone) verbindet Gebäude untereinander (bis 1.500–2.000 m, fast immer Glasfaser OS2 wegen Blitzschutz/Potentialtrennung und Reichweite), der Sekundärbereich (Steigbereich) verbindet den Gebäudeverteiler (GV) mit den Etagenverteilern (EV, bis 500 m, LWL OM4/OS2), und der Tertiärbereich (Horizontalverkabelung) führt vom Etagenverteiler zur Anschlussdose (TA) am Arbeitsplatz.',
            en: 'EN 50173 (ISO/IEC 11801) organizes cabling into three tiers: Primary (Campus backbone between buildings, OS2 fiber for reach and galvanic isolation), Secondary (Vertical riser between building and floor distributors, OM4/OS2 fiber), and Tertiary (Horizontal cabling from floor switch to wall outlet).',
          },
          {
            de: 'Im Tertiärbereich (Kupfer-Twisted-Pair) gilt das harte 100-Meter-Channel-Limit: maximal 90 m starr verlegtes Installationskabel (Permanent Link zwischen Patchpanel und Wanddose) plus insgesamt höchstens 10 m flexible Patch- und Anschlusskabel (z. B. 5 m im Rack + 5 m am Arbeitsplatz). Überschreitungen führen zu übermäßiger Signaldämpfung und Kollisions-/CRC-Fehlern.',
            en: 'Copper horizontal runs enforce the strict 100-meter Channel limit: max 90 m solid permanent link between patch panel and wall jack plus max 10 m total stranded patch cords.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Übertragungsmedien im Vergleich: Kupfer (TP) vs. Glasfaser (LWL)',
            en: 'Transmission Media Comparison: Copper TP vs. Fiber Optic',
          },
          headers: [
            { de: 'Medium / Kategorie', en: 'Medium / Category' },
            { de: 'Frequenz / Kern', en: 'Freq / Core' },
            { de: 'Max. Datenrate & Distanz', en: 'Max Rate & Distance' },
            { de: 'Typischer Einsatz', en: 'Typical Use' },
          ],
          rows: [
            [{ de: 'Cat 5e (Klasse D)', en: 'Cat 5e (Class D)' }, { de: '100 MHz (4 Paare)', en: '100 MHz' }, { de: '1 Gbit/s (1000BASE-T) bis 100 m', en: '1 Gbit/s up to 100 m' }, { de: 'Bestandsgebäude, Büro-Standard', en: 'Legacy office cabling' }],
            [{ de: 'Cat 6A (Klasse EA)', en: 'Cat 6A (Class EA)' }, { de: '500 MHz (S/FTP)', en: '500 MHz' }, { de: '10 Gbit/s (10GBASE-T) bis 100 m', en: '10 Gbit/s up to 100 m' }, { de: 'Neubau-Standard Tertiär & Wi-Fi 6E/7 APs', en: 'Modern horizontal & Wi-Fi 6E/7 APs' }],
            [{ de: 'Cat 7 / 7A (Klasse F/FA)', en: 'Cat 7 / 7A' }, { de: '600 / 1.000 MHz', en: '600–1000 MHz' }, { de: '10 Gbit/s (mit RJ45 auf Klasse EA begrenzt!)', en: '10 Gbit/s (limited to EA with RJ45)' }, { de: 'Verlegekabel mit Reserve (Schirmung S/FTP)', en: 'High-shielding permanent links' }],
            [{ de: 'Multimode OM4 (türkis/violett)', en: 'Multimode OM4' }, { de: '50/125 µm (850 nm VCSEL)', en: '50/125 µm' }, { de: '10G bis 400 m · 40G/100G bis 150 m', en: '10G 400 m · 100G 150 m' }, { de: 'Sekundärbereich & Rechenzentrum-Rack', en: 'Riser & data-center interconnects' }],
            [{ de: 'Singlemode OS2 (gelb)', en: 'Singlemode OS2' }, { de: '9/125 µm (1310/1550 nm Laser)', en: '9/125 µm' }, { de: '10G/100G/400G über 10–40+ km', en: '10G–400G over 10–40+ km' }, { de: 'Primärbereich (Campus), WAN, FTTH', en: 'Campus backbone, WAN, FTTH' }],
          ],
        },
      },
      {
        heading: {
          de: 'Schirmungskürzel (ISO/IEC 11801), Störeinflüsse (NEXT) & Stecker-Codierung',
          en: 'Shielding Codes (ISO 11801), Crosstalk (NEXT) & Connector Standards',
        },
        paragraphs: [
          {
            de: 'Die Schirmungsbezeichnung nach ISO/IEC 11801 folgt dem Schema XX/YTP: Vor dem Schrägstrich steht der Gesamtschirm (U = ungeschirmt, F = Folie, S = Drahtgeflecht, SF = Geflecht + Folie), hinter dem Schrägstrich der Adernpaarschirm (U = ungeschirmt, F = Folie). Ein hochwertiges S/FTP-Kabel (früher S/STP) besitzt also ein Geflecht als Gesamtschirm und eine eigene Folie um jedes der vier verdrillten Adernpaare — das schützt optimal vor elektromagnetischer Einstrahlung (EMI) und Übersprechen (NEXT = Near-End Crosstalk).',
            en: 'ISO 11801 cable codes follow XX/YTP: before the slash indicates overall shield (U unshielded, F foil, S braid), after the slash indicates per-pair shield. S/FTP combines an overall braid with individual pair foils to suppress EMI and Near-End Crosstalk (NEXT).',
          },
          {
            de: 'Beim Auflegen von RJ45-Dosen nach TIA/EIA-568A oder 568B (in Europa meist 568A, Patchkabel immer konsistent auf beiden Seiten!) müssen die Adernpaare bis dicht an die Schneidklemme verdrillt bleiben (max. 13 mm abmanteln). Bei Glasfaser dominieren kompakte LC-Duplex-Stecker (für SFP+/QSFP-Transceiver) sowie SC-Stecker; achte zusätzlich auf den Faserschliff: blau = PC/UPC (gerader Schliff), grün = APC (8°-Schrägschliff gegen Rückreflexionen — niemals blau und grün mischen!).',
            en: 'When terminating RJ45 jacks (TIA-568A/B), keep pairs twisted right up to the punch-down block. In fiber, LC-Duplex dominates SFP+ transceivers; never mate blue UPC (flat polish) with green APC (8° angled polish) connectors.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Strukturierte Verkabelung (EN 50173 / ISO 11801)', en: 'Structured Cabling (EN 50173)' },
        url: 'https://de.wikipedia.org/wiki/Strukturierte_Verkabelung',
        source: 'Wikipedia (DE)',
        summary: { de: 'Primär-, Sekundär- und Tertiärbereich, Längenlimits und Gebäudeverteiler.', en: 'Primary, secondary, and tertiary zones plus distance rules.' },
      },
      {
        title: { de: 'Twisted-Pair-Kabel — Kategorien (Cat 5e bis Cat 8) & Schirmung', en: 'Twisted-Pair Cabling & Categories' },
        url: 'https://de.wikipedia.org/wiki/Twisted-Pair-Kabel',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Lichtwellenleiter (Multimode OM1–OM5 & Singlemode OS1/OS2)', en: 'Optical Fiber (OM & OS Classes)' },
        url: 'https://de.wikipedia.org/wiki/Lichtwellenleiter',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_s1_ipv4_dhcp_dns: {
    extraReadingSections: [
      {
        heading: {
          de: 'Spezielle IPv4-Bereiche (RFC 1918, APIPA, Loopback, CGNAT) & DHCP-Lease-Zyklus',
          en: 'Special IPv4 Ranges (RFC 1918, APIPA, Loopback, CGNAT) & DHCP Lease Lifecycle',
        },
        paragraphs: [
          {
            de: 'Nicht jede IPv4-Adresse darf im öffentlichen Internet geroutet werden. Neben den drei privaten Netzen nach RFC 1918 reserviert die IETF wichtige Sonderbereiche: 127.0.0.0/8 dient als Loopback zum Testen des lokalen TCP/IP-Stacks (127.0.0.1 = localhost), 169.254.0.0/16 ist APIPA / Link-Local (RFC 3927) — sieht ein Admin eine 169.254.x.x-Adresse, bedeutet das sofort: „DHCP-Server nicht erreichbar!“. Zudem nutzen Mobilfunk- und Glasfaser-Provider 100.64.0.0/10 (RFC 6598) für Carrier-Grade NAT (CGNAT).',
            en: 'Beyond RFC 1918 private networks, key reserved IPv4 blocks include 127.0.0.0/8 (loopback), 169.254.0.0/16 (APIPA link-local — instant symptom of an unreachable DHCP server!), and 100.64.0.0/10 (Carrier-Grade NAT per RFC 6598).',
          },
          {
            de: 'Beim DHCP-Prozess (UDP 68 Client → UDP 67 Server) vergibt der Server neben IP, Subnetzmaske, Standardgateway (Option 3) und DNS-Server (Option 6) stets eine zeitlich begrenzte Lease-Time. Nach 50 % der Lease-Zeit (Timer T1) fragt der Client per Unicast beim ursprünglichen DHCP-Server nach einer Verlängerung (Renewal). Scheitert das, sendet er nach 87,5 % (Timer T2) ein Broadcast-Rebinding an alle DHCP-Server im Netz. Steht der DHCP-Server in einem anderen VLAN, leitet der Router die Broadcasts per „ip helper-address“ (DHCP-Relay) als Unicast weiter.',
            en: 'DHCP leases are time-limited: at 50% lease time (T1) the client unicasts a Renewal to its server; at 87.5% (T2) it broadcasts a Rebinding request. Across VLANs/subnets, routers forward DHCP broadcasts via a DHCP Relay Agent (ip helper-address).',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Wichtige IPv4-Sonderbereiche & private Adressräume',
            en: 'Key Reserved & Private IPv4 Address Blocks',
          },
          headers: [
            { de: 'CIDR-Bereich', en: 'CIDR Block' },
            { de: 'Standard / Name', en: 'Standard / Name' },
            { de: 'Bedeutung in der Praxis', en: 'Operational Meaning' },
          ],
          rows: [
            [{ de: '10.0.0.0/8', en: '10.0.0.0/8' }, { de: 'RFC 1918 (Privat)', en: 'RFC 1918 Private' }, { de: 'Große Unternehmensnetze (~16,7 Mio. Adressen)', en: 'Enterprise campuses (~16.7M addresses)' }],
            [{ de: '172.16.0.0/12', en: '172.16.0.0/12' }, { de: 'RFC 1918 (Privat)', en: 'RFC 1918 Private' }, { de: '172.16.0.0 – 172.31.255.255 (oft Docker/Cloud)', en: '172.16.0.0–172.31.255.255 (Docker/Cloud)' }],
            [{ de: '192.168.0.0/16', en: '192.168.0.0/16' }, { de: 'RFC 1918 (Privat)', en: 'RFC 1918 Private' }, { de: 'KMU, Heimrouter, kleine Standorte', en: 'SMB, SOHO, branch networks' }],
            [{ de: '169.254.0.0/16', en: '169.254.0.0/16' }, { de: 'RFC 3927 (APIPA)', en: 'RFC 3927 APIPA' }, { de: 'Notfall-Selbstkonfiguration bei DHCP-Ausfall', en: 'Fallback self-assignment when DHCP fails' }],
            [{ de: '127.0.0.0/8', en: '127.0.0.0/8' }, { de: 'RFC 1122 (Loopback)', en: 'RFC 1122 Loopback' }, { de: 'Lokaler Host (127.0.0.1) — verlässt NIC nie', en: 'Local host (127.0.0.1) — stays internal' }],
          ],
        },
      },
      {
        heading: {
          de: 'Rekursive vs. iterative DNS-Namensauflösung & NAT/PAT',
          en: 'Recursive vs. Iterative DNS Resolution & NAT/PAT',
        },
        paragraphs: [
          {
            de: 'Tippt ein Benutzer „www.ihk.de“ ein, prüft der Client zuerst seinen lokalen DNS-Cache und die hosts-Datei. Bei einem Miss fragt der Stub-Resolver den konfigurierten DNS-Resolver (z. B. Firmen-DC oder 1.1.1.1) REKURSIV an („Bitte liefere mir die fertige IP!“). Der Resolver fragt seinerseits ITERATIV die globale DNS-Hierarchie ab: Root-Server (.) → TLD-Server (.de) → autoritativer Nameserver (ihk.de), speichert das Ergebnis für die Dauer der TTL (Time to Live) im Cache und liefert es zurück.',
            en: 'When resolving a domain, the client checks its local cache and hosts file, then sends a RECURSIVE query to its DNS resolver. On a cache miss, the resolver walks the hierarchy ITERATIVELY: Root (.) → TLD (.de) → Authoritative nameserver, caching the result for its TTL.',
          },
          {
            de: 'Da öffentliche IPv4-Adressen erschöpft sind, übersetzt jeder Internet-Router per PAT (Port Address Translation / NAPT / Masquerading) hunderte private LAN-Clients auf eine einzige öffentliche IP, indem er für jede ausgehende Verbindung eine eindeutige Quellport-Nummer in seiner NAT-Tabelle vermerkt.',
            en: 'Because public IPv4 addresses are exhausted, PAT (Port Address Translation / Masquerading) maps hundreds of private LAN hosts onto a single public IP by tracking unique source ports in a NAT translation table.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Private IP-Adressen (RFC 1918)', en: 'Private IPv4 Address Space (RFC 1918)' },
        url: 'https://datatracker.ietf.org/doc/html/rfc1918',
        source: 'IETF RFC 1918',
      },
      {
        title: { de: 'Dynamic Host Configuration Protocol (DHCP)', en: 'DHCP Protocol Overview' },
        url: 'https://de.wikipedia.org/wiki/Dynamic_Host_Configuration_Protocol',
        source: 'Wikipedia (DE)',
        summary: { de: 'DORA-Ablauf, Lease-Timer T1/T2, DHCP-Optionen und Relay-Agent.', en: 'DORA handshake, T1/T2 lease timers, options, and relay agents.' },
      },
      {
        title: { de: 'Domain Name System (DNS) & Network Address Translation (NAT)', en: 'DNS & NAT' },
        url: 'https://de.wikipedia.org/wiki/Domain_Name_System',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_s1_linux_basics: {
    extraReadingSections: [
      {
        heading: {
          de: 'Filesystem Hierarchy Standard (FHS) & Inodes, Hardlinks vs. Symlinks',
          en: 'Filesystem Hierarchy Standard (FHS) & Inodes, Hard Links vs. Symlinks',
        },
        paragraphs: [
          {
            de: 'Anders als Windows mit Laufwerksbuchstaben (C:, D:) vereint Linux alle Partitionen, USB-Sticks und Netzwerkfreigaben in einem einzigen Verzeichnisbaum unter der Wurzel „/“. Der Filesystem Hierarchy Standard (FHS) sorgt dafür, dass Systemadministratoren sich auf Debian, Ubuntu, RHEL und SUSE sofort zurechtfinden: /etc enthält Konfigurationsdateien, /var veränderliche Daten wie Logs (/var/log) und Datenbanken, /proc und /sys sind virtuelle Kernel-Dateisysteme im RAM (Systeminfos wie /proc/cpuinfo in Echtzeit).',
            en: 'Unlike Windows drive letters, Linux mounts every disk and network share into one unified tree rooted at "/". The FHS standardizes paths across distributions: /etc for config, /var for variable data & logs (/var/log), and /proc & /sys as virtual in-RAM kernel interfaces.',
          },
          {
            de: 'Intern trennt ein Linux-Dateisystem (ext4, XFS) den Dateinamen von den Metadaten und Datenblöcken: Jede Datei besitzt eine eindeutige Inode-Nummer (sichtbar via ls -i), in der Besitzer, Rechte, Zeitstempel und Block-Zeiger stehen. Ein Hardlink (ln quelle ziel) erzeugt einen zweiten Namen auf dieselbe Inode (funktioniert nur auf derselben Partition; die Datei wird erst gelöscht, wenn der Link-Zähler auf 0 fällt). Ein symbolischer Link / Symlink (ln -s quelle ziel) ist eine eigene Datei mit Pfadverweis, funktioniert partitionsübergreifend und für Verzeichnisse, wird aber „dangling“ (defekt), wenn das Ziel gelöscht wird.',
            en: 'Linux filesystems separate filenames from metadata via Inodes (ls -i). A Hard Link shares the same Inode (same partition only; data persists until link count hits 0), while a Symbolic Link (ln -s) stores a path reference, works across partitions and directories, and breaks if the target is removed.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Die wichtigsten Verzeichnisse im Linux FHS',
            en: 'Essential Directories in the Linux FHS',
          },
          headers: [
            { de: 'Pfad', en: 'Path' },
            { de: 'Inhalt', en: 'Contents' },
            { de: 'Admin-Praxis', en: 'Admin Practice' },
          ],
          rows: [
            [{ de: '/etc', en: '/etc' }, { de: 'Systemweite Konfigurationsdateien (Text)', en: 'System-wide configuration files' }, { de: '/etc/fstab, /etc/ssh/sshd_config, /etc/hosts', en: '/etc/fstab, /etc/ssh/sshd_config, /etc/hosts' }],
            [{ de: '/var', en: '/var' }, { de: 'Variable Daten: Logs, Spools, Caches, Webroot', en: 'Variable data: logs, spools, webroot' }, { de: 'Oft eigene Partition, damit volle Logs nicht „/“ füllen!', en: 'Often separate partition so logs never fill "/"' }],
            [{ de: '/home & /root', en: '/home & /root' }, { de: 'Persönliche Benutzerordner & Root-Home', en: 'User home directories & root home' }, { de: 'Profil-Configs (.bashrc, .ssh/authorized_keys)', en: 'User profiles (.bashrc, .ssh/authorized_keys)' }],
            [{ de: '/dev & /proc', en: '/dev & /proc' }, { de: 'Gerätedateien (/dev/sda, /dev/null) & Kernel-Infos', en: 'Device nodes & virtual kernel info' }, { de: '„Everything is a file“-Philosophie von Unix', en: 'Unix "everything is a file" philosophy' }],
            [{ de: '/opt & /srv', en: '/opt & /srv' }, { de: 'Optionale Drittsoftware & Server-Nutzdaten', en: 'Third-party software & service data' }, { de: 'Eigene Pakete, Container-Volumes, Webdaten', en: 'Custom apps, container volumes, service data' }],
          ],
        },
      },
      {
        heading: {
          de: 'Standard-Streams (stdin, stdout, stderr), Umleitungen & Unix-Filter-Ketten',
          en: 'Standard Streams (stdin, stdout, stderr), Redirection & Filter Pipelines',
        },
        paragraphs: [
          {
            de: 'Jeder Linux-Prozess öffnet automatisch drei Dateideskriptoren: 0 = stdin (Standardeingabe, Tastatur), 1 = stdout (reguläre Ausgabe) und 2 = stderr (Fehlermeldungen). Durch gezielte Umleitung kannst du normale Ausgabe und Fehler sauber trennen („command > out.log 2> err.log“), beides zusammenführen („2>&1“) oder unerwünschte Fehlermeldungen ins schwarze Loch „/dev/null“ schicken („find / -name "*.conf" 2>/dev/null“).',
            en: 'Every Linux process has three file descriptors: 0 (stdin), 1 (stdout), and 2 (stderr). Redirection lets you split or merge streams (2>&1) or silence errors via /dev/null.',
          },
        ],
        formulaOrCommand:
          'grep -i "failed" /var/log/auth.log | awk \'{print $11}\' | sort | uniq -c | sort -nr | head -n 5\n# Top-5 IP-Adressen mit fehlgeschlagenen SSH-Logins in einer einzigen Pipe-Kette!',
      },
    ],
    references: [
      {
        title: { de: 'Filesystem Hierarchy Standard (FHS)', en: 'Filesystem Hierarchy Standard' },
        url: 'https://de.wikipedia.org/wiki/Filesystem_Hierarchy_Standard',
        source: 'Wikipedia (DE)',
        summary: { de: 'Offizielle Struktur und Aufgaben aller Linux-Standardverzeichnisse.', en: 'Official roles of all standard Linux directories.' },
      },
      {
        title: { de: 'Inode, Hardlink & Symbolische Verknüpfung', en: 'Inodes & Links in Unix' },
        url: 'https://de.wikipedia.org/wiki/Inode',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Linux man-pages Online-Referenz (man7.org)', en: 'Linux man-pages (man7.org)' },
        url: 'https://man7.org/linux/man-pages/index.html',
        source: 'man7.org',
      },
    ],
  },

  les_m3_linux_permissions: {
    extraReadingSections: [
      {
        heading: {
          de: 'Spezialbits (SUID, SGID, Sticky Bit), umask & POSIX ACLs',
          en: 'Special Bits (SUID, SGID, Sticky Bit), umask & POSIX ACLs',
        },
        paragraphs: [
          {
            de: 'Neben den klassischen 9 Rechtebits (rwx für User, Group, Others) kennt Linux drei mächtige Spezialbits als erste Oktalziffer (4-stelliges chmod): Das SUID-Bit (4, „s“ bei User-x) führt eine ausführbare Datei mit den Rechten ihres Besitzers aus (z. B. /usr/bin/passwd läuft als root, damit normale Nutzer ihr Passwort in /etc/shadow ändern können). Das SGID-Bit (2, „s“ bei Group-x) vererbt auf Verzeichnissen automatisch die Gruppenmitgliedschaft an alle neu erstellten Dateien — unverzichtbar für gemeinsame Team-Ordner! Das Sticky Bit (1, „t“ bei Others-x, z. B. /tmp mit 1777) erlaubt zwar allen Schreibzugriff, aber nur Besitzer oder root dürfen eigene Dateien löschen.',
            en: 'Beyond standard rwx bits, Linux provides three special bits: SUID (4) runs executables with the file owner’s privileges (/usr/bin/passwd), SGID (2) on directories inherits group ownership for new files in shared team folders, and the Sticky Bit (1, e.g. /tmp 1777) prevents users from deleting others’ files.',
          },
          {
            de: 'Welche Standardrechte neue Dateien erhalten, steuert die „umask“ (Bitmaske, die von den Maximalrechten abgezogen wird: Dateien starten bei 666 ohne x-Bit, Verzeichnisse bei 777). Bei umask 022 entstehen Dateien mit 644 (rw-r--r--) und Ordner mit 755 (rwxr-xr-x). Reichen User/Group/Others nicht aus (z. B. zwei verschiedene Abteilungen mit unterschiedlichen Rechten auf denselben Ordner), setzen Admins feingranulare POSIX ACLs über „setfacl“ und „getfacl“ ein.',
            en: 'New file defaults are governed by umask (subtracted from 666 for files and 777 for directories — umask 022 yields 644 files and 755 dirs). For multi-group requirements, POSIX ACLs (setfacl/getfacl) grant per-user or per-group permissions.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Oktalwerte, Spezialbits & Verzeichnis- vs. Dateibedeutung',
            en: 'Octal Values, Special Bits & File vs. Directory Meaning',
          },
          headers: [
            { de: 'Bit / Oktal', en: 'Bit / Octal' },
            { de: 'Wirkung auf Datei', en: 'Effect on File' },
            { de: 'Wirkung auf Verzeichnis', en: 'Effect on Directory' },
          ],
          rows: [
            [{ de: 'r (4)', en: 'r (4)' }, { de: 'Inhalt lesen (cat, less)', en: 'Read file contents' }, { de: 'Dateinamen auflisten (ls)', en: 'List directory entries (ls)' }],
            [{ de: 'w (2)', en: 'w (2)' }, { de: 'Inhalt verändern/überschreiben', en: 'Modify file contents' }, { de: 'Dateien anlegen, umbenennen, löschen (mit x!)', en: 'Create, rename, delete entries (with x)' }],
            [{ de: 'x (1)', en: 'x (1)' }, { de: 'Als Programm/Skript ausführen', en: 'Execute as binary/script' }, { de: 'Verzeichnis betreten (cd) & Inodes auflösen', en: 'Traverse directory (cd) & access inodes' }],
            [{ de: 'SUID (4000)', en: 'SUID (4000)' }, { de: 'Läuft mit Rechten des Dateibesitzers', en: 'Runs as file owner' }, { de: 'Unter Linux ignoriert', en: 'Ignored on Linux' }],
            [{ de: 'SGID (2000)', en: 'SGID (2000)' }, { de: 'Läuft mit Rechten der Dateigruppe', en: 'Runs as file group' }, { de: 'Neue Dateien erben Ordner-Gruppe', en: 'New files inherit directory group' }],
            [{ de: 'Sticky (1000)', en: 'Sticky (1000)' }, { de: 'Keine Wirkung', en: 'No effect' }, { de: 'Nur Besitzer/root darf Dateien löschen (/tmp)', en: 'Only owner/root can delete (/tmp)' }],
          ],
        },
      },
      {
        heading: {
          de: 'Benutzerdatenbank (/etc/passwd, /etc/shadow, /etc/group) & sudoers-Härtung',
          en: 'User Databases (/etc/passwd, /etc/shadow, /etc/group) & sudoers Hardening',
        },
        paragraphs: [
          {
            de: 'Linux trennt öffentliche Kontoinformationen strikt von Passwort-Hashes: /etc/passwd ist für alle lesbar (Benutzername, UID, GID, Home, Login-Shell) und zeigt im Passwortfeld nur ein „x“. Die gesalzenen Passwort-Hashes (meist yescrypt oder SHA-512) liegen ausschließlich in /etc/shadow (Rechte 640, Besitzer root:shadow). Administrative Rechte vergibt man über „visudo“ (/etc/sudoers), weil visudo vor dem Speichern die Syntax prüft und verhindert, dass sich Admins aussperren.',
            en: 'Linux stores public account metadata in /etc/passwd (world-readable, "x" placeholder) and salted password hashes strictly in /etc/shadow (mode 640). Always edit /etc/sudoers using "visudo" so syntax errors cannot lock out admin access.',
          },
        ],
        formulaOrCommand:
          'chmod 2770 /srv/projekt_alpha     # SGID + rwx für Besitzer & Gruppe, 0 für Others\nchown -R root:devteam /srv/projekt_alpha\nsetfacl -m u:audit:rx /srv/projekt_alpha   # Lese-/Betreten-ACL für Prüfer',
      },
    ],
    references: [
      {
        title: { de: 'Unix-Dateirechte — chmod, SUID, SGID, Sticky Bit & umask', en: 'Unix File Permissions' },
        url: 'https://de.wikipedia.org/wiki/Unix-Dateirechte',
        source: 'Wikipedia (DE)',
        summary: { de: 'Ausführliche Darstellung der Oktal- und Symbolnotation sowie Spezialbits.', en: 'Detailed reference for octal/symbolic modes and special bits.' },
      },
      {
        title: { de: 'Access Control Lists (POSIX ACL) unter Linux', en: 'POSIX ACLs' },
        url: 'https://de.wikipedia.org/wiki/Access_Control_List',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_s1_powershell: {
    extraReadingSections: [
      {
        heading: {
          de: 'Objekt-Pipeline vs. Text-Pipeline & .NET-Objekte inspizieren',
          en: 'Object Pipeline vs. Text Pipeline & Inspecting .NET Objects',
        },
        paragraphs: [
          {
            de: 'Der fundamentale Architekturunterschied zwischen klassischen Shells (CMD/Bash) und PowerShell liegt im Datentyp der Pipeline (|): Während Bash reine Textzeilen weitergibt, die man mit awk, cut oder sed zerlegen muss, fließen durch die PowerShell-Pipeline echte .NET-Objekte mit typisierten Eigenschaften (Properties) und Methoden (Methods). Mit „Get-Service | Get-Member“ siehst du sofort alle nutzbaren Eigenschaften wie Status, StartType und DisplayName — ohne fehleranfälliges Text-Parsing!',
            en: 'Unlike Bash/CMD text streams, PowerShell pipes live .NET objects with typed properties and methods. Running "Get-Service | Get-Member" reveals every available property and method without brittle text parsing.',
          },
          {
            de: 'Für produktive Admin-Skripte bietet PowerShell das universelle Sicherheitsnetz „-WhatIf“ (simuliert Änderungen ohne Ausführung) und „-Confirm“ (fragt vor jedem Schritt nach). Über die Execution Policy (Get-ExecutionPolicy / Set-ExecutionPolicy RemoteSigned) schützt Windows vor versehentlichem Doppelklick auf unsignierte Skripte aus dem Internet (Hinweis: Execution Policy ist ein Unfallschutz, keine vollwertige Sicherheitsgrenze!).',
            en: 'For safe administration, PowerShell supports "-WhatIf" (dry run) and "-Confirm". Execution Policy (e.g. RemoteSigned) guards against accidental execution of untrusted scripts.',
          },
        ],
        formulaOrCommand:
          '# Alle gestoppten Dienste mit Starttyp "Automatic" finden und als CSV exportieren:\nGet-Service | Where-Object { $_.StartType -eq "Automatic" -and $_.Status -eq "Stopped" } |\n  Select-Object Name, DisplayName, Status |\n  Export-Csv -Path "C:\\Logs\\stopped_services.csv" -NoTypeInformation -Encoding UTF8',
        comparisonTable: {
          caption: {
            de: 'Die wichtigsten PowerShell-Pipeline-Cmdlets & Operatoren',
            en: 'Core PowerShell Pipeline Cmdlets & Operators',
          },
          headers: [
            { de: 'Cmdlet / Operator', en: 'Cmdlet / Operator' },
            { de: 'Aufgabe', en: 'Purpose' },
            { de: 'Beispiel', en: 'Example' },
          ],
          rows: [
            [{ de: 'Where-Object (? / where)', en: 'Where-Object' }, { de: 'Objekte nach Bedingung filtern', en: 'Filter objects by condition' }, { de: 'Where-Object { $_.CPU -gt 100 }', en: 'Where-Object { $_.CPU -gt 100 }' }],
            [{ de: 'Select-Object (select)', en: 'Select-Object' }, { de: 'Spalten/Eigenschaften auswählen', en: 'Pick specific properties' }, { de: 'Select-Object Name, Id, WS -First 5', en: 'Select-Object Name, Id -First 5' }],
            [{ de: 'Sort-Object (sort)', en: 'Sort-Object' }, { de: 'Nach Eigenschaft sortieren', en: 'Sort by property' }, { de: 'Sort-Object Length -Descending', en: 'Sort-Object Length -Descending' }],
            [{ de: 'ForEach-Object (%)', en: 'ForEach-Object' }, { de: 'Aktion für jedes Objekt ausführen', en: 'Run action per object' }, { de: 'ForEach-Object { Restart-Service $_ }', en: 'ForEach-Object { Restart-Service $_ }' }],
            [{ de: '-eq / -ne / -gt / -lt / -like', en: 'Comparison Operators' }, { de: 'Vergleiche (nie „>“ für größer nutzen!)', en: 'Comparisons (never use ">" for greater-than!)' }, { de: '$_.Name -like "Win*"', en: '$_.Name -like "Win*"' }],
          ],
        },
      },
      {
        heading: {
          de: 'PowerShell 5.1 vs. PowerShell 7 (Cross-Platform) & Fehlerbehandlung',
          en: 'Windows PowerShell 5.1 vs. PowerShell 7 & Error Handling',
        },
        paragraphs: [
          {
            de: 'In der Praxis existieren zwei Generationen parallel: Windows PowerShell 5.1 (powershell.exe, fest in Windows integriert, basiert auf .NET Framework) und das moderne, plattformübergreifende PowerShell 7+ (pwsh.exe, Open Source, basiert auf .NET, läuft auf Windows, Linux und macOS mit parallelen Schleifen ForEach-Object -Parallel). Für robuste Automatisierung fängt man Fehler mit „try { ... -ErrorAction Stop } catch { ... }“ ab, weil viele Cmdlets sonst standardmäßig nur nicht-terminierende Fehler ausgeben.',
            en: 'Windows ships with Windows PowerShell 5.1 (.NET Framework), while modern cross-platform PowerShell 7 (pwsh) runs on Windows, Linux, and macOS. Use "-ErrorAction Stop" inside try/catch blocks so non-terminating cmdlet errors are reliably caught.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'PowerShell — Architektur, Cmdlets & Pipeline', en: 'PowerShell Architecture' },
        url: 'https://de.wikipedia.org/wiki/PowerShell',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Microsoft Learn: PowerShell-Dokumentation', en: 'Microsoft Learn: PowerShell Docs' },
        url: 'https://learn.microsoft.com/de-de/powershell/',
        source: 'Microsoft Learn',
        summary: { de: 'Offizielle Cmdlet-Referenz, Pipeline-Grundlagen und Skripting-Best-Practices.', en: 'Official cmdlet reference, pipeline guide, and scripting best practices.' },
      },
    ],
  },

  les_s1_algorithms_struktogramm: {
    extraReadingSections: [
      {
        heading: {
          de: 'Strukturierte Programmierung (Böhm-Jacopini) & die 3 Kontrollstrukturen',
          en: 'Structured Programming Theorem & The 3 Control Structures',
        },
        paragraphs: [
          {
            de: 'Das Fundament jedes Algorithmus bildet der Satz von Böhm und Jacopini (1966): Jede berechenbare Funktion lässt sich vollständig aus nur drei Kontrollstrukturen zusammensetzen — ganz ohne unübersichtliche Sprungbefehle (GOTO). Diese drei Bausteine sind: (1) Sequenz (Anweisungen nacheinander), (2) Selektion/Verzweigung (einfache/zweiseitige IF-ELSE-Abfrage oder Mehrfachauswahl SWITCH-CASE) und (3) Iteration/Schleife (kopfgesteuert WHILE, fußgesteuert DO-WHILE, Zählschleife FOR).',
            en: 'The Structured Program Theorem (Böhm & Jacopini, 1966) proves every computable algorithm can be built from just three constructs without GOTO: Sequence, Selection (IF/ELSE, SWITCH), and Iteration (WHILE, DO-WHILE, FOR).',
          },
          {
            de: 'Besonders prüfungsrelevant ist der Unterschied zwischen kopfgesteuerter Schleife (abweisend: Bedingung wird VOR dem ersten Durchlauf geprüft → 0 bis n Durchläufe) und fußgesteuerter Schleife (nicht abweisend: Bedingung wird NACH dem Durchlauf geprüft → mindestens 1 Durchlauf, z. B. PIN-Eingabe-Menü). Jede Schleife benötigt zwingend eine Abbruchbedingung, die auch tatsächlich erreicht wird (Terminierung), sonst entsteht eine Endlosschleife.',
            en: 'Exam focus: Pre-test loops (WHILE) check before executing (0..n iterations), whereas post-test loops (DO-WHILE) check after executing (at least 1 iteration, e.g. PIN prompt). Every loop requires guaranteed termination.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Nassi-Shneiderman (DIN 66261) vs. Programmablaufplan PAP (DIN 66001)',
            en: 'Nassi-Shneiderman (DIN 66261) vs. Flowchart PAP (DIN 66001)',
          },
          headers: [
            { de: 'Konstrukt', en: 'Construct' },
            { de: 'Struktogramm (DIN 66261)', en: 'Nassi-Shneiderman' },
            { de: 'PAP (DIN 66001)', en: 'Flowchart (PAP)' },
          ],
          rows: [
            [{ de: 'Anweisung / Zuweisung', en: 'Statement' }, { de: 'Rechteckiger Block', en: 'Rectangular block' }, { de: 'Rechteck mit Pfeilen', en: 'Rectangle with arrows' }],
            [{ de: 'Ein-/Ausgabe', en: 'Input / Output' }, { de: 'Rechteck (Text „Eingabe/Ausgabe“)', en: 'Rectangle labeled I/O' }, { de: 'Parallelogramm', en: 'Parallelogram' }],
            [{ de: 'Verzweigung (IF/ELSE)', en: 'Branch (IF/ELSE)' }, { de: 'Dreieck oben + Ja/Nein-Spalten', en: 'Top triangle + True/False columns' }, { de: 'Raute mit Ja/Nein-Ausgängen', en: 'Diamond with True/False exits' }],
            [{ de: 'Kopfgesteuerte Schleife', en: 'Pre-test Loop' }, { de: 'L-Rahmen oben (Kopf) umschließt Rumpf', en: 'Inverted-L frame around body' }, { de: 'Raute vor Rumpf + Rückpfeil', en: 'Diamond before body + loop-back arrow' }],
            [{ de: 'Fußgesteuerte Schleife', en: 'Post-test Loop' }, { de: 'Umgekehrtes L unten (Fuß) umschließt Rumpf', en: 'Bottom-L frame around body' }, { de: 'Rumpf vor Raute + Rückpfeil', en: 'Body before diamond + loop-back arrow' }],
          ],
        },
      },
      {
        heading: {
          de: 'Schreibtischtest (Trace-Tabelle) & Laufzeitkomplexität (O-Notation)',
          en: 'Desk Check (Trace Table) & Time Complexity (Big-O)',
        },
        paragraphs: [
          {
            de: 'Um einen Algorithmus in der IHK-Prüfung fehlerfrei zu prüfen, nutzt man die Trace-Tabelle (Schreibtischtest): Jede Variable erhält eine Spalte, und jede Zustandsänderung wird Schritt für Schritt Zeile für Zeile protokolliert. So fallen typische „Off-by-One“-Fehler (i < n vs. i <= n bei 0-basierten Arrays!) sofort auf.',
            en: 'A desk check (trace table) tracks every variable step-by-step across iterations, immediately catching classic off-by-one bugs (i < n vs. i <= n on 0-based arrays).',
          },
          {
            de: 'Zur Bewertung der Effizienz von Such- und Sortieralgorithmen dient die Landau-Notation (Big-O): Lineare Suche durch ein unsortiertes Array benötigt O(n) Schritte; binäre Suche in einem sortierten Array halbiert den Suchraum in jedem Schritt und benötigt nur O(log n) (bei 1 Million Einträgen maximal 20 Vergleiche!). Einfache Sortierverfahren wie BubbleSort benötigen im Mittel/Worst-Case O(n²), effiziente Verfahren wie MergeSort oder QuickSort O(n log n).',
            en: 'Big-O notation evaluates algorithm scaling: Linear Search is O(n), Binary Search on sorted data is O(log n) (at most 20 comparisons for 1M items), BubbleSort is O(n²), and MergeSort is O(n log n).',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Nassi-Shneiderman-Diagramm (Struktogramm, DIN 66261)', en: 'Nassi-Shneiderman Diagram' },
        url: 'https://de.wikipedia.org/wiki/Nassi-Shneiderman-Diagramm',
        source: 'Wikipedia (DE)',
        summary: { de: 'Alle normierten Symbole für Sequenz, Verzweigung, Fallunterscheidung und Schleifen.', en: 'All standard block symbols for sequences, branches, and loops.' },
      },
      {
        title: { de: 'Programmablaufplan (PAP, DIN 66001)', en: 'Flowchart (DIN 66001)' },
        url: 'https://de.wikipedia.org/wiki/Programmablaufplan',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Algorithmus — Determiniertheit, Finitheit & Terminierung', en: 'Algorithm Properties' },
        url: 'https://de.wikipedia.org/wiki/Algorithmus',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_s1_python_json: {
    extraReadingSections: [
      {
        heading: {
          de: 'Python-Datenstrukturen (list, dict, tuple, set) & sicheres File-Handling',
          en: 'Python Data Structures (list, dict, tuple, set) & Safe File Handling',
        },
        paragraphs: [
          {
            de: 'Python ist für Systemintegratoren das ideale Automatisierungswerkzeug, weil die Standardbibliothek bereits Module für JSON, CSV, Dateisysteme (pathlib), reguläre Ausdrücke (re), Netzwerk/HTTP (urllib/requests) und Systemprozesse (subprocess) mitbringt. Entscheidend ist die richtige Wahl der Datenstruktur: Listen (list, [...]) sind geordnet und veränderbar, Tupel (tuple, (...)) sind unveränderbar (immutable), Dictionaries (dict, {"key": val}) ermöglichen blitzschnelle O(1)-Schlüsselabfragen (direktes Gegenstück zu JSON-Objekten!), und Sets (set, {...}) entfernen Duplikate automatisch.',
            en: 'Python excels for IT automation thanks to batteries-included modules (json, csv, pathlib, re, subprocess). Choosing the right collection matters: lists are ordered/mutable, tuples are immutable, dicts give O(1) key lookups (mapping directly to JSON objects), and sets deduplicate automatically.',
          },
          {
            de: 'Beim Lesen und Schreiben von Dateien gilt in sauberem Python zwingend der Context Manager „with open(..., encoding="utf-8") as f:“. Dadurch schließt Python den Dateideskriptor automatisch — selbst dann, wenn mittendrin eine Exception auftritt. Für sauberes Fehlerhandling fängt man spezifische Ausnahmen ab (FileNotFoundError, json.JSONDecodeError) statt blind „except:“ zu nutzen.',
            en: 'Always open files with the "with open(..., encoding="utf-8") as f:" context manager so descriptors close reliably even on exceptions, and catch specific exceptions (FileNotFoundError, json.JSONDecodeError).',
          },
        ],
        formulaOrCommand:
          'import json, csv\n\nwith open("hosts.json", encoding="utf-8") as f:\n    hosts = json.load(f)  # JSON-Datei -> Python list/dict\n\nonline = [h["hostname"] for h in hosts if h.get("status") == "up"]\nprint(f"Erreichbare Systeme: {len(online)}")',
        comparisonTable: {
          caption: {
            de: 'Datenformate im Vergleich: JSON vs. CSV vs. YAML vs. XML',
            en: 'Data Format Comparison: JSON vs. CSV vs. YAML vs. XML',
          },
          headers: [
            { de: 'Format', en: 'Format' },
            { de: 'Hierarchie / Typen', en: 'Hierarchy / Types' },
            { de: 'Typische IT-Nutzung', en: 'Typical IT Use' },
          ],
          rows: [
            [{ de: 'JSON (RFC 8259)', en: 'JSON (RFC 8259)' }, { de: 'Verschachtelt, Typen: String, Number, Bool, Null, Array, Object', en: 'Nested, typed primitives, arrays & objects' }, { de: 'REST-APIs, Webhooks, App-Konfiguration', en: 'REST APIs, webhooks, app configs' }],
            [{ de: 'CSV (RFC 4180)', en: 'CSV (RFC 4180)' }, { de: 'Flach (Tabelle), alles Text (Trennzeichen , oder ;)', en: 'Flat tabular text (delimiter , or ;)' }, { de: 'Excel-Import/Export, Benutzerlisten, Inventare', en: 'Excel exchange, bulk user imports' }],
            [{ de: 'YAML', en: 'YAML' }, { de: 'Verschachtelt, Einrückung statt Klammern, Kommentare erlaubt', en: 'Nested, indentation-based, supports comments' }, { de: 'Ansible, Docker Compose, Kubernetes, CI/CD', en: 'Ansible, Docker Compose, Kubernetes' }],
            [{ de: 'XML', en: 'XML' }, { de: 'Verschachtelt, Attribute + Schema-Validierung (XSD)', en: 'Nested, attributes + strict XSD schemas' }, { de: 'Windows Event-Logs, GPOs, E-Rechnung (XRechnung)', en: 'Windows logs, GPOs, e-invoicing' }],
          ],
        },
      },
      {
        heading: {
          de: 'JSON-Syntax-Fallen (RFC 8259) & virtuelle Umgebungen (venv)',
          en: 'JSON Syntax Traps (RFC 8259) & Virtual Environments (venv)',
        },
        paragraphs: [
          {
            de: 'JSON sieht Python-Dictionaries ähnlich, ist aber deutlich strenger: Schlüssel und Strings MÜSSEN in doppelten Anführungszeichen ("key") stehen (einfache Anführungszeichen sind ungültig!), Booleans werden kleingeschrieben (true/false statt True/False), Nullwerte heißen „null“ statt „None“, Kommentare sind verboten und ein nachgestelltes Komma (Trailing Comma) nach dem letzten Element führt zum sofortigen Parse-Fehler.',
            en: 'JSON is stricter than Python dicts: double quotes only, lowercase true/false/null, no comments, and no trailing commas.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'JavaScript Object Notation (JSON, RFC 8259)', en: 'JSON Specification (RFC 8259)' },
        url: 'https://de.wikipedia.org/wiki/JavaScript_Object_Notation',
        source: 'Wikipedia (DE)',
        summary: { de: 'Datentypen, Syntaxregeln und Abgrenzung zu XML/YAML.', en: 'Data types, grammar rules, and comparison to XML/YAML.' },
      },
      {
        title: { de: 'Python (Programmiersprache) — Überblick & Konzepte', en: 'Python Programming Language' },
        url: 'https://de.wikipedia.org/wiki/Python_(Programmiersprache)',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Offizielle Python-Dokumentation (Standardbibliothek)', en: 'Official Python Docs' },
        url: 'https://docs.python.org/3/tutorial/',
        source: 'Python.org',
      },
    ],
  },

  les_s1_bwl_procurement: {
    extraReadingSections: [
      {
        heading: {
          de: 'Bezugskalkulation (Listeneinkaufspreis → Bezugspreis) & Skonto vs. Kontokorrent',
          en: 'Procurement Price Calculation & Cash Discount (Skonto) Evaluation',
        },
        paragraphs: [
          {
            de: 'Bei der Hardware-Beschaffung (z. B. 25 Business-Notebooks oder ein neuer Virtualisierungs-Cluster) darf niemals blind der Brutto-Listenpreis verglichen werden. Die betriebswirtschaftliche Bezugskalkulation rechnet alle Angebote sauber auf den vergleichbaren Netto-Bezugspreis (Einstandspreis) herunter — stets OHNE Umsatzsteuer (19 %), weil vorsteuerabzugsberechtigte Unternehmen die gezahlte Vorsteuer vom Finanzamt erstattet bekommen (durchlaufender Posten)!',
            en: 'IT procurement always compares offers on net Landed Cost (Bezugspreis), excluding 19% VAT (which is a pass-through tax for VAT-registered businesses).',
          },
          {
            de: 'Achte exakt auf die Reihenfolge der Abzüge: Erst der Liefererrabatt (ergibt den Zieleinkaufspreis), dann vom Zieleinkaufspreis der Skonto bei schneller Zahlung (ergibt den Bareinkaufspreis), und erst ganz am Ende werden Bezugskosten wie Versand, Verpackung oder Transportversicherung addiert (auf Versandkosten gibt es keinen Skonto!). Ein Lieferanten-Skonto von 2 % bei 10 Tagen statt 30 Tagen Zahlungsziel entspricht einem effektiven Jahreszins von ≈ 36 % p. a. — Skonto zu ziehen lohnt sich fast immer!',
            en: 'Apply deductions in exact sequence: List Price − Trade Discount = Target Price; Target Price − Cash Discount (Skonto) = Cash Price; Cash Price + Shipping/Insurance = Landed Cost. A 2% Skonto for paying 20 days early equals ~36% annualized return!',
          },
        ],
        formulaOrCommand:
          '  Listeneinkaufspreis (netto)\n− Liefererrabatt (%)\n= Zieleinkaufspreis\n− Liefererskonto (% vom Zieleinkaufspreis!)\n= Bareinkaufspreis\n+ Bezugskosten (Fracht, Versicherung, Zoll)\n= Bezugspreis (Einstandspreis)\n\nEffektiver Skonto-Jahreszins ≈ (Skonto% / (Zahlungsziel − Skontofrist)) · 360',
        comparisonTable: {
          caption: {
            de: 'Abschreibung (AfA) & Beschaffungs-Entscheidungsinstrumente',
            en: 'Depreciation (AfA) & Procurement Decision Tools',
          },
          headers: [
            { de: 'Instrument / Begriff', en: 'Tool / Concept' },
            { de: 'Regel / Berechnung', en: 'Rule / Formula' },
            { de: 'IHK-Praxisbeispiel', en: 'IHK Example' },
          ],
          rows: [
            [{ de: 'Lineare AfA', en: 'Straight-Line AfA' }, { de: 'Anschaffungskosten (netto) / Nutzungsdauer (Jahre)', en: 'Net Acquisition Cost / Useful Life (yrs)' }, { de: 'Server 6.000 € / 3 J. = 2.000 €/Jahr (pro rata temporis im Kaufjahr!)', en: 'Server €6,000 / 3 yrs = €2,000/yr (prorated by month)' }],
            [{ de: 'GWG-Grenze (§ 6 Abs. 2 EStG)', en: 'Low-Value Asset (GWG)' }, { de: 'Bis 800 € netto sofort im Kaufjahr voll abschreibbar', en: '≤ €800 net immediately expensed' }, { de: 'Monitor (350 €), Switch (520 €), Drucker (480 €)', en: 'Monitor, small switch, printer' }],
            [{ de: 'Nutzwertanalyse (Scoring)', en: 'Weighted Scoring Model' }, { de: 'Σ (Gewichtung % × Punktzahl) für qualitative Kriterien', en: 'Σ (Weight % × Score) for qualitative factors' }, { de: 'Auswahl zwischen 3 Firewall-Herstellern (Support, GUI, SLA)', en: 'Selecting between 3 firewall vendors' }],
            [{ de: 'TCO (Total Cost of Ownership)', en: 'Total Cost of Ownership' }, { de: 'Anschaffung + Strom + Lizenzen + Wartung + Schulung + Entsorgung', en: 'CapEx + power + licenses + support + training + disposal' }, { de: 'Günstiger Tintenstrahler ist über 4 Jahre oft teurer als Laserdrucker', en: 'Cheap inkjet often costs more over 4 yrs than laser' }],
          ],
        },
      },
      {
        heading: {
          de: 'Anfrage, Angebot (Bindungswirkung), Bestellung & Kaufvertrag',
          en: 'RFQ, Binding Offer, Purchase Order & Sales Contract',
        },
        paragraphs: [
          {
            de: 'Eine Anfrage an Lieferanten ist rechtlich unverbindlich. Ein konkretes Angebot hingegen ist nach § 145 BGB grundsätzlich verbindlich — es sei denn, der Lieferant schränkt es durch Freizeichnungsklauseln („freibleibend“, „solange der Vorrat reicht“, „Preisänderungen vorbehalten“) ein. Erst durch zwei übereinstimmende Willenserklärungen (Antrag + rechtzeitige Annahme) entsteht ein rechtswirksamer Kaufvertrag (§ 433 BGB).',
            en: 'An RFQ is non-binding, whereas a vendor offer is legally binding under § 145 BGB unless qualified by disclaimers ("subject to prior sale"). A sales contract (§ 433 BGB) forms through matching offer and acceptance.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Bezugskalkulation — Berechnung des Einstandspreises', en: 'Procurement Price Calculation' },
        url: 'https://de.wikipedia.org/wiki/Bezugskalkulation',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Nutzwertanalyse (Scoring-Modell)', en: 'Weighted Scoring Model' },
        url: 'https://de.wikipedia.org/wiki/Nutzwertanalyse',
        source: 'Wikipedia (DE)',
        summary: { de: 'Methodik zur objektiven Bewertung qualitativer und quantitativer Kriterien.', en: 'Methodology for scoring qualitative and quantitative criteria.' },
      },
      {
        title: { de: 'Absetzung für Abnutzung (AfA) & GWG', en: 'Depreciation (AfA) in Germany' },
        url: 'https://de.wikipedia.org/wiki/Absetzung_f%C3%BCr_Abnutzung',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_s1_contracts_specs: {
    extraReadingSections: [
      {
        heading: {
          de: 'Lastenheft (DIN 69901) vs. Pflichtenheft & Vertragsarten im BGB',
          en: 'Requirements Spec (Lastenheft) vs. Functional Spec (Pflichtenheft) & BGB Contracts',
        },
        paragraphs: [
          {
            de: 'In IT-Projekten trennen DIN 69901 und die IHK strikt zwischen zwei Dokumenten: Das Lastenheft erstellt der Auftraggeber (Kunde) — es beschreibt aus fachlicher Sicht das „WAS und WOFÜR“ (Ausgangslage, Zielsetzung, fachliche Anforderungen, Rahmenbedingungen, Budget, Termine). Das Pflichtenheft erstellt der Auftragnehmer (IT-Dienstleister) auf Basis des Lastenhefts — es beschreibt konkret das „WIE und WOMIT“ (technische Architektur, eingesetzte Produkte, Schnittstellen, Abnahmekriterien) und wird nach Freigabe durch den Kunden verbindliche Vertragsgrundlage.',
            en: 'DIN 69901 cleanly separates two specifications: the client writes the Lastenheft defining WHAT is needed and WHY (goals, scope, constraints), while the IT provider writes the Pflichtenheft detailing HOW and WITH WHAT technology it will be built and accepted.',
          },
          {
            de: 'Die Wahl der BGB-Vertragsart entscheidet direkt über Haftung und Bezahlung: Beim Werkvertrag (§ 631 BGB) schuldet der Auftragnehmer einen konkreten, abnahmefähigen Erfolg (z. B. betriebsbereit eingerichtete Firewall, individuelle Software); bei Mängeln greift das Gewährleistungsrecht (Nacherfüllung, Minderung, Rücktritt). Beim Dienstvertrag (§ 611 BGB) wird dagegen nur das fachgerechte Tätigwerden nach Aufwand geschuldet (z. B. IT-Beratung, Hotline-Support nach Stundensatz) — es gibt keine förmliche Abnahme und kein klassisches Mängelgewährleistungsrecht.',
            en: 'Contract type determines liability: a Werkvertrag (§ 631 BGB, contract for work) obligates a defined deliverable with formal acceptance and statutory warranty, whereas a Dienstvertrag (§ 611 BGB, service contract) obligates diligent effort (e.g., hourly consulting/support) without formal deliverable acceptance.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Die wichtigsten IT-Vertragsarten im BGB-Überblick',
            en: 'Core IT Contract Types under the German BGB',
          },
          headers: [
            { de: 'Vertragsart', en: 'Contract Type' },
            { de: 'BGB-Norm', en: 'BGB Section' },
            { de: 'Geschuldete Leistung', en: 'Obligation' },
            { de: 'Typisches IT-Beispiel', en: 'IT Example' },
          ],
          rows: [
            [{ de: 'Kaufvertrag', en: 'Sales Contract' }, { de: '§ 433 BGB', en: '§ 433 BGB' }, { de: 'Eigentumsübertragung einer Sache', en: 'Transfer of ownership' }, { de: 'Server-Hardware, Standardsoftware-Kauflizenz', en: 'Server hardware, perpetual off-the-shelf software' }],
            [{ de: 'Werkvertrag', en: 'Contract for Work' }, { de: '§ 631 BGB', en: '§ 631 BGB' }, { de: 'Herstellung eines konkreten Erfolgs + Abnahme', en: 'Defined deliverable + formal acceptance' }, { de: 'Individuelle Software, Netzwerk-Aufbau', en: 'Custom software, turnkey network installation' }],
            [{ de: 'Dienstvertrag', en: 'Service Contract' }, { de: '§ 611 BGB', en: '§ 611 BGB' }, { de: 'Tätigwerden / Bemühen (oft Stundenbasis)', en: 'Diligent effort (often time & materials)' }, { de: 'IT-Coaching, Admin-Support, Schulung', en: 'IT consulting, training, hourly support' }],
            [{ de: 'Mietvertrag', en: 'Lease / Rental' }, { de: '§ 535 BGB', en: '§ 535 BGB' }, { de: 'Zeitlich begrenzte Gebrauchsüberlassung + Pflege', en: 'Temporary use + ongoing maintenance' }, { de: 'Cloud-SaaS (Microsoft 365), Server-Hosting', en: 'Cloud SaaS (M365), managed hosting' }],
          ],
        },
      },
      {
        heading: {
          de: 'Service Level Agreements (SLA), Gewährleistung vs. Garantie & Abnahme',
          en: 'SLAs, Statutory Warranty vs. Voluntary Guarantee & Acceptance',
        },
        paragraphs: [
          {
            de: 'Ein Service Level Agreement (SLA) macht IT-Qualität messbar und einklagbar: Es definiert Servicezeiten (z. B. Mo–Fr 07:00–19:00 oder 24/7), garantierte Verfügbarkeit (z. B. 99,9 % ≈ max. 8,76 Stunden Ausfall pro Jahr), Reaktionszeit (First Response) vs. Wiederherstellungszeit (MTTR / Resolution Time) sowie Vertragsstrafen (Service Credits) bei Unterschreitung.',
            en: 'An SLA makes IT service measurable: service hours, availability percentage (99.9% ≈ max 8.76 h downtime/year), response vs. resolution times, and service-credit penalties.',
          },
          {
            de: 'Achte scharf auf den Rechtsunterschied zwischen Gewährleistung (Mängelhaftung) und Garantie: Gewährleistung ist gesetzlich vorgeschrieben (2 Jahre ab Übergabe im B2C, im B2B vertraglich meist auf 1 Jahr verkürzbar; bei Verbrauchern gilt seit 2022 eine 12-monatige Beweislastumkehr!). Eine Garantie hingegen ist eine freiwillige Zusatzleistung des Herstellers oder Händlers (z. B. 5 Jahre Vor-Ort-Next-Business-Day-Austausch) zu dessen eigenen Bedingungen.',
            en: 'Distinguish statutory Warranty (Gewährleistung — legally mandated, 2 yrs B2C) from voluntary Guarantee (Garantie — vendor-defined extra promise like 5-year Next-Business-Day hardware replacement).',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Lastenheft & Pflichtenheft (DIN 69901)', en: 'Lastenheft & Pflichtenheft' },
        url: 'https://de.wikipedia.org/wiki/Lastenheft',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Werkvertrag (§ 631 BGB) vs. Dienstvertrag (§ 611 BGB)', en: 'BGB § 631 Werkvertrag' },
        url: 'https://www.gesetze-im-internet.de/bgb/__631.html',
        source: 'Gesetze im Internet',
      },
      {
        title: { de: 'Service-Level-Agreement (SLA) & Verfügbarkeitsklassen', en: 'Service-Level Agreement' },
        url: 'https://de.wikipedia.org/wiki/Service-Level-Agreement',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_s1_dsgvo_cia: {
    extraReadingSections: [
      {
        heading: {
          de: 'Grundprinzipien der DSGVO (Art. 5), Rechtsgrundlagen (Art. 6) & Betroffenenrechte',
          en: 'GDPR Core Principles (Art. 5), Lawful Bases (Art. 6) & Data Subject Rights',
        },
        paragraphs: [
          {
            de: 'Die Datenschutz-Grundverordnung (DSGVO / EU 2016/679) schützt das Grundrecht auf informationelle Selbstbestimmung bei jeder Verarbeitung personenbezogener Daten (Name, E-Mail, Personalnummer, IP-Adresse, Standortdaten). Es gilt das Prinzip „Verbot mit Erlaubnisvorbehalt“: Eine Verarbeitung ist nur zulässig, wenn eine Rechtsgrundlage nach Art. 6 DSGVO greift — etwa ausdrückliche Einwilligung (jederzeit widerrufbar), Vertragserfüllung, rechtliche Verpflichtung oder berechtigtes Interesse.',
            en: 'GDPR (EU 2016/679) protects personal data (name, email, IP address, employee ID) under a prohibition-with-exception model: processing is lawful only with a valid Art. 6 basis (consent, contract necessity, legal obligation, or legitimate interest).',
          },
          {
            de: 'Art. 5 DSGVO verpflichtet Unternehmen zu sieben Kernprinzipien: Rechtmäßigkeit/Transparenz, Zweckbindung, Datenminimierung (nur erheben, was wirklich nötig ist!), Richtigkeit, Speicherbegrenzung (Löschkonzept), Integrität/Vertraulichkeit sowie Rechenschaftspflicht (Accountability). Besondere Kategorien nach Art. 9 (Gesundheitsdaten, Biometrie, Religion, Gewerkschaft) genießen verschärften Schutz. Betroffene haben u. a. Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung/„Recht auf Vergessenwerden“ (Art. 17) und Datenübertragbarkeit (Art. 20).',
            en: 'Art. 5 enforces lawfulness/transparency, purpose limitation, data minimization, accuracy, storage limitation, integrity/confidentiality, and accountability. Data subjects hold rights of access (Art. 15), rectification (Art. 16), erasure (Art. 17), and portability (Art. 20).',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Schutzziele der IT-Sicherheit (CIA+) & zugehörige TOMs nach Art. 32 DSGVO',
            en: 'Information Security CIA+ Goals & Art. 32 GDPR TOMs',
          },
          headers: [
            { de: 'Schutzziel', en: 'Security Goal' },
            { de: 'Definition', en: 'Definition' },
            { de: 'Konkrete TOMs (Technisch/Organisatorisch)', en: 'Concrete TOMs' },
          ],
          rows: [
            [{ de: 'Vertraulichkeit (Confidentiality)', en: 'Confidentiality' }, { de: 'Nur Berechtigte dürfen Daten lesen', en: 'Only authorized parties can access data' }, { de: 'TLS 1.3, BitLocker, RBAC, MFA, Zutrittskontrolle', en: 'TLS 1.3, BitLocker, RBAC, MFA, badge access' }],
            [{ de: 'Integrität (Integrity)', en: 'Integrity' }, { de: 'Daten sind vollständig und unverfälscht', en: 'Data remains accurate and unaltered' }, { de: 'SHA-256-Prüfsummen, digitale Signaturen, Audit-Logs', en: 'SHA-256 hashes, digital signatures, audit logs' }],
            [{ de: 'Verfügbarkeit (Availability)', en: 'Availability' }, { de: 'Systeme & Daten sind bei Bedarf nutzbar', en: 'Systems & data are accessible when needed' }, { de: 'RAID, 3-2-1-Backup, USV, Redundanz, DDoS-Schutz', en: 'RAID, 3-2-1 backups, UPS, redundancy' }],
            [{ de: 'Authentizität & Verbindlichkeit', en: 'Authenticity & Non-Repudiation' }, { de: 'Ursprung eindeutig prüfbar, nicht abstreitbar', en: 'Verifiable origin & non-repudiation' }, { de: 'PKI-Zertifikate, Kerberos, DKIM, signierte Logs', en: 'PKI certs, Kerberos, DKIM, signed logs' }],
          ],
        },
      },
      {
        heading: {
          de: 'AVV (Art. 28), 72-Stunden-Meldepflicht (Art. 33) & Datenschutzbeauftragter',
          en: 'DPA (Art. 28), 72-Hour Breach Notification (Art. 33) & DPO Threshold',
        },
        paragraphs: [
          {
            de: 'Sobald ein externer Dienstleister (Cloud-Hoster, SaaS-Anbieter, externes Rechenzentrum, Aktenvernichter) im Auftrag personenbezogene Daten verarbeitet, ist zwingend vorab ein Auftragsverarbeitungsvertrag (AVV nach Art. 28 DSGVO) abzuschließen — die datenschutzrechtliche Verantwortung gegenüber dem Kunden bleibt dennoch beim Auftraggeber! Kommt es zu einer Datenschutzverletzung (z. B. gestohlener unverschlüsselter Laptop, Ransomware mit Datenabfluss), muss der Verantwortliche diese unverzüglich und möglichst binnen 72 Stunden der zuständigen Aufsichtsbehörde melden (Art. 33 DSGVO); bei hohem Risiko zusätzlich den Betroffenen selbst (Art. 34).',
            en: 'Whenever an external vendor processes personal data on your behalf (cloud/SaaS/shredding), a Data Processing Agreement (AVV, Art. 28) is mandatory. Personal data breaches must be reported to the supervisory authority within 72 hours (Art. 33) and to affected individuals if high risk exists (Art. 34).',
          },
          {
            de: 'In Deutschland muss gemäß § 38 BDSG ein betrieblicher Datenschutzbeauftragter (DSB) benannt werden, sobald in der Regel mindestens 20 Personen ständig mit der automatisierten Verarbeitung personenbezogener Daten beschäftigt sind (oder bei besonders risikoreicher Verarbeitung / DSFA). Bei schweren Verstößen drohen Bußgelder bis 20 Mio. € oder 4 % des weltweiten Jahresumsatzes (Art. 83 DSGVO).',
            en: 'Under German BDSG § 38, companies with ≥ 20 staff regularly processing personal data automatically must appoint a Data Protection Officer (DPO). Severe GDPR fines reach €20M or 4% of global annual turnover.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Datenschutz-Grundverordnung (DSGVO) — Überblick & Artikel', en: 'GDPR Overview' },
        url: 'https://de.wikipedia.org/wiki/Datenschutz-Grundverordnung',
        source: 'Wikipedia (DE)',
        summary: { de: 'Grundsätze, Betroffenenrechte, AVV, Meldepflichten und Sanktionsrahmen.', en: 'Principles, rights, DPA, breach reporting, and penalties.' },
      },
      {
        title: { de: 'Informationssicherheit — CIA-Triade & Schutzziele', en: 'Information Security CIA Triad' },
        url: 'https://de.wikipedia.org/wiki/Informationssicherheit',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'BSI: IT-Grundschutz-Kompendium', en: 'BSI IT-Grundschutz' },
        url: 'https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/IT-Grundschutz/it-grundschutz_node.html',
        source: 'BSI',
      },
    ],
  },

  les_exp_protocols_flow: {
    extraReadingSections: [
      {
        heading: {
          de: 'TCP-Verbindungsaufbau, Verbindungsabbau (4-Way FIN) & Flusskontrolle',
          en: 'TCP Handshake, 4-Way Teardown (FIN) & Flow Control',
        },
        paragraphs: [
          {
            de: 'Beim TCP-3-Wege-Handshake synchronisieren Client und Server zufällige Initial Sequence Numbers (ISN) und handeln Parameter wie MSS (Maximum Segment Size, typisch 1.460 Byte bei Ethernet-MTU 1.500) und Window Scaling aus: (1) Client → SYN (seq=x), (2) Server → SYN-ACK (seq=y, ack=x+1), (3) Client → ACK (seq=x+1, ack=y+1). Erst danach befinden sich beide Seiten im Zustand ESTABLISHED.',
            en: 'The TCP 3-Way Handshake synchronizes random Initial Sequence Numbers (ISN) and negotiates MSS (typically 1,460 B) and Window Scaling via SYN → SYN-ACK → ACK before entering ESTABLISHED.',
          },
          {
            de: 'Da TCP vollduplex arbeitet, wird jede Richtung beim geordneten Abbau separat geschlossen (4-Way-Teardown): FIN → ACK (Verbindung halb offen) → FIN → ACK. Der aktiv schließende Host verbleibt kurz im Zustand TIME_WAIT (2 × MSL), um verspätete Pakete im Netz sauber abzufangen. Ein RST-Flag (Reset) bricht die Verbindung dagegen sofort hart ab — typisch, wenn ein Zielport geschlossen ist oder eine Firewall aktiv blockiert.',
            en: 'Because TCP is full-duplex, graceful teardown closes each direction independently (4-way FIN/ACK, FIN/ACK) followed by TIME_WAIT. An RST flag aborts immediately (e.g., closed port or firewall reject).',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Handshake-Abläufe & Latenzkosten (Round-Trip Times)',
            en: 'Protocol Handshake Flows & RTT Latency',
          },
          headers: [
            { de: 'Protokoll', en: 'Protocol' },
            { de: 'Nachrichtenfolge', en: 'Message Sequence' },
            { de: 'Handshake-RTT', en: 'RTT Cost' },
          ],
          rows: [
            [{ de: 'TCP (RFC 9293)', en: 'TCP' }, { de: 'SYN → SYN-ACK → ACK', en: 'SYN → SYN-ACK → ACK' }, { de: '1 RTT (bis Client-Daten)', en: '1 RTT' }],
            [{ de: 'TLS 1.2 (über TCP)', en: 'TLS 1.2' }, { de: 'ClientHello → ServerHello/Cert → KeyExchange → Finished', en: 'Full 2-RTT negotiation' }, { de: '+2 RTT (+1 TCP = 3 RTT)', en: '+2 RTT' }],
            [{ de: 'TLS 1.3 (RFC 8446)', en: 'TLS 1.3' }, { de: 'ClientHello(+KeyShare) → ServerHello(+Cert+Finished) → Finished', en: 'KeyShare in first flight' }, { de: '+1 RTT (0-RTT Resumption möglich)', en: '+1 RTT (0-RTT resume)' }],
            [{ de: 'DHCP (RFC 2131)', en: 'DHCP' }, { de: 'Discover (BC) → Offer → Request (BC) → Acknowledge', en: 'DORA sequence' }, { de: '2 Runden im Broadcast-Segment', en: '2 exchanges' }],
          ],
        },
      },
      {
        heading: {
          de: 'TLS 1.3 (RFC 8446) & QUIC / HTTP/3: Moderne Web-Protokolle',
          en: 'TLS 1.3 (RFC 8446) & QUIC / HTTP/3 Modern Transport',
        },
        paragraphs: [
          {
            de: 'TLS 1.3 hat den Handshake radikal verschlankt und gehärtet: Veraltete Verfahren ohne Perfect Forward Secrecy (statischer RSA-Schlüsselaustausch, SHA-1, RC4, CBC-Cipher) wurden komplett gestrichen. Jeder Verbindungsaufbau erzwingt Ephemeral Diffie-Hellman (ECDHE/X25519), sodass selbst ein später gestohlener privater Server-Schlüssel niemals aufgezeichneten Datenverkehr entschlüsseln kann. HTTP/3 ersetzt zusätzlich TCP durch QUIC (über UDP 443), integriert TLS 1.3 direkt in den Transport-Handshake und eliminiert das Head-of-Line-Blocking zwischen parallelen Streams.',
            en: 'TLS 1.3 strips legacy ciphers and mandates Ephemeral Diffie-Hellman (Perfect Forward Secrecy) in just 1 RTT. HTTP/3 runs over QUIC (UDP 443), folding TLS 1.3 into transport setup and eliminating TCP head-of-line blocking.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'TLS 1.3 Spezifikation (RFC 8446)', en: 'TLS 1.3 Specification (RFC 8446)' },
        url: 'https://datatracker.ietf.org/doc/html/rfc8446',
        source: 'IETF RFC 8446',
      },
      {
        title: { de: 'TCP Three-Way-Handshake & Zustandsautomat', en: 'TCP Handshake & State Machine' },
        url: 'https://de.wikipedia.org/wiki/Transmission_Control_Protocol',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Transport Layer Security (TLS)', en: 'Transport Layer Security' },
        url: 'https://de.wikipedia.org/wiki/Transport_Layer_Security',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_exp_uml_diagrams: {
    extraReadingSections: [
      {
        heading: {
          de: 'Struktur- vs. Verhaltensdiagramme (UML 2.5) & Klassen-Beziehungen',
          en: 'Structure vs. Behavior Diagrams (UML 2.5) & Class Relationships',
        },
        paragraphs: [
          {
            de: 'Die Unified Modeling Language (UML 2.5, standardisiert durch die OMG) teilt ihre Diagrammtypen in zwei Familien: Strukturdiagramme beschreiben den statischen Aufbau eines Systems (z. B. Klassendiagramm, Komponentendiagramm, Verteilungsdiagramm für Server-Topologien), während Verhaltensdiagramme dynamische Abläufe und Zeitfolgen abbilden (Use-Case-, Aktivitäts-, Sequenz- und Zustandsdiagramm).',
            en: 'UML 2.5 (OMG standard) divides diagrams into Structure diagrams (static architecture: Class, Component, Deployment) and Behavior diagrams (dynamic flows: Use Case, Activity, Sequence, State Machine).',
          },
          {
            de: 'Im Klassendiagramm sind Sichtbarkeiten und Beziehungspfeile zentrale IHK-Punktebringer: „+“ = public, „−“ = private, „#“ = protected, „~“ = package. Bei Beziehungen unterscheidet man Assoziation (einfache Linie mit Multiplizitäten wie 1..*), Aggregation (leere Raute ◇: „Teil-von“-Beziehung, Teile überleben ohne Ganzes — z. B. Mitarbeiter in Abteilung), Komposition (ausgefüllte Raute ◆: existenzabhängig — z. B. Rechnungsposition gehört untrennbar zur Rechnung) und Vererbung/Generalisierung (leerer geschlossener Pfeil △ zeigt immer zur Oberklasse!).',
            en: 'In Class diagrams, memorize visibility (+ public, − private, # protected) and arrows: Association (plain line + multiplicities), Aggregation (hollow diamond ◇, independent lifetime), Composition (filled diamond ◆, dependent lifetime), and Generalization/Inheritance (hollow triangle △ pointing to the superclass).',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Die 4 prüfungsrelevantesten UML-Diagramme im Überblick',
            en: 'The 4 Most Exam-Relevant UML Diagrams',
          },
          headers: [
            { de: 'Diagrammtyp', en: 'Diagram Type' },
            { de: 'Kategorie', en: 'Category' },
            { de: 'Kern-Elemente & Pfeile', en: 'Key Elements & Arrows' },
          ],
          rows: [
            [{ de: 'Use-Case-Diagramm', en: 'Use Case' }, { de: 'Verhalten', en: 'Behavior' }, { de: 'Akteure, Systemgrenze, Ovale, «include» (Pflicht), «extend» (optional)', en: 'Actors, boundary, ovals, «include» (mandatory), «extend» (optional)' }],
            [{ de: 'Aktivitätsdiagramm', en: 'Activity' }, { de: 'Verhalten', en: 'Behavior' }, { de: 'Start/Endknoten, Aktionen, Raute, Fork/Join-Balken (Parallelität!), Swimlanes', en: 'Start/End, actions, decision diamond, Fork/Join bars, swimlanes' }],
            [{ de: 'Sequenzdiagramm', en: 'Sequence' }, { de: 'Verhalten', en: 'Behavior' }, { de: 'Lebenslinien, Aktivierungsbalken, synchron (gefüllt), asynchron (offen), Rückgabe (gestrichelt), alt/loop-Fragmente', en: 'Lifelines, sync/async/return arrows, alt/loop frames' }],
            [{ de: 'Klassendiagramm', en: 'Class' }, { de: 'Struktur', en: 'Structure' }, { de: '3-teilige Box (Name, Attribute, Methoden), Multiplizitäten, ◇/◆/△', en: '3-compartment box, multiplicities, ◇/◆/△' }],
          ],
        },
      },
      {
        heading: {
          de: 'Pfeilrichtungen bei «include» vs. «extend» (häufigste IHK-Falle!)',
          en: 'Arrow Directions for «include» vs. «extend» (Top IHK Exam Trap!)',
        },
        paragraphs: [
          {
            de: 'Im Use-Case-Diagramm vertauschen Prüflinge regelmäßig die gestrichelten Pfeilrichtungen: Bei „«include»“ (zwingend enthaltener Teilprozess, z. B. „Geld abheben“ schließt immer „PIN prüfen“ ein) zeigt der Pfeil VOM Basis-Use-Case ZUM eingebundenen Use-Case. Bei „«extend»“ (optionale Erweiterung unter Bedingung, z. B. „Quittung drucken“ erweitert „Geld abheben“) zeigt der Pfeil dagegen VON der Erweiterung ZURÜCK zum Basis-Use-Case!',
            en: 'Remember the exact dashed arrow direction: «include» points FROM base use case TO the mandatory included step; «extend» points FROM the optional extension BACK TO the base use case.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Unified Modeling Language (UML 2.5) — Diagrammübersicht', en: 'UML Overview' },
        url: 'https://de.wikipedia.org/wiki/Unified_Modeling_Language',
        source: 'Wikipedia (DE)',
        summary: { de: 'Vollständige Taxonomie aller Struktur- und Verhaltensdiagramme nach OMG-Standard.', en: 'Full taxonomy of UML structure and behavior diagrams.' },
      },
      {
        title: { de: 'Klassendiagramm (UML) — Assoziation, Aggregation & Komposition', en: 'UML Class Diagram' },
        url: 'https://de.wikipedia.org/wiki/Klassendiagramm',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Sequenzdiagramm (UML) — Nachrichten & Kombinierte Fragmente', en: 'UML Sequence Diagram' },
        url: 'https://de.wikipedia.org/wiki/Sequenzdiagramm',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_web_javascript: {
    extraReadingSections: [
      {
        heading: {
          de: 'DOM-Manipulation, Event-Bubbling & strikte Typvergleiche (===)',
          en: 'DOM Manipulation, Event Bubbling & Strict Equality (===)',
        },
        paragraphs: [
          {
            de: 'JavaScript macht statisches HTML interaktiv, indem es über das Document Object Model (DOM) auf jeden Knoten der Webseite zugreift (document.querySelector, element.addEventListener). Beim Einfügen von Benutzertexten gilt eine eiserne Sicherheitsregel: Nutze stets „element.textContent = userInput“ statt „element.innerHTML = userInput“ — denn innerHTML parst HTML-Tags und öffnet Cross-Site-Scripting-Lücken (XSS)!',
            en: 'JavaScript makes web pages interactive via the DOM (querySelector, addEventListener). For security, always assign untrusted text via "textContent" rather than "innerHTML" to prevent Cross-Site Scripting (XSS).',
          },
          {
            de: 'Eine berühmte Eigenheit von JavaScript ist die automatische Typumwandlung beim losen Vergleich „==“ (so gilt 0 == "0" und "" == false als true!). Professioneller Code nutzt deshalb ausschließlich den strikten Vergleich „===“ (prüft Wert UND Datentyp) sowie moderne Block-Variablen „const“ (Standard) und „let“ (nur bei Neuzuweisung) statt des veralteten „var“.',
            en: 'Always use strict equality (===) to avoid JavaScript’s implicit type coercion pitfalls, and declare variables with block-scoped const (default) or let instead of legacy var.',
          },
        ],
        formulaOrCommand:
          'async function loadServerStatus(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error(`HTTP ${res.status}`);\n  const data = await res.json();\n  document.querySelector("#status").textContent = data.state; // XSS-sicher!\n}',
        comparisonTable: {
          caption: {
            de: 'Asynchrones JavaScript & Web-APIs im Überblick',
            en: 'Asynchronous JavaScript & Web APIs',
          },
          headers: [
            { de: 'Konzept', en: 'Concept' },
            { de: 'Funktionsweise', en: 'Mechanism' },
            { de: 'Praxis-Hinweis', en: 'Practical Note' },
          ],
          rows: [
            [{ de: 'Event Loop (Single-Threaded)', en: 'Event Loop' }, { de: 'Non-blocking I/O über Call Stack & Task/Microtask Queues', en: 'Non-blocking I/O via queues' }, { de: 'UI bleibt flüssig trotz laufender HTTP-Requests', en: 'Keeps UI responsive during network I/O' }],
            [{ de: 'Promise & async/await', en: 'Promise & async/await' }, { de: 'Zustände: pending → fulfilled / rejected', en: 'States: pending → fulfilled / rejected' }, { de: 'Fehler immer mit try/catch abfangen', en: 'Always wrap await in try/catch' }],
            [{ de: 'fetch() API', en: 'fetch() API' }, { de: 'Asynchroner HTTP-Client im Browser', en: 'Built-in browser HTTP client' }, { de: 'Achtung: HTTP 404/500 wirft keinen Error → res.ok prüfen!', en: 'HTTP 404/500 does not reject → check res.ok!' }],
            [{ de: 'CORS (Same-Origin Policy)', en: 'CORS' }, { de: 'Browser blockiert Cross-Origin-Antworten ohne Server-Header', en: 'Browser blocks cross-origin reads unless allowed' }, { de: 'Server sendet Access-Control-Allow-Origin', en: 'Server must emit Access-Control-Allow-Origin' }],
          ],
        },
      },
      {
        heading: {
          de: 'Array-Methoden (map, filter, reduce) & JSON-Serialisierung',
          en: 'Functional Array Methods (map, filter, reduce) & JSON',
        },
        paragraphs: [
          {
            de: 'Statt verschachtelter for-Schleifen transformiert modernes JavaScript (ES6+) Datenlisten deklarativ mit map() (jedes Element umwandeln), filter() (Elemente nach Bedingung behalten) und reduce() (zu einem Gesamtwert verdichten). Über JSON.stringify(obj) und JSON.parse(str) werden Daten sauber für REST-APIs oder localStorage serialisiert.',
            en: 'Modern ES6+ code transforms arrays cleanly with map(), filter(), and reduce(), and serializes payloads with JSON.stringify() and JSON.parse().',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'MDN Web Docs: JavaScript-Leitfaden & Referenz', en: 'MDN Web Docs: JavaScript Guide' },
        url: 'https://developer.mozilla.org/de/docs/Web/JavaScript',
        source: 'MDN Web Docs',
        summary: { de: 'Offizielle Entwickler-Dokumentation zu ES6+, DOM, Events und Fetch-API.', en: 'Authoritative docs for ES6+, DOM, Events, and Fetch.' },
      },
      {
        title: { de: 'JavaScript — Sprache, ECMAScript & Laufzeitumgebungen', en: 'JavaScript Overview' },
        url: 'https://de.wikipedia.org/wiki/JavaScript',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_win11_terminal_cli: {
    extraReadingSections: [
      {
        heading: {
          de: 'Systematische Windows-Netzwerkdiagnose per CLI (Bottom-Up nach OSI)',
          en: 'Systematic Windows Network Troubleshooting via CLI (OSI Bottom-Up)',
        },
        paragraphs: [
          {
            de: 'Im First- und Second-Level-Support zählt ein methodisches Vorgehen statt wildem Raten. Direkt im Windows Terminal (wt.exe) prüfst du Netzwerkstörungen Schicht für Schicht: Zuerst Schicht 2/3 lokal (ipconfig /all → korrekte IP, Subnetzmaske, Gateway, DNS oder 169.254-APIPA?), dann Loopback (ping 127.0.0.1), dann Standardgateway (ping <Gateway> + arp -a), dann externe IP ohne DNS (ping 1.1.1.1), dann Pfadverfolgung (tracert / pathping) und schließlich DNS-Auflösung (nslookup oder PowerShell Resolve-DnsName) sowie offene TCP-Ports (Test-NetConnection -Port 443).',
            en: 'Effective support troubleshoots layer-by-layer in Windows Terminal: inspect ipconfig /all (check for APIPA 169.254), ping loopback, ping gateway + arp -a, ping external IP (bypassing DNS), trace path (tracert), verify DNS (Resolve-DnsName / nslookup), and test TCP ports (Test-NetConnection).',
          },
          {
            de: 'Bei DHCP- oder DNS-Wechseln sparst du wertvolle Minuten mit gezielten Reset-Befehlen: „ipconfig /release“ gefolgt von „ipconfig /renew“ erzwingt eine frische DHCP-Lease; „ipconfig /flushdns“ leert veraltete Einträge im lokalen DNS-Resolver-Cache. Für Dateikopien großer Server-Migrationen übertrifft „robocopy“ den alten xcopy-Befehl um Welten, weil es NTFS-ACLs (/COPYALL), Zeitstempel, Wiederaufnahme bei Abbruch und Spiegelung (/MIR — Vorsicht: löscht überschüssige Zieldateien!) beherrscht.',
            en: 'Renew DHCP leases cleanly with ipconfig /release && ipconfig /renew and clear stale records via ipconfig /flushdns. For large migrations, robocopy preserves NTFS ACLs (/COPYALL), timestamps, and resilient retries.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'CMD-Klassiker vs. modernes PowerShell-Äquivalent',
            en: 'Classic CMD vs. Modern PowerShell Equivalents',
          },
          headers: [
            { de: 'Aufgabe', en: 'Task' },
            { de: 'CMD-Befehl', en: 'CMD Command' },
            { de: 'PowerShell-Cmdlet', en: 'PowerShell Cmdlet' },
          ],
          rows: [
            [{ de: 'IP-Konfiguration', en: 'IP Configuration' }, { de: 'ipconfig /all', en: 'ipconfig /all' }, { de: 'Get-NetIPConfiguration', en: 'Get-NetIPConfiguration' }],
            [{ de: 'DNS-Abfrage', en: 'DNS Lookup' }, { de: 'nslookup ihk.de', en: 'nslookup ihk.de' }, { de: 'Resolve-DnsName ihk.de -Type MX', en: 'Resolve-DnsName ihk.de -Type MX' }],
            [{ de: 'Port-Test (TCP)', en: 'TCP Port Test' }, { de: 'telnet host 443 (optional)', en: 'telnet host 443' }, { de: 'Test-NetConnection host -Port 443', en: 'Test-NetConnection host -Port 443' }],
            [{ de: 'Offene Ports & PIDs', en: 'Listening Ports & PIDs' }, { de: 'netstat -ano', en: 'netstat -ano' }, { de: 'Get-NetTCPConnection -State Listen', en: 'Get-NetTCPConnection -State Listen' }],
            [{ de: 'Paket-Installation', en: 'Package Install' }, { de: 'winget install <ID>', en: 'winget install <ID>' }, { de: 'winget upgrade --all', en: 'winget upgrade --all' }],
          ],
        },
      },
      {
        heading: {
          de: 'Windows-Paketmanager (winget), Gruppenrichtlinien-Update & Netzwerk-Reset',
          en: 'Windows Package Manager (winget), gpupdate & Network Diagnostics',
        },
        paragraphs: [
          {
            de: 'Windows 11 integriert den offiziellen Paketmanager „winget“ (Windows Package Manager): Damit installierst, exportierst und aktualisierst du Standardsoftware wie 7-Zip, Git, Wireshark oder Notepad++ skriptgesteuert ohne Klick-Installer („winget export -o apps.json“ → „winget import -i apps.json“). In Active-Directory-Umgebungen erzwingst du aktualisierte Gruppenrichtlinien sofort per „gpupdate /force“ und prüfst angewandte Richtlinien per „gpresult /r“.',
            en: 'Windows 11 ships with winget for scripted software deployment and updates (winget export/import). In Active Directory domains, force policy refresh with gpupdate /force and audit applied policies with gpresult /r.',
          },
        ],
        formulaOrCommand:
          'robocopy "D:\\Shares\\Finanzen" "\\\\NAS01\\Backup\\Finanzen" /E /COPYALL /R:3 /W:5 /LOG+:C:\\Logs\\backup.log',
      },
    ],
    references: [
      {
        title: { de: 'Microsoft Learn: Windows-Befehlszeilenreferenz (CMD)', en: 'Microsoft Learn: Windows Commands' },
        url: 'https://learn.microsoft.com/de-de/windows-server/administration/windows-commands/windows-commands',
        source: 'Microsoft Learn',
      },
      {
        title: { de: 'Windows Terminal & Eingabeaufforderung', en: 'Windows Terminal' },
        url: 'https://de.wikipedia.org/wiki/Windows_Terminal',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_linux_terminal_mastery: {
    extraReadingSections: [
      {
        heading: {
          de: 'Prozessverwaltung, Signale (SIGTERM vs. SIGKILL) & Ressourcenanalyse',
          en: 'Process Management, Signals (SIGTERM vs. SIGKILL) & Resource Analysis',
        },
        paragraphs: [
          {
            de: 'Jeder laufende Dienst unter Linux ist ein Prozess mit eindeutiger Process ID (PID; PID 1 ist heute fast immer systemd) und einer Eltern-PID (PPID). Über „ps aux“ oder „htop“ erkennst du CPU- und RAM-Fresser sowie den Prozessstatus (R = Running, S = Sleeping, Z = Zombie). Wenn ein Dienst hängt, sendet ein sauberer Administrator ZUERST „kill <PID>“ (Signal 15 = SIGTERM), damit der Prozess offene Dateien und Datenbank-Transaktionen ordentlich schließen kann. Erst wenn er nicht reagiert, folgt als letztes Mittel „kill -9 <PID>“ (Signal 9 = SIGKILL — der Kernel terminiert sofort ohne Aufräumen!).',
            en: 'Every Linux process has a PID (PID 1 is systemd) and PPID. Inspect load with ps aux or htop. Always send SIGTERM (kill <PID>, signal 15) first so applications flush buffers and close databases cleanly; reserve SIGKILL (kill -9, signal 9) as a last resort.',
          },
          {
            de: 'Für schnelle Speicher- und Netzwerkdiagnosen sind drei moderne Werkzeuge Pflicht: „df -h“ zeigt den freien Platz pro eingehängtem Dateisystem, „du -sh * | sort -h“ spürt die größten Platzfresser in einem Verzeichnis auf, und „ss -tulpen“ (Nachfolger von netstat) listet alle lauschenden TCP/UDP-Sockets samt zuständigem Prozess auf.',
            en: 'Essential quick diagnostics: df -h checks mounted filesystem usage, du -sh * | sort -h locates large directories, and ss -tulpen (replacing netstat) lists all listening sockets with owning processes.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Moderne Linux-Admin-Befehle (iproute2, Textfilter, Archivierung)',
            en: 'Modern Linux Admin Commands (iproute2, Filters, Archiving)',
          },
          headers: [
            { de: 'Aufgabe', en: 'Task' },
            { de: 'Moderner Befehl', en: 'Modern Command' },
            { de: 'Hinweise / Optionen', en: 'Notes / Flags' },
          ],
          rows: [
            [{ de: 'IP & Routing (iproute2)', en: 'IP & Routing' }, { de: 'ip -br a  |  ip r', en: 'ip -br a  |  ip r' }, { de: 'Ersetzt veraltetes ifconfig / route', en: 'Replaces deprecated ifconfig / route' }],
            [{ de: 'Offene Ports & Prozesse', en: 'Listening Sockets' }, { de: 'ss -tulpen', en: 'ss -tulpen' }, { de: 'TCP, UDP, Listen, Prozesse, Numerisch', en: 'TCP, UDP, Listen, Process, Numeric' }],
            [{ de: 'Dateisuche + Aktion', en: 'Find Files' }, { de: 'find /var/log -name "*.log" -mtime +30', en: 'find /var/log -name "*.log" -mtime +30' }, { de: 'Findet Logs älter als 30 Tage', en: 'Finds logs older than 30 days' }],
            [{ de: 'Backup-Archiv (tar+gzip)', en: 'Tar+Gzip Archive' }, { de: 'tar -czvf etc_bak.tar.gz /etc', en: 'tar -czvf etc_bak.tar.gz /etc' }, { de: '-c create, -z gzip, -v verbose, -f file (-x entpackt)', en: '-c create, -z gzip, -v verbose, -f file (-x extracts)' }],
            [{ de: 'Log-Live-Verfolgung', en: 'Live Log Tail' }, { de: 'tail -f /var/log/syslog  |  journalctl -fu ssh', en: 'tail -f / journalctl -fu ssh' }, { de: 'Echtzeit-Ausgabe neuer Logzeilen', en: 'Real-time streaming of log entries' }],
          ],
        },
      },
      {
        heading: {
          de: 'Textverarbeitung mit grep, sed, awk & Exit-Codes ($?)',
          en: 'Text Processing with grep, sed, awk & Exit Codes ($?)',
        },
        paragraphs: [
          {
            de: 'Die Stärke der Linux-Shell liegt in der Kombination kleiner Spezialwerkzeuge: „grep -rnE“ durchsucht Dateien rekursiv mit regulären Ausdrücken, „sed“ ersetzt Muster zeilenweise im Stream, und „awk“ zerlegt strukturierte Spalten (z. B. Log- oder CSV-Zeilen). Jeder Befehl liefert beim Beenden einen numerischen Exit-Code (abrufbar über „echo $?“): 0 bedeutet Erfolg, jeder Wert 1–255 signalisiert einen Fehler — genau darauf bauen die Operatoren „&&“ (führe rechts nur bei Erfolg aus) und „||“ (führe rechts nur bei Fehler aus) auf.',
            en: 'Linux shell mastery combines grep (regex search), sed (stream editing), and awk (column extraction). Every command returns an exit code ($?): 0 = success, non-zero = error — powering conditional chaining with && and ||.',
          },
        ],
        formulaOrCommand:
          'apt update && apt upgrade -y || echo "Paket-Update fehlgeschlagen!" >&2\n# Läuft upgrade nur aus, wenn update Exit-Code 0 liefert!',
      },
    ],
    references: [
      {
        title: { de: 'Unix-Shell & Bourne-again Shell (Bash)', en: 'Bash & Unix Shell' },
        url: 'https://de.wikipedia.org/wiki/Bash_(Shell)',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Unix-Signale (SIGTERM, SIGKILL, SIGHUP)', en: 'Unix Signals' },
        url: 'https://de.wikipedia.org/wiki/Signal_(Unix)',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Ubuntuusers Wiki: Shell-Einführung (Deutsch)', en: 'Ubuntuusers Shell Guide' },
        url: 'https://wiki.ubuntuusers.de/Shell/Einf%C3%BChrung/',
        source: 'ubuntuusers.de',
      },
    ],
  },
};
