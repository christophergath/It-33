import type { TextbookExpansion } from './textbookTypes';

export const TEXTBOOK_STAGE_2_PART_B: Record<string, TextbookExpansion> = {
  les_s2_sql_practice: {
    extraReadingSections: [
      {
        heading: {
          de: 'Logische Ausführungsreihenfolge von SELECT, JOIN-Arten & NULL-Dreiwertlogik',
          en: 'Logical SQL Execution Order, JOIN Types & Three-Valued NULL Logic',
        },
        paragraphs: [
          {
            de: 'SQL-Abfragen werden zwar in der Reihenfolge SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT geschrieben, aber von der Datenbank-Engine in einer völlig anderen logischen Reihenfolge ausgewertet: (1) FROM / JOIN baut die Datenmenge auf, (2) WHERE filtert einzelne Rohzeilen VOR der Gruppierung, (3) GROUP BY fasst Gruppen zusammen und berechnet Aggregate (COUNT, SUM, AVG, MIN, MAX), (4) HAVING filtert die fertigen Gruppen (z. B. HAVING COUNT(*) >= 5 — deshalb dürfen Aggregatfunktionen NIEMALS in WHERE stehen!), (5) SELECT projiziert die Ausgabespalten und (6) ORDER BY / LIMIT sortiert und begrenzt das Ergebnis.',
            en: 'SQL writes SELECT first, but executes in logical order: FROM/JOIN → WHERE (row filter) → GROUP BY → HAVING (group/aggregate filter — why COUNT/SUM cannot live in WHERE!) → SELECT → ORDER BY → LIMIT.',
          },
          {
            de: 'Eine der häufigsten SQL-Prüfungsfallen betrifft NULL (unbekannter/fehlender Wert — NICHT 0 und NICHT leerer String!): Jeder Vergleich mit „= NULL“ oder „!= NULL“ ergibt UNKNOWN (falsy)! Prüfe deshalb zwingend mit „IS NULL“ bzw. „IS NOT NULL“. Ebenso wichtig: COUNT(*) zählt alle Zeilen inklusive NULLs, während COUNT(spalte) nur Zeilen zählt, in denen „spalte“ NOT NULL ist.',
            en: 'Classic SQL trap: NULL represents unknown (neither 0 nor empty string). Comparisons like "= NULL" evaluate to UNKNOWN; always use "IS NULL" or "IS NOT NULL". Remember COUNT(*) counts all rows while COUNT(col) skips NULLs.',
          },
        ],
        formulaOrCommand:
          'SELECT k.firma, COUNT(b.id) AS bestellungen, COALESCE(SUM(b.betrag), 0) AS umsatz\nFROM kunden k\nLEFT JOIN bestellungen b ON b.kunden_id = k.id\nWHERE k.aktiv = 1\nGROUP BY k.id, k.firma\nHAVING COUNT(b.id) >= 3\nORDER BY umsatz DESC\nLIMIT 10;',
        comparisonTable: {
          caption: {
            de: 'SQL JOIN-Typen im Überblick',
            en: 'SQL JOIN Types Compared',
          },
          headers: [
            { de: 'JOIN-Typ', en: 'JOIN Type' },
            { de: 'Ergebnismenge', en: 'Result Set' },
            { de: 'Typische Fragestellung', en: 'Typical Query' },
          ],
          rows: [
            [{ de: 'INNER JOIN', en: 'INNER JOIN' }, { de: 'Nur Datensätze mit passendem Treffer auf BEIDEN Seiten', en: 'Only rows matching in BOTH tables' }, { de: 'Alle Kunden, die mindestens 1 Bestellung haben', en: 'All customers with at least 1 order' }],
            [{ de: 'LEFT (OUTER) JOIN', en: 'LEFT JOIN' }, { de: 'Alle Zeilen links + passende rechts (sonst NULL rechts)', en: 'All left rows + matching right (NULL if none)' }, { de: 'Alle Kunden — AUCH solche ohne Bestellung (WHERE b.id IS NULL!)', en: 'All customers including zero-order ones' }],
            [{ de: 'RIGHT / FULL OUTER JOIN', en: 'RIGHT / FULL JOIN' }, { de: 'Alle rechts bzw. alle von beiden Seiten', en: 'All right rows / union of both sides' }, { de: 'Vollständiger Abgleich zweier Inventarlisten', en: 'Full reconciliation between two inventories' }],
            [{ de: 'SELF JOIN', en: 'SELF JOIN' }, { de: 'Tabelle wird über Aliase mit sich selbst verknüpft', en: 'Table joined to itself via aliases' }, { de: 'Mitarbeiter + Name des jeweiligen Vorgesetzten (chef_id)', en: 'Employees alongside their manager name' }],
          ],
        },
      },
      {
        heading: {
          de: 'Transaktionen (BEGIN/COMMIT/ROLLBACK) & die 4 ACID-Garantien',
          en: 'Transactions (BEGIN/COMMIT/ROLLBACK) & The 4 ACID Guarantees',
        },
        paragraphs: [
          {
            de: 'Relationale DBMS (PostgreSQL, MariaDB/InnoDB, MS SQL Server) schützen mehrschrittige Änderungen (z. B. Banküberweisung: Abbuchen Konto A + Gutschreiben Konto B) durch Transaktionen gemäß ACID: Atomicity (Alles-oder-Nichts — bei Fehler setzt ROLLBACK alle Teilschritte zurück), Consistency (alle Constraints, Datentypen und Fremdschlüssel bleiben gültig), Isolation (parallele Transaktionen stören einander nicht, z. B. kein Dirty Read) und Durability (nach COMMIT überlebt die Änderung dank Write-Ahead-Log sogar einen Stromausfall).',
            en: 'ACID transactions safeguard multi-step writes: Atomicity (all-or-nothing via COMMIT/ROLLBACK), Consistency (constraints/FKs stay valid), Isolation (concurrent sessions do not corrupt each other), and Durability (committed writes survive power loss via WAL).',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'SQL — Abfragesprache, JOINs, GROUP BY & Transaktionen', en: 'SQL Overview' },
        url: 'https://de.wikipedia.org/wiki/SQL',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'ACID-Prinzip bei Datenbanktransaktionen', en: 'ACID Properties' },
        url: 'https://de.wikipedia.org/wiki/ACID',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'PostgreSQL Offizielle SQL-Dokumentation', en: 'PostgreSQL Official Docs' },
        url: 'https://www.postgresql.org/docs/current/queries.html',
        source: 'PostgreSQL Docs',
      },
    ],
  },

  les_m6_dns_email_security: {
    extraReadingSections: [
      {
        heading: {
          de: 'DNS-Record-Typen im Detail, Zonentransfer (AXFR) & DNSSEC-Vertrauenskette',
          en: 'DNS Record Types, Zone Transfers (AXFR) & DNSSEC Chain of Trust',
        },
        paragraphs: [
          {
            de: 'Jede DNS-Zone beginnt mit einem SOA-Record (Start of Authority), der den primären Nameserver, die Admin-Mailadresse, die Seriennummer (z. B. 2026121401 — muss bei jeder Änderung hochgezählt werden, sonst replizieren Secondary-Server nicht!) sowie Refresh-, Retry-, Expire- und Negative-Caching-TTL definiert. DNSSEC (RFC 4033–4035) schützt DNS vor Cache Poisoning, indem Zonen-Einträge kryptografisch mit RRSIG-Signaturen versehen und über DNSKEY sowie DS-Records (Delegation Signer in der übergeordneten Zone, z. B. .de) lückenlos bis zur Root-Zone signiert werden.',
            en: 'Every DNS zone starts with an SOA record tracking primary NS, serial number (incremented on every edit to trigger Secondary AXFR/IXFR sync), and refresh timers. DNSSEC prevents cache poisoning by signing RRsets with RRSIG/DNSKEY and linking zones up to the Root via DS records.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'E-Mail-Protokolle & Authentifizierungs-Dreiklang (SPF, DKIM, DMARC)',
            en: 'Email Protocols & Authentication Triad (SPF, DKIM, DMARC)',
          },
          headers: [
            { de: 'Protokoll / Record', en: 'Protocol / Record' },
            { de: 'Port / DNS-Typ', en: 'Port / DNS Type' },
            { de: 'Aufgabe & Schutzmechanismus', en: 'Role & Protection' },
          ],
          rows: [
            [{ de: 'SMTP / Submission', en: 'SMTP / Submission' }, { de: 'TCP 25 / 587 / 465', en: 'TCP 25 / 587 / 465' }, { de: 'Versand (25 MTA↔MTA mit STARTTLS, 587/465 Client-Einlieferung)', en: 'Mail transport (25 MTA-to-MTA, 587/465 submission)' }],
            [{ de: 'IMAP4s vs. POP3s', en: 'IMAP4s vs. POP3s' }, { de: 'TCP 993 vs. 995', en: 'TCP 993 vs. 995' }, { de: 'IMAP synchronisiert Ordner auf Server; POP3 lädt i. d. R. ab', en: 'IMAP syncs folders server-side; POP3 downloads locally' }],
            [{ de: 'SPF (RFC 7208)', en: 'SPF' }, { de: 'DNS TXT (v=spf1 …)', en: 'DNS TXT' }, { de: 'Listet autorisierte Absender-IPs für den Envelope-From (MAIL FROM)', en: 'Lists authorized sending IPs for Envelope-From' }],
            [{ de: 'DKIM (RFC 6376)', en: 'DKIM' }, { de: 'DNS TXT (selector._domainkey)', en: 'DNS TXT' }, { de: 'Asymmetrische Signatur über Header & Body gegen Manipulation', en: 'Cryptographic signature over headers & body' }],
            [{ de: 'DMARC (RFC 7489)', en: 'DMARC' }, { de: 'DNS TXT (_dmarc.domain)', en: 'DNS TXT' }, { de: 'Verlangt SPF/DKIM-Alignment zum sichtbaren From-Header + Policy (none/quarantine/reject)', en: 'Enforces header-From alignment + policy (none/quarantine/reject)' }],
          ],
        },
      },
      {
        heading: {
          de: 'Transportverschlüsselung (STARTTLS, MTA-STS, DANE) vs. Ende-zu-Ende (S/MIME, PGP)',
          en: 'Transport Encryption (STARTTLS, MTA-STS, DANE) vs. End-to-End (S/MIME, PGP)',
        },
        paragraphs: [
          {
            de: 'STARTTLS auf Port 25 ist opportunistisch — ein aktiver Angreifer kann den STARTTLS-Befehl entfernen (Downgrade-Angriff auf Klartext!). Gegen solche Downgrades erzwingen MTA-STS (HTTPS-Policy) oder DANE (TLSA-Record abgesichert durch DNSSEC) zwingend authentifiziertes TLS zwischen Mailservern. Achtung: Transportverschlüsselung schützt nur den Weg zwischen Servern; für echte Ende-zu-Ende-Vertraulichkeit und -Signatur (auch auf dem Mailserver unlesbar!) braucht es S/MIME (X.509-PKI) oder OpenPGP.',
            en: 'Opportunistic STARTTLS can be downgraded to plaintext; MTA-STS and DNSSEC-backed DANE enforce authenticated TLS between MTAs. True end-to-end confidentiality and signing require S/MIME (X.509) or OpenPGP.',
          },
        ],
        formulaOrCommand:
          'dig +short TXT _dmarc.example.de\n# "v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s; rua=mailto:dmarc@example.de"',
      },
    ],
    references: [
      {
        title: { de: 'DMARC, SPF & DKIM — E-Mail-Authentifizierung', en: 'DMARC Email Authentication' },
        url: 'https://de.wikipedia.org/wiki/DMARC',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'DNSSEC (Domain Name System Security Extensions)', en: 'DNSSEC' },
        url: 'https://de.wikipedia.org/wiki/Domain_Name_System_Security_Extensions',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'RFC 7489: DMARC Spezifikation', en: 'RFC 7489: DMARC' },
        url: 'https://datatracker.ietf.org/doc/html/rfc7489',
        source: 'IETF RFC 7489',
      },
    ],
  },

  les_exp_routing_nat_arp: {
    extraReadingSections: [
      {
        heading: {
          de: 'Longest Prefix Match, Administrative Distanz, Metrik & dynamisches Routing (OSPF vs. BGP)',
          en: 'Longest Prefix Match, Administrative Distance, Metric & OSPF vs. BGP',
        },
        paragraphs: [
          {
            de: 'Erreicht ein IP-Paket einen Router, durchsucht er seine Routing-Tabelle (FIB) nach allen passenden Zielnetzen. Passen mehrere Einträge gleichzeitig (z. B. 0.0.0.0/0, 10.0.0.0/8 und 10.20.30.0/24 für Ziel 10.20.30.5), gewinnt IMMER der spezifischste Eintrag mit der längsten Subnetzmaske — der Longest Prefix Match (/24 schlägt /8 schlägt /0)! Nur wenn zwei Routing-Protokolle exakt dasselbe Präfix melden, entscheidet zuerst die niedrigere Administrative Distanz (Vertrauenswürdigkeit: Connected 0 < Static 1 < eBGP 20 < OSPF 110 < RIP 120) und innerhalb desselben Protokolls die Metrik (z. B. OSPF-Pfadkosten aus Bandbreite).',
            en: 'Routers always select the most specific matching route via Longest Prefix Match (/24 beats /8 beats /0). When multiple protocols advertise the exact same prefix, lower Administrative Distance wins (Connected 0 < Static 1 < eBGP 20 < OSPF 110 < RIP 120), followed by protocol metric.',
          },
          {
            de: 'Innenhalb eines Unternehmens (Autonomous System, IGP) dominiert OSPF (Link-State-Protokoll, Dijkstra-Algorithmus SPF, Area 0 Backbone, schnelle Konvergenz ohne 15-Hop-Limit wie beim veralteten RIP). Zwischen autonomen Systemen im globalen Internet (EGP) steuert BGP-4 (Path-Vector über TCP 179) den weltweiten Verkehr anhand von AS-Pfaden und Geschäfts-Policies.',
            en: 'Inside enterprise networks (IGP), OSPF uses Link-State LSAs and Dijkstra’s SPF algorithm with Area 0 backbone. Across internet Autonomous Systems (EGP), BGP-4 (TCP 179) routes by AS-Path and policy.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'NAT-Varianten & ARP-Auflösung im Zusammenspiel',
            en: 'NAT Variants & ARP Resolution',
          },
          headers: [
            { de: 'Mechanismus', en: 'Mechanism' },
            { de: 'Richtung / Funktionsweise', en: 'Direction / Mechanics' },
            { de: 'Typisches Einsatzszenario', en: 'Typical Use Case' },
          ],
          rows: [
            [{ de: 'SNAT / PAT (Masquerading)', en: 'SNAT / PAT' }, { de: 'Quell-IP + Quellport vieler LAN-Clients → 1 WAN-IP', en: 'Many LAN source IPs/ports → 1 public WAN IP' }, { de: 'Ausgehender Internetzugang im Büro/Heimnetz', en: 'Outbound internet access for LAN clients' }],
            [{ de: 'DNAT / Port Forwarding', en: 'DNAT / Port Forward' }, { de: 'Ziel-IP (+ Zielport) auf WAN → interner DMZ-Server', en: 'Public WAN IP:Port → internal DMZ host' }, { de: 'Veröffentlichen eines HTTPS-Reverse-Proxys in der DMZ', en: 'Exposing an HTTPS reverse proxy in DMZ' }],
            [{ de: 'ARP (RFC 826)', en: 'ARP' }, { de: 'Broadcast „Who has 192.168.1.1?“ → Unicast-Antwort mit MAC', en: 'L2 Broadcast query → Unicast MAC reply' }, { de: 'Gilt nur innerhalb derselben Broadcast-Domäne (fremdes Netz → MAC des Gateways!)', en: 'Same broadcast domain only (remote IP → Gateway MAC!)' }],
          ],
        },
      },
      {
        heading: {
          de: 'Hop-by-Hop-Paketanalyse: Was ändert sich unterwegs, was bleibt konstant?',
          en: 'Hop-by-Hop Packet Analysis: What Changes vs. What Stays Constant?',
        },
        paragraphs: [
          {
            de: 'Eine legendäre IHK-Aufgabe fragt nach Header-Werten vor und hinter einem Router: Ohne NAT bleiben Quell-IP und Ziel-IP vom Absender bis zum Empfänger komplett UNVERÄNDERT, während der Router den TTL-Wert (Time to Live) um 1 verringert (bei TTL = 0 verwirft er das Paket und sendet „ICMP Time Exceeded“ — genau so funktioniert traceroute!) und den Ethernet-Frame komplett neu verpackt (neue Quell-MAC = Router-Ausgangsinterface, neue Ziel-MAC = nächster Hop bzw. Endgerät).',
            en: 'Across a router (without NAT), Source and Destination IP stay constant end-to-end, TTL decrements by 1 (powering traceroute via ICMP Time Exceeded), and Layer-2 Source/Destination MAC addresses are rewritten at every single hop.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Routing, Longest Prefix Match & OSPF', en: 'IP Routing & OSPF' },
        url: 'https://de.wikipedia.org/wiki/Routing',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Address Resolution Protocol (ARP, RFC 826)', en: 'ARP Protocol' },
        url: 'https://de.wikipedia.org/wiki/Address_Resolution_Protocol',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Network Address Translation (SNAT, DNAT, PAT)', en: 'Network Address Translation' },
        url: 'https://de.wikipedia.org/wiki/Network_Address_Translation',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_exp_wireshark_analysis: {
    extraReadingSections: [
      {
        heading: {
          de: 'Capture-Filter (BPF) vs. Display-Filter & professionelle Mitschnitt-Architektur',
          en: 'Capture Filters (BPF) vs. Display Filters & Legal/Technical Sniffing Setup',
        },
        paragraphs: [
          {
            de: 'Auf einem modernen Switch siehst du an deinem eigenen Port per Design nur deinen eigenen Unicast-Verkehr sowie Broadcasts/Multicasts — der Switch isoliert fremde Gespräche gezielt. Um Datenverkehr eines anderen Servers oder Telefons mitzuschneiden, brauchst du entweder einen Switch-Port-Mirror (SPAN / RSPAN) oder einen physischen Network TAP. Rechtlicher Pflichthinweis im Betrieb: Mitschnitte mit personenbezogenem Netzwerkverkehr berühren DSGVO und Betriebsverfassungsgesetz (Betriebsrat/DSB einbeziehen, nur zweckgebunden bei Störungsanalyse!).',
            en: 'Switched networks isolate unicast traffic per port. To capture another host’s traffic, configure a switch mirror port (SPAN) or hardware TAP — and observe privacy/GDPR compliance in corporate environments.',
          },
          {
            de: 'Wireshark unterscheidet strikt zwischen zwei Filtersprachen: Capture-Filter (libpcap / BPF-Syntax wie „host 10.0.1.5 and tcp port 443“) verwerfen unerwünschte Pakete bereits VOR dem Speichern (wichtig bei 10G-Links gegen volle Platten). Display-Filter (Wireshark-Syntax wie „tls.handshake.type == 1 && ip.addr == 10.0.1.5“) blenden dagegen in einer bereits geladenen PCAP-Datei gezielt Pakete ein oder aus, ohne Daten zu löschen.',
            en: 'Capture filters (BPF syntax: "host 10.0.1.5 and port 443") filter before writing to disk; Display filters ("tcp.analysis.retransmission || dns.flags.rcode != 0") dynamically slice already captured PCAPs.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Wireshark Display-Filter für schnelle Fehler- und Sicherheitsanalyse',
            en: 'Essential Wireshark Display Filters for Diagnostics',
          },
          headers: [
            { de: 'Display-Filter', en: 'Display Filter' },
            { de: 'Was wird sichtbar?', en: 'What It Reveals' },
          ],
          rows: [
            [{ de: 'tcp.analysis.retransmission || tcp.analysis.dup_ack', en: 'tcp.analysis.retransmission' }, { de: 'Paketverluste, defekte Kabel, überlastete Links (Duplex-Mismatch!)', en: 'Packet loss, failing links, congestion' }],
            [{ de: 'tcp.flags.syn == 1 && tcp.flags.ack == 0', en: 'tcp.flags.syn == 1 && tcp.flags.ack == 0' }, { de: 'Alle neuen TCP-Verbindungsversuche (auch Port-Scans / SYN-Floods!)', en: 'New TCP connection attempts (and SYN scans)' }],
            [{ de: 'tcp.flags.reset == 1', en: 'tcp.flags.reset == 1' }, { de: 'Harte Verbindungsabbrüche (geschlossener Port / Firewall-Reject)', en: 'Hard resets (closed port / firewall reject)' }],
            [{ de: 'dns.flags.rcode != 0', en: 'dns.flags.rcode != 0' }, { de: 'Fehlgeschlagene DNS-Auflösungen (NXDOMAIN = 3, SERVFAIL = 2)', en: 'Failed DNS lookups (NXDOMAIN / SERVFAIL)' }],
            [{ de: 'tls.handshake.extensions_server_name', en: 'tls.handshake.extensions_server_name' }, { de: 'Angesteuerte HTTPS-Ziel-Domains via SNI (trotz Verschlüsselung!)', en: 'Requested HTTPS domains via SNI' }],
          ],
        },
      },
      {
        heading: {
          de: 'Headless-Diagnose auf Linux-Servern mit tcpdump & „Follow TCP Stream“',
          en: 'Headless Server Captures with tcpdump & Follow TCP Stream',
        },
        paragraphs: [
          {
            de: 'Auf Linux-Servern ohne grafische Oberfläche erstellst du Paketmitschnitte per „tcpdump“ im PCAP-Format (-w datei.pcap) und analysierst die Datei anschließend komfortabel lokal in Wireshark (inklusive „Follow → TCP Stream“, Expert Information und IO-Graphen zur Latenzmessung).',
            en: 'On headless Linux servers, capture raw traffic with tcpdump (-w capture.pcap) and inspect it locally in Wireshark using Follow TCP Stream, Expert Info, and I/O Graphs.',
          },
        ],
        formulaOrCommand:
          'sudo tcpdump -i eth0 -s 0 -w /tmp/incident.pcap "host 192.168.50.10 and (port 53 or port 443)"',
      },
    ],
    references: [
      {
        title: { de: 'Wireshark — Netzwerkanalyse & Paketmitschnitt', en: 'Wireshark Overview' },
        url: 'https://de.wikipedia.org/wiki/Wireshark',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Offizielle Wireshark Display-Filter-Referenz', en: 'Wireshark Display Filter Reference' },
        url: 'https://www.wireshark.org/docs/dfref/',
        source: 'Wireshark.org',
      },
    ],
  },

  les_exp_voip_sip_poe: {
    extraReadingSections: [
      {
        heading: {
          de: 'SIP-Signalisierung vs. RTP-Medienstrom & Qualitätskennzahlen (Latenz, Jitter, MOS)',
          en: 'SIP Signaling vs. RTP Media Streams & Voice Quality Metrics (Latency, Jitter, MOS)',
        },
        paragraphs: [
          {
            de: 'Voice over IP trennt strikt zwischen Verbindungssteuerung (Signalisierung) und Sprachübertragung (Medienstrom): SIP (Session Initiation Protocol, RFC 3261, UDP/TCP 5060 bzw. verschlüsselt SIPS/TLS 5061) baut das Gespräch mit HTTP-ähnlichen Nachrichten auf (INVITE → 100 Trying → 180 Ringing → 200 OK → ACK, Beenden per BYE) und verhandelt über SDP (Session Description Protocol) Codecs (z. B. G.711 mit 64 kbit/s unkomprimiert, G.722 HD-Voice, Opus) sowie UDP-Ports.',
            en: 'VoIP separates call control from audio transport: SIP (ports 5060/5061) sets up sessions (INVITE → 180 Ringing → 200 OK → ACK → BYE) and negotiates codecs (G.711, G.722, Opus) via SDP.',
          },
          {
            de: 'Die eigentliche Sprache fließt anschließend direkt zwischen den Endgeräten (oder über den SBC) per RTP (Real-Time Transport Protocol) bzw. verschlüsselt SRTP über UDP (meist hohe dynamische Ports wie 10000–20000). Da Sprachpakete in Echtzeit eintreffen müssen, gibt es keine TCP-Wiederholungen! Für gute Sprachqualität (ITU-T G.114) gelten harte Grenzen: Einweg-Latenz < 150 ms, Jitter (Laufzeitschwankung) < 30 ms und Paketverlust < 1 %. Deshalb markiert man VoIP-Verkehr im eigenen Voice-VLAN per QoS / DiffServ (DSCP EF = 46 für RTP, CS3/AF31 für SIP) für bevorzugte Warteschlangen-Abarbeitung (Priority Queuing).',
            en: 'Audio then streams over UDP via RTP/SRTP with no TCP retransmits. Voice quality requires one-way latency < 150 ms, jitter < 30 ms, and packet loss < 1% — guaranteed via dedicated Voice VLANs and DiffServ QoS (DSCP EF 46 for RTP, CS3 for SIP).',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Power-over-Ethernet-Standards (IEEE 802.3af / at / bt) — Leistungsbudget-Rechnung!',
            en: 'Power over Ethernet Standards (IEEE 802.3af / at / bt)',
          },
          headers: [
            { de: 'IEEE-Standard', en: 'IEEE Standard' },
            { de: 'Name / Typ', en: 'Common Name' },
            { de: 'PSE-Abgabe (Switch)', en: 'PSE Output (Switch)' },
            { de: 'PD-Nutzleistung (Endgerät)', en: 'PD Usable Power' },
            { de: 'Typische Endgeräte', en: 'Typical Devices' },
          ],
          rows: [
            [{ de: '802.3af (Typ 1)', en: '802.3af' }, { de: 'PoE', en: 'PoE' }, { de: '15,4 W', en: '15.4 W' }, { de: '12,95 W', en: '12.95 W' }, { de: 'IP-Telefon, einfache IP-Kamera', en: 'VoIP desk phone, basic camera' }],
            [{ de: '802.3at (Typ 2)', en: '802.3at' }, { de: 'PoE+', en: 'PoE+' }, { de: '30,0 W', en: '30.0 W' }, { de: '25,5 W', en: '25.5 W' }, { de: 'Wi-Fi 6 Access Point, PTZ-Kamera', en: 'Wi-Fi 6 AP, PTZ camera' }],
            [{ de: '802.3bt (Typ 3)', en: '802.3bt Type 3' }, { de: 'PoE++ (4PPoE)', en: 'PoE++ (60 W)' }, { de: '60,0 W', en: '60.0 W' }, { de: '51,0 W', en: '51.0 W' }, { de: 'Wi-Fi 6E/7 AP, Videokonferenz-System', en: 'Wi-Fi 6E/7 AP, video conferencing' }],
            [{ de: '802.3bt (Typ 4)', en: '802.3bt Type 4' }, { de: 'PoE++ (4PPoE)', en: 'PoE++ (90 W)' }, { de: '90–100 W', en: '90–100 W' }, { de: '71,3 W', en: '71.3 W' }, { de: 'Thin Client, PoE-LED-Beleuchtung, POS', en: 'Thin client, smart LED, POS' }],
          ],
        },
      },
      {
        heading: {
          de: 'PoE-Leistungsbudget-Berechnung & LLDP-MED in der IHK-Prüfung',
          en: 'PoE Power Budget Calculations & LLDP-MED in IHK Exams',
        },
        paragraphs: [
          {
            de: 'Achte bei PoE-Switch-Planungsaufgaben auf die Verlustleistung im 100-Meter-Kupferkabel (z. B. liefert der Switch 30 W, am Gerät kommen 25,5 W an) UND das gesamte PoE-Budget des Switches! Ein 24-Port-PoE+-Switch mit 370 W Gesamtbudget kann NICHT alle 24 Ports gleichzeitig mit vollen 30 W (= 720 W!) versorgen. Über LLDP-MED handeln Switch und IP-Telefon automatisch das passende Voice-VLAN und den realen Strombedarf (in 0,1-W-Schritten) aus.',
            en: 'Always budget PoE from the PSE (switch) side and verify total switch PoE wattage (a 24-port PoE+ switch with 370 W budget cannot drive 24×30 W = 720 W simultaneously). LLDP-MED dynamically negotiates Voice VLAN and fine-grained wattage.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Session Initiation Protocol (SIP) & VoIP-Grundlagen', en: 'SIP & VoIP' },
        url: 'https://de.wikipedia.org/wiki/Session_Initiation_Protocol',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Power over Ethernet (IEEE 802.3af / at / bt)', en: 'Power over Ethernet' },
        url: 'https://de.wikipedia.org/wiki/Power_over_Ethernet',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_exp_san_ups_datacenter: {
    extraReadingSections: [
      {
        heading: {
          de: 'Storage-Architekturen (DAS, NAS, SAN), MPIO & Out-of-Band-Management (IPMI/iLO)',
          en: 'Storage Architectures (DAS, NAS, SAN), MPIO & Out-of-Band Management (IPMI/iLO)',
        },
        paragraphs: [
          {
            de: 'Im Rechenzentrum unterscheidet man drei Speicher-Paradigmen: DAS (Direct Attached Storage — interne Platten direkt im Server), NAS (Network Attached Storage — dateibasierter Zugriff über SMB/NFS; das NAS verwaltet das Dateisystem selbst) und SAN (Storage Area Network — blockbasierter Hochleistungs-Speicher über Fibre Channel oder iSCSI/NVMe-oF; der Server bindet LUNs wie lokale Roh-Festplatten ein und legt sein eigenes Dateisystem VMFS/NTFS/ext4 darauf an).',
            en: 'Data centers differentiate DAS (direct local disks), NAS (file-level SMB/NFS shares managed by the NAS), and SAN (block-level LUNs over Fibre Channel or iSCSI/NVMe-oF formatted by the host OS/hypervisor).',
          },
          {
            de: 'Redundante SAN-Anbindung nutzt zwingend zwei physisch getrennte Fabrics (Switch A + Switch B) mit Multipath I/O (MPIO) für Lastverteilung und unterbrechungsfreies Failover. Für die Fernwartung abgestürzter oder ausgeschalteter Server (BIOS-Update, Remote-KVM, Hard-Reset) besitzt jeder Enterprise-Server einen eigenen Out-of-Band-Management-Controller (HPE iLO, Dell iDRAC, IPMI/Redfish) in einem strikt abgeschotteten Management-VLAN!',
            en: 'Redundant SANs use dual independent fabrics with Multipath I/O (MPIO). Dedicated out-of-band BMCs (iLO, iDRAC, IPMI/Redfish) live in an isolated Management VLAN for remote power control, BIOS, and virtual KVM even when the OS is dead.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'USV-Klassen nach IEC 62040-3 (VFD / VI / VFI) im Vergleich',
            en: 'UPS Topologies per IEC 62040-3 (VFD / VI / VFI)',
          },
          headers: [
            { de: 'Klasse', en: 'Class' },
            { de: 'Typ / Prinzip', en: 'Topology' },
            { de: 'Umschaltzeit', en: 'Transfer Time' },
            { de: 'Schutzumfang & Einsatz', en: 'Protection & Use Case' },
          ],
          rows: [
            [{ de: 'VFD (Klasse 3)', en: 'VFD (Offline)' }, { de: 'Offline / Standby', en: 'Offline / Standby' }, { de: '4–10 ms', en: '4–10 ms' }, { de: 'Nur Stromausfall & grobe Spannungsspitzen — Einzel-PC, Kasse', en: 'Outages only — desktop PC, POS' }],
            [{ de: 'VI (Klasse 2)', en: 'VI (Line-Interactive)' }, { de: 'Line-Interactive (AVR)', en: 'Line-Interactive' }, { de: '2–4 ms', en: '2–4 ms' }, { de: 'Zusätzlich automatische Spannungsregelung (Unter-/Überspannung) — KMU-Server, NAS', en: 'Adds AVR voltage regulation — SMB server, NAS' }],
            [{ de: 'VFI (Klasse 1)', en: 'VFI (Online)' }, { de: 'Online / Doppelwandler (AC→DC→AC)', en: 'Double-Conversion Online' }, { de: '0 ms (unterbrechungsfrei!)', en: '0 ms (zero transfer!)' }, { de: 'Vollständige Entkopplung von Frequenz & Netzstörungen — Rechenzentrum, Core-SAN', en: 'Complete isolation from all grid faults — data centers' }],
          ],
        },
      },
      {
        heading: {
          de: 'USV-Dimensionierung, A/B-Strompfade, Brandfrüherkennung & Zutrittsschutz',
          en: 'UPS Sizing, A/B Power Feeds, Fire Suppression & Physical Security',
        },
        paragraphs: [
          {
            de: 'Professionelle Serverracks nutzen redundante Netzteile an zwei getrennten Strompfaden (Feed A über USV-Strang A, Feed B über USV-Strang B bzw. Netzersatzanlage/Dieselgenerator). Achte bei der USV-Auslegung: Eine USV ist selten für stundenlangen Betrieb gedacht, sondern überbrückt entweder die Anlaufzeit des Dieselgenerators (~15–60 s) oder garantiert das geordnete, automatische Herunterfahren aller VMs und Datenbanken (z. B. 15–30 Min. Autonomiezeit via NUT/PowerChute). Rechenzentren schützen sich zudem durch Rauchansaugsysteme (RAS) und rückstandsfreie Gaslöschanlagen (Stickstoff/Argon/Novec 1230 — niemals Sprinklerwasser auf laufende 400-V-Racks!).',
            en: 'Enterprise racks split dual PSUs across A/B UPS feeds. UPS runtime bridges either generator cutover or graceful OS shutdown via NUT. Data centers rely on aspirating smoke detection and clean-agent gas suppression rather than water.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Unterbrechungsfreie Stromversorgung (USV — VFD, VI, VFI)', en: 'UPS Topologies (IEC 62040-3)' },
        url: 'https://de.wikipedia.org/wiki/Unterbrechungsfreie_Stromversorgung',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Storage Area Network (SAN) vs. NAS & Fibre Channel', en: 'Storage Area Network' },
        url: 'https://de.wikipedia.org/wiki/Storage_Area_Network',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_exp_bash_scripting: {
    extraReadingSections: [
      {
        heading: {
          de: 'Robuster Bash „Strict Mode“, Quoting-Regeln & sichere Parameterverarbeitung',
          en: 'Defensive Bash Strict Mode, Quoting Rules & Parameter Handling',
        },
        paragraphs: [
          {
            de: 'Ein gefährlicher Klassiker in Admin-Skripten: „rm -rf $BACKUP_DIR/*“ — ist $BACKUP_DIR versehentlich leer, führt die Shell „rm -rf /*“ aus und löscht den gesamten Server! Produktionsreife Bash-Skripte beginnen deshalb immer mit dem Shebang „#!/usr/bin/env bash“ gefolgt vom Strict Mode „set -euo pipefail“: -e bricht bei jedem Befehl mit Exit-Code ≠ 0 sofort ab, -u verbietet undefinierte Variablen und -o pipefail meldet Fehler auch mitten in einer Pipe-Kette (statt nur den Exit-Code des letzten Kommandos zu prüfen).',
            en: 'Production Bash scripts start with "#!/usr/bin/env bash" and "set -euo pipefail": -e exits on command errors, -u rejects unset variables (preventing catastrophic empty-var paths), and -o pipefail propagates failures inside pipes.',
          },
          {
            de: 'Ebenso entscheidend ist der Quoting-Unterschied: Doppelte Anführungszeichen ("$var") schützen vor Worttrennung bei Leerzeichen in Dateinamen, lösen Variablen aber auf; einfache Anführungszeichen (\'$var\') behandeln den Text komplett wörtlich ohne Expansion. Moderne Skripte nutzen zudem „[[ ... ]]“ statt „[ ... ]“ (sicherer bei leeren Strings und unterstützt Regex =~) und „$(cmd)“ statt veralteter Backticks.',
            en: 'Double quotes ("$var") prevent word splitting while expanding variables; single quotes (\'$var\') preserve literal strings. Prefer [[ ... ]] tests and $(cmd) command substitution.',
          },
        ],
        formulaOrCommand:
          '#!/usr/bin/env bash\nset -euo pipefail\n\nBACKUP_DIR="${1:?Fehler: Zielverzeichnis angeben!}"\nTIMESTAMP="$(date +%Y-%m-%d_%H%M)"\n\nif [[ ! -d "$BACKUP_DIR" ]]; then\n  mkdir -p "$BACKUP_DIR"\nfi\n\nfor svc in nginx postgresql; do\n  systemctl is-active --quiet "$svc" || echo "[WARN] $svc inaktiv!" >&2\ndone',
        comparisonTable: {
          caption: {
            de: 'Wichtige Bash-Testoperatoren & Spezialvariablen',
            en: 'Key Bash Test Operators & Special Variables',
          },
          headers: [
            { de: 'Syntax', en: 'Syntax' },
            { de: 'Bedeutung', en: 'Meaning' },
            { de: 'Beispiel', en: 'Example' },
          ],
          rows: [
            [{ de: '-f / -d / -r / -x', en: 'File tests' }, { de: 'Prüft reguläre Datei / Verzeichnis / lesbar / ausführbar', en: 'Checks file / dir / readable / executable' }, { de: '[[ -f /etc/hosts ]]', en: '[[ -f /etc/hosts ]]' }],
            [{ de: '-eq -ne -gt -lt', en: 'Numeric compare' }, { de: 'Ganzzahl-Vergleiche (Strings mit == / !=)', en: 'Integer comparisons (strings use == / !=)' }, { de: '[[ "$count" -gt 10 ]]', en: '[[ "$count" -gt 10 ]]' }],
            [{ de: '$0, $1..$9, $#, "$@"', en: 'Positional params' }, { de: 'Skriptname, Argumente, Anzahl, alle Args sauber gequotet', en: 'Script name, args, count, safely quoted all args' }, { de: 'for f in "$@"; do ...; done', en: 'for f in "$@"; do ...; done' }],
            [{ de: '$?  |  trap', en: '$? | trap' }, { de: 'Exit-Code letzter Befehl | Aufräum-Handler bei EXIT/INT', en: 'Last exit code | cleanup hook on EXIT/INT' }, { de: 'trap \'rm -f "$TMP"\' EXIT', en: 'trap \'rm -f "$TMP"\' EXIT' }],
          ],
        },
      },
      {
        heading: {
          de: 'Debugging (bash -x), ShellCheck & idempotente Cron-Skripte',
          en: 'Debugging (bash -x), ShellCheck & Idempotent Cron Scripts',
        },
        paragraphs: [
          {
            de: 'Mit „bash -n skript.sh“ prüfst du die reine Syntax ohne Ausführung; „bash -x skript.sh“ gibt jeden expandierten Befehl vor der Ausführung zur Fehlersuche aus. Profi-Tipp: Prüfe jedes neue Skript mit dem statischen Linter „shellcheck“, und nutze „flock“ in Cron-Jobs, damit ein langsam laufendes Backup-Skript niemals zweimal parallel startet.',
            en: 'Validate syntax with "bash -n", trace execution with "bash -x", lint with ShellCheck, and wrap scheduled scripts in "flock" to prevent overlapping cron runs.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Shellskript — Aufbau, Shebang & Kontrollstrukturen', en: 'Shell Scripting' },
        url: 'https://de.wikipedia.org/wiki/Shellskript',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'GNU Bash Reference Manual', en: 'GNU Bash Reference Manual' },
        url: 'https://www.gnu.org/software/bash/manual/bash.html',
        source: 'GNU.org',
      },
    ],
  },

  les_exp_windows_enterprise: {
    extraReadingSections: [
      {
        heading: {
          de: 'Die 5 FSMO-Rollen im Active Directory & DNS-SRV-Integration',
          en: 'The 5 Active Directory FSMO Roles & AD-Integrated DNS',
        },
        paragraphs: [
          {
            de: 'Obwohl Active Directory Multi-Master-Replikation beherrscht, würden bestimmte Konflikte (z. B. gleichzeitige Änderung der Datenbank-Struktur oder doppelte SID-Blöcke) das Verzeichnis beschädigen. Deshalb existieren genau fünf Flexible Single Master Operations (FSMO) Rollen: Zwei davon gibt es einmal pro Gesamtstruktur (Forest: Schema Master & Domain Naming Master) und drei einmal pro Domäne (PDC Emulator, RID Master, Infrastructure Master).',
            en: 'To avoid irreconcilable multi-master conflicts, AD assigns five single-master FSMO roles: two Forest-wide (Schema Master, Domain Naming Master) and three per Domain (PDC Emulator, RID Master, Infrastructure Master).',
          },
          {
            de: 'Besonders betriebskritisch ist der PDC Emulator: Er ist oberste Zeitquelle (NTP) für die Domäne, verarbeitet Kennwortänderungen bevorzugt, übernimmt Kontosperrungen und bearbeitet GPO-Änderungen. Über „netdom query fsmo“ prüft man in Sekunden, welcher DC welche Rolle trägt; bei geplanter Wartung verschiebt man Rollen sauber per Transfer (PowerShell Move-ADDirectoryServerOperationMasterRole) — nur bei Totalverlust erzwingt man ein Seize.',
            en: 'The PDC Emulator is the most operationally critical role (authoritative NTP clock, password updates, lockouts, GPO edits). Audit roles with "netdom query fsmo" and gracefully transfer before DC retirement.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Enterprise-Client- & Patch-Management (WDS/MDT vs. Intune/Autopilot, WSUS)',
            en: 'Enterprise Endpoint & Patch Management',
          },
          headers: [
            { de: 'System', en: 'System' },
            { de: 'Architektur', en: 'Architecture' },
            { de: 'Kernfunktion im Unternehmen', en: 'Enterprise Role' },
          ],
          rows: [
            [{ de: 'WDS + MDT / ConfigMgr', en: 'WDS + MDT / MECM' }, { de: 'On-Premises PXE-Boot (DHCP Opt. 66/67)', en: 'On-Prem PXE Boot' }, { de: 'Automatisiertes OS-Imaging (WIM) im Firmen-LAN', en: 'Automated bare-metal OS imaging over LAN' }],
            [{ de: 'Windows Autopilot + Intune', en: 'Autopilot + Intune' }, { de: 'Cloud-MDM (Entra ID)', en: 'Cloud MDM (Entra ID)' }, { de: 'Zero-Touch-Rollout direkt vom Händler ins Homeoffice', en: 'Zero-touch provisioning straight to remote workers' }],
            [{ de: 'WSUS / Windows Update for Business', en: 'WSUS / WUfB' }, { de: 'Zentrale Freigabe-Ringe (Test → Pilot → Prod)', en: 'Phased Update Rings' }, { de: 'Kontrollierte Patch-Verteilung & Bandbreitenschonung', en: 'Staged patch validation & bandwidth savings' }],
            [{ de: 'AD-integriertes DNS', en: 'AD-Integrated DNS' }, { de: 'Replikation über AD-Datenbank + sichere dynamische Updates', en: 'AD-replicated secure dynamic DNS' }, { de: 'Hosting der _msdcs / _ldap / _kerberos SRV-Records', en: 'Hosts critical _ldap / _kerberos SRV records' }],
          ],
        },
      },
      {
        heading: {
          de: 'AD-Replikation, Standorte (Sites & Subnets) & Tiering-Sicherheitsmodell',
          en: 'AD Replication, Sites & Subnets & Admin Tiering Model',
        },
        paragraphs: [
          {
            de: 'In verteilten Unternehmen pflegt man in „Active Directory-Standorte und -Dienste“ alle Niederlassungen und ihre IP-Subnetze, damit sich Clients stets am lokalen Domain Controller anmelden statt über teure WAN-Leitungen. Zur Abwehr von Pass-the-Hash- und Kerberoasting-Angriffen trennt das Microsoft-Tiering-Modell strikt zwischen Tier 0 (Domain Controller, PKI, Identity — Domänen-Admins melden sich NIEMALS auf normalen Arbeitsplatz-PCs an!), Tier 1 (Server/Apps) und Tier 2 (Workstations).',
            en: 'Configuring AD Sites & Subnets keeps client logons local rather than traversing WAN links. The Admin Tiering Model protects against credential theft by forbidding Tier-0 Domain Admins from ever logging onto Tier-2 workstations.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Flexible Single Master Operations (FSMO) im Active Directory', en: 'FSMO Roles' },
        url: 'https://de.wikipedia.org/wiki/Flexible_Single_Master_Operations',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Windows Server Update Services (WSUS) & Windows Deployment Services', en: 'WSUS Overview' },
        url: 'https://de.wikipedia.org/wiki/Windows_Server_Update_Services',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Microsoft Learn: Windows Autopilot & Intune Übersicht', en: 'Microsoft Learn: Autopilot' },
        url: 'https://learn.microsoft.com/de-de/autopilot/overview',
        source: 'Microsoft Learn',
      },
    ],
  },

  les_exp_attacks_defense: {
    extraReadingSections: [
      {
        heading: {
          de: 'OWASP Top 10 & Netzwerkangriffe: Wirkungsweise + präzise Gegenmaßnahmen',
          en: 'OWASP Top 10 & Network Attacks: Mechanics + Exact Defenses',
        },
        paragraphs: [
          {
            de: 'Effektive IT-Sicherheit erfordert das Verständnis beider Perspektiven: Wie dringt ein Angreifer ein (MITRE ATT&CK / Cyber Kill Chain), und welche technische Maßnahme schließt die Ursache — nicht nur das Symptom? Bei Webanwendungen dominieren nach OWASP Top 10 fehlerhafte Zugriffskontrollen (Broken Access Control), SQL-Injection (SQLi: Einschleusen von SQL-Befehlen über unsichere String-Verkettung) und Cross-Site Scripting (XSS: Einschleusen von JavaScript in Browser anderer Nutzer zum Session-Diebstahl).',
            en: 'Effective defense pairs attacker mechanics (MITRE ATT&CK) with root-cause mitigations. On the web, OWASP Top 10 highlights Broken Access Control, SQL Injection (concatenated queries), and Cross-Site Scripting (unsanitized HTML output).',
          },
          {
            de: 'Auf Netzwerkebene zielen Man-in-the-Middle-Angriffe wie ARP-Spoofing (gefälschte ARP-Replies lenken LAN-Verkehr über den Angreifer-PC) auf ungeschützte Layer-2-Switches; hier wirken Dynamic ARP Inspection (DAI), DHCP Snooping und durchgehende TLS-Verschlüsselung. Bei Ransomware schützt nur Defense-in-Depth: MFA, Patch-Management, Least Privilege, EDR/SIEM-Erkennung, Netzwerksegmentierung und unveränderliche Offline-Backups (3-2-1-1-0).',
            en: 'At Layer 2, ARP Spoofing is thwarted by Dynamic ARP Inspection (DAI), DHCP Snooping, and ubiquitous TLS. Ransomware requires Defense-in-Depth: MFA, patching, least privilege, EDR/SIEM, segmentation, and immutable 3-2-1-1-0 backups.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Angriffsvektoren & primäre Schutzmaßnahmen (IHK-Sicherheitstabelle)',
            en: 'Attack Vectors & Primary Technical Defenses',
          },
          headers: [
            { de: 'Angriff', en: 'Attack' },
            { de: 'Ursache / Mechanismus', en: 'Mechanism' },
            { de: 'Wirksamste Gegenmaßnahme', en: 'Primary Countermeasure' },
          ],
          rows: [
            [{ de: 'SQL-Injection (SQLi)', en: 'SQL Injection' }, { de: 'Benutzereingabe direkt in SQL-String konkateniert', en: 'User input concatenated into SQL' }, { de: 'Prepared Statements (parametrisierte Abfragen) + Minimalrechte DB-User', en: 'Prepared Statements + least-privilege DB user' }],
            [{ de: 'Cross-Site Scripting (XSS)', en: 'XSS' }, { de: 'Unmaskiertes HTML/JS in Browser-Ausgabe', en: 'Unescaped HTML/JS rendered in browser' }, { de: 'Kontextgerechtes Output-Encoding, HttpOnly-Cookies, Content-Security-Policy (CSP)', en: 'Output escaping, HttpOnly cookies, CSP' }],
            [{ de: 'CSRF', en: 'CSRF' }, { de: 'Browser sendet Session-Cookie bei Fremd-Request mit', en: 'Browser attaches cookies on cross-site request' }, { de: 'Anti-CSRF-Tokens + Cookie SameSite=Lax/Strict', en: 'CSRF tokens + SameSite=Lax/Strict cookies' }],
            [{ de: 'ARP-Spoofing / MitM', en: 'ARP Spoofing' }, { de: 'Gefälschte ARP-Antworten im lokalen LAN', en: 'Forged ARP replies in LAN' }, { de: 'Switch Dynamic ARP Inspection (DAI) + DHCP Snooping + TLS', en: 'Switch DAI + DHCP Snooping + TLS' }],
            [{ de: 'Phishing & Credential Stuffing', en: 'Phishing / Stuffing' }, { de: 'Erschlichene oder geleakte Zugangsdaten', en: 'Stolen or reused credentials' }, { de: 'Phishing-resistente MFA (FIDO2 / WebAuthn), Passwortmanager, DMARC', en: 'Phishing-resistant MFA (FIDO2/WebAuthn) & DMARC' }],
          ],
        },
      },
      {
        heading: {
          de: 'Incident-Response-Prozess (NIST SP 800-61 / BSI) bei einem Sicherheitsvorfall',
          en: 'Incident Response Lifecycle (NIST / BSI) During a Breach',
        },
        paragraphs: [
          {
            de: 'Tritt ein Ransomware- oder Einbruchsfall ein, gilt der strukturierte Incident-Response-Zyklus: (1) Vorbereitung (Notfallhandbuch offline gedruckt!), (2) Erkennung & Analyse (SIEM/Logs, Ausmaß bestimmen), (3) Eindämmung / Containment (befallene Hosts sofort vom Netzwerk trennen — NICHT ausschalten, damit flüchtige Forensik-Daten im RAM erhalten bleiben!), (4) Beseitigung & Wiederherstellung (saubere Neuinstallation + Restore aus geprüftem Offline-Backup + Passwort-Reset inkl. doppeltem KRBTGT-Reset im AD) und (5) Nachbereitung (Lessons Learned + ggf. 72-Stunden-DSGVO-Meldung).',
            en: 'Structured Incident Response follows Preparation → Detection & Analysis → Containment (isolate from network without powering off to preserve RAM forensics) → Eradication & Recovery (clean rebuild from verified immutable backups + credential resets) → Post-Incident Lessons Learned & 72h GDPR notification.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'OWASP Top 10 — Kritische Web-Sicherheitsrisiken', en: 'OWASP Top 10' },
        url: 'https://owasp.org/www-project-top-ten/',
        source: 'OWASP',
      },
      {
        title: { de: 'SQL-Injection & Cross-Site-Scripting (XSS)', en: 'SQL Injection & XSS' },
        url: 'https://de.wikipedia.org/wiki/SQL-Injection',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'ARP-Spoofing & Man-in-the-Middle-Angriff', en: 'ARP Spoofing' },
        url: 'https://de.wikipedia.org/wiki/ARP-Spoofing',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_web_php_backend: {
    extraReadingSections: [
      {
        heading: {
          de: 'HTTP Request-Response-Zyklus, Sessions vs. Cookies & sicheres PDO-Handling',
          en: 'HTTP Request-Response Lifecycle, Sessions vs. Cookies & Secure PDO',
        },
        paragraphs: [
          {
            de: 'PHP läuft ausschließlich auf dem Server (hinter Nginx/PHP-FPM oder Apache): Der Browser empfängt niemals den PHP-Quelltext, sondern nur das generierte HTML oder JSON. Da HTTP von Natur aus zustandslos (stateless) ist, verknüpfen PHP-Sessions zusammengehörige Anfragen: Der Server erzeugt eine zufällige Session-ID (PHPSESSID), sendet sie als Cookie (mit Flags Secure, HttpOnly und SameSite=Lax!) an den Browser und speichert die eigentlichen Benutzerdaten ($_SESSION[\'user_id\']) sicher serverseitig.',
            en: 'PHP executes strictly server-side (via PHP-FPM/Apache), returning only HTML or JSON. Because HTTP is stateless, PHP Sessions link requests via a random Session ID cookie (configured Secure, HttpOnly, SameSite=Lax) while keeping user state server-side.',
          },
          {
            de: 'Drei goldene Sicherheitsregeln gehören in jedes PHP-Backend: (1) Datenbankabfragen ausschließlich per PDO Prepared Statements („$stmt = $pdo->prepare(...); $stmt->execute([...]);“ — trennt SQL-Struktur strikt von Nutzdaten gegen SQLi!), (2) Passwörter niemals selbst hashen, sondern stets mit „password_hash($pw, PASSWORD_DEFAULT)“ (bcrypt/Argon2id + automatischer Salt) speichern und mit „password_verify()“ prüfen, (3) jede HTML-Ausgabe von Benutzerdaten mit „htmlspecialchars($str, ENT_QUOTES, \'UTF-8\')“ gegen XSS maskieren.',
            en: 'Three non-negotiable PHP security rules: (1) PDO Prepared Statements for every DB query, (2) password_hash()/password_verify() instead of custom hashing, and (3) htmlspecialchars(..., ENT_QUOTES, "UTF-8") on all dynamic HTML output.',
          },
        ],
        formulaOrCommand:
          '<?php\n$stmt = $pdo->prepare("SELECT id, hash FROM users WHERE email = :email");\n$stmt->execute(["email" => $_POST["email"] ?? ""]);\n$user = $stmt->fetch(PDO::FETCH_ASSOC);\n\nif ($user && password_verify($_POST["password"] ?? "", $user["hash"])) {\n    session_regenerate_id(true); // Schutz gegen Session Fixation!\n    $_SESSION["uid"] = $user["id"];\n}',
        comparisonTable: {
          caption: {
            de: 'HTTP GET vs. POST & PHP-Sicherheitsbausteine',
            en: 'HTTP GET vs. POST & PHP Security Primitives',
          },
          headers: [
            { de: 'Konzept', en: 'Concept' },
            { de: 'Eigenschaft / Funktion', en: 'Behavior / Function' },
            { de: 'Sicherheits-Regel', en: 'Security Rule' },
          ],
          rows: [
            [{ de: 'GET ($_GET)', en: 'GET' }, { de: 'Parameter sichtbar in URL (?id=42), bookmarkbar, idempotent', en: 'Query params in URL, safe & idempotent' }, { de: 'Niemals für Passwörter oder löschende Aktionen nutzen!', en: 'Never use for secrets or state-changing deletes!' }],
            [{ de: 'POST ($_POST)', en: 'POST' }, { de: 'Daten im HTTP-Request-Body, kein URL-Längenlimit', en: 'Payload in HTTP body' }, { de: 'Immer über HTTPS + CSRF-Token absichern', en: 'Always protect with HTTPS + CSRF token' }],
            [{ de: 'PDO Prepared Statements', en: 'PDO Prepared' }, { de: 'Platzhalter (? oder :name) separat gebunden', en: 'Placeholders bound separately from SQL' }, { de: 'Eliminiert SQL-Injection vollständig', en: 'Completely prevents SQL Injection' }],
            [{ de: 'session_regenerate_id(true)', en: 'session_regenerate_id' }, { de: 'Erneuert Session-ID beim Login', en: 'Rotates session ID on login' }, { de: 'Verhindert Session-Fixation-Angriffe', en: 'Prevents Session Fixation attacks' }],
          ],
        },
      },
      {
        heading: {
          de: 'Moderne PHP-8-Architektur: Typisierung, Composer & MVC-Trennung',
          en: 'Modern PHP 8 Architecture: Strict Typing, Composer & MVC',
        },
        paragraphs: [
          {
            de: 'Modernes PHP 8+ nutzt strikte Typdeklarationen („declare(strict_types=1);“), Composer als Paketmanager mit PSR-4-Autoloading und trennt über das MVC-Muster (Model-View-Controller) sauber zwischen Datenbanklogik, Geschäftslogik und HTML-Templates — statt unwartbarem Spaghetti-Code aus gemischtem SQL und HTML in einer Datei.',
            en: 'Modern PHP 8+ uses strict_types, Composer with PSR-4 autoloading, and MVC separation to keep data access, business logic, and HTML templates cleanly decoupled.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'PHP — Serverseitige Webentwicklung', en: 'PHP Overview' },
        url: 'https://de.wikipedia.org/wiki/PHP',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Offizielles PHP-Handbuch: PDO & Prepared Statements', en: 'PHP Manual: PDO Prepared Statements' },
        url: 'https://www.php.net/manual/de/pdo.prepared-statements.php',
        source: 'PHP.net',
      },
    ],
  },

  les_prog_java_oop: {
    extraReadingSections: [
      {
        heading: {
          de: 'Die 4 Säulen der OOP (Kapselung, Vererbung, Polymorphie, Abstraktion) & JVM',
          en: 'The 4 Pillars of OOP (Encapsulation, Inheritance, Polymorphism, Abstraction) & JVM',
        },
        paragraphs: [
          {
            de: 'Java wird nicht direkt in Maschinencode für eine bestimmte CPU kompiliert, sondern vom Compiler (javac) in plattformunabhängigen Bytecode (.class) übersetzt, den die Java Virtual Machine (JVM) via Just-in-Time-Compiler (JIT) auf Windows, Linux und macOS ausführt („Write Once, Run Anywhere“) — inklusive automatischer Speicherbereinigung (Garbage Collection).',
            en: 'Java compiles to platform-independent bytecode (.class) executed by the JVM with JIT optimization and automatic Garbage Collection ("Write Once, Run Anywhere").',
          },
          {
            de: 'Die objektorientierte Programmierung ruht auf vier Prüfungs-Säulen: (1) Kapselung (Attribute „private“, kontrollierter Zugriff mit Validierung über public Getter/Setter), (2) Vererbung („class Server extends Geraet“ — gemeinsame Basislogik wiederverwenden, super()-Aufruf), (3) Polymorphie (Vielgestaltigkeit: eine Liste „List<Geraet>“ ruft je nach echtem Laufzeittyp die überschriebene @Override-Methode von Server oder Switch auf — dynamische Bindung!) und (4) Abstraktion (Interfaces und abstrakte Klassen definieren klare Verträge ohne Implementierungsdetails).',
            en: 'OOP rests on Encapsulation (private fields + validated getters/setters), Inheritance (extends / super), Polymorphism (@Override dynamic dispatch via base/interface references), and Abstraction (interfaces and abstract classes).',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Abstrakte Klasse vs. Interface & Werte- vs. Referenzvergleich in Java',
            en: 'Abstract Class vs. Interface & Java Equality',
          },
          headers: [
            { de: 'Konstrukt', en: 'Construct' },
            { de: 'Merkmal', en: 'Trait' },
            { de: 'Wann einsetzen?', en: 'When to Use?' },
          ],
          rows: [
            [{ de: 'abstract class', en: 'Abstract Class' }, { de: 'Kann Zustand (Attribute), Konstruktoren & fertige Methoden enthalten; nur Einfachvererbung (extends)', en: 'May hold state, constructors, concrete methods; single inheritance' }, { de: 'Enge „ist-ein“-Hierarchie mit gemeinsamem Basiscode', en: 'Tight "is-a" family sharing core state/logic' }],
            [{ de: 'interface', en: 'Interface' }, { de: 'Reiner Fähigkeitsvertrag, Mehrfachimplementierung möglich (implements A, B)', en: 'Behavioral contract; multiple implementation allowed' }, { de: 'Lose Kopplung, Fähigkeiten (Comparable, BackupFaehig)', en: 'Loose coupling & cross-cutting capabilities' }],
            [{ de: '== vs. .equals()', en: '== vs. .equals()' }, { de: '== vergleicht bei Objekten Speicheradressen (Referenzen!), .equals() den Inhalt!', en: '== compares object references; .equals() compares content!' }, { de: 'Strings & Objekte IMMER mit .equals() vergleichen!', en: 'Always compare Strings/objects with .equals()!' }],
            [{ de: 'Checked vs. Unchecked Exceptions', en: 'Exceptions' }, { de: 'IOException muss deklariert/gefangen werden (try-catch-finally / try-with-resources)', en: 'Checked exceptions must be caught or thrown' }, { de: 'try-with-resources schließt Dateien/DB-Verbindungen automatisch', en: 'try-with-resources auto-closes files/sockets' }],
          ],
        },
      },
      {
        heading: {
          de: 'SOLID-Prinzipien & sauberes Exception-Handling in Java',
          en: 'SOLID Principles & Clean Exception Handling in Java',
        },
        paragraphs: [
          {
            de: 'Für wartbare Software helfen die SOLID-Prinzipien — allen voran das Single Responsibility Principle (jede Klasse hat genau eine klar umrissene Aufgabe) und Dependency Inversion (gegen Interfaces programmieren statt gegen starre Klassen). Ressourcen wie Dateien oder Datenbankverbindungen öffnet man in Java stets über „try (var br = Files.newBufferedReader(path)) { ... }“ (try-with-resources), damit sie auch bei Fehlern garantiert geschlossen werden.',
            en: 'Maintainable OOP applies SOLID (especially Single Responsibility and coding to interfaces) and uses try-with-resources to guarantee deterministic cleanup of files and DB connections.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Objektorientierte Programmierung (OOP) — Konzepte', en: 'Object-Oriented Programming' },
        url: 'https://de.wikipedia.org/wiki/Objektorientierte_Programmierung',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Java (Programmiersprache) & Java Virtual Machine', en: 'Java & JVM' },
        url: 'https://de.wikipedia.org/wiki/Java_(Programmiersprache)',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_db_sql_advanced: {
    extraReadingSections: [
      {
        heading: {
          de: 'B-Tree-Indizes, Ausführungspläne (EXPLAIN) & Performance-Optimierung',
          en: 'B-Tree Indexes, Query Plans (EXPLAIN) & Performance Tuning',
        },
        paragraphs: [
          {
            de: 'Ohne Index muss eine Datenbank bei „WHERE kunden_nr = 48120“ einen Full Table Scan durchführen und Millionen Zeilen sequenziell lesen — Zeitkomplexität O(n). Ein B-Tree-Index organisiert die Suchwerte in einem balancierten Suchbaum mit O(log n)-Zugriff (bei 10 Millionen Zeilen reichen 3–4 Seitenzugriffe!). Aber Indizes sind nicht kostenlos: Jeder zusätzliche Index belegt Speicherplatz und verlangsamt INSERT/UPDATE/DELETE, weil die Baumstruktur mitgepflegt werden muss. Mit „EXPLAIN ANALYZE“ prüfst du, ob ein Index wirklich greift (Index Scan vs. Seq Scan) — Funktionen um indizierte Spalten („WHERE YEAR(datum) = 2026“) machen Indizes oft unbrauchbar; besser sind Bereichsvergleiche („datum >= \'2026-01-01\' AND datum < \'2027-01-01\'“)!',
            en: 'Without indexes, queries trigger O(n) Full Table Scans; B-Tree indexes reduce lookup to O(log n) at the cost of extra disk space and write overhead. Verify index usage with EXPLAIN ANALYZE and keep predicates sargable (avoid wrapping indexed columns in functions).',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'SQL-Sprachfamilien (DDL, DML, DQL, DCL, TCL) & Isolationsstufen',
            en: 'SQL Sublanguages & Transaction Isolation Levels',
          },
          headers: [
            { de: 'Sprachfamilie', en: 'Sublanguage' },
            { de: 'Typische Befehle', en: 'Commands' },
            { de: 'Einsatzbereich', en: 'Purpose' },
          ],
          rows: [
            [{ de: 'DDL (Definition)', en: 'DDL' }, { de: 'CREATE, ALTER, DROP, TRUNCATE', en: 'CREATE, ALTER, DROP' }, { de: 'Tabellen, Spalten, Constraints, Indizes, Views definieren', en: 'Define schema objects, constraints, indexes, views' }],
            [{ de: 'DML (Manipulation)', en: 'DML' }, { de: 'INSERT, UPDATE, DELETE', en: 'INSERT, UPDATE, DELETE' }, { de: 'Datensätze anlegen, ändern, löschen (immer WHERE prüfen!)', en: 'Modify rows (always verify WHERE!)' }],
            [{ de: 'DQL (Query)', en: 'DQL' }, { de: 'SELECT, WITH (CTE), Window Functions', en: 'SELECT, CTEs, Window Functions' }, { de: 'Daten auswerten, aggregieren, verknüpfen', en: 'Query, join, and analyze data' }],
            [{ de: 'DCL (Control)', en: 'DCL' }, { de: 'GRANT, REVOKE', en: 'GRANT, REVOKE' }, { de: 'Benutzer- und Rollenberechtigungen nach Least Privilege', en: 'Role & privilege administration' }],
            [{ de: 'TCL (Transaction)', en: 'TCL' }, { de: 'BEGIN, COMMIT, ROLLBACK, SAVEPOINT', en: 'BEGIN, COMMIT, ROLLBACK' }, { de: 'ACID-Transaktionssteuerung & Konsistenz', en: 'ACID transaction boundaries' }],
          ],
        },
      },
      {
        heading: {
          de: 'Views, Subqueries, CTEs (WITH) & SQL-Sicherheitskonzepte (GRANT / Isolation)',
          en: 'Views, Subqueries, CTEs (WITH) & Isolation Levels',
        },
        paragraphs: [
          {
            de: 'Eine View („CREATE VIEW ... AS SELECT ...“) ist eine gespeicherte virtuelle Tabelle: Sie kapselt komplexe JOINs und dient gleichzeitig der Datensicherheit (z. B. erhält der Support Zugriff nur auf eine View ohne Gehalts- oder Passwortspalten!). Common Table Expressions (WITH cte AS (...)) machen komplexe mehrstufige Auswertungen lesbar statt tief verschachtelter Subqueries. Über Isolationsstufen (Read Committed als Standard bis Serializable) balanciert das DBMS zwischen Durchsatz und Schutz vor Dirty Reads, Non-Repeatable Reads und Phantom Reads.',
            en: 'Views abstract complex joins and restrict sensitive columns for least-privilege access, while CTEs (WITH) keep multi-step queries readable. Isolation levels (Read Committed up to Serializable) balance concurrency against Dirty, Non-Repeatable, and Phantom reads.',
          },
        ],
        formulaOrCommand:
          'WITH top_kunden AS (\n  SELECT kunden_id, SUM(betrag) AS gesamt\n  FROM rechnungen\n  WHERE status = \'bezahlt\'\n  GROUP BY kunden_id\n)\nSELECT k.name, t.gesamt FROM kunden k JOIN top_kunden t ON t.kunden_id = k.id\nWHERE t.gesamt > 5000 ORDER BY t.gesamt DESC;',
      },
    ],
    references: [
      {
        title: { de: 'Datenbankindex (B-Baum) & Anfrageoptimierung', en: 'Database Index (B-Tree)' },
        url: 'https://de.wikipedia.org/wiki/Datenbankindex',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Isolation (Datenbank) — Dirty, Non-Repeatable & Phantom Reads', en: 'Database Isolation Levels' },
        url: 'https://de.wikipedia.org/wiki/Isolation_(Datenbank)',
        source: 'Wikipedia (DE)',
      },
    ],
  },
};
