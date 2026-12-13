import type { ClassroomLesson } from '../../types/classroom';

export const LESSON_DNS_EMAIL_SECURITY: ClassroomLesson = {
  id: 'les_m6_dns_email_security',
  order: 43,
  stage: 'ap2',
  subject: 'sicherheit',
  moduleId: 'M6',
  examPart: 'AP2',
  taskKind: 'theory',
  estimatedMinutes: 14,
  title: {
    de: 'DNS-Architektur & E-Mail-Sicherheit: SPF, DKIM, DMARC & DNSSEC',
    en: 'DNS Architecture & Email Security: SPF, DKIM, DMARC & DNSSEC',
  },
  subtitle: {
    de: 'Wie du Phishing, Absender-Spoofing und DNS-Cache-Poisoning auf IHK-AP2-Niveau abwehrst',
    en: 'Defending against phishing, sender spoofing, and DNS cache poisoning at IHK AP2 level',
  },
  keyTakeaway: {
    de: 'SPF prüft die einliefernde Server-IP, DKIM prüft die kryptografische Signatur im Header, DMARC erzwingt Alignment + Policy (none/quarantine/reject) — und DNSSEC signiert DNS-Antworten, verschlüsselt sie aber nicht.',
    en: 'SPF validates the sending IP, DKIM verifies the cryptographic header signature, DMARC enforces alignment and policy (none/quarantine/reject) — and DNSSEC signs DNS records without encrypting them.',
  },
  everydayAnalogy: {
    title: {
      de: 'Das Firmen-Postamt mit Ausweis, Wachssiegel und Hausordnung',
      en: 'The Corporate Post Office with ID Badge, Wax Seal & Policy',
    },
    story: {
      de: 'Stell dir vor, SMTP-E-Mail ist wie ein klassischer Briefumschlag: Jeder kann außen „Vorstand@firma.de“ als Absender draufschreiben. Damit der Pförtner (Empfangs-Mailserver) gefälschte Rechnungen erkennt, nutzt die Firma vier Schutzebenen: Eine offizielle Liste erlaubter Postboten-Fahrzeuge (SPF), ein fälschungssicheres Wachssiegel auf dem Brief (DKIM), eine verbindliche Anweisung, was bei Siegelbruch passiert (DMARC), und ein notariell beglaubigtes Telefonbuch, damit niemand die Adressliste heimlich fälscht (DNSSEC).',
      en: 'Think of standard SMTP email like a paper envelope: anyone can write "ceo@company.de" as the return address. To catch forged invoices, the mail gatekeeper uses four checks: a published list of authorized courier vans (SPF), a tamper-evident wax seal on the letter (DKIM), a strict house rule on what to do when a seal fails (DMARC), and a notarized phonebook so nobody can tamper with the published lists (DNSSEC).',
    },
    mapping: [
      {
        everyday: { de: 'Liste erlaubter Lieferwagen', en: 'List of authorized courier vans' },
        itConcept: { de: 'SPF (Sender Policy Framework — DNS TXT-Record)', en: 'SPF (Sender Policy Framework — DNS TXT record)' },
      },
      {
        everyday: { de: 'Fälschungssicheres Wachssiegel auf dem Brief', en: 'Tamper-evident wax seal on the letter' },
        itConcept: { de: 'DKIM (DomainKeys Identified Mail — RSA/Ed25519-Signatur)', en: 'DKIM (DomainKeys Identified Mail — RSA/Ed25519 signature)' },
      },
      {
        everyday: { de: 'Hausordnung + Rückmelde-Postfach bei Fälschungen', en: 'House policy + fraud report inbox' },
        itConcept: { de: 'DMARC (Policy p=none/quarantine/reject + Alignment + RUA)', en: 'DMARC (Policy p=none/quarantine/reject + Alignment + RUA)' },
      },
      {
        everyday: { de: 'Notariell beglaubigtes Telefonbuch', en: 'Notarized phonebook' },
        itConcept: { de: 'DNSSEC (RRSIG, DNSKEY, DS — Integrität & Authentizität)', en: 'DNSSEC (RRSIG, DNSKEY, DS — integrity & authenticity)' },
      },
    ],
  },
  glossary: [
    {
      term: 'SPF (TXT-Record)',
      simpleExplanation: {
        de: 'DNS-Eintrag, der festlegt, welche IP-Adressen/Server im Namen einer Domain E-Mails einliefern dürfen (prüft Envelope-From / Return-Path).',
        en: 'DNS TXT record listing authorized IP addresses allowed to send mail for a domain (checks Envelope-From / Return-Path).',
      },
    },
    {
      term: 'DKIM-Selector',
      simpleExplanation: {
        de: 'Bezeichner (z. B. s=mail2026), über den der Empfänger den öffentlichen Schlüssel unter `<selector>._domainkey.<domain>` per DNS abruft.',
        en: 'Label (e.g., s=mail2026) used by receivers to fetch the public key via DNS at `<selector>._domainkey.<domain>`.',
      },
    },
    {
      term: 'DMARC Alignment',
      simpleExplanation: {
        de: 'Prüft, ob die sichtbare Absenderdomain im `Header-From` mit der geprüften SPF-Domain oder der DKIM-Signaturdomain (`d=`) übereinstimmt.',
        en: 'Verifies that the visible `Header-From` domain matches either the SPF Envelope-From domain or the DKIM signing domain (`d=`).',
      },
    },
    {
      term: 'DNSSEC',
      simpleExplanation: {
        de: 'Kryptografische Signierung von DNS-Zonen (RRSIG + DNSKEY + DS-Vertrauenskette ab Root) gegen DNS-Spoofing und Cache Poisoning.',
        en: 'Cryptographic signing of DNS zones (RRSIG + DNSKEY + DS chain from root) protecting against DNS spoofing and cache poisoning.',
      },
    },
  ],
  readingSections: [
    {
      heading: {
        de: '1. DNS-Auflösung & zentrale Resource Records',
        en: '1. DNS Resolution & Core Resource Records',
      },
      paragraphs: [
        {
          de: 'Jede E-Mail-Zustellung beginnt mit DNS: Der sendende Mailserver fragt zuerst den MX-Record (Mail Exchanger) der Zieldomain ab, wertet die Priorität aus (niedrigere Zahl = höhere Priorität, z. B. 10 vor 20) und löst anschließend den A- bzw. AAAA-Record des Ziel-Mailservers auf.',
          en: 'Every mail delivery starts with DNS: the sending MTA queries the destination MX record, selects the lowest preference number first (e.g., 10 before 20), and resolves its A or AAAA record.',
        },
        {
          de: 'Im Unternehmensnetzwerk arbeiten rekursive Resolver (z. B. interner DNS-Server/Unbound) für Clients und iterieren bei Cache-Miss über Root-Server (.) → TLD-Server (.de) → autoritativen Nameserver der Domain. Wichtig: Ein PTR-Record (Reverse DNS) ordnet einer IP wieder einen Hostnamen zu — viele Mailserver lehnen Einlieferungen ohne gültigen FCrDNS (Forward-Confirmed Reverse DNS) ab.',
          en: 'Corporate clients query a recursive resolver which iterates on cache miss through Root (.) → TLD (.de) → authoritative nameserver. A valid PTR (reverse DNS) matching forward DNS (FCrDNS) is often mandatory for mail deliverability.',
        },
      ],
      bulletPoints: [
        {
          de: 'A / AAAA: Hostname → IPv4 / IPv6 | CNAME: Alias (nie auf Zone-Apex oder MX-Ziel!)',
          en: 'A / AAAA: Hostname → IPv4 / IPv6 | CNAME: Alias (never on zone apex or MX target!)',
        },
        {
          de: 'MX: Zuständiger Mailserver inkl. Priorität | PTR: IP → Hostname (Reverse-Lookup)',
          en: 'MX: Mail exchanger with priority | PTR: IP → hostname (reverse lookup)',
        },
        {
          de: 'TXT: Freitext für SPF, DKIM-Public-Key, DMARC-Policy & Domain-Verifizierung',
          en: 'TXT: Text records hosting SPF, DKIM public keys, DMARC policies & domain verification',
        },
      ],
      formulaOrCommand: 'dig +short MX example.de && dig +short TXT _dmarc.example.de',
    },
    {
      heading: {
        de: '2. SPF & DKIM im Zusammenspiel',
        en: '2. How SPF & DKIM Work Together',
      },
      paragraphs: [
        {
          de: 'SPF (RFC 7208) steht als genau EIN TXT-Record auf der Domain (z. B. `v=spf1 ip4:203.0.113.10 include:_spf.m365.example -all`). Er schützt gegen gefälschte Server-IPs, bricht aber bei klassischer E-Mail-Weiterleitung (Forwarding), weil die IP des Weiterleiters nicht im SPF der Originaldomain steht. Beachte außerdem das strikte DNS-Lookup-Limit von maximal 10 DNS-Abfragen pro SPF-Prüfung!',
          en: 'SPF (RFC 7208) is published as a single TXT record (e.g., `v=spf1 ip4:203.0.113.10 -all`). It stops unauthorized sending IPs but breaks on simple forwarding because the forwarder IP is not authorized. SPF also enforces a hard maximum of 10 DNS lookups.',
        },
        {
          de: 'DKIM (RFC 6376) signiert ausgewählte Header (From, Subject, Date) und den Body-Hash mit dem Private Key des sendenden Mailservers. Der Empfänger holt den Public Key aus `<selector>._domainkey.<domain>` und prüft die Signatur. Vorteil: DKIM übersteht E-Mail-Weiterleitungen und beweist zusätzlich die Nachrichten-Integrität.',
          en: 'DKIM (RFC 6376) signs selected headers and a body hash with the sender private key. Receivers fetch the public key from `<selector>._domainkey.<domain>`. Unlike SPF, DKIM survives mail forwarding and proves message integrity.',
        },
      ],
      bulletPoints: [
        {
          de: 'SPF-Qualifizierer: `-all` (Hardfail/ablehnen), `~all` (Softfail/markieren), `?all` (Neutral), `+all` (gefährlich — erlaubt allen!).',
          en: 'SPF qualifiers: `-all` (Hardfail), `~all` (Softfail), `?all` (Neutral), `+all` (dangerous — allows everyone!).',
        },
        {
          de: 'Zwei separate `v=spf1`-TXT-Records auf derselben Domain erzeugen einen `PermError` (Prüfungs-Lieblingsfehler!).',
          en: 'Two separate `v=spf1` TXT records on the same domain cause a `PermError` (classic exam trap!).',
        },
      ],
      formulaOrCommand: 'v=spf1 ip4:198.51.100.25 include:spf.protection.outlook.com -all',
    },
    {
      heading: {
        de: '3. DMARC & DNSSEC — Durchsetzung & Vertrauenskette',
        en: '3. DMARC & DNSSEC — Enforcement & Chain of Trust',
      },
      paragraphs: [
        {
          de: 'Ohne DMARC kann ein Angreifer trotzdem eine fremde `Header-From`-Adresse fälschen, während er seine eigene Domain im `Envelope-From` nutzt (SPF bestünde dann für die Angreifer-Domain!). DMARC (veröffentlicht unter `_dmarc.<domain>`) verlangt deshalb Alignment: Mindestens SPF ODER DKIM muss bestehen UND dieselbe Domain betreffen wie das sichtbare `From:`-Feld.',
          en: 'Without DMARC, attackers can spoof the visible `Header-From` while using their own domain in `Envelope-From` (passing SPF!). DMARC (`_dmarc.<domain>`) requires alignment: SPF OR DKIM must pass AND align with the visible `From:` domain.',
        },
        {
          de: 'DNSSEC schützt den DNS-Transport selbst vor Manipulationen (Cache Poisoning / Kaminsky-Angriff), indem Zonen-Einträge mit `RRSIG` digital signiert werden. Über `DNSKEY` und den in der Elternzone hinterlegten `DS`-Record entsteht eine lückenlose Vertrauenskette bis zur Root-Zone. Achtung: DNSSEC bietet KEINE Vertraulichkeit — für verschlüsselte DNS-Anfragen nutzt man DoT (TCP 853) oder DoH (TCP 443).',
          en: 'DNSSEC prevents DNS spoofing and cache poisoning by signing RRsets with `RRSIG`, validated via `DNSKEY` and parent `DS` records up to the root zone. Crucial exam distinction: DNSSEC does NOT encrypt DNS queries — confidentiality requires DoT (TCP 853) or DoH (TCP 443).',
        },
      ],
      bulletPoints: [
        {
          de: 'DMARC-Rollout in der Praxis: 1. `p=none` + `rua=` (Monitoring) → 2. `p=quarantine` (Spam-Ordner) → 3. `p=reject` (hart abweisen).',
          en: 'DMARC rollout stages: 1. `p=none` + `rua=` (monitor) → 2. `p=quarantine` (spam folder) → 3. `p=reject` (block).',
        },
        {
          de: 'DNSSEC = Integrität + Authentizität (Signatur). DoT/DoH = Vertraulichkeit (TLS-Verschlüsselung).',
          en: 'DNSSEC = integrity + authenticity (signatures). DoT/DoH = confidentiality (TLS encryption).',
        },
      ],
      formulaOrCommand: '_dmarc.firma.de TXT "v=DMARC1; p=reject; adkim=s; aspf=r; rua=mailto:dmarc@firma.de"',
    },
  ],
  ihkDeepDive: {
    heading: {
      de: 'IHK-Prüfer-Checkliste (AP2 Systemintegration)',
      en: 'IHK Examiner Checklist (AP2 System Integration)',
    },
    points: [
      {
        de: 'SPF allein prüft nur `Return-Path` (Envelope-From), nicht das im Mailclient angezeigte `From:` — erst DMARC schließt diese Lücke durch Alignment.',
        en: 'SPF alone checks only `Return-Path` (Envelope-From), not visible `From:` — DMARC closes that gap via alignment.',
      },
      {
        de: 'DNS nutzt standardmäßig UDP 53 für normale Anfragen, aber TCP 53 für Zonentransfers (AXFR/IXFR) und große Antworten (z. B. DNSSEC-Signaturen > 512 Byte).',
        en: 'DNS uses UDP 53 for standard queries and TCP 53 for zone transfers (AXFR/IXFR) and oversized responses (e.g., DNSSEC).',
      },
      {
        de: 'Transportverschlüsselung zwischen Mailservern erfolgt über STARTTLS (SMTP Port 25/587) — nicht über DKIM! DKIM signiert nur, verschlüsselt aber keinen Mailinhalt.',
        en: 'Mail transport encryption uses STARTTLS (SMTP 25/587), NOT DKIM! DKIM only signs; it never encrypts message bodies.',
      },
    ],
  },
  interactiveLab: {
    type: 'crypto_firewall',
    preset: 'tls_pki',
    prompt: {
      de: 'Teste im Krypto- & Zertifikats-Labor, wie asymmetrische Signaturen (Prinzip wie DKIM & DNSSEC) Integrität und Authentizität beweisen, ohne Daten zu verschlüsseln.',
      en: 'Explore in the Crypto & PKI lab how asymmetric signatures (same principle as DKIM & DNSSEC) prove integrity and authenticity without encrypting payloads.',
    },
  },
  commonMistakes: [
    {
      wrongThought: {
        de: '„DNSSEC verschlüsselt unsere DNS-Abfragen, damit der ISP nicht mitlesen kann.“',
        en: '"DNSSEC encrypts our DNS queries so the ISP cannot read them."',
      },
      rightUnderstanding: {
        de: 'Falsch! DNSSEC signiert DNS-Antworten lediglich gegen Manipulation (Integrität & Authentizität). Für Verschlüsselung (Vertraulichkeit) brauchst du DoT (Port 853) oder DoH (Port 443).',
        en: 'False! DNSSEC only signs DNS answers against tampering (integrity & authenticity). Encryption requires DoT (853) or DoH (443).',
      },
    },
    {
      wrongThought: {
        de: '„Für unseren neuen Newsletter-Dienst lege ich einfach einen zweiten v=spf1-TXT-Record an.“',
        en: '"I will just add a second v=spf1 TXT record for our new newsletter provider."',
      },
      rightUnderstanding: {
        de: 'Ein zweiter SPF-Record macht BEIDE ungültig (`PermError`). Stattdessen muss der neue Dienst per `include:` in den bestehenden einzigen SPF-Record aufgenommen werden (max. 10 Lookups beachten).',
        en: 'A second SPF record invalidates BOTH (`PermError`). Always merge providers into a single `v=spf1` record via `include:` (staying within 10 lookups).',
      },
    },
    {
      wrongThought: {
        de: '„DKIM verschlüsselt unsere E-Mails Ende-zu-Ende.“',
        en: '"DKIM encrypts our emails end-to-end."',
      },
      rightUnderstanding: {
        de: 'DKIM erzeugt nur eine digitale Signatur (Hash + Private Key). Für Ende-zu-Ende-Verschlüsselung von E-Mails sind S/MIME oder PGP/GPG nötig.',
        en: 'DKIM only adds a digital signature (hash + private key). End-to-end email encryption requires S/MIME or PGP/GPG.',
      },
    },
  ],
  workedExample: {
    title: {
      de: 'Praxis-Analyse: Warum lehnt der Kunden-Mailserver unsere Rechnungs-Mail ab?',
      en: 'Case Analysis: Why did the customer mail server reject our invoice email?',
    },
    steps: [
      {
        de: '1. DNS-Prüfung mit `dig TXT firma.de` zeigt zwei Einträge: `v=spf1 ip4:198.51.100.10 -all` UND `v=spf1 include:mailgun.org ~all`.',
        en: '1. Running `dig TXT firma.de` reveals two entries: `v=spf1 ip4:198.51.100.10 -all` AND `v=spf1 include:mailgun.org ~all`.',
      },
      {
        de: '2. Auswirkung: Empfänger meldet `spf=permerror`. Da außerdem kein DKIM-Key für Mailgun hinterlegt war und `_dmarc.firma.de` auf `p=reject` steht, wird die Mail sofort abgewiesen.',
        en: '2. Impact: Receiver logs `spf=permerror`. Without DKIM for Mailgun and with `_dmarc.firma.de` set to `p=reject`, the message is immediately rejected.',
      },
      {
        de: '3. Fix: Beide Einträge zu einem einzigen TXT-Record verschmelzen (`v=spf1 ip4:198.51.100.10 include:mailgun.org -all`) UND DKIM-Selector für Mailgun veröffentlichen.',
        en: '3. Fix: Merge into one TXT record (`v=spf1 ip4:198.51.100.10 include:mailgun.org -all`) AND publish the Mailgun DKIM selector.',
      },
    ],
    result: {
      de: 'Ergebnis: `Authentication-Results: spf=pass; dkim=pass; dmarc=pass (p=REJECT)` — Rechnungen landen zuverlässig im Posteingang und Phisher bleiben ausgesperrt.',
      en: 'Result: `Authentication-Results: spf=pass; dkim=pass; dmarc=pass (p=REJECT)` — legitimate invoices deliver cleanly while spoofers stay blocked.',
    },
  },
  miniChecks: [
    {
      question: {
        de: 'Welches Schutzziel gewährleistet DNSSEC für DNS-Antworten NICHT?',
        en: 'Which security goal does DNSSEC NOT provide for DNS responses?',
      },
      options: [
        { de: 'Integrität der Ressourcen-Einträge', en: 'Integrity of resource records' },
        { de: 'Authentizität der antwortenden Zone', en: 'Authenticity of the answering zone' },
        { de: 'Vertraulichkeit (Verschlüsselung der DNS-Anfrage)', en: 'Confidentiality (encryption of DNS queries)' },
      ],
      correctIndex: 2,
      feedback: {
        de: 'Richtig! DNSSEC signiert Antworten kryptografisch (Integrität & Authentizität), verschlüsselt aber den DNS-Verkehr nicht (dafür gibt es DoT/DoH).',
        en: 'Correct! DNSSEC signs records (integrity & authenticity) without encrypting queries (which requires DoT/DoH).',
      },
    },
    {
      question: {
        de: 'Eine E-Mail wird über einen Mailing-Weiterleiter geschickt, weshalb SPF fehlschlägt. Warum besteht DMARC trotzdem?',
        en: 'An email is forwarded so SPF fails. Why can DMARC still pass?',
      },
      options: [
        { de: 'Weil eine gültige und aligned DKIM-Signatur vorhanden ist (ODER-Logik in DMARC)', en: 'Because a valid, aligned DKIM signature is present (DMARC OR logic)' },
        { de: 'Weil DMARC bei SPF-Fehlern immer automatisch `pass` zurückgibt', en: 'Because DMARC always defaults to pass on SPF failure' },
        { de: 'Weil der MX-Record die Priorität 10 hat', en: 'Because the MX record has priority 10' },
      ],
      correctIndex: 0,
      feedback: {
        de: 'Genau! Für `dmarc=pass` genügt es, wenn ENTWEDER SPF ODER DKIM besteht und zum `Header-From` aligned ist — genau deshalb ist DKIM bei Weiterleitungen unverzichtbar.',
        en: 'Exactly! `dmarc=pass` requires EITHER SPF OR DKIM to pass and align with `Header-From` — making DKIM vital across forwarding.',
      },
    },
    {
      question: {
        de: 'Welche DMARC-Policy sollte beim erstmaligen Rollout in einer großen Firma ZUERST gesetzt werden, um keine legitimen Mails versehentlich zu blockieren?',
        en: 'Which DMARC policy should be set FIRST during initial enterprise rollout to avoid blocking legitimate mail?',
      },
      options: [
        { de: 'p=reject', en: 'p=reject' },
        { de: 'p=none (mit rua-Reporting)', en: 'p=none (with rua reporting)' },
        { de: 'p=blockall', en: 'p=blockall' },
      ],
      correctIndex: 1,
      feedback: {
        de: 'Perfekt! Mit `p=none; rua=mailto:...` sammelst du zuerst Berichte über alle echten Absender (ERP, CRM, Newsletter), bevor du über `quarantine` auf `reject` hochstufst.',
        en: 'Spot on! Starting with `p=none; rua=mailto:...` reveals all legitimate senders before escalating to `quarantine` and `reject`.',
      },
    },
  ],
  nextAction: {
    label: {
      de: 'Jetzt im Incident Terminal echte DNS- & Netzwerk-Störungen lösen',
      en: 'Troubleshoot real DNS & network incidents in Incident Terminal',
    },
    targetView: 'game-incident-terminal',
  },
};
