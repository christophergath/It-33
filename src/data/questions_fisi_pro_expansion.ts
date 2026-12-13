import type { Question } from '../types/curriculum';

export const QUESTIONS_FISI_PRO_EXPANSION: Question[] = [
  // =========================================================================
  // 1. DNS-Architektur & E-Mail-Sicherheit (SPF, DKIM, DMARC, DNSSEC)
  // =========================================================================
  {
    id: 'pro_dns_1',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    relatedLessonId: 'les_m6_dns_email_security',
    prompt: {
      de: 'Ein Unternehmen fügt für einen neuen Cloud-Newsletter-Dienst einen zweiten `v=spf1`-TXT-Record zur DNS-Zone `firma.de` hinzu. Welche Auswirkung hat diese Konfiguration bei empfangenden Mailservern?',
      en: 'A company adds a second `v=spf1` TXT record to the DNS zone `firma.de` for a new cloud newsletter service. What is the effect on receiving mail servers?',
    },
    options: [
      { de: 'Beide SPF-Einträge werden kombiniert und nacheinander ausgewertet.', en: 'Both SPF records are merged and evaluated sequentially.' },
      { de: 'SPF scheitert mit `PermError` (nur ein SPF-Record erlaubt).', en: 'SPF fails with `PermError` (only one SPF record allowed).' },
      { de: 'Nur der Eintrag mit der kürzeren DNS-TTL wird vorrangig ausgewertet.', en: 'Only the TXT record with the shorter DNS TTL is evaluated first.' },
      { de: 'Die SPF-Richtlinie wird bei Konflikten automatisch durch DNSSEC ersetzt.', en: 'Conflicting SPF policies are automatically superseded by DNSSEC.' },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Laut RFC 7208 darf eine Domain maximal einen `v=spf1`-TXT-Record besitzen. Mehrere Einträge führen zwingend zu `spf=permerror`. Neue Dienste müssen per `include:` in den bestehenden Record integriert werden (max. 10 DNS-Lookups).',
      en: 'Per RFC 7208, publishing multiple `v=spf1` TXT records causes a permanent error (`spf=permerror`). Additional providers must be merged via `include:` within the 10-lookup limit.',
    },
    distractorFeedback: {
      0: {
        de: 'Fehlkonzept: Mailserver führen zwei `v=spf1`-Records niemals zusammen — RFC 7208 schreibt bei mehr als einem Record strikt `PermError` vor.',
        en: 'Misconception: Receivers never concatenate multiple `v=spf1` records — RFC 7208 mandates `PermError`.',
      },
      2: {
        de: 'Die TTL steuert lediglich die Cache-Dauer im Resolver, nicht eine Priorisierung zwischen konkurrierenden TXT-Records.',
        en: 'TTL controls DNS caching duration, not precedence between conflicting TXT records.',
      },
      3: {
        de: 'DNSSEC signiert DNS-Antworten, übernimmt aber niemals die Absender-IP-Autorisierung von SPF.',
        en: 'DNSSEC signs DNS records; it never replaces SPF sender IP authorization.',
      },
    },
    tags: ['DNS', 'SPF', 'Email-Security'],
  },
  {
    id: 'pro_dns_2',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 3,
    type: 'single',
    relatedLessonId: 'les_m6_dns_email_security',
    prompt: {
      de: 'Eine legitim signierte Kunden-E-Mail wird über eine automatische Weiterleitung an ein Zweitpostfach umgeleitet. SPF schlägt fehl, die E-Mail besteht dennoch DMARC (`dmarc=pass`). Warum?',
      en: 'A legitimately signed customer email is auto-forwarded to a secondary mailbox. SPF fails, yet DMARC still reports `dmarc=pass`. Why?',
    },
    options: [
      { de: 'DMARC braucht nur SPF ODER DKIM aligned — DKIM überlebt Weiterleitung.', en: 'DMARC needs SPF OR DKIM aligned — DKIM survives forwarding.' },
      { de: 'DMARC ignoriert fehlerhafte SPF-Ergebnisse bei externen Absenderdomains grundsätzlich.', en: 'DMARC systematically ignores failed SPF results for all external sender domains.' },
      { de: 'Beim automatischen Weiterleiten schreibt der Mailserver den MX-Record der Domain um.', en: 'During automatic forwarding, the relay server rewrites the sender domain MX record.' },
      { de: 'Sobald der Empfänger STARTTLS erzwingt, wird die DMARC-Prüfung vollständig übersprungen.', en: 'Whenever the receiving server enforces STARTTLS, DMARC verification is skipped entirely.' },
    ],
    correctIndices: [0],
    explanation: {
      de: 'SPF bricht bei klassischem Forwarding, da sich die einliefernde IP ändert. DKIM signiert Header + Body kryptografisch und bleibt gültig. Da DMARC eine ODER-Verknüpfung von aligned SPF und aligned DKIM nutzt, besteht die Mail.',
      en: 'SPF breaks on forwarding because the sending IP changes, whereas DKIM cryptographic signatures survive. DMARC passes if either SPF or DKIM passes with alignment.',
    },
    distractorFeedback: {
      1: {
        de: 'DMARC wertet sowohl SPF als auch DKIM aus — es ignoriert SPF nicht, sondern verknüpft beide aligned Ergebnisse mit logischem ODER.',
        en: 'DMARC evaluates both SPF and DKIM using aligned logical OR.',
      },
      2: {
        de: 'MX-Records liegen im autoritativen DNS der Zieldomain und werden durch E-Mail-Forwarding niemals verändert.',
        en: 'MX records reside in authoritative DNS and are never modified by mail forwarding.',
      },
      3: {
        de: 'STARTTLS verschlüsselt nur den Transportweg zwischen zwei MTAs und ersetzt keine Absender-Authentifizierung per DMARC.',
        en: 'STARTTLS encrypts hop-by-hop transport only and never bypasses DMARC authentication.',
      },
    },
    tags: ['DMARC', 'DKIM', 'SPF'],
  },
  {
    id: 'pro_dns_3',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    relatedLessonId: 'les_m6_dns_email_security',
    prompt: {
      de: 'Welche Aussage grenzt DNSSEC fachlich korrekt von DoT (DNS over TLS) und DoH (DNS over HTTPS) ab?',
      en: 'Which statement accurately distinguishes DNSSEC from DoT (DNS over TLS) and DoH (DNS over HTTPS)?',
    },
    options: [
      { de: 'DNSSEC verschlüsselt DNS-Anfragen auf UDP-Port 853, während DoT Zonen signiert.', en: 'DNSSEC encrypts DNS queries on UDP 853 while DoT signs authoritative DNS zones.' },
      { de: 'DNSSEC signiert Records (Integrität); DoT/DoH verschlüsseln den Transport.', en: 'DNSSEC signs records (integrity); DoT/DoH encrypt queries in transit.' },
      { de: 'DoH ersetzt die hierarchischen Root-Nameserver vollständig durch zentrale Browser-Caches.', en: 'DoH completely replaces hierarchical authoritative root servers with browser caches.' },
      { de: 'DNSSEC ist laut RFC ausschließlich für IPv6-Zonen (AAAA-Records) spezifiziert worden.', en: 'Under current RFCs, DNSSEC is exclusively specified for IPv6 (AAAA) zone records.' },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Klassische IHK-Falle: DNSSEC signiert DNS-Daten gegen Manipulation/Spoofing (Integrität + Authentizität), lässt sie aber im Klartext. Vertraulichkeit liefern erst DoT (TCP 853) oder DoH (TCP 443).',
      en: 'Classic IHK trap: DNSSEC signs DNS records (integrity + authenticity) in plaintext, while DoT (TCP 853) and DoH (TCP 443) provide transport confidentiality.',
    },
    distractorFeedback: {
      0: {
        de: 'Genau umgekehrt: DoT verschlüsselt auf TCP-Port 853, während DNSSEC Zonen-Records kryptografisch signiert.',
        en: 'Reversed: DoT encrypts over TCP 853, while DNSSEC signs zone records.',
      },
      2: {
        de: 'DoH kapselt DNS-Anfragen lediglich in HTTPS zwischen Stub-Resolver und rekursivem Resolver — die DNS-Hierarchie ab Root bleibt unverändert.',
        en: 'DoH only encapsulates queries in HTTPS between client and resolver; the DNS root hierarchy stays intact.',
      },
      3: {
        de: 'DNSSEC schützt alle DNS-Record-Typen (A, AAAA, MX, TXT, CNAME usw.) unabhängig vom IP-Protokoll.',
        en: 'DNSSEC signs all DNS record types regardless of IPv4 or IPv6.',
      },
    },
    tags: ['DNSSEC', 'DoT', 'DoH'],
  },
  {
    id: 'pro_dns_4',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    relatedLessonId: 'les_m6_dns_email_security',
    prompt: {
      de: 'In einer Unternehmens-Firewall sind für den internen DNS-Server ausgehend ausschließlich UDP-Port 53 freigegeben. Seit der Aktivierung von DNSSEC schlagen einzelne Abfragen und Zonentransfers (AXFR) fehl. Was ist die Ursache?',
      en: 'A corporate firewall only permits outbound UDP port 53 for the internal DNS server. After enabling DNSSEC, some queries and zone transfers (AXFR) fail. What is the cause?',
    },
    options: [
      { de: 'AXFR und große DNSSEC-Antworten brauchen zusätzlich TCP-Port 53.', en: 'AXFR and large DNSSEC responses also require TCP port 53.' },
      { de: 'DNSSEC nutzt für signierte Zonenabfragen statt Port 53 den Monitoring-Port UDP 161.', en: 'DNSSEC sends signed zone queries over UDP port 161 instead of standard port 53.' },
      { de: 'AXFR-Zonentransfers zwischen Nameservern laufen gekapselt über ICMP Echo Request.', en: 'AXFR zone transfers between nameservers run encapsulated inside ICMP Echo packets.' },
      { de: 'Signierte DNS-Anfragen dürfen aus Sicherheitsgründen nie eine Stateful-Firewall passieren.', en: 'Signed DNS queries are blocked by design and can never traverse stateful firewalls.' },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Standard-DNS-Queries laufen über UDP 53. Überschreitet eine Antwort das UDP-Limit (z. B. durch DNSSEC-RRSIG-Records → TC-Flag gesetzt) oder findet ein Zonentransfer (AXFR/IXFR) statt, schaltet DNS zwingend auf TCP 53 um.',
      en: 'Standard queries use UDP 53, but zone transfers (AXFR/IXFR) and truncated large responses (common with DNSSEC RRSIGs) fall back to TCP 53.',
    },
    distractorFeedback: {
      1: {
        de: 'UDP 161 gehört zu SNMP (Monitoring), nicht zu DNSSEC.',
        en: 'UDP 161 is SNMP monitoring, not DNSSEC.',
      },
      2: {
        de: 'ICMP dient der Diagnose (Ping/Traceroute), nicht der DNS-Zonenreplikation.',
        en: 'ICMP is for diagnostics, never DNS zone transfers.',
      },
      3: {
        de: 'Ein dedizierter DNS-Resolver kommuniziert selbstverständlich kontrolliert über Port 53 (UDP + TCP) durch die Firewall.',
        en: 'Internal DNS resolvers routinely query upstream via controlled UDP/TCP 53 firewall rules.',
      },
    },
    tags: ['DNS', 'Firewall', 'DNSSEC'],
  },
  {
    id: 'pro_dns_5',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 3,
    type: 'single',
    relatedLessonId: 'les_m6_dns_email_security',
    prompt: {
      de: 'Ein Unternehmen veröffentlicht `_dmarc.it33.de TXT "v=DMARC1; p=quarantine; pct=100; rua=mailto:dmarc@it33.de"`. Was bewirkt der Parameter `p=quarantine` bei einer gefälschten E-Mail ohne gültiges SPF-/DKIM-Alignment?',
      en: 'A company publishes `_dmarc.it33.de TXT "v=DMARC1; p=quarantine; pct=100; rua=mailto:dmarc@it33.de"`. What does `p=quarantine` instruct receivers to do on an unaligned spoofed email?',
    },
    options: [
      { de: 'Die Nachricht wird im SMTP-Dialog sofort dauerhaft abgelehnt (550 Reject).', en: 'Immediately reject the message permanently during the SMTP dialog (550 Reject).' },
      { de: 'Die Nachricht landet als verdächtig im Spam-/Quarantäne-Ordner.', en: 'Route the suspicious message to the spam/quarantine folder.' },
      { de: 'Die Nachricht wird unverändert im Posteingang zugestellt und nur protokolliert.', en: 'Deliver the message unmodified to the inbox and only log aggregate reports.' },
      { de: 'Die Nachricht wird vom Zielserver automatisch mit dem DKIM-Key neu signiert.', en: 'The receiving server automatically re-signs the message with the DKIM key.' },
    ],
    correctIndices: [1],
    explanation: {
      de: 'DMARC kennt drei Policies: `p=none` (nur Monitoring/Berichte), `p=quarantine` (Verdächtig/Spam-Quarantäne) und `p=reject` (harte Ablehnung). `rua=` liefert tägliche XML-Sammelberichte.',
      en: 'DMARC defines `p=none` (monitor only), `p=quarantine` (spam/quarantine folder), and `p=reject` (hard reject). `rua=` receives aggregate XML reports.',
    },
    distractorFeedback: {
      0: {
        de: 'Das harte Ablehnen per SMTP 550 entspricht `p=reject`, nicht `p=quarantine`.',
        en: 'Immediate SMTP rejection corresponds to `p=reject`, not `p=quarantine`.',
      },
      2: {
        de: 'Nur Beobachten ohne Zustellungs-Eingriff ist das Verhalten von `p=none`.',
        en: 'Monitoring without delivery impact is `p=none`.',
      },
      3: {
        de: 'Ein fremder Empfangsserver besitzt niemals deinen privaten DKIM-Schlüssel und kann Mails nicht nachträglich signieren.',
        en: 'Receiving servers never possess your private DKIM key and cannot re-sign mail.',
      },
    },
    tags: ['DMARC', 'Email-Security'],
  },

  // =========================================================================
  // 2. IPv6 Subnetting & SLAAC
  // =========================================================================
  {
    id: 'pro_ipv6_1',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'calculation',
    difficulty: 3,
    type: 'single',
    relatedLessonId: 'les_s2_ipv6_mastery',
    prompt: {
      de: 'Ein Unternehmen erhält vom ISP das IPv6-Präfix `2001:db8:4a00::/48`. Wie viele standardkonforme `/64`-LAN-Subnetze lassen sich daraus maximal bilden?',
      en: 'An ISP assigns the IPv6 prefix `2001:db8:4a00::/48` to an enterprise. How many standard `/64` LAN subnets can be created from it?',
    },
    options: [
      { de: '256 Subnetze (2^8)', en: '256 subnets (2^8)' },
      { de: '4.096 Subnetze (2^12)', en: '4,096 subnets (2^12)' },
      { de: '65.536 Subnetze (2^16)', en: '65,536 subnets (2^16)' },
      { de: '16.777.216 Subnetze (2^24)', en: '16,777,216 subnets (2^24)' },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Zwischen `/48` (Global Routing Prefix) und `/64` (Standard-LAN-Präfix für SLAAC) liegen genau `64 - 48 = 16` Subnet-ID-Bits (der komplette 4. Hextett-Block `0000` bis `ffff`). Damit ergeben sich `2^16 = 65.536` Subnetze.',
      en: 'Between `/48` and `/64` there are `64 - 48 = 16` Subnet-ID bits (one full 4-hex-digit block), yielding `2^16 = 65,536` subnets.',
    },
    distractorFeedback: {
      0: {
        de: '256 (`2^8`) Subnetze entstehen bei einem `/56`-Präfix (64 - 56 = 8 Bit), nicht bei `/48`!',
        en: '256 (`2^8`) subnets result from a `/56` allocation (64 - 56 = 8 bits), not `/48`.',
      },
      1: {
        de: '4.096 (`2^12`) entspricht einem `/52`-Präfix (64 - 52 = 12 Bit).',
        en: '4,096 (`2^12`) corresponds to a `/52` prefix.',
      },
      3: {
        de: '2^24 Subnetze bräuchten ein `/40`-Präfix (64 - 40 = 24 Bit).',
        en: '2^24 subnets would require a `/40` prefix.',
      },
    },
    tags: ['IPv6', 'Subnetting'],
  },
  {
    id: 'pro_ipv6_2',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    relatedLessonId: 'les_s2_ipv6_mastery',
    prompt: {
      de: 'Warum vergibt SLAAC (Stateless Address Autoconfiguration) bei modernen Windows-/Linux-Clients standardmäßig zufällige Interface-IDs (Privacy Extensions, RFC 4941/8981) statt reiner EUI-64-Ableitung aus der MAC-Adresse?',
      en: 'Why do modern OS clients using IPv6 SLAAC generate randomized Interface IDs (Privacy Extensions, RFC 4941/8981) instead of relying solely on MAC-derived EUI-64?',
    },
    options: [
      { de: 'Weil das EUI-64-Format auf Layer 2 nicht mit modernen Ethernet-Switches kompatibel ist.', en: 'Because EUI-64 addressing is incompatible with modern Layer-2 Ethernet switch hardware.' },
      { de: 'Feste MAC-Ableitung ermöglicht weltweites Geräte-Tracking.', en: 'Static MAC-derived IPs enable cross-network device tracking.' },
      { de: 'Weil das EUI-64-Verfahren historisch ausschließlich für IPv4-Netze entwickelt wurde.', en: 'Because EUI-64 interface generation was originally specified strictly for IPv4 subnets.' },
      { de: 'Weil Privacy Extensions Router Advertisements und IPv6-Router vollständig ersetzen.', en: 'Because Privacy Extensions eliminate the need for IPv6 routers and advertisements.' },
    ],
    correctIndices: [1],
    explanation: {
      de: 'Bei EUI-64 bleibt die aus der MAC-Adresse gebildete 64-Bit-Interface-ID in jedem WLAN/Mobilfunknetz identisch — Webserver können Nutzer gerätebezogen tracken. Privacy Extensions rotieren temporäre Zufalls-IDs für ausgehende Verbindungen.',
      en: 'EUI-64 exposes a persistent hardware-linked 64-bit suffix across networks, enabling tracking. Privacy Extensions rotate randomized temporary Interface IDs.',
    },
    distractorFeedback: {
      0: {
        de: 'EUI-64 funktioniert technisch problemlos auf Ethernet — das Problem ist rein datenschutzrechtlicher Natur (Tracking).',
        en: 'EUI-64 works fine on Ethernet; the concern is privacy and user tracking.',
      },
      2: {
        de: 'EUI-64 ist ein reines IPv6-Verfahren zur Bildung der 64-Bit-Interface-ID (mit `ff:fe` in der Mitte und invertiertem U/L-Bit).',
        en: 'EUI-64 is specifically an IPv6 mechanism for constructing 64-bit Interface IDs.',
      },
      3: {
        de: 'SLAAC benötigt weiterhin Router Advertisements (ICMPv6 Typ 134) eines IPv6-Routers für das `/64`-Präfix.',
        en: 'SLAAC still relies on ICMPv6 Router Advertisements from an IPv6 router.',
      },
    },
    tags: ['IPv6', 'SLAAC', 'Privacy'],
  },

  // =========================================================================
  // 3. VLAN 802.1Q, STP & Switching
  // =========================================================================
  {
    id: 'pro_vlan_1',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    relatedLessonId: 'les_s2_vlan_routing_wlan',
    prompt: {
      de: 'Zwei Etagen-Switches sind über einen 802.1Q-Trunk miteinander verbunden. Auf Switch A ist Native VLAN = 10 konfiguriert, auf Switch B steht Native VLAN = 1. Welches Sicherheits- und Betriebsproblem entsteht?',
      en: 'Two floor switches are linked via an 802.1Q trunk. Switch A is configured with Native VLAN 10 while Switch B uses Native VLAN 1. What operational and security issue occurs?',
    },
    options: [
      { de: 'VLAN-Mismatch: Ungetaggte VLAN-10-Frames landen auf Switch B in VLAN 1.', en: 'Native VLAN mismatch: Untagged VLAN 10 frames land in VLAN 1 on Switch B.' },
      { de: 'Der 802.1Q-Trunk bündelt beide VLANs automatisch per LACP zur doppelten Bandbreite.', en: 'The 802.1Q trunk automatically merges both VLANs via LACP for doubled link bandwidth.' },
      { de: 'Beide Switches tauschen bei ungleichen Native VLANs ihre Management-IP-Adressen aus.', en: 'Both switches automatically swap their Layer-3 management SVI IP addresses over CDP.' },
      { de: 'Es entsteht kein Betriebsproblem, da Native-VLAN-Frames stets doppelt getaggt werden.', en: 'No operational issue occurs because Native VLAN frames are always double-tagged (Q-in-Q).' },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Das Native VLAN wird über einen 802.1Q-Trunk UNGETAGGT übertragen. Stimmen die Native-VLAN-IDs an beiden Enden nicht überein, werden Broadcasts und Datenverkehr ungewollt zwischen zwei getrennten VLANs überbrückt (Sicherheitsrisiko + STP-Inkonsistenz).',
      en: 'Native VLAN frames traverse an 802.1Q trunk untagged. A mismatch bridges two distinct VLANs together, leaking traffic across security boundaries and triggering STP warnings.',
    },
    distractorFeedback: {
      1: {
        de: 'LACP (802.3ad) bündelt physische Links und hat nichts mit Native-VLAN-IDs zu tun.',
        en: 'LACP aggregates physical links and is unrelated to Native VLAN IDs.',
      },
      2: {
        de: 'Management-IPs (SVIs) bleiben fest konfiguriert; es werden lediglich ungetaggte Layer-2-Frames ins falsche VLAN einsortiert.',
        en: 'Switch management IPs are unaffected; untagged L2 frames get placed into the wrong VLAN.',
      },
      3: {
        de: 'Doppeltes Tagging ist Q-in-Q (802.1ad) — das Native VLAN ist definitionsgemäß UNGETAGGT.',
        en: 'Double tagging is Q-in-Q (802.1ad); the Native VLAN is specifically untagged.',
      },
    },
    tags: ['VLAN', '802.1Q', 'Switching'],
  },
  {
    id: 'pro_vlan_2',
    moduleId: 'M1',
    examPart: 'AP2',
    taskKind: 'theory',
    difficulty: 3,
    type: 'single',
    relatedLessonId: 'les_s2_vlan_routing_wlan',
    prompt: {
      de: 'In einem redundanten Switch-Netzwerk mit drei Switches wählen die Geräte per Rapid Spanning Tree (RSTP / 802.1w) eine Root Bridge. Welches Kriterium entscheidet ZUERST über die Wahl der Root Bridge?',
      en: 'In a redundant three-switch topology running Rapid Spanning Tree (RSTP / 802.1w), which criterion decides the Root Bridge election FIRST?',
    },
    options: [
      { de: 'Die höchste konfigurierte IPv4-Management-Adresse im Subnetz', en: 'The highest configured IPv4 management address on the subnet' },
      { de: 'Die niedrigste Bridge-ID (Priority, dann MAC)', en: 'The lowest Bridge ID (Priority, then MAC)' },
      { de: 'Der Switch mit den meisten aktiv verbundenen Endgeräten', en: 'The switch with the highest count of active connected clients' },
      { de: 'Der Switch mit der längsten ununterbrochenen System-Uptime', en: 'The switch reporting the longest continuous system uptime' },
    ],
    correctIndices: [1],
    explanation: {
      de: 'STP/RSTP wählt immer die kleinste Bridge-ID (Standard-Priority 32768 + VLAN-ID + MAC). In der Praxis setzt man beim Core-Switch bewusst eine niedrige Priority (z. B. 4096), damit kein alter Access-Switch mit kleiner MAC ungewollt Root Bridge wird.',
      en: 'STP/RSTP elects the lowest Bridge ID (Priority + MAC). Admins manually configure a low priority (e.g., 4096) on the core switch so an older edge switch cannot hijack Root Bridge.',
    },
    distractorFeedback: {
      0: {
        de: 'STP arbeitet rein auf Layer 2 und kennt überhaupt keine IP-Adressen.',
        en: 'STP operates strictly on Layer 2 and does not inspect IP addresses.',
      },
      2: {
        de: 'Die Anzahl aktiver Access-Ports spielt für die Root-Wahl keine Rolle.',
        en: 'Active client count is not part of the STP Root Bridge election.',
      },
      3: {
        de: 'Uptime entscheidet nicht — wird ein neuer Switch mit niedrigerer Bridge-ID angesteckt, startet sofort eine Neuberechnung (daher Root Guard aktivieren!).',
        en: 'Uptime is ignored — a lower Bridge ID immediately triggers re-election unless Root Guard is enabled.',
      },
    },
    tags: ['STP', 'RSTP', 'Switching'],
  },

  // =========================================================================
  // 4. Hochverfügbarkeit: MTBF, MTTR, SLA & RPO/RTO (Berechnung)
  // =========================================================================
  {
    id: 'pro_ha_1',
    moduleId: 'M5',
    examPart: 'AP2',
    taskKind: 'calculation',
    difficulty: 3,
    type: 'single',
    relatedLessonId: 'les_m5_raid_backup',
    prompt: {
      de: 'Ein Datenbankserver weist eine MTBF (Mean Time Between Failures) von 1.995 Stunden und eine MTTR (Mean Time To Repair) von 5 Stunden auf. Wie hoch ist seine rechnerische Verfügbarkeit V?',
      en: 'A database server has an MTBF of 1,995 hours and an MTTR of 5 hours. What is its calculated availability A?',
    },
    options: [
      { de: '99,00 %', en: '99.00%' },
      { de: '99,50 %', en: '99.50%' },
      { de: '99,75 %', en: '99.75%' },
      { de: '99,95 %', en: '99.95%' },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Formel: `V = MTBF / (MTBF + MTTR) = 1.995 / (1.995 + 5) = 1.995 / 2.000 = 0,9975 = 99,75 %`.',
      en: 'Formula: `A = MTBF / (MTBF + MTTR) = 1,995 / (1,995 + 5) = 1,995 / 2,000 = 0.9975 = 99.75%`.',
    },
    distractorFeedback: {
      0: {
        de: '99,00 % entspräche 20 Stunden Ausfall auf 2.000 Stunden Gesamtzeit.',
        en: '99.00% would correspond to 20 hours of downtime per 2,000 hours.',
      },
      1: {
        de: '99,50 % wären 10 Stunden MTTR bei 1.990 Stunden MTBF.',
        en: '99.50% would be 10 hours MTTR out of 2,000 total hours.',
      },
      3: {
        de: '99,95 % wären nur 1 Stunde Ausfall auf 2.000 Stunden — hier beträgt MTTR aber 5 Stunden (`5 / 2000 = 0,25 %` Ausfall).',
        en: '99.95% is 0.05% downtime; here `5 / 2000 = 0.25%` downtime → 99.75%.',
      },
    },
    tags: ['Verfügbarkeit', 'MTBF', 'MTTR'],
  },
  {
    id: 'pro_ha_2',
    moduleId: 'M5',
    examPart: 'AP2',
    taskKind: 'calculation',
    difficulty: 3,
    type: 'single',
    relatedLessonId: 'les_m5_raid_backup',
    prompt: {
      de: 'Zwei identische, redundant geschaltete Netzteile (Parallelschaltung) haben jeweils eine Einzelverfügbarkeit von 99,0 % (Ausfallwahrscheinlichkeit je 1 %). Wie hoch ist die Gesamtverfügbarkeit der redundanten Stromversorgung?',
      en: 'Two identical redundant power supplies (parallel configuration) each have an individual availability of 99.0% (1% failure rate each). What is the combined availability?',
    },
    options: [
      { de: '98,01 %', en: '98.01%' },
      { de: '99,50 %', en: '99.50%' },
      { de: '99,90 %', en: '99.90%' },
      { de: '99,99 %', en: '99.99%' },
    ],
    correctIndices: [3],
    explanation: {
      de: 'Parallelschaltung: `V_ges = 1 - (1 - V1) × (1 - V2) = 1 - (0,01 × 0,01) = 1 - 0,0001 = 0,9999 = 99,99 %`. (Hinweis: `98,01 %` wäre eine Serienschaltung `0,99 × 0,99`!)',
      en: 'Parallel redundancy: `A_total = 1 - (1 - 0.99) × (1 - 0.99) = 1 - 0.0001 = 99.99%`. (Note: `98.01%` would be a series circuit!)',
    },
    distractorFeedback: {
      0: {
        de: 'Achtung Verwechslungsgefahr! `0,99 × 0,99 = 98,01 %` gilt für SERIENSCHALTUNG (beide müssen laufen). Bei Redundanz (Parallel) rechnet man `1 - (0,01 × 0,01)`.',
        en: 'Watch out! `0.99 × 0.99 = 98.01%` is SERIES availability. Parallel redundancy uses `1 - (1 - A1)(1 - A2)`.',
      },
      1: {
        de: 'Der Mittelwert oder das Halbieren des Ausfalls stimmt stochastisch nicht — beide unabhängigen Netzteile müssten gleichzeitig ausfallen (`0,01²`).',
        en: 'Averaging does not apply; both independent PSUs must fail simultaneously (`0.01²`).',
      },
      2: {
        de: '`0,01 × 0,01` ergibt `0,0001` (0,01 % Ausfall → 99,99 %), nicht `0,001` (99,90 %).',
        en: '`0.01 × 0.01 = 0.0001` (99.99%), not `0.001` (99.90%).',
      },
    },
    tags: ['Redundanz', 'Verfügbarkeit', 'HA'],
  },

  // =========================================================================
  // 5. BSI IT-Grundschutz & DSGVO (Art. 28 / 32 / 33)
  // =========================================================================
  {
    id: 'pro_sec_1',
    moduleId: 'M6',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    relatedLessonId: 'les_s1_dsgvo_cia',
    prompt: {
      de: 'Auf einem Virtualisierungs-Host laufen drei VMs mit folgendem Schutzbedarf bei Vertraulichkeit: VM-A „normal“, VM-B „hoch“, VM-C „sehr hoch“. Welcher Schutzbedarf gilt nach dem BSI IT-Grundschutz (Maximumprinzip) für den Hypervisor selbst?',
      en: 'A virtualization host runs three VMs with Confidentiality protection needs: VM-A "normal", VM-B "high", VM-C "very high". Under the BSI IT-Grundschutz Maximum Principle, what protection level applies to the hypervisor itself?',
    },
    options: [
      { de: '„normal“, da der arithmetische Durchschnitt abgerundet wird', en: '"normal", because the arithmetic average rounds downward' },
      { de: '„hoch“, als statistischer Median der drei betriebenen VMs', en: '"high", as the statistical median of all three hosted VMs' },
      { de: '„sehr hoch“ (erbt das Maximum aller VMs)', en: '"very high" (inherits the maximum of all VMs)' },
      { de: 'Keiner, da der Hypervisor selbst keine Fachdaten speichert', en: 'None, because the hypervisor stores no business data directly' },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Nach dem BSI-Maximumprinzip übernimmt ein Trägersystem (Hypervisor, Storage, Switch) stets den HÖCHSTEN Schutzbedarf aller darüber verarbeiteten Geschäftsprozesse — ein Kompromittieren des Hosts gefährdet sofort VM-C.',
      en: 'Under the BSI Maximum Principle, shared infrastructure inherits the HIGHEST protection requirement of any hosted workload, because compromising the hypervisor compromises VM-C.',
    },
    distractorFeedback: {
      0: {
        de: 'Im IT-Grundschutz wird niemals ein Durchschnitt gebildet — das schwächste Glied würde sonst VM-C gefährden.',
        en: 'BSI never averages protection needs; doing so would expose VM-C.',
      },
      1: {
        de: 'Kein Median: Maßgeblich ist ausschließlich das Maximum (ggf. sogar Kumulationseffekt bei vielen „normal“-Systemen).',
        en: 'No median — the maximum always governs (and accumulation can even raise it further).',
      },
      3: {
        de: 'Der Hypervisor hat Vollzugriff auf RAM und virtuelle Disks jeder VM und ist daher ein hochkritisches Ziel.',
        en: 'The hypervisor has full access to every VM memory and disk, making it a critical asset.',
      },
    },
    tags: ['BSI', 'IT-Grundschutz', 'Schutzbedarf'],
  },
  {
    id: 'pro_sec_2',
    moduleId: 'M6',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    difficulty: 2,
    type: 'single',
    relatedLessonId: 'les_s1_dsgvo_cia',
    prompt: {
      de: 'Ein Unternehmen lagert seine Lohnabrechnung an einen externen Cloud-SaaS-Anbieter aus. Welches Dokument ist nach Art. 28 DSGVO zwingend VOR Produktivstart abzuschließen, und wer bleibt datenschutzrechtlich „Verantwortlicher“?',
      en: 'A company outsources payroll to an external SaaS cloud provider. Which contract is mandatory under GDPR Art. 28 before go-live, and who remains the legal Data Controller?',
    },
    options: [
      { de: 'AVV; das auslagernde Unternehmen bleibt Verantwortlicher.', en: 'AVV/DPA; the outsourcing company stays Data Controller.' },
      { de: 'Nur ein technisches SLA; der SaaS-Anbieter wird alleiniger Verantwortlicher.', en: 'Only a technical SLA; the SaaS provider becomes sole legal Data Controller.' },
      { de: 'Ein Werkvertrag nach § 631 BGB; die Verantwortung entfällt bei SaaS komplett.', en: 'A work contract under § 631 BGB; controller liability ceases completely in SaaS.' },
      { de: 'Kein Vertrag erforderlich, sofern der Cloud-Anbieter ein ISO-9001-Zertifikat hält.', en: 'No data agreement is required as long as the cloud vendor holds ISO 9001.' },
    ],
    correctIndices: [0],
    explanation: {
      de: 'Bei weisungsgebundener Verarbeitung personenbezogener Daten durch Dritte schreibt Art. 28 DSGVO zwingend einen AV-Vertrag (AVV inkl. TOMs nach Art. 32) vor. Die gesetzliche Verantwortung gegenüber Betroffenen lässt sich NICHT auslagern.',
      en: 'GDPR Art. 28 mandates a Data Processing Agreement (AVV) including technical and organizational measures (Art. 32). Legal controller accountability can never be outsourced.',
    },
    distractorFeedback: {
      1: {
        de: 'Ein SLA regelt Verfügbarkeit/Reaktionszeiten, ersetzt aber keinen AVV — und der Auftraggeber bleibt stets Verantwortlicher.',
        en: 'An SLA covers uptime/response times, not GDPR Art. 28 obligations, and the client remains Controller.',
      },
      2: {
        de: 'DSGVO-Verantwortung kann man nicht per AGB oder SaaS-Vertrag abtreten.',
        en: 'GDPR controller accountability cannot be waived via SaaS contracts.',
      },
      3: {
        de: 'ISO 9001 ist Qualitätsmanagement (nicht Datenschutz/IT-Security) und ersetzt niemals einen AVV.',
        en: 'ISO 9001 is quality management and never replaces a GDPR Art. 28 DPA.',
      },
    },
    tags: ['DSGVO', 'AVV', 'Cloud-Compliance'],
  },

  // =========================================================================
  // 6. BWL / Wirtschaftlichkeit: Make-or-Buy, Amortisation, Bezugskalkulation
  // =========================================================================
  {
    id: 'pro_bwl_1',
    moduleId: 'M8',
    examPart: 'AP1/AP2',
    taskKind: 'calculation',
    difficulty: 2,
    type: 'single',
    relatedLessonId: 'les_s1_bwl_procurement',
    prompt: {
      de: 'Make-or-Buy-Entscheidung für Backup-Storage: Eigenbetrieb (On-Prem) kostet 12.000 € Fixkosten/Jahr + 10 € pro TB/Jahr. Cloud-Storage kostet 0 € Fixkosten + 50 € pro TB/Jahr. Ab welcher Datenmenge (Break-Even) ist der Eigenbetrieb günstiger?',
      en: 'Make-or-buy backup decision: On-prem costs €12,000 fixed/year + €10 per TB/year. Cloud costs €0 fixed + €50 per TB/year. At what storage volume (break-even) does on-prem become cheaper?',
    },
    options: [
      { de: 'Ab 200 TB', en: 'From 200 TB' },
      { de: 'Ab 240 TB', en: 'From 240 TB' },
      { de: 'Ab 300 TB', en: 'From 300 TB' },
      { de: 'Ab 400 TB', en: 'From 400 TB' },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Gleichsetzen: `12.000 + 10x = 50x` → `12.000 = 40x` → `x = 12.000 / 40 = 300 TB`. Bei genau 300 TB kosten beide Varianten 15.000 €/Jahr; ab > 300 TB ist On-Prem günstiger.',
      en: 'Equate costs: `12,000 + 10x = 50x` → `40x = 12,000` → `x = 300 TB`. Above 300 TB, on-prem is cheaper.',
    },
    distractorFeedback: {
      0: {
        de: 'Bei 200 TB kostet Cloud `10.000 €`, On-Prem aber `14.000 €` — Cloud ist hier noch günstiger.',
        en: 'At 200 TB, cloud is €10,000 vs. €14,000 on-prem.',
      },
      1: {
        de: 'Fehlkonzept: `12.000 / 50 = 240` vergisst die laufenden 10 €/TB beim Eigenbetrieb! Richtig ist Differenz der variablen Kosten: `12.000 / (50 - 10) = 300`.',
        en: 'Trap: `12,000 / 50 = 240` forgets the €10/TB on-prem variable cost! Divide by `(50 - 10) = 40`.',
      },
      3: {
        de: 'Bei 400 TB liegt On-Prem (16.000 €) bereits deutlich unter Cloud (20.000 €) — der Schnittpunkt liegt früher.',
        en: 'At 400 TB on-prem is already €4,000 cheaper; break-even is earlier.',
      },
    },
    tags: ['Make-or-Buy', 'Break-Even', 'BWL'],
  },
  {
    id: 'pro_bwl_2',
    moduleId: 'M8',
    examPart: 'AP1/AP2',
    taskKind: 'calculation',
    difficulty: 2,
    type: 'single',
    relatedLessonId: 'les_s1_bwl_procurement',
    prompt: {
      de: 'Ein neues Virtualisierungs-Cluster kostet einmalig 36.000 € Anschaffung. Gegenüber den Altservern spart es jährlich 9.500 € Strom/Wartung ein, verursacht aber 500 €/Jahr zusätzliche Lizenzkosten. Wie hoch ist die statische Amortisationsdauer?',
      en: 'A new virtualization cluster costs €36,000 upfront. Compared to legacy servers it saves €9,500/year in power & maintenance, while adding €500/year in licenses. What is the static payback period?',
    },
    options: [
      { de: '3,6 Jahre', en: '3.6 years' },
      { de: '3,8 Jahre', en: '3.8 years' },
      { de: '4,0 Jahre', en: '4.0 years' },
      { de: '4,5 Jahre', en: '4.5 years' },
    ],
    correctIndices: [2],
    explanation: {
      de: 'Jährliche Netto-Ersparnis = `9.500 € - 500 € = 9.000 €/Jahr`. Statische Amortisationsdauer = `Anschaffungskosten / jährliche Netto-Ersparnis = 36.000 € / 9.000 € = 4,0 Jahre`.',
      en: 'Annual net savings = `€9,500 - €500 = €9,000/yr`. Static payback = `€36,000 / €9,000 = 4.0 years`.',
    },
    distractorFeedback: {
      0: {
        de: '3,6 Jahre ergäbe sich bei 10.000 € Ersparnis (500 € addiert statt abgezogen!).',
        en: '3.6 years happens if you add €500 instead of subtracting the extra license cost.',
      },
      1: {
        de: '`36.000 / 9.500 ≈ 3,79` vergisst die zusätzlichen 500 €/Jahr Lizenzkosten abzuziehen.',
        en: '`36,000 / 9,500 ≈ 3.79` forgets to subtract the €500/year license expense.',
      },
      3: {
        de: '4,5 Jahre entspräche einer Netto-Ersparnis von nur 8.000 €/Jahr.',
        en: '4.5 years would require €8,000/yr net savings.',
      },
    },
    tags: ['Amortisation', 'Wirtschaftlichkeit'],
  },
  {
    id: 'pro_bwl_3',
    moduleId: 'M8',
    examPart: 'AP1',
    taskKind: 'calculation',
    difficulty: 2,
    type: 'single',
    relatedLessonId: 'les_s1_bwl_procurement',
    prompt: {
      de: 'Bezugskalkulation für 10 Business-Notebooks: Listenpreis netto gesamt 10.000 €, Liefererrabatt 10 %, Skonto 2 %, Frachtkosten netto 120 € (nicht skontofähig). Wie hoch ist der Bezugspreis (netto)?',
      en: 'Procurement calculation for 10 business laptops: Net list price €10,000, vendor discount 10%, cash discount (Skonto) 2%, net shipping €120 (not discountable). What is the net landed cost?',
    },
    options: [
      { de: '8.920,00 €', en: '€8,920.00' },
      { de: '8.940,00 €', en: '€8,940.00' },
      { de: '9.000,00 €', en: '€9,000.00' },
      { de: '9.120,00 €', en: '€9,120.00' },
    ],
    correctIndices: [1],
    explanation: {
      de: '1. Zieleinkaufspreis = `10.000 € - 10 % = 9.000 €`. 2. Bareinkaufspreis = `9.000 € - 2 % (180 €) = 8.820 €`. 3. Bezugspreis = `8.820 € + 120 € Fracht = 8.940,00 €`.',
      en: '1. After 10% discount = `€9,000`. 2. After 2% Skonto (`€180`) = `€8,820`. 3. Plus €120 shipping = `€8,940.00`.',
    },
    distractorFeedback: {
      0: {
        de: 'Fehlkonzept: Rabatt (10 %) und Skonto (2 %) werden NICHT addiert (12 % von 10.000 = 8.800 + 120 = 8.920)! Skonto wird immer vom bereits rabattierten Zieleinkaufspreis (9.000 €) berechnet.',
        en: 'Classic trap: Never add 10% + 2% = 12%! Skonto (2%) is calculated on the already discounted €9,000 subtotal.',
      },
      2: {
        de: '9.000 € ist lediglich der Zieleinkaufspreis nach Rabatt — Skonto (-180 €) und Fracht (+120 €) fehlen noch.',
        en: '€9,000 is only the price after trade discount, before Skonto and shipping.',
      },
      3: {
        de: '9.120 € vergisst den Abzug von 2 % Skonto (180 €).',
        en: '€9,120 omits the 2% Skonto deduction (€180).',
      },
    },
    tags: ['Bezugskalkulation', 'BWL', 'AP1'],
  },
];
