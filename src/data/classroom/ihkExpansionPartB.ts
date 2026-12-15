import type { ClassroomLesson } from '../../types/classroom';

/**
 * 5 High-Yield IHK FISI Lessons (Part B, Orders 69–73):
 * 69. Webserver, Reverse Proxy & Loadbalancing (Nginx, L4/L7, TLS-Offloading) [ap2 · LF10a]
 * 70. Identitäts- & Zugangskontrolle: MFA, SSO (OAuth2/OIDC/SAML), 802.1X & RADIUS [ap2 · LF11a]
 * 71. Logging, SIEM, IDS/IPS & Incident Response [ap2 · LF11a]
 * 72. Moderne Storage-Technologien: Thin Provisioning, Snapshots, Dedup & Immutable Backups [ap2 · LF7]
 * 73. WiSo-Vollpaket: Marktwirtschaft, Preisbildung, Kaufvertragsstörungen & Mahnverfahren [pruefung · LF1]
 */
export const IHK_EXPANSION_LESSONS_B: ClassroomLesson[] = [
  // =========================================================================
  // 69. WEBSERVER, REVERSE PROXY & LOADBALANCING
  // =========================================================================
  {
    id: 'les_ihk_reverse_proxy_loadbalancer',
    order: 69,
    stage: 'ap2',
    lernfeld: 'lf10a',
    subject: 'netzwerk',
    moduleId: 'M4',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 21,
    title: {
      de: 'Webserver, Reverse Proxy & Loadbalancing: Nginx/Apache, TLS-Offloading & Statuscodes',
      en: 'Web Servers, Reverse Proxy & Load Balancing: Nginx/Apache, TLS Offloading & HTTP Codes',
    },
    subtitle: {
      de: 'Forward vs. Reverse Proxy, Layer-4 vs. Layer-7 Loadbalancer, Health-Checks, Caching & HTTP 2xx–5xx',
      en: 'Forward vs. reverse proxy, Layer-4 vs. Layer-7 load balancers, health checks, caching & HTTP 2xx–5xx',
    },
    keyTakeaway: {
      de: 'Ein Forward Proxy schützt und filtert Clients beim Weg ins Internet; ein Reverse Proxy / Loadbalancer steht schützend vor eigenen Servern, beendet TLS zentral und verteilt Last per Health-Check auf gesunde Backends!',
      en: 'A forward proxy sits in front of clients heading to the internet; a reverse proxy / load balancer protects backend servers, terminates TLS centrally, and routes traffic only to healthy nodes!',
    },
    learningObjectives: [
      {
        de: 'Forward Proxy und Reverse Proxy anhand von Position, Schutzziel und Einsatzszenario zweifelsfrei unterscheiden',
        en: 'Clearly distinguish Forward Proxy vs. Reverse Proxy by placement, purpose, and use case',
      },
      {
        de: 'Layer-4- und Layer-7-Loadbalancing sowie typische Verteilungsalgorithmen (Round Robin, Least Connections, IP-Hash) bewerten',
        en: 'Evaluate Layer-4 vs. Layer-7 load balancing and algorithms (Round Robin, Least Connections, IP Hash)',
      },
      {
        de: 'TLS-Offloading, Active Health-Checks, Caching und Sticky Sessions in produktiven Web-Architekturen erklären',
        en: 'Explain TLS offloading, active health checks, caching, and sticky sessions in production web stacks',
      },
      {
        de: 'Wichtige HTTP-Statuscodes (200, 301, 401, 403, 404, 500, 502, 503, 504) bei der Störungssuche richtig deuten',
        en: 'Diagnose common HTTP status codes (200, 301, 401, 403, 404, 500, 502, 503, 504) during outages',
      },
    ],
    everydayAnalogy: {
      title: {
        de: 'Der Empfangschef im riesigen Restaurant',
        en: 'The Host at a Busy Restaurant',
      },
      story: {
        de: 'Stell dir ein riesiges Restaurant mit vier Köchen in der Küche vor. Du als Gast gehst niemals selbst an den Herd — vorn steht ein freundlicher Empfangschef (Reverse Proxy & Loadbalancer). Er nimmt deine Bestellung entgegen, schaut welcher Koch gerade am wenigsten zu tun hat und merkt sofort, wenn ein Herd ausfällt, sodass kein Gast hungrig bleibt!',
        en: 'Imagine a huge restaurant with four chefs in the back. Guests never walk straight to the stove — a host (reverse proxy & load balancer) greets you at the door, sends orders to the least busy chef, and skips any broken stove automatically!',
      },
      simpleStory: [
        {
          de: 'Stell dir vor, deine Schule veranstaltet ein riesiges Sommerfest und tausend Kinder wollen gleichzeitig eine Portion Pommes. Wenn es nur eine einzige Fritteuse gibt und alle durcheinander rufen, bricht sofort Chaos aus und die Maschine geht kaputt. Deshalb stellt ihr fünf Helfer hinter die Theke und EINEN freundlichen Einweiser ganz nach vorn — das ist der Loadbalancer!',
          en: 'Imagine your school throws a huge summer festival and a thousand kids want fries at once. One fryer alone crashes immediately. So you put five helpers behind the counter and ONE smart greeter up front — that greeter is the load balancer!',
        },
        {
          de: 'Der Einweiser (Reverse Proxy) hat drei echte Superkräfte: Erstens versteckt er die Helfer hinten sicher hinter der Theke, sodass niemand aus der Menge einfach in die Küche rennt. Zweitens verteilt er jedes Kind immer an die Schlange, die gerade am kürzesten ist. Drittens prüft er alle paar Sekunden „Seid ihr noch alle da?“ — fällt ein Helfer kurz aus, schickt er automatisch niemanden mehr dorthin.',
          en: 'That greeter (reverse proxy) has three superpowers: first, they shield the kitchen helpers so crowds never run backstage. Second, they send every kid to the shortest line. Third, they check every few seconds "Are you still ready?" — if one helper steps out, nobody gets sent to their window.',
        },
        {
          de: 'Und noch ein Unterschied, den viele verwechseln: Ein Forward Proxy hilft DIR beim Rausgehen (wie ein Lehrer, der prüft, welche Webseiten Schüler besuchen dürfen). Ein Reverse Proxy schützt dagegen die SERVER der Firma vor den Besuchern von draußen!',
          en: 'And one key difference many mix up: a Forward Proxy helps YOU going outbound (like a school filter checking which sites kids may visit). A Reverse Proxy sits in front of the company’s SERVERS protecting them from outside visitors!',
        },
      ],
      howItWorksSteps: [
        {
          de: '1. Besucher trifft zuerst den Reverse Proxy (z. B. Nginx / HAProxy): Alle Anfragen an shop.firma.de landen auf Port 443 am Proxy in der DMZ.',
          en: '1. Traffic hits the Reverse Proxy (Nginx/HAProxy) first: Requests to shop.company.com arrive on port 443 in the DMZ.',
        },
        {
          de: '2. TLS-Offloading & Schutz: Der Proxy prüft das HTTPS-Zertifikat, entschlüsselt zentral und blockt kaputte oder bösartige HTTP-Anfragen (WAF).',
          en: '2. TLS offloading & protection: The proxy handles HTTPS certificates centrally and blocks malformed or malicious requests (WAF).',
        },
        {
          de: '3. Lastverteilung + Health-Check: Der Loadbalancer leitet die Anfrage an einen gesunden Backend-Webserver (z. B. Least Connections) weiter.',
          en: '3. Load balancing + health check: The balancer forwards the request to a healthy backend server (e.g., Least Connections).',
        },
        {
          de: '4. Antwort & Caching: Häufige Bilder oder CSS-Dateien liefert der Proxy blitzschnell aus dem eigenen Cache zurück, ohne die Datenbank zu belasten.',
          en: '4. Response & caching: Static images and CSS return straight from proxy cache without touching the database.',
        },
      ],
      ahaMoment: {
        de: 'Aha-Moment: Wenn im Browser „502 Bad Gateway“ erscheint, ist meist NICHT das Internet kaputt — der Reverse Proxy lebt noch, aber der Anwendungsserver dahinter ist abgestürzt oder nicht erreichbar!',
        en: 'Aha moment: Seeing "502 Bad Gateway" means the Reverse Proxy is alive — the backend app server behind it crashed or refused the connection!',
      },
      mapping: [
        { everyday: { de: 'Lehrer kontrolliert, wohin Schüler im Internet surfen dürfen', en: 'School filter controlling outbound student browsing' }, itConcept: { de: 'Forward Proxy (Client-seitig, Outbound-Filter & Cache)', en: 'Forward Proxy (client-side outbound filter & cache)' } },
        { everyday: { de: 'Empfangschef schützt Küche und verteilt Bestellungen', en: 'Host shielding the kitchen and distributing orders' }, itConcept: { de: 'Reverse Proxy & Loadbalancer (Server-seitig in DMZ)', en: 'Reverse Proxy & Load Balancer (server-side in DMZ)' } },
        { everyday: { de: 'Alle 5 Sekunden rufen „Küche 2, alles ok?“', en: 'Checking "Kitchen 2, still ready?" every 5 seconds' }, itConcept: { de: 'Active Health-Check (HTTP GET /health)', en: 'Active Health Check (HTTP GET /health)' } },
        { everyday: { de: 'Stammkellner bedient immer denselben Tisch weiter', en: 'Same waiter always serves the same table' }, itConcept: { de: 'Sticky Sessions (Session Persistence per Cookie/IP)', en: 'Sticky Sessions (session persistence)' } },
      ],
    },
    glossary: [
      { term: 'Reverse Proxy', simpleExplanation: { de: 'Stellvertreter vor eigenen Web-/App-Servern (z. B. Nginx, HAProxy, Traefik). Verbirgt interne IPs, verwaltet Zertifikate und liefert Cache.', en: 'Server-side proxy (Nginx, HAProxy, Traefik) hiding backend IPs, managing TLS certificates, and caching responses.' } },
      { term: 'TLS-Offloading (Terminierung)', simpleExplanation: { de: 'Der Reverse Proxy übernimmt die rechenintensive HTTPS-Entschlüsselung zentral — dahinter werden Zertifikate nur an einer Stelle gepflegt (im internen Netz bei hohem Schutzbedarf ggf. Re-Encryption!).', en: 'Centralizing HTTPS decryption at the reverse proxy to simplify cert management (use TLS re-encryption inside high-security networks!).' } },
      { term: 'L4 vs. L7 Loadbalancing', simpleExplanation: { de: 'L4 verteilt blind nach IP + Port (sehr schnell, TCP/UDP); L7 liest HTTP-Header, URLs (/api vs. /shop) und Cookies (flexibler, WAF-fähig).', en: 'L4 routes by IP + port only (ultra-fast); L7 inspects HTTP URLs (/api vs. /shop), headers, and cookies (smart routing & WAF).' } },
      { term: 'HTTP 502 / 503 / 504', simpleExplanation: { de: '502 Bad Gateway = Backend antwortet fehlerhaft/tot; 503 Service Unavailable = überlastet/Wartung; 504 Gateway Timeout = Backend antwortet zu langsam.', en: '502 Bad Gateway = broken/dead upstream; 503 Service Unavailable = overloaded/maintenance; 504 Gateway Timeout = upstream too slow.' } },
      { term: 'Sticky Sessions', simpleExplanation: { de: 'Bindet einen Benutzer per Cookie an denselben Backend-Server (nötig, wenn Sessions lokal liegen — moderner: zentraler Session-Store wie Redis!).', en: 'Pins a user via cookie to one backend server (avoided in modern apps by sharing sessions in Redis!).' } },
    ],
    readingSections: [
      {
        heading: { de: 'Forward Proxy vs. Reverse Proxy: Der Klassiker in der DMZ', en: 'Forward Proxy vs. Reverse Proxy: The Classic DMZ Question' },
        paragraphs: [
          {
            de: 'Ein „Proxy“ ist immer ein Vermittler zwischen zwei Kommunikationspartnern. In der IHK-Prüfung entscheidet die Richtung, wer geschützt und verborgen wird: Beim Forward Proxy steht der Vermittler im Firmen-LAN auf Seite der Clients; beim Reverse Proxy steht er in der DMZ direkt vor den eigenen Web- und Anwendungsservern.',
            en: 'A proxy mediates between two sides. In IHK exams, direction defines the role: a Forward Proxy sits on the client side in the LAN; a Reverse Proxy sits in the DMZ directly in front of your servers.',
          },
        ],
        comparisonTable: {
          caption: { de: 'Forward Proxy vs. Reverse Proxy im direkten Vergleich', en: 'Forward Proxy vs. Reverse Proxy Comparison' },
          headers: [
            { de: 'Kriterium', en: 'Criterion' },
            { de: 'Forward Proxy', en: 'Forward Proxy' },
            { de: 'Reverse Proxy', en: 'Reverse Proxy' },
          ],
          rows: [
            [
              { de: 'Position im Netz', en: 'Placement' },
              { de: 'Vor den Clients (z. B. Firmen-LAN → Internet)', en: 'In front of clients (LAN → Internet)' },
              { de: 'Vor den Servern (Internet → DMZ → Backend)', en: 'In front of servers (Internet → DMZ → Backend)' },
            ],
            [
              { de: 'Wen verbirgt er?', en: 'Who does it hide?' },
              { de: 'Die IP-Adressen der internen Clients', en: 'Internal client IP addresses' },
              { de: 'Die internen Server, Ports & Technologien', en: 'Internal backend servers, ports & stack' },
            ],
            [
              { de: 'Hauptaufgaben', en: 'Main Tasks' },
              { de: 'URL-Filter, Jugendschutz, Virenscan, Surfen protokollieren', en: 'URL filtering, malware scan, outbound caching & logging' },
              { de: 'Loadbalancing, TLS-Offloading, WAF, Caching, Host-Routing', en: 'Load balancing, TLS offloading, WAF, caching, host routing' },
            ],
            [
              { de: 'Typische Software', en: 'Typical Software' },
              { de: 'Squid, Sophos Web Proxy', en: 'Squid, Sophos Web Proxy' },
              { de: 'Nginx, HAProxy, Traefik, Apache mod_proxy', en: 'Nginx, HAProxy, Traefik, Apache mod_proxy' },
            ],
          ],
        },
      },
      {
        heading: { de: 'Loadbalancing-Verfahren: L4 vs. L7 & Verteilungsalgorithmen', en: 'Load Balancing: Layer 4 vs. Layer 7 & Scheduling Algorithms' },
        paragraphs: [
          {
            de: 'Reicht ein einzelner Web- oder Anwendungsserver für wachsende Nutzerzahlen nicht mehr aus, skaliert man horizontal (Scale-Out: mehrere identische Server statt eines riesigen Servers). Ein Loadbalancer verteilt eingehende Anfragen intelligent und nimmt defekte Server per automatischem Health-Check aus der Rotation.',
            en: 'When one server hits its limit, teams scale out horizontally across multiple nodes behind a load balancer that continuously runs health checks and drains failed servers automatically.',
          },
        ],
        bulletPoints: [
          { de: 'Round Robin (Reihum): Verteilt Anfragen strikt 1 → 2 → 3 → 1 — ideal bei gleich starken Servern und gleich großen Anfragen (Weighted Round Robin bei ungleicher Hardware).', en: 'Round Robin: Cycles 1 → 2 → 3 → 1 — great for identical servers and uniform requests (Weighted Round Robin for mixed hardware).' },
          { de: 'Least Connections: Schickt neue Anfragen an den Server mit den aktuell wenigsten offenen Verbindungen — perfekt bei unterschiedlich langen Requests (z. B. PDF-Export vs. Startseite).', en: 'Least Connections: Routes to the server with fewest active connections — ideal when request durations vary widely.' },
          { de: 'IP-Hash / Cookie-Sticky: Ordnet denselben Client stets demselben Backend zu — Vorsicht bei Ausfall eines Knotens gehen lokale Sessions verloren (besser: zustandslose Backends + Redis-Cluster!).', en: 'IP Hash / Cookie Sticky: Pins a client to one backend — better design is stateless backends + shared Redis session store.' },
        ],
        formulaOrCommand: 'Nginx Upstream:  upstream app { least_conn; server 10.0.2.11:8080; server 10.0.2.12:8080; }',
      },
      {
        heading: { de: 'HTTP-Statuscodes im 2nd-Level-Support blitzschnell einordnen', en: 'Decoding HTTP Status Codes Quickly in 2nd-Level Support' },
        paragraphs: [
          {
            de: 'In Störungs-Tickets und Log-Analysen verrät die erste Ziffer des HTTP-Statuscodes sofort, wer schuld ist: 2xx = Erfolg, 3xx = Weiterleitung, 4xx = Fehler auf Client-Seite (falsche URL, fehlende Rechte), 5xx = Fehler auf Server- bzw. Proxy-Seite.',
            en: 'In support tickets and access logs, the leading HTTP digit pinpoints blame immediately: 2xx success, 3xx redirect, 4xx client error, 5xx server or proxy error.',
          },
        ],
        bulletPoints: [
          { de: '200 OK / 201 Created | 301 Moved Permanently (z. B. HTTP → HTTPS) / 304 Not Modified (Browser-Cache gültig).', en: '200 OK / 201 Created | 301 Moved Permanently (HTTP → HTTPS) / 304 Not Modified (valid cache).' },
          { de: '401 Unauthorized (nicht angemeldet / Login fehlt!) vs. 403 Forbidden (angemeldet, aber keine Berechtigung!) vs. 404 Not Found vs. 429 Too Many Requests (Rate-Limit).', en: '401 Unauthorized (not logged in!) vs. 403 Forbidden (logged in, lacking permission!) vs. 404 Not Found vs. 429 Too Many Requests.' },
          { de: '500 Internal Server Error (App-Absturz/Bug) | 502 Bad Gateway (Backend tot/falscher Port) | 503 Service Unavailable (überlastet/Wartung) | 504 Gateway Timeout (Backend braucht zu lange).', en: '500 Internal Server Error (app crash) | 502 Bad Gateway (dead backend) | 503 Service Unavailable (overloaded) | 504 Gateway Timeout (backend slow).' },
        ],
        deepDive: {
          de: 'IHK-Prüfungsfalle 401 vs. 403: 401 heißt eigentlich „Unauthenticated“ (Wer bist du? Bitte anmelden!). 403 heißt „Forbidden“ (Ich weiß, wer du bist, aber du darfst hier nicht rein!).',
          en: 'Exam trap 401 vs. 403: 401 means "Unauthenticated" (please log in); 403 means "Forbidden" (we know who you are, and access is denied).',
        },
      },
      {
        heading: { de: 'Kein SPOF am Eingang: Loadbalancer selbst redundant betreiben!', en: 'Avoiding a Proxy SPOF: Redundant Load Balancers' },
        paragraphs: [
          {
            de: 'Ein beliebter Planungsfehler: Drei redundante Webserver laufen hinter EINEM einzigen Nginx-Loadbalancer — stirbt dieser eine Proxy, ist die ganze Website trotzdem offline! Im Produktivbetrieb laufen daher immer zwei Reverse Proxies im Verbund (z. B. Keepalived / VRRP mit gemeinsamer virtueller IP oder DNS/Anycast-Balancing).',
            en: 'A classic architecture flaw: running three redundant web servers behind ONE single load balancer! Production always deploys redundant proxies paired via VRRP/Keepalived or Anycast.',
          },
        ],
        bulletPoints: [
          { de: 'Zwei Proxy-Nodes (HAProxy-01 & HAProxy-02) teilen sich per Keepalived/VRRP die öffentliche DMZ-IP.', en: 'Two proxy nodes share the DMZ virtual IP via Keepalived/VRRP.' },
          { de: 'X-Forwarded-For-Header: Damit Backend-Logs die echte Client-IP statt immer nur die Proxy-IP sehen, reicht der Reverse Proxy diesen Header kontrolliert weiter.', en: 'X-Forwarded-For header: Passes the real client IP to backend logs so audits do not show only the proxy IP.' },
          { de: 'TLS Re-Encryption (End-to-End): Bei hohem Schutzbedarf verschlüsselt der Proxy nach der Prüfung neu zum Backend (TLS bis zum Backend), damit im internen Netz kein Klartext fließt.', en: 'TLS Re-Encryption: In high-security environments, re-encrypt traffic from proxy to backend so no internal cleartext exists.' },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_http_401_403',
        sentenceBefore: { de: 'Ein Mitarbeiter ist korrekt im Intranet angemeldet, ruft aber die Admin-Seite auf und wird mangels Berechtigung abgewiesen. Der Server liefert den HTTP-Statuscode', en: 'A logged-in employee opens the admin page without admin rights. The server responds with HTTP status code' },
        sentenceAfter: { de: '.', en: '.' },
        options: [
          { de: '403 Forbidden', en: '403 Forbidden' },
          { de: '401 Unauthorized', en: '401 Unauthorized' },
          { de: '502 Bad Gateway', en: '502 Bad Gateway' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'Da die Identität bekannt ist (angemeldet), aber die Berechtigung fehlt, ist 403 Forbidden der korrekte Statuscode.',
          en: 'Because the user is authenticated yet lacks permission, 403 Forbidden is the right response.',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungskern AP2: Reverse Proxy & Scale-Out', en: 'IHK Exam Core AP2: Reverse Proxy & Scale-Out' },
      points: [
        { de: 'Scale-Up (vertikal = mehr CPU/RAM im selben Server, irgendwann Limit & SPOF) vs. Scale-Out (horizontal = mehr Server hinter Loadbalancer, hochverfügbar).', en: 'Scale-Up (bigger single server, hits ceiling & SPOF) vs. Scale-Out (multiple servers behind load balancer, HA).' },
        { de: 'Ein L7-Reverse-Proxy kann Anfragen je nach URL-Pfad verteilen (/api → API-Cluster, /static → Cache, /admin → nur internes VLAN!).', en: 'An L7 reverse proxy routes by URL path (/api → API pool, /static → cache, /admin → internal VLAN only!).' },
        { de: 'Vergiss im Hochverfügbarkeits-Konzept niemals, den Loadbalancer selbst doppelt (VRRP/Keepalived) auszulegen!', en: 'Never forget to make the load balancer itself redundant (VRRP/Keepalived) in HA architectures!' },
      ],
    },
    references: [
      {
        title: { de: 'Wikipedia: Reverse Proxy', en: 'Wikipedia: Reverse proxy' },
        url: 'https://de.wikipedia.org/wiki/Reverse_Proxy',
        source: 'Wikipedia',
        summary: { de: 'Aufgaben, Sicherheitsvorteile und Architektur von Reverse Proxies in der DMZ.', en: 'Tasks, security advantages, and DMZ architecture of reverse proxies.' },
      },
      {
        title: { de: 'MDN Web Docs: HTTP-Statuscodes', en: 'MDN Web Docs: HTTP response status codes' },
        url: 'https://developer.mozilla.org/de/docs/Web/HTTP/Status',
        source: 'MDN',
        summary: { de: 'Komplette Referenz aller HTTP-Statuscode-Klassen 1xx bis 5xx.', en: 'Complete reference of HTTP status code classes 1xx through 5xx.' },
      },
    ],
    interactiveLab: {
      type: 'packet_animator',
      preset: 'tls_13',
      prompt: {
        de: 'Verfolge den TLS-1.3-Handshake, den ein Reverse Proxy beim TLS-Offloading zentral für alle dahinterliegenden Webserver abwickelt.',
        en: 'Step through the TLS 1.3 handshake handled centrally by a reverse proxy during TLS offloading.',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Drei Webserver hinter einem Loadbalancer haben keinen Single Point of Failure mehr.“', en: '"Three web servers behind one load balancer have no SPOF anymore."' },
        rightUnderstanding: { de: 'Doch! Der einzelne Loadbalancer selbst ist jetzt der neue SPOF — er muss paarweise (z. B. per Keepalived/VRRP) betrieben werden.', en: 'Wrong! The single load balancer is now the new SPOF — run it as an HA pair (e.g. Keepalived/VRRP).' },
      },
      {
        wrongThought: { de: '„502 Bad Gateway bedeutet, der Benutzer hat eine falsche URL eingetippt.“', en: '"502 Bad Gateway means the user mistyped the URL."' },
        rightUnderstanding: { de: 'Eine falsche URL erzeugt 404 Not Found. 502 ist ein Server-Fehler: Der Reverse Proxy konnte vom Backend keine gültige Antwort erhalten.', en: 'A mistyped URL gives 404 Not Found. 502 is a server error where the reverse proxy received an invalid/no response from the upstream server.' },
      },
    ],
    workedExample: {
      title: { de: 'Störungsdiagnose: Webshop liefert plötzlich „502 Bad Gateway“', en: 'Troubleshooting: Webshop Suddenly Returns "502 Bad Gateway"' },
      steps: [
        { de: 'Symptom: Kunden erhalten auf https://shop.firma.de sofort eine Nginx-Fehlerseite „502 Bad Gateway“.', en: 'Symptom: Customers immediately see an Nginx "502 Bad Gateway" page on https://shop.company.com.' },
        { de: 'Einordnung: TLS-Zertifikat, DNS, Firewall Port 443 und der Nginx-Reverse-Proxy selbst funktionieren! Der Fehler liegt zwischen Nginx und dem Backend-Dienst.', en: 'Triage: DNS, firewall port 443, TLS, and Nginx itself are working! The fault lies between Nginx and the upstream app.' },
        { de: 'Log-Prüfung (/var/log/nginx/error.log): „connect() failed (111: Connection refused) while connecting to upstream 10.0.2.11:8080“.', en: 'Log check (/var/log/nginx/error.log): "connect() failed (111: Connection refused) while connecting to upstream 10.0.2.11:8080".' },
        { de: 'Ursache & Fix: Auf 10.0.2.11 prüfen wir systemctl status shop-app → Dienst nach OOM-Kill abgestürzt; Neustart + Health-Check auf 2. Node aktivieren.', en: 'Root cause & fix: On 10.0.2.11, systemctl status shop-app shows an OOM crash; restart service and ensure failover to node 2.' },
      ],
      result: { de: '502 sauber auf den abgestürzten Backend-Prozess (Port 8080) eingegrenzt statt unnötig DNS oder Firewall zu verdächtigen.', en: '502 cleanly isolated to the crashed backend process (port 8080) without wasting time on DNS or firewall.' },
    },
    miniChecks: [
      {
        question: { de: 'Welche Aufgabe übernimmt ein Reverse Proxy in der DMZ typischerweise?', en: 'Which task does a Reverse Proxy in the DMZ typically handle?' },
        options: [
          { de: 'TLS-Terminierung, Verbergen interner Server-IPs, Caching und Lastverteilung auf Backend-Server', en: 'TLS termination, hiding backend IPs, caching, and load balancing across backend servers' },
          { de: 'Blockieren von Social-Media-Webseiten für Mitarbeiter-PCs im Büro-LAN', en: 'Blocking social media websites for office employee PCs' },
          { de: 'Vergabe von IPv4-Adressen per DHCP-Broadcast', en: 'Assigning IPv4 addresses via DHCP broadcast' },
          { de: 'Ersetzen des lokalen RAID-Controllers', en: 'Replacing the local RAID controller' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! Outbound-Webfilter für Mitarbeiter sind Aufgabe eines Forward Proxy; der Reverse Proxy steht schützend vor den eigenen Servern.',
          en: 'Exactly! Outbound employee filtering belongs to a Forward Proxy; a Reverse Proxy protects your own servers.',
        },
      },
      {
        question: { de: 'Welcher Loadbalancing-Algorithmus eignet sich am besten, wenn manche Anfragen 20 ms und andere (z. B. Reports) 10 Sekunden dauern?', en: 'Which load-balancing algorithm works best when some requests take 20 ms and others (reports) take 10 seconds?' },
        options: [
          { de: 'Least Connections (wählt den Server mit den wenigsten aktiven Verbindungen)', en: 'Least Connections (picks the server with fewest active connections)' },
          { de: 'Reines Round Robin ohne Gewichtung', en: 'Plain unweighted Round Robin' },
          { de: 'Zufallsauswahl ohne Health-Checks', en: 'Random choice without health checks' },
          { de: 'Statische Einzelroute auf Server 1', en: 'Static single route to Server 1' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! Bei ungleich langen Requests verhindert Least Connections, dass ein Server von langen Report-Jobs überlastet wird.',
          en: 'Right! With uneven request durations, Least Connections prevents one backend from choking on slow jobs.',
        },
      },
      {
        question: { de: 'Was bedeutet der HTTP-Statuscode 504 Gateway Timeout an einem Reverse Proxy?', en: 'What does HTTP status code 504 Gateway Timeout from a reverse proxy mean?' },
        options: [
          { de: 'Der Backend-Server hat nicht rechtzeitig innerhalb des Timeouts geantwortet (z. B. blockierte Datenbankabfrage).', en: 'The upstream backend server failed to respond within the proxy timeout (e.g., stuck DB query).' },
          { de: 'Das Passwort des Benutzers war falsch.', en: 'The user entered a wrong password.' },
          { de: 'Die gesuchte Datei existiert nicht.', en: 'The requested file does not exist.' },
          { de: 'Die Seite wurde dauerhaft auf eine neue Domain verschoben.', en: 'The page permanently moved to a new domain.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Exakt! Bei 504 kam zwar die Verbindung zustande, aber der Upstream-Server hing zu lange (z. B. SQL-Lock oder überlastete API).',
          en: 'Exactly! 504 means the upstream failed to reply in time (e.g., slow SQL lock or overloaded backend).',
        },
      },
    ],
    feynmanKeywords: ['Reverse Proxy', 'Forward Proxy', 'Loadbalancer', 'TLS-Offloading', 'Least Connections', 'HTTP 502'],
    nextAction: { label: { de: 'Störungsfälle im Incident Terminal lösen', en: 'Solve Incidents in Terminal' }, targetView: 'game-incident-terminal' },
  },

  // =========================================================================
  // 70. IDENTITÄTS- & NETZWERKZUGANGSKONTROLLE (MFA, SSO, 802.1X, RADIUS)
  // =========================================================================
  {
    id: 'les_ihk_iam_mfa_8021x',
    order: 70,
    stage: 'ap2',
    lernfeld: 'lf11a',
    subject: 'sicherheit',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 22,
    title: {
      de: 'Identitäts- & Zugangskontrolle: MFA, SSO (OAuth2/OIDC/SAML), RBAC, 802.1X & RADIUS',
      en: 'Identity & Network Access Control: MFA, SSO (OAuth2/OIDC/SAML), RBAC, 802.1X & RADIUS',
    },
    subtitle: {
      de: 'Wer darf rein? AAA, 3 Authentifizierungsfaktoren, FIDO2, Rollenrechte und Port-Sicherheit am Switch',
      en: 'Who gets in? AAA, the 3 authentication factors, FIDO2, role-based access, and switch port security',
    },
    keyTakeaway: {
      de: 'Echte MFA kombiniert mindestens ZWEI unterschiedliche Faktorkategorien (Wissen, Besitz, Sein). Im Firmennetz blockt IEEE 802.1X mit RADIUS fremde Laptops schon direkt an der Netzwerkdose!',
      en: 'True MFA combines at least TWO distinct factor categories (knowledge, possession, inherence). On the LAN, IEEE 802.1X with RADIUS blocks rogue laptops right at the switch port!',
    },
    learningObjectives: [
      {
        de: 'AAA (Authentication, Authorization, Accounting) sowie die 3 Authentifizierungsfaktoren (Wissen, Besitz, Sein) sicher anwenden',
        en: 'Apply AAA (Authentication, Authorization, Accounting) and the 3 authentication factors accurately',
      },
      {
        de: 'Single Sign-On (SSO) und den Unterschied zwischen OAuth 2.0 (Autorisierung), OpenID Connect (Identität) und SAML 2.0 erklären',
        en: 'Explain SSO and distinguish OAuth 2.0 (authorization), OpenID Connect (identity), and SAML 2.0',
      },
      {
        de: 'RBAC, Need-to-Know und Least Privilege bei der Rechtevergabe (IAM-Lifecycle) begründen',
        en: 'Justify RBAC, Need-to-Know, and Least Privilege across the identity lifecycle',
      },
      {
        de: 'Netzwerkzugangskontrolle (NAC) nach IEEE 802.1X mit Supplicant, Authenticator und RADIUS-Server (UDP 1812/1813) beschreiben',
        en: 'Describe Network Access Control (NAC) via IEEE 802.1X with Supplicant, Authenticator, and RADIUS server',
      },
    ],
    everydayAnalogy: {
      title: {
        de: 'Der Türsteher mit Geheimwort, Schlüsselkarte & Armband im Freizeitpark',
        en: 'The Club Bouncer with Secret Word, Keycard & Theme-Park Wristband',
      },
      story: {
        de: 'Stell dir ein geheimes Hauptquartier vor: Nur ein Passwort zu kennen reicht nicht, falls jemand mitgehört hat — deshalb verlangt die Tür dein Geheimwort (Wissen) UND deine persönliche Schlüsselkarte (Besitz). Und im Freizeitpark zeigst du einmal am Eingang dein Ticket vor und bekommst ein Armband (Single Sign-On), mit dem du danach alle Achterbahnen fahren darfst, ohne überall neu zu zahlen!',
        en: 'Imagine a secret HQ: knowing a password alone is risky if someone overheard it — so the door asks for your password (knowledge) AND your badge (possession). And at a theme park, you show your ticket once at the gate and get a wristband (Single Sign-On) that opens every ride automatically!',
      },
      simpleStory: [
        {
          de: 'Stell dir vor, du hast ein super sicheres Baumhaus. Früher reichte ein geheimes Losungswort („Bananenbrot“). Aber wenn ein Fremder das Wort aufschnappt, kommt er einfach rein! Deshalb baust du eine Zwei-Faktor-Tür (MFA): Wer reinwill, braucht ZWEI ganz verschiedene Beweise — zum Beispiel das geheime Passwort im Kopf (Wissen) PLUS einen echten Schlüssel in der Hosentasche (Besitz) oder seinen Fingerabdruck (Sein).',
          en: 'Imagine guarding a super-secret treehouse. A secret password alone fails if someone overhears it! So you build a Two-Factor Door (MFA): anyone entering must prove TWO different things — a password in their head (knowledge) PLUS a physical key in their pocket (possession) or a fingerprint (inherence).',
        },
        {
          de: 'Sobald jemand im Haus ist, greift die nächste Regel: Nicht jedes Kind darf an den Werkzeugkasten! Der Gärtner bekommt die Gießkanne, der Koch den Kochlöffel — jeder genau nur das, was er für seine Aufgabe wirklich braucht. Das nennen IT-Profis RBAC (Rollenbasierte Rechte) und Least Privilege (so wenig Rechte wie möglich).',
          en: 'Once inside, the next rule kicks in: not every kid gets the power tools! The gardener gets the watering can, the chef gets the spoon — everyone gets only what their job requires. IT pros call this RBAC (Role-Based Access Control) and Least Privilege.',
        },
        {
          de: 'Und was, wenn sich ein Fremder heimlich im Flur an eine freie Netzwerkdose anstöpselt? Genau dafür gibt es IEEE 802.1X (NAC): Der Switch lässt den Stecker zunächst wie eine geschlossene Schranke zu! Erst wenn der Laptop ein gültiges Firmen-Zertifikat vorzeigt und der zentrale Türsteher (RADIUS-Server) nickt, öffnet der Switch die Schranke ins Firmennetz — fremde Geräte landen automatisch im isolierten Gast-VLAN.',
          en: 'And what if a stranger quietly plugs into a wall jack in the hallway? That is where IEEE 802.1X (NAC) shines: the switch keeps the gate locked! Only after the laptop shows a valid company certificate and the central bouncer (RADIUS server) approves does the switch unlock the corporate VLAN — unknown devices get routed into an isolated guest VLAN.',
        },
      ],
      howItWorksSteps: [
        {
          de: '1. Identität prüfen (Authentication + MFA): Mindestens zwei verschiedene Faktoren (z. B. Passwort + FIDO2-Stick oder Authenticator-App) bestätigen: „Du bist wirklich Max.“',
          en: '1. Verify identity (Authentication + MFA): At least two distinct factors (e.g., password + FIDO2 key) prove who you are.',
        },
        {
          de: '2. Rechte zuweisen (Authorization / RBAC): Über die Rolle („Buchhaltung“) erhält Max nur genau die nötigen Zugriffe (Least Privilege).',
          en: '2. Grant rights (Authorization / RBAC): Max’s role ("Finance") grants strictly the minimum required permissions.',
        },
        {
          de: '3. Einmal anmelden für alle Apps (SSO): Ein Identity Provider (IdP) stellt signierte Tokens aus (OIDC/SAML), sodass Passwörter nicht in 20 Cloud-Apps dupliziert werden.',
          en: '3. Sign in once (SSO): A central Identity Provider (IdP) issues signed tokens (OIDC/SAML) so passwords are not duplicated across 20 apps.',
        },
        {
          de: '4. Netzwerkdose absichern (802.1X + RADIUS): Switch (Authenticator) fragt RADIUS-Server; gültige Firmen-Clients kommen ins LAN-VLAN, Gäste ins Gast-VLAN.',
          en: '4. Lock down switch ports (802.1X + RADIUS): The switch asks RADIUS; trusted company devices enter the LAN VLAN, guests land in the Guest VLAN.',
        },
      ],
      ahaMoment: {
        de: 'Aha-Moment: Passwort + Sicherheitsfrage ist KEINE echte 2FA (beides ist nur „Wissen“!). Erst zwei verschiedene Kategorien — wie Passwort (Wissen) + FIDO2-Hardware-Token (Besitz) — machen Phishing fast unmöglich!',
        en: 'Aha moment: Password + security question is NOT real 2FA (both are just "knowledge"!). Only two distinct categories — like password (knowledge) + FIDO2 hardware key (possession) — defeat phishing!',
      },
      mapping: [
        { everyday: { de: 'Geheimwort + persönlicher Schlüssel', en: 'Secret password + personal physical key' }, itConcept: { de: 'Multi-Faktor-Authentifizierung (Wissen + Besitz)', en: 'Multi-Factor Authentication (Knowledge + Possession)' } },
        { everyday: { de: 'Freizeitpark-Armband für alle Fahrgeschäfte', en: 'Theme-park wristband opening every ride' }, itConcept: { de: 'Single Sign-On (SSO via SAML 2.0 / OIDC)', en: 'Single Sign-On (SSO via SAML 2.0 / OIDC)' } },
        { everyday: { de: 'Schranke am Parkplatz öffnet erst nach Prüfen der Chipkarte', en: 'Parking gate opens only after verifying badge' }, itConcept: { de: 'IEEE 802.1X Network Access Control (NAC)', en: 'IEEE 802.1X Network Access Control (NAC)' } },
        { everyday: { de: 'Ausweis beim Verlassen der Firma sofort einziehen', en: 'Collecting the ID badge on an employee’s last day' }, itConcept: { de: 'IAM Offboarding (Deprovisioning / Account sperren)', en: 'IAM Offboarding (Deprovisioning / account disable)' } },
      ],
    },
    glossary: [
      { term: 'AAA-Prinzip', simpleExplanation: { de: 'Authentication (Wer bist du?), Authorization (Was darfst du?), Accounting (Protokollierung: Wer hat wann was getan?).', en: 'Authentication (who are you?), Authorization (what may you do?), Accounting (auditing who did what and when).' } },
      { term: 'FIDO2 / WebAuthn (Passkeys)', simpleExplanation: { de: 'Phishing-resistente asymmetrische Authentifizierung per Hardware-Key (z. B. YubiKey) oder TPM — prüft die echte Domain kryptografisch!', en: 'Phishing-resistant public-key auth via hardware key or TPM — cryptographically binds login to the real domain!' } },
      { term: 'OAuth 2.0 vs. OpenID Connect (OIDC)', simpleExplanation: { de: 'OAuth 2.0 delegiert Zugriffsrechte (Autorisierung: „App X darf meinen Kalender lesen“); OIDC baut darauf auf und liefert die Identität (Authentifizierung per ID-Token/JWT).', en: 'OAuth 2.0 delegates access (authorization); OIDC builds on top to verify user identity via an ID Token (JWT).' } },
      { term: 'IEEE 802.1X (3 Rollen)', simpleExplanation: { de: 'Supplicant (Client/Laptop), Authenticator (Switch oder WLAN-AP) und Authentication Server (RADIUS-Server mit AD/PKI).', en: 'Supplicant (client device), Authenticator (switch or Wi-Fi AP), and Authentication Server (RADIUS backed by AD/PKI).' } },
      { term: 'Least Privilege & RBAC', simpleExplanation: { de: 'Jeder Benutzer erhält nur über seine Rolle (RBAC) das absolute Minimum an Rechten — verhindert großen Schaden bei kompromittierten Konten.', en: 'Users receive strictly the minimal permissions needed via roles (RBAC), limiting blast radius if compromised.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die 3 Authentifizierungsfaktoren, MFA & Phishing-Resistenz', en: 'The 3 Authentication Factors, MFA & Phishing Resistance' },
        paragraphs: [
          {
            de: 'Passwörter allein gelten heute nach BSI-Grundschutz und Zero-Trust-Richtlinien als unzureichend (Credential Stuffing, Phishing, Brute Force). Eine echte Multi-Faktor-Authentifizierung (MFA) verlangt zwingend Faktoren aus mindestens zwei verschiedenen Kategorien.',
            en: 'Passwords alone fail modern BSI and Zero Trust standards due to phishing and credential stuffing. True MFA requires factors from at least two separate categories.',
          },
        ],
        comparisonTable: {
          caption: { de: 'Die 3 klassischen Faktoren & Sicherheitsvergleich moderner MFA-Methoden', en: 'The 3 Authentication Factors & MFA Security Comparison' },
          headers: [
            { de: 'Faktor-Kategorie', en: 'Factor Category' },
            { de: 'Beispiele', en: 'Examples' },
            { de: 'Stärke / Risiko', en: 'Strength / Risk' },
          ],
          rows: [
            [
              { de: 'Wissen (Knowledge)', en: 'Knowledge' },
              { de: 'Passwort, Passphrase, PIN', en: 'Password, passphrase, PIN' },
              { de: 'Anfällig für Phishing & Wiederverwendung', en: 'Vulnerable to phishing & reuse' },
            ],
            [
              { de: 'Besitz (Possession)', en: 'Possession' },
              { de: 'FIDO2-Key (YubiKey), Smartcard, TOTP-App, SMS', en: 'FIDO2 key, smartcard, TOTP app, SMS' },
              { de: 'FIDO2 phishing-resistent; SMS unsicher (SIM-Swapping!)', en: 'FIDO2 phishing-resistant; SMS weak (SIM swap!)' },
            ],
            [
              { de: 'Sein / Biometrie (Inherence)', en: 'Inherence (Biometrics)' },
              { de: 'Fingerabdruck, Gesichtserkennung (Windows Hello)', en: 'Fingerprint, face unlock (Windows Hello)' },
              { de: 'Sehr bequem, aber biometrisches Merkmal nicht änderbar!', en: 'Convenient, yet biometrics cannot be reset if leaked!' },
            ],
          ],
        },
        deepDive: {
          de: 'Prüfungsfalle SMS-TAN & Push-Fatigue: SMS-Codes lassen sich durch SIM-Swapping abfangen, und normale TOTP-Codes oder Push-Bestätigungen können von modernen Adversary-in-the-Middle-Phishing-Proxys abgegriffen werden. Nur FIDO2/Passkeys und Smartcards (EAP-TLS) sind wirklich phishing-resistent!',
          en: 'Exam point (SMS & Push Fatigue): SMS is vulnerable to SIM-swapping and TOTP/push prompts can be phished via AitM proxies. Only FIDO2/Passkeys and client certificates are truly phishing-resistant!',
        },
      },
      {
        heading: { de: 'Single Sign-On (SSO): SAML 2.0, OAuth 2.0 & OpenID Connect (OIDC)', en: 'Single Sign-On (SSO): SAML 2.0, OAuth 2.0 & OpenID Connect' },
        paragraphs: [
          {
            de: 'In Unternehmen mit dutzenden Cloud- und Intranet-Diensten (M365, Ticketsystem, Wiki, GitLab) ist zentrales Single Sign-On über einen Identity Provider (IdP, z. B. Microsoft Entra ID, Keycloak, AD FS) unverzichtbar: Mitarbeiter merken sich nur noch eine abgesicherte Anmeldung — und beim Ausscheiden eines Mitarbeiters genügt ein einziger Klick im IdP, um sämtliche Zugänge sofort zu sperren!',
            en: 'Across dozens of SaaS and internal apps, central SSO via an Identity Provider (Entra ID, Keycloak) gives users one secure login and lets IT revoke all access in one click during offboarding.',
          },
        ],
        bulletPoints: [
          { de: 'SAML 2.0 (XML-basiert): Klassischer Enterprise-SSO-Standard zwischen Identity Provider (IdP) und Service Provider (SP) über signierte XML-Assertions.', en: 'SAML 2.0 (XML-based): Classic enterprise SSO between Identity Provider (IdP) and Service Provider (SP).' },
          { de: 'OAuth 2.0 (Autorisierung!): Erteilt einer App per Access-Token begrenzte Rechte im Namen des Nutzers — ohne das Benutzerpasswort weiterzugeben.', en: 'OAuth 2.0 (Authorization!): Grants scoped API permissions via Access Tokens without exposing the user’s password.' },
          { de: 'OpenID Connect / OIDC (Authentifizierung auf OAuth 2.0): Fügt ein signiertes JSON Web Token (ID-Token / JWT) hinzu — moderner Standard für Web- & Mobile-SSO.', en: 'OpenID Connect / OIDC (Authentication on OAuth 2.0): Adds a signed JWT ID Token — modern standard for web & mobile SSO.' },
        ],
        formulaOrCommand: 'OAuth 2.0 = „Darf diese App das?“ (Autorisierung)   |   OIDC / SAML = „Wer bist du?“ (Authentifizierung)',
      },
      {
        heading: { de: 'Netzwerkzugangskontrolle (NAC): IEEE 802.1X & RADIUS im Detail', en: 'Network Access Control (NAC): IEEE 802.1X & RADIUS' },
        paragraphs: [
          {
            de: 'Was nützt die beste Internet-Firewall, wenn ein Besucher im Besprechungsraum einfach sein privates Notebook an eine freie RJ45-Dose steckt? IEEE 802.1X sichert kabelgebundene Switch-Ports und Enterprise-WLAN (WPA2/WPA3-Enterprise) nach demselben Drei-Rollen-Modell ab.',
            en: 'A strong perimeter firewall cannot stop a visitor plugging an unknown laptop into a conference room wall jack. IEEE 802.1X secures both switch ports and WPA2/WPA3-Enterprise Wi-Fi using the same three-party model.',
          },
        ],
        bulletPoints: [
          { de: '1. Supplicant (Endgerät): Der Client (Laptop/IP-Telefon) liefert Zugangsdaten oder ein Maschinen-Zertifikat (EAP-TLS) per EAPoL an den Switch.', en: '1. Supplicant (Endpoint): Laptop or IP phone sends credentials or a machine certificate (EAP-TLS) via EAPoL.' },
          { de: '2. Authenticator (Switch / WLAN-AP): Hält den Port blockiert (nur EAP-Pakete dürfen durch) und leitet die Anfrage per RADIUS (UDP 1812) weiter.', en: '2. Authenticator (Switch / AP): Keeps the port blocked except for EAP traffic and forwards the check via RADIUS (UDP 1812).' },
          { de: '3. Authentication Server (RADIUS / NPS / FreeRADIUS): Prüft Zertifikat/Konto im Active Directory und sendet „Access-Accept“ (inkl. dynamischer VLAN-Zuweisung!) oder „Access-Reject“.', en: '3. Authentication Server (RADIUS): Validates against AD/PKI and returns Access-Accept (often assigning a dynamic VLAN!) or Access-Reject.' },
          { de: 'Geräte ohne 802.1X (z. B. alte Drucker): Fallback über MAB (MAC Authentication Bypass) in ein streng abgeschottetes Drucker-VLAN.', en: 'Non-802.1X devices (legacy printers): Fallback via MAB (MAC Authentication Bypass) into a tightly isolated Printer VLAN.' },
        ],
        formulaOrCommand: 'Client (Supplicant) ──EAPoL──▶ Switch (Authenticator) ──RADIUS UDP 1812──▶ RADIUS / AD / PKI',
      },
      {
        heading: { de: 'IAM-Lifecycle, RBAC & Privileged Access Management (PAM)', en: 'IAM Lifecycle, RBAC & Privileged Access Management (PAM)' },
        paragraphs: [
          {
            de: 'Viele reale Sicherheitsvorfälle passieren durch vergessene „Zombie-Konten“ ehemaliger Mitarbeiter oder durch Admins, die mit Domain-Admin-Rechten im Internet surfen und Mails lesen. Sauberes Identity & Access Management (IAM) regelt den gesamten Lebenszyklus jedes Kontos.',
            en: 'Many breaches stem from forgotten ex-employee "zombie accounts" or admins browsing email with Domain Admin tokens. Clean IAM governs every account from hiring to offboarding.',
          },
        ],
        bulletPoints: [
          { de: 'Joiner → Mover → Leaver: Automatische Rechteanpassung bei Abteilungswechsel (keine Rechte-Ansammlung / Privilege Creep!) und sofortige Sperrung am letzten Arbeitstag.', en: 'Joiner → Mover → Leaver: Strip old rights on role change (prevent privilege creep!) and immediately disable accounts on departure.' },
          { de: 'Admin-Trennung (Tiering): Normale E-Mail-/Büroarbeit erfolgt immer mit einem Standardkonto; ein separates Admin-Konto wird ausschließlich für Verwaltungsaufgaben genutzt.', en: 'Dedicated admin accounts: Daily email/web browsing runs on a standard user account; separate admin credentials are used strictly for administration.' },
          { de: 'Regelmäßige Rezertifizierung: Mindestens jährlich prüfen Abteilungsleiter, ob alle Rollen und Gruppenmitgliedschaften noch erforderlich sind.', en: 'Access reviews: Department leads periodically certify that group memberships and roles are still required.' },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_8021x_roles',
        sentenceBefore: { de: 'Im IEEE-802.1X-Modell übernimmt der Netzwerk-Switch, der den Port bis zur erfolgreichen RADIUS-Prüfung blockiert, die Rolle des', en: 'In the IEEE 802.1X model, the switch that blocks the port until RADIUS approves plays the role of the' },
        sentenceAfter: { de: '.', en: '.' },
        options: [
          { de: 'Authenticators', en: 'Authenticator' },
          { de: 'Supplicants', en: 'Supplicant' },
          { de: 'Authentication Servers', en: 'Authentication Server' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'Supplicant = Client/Laptop, Authenticator = Switch oder WLAN-Access-Point, Authentication Server = RADIUS-Server.',
          en: 'Supplicant = client, Authenticator = switch/AP, Authentication Server = RADIUS server.',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungskern AP2: IAM, MFA & 802.1X', en: 'IHK Exam Core AP2: IAM, MFA & 802.1X' },
      points: [
        { de: 'EAP-TLS mit gegenseitigen X.509-Zertifikaten (Server + Client) ist die sicherste 802.1X-Methode — ideal für Firmen-Laptops im LAN und WPA3-Enterprise-WLAN!', en: 'EAP-TLS with mutual X.509 certificates is the gold standard for 802.1X on corporate laptops and WPA3-Enterprise Wi-Fi!' },
        { de: 'RADIUS (UDP 1812/1813) vs. TACACS+ (TCP 49): RADIUS ist Standard für 802.1X/WLAN/VPN; TACACS+ wird klassisch für Router-/Switch-Admin-Logins genutzt (verschlüsselt das ganze Paket & prüft einzelne CLI-Befehle).', en: 'RADIUS (UDP 1812/1813) is standard for 802.1X/Wi-Fi/VPN; TACACS+ (TCP 49) excels at router/switch admin logins with per-command authorization.' },
        { de: 'Bei „Abteilungswechsel“ (Mover) immer alte Gruppen entfernen, sonst sammelt ein Mitarbeiter über Jahre unerlaubte Rechte an (Privilege Creep).', en: 'On role transfers (Movers), always remove legacy groups to prevent Privilege Creep.' },
      ],
    },
    references: [
      {
        title: { de: 'Wikipedia: IEEE 802.1X', en: 'Wikipedia: IEEE 802.1X' },
        url: 'https://de.wikipedia.org/wiki/IEEE_802.1X',
        source: 'Wikipedia',
        summary: { de: 'Aufbau der Port-basierten Netzwerkzugangskontrolle mit Supplicant, Authenticator und RADIUS.', en: 'Architecture of port-based NAC with Supplicant, Authenticator, and RADIUS.' },
      },
      {
        title: { de: 'BSI: Zwei-Faktor-Authentisierung & FIDO2', en: 'BSI: Two-Factor Authentication & FIDO2' },
        url: 'https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Cyber-Sicherheitsempfehlungen/Accountschutz/Zwei-Faktor-Authentisierung/zwei-faktor-authentisierung_node.html',
        source: 'BSI',
        summary: { de: 'Empfehlungen des BSI zu sicheren Authentifizierungsfaktoren und Passkeys.', en: 'BSI guidance on secure authentication factors and passkeys.' },
      },
    ],
    interactiveLab: {
      type: 'attack_defense_sim',
      preset: 'arp_spoof',
      prompt: {
        de: 'Sieh im Angriffs- & Abwehr-Simulator, wie ein fremdes Gerät im ungeschützten LAN Schaden anrichtet — genau solche Geräte stoppt 802.1X bereits am Switch-Port!',
        en: 'See in the attack simulator what a rogue device can do on an unprotected LAN — 802.1X stops it right at the switch port!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Passwort + persönliche Geheimfrage sind eine starke Zwei-Faktor-Authentifizierung.“', en: '"Password + secret security question is strong two-factor authentication."' },
        rightUnderstanding: { de: 'Falsch! Beide gehören zur selben Kategorie „Wissen“ — das ist nur 1-Faktor mit zwei Abfragen. Echte MFA braucht zwei verschiedene Kategorien (z. B. Wissen + Besitz).', en: 'False! Both belong to the "knowledge" category. True MFA requires at least two distinct categories (e.g., knowledge + possession).' },
      },
      {
        wrongThought: { de: '„MAC-Adressfilterung am Switch bietet denselben Schutz wie IEEE 802.1X.“', en: '"Switch MAC filtering offers the same security as IEEE 802.1X."' },
        rightUnderstanding: { de: 'Nein! Eine MAC-Adresse lässt sich in 5 Sekunden fälschen (MAC-Spoofing). Erst 802.1X mit Zertifikaten (EAP-TLS) schützt kryptografisch wirksam.', en: 'No! MAC addresses can be spoofed in 5 seconds. Only 802.1X with certificates (EAP-TLS) provides cryptographic security.' },
      },
    ],
    workedExample: {
      title: { de: 'Besucher steckt privaten Laptop im Besprechungsraum an die Netzwerkdose', en: 'Visitor Plugs Personal Laptop into Conference Room Wall Jack' },
      steps: [
        { de: '1. Der Switch-Port ist für IEEE 802.1X (EAP-TLS) konfiguriert und startet im gesperrten Zustand.', en: '1. The switch port enforces IEEE 802.1X (EAP-TLS) and starts in an unauthorized state.' },
        { de: '2. Der Switch (Authenticator) fordert per EAPoL ein gültiges Firmen-Maschinenzertifikat vom Laptop (Supplicant) an.', en: '2. The switch (Authenticator) challenges the laptop (Supplicant) for a valid corporate machine certificate.' },
        { de: '3. Der private Laptop besitzt kein Firmenzertifikat → der RADIUS-Server weist den Zugang zum internen Firmen-VLAN ab.', en: '3. The personal laptop lacks a corporate certificate → RADIUS rejects access to the internal corporate VLAN.' },
        { de: '4. Per dynamischer Fallback-Regel weist der Switch den Port automatisch dem isolierten Gast-VLAN (nur Internet Port 80/443, kein Zugriff auf Firmen-Server!) zu.', en: '4. Dynamic fallback assigns the port automatically to the isolated Guest VLAN (internet only, zero internal server access).' },
      ],
      result: { de: 'Das Firmennetz bleibt komplett geschützt, und der Gast bekommt dennoch sicher Internetzugang ohne manuellen IT-Eingriff.', en: 'The corporate LAN stays completely protected while the guest smoothly receives isolated internet access.' },
    },
    miniChecks: [
      {
        question: { de: 'Welche Kombination stellt eine ECHTE Multi-Faktor-Authentifizierung (MFA) dar?', en: 'Which combination represents TRUE Multi-Factor Authentication (MFA)?' },
        options: [
          { de: 'Passphrase (Wissen) + FIDO2-Hardware-Token (Besitz)', en: 'Passphrase (Knowledge) + FIDO2 Hardware Token (Possession)' },
          { de: 'Passwort + 4-stellige PIN', en: 'Password + 4-digit PIN' },
          { de: 'Benutzername + Passwort + Lieblingsfarbe', en: 'Username + Password + favorite color' },
          { de: 'Zwei verschiedene Passwörter hintereinander', en: 'Two separate passwords in a row' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! Passphrase (Wissen) und FIDO2-Stick (Besitz) stammen aus zwei verschiedenen Faktorkategorien — und sind zudem phishing-resistent.',
          en: 'Exactly! Passphrase (knowledge) and FIDO2 token (possession) come from two separate factor categories and resist phishing.',
        },
      },
      {
        question: { de: 'Was unterscheidet OpenID Connect (OIDC) von reinem OAuth 2.0?', en: 'What distinguishes OpenID Connect (OIDC) from plain OAuth 2.0?' },
        options: [
          { de: 'OAuth 2.0 regelt primär Autorisierung (Zugriffsrechte); OIDC ergänzt die Authentifizierung der Benutzeridentität über ein ID-Token (JWT).', en: 'OAuth 2.0 handles authorization (delegated access); OIDC adds user identity authentication via a signed ID Token (JWT).' },
          { de: 'OAuth 2.0 funktioniert nur im lokalen LAN ohne HTTPS.', en: 'OAuth 2.0 works only on local LANs without HTTPS.' },
          { de: 'OIDC ist ein reines Layer-2-Switch-Protokoll.', en: 'OIDC is purely a Layer-2 switch protocol.' },
          { de: 'OAuth 2.0 nutzt ausschließlich XML statt JSON.', en: 'OAuth 2.0 exclusively uses XML instead of JSON.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Perfekt! Merke: OAuth 2.0 = Berechtigung (Access Token), OIDC = Identität (ID Token) oben drauf.',
          en: 'Spot on! OAuth 2.0 = authorization (Access Token); OIDC = authentication (ID Token) built on top.',
        },
      },
      {
        question: { de: 'Über welche Ports kommuniziert ein Switch (Authenticator) standardmäßig mit einem RADIUS-Server?', en: 'Which default ports does a switch (Authenticator) use to talk to a RADIUS server?' },
        options: [
          { de: 'UDP 1812 (Authentifizierung) und UDP 1813 (Accounting)', en: 'UDP 1812 (Authentication) and UDP 1813 (Accounting)' },
          { de: 'TCP 22 (SSH)', en: 'TCP 22 (SSH)' },
          { de: 'UDP 53 (DNS)', en: 'UDP 53 (DNS)' },
          { de: 'TCP 389 (LDAP)', en: 'TCP 389 (LDAP)' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! UDP 1812 für Auth/Authorization und UDP 1813 für Accounting sind die offiziellen RADIUS-Ports.',
          en: 'Right! UDP 1812 (Auth) and UDP 1813 (Accounting) are the official RADIUS ports.',
        },
      },
    ],
    feynmanKeywords: ['AAA', 'MFA', 'FIDO2', 'OIDC', 'IEEE 802.1X', 'RADIUS'],
    nextAction: { label: { de: 'Security & IAM im Quiz testen', en: 'Test Security & IAM in Quiz' }, targetView: 'game-rapid-quiz' },
  },

  // =========================================================================
  // 71. LOGGING, SIEM, IDS/IPS & INCIDENT RESPONSE
  // =========================================================================
  {
    id: 'les_ihk_siem_logging_forensik',
    order: 71,
    stage: 'ap2',
    lernfeld: 'lf11a',
    subject: 'sicherheit',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 21,
    title: {
      de: 'Logging, SIEM, IDS/IPS & Incident Response: Angriffe erkennen & rechtssicher reagieren',
      en: 'Logging, SIEM, IDS/IPS & Incident Response: Detecting & Containing Attacks',
    },
    subtitle: {
      de: 'Zentrales Syslog-TLS, Log-Korrelation, NIDS vs. IPS (False Positive/Negative) & der 6-Phasen-Notfallplan',
      en: 'Central Syslog-TLS, SIEM correlation, NIDS vs. IPS (false positives/negatives) & 6-phase incident response',
    },
    keyTakeaway: {
      de: 'Prävention allein reicht nie: Ein SIEM führt Logs aller Systeme zeitlich synchron (NTP!) zusammen, ein IDS meldet verdächtigen Verkehr (passiv), ein IPS blockt aktiv — und bei einem Vorfall gilt immer erst Eindämmen & Beweise sichern, nicht blind ausschalten!',
      en: 'Prevention alone is never enough: SIEM correlates NTP-synced logs across all systems, IDS alerts passively, IPS blocks actively — and during an incident, contain and preserve evidence before wiping!',
    },
    learningObjectives: [
      {
        de: 'Zentrales Logging (Syslog/Syslog-TLS, NTP-Zeitsynchronisation) und die Korrelationsfunktion eines SIEM erklären',
        en: 'Explain centralized logging (Syslog-TLS, NTP sync) and SIEM event correlation',
      },
      {
        de: 'IDS (passiv) vs. IPS (aktiv/inline), Signatur- vs. Anomalieerkennung sowie False Positives & False Negatives sauber abgrenzen',
        en: 'Distinguish IDS (passive) vs. IPS (active/inline), signature vs. anomaly detection, and false positives/negatives',
      },
      {
        de: 'Die 6 Phasen des Incident-Response-Prozesses (Preparation → Lessons Learned) in der richtigen Reihenfolge anwenden',
        en: 'Apply the 6 phases of Incident Response (Preparation through Lessons Learned) in order',
      },
      {
        de: 'Erste-Hilfe-Regeln bei einem Ransomware-/Hacker-Vorfall (Netzwerk trennen statt Strom ziehen, 72h-DSGVO-Meldung) beachten',
        en: 'Follow first-responder rules during ransomware/intrusions (network isolate instead of pulling power, 72h GDPR notice)',
      },
    ],
    everydayAnalogy: {
      title: {
        de: 'Die Sicherheitszentrale mit Kameras, Rauchmelder & Sprinkleranlage',
        en: 'The Security Control Room with Cameras, Smoke Detector & Sprinklers',
      },
      story: {
        de: 'Stell dir ein großes Museum vor: Jeder Raum schreibt in ein Tagebuch, wann eine Tür aufgeht (Logs). Ein einzelner Eintrag ist harmlos — aber die Zentrale (SIEM) sieht sofort, wenn um 3 Uhr nachts erst das Kellerfenster aufgeht UND zwei Minuten später der Tresor-Code fünfmal falsch eingegeben wird! Ein IDS ist wie der Rauchmelder (schlägt Alarm), ein IPS ist wie die Sprinkleranlage (greift sofort selbst ein).',
        en: 'Imagine a large museum: every room keeps a door log. One entry looks harmless — but the central room (SIEM) instantly spots a cellar window opening at 3 AM followed two minutes later by five failed vault PINs! An IDS is a smoke detector (alerts), while an IPS is a sprinkler system (intervenes immediately).',
      },
      simpleStory: [
        {
          de: 'Stell dir vor, du bist Detektiv in einem großen Schulgebäude mit 50 Räumen. Wenn irgendwo etwas geklaut wird und jeder Raum sein eigenes Notizbuch auf dem Tisch liegen lässt, kann der Dieb das Buch einfach mitnehmen oder zerreißen! Deshalb schicken in der IT alle Server, Switches und Firewalls ihre Tagebuch-Zeilen sofort verschlüsselt in eine sichere Zentral-Schublade — das nennt man zentrales Logging und SIEM.',
          en: 'Imagine being a detective in a school with 50 rooms. If each room keeps its own logbook on a desk, a burglar can just rip out the pages! That is why IT servers, switches, and firewalls instantly stream their log lines encrypted to one tamper-proof central vault — centralized logging and SIEM.',
        },
        {
          de: 'Wichtig dabei: Alle Uhren im ganzen Gebäude müssen auf die Sekunde gleich ticken (NTP)! Sonst sieht es im Protokoll so aus, als wäre der Dieb schon weggelaufen, bevor er überhaupt die Tür geöffnet hat. Das SIEM setzt dann alle Puzzleteile zusammen und schlägt Alarm, sobald ein Muster nach Einbruch aussieht.',
          en: 'One super important rule: every clock in the building must tick to the exact same second (NTP)! Otherwise logs look like the burglar ran away before opening the door. The SIEM then pieces every clue together and rings an alarm as soon as a suspicious pattern emerges.',
        },
        {
          de: 'Und was machst du, wenn tatsächlich ein Virus (Ransomware) auf einem PC wütet? Ziehe NICHT sofort den Stromstecker — sonst verschwinden wichtige Spuren im Arbeitsspeicher (RAM)! Stattdessen kappst du blitzschnell das Netzwerkkabel (Eindämmung / Containment), damit kein anderer Computer angesteckt wird, sicherst die Beweise und spielst danach ein sauberes Offline-Backup zurück.',
          en: 'And what should you do if ransomware actually hits a PC? Do NOT yank the power plug — that erases crucial forensic clues sitting in RAM! Instead, unplug the network cable immediately (Containment) so no other PC gets infected, preserve evidence, and then rebuild from a clean offline backup.',
        },
      ],
      howItWorksSteps: [
        {
          de: '1. Zentral sammeln & Zeit synchronisieren: Alle Systeme senden Logs per Syslog-TLS (TCP 6514) mit synchroner NTP-Uhrzeit an den Logserver / das SIEM.',
          en: '1. Collect centrally & sync clocks: Systems forward logs via Syslog-TLS (TCP 6514) with NTP-synced timestamps to the SIEM.',
        },
        {
          de: '2. Verdächtiges erkennen (IDS/IPS & SIEM): Signatur-Scanner finden bekannte Angriffe; Anomalie-Scanner bemerken ungewöhnliches Verhalten (z. B. 50 GB Download um 2 Uhr nachts).',
          en: '2. Detect threats (IDS/IPS & SIEM): Signature engines catch known exploits; anomaly engines flag weird behavior (e.g., 50 GB export at 2 AM).',
        },
        {
          de: '3. Sofort eindämmen (Containment): Befallene Hosts vom Netz isolieren (Switch-Port/VLAN sperren, EDR-Quarantäne), ohne flüchtige RAM-Beweise zu zerstören.',
          en: '3. Contain fast: Isolate compromised hosts from the network (port/VLAN quarantine) without destroying volatile RAM evidence.',
        },
        {
          de: '4. Bereinigen, wiederherstellen & lernen: Schwachstelle schließen, aus verifiziertem Backup neu aufsetzen, DSGVO-72h-Frist prüfen und Erkenntnisse dokumentieren.',
          en: '4. Eradicate, recover & learn: Patch root cause, rebuild from verified backups, check the 72h GDPR clock, and document lessons learned.',
        },
      ],
      ahaMoment: {
        de: 'Aha-Moment: False Positive = Fehlalarm (nervig, aber niemand wurde bestohlen). False Negative = übersehener echter Angriff (extrem gefährlich, weil der Einbrecher unbemerkt drinnen bleibt!).',
        en: 'Aha moment: False Positive = false alarm (annoying, no real breach). False Negative = missed real attack (extremely dangerous because the intruder stays undetected!).',
      },
      mapping: [
        { everyday: { de: 'Rauchmelder piept laut, löscht aber nicht selbst', en: 'Smoke detector sounds an alarm without spraying water' }, itConcept: { de: 'IDS (Intrusion Detection System — passiv am Mirror-Port)', en: 'IDS (Intrusion Detection System — passive on mirror port)' } },
        { everyday: { de: 'Sprinkleranlage springt sofort selbst an', en: 'Sprinkler system immediately suppresses the fire' }, itConcept: { de: 'IPS (Intrusion Prevention System — aktiv inline)', en: 'IPS (Intrusion Prevention System — active inline)' } },
        { everyday: { de: 'Sicherheitszentrale kombiniert Tür-, Kamera- & Tresor-Meldungen', en: 'Control room correlates door, camera & vault logs' }, itConcept: { de: 'SIEM (Security Information & Event Management)', en: 'SIEM (Security Information & Event Management)' } },
        { everyday: { de: 'Tatort absperren, bevor geputzt wird', en: 'Taping off the crime scene before cleaning up' }, itConcept: { de: 'Containment & Forensische Beweissicherung (Order of Volatility)', en: 'Containment & Forensic Preservation (Order of Volatility)' } },
      ],
    },
    glossary: [
      { term: 'SIEM', simpleExplanation: { de: 'Security Information and Event Management: Sammelt Logs zentral, normalisiert sie, korreliert verdächtige Muster in Echtzeit und alarmiert das SOC.', en: 'Collects, normalizes, and correlates logs from all assets in real time to alert security analysts.' } },
      { term: 'IDS vs. IPS', simpleExplanation: { de: 'IDS hängt passiv an einem SPAN-/Mirror-Port und meldet Angriffe; IPS sitzt aktiv in der Leitung (Inline) und verwirft bösartige Pakete sofort.', en: 'IDS listens passively on a SPAN/mirror port and alerts; IPS sits inline and actively drops malicious traffic.' } },
      { term: 'False Positive vs. False Negative', simpleExplanation: { de: 'False Positive = harmloser Verkehr fälschlich als Angriff gemeldet (bei IPS: blockt echte Kunden!). False Negative = echter Angriff bleibt unentdeckt!', en: 'False Positive = benign traffic falsely flagged (IPS blocks real users!). False Negative = real attack goes completely unnoticed!' } },
      { term: 'Order of Volatility (Forensik)', simpleExplanation: { de: 'Flüchtige Spuren zuerst sichern: CPU-Register/RAM → laufende Netzwerkverbindungen & Prozesse → Festplatten-Image → Backups/Logs.', en: 'Capture most volatile data first: RAM → active network sockets & processes → disk images → archival logs.' } },
      { term: 'EDR / XDR', simpleExplanation: { de: 'Endpoint Detection & Response: Moderne Schutz-Agenten auf Clients/Servern, die Prozessverhalten überwachen und infizierte Rechner per Klick netzwerkisolieren.', en: 'Modern endpoint agents monitoring process behavior that can one-click network-isolate infected machines.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Zentrales Logging, Syslog-TLS & SIEM-Korrelation', en: 'Centralized Logging, Syslog-TLS & SIEM Correlation' },
        paragraphs: [
          {
            de: 'Auf einem gehackten Server löschen erfahrene Angreifer fast immer als Erstes die lokalen Logdateien (/var/log/auth.log oder Windows Event Log), um ihre Spuren zu verwischen. Werden Logs hingegen in Echtzeit auf einen gehärteten, nur-anhängbaren (Append-only) zentralen Logserver bzw. in ein SIEM übertragen, bleiben Beweise erhalten.',
            en: 'Skilled intruders wipe local logs immediately after compromising a host. Streaming logs in real time to a hardened append-only SIEM server preserves forensic integrity.',
          },
        ],
        bulletPoints: [
          { de: 'Transport-Sicherheit: Klassisches Syslog (UDP 514) sendet im Klartext und verliert Pakete bei Last — produktiv immer Syslog-TLS (TCP 6514)!', en: 'Transport security: Classic Syslog (UDP 514) is cleartext and lossy — always use Syslog-TLS (TCP 6514) in production!' },
          { de: 'Zeitsynchronisation (NTP, UDP 123): Pflicht für verwertbare Zeitstrahlen (Timelines) über Firewall, Active Directory und Webserver hinweg.', en: 'Clock sync (NTP, UDP 123): Mandatory for accurate cross-system forensic timelines.' },
          { de: 'Korrelationsregel-Beispiel: „50 fehlgeschlagene SSH-Logins von IP X in 2 Minuten + 1 erfolgreicher Login + neuer Cronjob“ → Kritischer SIEM-Alarm!', en: 'Correlation example: "50 failed SSH logins from IP X in 2 min + 1 success + new cron job" → Critical SIEM alert!' },
          { de: 'DSGVO & Betriebsrat beachten: Logdaten enthalten personenbezogene Daten (IPs, Benutzernamen) → Aufbewahrungsfristen, Zweckbindung und Mitbestimmung (§ 87 BetrVG) klären!', en: 'GDPR & Works Council: Logs contain personal data (IPs, usernames) — define retention periods, purpose limits, and co-determination rules!' },
        ],
        formulaOrCommand: 'Log-Pipeline:  Server/Firewall (NTP-sync) ──Syslog-TLS (TCP 6514)──▶ SIEM ──Korrelation──▶ SOC-Alarm',
      },
      {
        heading: { de: 'IDS vs. IPS sowie Signatur- vs. Anomalieerkennung', en: 'IDS vs. IPS and Signature vs. Anomaly Detection' },
        paragraphs: [
          {
            de: 'Firewalls prüfen primär IP-Adressen und Ports — Angriffe über erlaubte Ports (wie SQL-Injection über HTTPS 443) schlüpfen durch einfache Paketfilter hindurch. Hier setzen Intrusion Detection Systems (IDS) und Intrusion Prevention Systems (IPS) an, die den Paketinhalt tiefgehend untersuchen (Deep Packet Inspection).',
            en: 'Basic firewalls filter IPs and ports, letting attacks over allowed ports (like SQLi over 443) pass right through. IDS and IPS inspect payload contents and behavior deeply.',
          },
        ],
        comparisonTable: {
          caption: { de: 'IDS vs. IPS & Erkennungsmethoden im IHK-Vergleich', en: 'IDS vs. IPS & Detection Methods Comparison' },
          headers: [
            { de: 'Merkmal', en: 'Attribute' },
            { de: 'IDS (Detection)', en: 'IDS (Detection)' },
            { de: 'IPS (Prevention)', en: 'IPS (Prevention)' },
          ],
          rows: [
            [
              { de: 'Einbindung im Netz', en: 'Network Placement' },
              { de: 'Passiv (am Switch-SPAN-/Mirror-Port / TAP)', en: 'Passive (on switch SPAN/mirror port or TAP)' },
              { de: 'Aktiv inline (direkt im Datenpfad)', en: 'Active inline (directly in traffic path)' },
            ],
            [
              { de: 'Reaktion bei Angriff', en: 'Action on Attack' },
              { de: 'Loggt & alarmiert Admin / SIEM', en: 'Logs & alerts admin / SIEM' },
              { de: 'Blockiert / verwirft Pakete sofort (Drop/Reset)', en: 'Blocks / drops packets immediately (Drop/Reset)' },
            ],
            [
              { de: 'Risiko bei False Positive', en: 'False Positive Risk' },
              { de: 'Nerviger Fehlalarm, aber kein Ausfall', en: 'Annoying false alarm, no outage' },
              { de: 'Legitimer Geschäftsverkehr wird blockiert!', en: 'Legitimate business traffic gets blocked!' },
            ],
            [
              { de: 'Ausfall-Risiko (SPOF)', en: 'Failure Impact' },
              { de: 'Kein Einfluss auf Netzbetrieb', en: 'Zero impact on live network flow' },
              { de: 'Kann Leitung unterbrechen (Fail-Open vs. Fail-Close!)', en: 'Can break the link (Fail-Open vs. Fail-Close!)' },
            ],
          ],
        },
        deepDive: {
          de: 'Signatur vs. Anomalie: Signaturbasiert erkennt bekannte Angriffe blitzschnell und mit wenig Fehlalarmen, versagt aber bei brandneuen Zero-Day-Exploits! Anomaliebasiert lernt Normalverhalten und erkennt auch unbekannte Zero-Days, erzeugt aber mehr False Positives.',
          en: 'Signature vs. Anomaly: Signature matching catches known threats with few false alarms yet misses Zero-Days; anomaly detection spots Zero-Days but generates more false positives.',
        },
      },
      {
        heading: { de: 'Die 6 Phasen des Incident-Response-Prozesses (NIST / BSI)', en: 'The 6 Phases of Incident Response (NIST / BSI)' },
        paragraphs: [
          {
            de: 'In einer akuten Cyber-Krise führen hektische Bauchentscheidungen oft zu größerem Schaden (gelöschte Beweise, erneut infizierte Backups). Ein professioneller Incident-Response-Plan arbeitet stur sechs klar definierte Phasen ab.',
            en: 'During a live cyber crisis, frantic guesswork destroys evidence or re-infects backups. A disciplined Incident Response playbook follows six structured phases.',
          },
        ],
        bulletPoints: [
          { de: '1. Vorbereitung (Preparation): Notfallhandbuch (offline!), Kontaktlisten, SIEM/EDR, getestete Offline-Backups und Übungen VOR dem Ernstfall.', en: '1. Preparation: Offline runbooks, escalation contacts, SIEM/EDR, tested offline backups before trouble strikes.' },
          { de: '2. Erkennung & Analyse (Detection & Analysis): Alarm validieren, Ausmaß bestimmen (welche Hosts/Konten?), Zeitschiene sichern.', en: '2. Detection & Analysis: Triage alerts, determine scope (affected hosts/accounts), build timeline.' },
          { de: '3. Eindämmung (Containment): Ausbreitung sofort stoppen — infizierte Systeme netzwerkisolieren, kompromittierte Accounts & Kerberos-Tickets (krbtgt 2×!) sperren.', en: '3. Containment: Stop spread immediately — isolate hosts, disable compromised accounts and reset tokens.' },
          { de: '4. Beseitigung (Eradication): Schadsoftware vollständig entfernen, Einstiegslücke (z. B. ungepatchter VPN-Server) patchen, Systeme sauber neu installieren.', en: '4. Eradication: Remove malware, patch initial entry vulnerability, rebuild compromised systems from scratch.' },
          { de: '5. Wiederherstellung (Recovery): Daten aus sauberem, geprüftem Backup zurückspielen, verstärktes Monitoring aktivieren, Schritt-für-Schritt-Freigabe.', en: '5. Recovery: Restore from verified clean backups, heighten monitoring, return to production gradually.' },
          { de: '6. Nachbereitung (Lessons Learned): Ursachenanalyse ohne Schuldzuweisungen, Bericht, Schutzmaßnahmen verbessern und Notfallplan aktualisieren.', en: '6. Lessons Learned: Blameless post-mortem, tighten defenses, and update runbooks.' },
        ],
      },
      {
        heading: { de: 'Rechtssichere Reaktion: Meldepflichten & Beweissicherung', en: 'Legally Sound Response: Reporting Duties & Evidence Handling' },
        paragraphs: [
          {
            de: 'Neben der Technik verlangt die IHK-Prüfung Kenntnis der rechtlichen Pflichten im Sicherheitsvorfall — insbesondere DSGVO Art. 33/34 sowie interne Meldeketten an Datenschutzbeauftragten (DSB), Geschäftsleitung und ggf. Polizei/ZAC.',
            en: 'Beyond technical containment, IHK exams test legal incident obligations — especially GDPR Art. 33/34 notifications and internal escalation to the DPO and management.',
          },
        ],
        bulletPoints: [
          { de: 'DSGVO Art. 33 (72-Stunden-Frist): Sobald personenbezogene Daten betroffen sein könnten (z. B. Datenabfluss oder Verschlüsselung!), unverzüglich — spätestens binnen 72 h — an die Datenschutz-Aufsichtsbehörde melden!', en: 'GDPR Art. 33 (72-hour clock): If personal data may be affected (exfiltration or encryption), notify the supervisory authority within 72 hours!' },
          { de: 'Beweissicherung: Laufenden Host vom Netz trennen (nicht ausschalten!), RAM-Dump & Hash-Werte (SHA-256) der gesicherten Images protokollieren (Chain of Custody).', en: 'Evidence preservation: Network-isolate without powering off, capture RAM dump, and hash disk images (SHA-256) for Chain of Custody.' },
          { de: 'Ransomware-Regel: Niemals Lösegeld zahlen (keine Entschlüsselungsgarantie, Finanzierung von Kriminalität) — stattdessen aus unveränderlichem Offline-Backup wiederherstellen!', en: 'Ransomware rule: Never pay ransom (no guarantee, funds crime) — recover from verified immutable offline backups!' },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_ids_ips',
        sentenceBefore: { de: 'Im Gegensatz zum passiven IDS hängt ein', en: 'Unlike a passive IDS, an' },
        sentenceAfter: { de: 'direkt inline im Netzwerkpfad und kann bösartige Pakete aktiv verwerfen.', en: 'sits directly inline in the traffic path and actively drops malicious packets.' },
        options: [
          { de: 'IPS (Intrusion Prevention System)', en: 'IPS (Intrusion Prevention System)' },
          { de: 'NTP-Server', en: 'NTP Server' },
          { de: 'SPAN-Port', en: 'SPAN Port' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'Prevention = vorbeugen/verhindern: Ein IPS sitzt inline und stoppt Angriffe aktiv, birgt aber bei Fehlalarmen das Risiko, legitimen Verkehr zu blocken.',
          en: 'Prevention = actively blocking inline — powerful, yet requires careful tuning so false positives do not disrupt real traffic.',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungskern AP2: SOC, SIEM & Incident Response', en: 'IHK Exam Core AP2: SOC, SIEM & Incident Response' },
      points: [
        { de: 'Ohne NTP-Zeitsynchronisation sind zentrale Logs im Ernstfall juristisch und forensisch kaum auswertbar — NTP (UDP 123) gehört in jedes SIEM-Konzept!', en: 'Without NTP clock sync, centralized logs cannot form reliable timelines — always include NTP (UDP 123) in SIEM designs!' },
        { de: 'Ein befallenes System darf in der Regel NICHT einfach „bereinigt“ werden — nach einer Admin-Kompromittierung gilt „Neuinstallation aus sauberem Image“ (Nuke & Pave)!', en: 'Never trust a merely "cleaned" compromised server — rebuild cleanly from trusted images and verified backups!' },
        { de: 'Bei einem Ransomware-Angriff auf Mitarbeiter- oder Kundendaten läuft die 72-Stunden-Frist nach Art. 33 DSGVO auch am Wochenende!', en: 'When ransomware hits customer or staff data, the 72-hour GDPR Art. 33 notification clock runs even on weekends!' },
      ],
    },
    references: [
      {
        title: { de: 'Wikipedia: Security Information and Event Management (SIEM)', en: 'Wikipedia: SIEM' },
        url: 'https://de.wikipedia.org/wiki/Security_Information_and_Event_Management',
        source: 'Wikipedia',
        summary: { de: 'Architektur, Log-Normalisierung und Korrelation moderner SIEM-Plattformen.', en: 'Architecture, normalization, and correlation of modern SIEM platforms.' },
      },
      {
        title: { de: 'BSI: Erste Hilfe bei einem IT-Sicherheitsvorfall', en: 'BSI: First Aid for Cyber Incidents' },
        url: 'https://www.bsi.bund.de/DE/IT-Sicherheitsvorfall/it-sicherheitsvorfall_node.html',
        source: 'BSI',
        summary: { de: 'Offizielle Sofortmaßnahmen des BSI bei Ransomware und Sicherheitsvorfällen.', en: 'Official BSI immediate response guidelines for ransomware and breaches.' },
      },
    ],
    interactiveLab: {
      type: 'wireshark_inspector',
      preset: 'web_ok',
      prompt: {
        de: 'Übe die forensische Netzwerkanalyse im Paket-Inspektor: Filtere Protokolle gezielt heraus und prüfe Zeitstempel und Nutzdaten wie ein SOC-Analyst.',
        en: 'Practice forensic packet inspection: apply display filters and inspect timestamps and payloads like a SOC analyst.',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Bei Verdacht auf Ransomware sofort das Stromkabel des Servers ziehen!“', en: '"If ransomware strikes, immediately yank the server power cord!"' },
        rightUnderstanding: { de: 'Besser sofort vom Netzwerk trennen (LAN-Kabel/Switch-Port/WLAN aus), aber angeschaltet lassen, falls Forensik den RAM (Verschlüsselungsschlüssel/Prozesse) sichern soll!', en: 'Better to disconnect from the network immediately while keeping power on so forensics can dump RAM (keys/running malware) if needed!' },
      },
      {
        wrongThought: { de: '„False Positive ist schlimmer als False Negative.“', en: '"A False Positive is worse than a False Negative."' },
        rightUnderstanding: { de: 'Sicherheitstechnisch ist ein False Negative viel gefährlicher: Ein echter Angriff passiert unbemerkt, während ein False Positive nur ein lästiger Fehlalarm ist.', en: 'From a security standpoint, a False Negative is far more dangerous: a real breach slips through completely undetected!' },
      },
    ],
    workedExample: {
      title: { de: 'Ransomware-Alarm um 16:15 Uhr am Freitag — richtige Reihenfolge', en: 'Ransomware Alert at 4:15 PM Friday — Correct Response Order' },
      steps: [
        { de: '1. Containment (Sofort): Infizierten PC und betroffenen Fileserver vom Netz isolieren (Switch-Port shutdown / EDR-Isolation); betroffenes Benutzerkonto im AD sperren.', en: '1. Containment (Immediate): Network-isolate affected PC and file server; disable compromised AD account.' },
        { de: '2. Analyse & Beweise: SIEM-Logs & SMB-Zugriffe auswerten — wo kam der Angriff rein (Phishing-Mail? VPN?) und wurden Daten vor dem Verschlüsseln abgezogen?', en: '2. Analysis & Evidence: Review SIEM/SMB logs to find initial entry (phishing? VPN?) and check for data exfiltration.' },
        { de: '3. Meldung & Eradication: Geschäftsleitung & Datenschutzbeauftragten informieren (72h-Frist nach Art. 33 DSGVO!), Einfallstor schließen, betroffene Systeme sauber neu installieren.', en: '3. Notify & Eradicate: Alert management & DPO (72h GDPR clock!), close entry vector, rebuild affected hosts from scratch.' },
        { de: '4. Recovery & Lessons Learned: Dateifreigaben aus unveränderlichem Offline-Backup wiederherstellen, Passwörter rotieren, MFA erzwingen und Vorfall dokumentieren.', en: '4. Recovery & Lessons Learned: Restore shares from immutable offline backup, rotate credentials, enforce MFA, document post-mortem.' },
      ],
      result: { de: 'Ausbreitung binnen Minuten gestoppt, Beweise erhalten, rechtliche Fristen eingehalten und sauberer Neustart ohne Lösegeld.', en: 'Spread halted within minutes, evidence intact, legal deadlines met, clean recovery with zero ransom paid.' },
    },
    miniChecks: [
      {
        question: { de: 'Warum ist eine genaue Zeitsynchronisation (NTP) für ein zentrales SIEM zwingend erforderlich?', en: 'Why is accurate clock synchronization (NTP) essential for a central SIEM?' },
        options: [
          { de: 'Nur mit identischen Zeitstempeln lassen sich Ereignisse über Firewall, Server und Active Directory in eine korrekte Angriffskette (Timeline) korrelieren.', en: 'Only identical timestamps allow events across firewalls, servers, and AD to be correlated into an accurate attack timeline.' },
          { de: 'Weil Syslog-TLS ohne NTP keine Portnummer hat.', en: 'Because Syslog-TLS has no port number without NTP.' },
          { de: 'Weil NTP die Logdateien automatisch komprimiert.', en: 'Because NTP automatically compresses log files.' },
          { de: 'Nur um die Sommerzeit in der Taskleiste anzuzeigen.', en: 'Only to display daylight saving time in the taskbar.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! Weichen Serveruhren auch nur wenige Minuten ab, scheitern Korrelationsregeln und gerichtsfeste Rekonstruktionen.',
          en: 'Exactly! Even minor clock skew breaks SIEM correlation rules and forensic timelines.',
        },
      },
      {
        question: { de: 'Welche Aussage beschreibt ein „False Negative“ bei einem IDS?', en: 'Which statement describes a "False Negative" in an IDS?' },
        options: [
          { de: 'Ein tatsächlicher Cyberangriff findet statt, aber das IDS schlägt keinen Alarm.', en: 'A real cyberattack occurs, yet the IDS fails to raise an alert.' },
          { de: 'Ein harmloses Windows-Update löst fälschlich einen Angriffsalarm aus.', en: 'A harmless Windows update falsely triggers an intrusion alert.' },
          { de: 'Ein echter Angriff wird korrekt erkannt und gemeldet.', en: 'A real attack is accurately detected and alerted.' },
          { de: 'Normaler Datenverkehr wird korrekt durchgelassen.', en: 'Normal traffic is correctly allowed through.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! False Negative = fälschlich „negativ“ (unauffällig) bewertet, obwohl ein echter Angriff läuft — der gefährlichste Fehlertyp!',
          en: 'Right! False Negative = falsely rated benign while a real attack is underway — the most dangerous blind spot!',
        },
      },
      {
        question: { de: 'Welche Phase folgt im Incident-Response-Prozess unmittelbar auf die Erkennung & Analyse eines aktiven Befalls?', en: 'Which Incident Response phase immediately follows Detection & Analysis of an active breach?' },
        options: [
          { de: 'Eindämmung (Containment — Ausbreitung sofort stoppen)', en: 'Containment (stop further spread immediately)' },
          { de: 'Nachbereitung (Lessons Learned)', en: 'Lessons Learned' },
          { de: 'Sofortiges Formatieren ohne Analyse', en: 'Immediate disk formatting without analysis' },
          { de: 'Abschalten der Firewall', en: 'Disabling the firewall' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Exakt! Erst eindämmen (Containment), damit keine weiteren Systeme infiziert werden — danach bereinigen (Eradication) und wiederherstellen (Recovery).',
          en: 'Exactly! Contain first to stop lateral movement, then eradicate and recover.',
        },
      },
    ],
    feynmanKeywords: ['SIEM', 'Syslog-TLS', 'IDS', 'IPS', 'False Negative', 'Containment'],
    nextAction: { label: { de: 'Störungen im Incident Terminal üben', en: 'Practice in Incident Terminal' }, targetView: 'game-incident-terminal' },
  },

  // =========================================================================
  // 72. MODERNE STORAGE-TECHNOLOGIEN: THIN PROVISIONING, SNAPSHOTS, DEDUP & IMMUTABILITY
  // =========================================================================
  {
    id: 'les_ihk_storage_zfs_dedup_snapshots',
    order: 72,
    stage: 'ap2',
    lernfeld: 'lf7',
    subject: 'hardware',
    moduleId: 'M5',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 20,
    title: {
      de: 'Moderne Storage-Technologien: Thin Provisioning, Snapshots, Deduplizierung & Immutable Backups',
      en: 'Modern Storage: Thin Provisioning, Snapshots, Deduplication & Immutable Backups',
    },
    subtitle: {
      de: 'Thick vs. Thin, Copy-on-Write (CoW), Inline-Dedup, ZFS-Prüfsummen & WORM-Schutz gegen Ransomware',
      en: 'Thick vs. thin provisioning, Copy-on-Write snapshots, deduplication, ZFS checksums & WORM ransomware defense',
    },
    keyTakeaway: {
      de: 'Thin Provisioning spart Speicherplatz (erfordert aber enges Monitoring gegen Vollaufen!), Snapshots sind blitzschnelle Rückfallpunkte vor Updates (aber KEIN Backup!), und erst Immutable / WORM-Backups nach 3-2-1-1-0 stoppen Ransomware zuverlässig!',
      en: 'Thin provisioning saves disk space (demanding strict capacity alerts!), snapshots offer instant rollback before updates (never a backup!), and immutable WORM backups following 3-2-1-1-0 stop ransomware!',
    },
    learningObjectives: [
      {
        de: 'Thick Provisioning und Thin Provisioning inkl. Overprovisioning-Risiko und Monitoring-Pflicht gegenüberstellen',
        en: 'Compare Thick vs. Thin Provisioning including overprovisioning risks and monitoring requirements',
      },
      {
        de: 'Die Funktionsweise von Copy-on-Write-Snapshots erklären und begründen, warum Snapshots kein Backup ersetzen',
        en: 'Explain Copy-on-Write snapshots and why snapshots never replace a real backup',
      },
      {
        de: 'Inline- vs. Post-Process-Deduplizierung, Kompression und stille Datenkorruption (Bit Rot / ZFS-Scrubbing) unterscheiden',
        en: 'Distinguish inline vs. post-process deduplication, compression, and silent data corruption (bit rot / ZFS)' ,
      },
      {
        de: 'Die erweiterte 3-2-1-1-0-Backup-Regel mit unveränderlichen (Immutable / WORM) Backups gegen Ransomware anwenden',
        en: 'Apply the extended 3-2-1-1-0 backup rule with Immutable / WORM storage against ransomware',
      },
    ],
    everydayAnalogy: {
      title: {
        de: 'Zauber-Schubladen, Foto vorm Umräumen & der unzerstörbare Glas-Tresor',
        en: 'Magic Drawers, Before-Photos & the Unbreakable Glass Vault',
      },
      story: {
        de: 'Stell dir ein Regal mit 10 Spielzeugkisten vor: Bei Thick Provisioning reservierst du sofort den ganzen Platz, auch wenn erst zwei Bauklötze drinnen liegen. Bei Thin Provisioning wächst die Kiste erst mit jedem neuen Klotz — super sparsam, aber wehe alle Kisten wachsen gleichzeitig über die Regalgröße hinaus! Und ein Snapshot ist wie ein Foto vor dem Umräumen: Geht was schief, räumst du schnell zurück — aber brennt das Regal ab, ist auch das Foto weg!',
        en: 'Picture 10 toy boxes: Thick Provisioning reserves full space even for two bricks. Thin Provisioning grows each box only as bricks arrive — efficient, yet risky if all boxes overflow the shelf! A Snapshot is a quick photo before rearranging: great for undo, useless if the shelf burns down!',
      },
      simpleStory: [
        {
          de: 'Stell dir vor, drei Kinder bauen gleichzeitig Lego-Häuser auf einem großen Tisch. Wenn du jedem Kind sofort eine riesige eigene Tischplatte fest abklebst, obwohl es erst fünf Steine hat, verschwendest du jede Menge Platz (Thick Provisioning). Gibst du jedem Kind stattdessen immer erst dann mehr Tischfläche, wenn sein Haus wirklich wächst (Thin Provisioning), passen viel mehr Häuser auf den Tisch — aber du musst gut aufpassen, dass der Tisch nicht plötzlich voll ist!',
          en: 'Imagine three kids building Lego houses on a big table. Taping off a huge reserved area for each kid when they only have five bricks wastes tons of space (Thick Provisioning). Giving them table space only as their house grows (Thin Provisioning) fits way more houses — just watch closely so the table does not suddenly fill up!',
        },
        {
          de: 'Noch ein genialer Speicher-Trick heißt Deduplizierung: Wenn alle zwanzig Schüler in der Klasse genau dasselbe dicke Mathebuch in ihren Rucksack packen, schleppt ihr das Buch zwanzigmal mit. Schlauer wäre es, das Buch nur EINMAL in die Mitte zu legen und jeder Schüler bekommt nur einen kleinen Zettel „Siehe Buch Nr. 1“! Genau so spart Deduplizierung bei virtuellen Servern und Backups riesige Mengen Festplattenplatz.',
          en: 'Another smart storage trick is Deduplication: if twenty students each carry the exact same heavy textbook, you carry it twenty times. Smarter: store ONE copy in the middle and give everyone a tiny pointer note saying "See Book #1"! That is how deduplication saves massive disk space on VM servers and backups.',
        },
        {
          de: 'Und schließlich der wichtigste Schutz gegen Erpresser-Viren (Ransomware): Ein normales Backup auf der gleichen Festplatte kann der Virus einfach mitlöschen! Ein Immutable Backup (WORM = einmal schreiben, oft lesen) ist dagegen wie ein Brief, der in einen durchsichtigen Betonblock gegossen wird — bis das Ablaufdatum vorbei ist, kann niemand ihn verändern oder löschen, nicht einmal ein gehackter Administrator!',
          en: 'Finally, the ultimate shield against ransomware: an attacker can delete normal backups on the same storage! An Immutable Backup (WORM = Write Once, Read Many) acts like sealing a letter inside clear concrete — until the retention timer expires, nobody can modify or delete it, not even a hijacked admin!',
        },
      ],
      howItWorksSteps: [
        {
          de: '1. Platz klug zuteilen (Thin Provisioning): VMs erhalten logisch z. B. 500 GB, belegen physisch aber nur echte Nutzdaten — Monitoring-Alarm bei 80 % Belegung ist Pflicht!',
          en: '1. Allocate smartly (Thin Provisioning): VMs see 500 GB logically while consuming only real written blocks — mandatory alert at 80% full!',
        },
        {
          de: '2. Vor jedem Update sichern (CoW-Snapshot): Copy-on-Write friert alte Datenblöcke blitzschnell ein und schreibt Änderungen daneben; nach erfolgreichem Update Snapshot wieder löschen!',
          en: '2. Snapshot before updates (CoW): Copy-on-Write freezes original blocks instantly and writes changes aside; always delete temporary snapshots afterward!',
        },
        {
          de: '3. Doppelte Blöcke sparen (Deduplizierung): Identische Datenblöcke (z. B. 30 Windows-VMs) werden über Hash-Prüfsummen erkannt und nur einmal gespeichert.',
          en: '3. Eliminate duplicates (Deduplication): Identical blocks across 30 Windows VMs are hashed and stored just once.',
        },
        {
          de: '4. Unveränderlich sichern (3-2-1-1-0 + WORM): Mindestens 1 Kopie liegt offline oder unveränderlich (Immutable Object Lock / Hardened Linux Repo) und wird regelmäßig per Restore-Test geprüft.',
          en: '4. Lock backups (3-2-1-1-0 + WORM): At least 1 copy sits offline or immutable (Object Lock / Hardened Repo) with verified zero-error restore tests.',
        },
      ],
      ahaMoment: {
        de: 'Aha-Moment: Snapshots sind wie „Rückgängig (Strg+Z)“ für Server — super vor einem Patch, aber völlig nutzlos, wenn die Festplatte kaputtgeht! Ein echtes Backup liegt immer auf einem getrennten, unveränderlichen Speicher.',
        en: 'Aha moment: Snapshots are "Ctrl+Z Undo" for servers — awesome before patching, useless when the storage array dies! Real backups always live on separate immutable media.',
      },
      mapping: [
        { everyday: { de: 'Platz erst belegen, wenn wirklich neue Sachen dazukommen', en: 'Using shelf space only as items actually arrive' }, itConcept: { de: 'Thin Provisioning (vs. Thick Provisioning)', en: 'Thin Provisioning (vs. Thick Provisioning)' } },
        { everyday: { de: 'Ein Mathebuch für die ganze Klasse + Verweis-Zettel', en: 'One shared textbook + pointer slips for everyone' }, itConcept: { de: 'Block-Deduplizierung (über Hash-Tabelle)', en: 'Block Deduplication (via hash table)' } },
        { everyday: { de: 'Schnell-Foto vor dem Zimmer-Umbau', en: 'Quick before-photo prior to remodeling' }, itConcept: { de: 'Copy-on-Write Snapshot (kein Backup!)', en: 'Copy-on-Write Snapshot (not a backup!)' } },
        { everyday: { de: 'Dokument in klarem Sicherheitsglas mit Zeitschloss', en: 'Document sealed behind time-locked safety glass' }, itConcept: { de: 'Immutable Backup / WORM (Object Lock / 3-2-1-1-0)', en: 'Immutable Backup / WORM (Object Lock / 3-2-1-1-0)' } },
      ],
    },
    glossary: [
      { term: 'Thick vs. Thin Provisioning', simpleExplanation: { de: 'Thick reserviert sofort 100 % der virtuellen Disk-Größe (konstante Leistung, kein Vollaufen); Thin belegt nur wirklich beschriebene Blöcke (platzsparend, Overprovisioning-Risiko!).', en: 'Thick pre-allocates 100% of disk size (predictable, no sudden exhaustion); Thin allocates blocks on write (space-efficient, requires capacity monitoring).' } },
      { term: 'Copy-on-Write (CoW) Snapshot', simpleExplanation: { de: 'Speichert beim Erstellen keine echte Kopie, sondern friert bestehende Blöcke ein und lenkt Änderungen auf neue Blöcke um — sehr schnell, bremst aber bei zu vielen/alten Snapshots!', en: 'Creates an instant point-in-time marker by freezing original blocks and writing changes elsewhere — degrades IOPS if left open for weeks!' } },
      { term: 'Inline- vs. Post-Process-Dedup', simpleExplanation: { de: 'Inline dedupliziert direkt beim Schreiben (spart sofort Platz, braucht viel RAM/CPU); Post-Process schreibt erst schnell weg und dedupliziert nachts im Hintergrund.', en: 'Inline deduplicates during writes (saves space immediately, needs lots of RAM/CPU); Post-Process writes fast and deduplicates later.' } },
      { term: 'ZFS & Bit Rot', simpleExplanation: { de: 'Modernes Dateisystem + Volume-Manager mit Ende-zu-Ende-Prüfsummen pro Datenblock; erkennt und heilt stille Bitfehler („Bit Rot“) beim Scrubbing automatisch aus der Redundanz!', en: 'Modern CoW filesystem + volume manager with end-to-end block checksums that detects and auto-heals silent bit rot during scrubs!' } },
      { term: 'WORM / Immutable Storage', simpleExplanation: { de: 'Write Once, Read Many: Schützt Backups per Zeitschloss (Retention Lock) vor Veränderung oder Löschung — selbst durch kompromittierte Admin-Konten.', en: 'Write Once, Read Many: Protects backups with an unbreakable retention lock — even against compromised admin credentials.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Thick vs. Thin Provisioning: Effizienz gegen Overprovisioning-Risiko', en: 'Thick vs. Thin Provisioning: Efficiency vs. Exhaustion Risk' },
        paragraphs: [
          {
            de: 'In Virtualisierungs-Clustern (VMware vSphere, Proxmox, Hyper-V) und SAN-Speichersystemen legen Administratoren beim Erstellen virtueller Festplatten fest, wie der physische Speicher belegt wird. Die richtige Wahl entscheidet über Kosten, IOPS-Stabilität und Ausfallsicherheit.',
            en: 'In virtualization clusters (Proxmox, vSphere, Hyper-V) and SANs, provisioning strategy directly impacts storage cost, IOPS stability, and outage risk.',
          },
        ],
        comparisonTable: {
          caption: { de: 'Vergleich: Thick Provisioning vs. Thin Provisioning', en: 'Comparison: Thick Provisioning vs. Thin Provisioning' },
          headers: [
            { de: 'Eigenschaft', en: 'Property' },
            { de: 'Thick Provisioning', en: 'Thick Provisioning' },
            { de: 'Thin Provisioning', en: 'Thin Provisioning' },
          ],
          rows: [
            [
              { de: 'Speicherbelegung', en: 'Space Allocation' },
              { de: 'Sofort 100 % der Zielgröße reserviert', en: '100% of target capacity reserved immediately' },
              { de: 'Nur tatsächlich geschriebene Datenblöcke', en: 'Only actually written data blocks' },
            ],
            [
              { de: 'Overprovisioning möglich?', en: 'Overprovisioning?' },
              { de: 'Nein (kein unerwartetes Vollaufen)', en: 'No (no unexpected exhaustion)' },
              { de: 'Ja (z. B. 12 TB zugewiesen auf 8 TB real!)', en: 'Yes (e.g., 12 TB allocated on 8 TB real!)' },
            ],
            [
              { de: 'Schreib-Performance', en: 'Write Performance' },
              { de: 'Sehr konstant (ideal für Datenbanken)', en: 'Very consistent (ideal for databases)' },
              { de: 'Leichter Overhead bei Erst-Zuteilung', en: 'Slight overhead on first block allocation' },
            ],
            [
              { de: 'Betriebs-Pflicht', en: 'Ops Requirement' },
              { de: 'Wenig Überwachungsaufwand', en: 'Low capacity monitoring effort' },
              { de: 'Zwingendes Monitoring + Alarme (75 % / 85 %) + TRIM/UNMAP!', en: 'Mandatory monitoring + 75%/85% alerts + TRIM/UNMAP!' },
            ],
          ],
        },
        deepDive: {
          de: 'FISI-Alptraum Thin-Overprovisioning: Läuft ein überbuchter Datastore auf 100 % voll, frieren schlagartig ALLE VMs auf diesem Storage gleichzeitig ein (Datenbank-Korruption!). Deshalb: Monitoring-Schwellwerte + automatisches TRIM/UNMAP zum Freigeben gelöschter Blöcke!',
          en: 'Sysadmin nightmare: If an overprovisioned datastore hits 100%, EVERY VM on that storage pauses or corrupts simultaneously! Always enforce 75%/85% alerts and TRIM/UNMAP!',
        },
      },
      {
        heading: { de: 'Copy-on-Write Snapshots: Richtig einsetzen & niemals mit Backups verwechseln', en: 'Copy-on-Write Snapshots: Proper Use & Why They Are Not Backups' },
        paragraphs: [
          {
            de: 'Vor einem riskanten Windows-Server-Upgrade oder Datenbank-Patch erstellt ein Admin in Sekunden einen Snapshot. Doch in der Praxis und in IHK-Aufgaben gibt es zwei kapitale Fehler rund um Snapshots, die jeder Systemintegrator kennen muss.',
            en: 'Before risky server patches, admins take snapshots in seconds. Yet two critical snapshot mistakes appear constantly in real operations and IHK exams.',
          },
        ],
        bulletPoints: [
          { de: 'Kein Backup: Snapshots liegen auf demselben Datenträger/RAID wie die Originaldaten — stirbt das Storage-System oder brennt der Serverraum, sind Original UND Snapshots weg!', en: 'Not a backup: Snapshots live on the same storage array as production — array failure or fire wipes both!' },
          { de: 'Snapshot-Kette bremst & füllt die Platte: Bleibt ein Snapshot monatelang offen, wächst die Delta-Datei unaufhaltsam an; beim späteren Löschen (Consolidation) droht massiver I/O-Stau.', en: 'Stale snapshots bloat & slow I/O: Leaving snapshots open for months grows huge delta chains and causes heavy I/O stalls during deletion.' },
          { de: 'Best Practice: Snapshots maximal 24–72 Stunden vor Wartungen/Updates behalten und danach sauber zusammenführen (Commit/Delete).', en: 'Best practice: Keep operational snapshots max 24–72 hours for maintenance windows, then commit/delete cleanly.' },
        ],
      },
      {
        heading: { de: 'Deduplizierung, Kompression & selbstheilende Dateisysteme (ZFS)', en: 'Deduplication, Compression & Self-Healing Filesystems (ZFS)' },
        paragraphs: [
          {
            de: 'Moderne Backup-Appliances (z. B. Proxmox Backup Server, Veeam Hardened Repo) und Enterprise-Storage (NetApp, TrueNAS/ZFS) kombinieren Kompression (z. B. LZ4/Zstd) mit Block-Deduplizierung, um Speicherbedarf und Netzwerk-Replikation drastisch zu senken.',
            en: 'Modern backup servers (Proxmox Backup Server, Veeam) and enterprise storage (NetApp, TrueNAS/ZFS) combine fast compression (LZ4/Zstd) with block deduplication to slash disk and WAN costs.',
          },
        ],
        bulletPoints: [
          { de: 'Deduplizierung auf Block-Ebene: Zerlegt Dateien in Chunks (z. B. 4–64 KiB), berechnet SHA-256-Hashes und speichert identische Blöcke nur einmal (riesige Einsparung bei VM-Backups, kaum Effekt bei verschlüsselten ZIP/MP4-Dateien!).', en: 'Block-level dedup hashes chunks and stores duplicates once — huge wins on VM backups, near-zero gain on already encrypted/compressed media!' },
          { de: 'Inline vs. Post-Process: Inline spart sofort Platz, benötigt aber viel RAM für die Hash-Tabelle (DDT); Post-Process schont die Schreib-Latenz und bereinigt zeitversetzt.', en: 'Inline saves space immediately at higher RAM cost for hash tables; Post-Process keeps write latency low and deduplicates later.' },
          { de: 'ZFS End-to-End Checksums: Klassisches Hardware-RAID bemerkt stille Bitkipper („Bit Rot“) oft nicht. ZFS speichert zu jedem Block eine Prüfsumme und repariert kaputte Blöcke beim Lesen oder Scrubben automatisch aus dem Mirror/RAIDZ!', en: 'ZFS End-to-End Checksums: Unlike classic RAID, ZFS verifies every block checksum on read/scrub and auto-heals silent bit rot from redundancy!' },
        ],
        formulaOrCommand: 'Effektive Einsparung = 1 − (Belegter Speicher / Logische Datenmenge)   |   z. B. 2 TB statt 10 TB = 5:1 Ratio (80 %)',
      },
      {
        heading: { de: '3-2-1-1-0-Regel & Immutable (WORM) Backups gegen moderne Ransomware', en: 'The 3-2-1-1-0 Rule & Immutable (WORM) Backups Against Ransomware' },
        paragraphs: [
          {
            de: 'Moderne Ransomware-Gruppen suchen nach dem Eindringen gezielt zuerst den Backup-Server (oft im selben Active Directory!), löschen alle Schattenkopien und Backups und verschlüsseln erst dann die Produktivserver. Die klassische 3-2-1-Regel reicht deshalb nicht mehr aus — heute fordert der BSI-Grundschutz 3-2-1-1-0.',
            en: 'Modern ransomware hunts down and wipes domain-joined backup servers before encrypting production. Classic 3-2-1 is no longer enough — BSI and modern standards require 3-2-1-1-0.',
          },
        ],
        bulletPoints: [
          { de: '3 Kopien der Daten (1 Produktivdaten + 2 Backups) auf 2 unterschiedlichen Medientypen (z. B. Disk + Tape/Object Storage).', en: '3 copies (1 live + 2 backups) on 2 different media types (e.g., disk + tape/S3).' },
          { de: '1 Kopie Offsite (anderer Brandabschnitt / Rechenzentrum / Cloud) gegen Feuer, Wasser und Diebstahl.', en: '1 copy Offsite (separate fire zone / remote datacenter / cloud).' },
          { de: '1 Kopie Offline / Air-Gapped ODER Immutable (WORM / S3 Object Lock / Linux Hardened Repository außerhalb des Active Directory!).', en: '1 copy Offline / Air-Gapped OR Immutable (WORM / S3 Object Lock / non-domain Hardened Linux Repo!).' },
          { de: '0 Fehler bei regelmäßigen, dokumentierten Restore-Tests (ein ungetestetes Backup ist kein Backup!).', en: '0 errors verified in regular documented restore drills (untested backups are not backups!).' },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_32110_immutable',
        sentenceBefore: { de: 'Die zusätzliche zweite „1“ in der modernen 3-2-1-1-0-Backup-Regel steht für mindestens eine Kopie, die offline (Air-Gap) oder', en: 'The extra second "1" in the modern 3-2-1-1-0 backup rule mandates at least one copy that is offline (air-gapped) or' },
        sentenceAfter: { de: 'gespeichert ist, damit Ransomware sie nicht löschen kann.', en: 'so ransomware cannot delete or encrypt it.' },
        options: [
          { de: 'unveränderlich (Immutable / WORM)', en: 'immutable (WORM)' },
          { de: 'auf demselben RAID-Verbund wie der Fileserver', en: 'on the same RAID array as the file server' },
          { de: 'als unverschlüsselte Freigabe im Active Directory', en: 'on an unencrypted Active Directory share' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'Immutable / WORM (Write Once, Read Many) verhindert per Zeitschloss jegliches Löschen oder Überschreiben — selbst bei gekaperten Admin-Zugängen.',
          en: 'Immutable / WORM enforces a retention lock blocking deletion or tampering even if admin credentials are stolen.',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungskern LF7: Moderne Storage- & Backup-Konzepte', en: 'IHK Exam Core LF7: Modern Storage & Backup Design' },
      points: [
        { de: 'Satz zum Auswendiglernen für jede AP2-Prüfung: „Weder RAID noch ein Snapshot ersetzt ein Backup — RAID schützt nur vor Hardware-Ausfall, Snapshots sind nur kurzfristige Rückfallpunkte auf demselben System!“', en: 'Golden exam rule: "Neither RAID nor a snapshot replaces a backup — RAID guards against drive death, snapshots are short-term rollback points on the same array!"' },
        { de: 'Backup-Server niemals als normales Mitglied ins Produktiv-Active-Directory hängen — sonst übernimmt ein Domain-Admin-Angreifer sofort auch die Backups!', en: 'Never join your backup server to the production Active Directory domain — a compromised Domain Admin would wipe all backups!' },
        { de: 'Bei verschlüsselten oder bereits komprimierten Daten (z. B. Videos, JPEG, AES-Container) bringt Deduplizierung fast keine Platzersparnis.', en: 'Deduplication yields almost zero savings on already compressed or encrypted data (videos, JPEGs, encrypted containers).' },
      ],
    },
    references: [
      {
        title: { de: 'Wikipedia: Deduplizierung & Thin Provisioning', en: 'Wikipedia: Data deduplication' },
        url: 'https://de.wikipedia.org/wiki/Deduplizierung',
        source: 'Wikipedia',
        summary: { de: 'Inline- und Post-Process-Deduplizierung auf Datei- und Blockebene.', en: 'Inline and post-process deduplication at file and block level.' },
      },
      {
        title: { de: 'Wikipedia: ZFS (Dateisystem)', en: 'Wikipedia: ZFS' },
        url: 'https://de.wikipedia.org/wiki/ZFS_(Dateisystem)',
        source: 'Wikipedia',
        summary: { de: 'Copy-on-Write, Snapshots, RAID-Z und selbstheilende Prüfsummen gegen Bit Rot.', en: 'Copy-on-Write, snapshots, RAID-Z, and self-healing checksums.' },
      },
    ],
    interactiveLab: {
      type: 'raid_failure_sim',
      prompt: {
        de: 'Teste im RAID-Ausfall-Simulator, warum Redundanz zwar Plattenausfälle überlebt, aber gegen Ransomware oder versehentliches Löschen nur ein externes Immutable-Backup hilft.',
        en: 'Test in the RAID simulator why redundancy survives dead drives yet only an external immutable backup protects against ransomware or accidental deletion.',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Wir machen jede Nacht VM-Snapshots auf unserem Proxmox-/VMware-Server — damit haben wir ein sicheres Backup!“', en: '"We take nightly VM snapshots on our hypervisor — so we have a safe backup!"' },
        rightUnderstanding: { de: 'Gefährlicher Irrtum! Snapshots hängen an der Basis-Festplatte desselben Hosts. Fällt der Host/Storage aus, ist alles weg — außerdem bremsen lange Snapshot-Ketten die VMs massiv aus.', en: 'Dangerous myth! Snapshots depend on the base disk on the same host. Storage failure destroys everything, and long snapshot chains ruin performance.' },
      },
      {
        wrongThought: { de: '„Bei Thin Provisioning kann ich unbegrenzt Speicher versprechen, ohne den echten Füllstand zu überwachen.“', en: '"With Thin Provisioning I can overbook endlessly without monitoring real disk usage."' },
        rightUnderstanding: { de: 'Läuft der physische Pool voll, stürzen alle VMs gleichzeitig ab! Enges Monitoring (Alarme ab 75–85 %) und Kapazitätsplanung sind zwingend Pflicht.', en: 'If the physical pool hits 100%, every VM crashes simultaneously! Tight 75–85% alerting and capacity planning are mandatory.' },
      },
    ],
    workedExample: {
      title: { de: 'Deduplizierungs-Einsparung bei 20 Windows-Server-Backups berechnen', en: 'Calculating Deduplication Savings Across 20 Windows Server Backups' },
      steps: [
        { de: 'Ausgangslage: 20 ähnliche Windows-Server-VMs mit je 120 GB belegten Daten sollen 14 Tage lang täglich vollständig gesichert werden.', en: 'Baseline: 20 similar Windows Server VMs (120 GB used each) backed up daily for 14 days.' },
        { de: 'Ohne Deduplizierung (14 Vollbackups): 20 × 120 GB × 14 = 33.600 GB (33,6 TB)!', en: 'Without deduplication (14 full backups): 20 × 120 GB × 14 = 33,600 GB (33.6 TB)!' },
        { de: 'Mit Block-Deduplizierung (Praxis-Verhältnis 10:1 durch gemeinsames OS + unveränderte Blöcke): 33.600 GB / 10 = 3.360 GB (ca. 3,36 TB realer Platzbedarf).', en: 'With block deduplication (realistic 10:1 ratio across shared OS & unchanged blocks): 33,600 GB / 10 = 3.36 TB actual disk usage.' },
        { de: 'Zusatz-Schutz: Diese 3,36 TB werden per Replikation zusätzlich auf einen externen Immutable-S3-Speicher (Object Lock 14 Tage) gespiegelt.', en: 'Added defense: Those 3.36 TB replicate to external immutable S3 storage (14-day Object Lock).' },
      ],
      result: { de: '90 % Speicherersparnis (3,36 TB statt 33,6 TB) bei gleichzeitiger Ransomware-Resistenz nach 3-2-1-1-0.', en: '90% storage reduction (3.36 TB vs. 33.6 TB) while achieving 3-2-1-1-0 ransomware resilience.' },
    },
    miniChecks: [
      {
        question: { de: 'Warum ersetzen VM-Snapshots auf demselben Storage-System kein reguläres Backup?', en: 'Why do VM snapshots on the same storage array not replace a proper backup?' },
        options: [
          { de: 'Weil Snapshots von der Basis-Disk auf demselben Speicher abhängen — bei Hardware-Defekt, Brand oder Storage-Verschlüsselung gehen alle Daten verloren.', en: 'Because snapshots depend on the base disk on the same array — hardware failure, fire, or array compromise wipes all data.' },
          { de: 'Weil Snapshots keine Windows-Dateien speichern können.', en: 'Because snapshots cannot capture Windows files.' },
          { de: 'Weil Snapshots immer 10 Stunden zum Erstellen dauern.', en: 'Because snapshots always take 10 hours to create.' },
          { de: 'Weil Snapshots nur unter Linux funktionieren.', en: 'Because snapshots only work on Linux.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! Snapshots sind kurzfristige Rollback-Hilfen (z. B. vor Patches), aber niemals eine unabhängige Datensicherung.',
          en: 'Exactly! Snapshots are short-term rollback checkpoints, never independent backups.',
        },
      },
      {
        question: { de: 'Welches konkrete Risiko entsteht durch Thin Provisioning bei fehlender Überwachung?', en: 'Which concrete risk arises from Thin Provisioning without capacity monitoring?' },
        options: [
          { de: 'Overprovisioning: Der physische Speicherpool läuft voll (100 %), wodurch alle darauf laufenden VMs abstürzen oder einfrieren.', en: 'Overprovisioning: The physical pool hits 100% full, freezing or crashing all VMs on that datastore.' },
          { de: 'Die CPU-Taktrate halbiert sich automatisch.', en: 'CPU clock speed drops by half automatically.' },
          { de: 'Netzwerkpakete verlieren ihre MAC-Adresse.', en: 'Network packets lose their MAC addresses.' },
          { de: 'Festplatten drehen sich rückwärts.', en: 'Drives spin backward.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! Thin Provisioning spart enorm Platz, verlangt aber zwingend Monitoring-Alarme und rechtzeitige Erweiterung.',
          en: 'Right! Thin provisioning saves substantial space but requires strict monitoring alerts and timely expansion.',
        },
      },
      {
        question: { de: 'Was schützt ein Backup-Repository nach dem WORM-Prinzip (Immutability) am wirksamsten?', en: 'What does a WORM (Immutable) backup repository protect against most effectively?' },
        options: [
          { de: 'Nachträgliches Verschlüsseln oder Löschen der Backups durch Ransomware oder kompromittierte Admin-Konten vor Ablauf der Sperrfrist.', en: 'Post-hoc encryption or deletion of backups by ransomware or compromised admin accounts before retention expires.' },
          { de: 'Stromausfälle im Client-Büro.', en: 'Power outages in client offices.' },
          { de: 'Langsame WLAN-Verbindungen.', en: 'Slow Wi-Fi connections.' },
          { de: 'Fehlende DNS-Einträge.', en: 'Missing DNS records.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Perfekt! Ein aktivierter Retention Lock verhindert Manipulation und Löschung bis zum Fristablauf — der Goldstandard gegen Ransomware.',
          en: 'Spot on! An active retention lock blocks tampering or deletion until expiry — the gold standard against ransomware.',
        },
      },
    ],
    feynmanKeywords: ['Thin Provisioning', 'Snapshot', 'Deduplizierung', 'ZFS', 'WORM', '3-2-1-1-0'],
    nextAction: { label: { de: 'RAID & Backup im Studio rechnen', en: 'Practice RAID & Backup Math' }, targetView: 'calc-lab' },
  },

  // =========================================================================
  // 73. WISO-VOLLPAKET: MARKTWIRTSCHAFT, PREISBILDUNG, KAUFVERTRAG & MAHNVERFAHREN
  // =========================================================================
  {
    id: 'les_ihk_wiso_markt_wirtschaft_steuern',
    order: 73,
    stage: 'pruefung',
    lernfeld: 'lf1',
    subject: 'bwl_wiso',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 22,
    title: {
      de: 'WiSo-Vollpaket: Marktwirtschaft, Preisbildung, Konjunktur, Kaufvertrag & Mahnverfahren',
      en: 'WiSo Essentials: Market Economy, Pricing, Business Cycles, Sales Contracts & Debt Recovery',
    },
    subtitle: {
      de: 'Soziale Marktwirtschaft, Magisches Viereck, Käufer-/Verkäufermarkt, Gewährleistung vs. Garantie & Verzug',
      en: 'Social market economy, Magic Square, buyer/seller markets, statutory warranty vs. guarantee & default',
    },
    keyTakeaway: {
      de: 'Im WiSo-Teil (10 % der Gesamtnote!) holst du sichere Punkte mit klarer Abgrenzung: Gewährleistung (2 Jahre gesetzlich gegen Händler) vs. Garantie (freiwillig vom Hersteller), Verzugsregeln (30 Tage / Mahnung) und dem Zusammenspiel von Angebot, Nachfrage und Konjunktur!',
      en: 'Score reliable points on the WiSo exam (10% of your final grade!) by mastering statutory warranty (2 years against seller) vs. voluntary manufacturer guarantee, payment/delivery default rules, and supply-and-demand dynamics!',
    },
    learningObjectives: [
      {
        de: 'Soziale Marktwirtschaft, Marktformen (Polypol, Oligopol, Monopol) und Preisbildung (Käufer- vs. Verkäufermarkt) sicher erklären',
        en: 'Explain the social market economy, market structures (polypoly, oligopoly, monopoly), and price formation',
      },
      {
        de: 'Das Magische Viereck (Stabilitätsgesetz) und typische Zielkonflikte sowie die 4 Konjunkturphasen benennen',
        en: 'Identify the Magic Square macroeconomic goals, goal conflicts, and the 4 business cycle phases',
      },
      {
        de: 'Kaufvertragsstörungen (Mangel/Schlechtleistung, Lieferverzug, Zahlungsverzug) und die Rechte des Käufers (Nacherfüllung zuerst!) anwenden',
        en: 'Apply German sales contract remedies (defect/remedy first, delivery default, payment default)',
      },
      {
        de: 'Gesetzliche Gewährleistung (Sachmängelhaftung, Beweislastumkehr 12 Monate) sauber von freiwilliger Garantie abgrenzen',
        en: 'Clearly separate statutory warranty (2 years, 12-month burden-of-proof shift) from voluntary guarantees',
      },
    ],
    everydayAnalogy: {
      title: {
        de: 'Der Flohmarkt auf dem Schulhof & das kaputte neue Fahrrad',
        en: 'The Schoolyard Flea Market & the Broken New Bike',
      },
      story: {
        de: 'Wenn zehn Kinder eine seltene Sammelkarte wollen, aber nur EIN Kind sie verkauft, steigt der Preis in die Höhe (Verkäufermarkt). Wollen dagegen zehn Kinder ihre alten Murmeln loswerden und nur ein Käufer ist da, fallen die Preise (Käufermarkt). Und kaufst du im Laden ein nagelneues Fahrrad, bei dem nach einem Monat die Bremse bricht, muss der Händler es per Gesetz reparieren oder tauschen — das ist deine gesetzliche Gewährleistung!',
        en: 'When ten kids want one rare trading card, the price skyrockets (seller’s market). When ten kids try to sell marbles to one buyer, prices drop (buyer’s market). And if a brand-new bike’s brake snaps after a month, the shop is legally required to fix or replace it — that is statutory warranty!',
      },
      simpleStory: [
        {
          de: 'Stell dir einen großen Wochenmarkt vor: Alle Stände bieten Äpfel an (Angebot) und viele Familien wollen Äpfel kaufen (Nachfrage). Wenn es in einem Jahr besonders viele Äpfel gibt, müssen die Händler die Preise senken, damit überhaupt jemand kauft — die Käufer sind am längeren Hebel (Käufermarkt). Gibt es nach einem Frost dagegen nur ganz wenige Äpfel, können die Händler hohe Preise verlangen (Verkäufermarkt). Genau so bildet sich der Marktpreis!',
          en: 'Picture a lively farmers’ market: stalls sell apples (supply) and families buy them (demand). After a bumper harvest, stalls lower prices to attract buyers — buyers hold the power (buyer’s market). After a frost with few apples left, sellers charge high prices (seller’s market). That is how market prices form!',
        },
        {
          de: 'In Deutschland haben wir die „Soziale Marktwirtschaft“: Das heißt, Firmen dürfen frei handeln und Preise machen, ABER der Staat greift als fairer Schiedsrichter ein — zum Beispiel mit dem Bundeskartellamt gegen verbotene Preisabsprachen, mit Verbraucherschutz und mit sozialer Absicherung für alle, die krank oder arbeitslos werden.',
          en: 'Germany uses a "Social Market Economy": businesses trade freely and set prices, YET the state steps in as a fair referee — with antitrust rules against illegal price fixing, consumer protection, and social insurance for illness or unemployment.',
        },
        {
          de: 'Und jetzt der wichtigste WiSo-Alltagstrick: Verwechsle niemals Gewährleistung und Garantie! Die Gewährleistung ist dein gesetzliches Recht (2 Jahre lang!) gegenüber dem Verkäufer, wenn die Ware schon beim Kauf einen versteckten Fehler hatte — erst darf der Händler nachbessern (reparieren oder neu liefern). Eine Garantie ist dagegen ein rein freiwilliges Extra-Versprechen, meistens vom Hersteller!',
          en: 'Now for the #1 WiSo everyday rule: never mix up statutory warranty (Gewährleistung) and guarantee (Garantie)! Statutory warranty is your 2-year legal right against the seller if the item had a defect at delivery — giving the seller the right to repair or replace first. A guarantee is a purely voluntary extra promise, usually from the manufacturer!',
        },
      ],
      howItWorksSteps: [
        {
          de: '1. Markt verstehen: Angebot > Nachfrage = Preis sinkt (Käufermarkt); Nachfrage > Angebot = Preis steigt (Verkäufermarkt).',
          en: '1. Read the market: Supply > Demand = prices fall (buyer’s market); Demand > Supply = prices rise (seller’s market).',
        },
        {
          de: '2. Wirtschaftspolitik prüfen (Magisches Viereck): Preisstabilität, hoher Beschäftigungsstand, außenwirtschaftliches Gleichgewicht und stetiges Wachstum — nicht alle vier gelingen gleichzeitig!',
          en: '2. Check macro goals (Magic Square): Price stability, high employment, trade balance, and steady growth — often creating goal conflicts!',
        },
        {
          de: '3. Bei Mangel richtig vorgehen (BGB): Zuerst immer Nacherfüllung (Reparatur ODER Neulieferung — Käufer wählt!); erst nach 2 fehlgeschlagenen Versuchen folgen Rücktritt, Minderung oder Schadensersatz.',
          en: '3. Handle defects properly (BGB): Always request cure (repair OR replacement — buyer chooses!) first; only after 2 failed attempts follow rescission, price reduction, or damages.',
        },
        {
          de: '4. Offene Rechnungen eintreiben (Mahnverfahren): Außergerichtliche Mahnung → gerichtlicher Mahnbescheid (Amtsgericht) → Vollstreckungsbescheid (wenn kein Widerspruch in 2 Wochen).',
          en: '4. Collect unpaid invoices: Out-of-court reminder → court payment order (Mahnbescheid) → enforcement order if no objection within 2 weeks.',
        },
      ],
      ahaMoment: {
        de: 'Aha-Moment: Gewährleistung = Gesetz + Händler (2 Jahre, 12 Monate Beweislastumkehr bei Verbrauchern). Garantie = Freiwillig + meistens Hersteller. Und vor Rücktritt kommt fast immer erst die Nacherfüllung!',
        en: 'Aha moment: Gewährleistung = Law + Seller (2 years, 12-month proof shift for consumers). Garantie = Voluntary + usually Manufacturer. And cure (repair/replace) almost always comes before cancellation!',
      },
      mapping: [
        { everyday: { de: 'Viele Stände, kaum Kunden → Preise purzeln', en: 'Many stalls, few shoppers → prices drop' }, itConcept: { de: 'Angebotsüberhang / Käufermarkt', en: 'Excess Supply / Buyer’s Market' } },
        { everyday: { de: 'Fairer Schiedsrichter auf dem Marktplatz', en: 'Fair referee watching the marketplace' }, itConcept: { de: 'Soziale Marktwirtschaft & Kartellamt (GWB)', en: 'Social Market Economy & Antitrust Authority' } },
        { everyday: { de: 'Gesetzliches Recht auf Reparatur beim Händler', en: 'Legal right to repair/replacement from the shop' }, itConcept: { de: 'Sachmängelhaftung / Gewährleistung (§ 437 BGB)', en: 'Statutory Warranty (§ 437 BGB)' } },
        { everyday: { de: 'Freiwilliges 5-Jahres-Versprechen der Marke', en: 'Voluntary 5-year brand promise' }, itConcept: { de: 'Herstellergarantie (§ 443 BGB, freiwillig)', en: 'Manufacturer Guarantee (§ 443 BGB, voluntary)' } },
      ],
    },
    glossary: [
      { term: 'Polypol / Oligopol / Monopol', simpleExplanation: { de: 'Polypol = viele kleine Anbieter (z. B. IT-Systemhäuser); Oligopol = wenige große Anbieter (z. B. Mobilfunk, Cloud-Hyperscaler); Monopol = nur 1 Anbieter.', en: 'Polypoly = many small sellers; Oligopoly = a few dominant players (telcos, hyperscalers); Monopoly = single seller.' } },
      { term: 'Magisches Viereck (§ 1 StabG)', simpleExplanation: { de: '4 Staatsziele: Preisniveaustabilität, hoher Beschäftigungsstand, außenwirtschaftliches Gleichgewicht, stetiges Wirtschaftswachstum („magisch“ wegen Zielkonflikten!).', en: '4 macroeconomic targets: price stability, high employment, external trade balance, steady growth ("magic" due to trade-offs!).' } },
      { term: 'Nacherfüllung (§ 439 BGB)', simpleExplanation: { de: 'Vorrangiges Käuferrecht bei mangelhafter Ware: Nachbesserung (Reparatur) ODER Ersatzlieferung (Neulieferung) — die Wahl trifft der Käufer!', en: 'Primary remedy for defective goods: repair OR replacement — the buyer gets to choose!' } },
      { term: 'Beweislastumkehr (§ 477 BGB)', simpleExplanation: { de: 'Bei Verbrauchsgüterkäufen (B2C) wird in den ersten 12 Monaten gesetzlich vermutet, dass der Mangel schon bei Übergabe vorhanden war — der Händler müsste das Gegenteil beweisen!', en: 'In B2C purchases, during the first 12 months the law presumes a defect existed at delivery — the seller bears the burden of proof!' } },
      { term: 'Gerichtliches Mahnverfahren', simpleExplanation: { de: 'Schnelles, standardisiertes Verfahren beim Amtsgericht ohne Klageprozess: Mahnbescheid (2 Wochen Widerspruchsfrist) → Vollstreckungsbescheid → Gerichtsvollzieher.', en: 'Fast court procedure without a full trial: Mahnbescheid (2-week objection window) → enforcement order → bailiff.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Soziale Marktwirtschaft, Marktformen & Preisbildung', en: 'Social Market Economy, Market Structures & Price Formation' },
        paragraphs: [
          {
            de: 'Die Soziale Marktwirtschaft verbindet die Leistungsfähigkeit des freien Wettbewerbs (Privateigentum, Gewerbefreiheit, freie Preisbildung) mit sozialem Ausgleich und Ordnungspolitik. Um freien Wettbewerb zu schützen, überwacht das Bundeskartellamt Fusionen und verbietet Kartelle (Preis- oder Gebietsabsprachen).',
            en: 'Germany’s Social Market Economy pairs free-market competition with social safeguards. The Federal Cartel Office polices mergers and bans illegal price-fixing cartels.',
          },
        ],
        bulletPoints: [
          { de: 'Gleichgewichtspreis: Schnittpunkt von Angebots- und Nachfragekurve — hier wird die größtmögliche Menge umgesetzt (Markträumung).', en: 'Equilibrium price: Intersection of supply and demand curves maximizing market-clearing volume.' },
          { de: 'Käufermarkt (Angebotsüberhang): Preis sinkt, gute Verhandlungsposition für Einkäufer. Verkäufermarkt (Nachfrageüberhang): Preis steigt, Lieferengpässe (z. B. GPU-Knappheit).', en: 'Buyer’s market (surplus): prices fall, strong buyer leverage. Seller’s market (shortage): prices rise (e.g., GPU shortage).' },
          { de: 'Marktformen: Polypol (viele Anbieter, z. B. Bäckereien), Oligopol (wenige große Anbieter, z. B. AWS/Azure/GCP oder Mobilfunknetze), Monopol (1 Anbieter).', en: 'Market forms: Polypoly (many), Oligopoly (a few giants like cloud hyperscalers/telcos), Monopoly (1).' },
        ],
      },
      {
        heading: { de: 'Konjunkturzyklus & das Magische Viereck der Wirtschaftspolitik', en: 'Business Cycles & the Magic Square of Economic Policy' },
        paragraphs: [
          {
            de: 'Wirtschaftliches Wachstum verläuft wellenförmig in vier Konjunkturphasen: Aufschwung (Expansion), Hochkonjunktur (Boom), Abschwung (Rezession) und Tiefstand (Depression). Im Stabilitätsgesetz sind vier zentrale Ziele festgelegt, die „Magisches Viereck“ heißen, weil sie sich teils widersprechen (z. B. Vollbeschäftigung im Boom treibt oft die Inflation nach oben).',
            en: 'Economies move in four cycle phases: Expansion, Boom, Recession, and Depression. The Magic Square defines four macro goals that often conflict (e.g., boom-time full employment fueling inflation).',
          },
        ],
        bulletPoints: [
          { de: '1. Preisniveaustabilität (Ziel der EZB: nahe, aber mittelfristig bei ~2 % Inflation — weder galoppierende Inflation noch schädliche Deflation).', en: '1. Price stability (ECB target ~2% inflation — avoiding runaway inflation or deflation).' },
          { de: '2. Hoher Beschäftigungsstand (niedrige Arbeitslosenquote, Fachkräftesicherung).', en: '2. High employment (low unemployment rate).' },
          { de: '3. Außenwirtschaftliches Gleichgewicht (Exporte und Importe langfristig ausgewogen).', en: '3. External trade balance (balanced exports and imports over time).' },
          { de: '4. Stetiges und angemessenes Wirtschaftswachstum (reales BIP steigt nachhaltig — heute im „Magischen Sechseck“ ergänzt um Umweltschutz & gerechte Einkommensverteilung).', en: '4. Steady economic growth (real GDP — extended in the "Magic Hexagon" by environmental protection & fair income distribution).' },
        ],
        formulaOrCommand: 'Konjunkturphasen:  Aufschwung → Boom (Hochkonjunktur) → Rezession (Abschwung) → Depression (Tief)',
      },
      {
        heading: { de: 'Gewährleistung vs. Garantie & Stufen der Sachmängelhaftung (BGB)', en: 'Statutory Warranty vs. Guarantee & Defect Remedies (BGB)' },
        paragraphs: [
          {
            de: 'Kaum ein Thema kommt in der IHK-WiSo-Prüfung häufiger vor als der Unterschied zwischen gesetzlicher Gewährleistung und freiwilliger Garantie — besonders bei IT-Hardware-Lieferungen (B2B vs. B2C).',
            en: 'Almost no WiSo topic is tested more frequently than statutory warranty vs. voluntary guarantee — especially for IT hardware orders (B2B vs. B2C).',
          },
        ],
        comparisonTable: {
          caption: { de: 'Gesetzliche Gewährleistung vs. Freiwillige Garantie', en: 'Statutory Warranty vs. Voluntary Guarantee' },
          headers: [
            { de: 'Merkmal', en: 'Criterion' },
            { de: 'Gewährleistung (Sachmängelhaftung)', en: 'Statutory Warranty (Gewährleistung)' },
            { de: 'Garantie', en: 'Guarantee (Garantie)' },
          ],
          rows: [
            [
              { de: 'Rechtsgrundlage', en: 'Legal Basis' },
              { de: 'Gesetzlich verpflichtend (§§ 437 ff. BGB)', en: 'Legally mandatory (§§ 437 ff. BGB)' },
              { de: 'Rein freiwillige Zusatzleistung (§ 443 BGB)', en: 'Purely voluntary extra promise (§ 443 BGB)' },
            ],
            [
              { de: 'Ansprechpartner', en: 'Liable Party' },
              { de: 'Immer der Verkäufer / Händler!', en: 'Always the seller / retailer!' },
              { de: 'Meist der Hersteller (selten Händler)', en: 'Usually the manufacturer' },
            ],
            [
              { de: 'Dauer (Neuware B2C)', en: 'Duration (New B2C)' },
              { de: '24 Monate (12 Monate Beweislastumkehr!)', en: '24 months (12-month proof shift!)' },
              { de: 'Frei festlegbar (z. B. 1, 3 oder 5 Jahre)', en: 'Freely defined (e.g. 1, 3, or 5 years)' },
            ],
            [
              { de: 'Was wird abgedeckt?', en: 'Scope' },
              { de: 'Mängel, die bei Übergabe bereits vorlagen', en: 'Defects already present at delivery' },
              { de: 'Haltbarkeit/Funktion laut Garantiebedingungen', en: 'Function/durability per guarantee terms' },
            ],
          ],
        },
        deepDive: {
          de: 'Achtung B2B-Falle (Handelskauf § 377 HGB): Kauft ein IT-Systemhaus Server beim Großhändler (beide Kaufleute!), gilt die unverzügliche Untersuchungs- und Rügepflicht! Offene Mängel müssen sofort gemeldet werden, sonst gilt die Ware als genehmigt!',
          en: 'B2B exam trap (§ 377 HGB): When two commercial businesses trade, the buyer must inspect goods immediately upon delivery and report obvious defects promptly — otherwise the goods count as accepted!',
        },
      },
      {
        heading: { de: 'Lieferverzug, Zahlungsverzug & Gerichtliches Mahnverfahren', en: 'Delivery Default, Payment Default & Court Collection' },
        paragraphs: [
          {
            de: 'Kommt ein Lieferant zu spät (Lieferverzug) oder zahlt ein Kunde seine Rechnung nicht (Zahlungsverzug), greifen klare gesetzliche Fristen. Wichtig: Nicht jede verspätete Lieferung ist sofort Verzug — meist braucht es Fälligkeit, Verschulden und eine Mahnung (Ausnahme: fest vereinbarter Kalendertag wie „Lieferung am 15.05.“ → sofort Verzug ohne Mahnung!).',
            en: 'Late deliveries (delivery default) and unpaid bills (payment default) follow strict rules. Usually maturity, fault, and a reminder are needed — unless a fixed calendar date was agreed (instant default without reminder!).',
          },
        ],
        bulletPoints: [
          { de: 'Zahlungsverzug (B2B): Nach Fälligkeit und Zugang der Rechnung tritt Verzug spätestens nach 30 Tagen auch ohne Mahnung ein (bei B2C nur mit ausdrücklichem Hinweis auf der Rechnung!).', en: 'Payment default (B2B): Automatically starts 30 days after invoice receipt/due date even without a reminder (B2C requires explicit notice on the invoice).' },
          { de: 'Verzugszinsen (§ 288 BGB): B2C = 5 Prozentpunkte über Basiszinssatz; B2B = 9 Prozentpunkte über Basiszinssatz + 40 € Verzugspauschale!', en: 'Default interest (§ 288 BGB): B2C = +5 percentage points above base rate; B2B = +9 percentage points + €40 flat collection fee!' },
          { de: 'Gerichtliches Mahnverfahren: Antrag beim Mahngericht → Mahnbescheid (Schuldner hat 2 Wochen für Widerspruch) → kein Widerspruch → Vollstreckungsbescheid (vollstreckbarer Titel, 30 Jahre gültig!).', en: 'Court recovery: Payment order (Mahnbescheid, 2-week objection window) → enforcement order (enforceable title valid for 30 years!).' },
        ],
        formulaOrCommand: 'Mahnverfahren:  Zahlungsverzug → Mahnbescheid (14 Tage Frist) → Vollstreckungsbescheid → Zwangsvollstreckung',
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_wiso_gewaehrleistung',
        sentenceBefore: { de: 'Bei einem defekten Laptop aus dem Elektronikmarkt richtet sich der gesetzliche Gewährleistungsanspruch (24 Monate) immer gegen den', en: 'For a defective laptop bought from an electronics store, the 24-month statutory warranty claim is always directed against the' },
        sentenceAfter: { de: '.', en: '.' },
        options: [
          { de: 'Verkäufer (Händler)', en: 'Seller (retailer)' },
          { de: 'Hersteller des Prozessors', en: 'CPU manufacturer' },
          { de: 'Paketdienstleister', en: 'Parcel carrier' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'Der Kaufvertrag besteht ausschließlich mit dem Verkäufer/Händler — er darf den Kunden bei Gewährleistungsfällen nicht einfach an den Hersteller abwimmeln!',
          en: 'Your sales contract is strictly with the seller/retailer — they cannot legally brush you off onto the manufacturer for statutory warranty claims!',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-WiSo-Prüfungskern: Sichere Punkte im Recht & Markt', en: 'IHK WiSo Exam Core: Reliable Points in Law & Markets' },
      points: [
        { de: 'Vorrangige vs. nachrangige Mängelrechte: Erst Nacherfüllung (Nachbesserung oder Neulieferung, Käufer wählt!) — erst nach Fristablauf oder 2 erfolglosen Reparaturen folgen Rücktritt, Minderung oder Schadensersatz.', en: 'Two-tier defect remedies: Cure (repair or replacement, buyer chooses!) comes first; rescission, reduction, or damages follow only after failure/deadline.' },
        { de: 'Beim B2B-Handelskauf (§ 377 HGB) sofort prüfen & rügen! Bei versteckten Mängeln unverzüglich nach Entdeckung rügen.', en: 'In B2B commercial trades (§ 377 HGB), inspect on arrival and report obvious defects immediately; report hidden defects promptly upon discovery.' },
        { de: 'Zielkonflikt Magisches Viereck als Klassiker-Antwort: Starkes Wachstum + Vollbeschäftigung führen oft zu steigenden Löhnen und Preisen (Konflikt mit Preisniveaustabilität!).', en: 'Classic Magic Square conflict: Rapid growth + full employment often push wages and prices up, conflicting with price stability!' },
      ],
    },
    references: [
      {
        title: { de: 'Wikipedia: Gewährleistung (Sachmängelhaftung im BGB)', en: 'Wikipedia: Statutory warranty (Germany)' },
        url: 'https://de.wikipedia.org/wiki/Gew%C3%A4hrleistung',
        source: 'Wikipedia',
        summary: { de: 'Rechte bei Sachmängeln, Beweislastumkehr und Abgrenzung zur Garantie.', en: 'Defect remedies, 12-month burden-of-proof shift, and contrast with guarantees.' },
      },
      {
        title: { de: 'Wikipedia: Magisches Viereck (Stabilitätsgesetz)', en: 'Wikipedia: Magic Square (Economics)' },
        url: 'https://de.wikipedia.org/wiki/Magisches_Viereck',
        source: 'Wikipedia',
        summary: { de: 'Die vier gesamtwirtschaftlichen Ziele und ihre typischen Zielkonflikte.', en: 'The four macroeconomic targets and their classic trade-offs.' },
      },
    ],
    interactiveLab: {
      type: 'biz_psych_coach',
      prompt: {
        de: 'Trainiere im BWL- & Wirtschafts-Coach Kennzahlen, rechtliche Entscheidungen und Prüfungsroutine für den WiSo-Teil.',
        en: 'Practice business metrics, legal trade-offs, and exam confidence in the interactive coach.',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Bei einem defekten Monitor kann ich sofort mein Geld zurückverlangen (Rücktritt).“', en: '"If a new monitor is defective, I can immediately demand a full cash refund."' },
        rightUnderstanding: { de: 'Nein! Nach § 437/439 BGB hat die Nacherfüllung (Reparatur oder Neulieferung) grundsätzlich Vorrang. Erst wenn diese scheitert (i. d. R. nach 2 Versuchen) oder verweigert wird, darfst du zurücktreten.', en: 'No! Under German BGB, cure (repair or replacement) has strict priority. Only if cure fails (usually after 2 attempts) or is refused may you cancel for a refund.' },
      },
      {
        wrongThought: { de: '„Wenn der Händler sagt ‚Wenden Sie sich an den Hersteller‘, muss ich das akzeptieren.“', en: '"If the shop tells me to contact the manufacturer instead, I have to accept that."' },
        rightUnderstanding: { de: 'Falsch! Innerhalb der 2-jährigen gesetzlichen Gewährleistung ist immer der Händler dein gesetzlicher Vertragspartner und muss die Nacherfüllung abwickeln.', en: 'Wrong! Within the 2-year statutory warranty, the retailer is your legal contract partner and must handle your claim.' },
      },
    ],
    workedExample: {
      title: { de: 'IT-Systemhaus liefert 10 Notebooks — Kunde zahlt nicht (B2B-Verzug)', en: 'IT Reseller Delivers 10 Laptops — Business Client Fails to Pay (B2B)' },
      steps: [
        { de: 'Ausgangslage: Die IT-GmbH liefert am 01.04. zehn Notebooks an eine Steuerkanzlei (B2B) mit Zahlungsziel „14 Tage netto“ (fällig am 15.04.).', en: 'Scenario: IT GmbH delivers 10 laptops on April 1 to a tax firm (B2B), net 14 days (due April 15).' },
        { de: 'Verzugseintritt: Da ein kalendermäßig bestimmbares Zahlungsziel (oder spätestens 30 Tage nach Rechnungszugang im B2B) überschritten ist, befindet sich der Kunde in Zahlungsverzug.', en: 'Default starts: Once the calendar due date passes (or max 30 days after invoice receipt in B2B), the client is in default.' },
        { de: 'Ansprüche: Neben dem Rechnungsbetrag darf das Systemhaus Verzugszinsen (9 Prozentpunkte über Basiszinssatz) plus 40 € Verzugspauschale (§ 288 Abs. 5 BGB) fordern.', en: 'Remedies: Besides the invoice amount, IT GmbH may claim B2B default interest (base rate + 9 percentage points) plus a €40 flat fee.' },
        { de: 'Eskalation: Bleibt eine freundliche Zahlungserinnerung erfolglos, beantragt das Systemhaus online einen gerichtlichen Mahnbescheid → nach 2 Wochen ohne Widerspruch folgt der Vollstreckungsbescheid.', en: 'Escalation: If a reminder goes unanswered, IT GmbH files an online court Mahnbescheid → after 2 weeks without objection, it obtains an enforcement order.' },
      ],
      result: { de: 'Rechtssichere Forderungsdurchsetzung ohne teure Erst-Klage, inkl. B2B-Verzugspauschale und 30-Jahres-Titel.', en: 'Legally sound debt recovery without a costly initial lawsuit, including B2B flat fee and 30-year enforceable title.' },
    },
    miniChecks: [
      {
        question: { de: 'Ein Verbraucher kauft ein Notebook; nach 8 Monaten fällt das Mainboard ohne Fremdeinwirkung aus. Wer muss beweisen, ob der Mangel schon bei Übergabe vorlag?', en: 'A consumer buys a laptop; 8 months later the mainboard fails without misuse. Who must prove whether the defect existed at delivery?' },
        options: [
          { de: 'Der Händler — wegen der 12-monatigen Beweislastumkehr (§ 477 BGB) bei Verbrauchsgüterkäufen.', en: 'The retailer — due to the 12-month burden-of-proof reversal (§ 477 BGB) in B2C sales.' },
          { de: 'Immer sofort der Käufer ab dem ersten Tag.', en: 'Always the buyer from day one.' },
          { de: 'Das Bundeskartellamt.', en: 'The Federal Cartel Office.' },
          { de: 'Die IHK-Schlichtungsstelle.', en: 'The Chamber of Commerce.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! Seit 2022 gilt bei Verbrauchsgüterkäufen (B2C) eine 12-monatige Beweislastumkehr zugunsten des Käufers.',
          en: 'Exactly! In B2C consumer purchases, a 12-month reversal of burden of proof protects the buyer.',
        },
      },
      {
        question: { de: 'Welche Marktform liegt vor, wenn drei bis vier riesige Anbieter (z. B. im Mobilfunk oder Cloud-Markt) den Großteil der vielen Kunden bedienen?', en: 'Which market form exists when three to four giant providers (e.g., mobile carriers or hyperscale clouds) serve millions of customers?' },
        options: [
          { de: 'Angebots-Oligopol', en: 'Supply Oligopoly' },
          { de: 'Polypol', en: 'Polypoly' },
          { de: 'Monopol', en: 'Monopoly' },
          { de: 'Planwirtschaft', en: 'Command Economy' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! Wenige große Anbieter + viele Nachfrager = Angebots-Oligopol.',
          en: 'Right! Few dominant sellers + many buyers = Supply Oligopoly.',
        },
      },
      {
        question: { de: 'Innerhalb welcher Frist kann ein Schuldner gegen einen zugestellten gerichtlichen Mahnbescheid Widerspruch einlegen?', en: 'Within how many weeks may a debtor object to a served German court payment order (Mahnbescheid)?' },
        options: [
          { de: 'Innerhalb von 2 Wochen ab Zustellung', en: 'Within 2 weeks from service' },
          { de: 'Innerhalb von 24 Stunden', en: 'Within 24 hours' },
          { de: 'Innerhalb von 6 Monaten', en: 'Within 6 months' },
          { de: 'Ein Widerspruch ist beim Mahnbescheid ausgeschlossen', en: 'Objections are not allowed on a payment order' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Perfekt! Verstreichen 2 Wochen ohne Widerspruch, kann der Gläubiger den Vollstreckungsbescheid beantragen.',
          en: 'Spot on! If 2 weeks pass without objection, the creditor can apply for the enforcement order.',
        },
      },
    ],
    feynmanKeywords: ['Soziale Marktwirtschaft', 'Käufermarkt', 'Magisches Viereck', 'Gewährleistung', 'Nacherfüllung', 'Mahnverfahren'],
    nextAction: { label: { de: 'Direkt zur WiSo-Prüfungssimulation', en: 'Launch WiSo Exam Simulation' }, targetView: 'game-exam-simulator' },
  },
];
