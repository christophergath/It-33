import type { ClassroomLesson } from '../../types/classroom';

export const STAGE_2_LESSONS_B: ClassroomLesson[] = [
  // =========================================================================
  // 30. Cloud (IaaS/PaaS/SaaS), IaC (Ansible/Terraform) & REST-APIs
  // =========================================================================
  {
    id: 'les_s2_cloud_iac_rest',
    order: 30,
    stage: 'ap2',
    subject: 'netzwerk',
    moduleId: 'M4',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 12,
    title: {
      de: 'Cloud (IaaS/PaaS/SaaS), IaC (Ansible) & REST-APIs',
      en: 'Cloud (IaaS/PaaS/SaaS), IaC (Ansible) & REST APIs',
    },
    subtitle: {
      de: 'Shared-Responsibility-Modell, Cloud-Modelle, Infrastructure as Code und HTTP-Statuscodes sicher beherrschen',
      en: 'Master Shared Responsibility, Cloud service models, Infrastructure as Code, and HTTP status codes',
    },
    keyTakeaway: {
      de: 'IaaS = virtuelle Server mieten (du pflegst OS), PaaS = Plattform mieten (du lädst Code hoch), SaaS = fertige Software nutzen (du pflegst Daten & Rechte). DSGVO-Verantwortung bleibt IMMER bei dir!',
      en: 'IaaS = rent VMs (you patch OS), PaaS = rent platform (you deploy code), SaaS = use ready software (you manage users & data). GDPR accountability ALWAYS remains yours!',
    },
    everydayAnalogy: {
      title: {
        de: 'Pizza as a Service: Selbst backen vs. Mietküche vs. Restaurant',
        en: 'Pizza as a Service: Homemade vs. Rented Kitchen vs. Restaurant',
      },
      story: {
        de: 'On-Premises heißt: Du kaufst Ofen, Strom, Teig und Belag selbst. IaaS: Du mietest eine voll ausgestattete Küche (Server/Netz), kochst aber dein Rezept (OS & App) selbst. PaaS: Fertiger Teig + heißer Ofen, du legst nur deinen Belag (Code) drauf. SaaS: Du isst im Restaurant (z. B. Microsoft 365) — entscheidest aber trotzdem selbst, wem du deine Daten anvertraust (Berechtigungen & Datenschutz)!',
        en: 'On-Premises means owning oven, power, dough, and toppings. IaaS rents the kitchen (VMs/network); you cook OS & apps. PaaS handles kitchen & dough — you only bring code. SaaS is dining at a restaurant (e.g. Microsoft 365) — yet you still govern permissions, MFA, and data privacy!',
      },
      mapping: [
        { everyday: { de: 'Eigene Küche zu Hause', en: 'Own kitchen at home' }, itConcept: { de: 'On-Premises (alles in eigener Verantwortung)', en: 'On-Premises (you manage everything)' } },
        { everyday: { de: 'Gemietete Großküche', en: 'Rented commercial kitchen' }, itConcept: { de: 'IaaS (AWS EC2, Azure VMs, Hetzner Cloud)', en: 'IaaS (AWS EC2, Azure VMs, Hetzner Cloud)' } },
        { everyday: { de: 'Fertig-Ofen für dein Rezept', en: 'Managed oven for your recipe' }, itConcept: { de: 'PaaS (Managed DB, Azure App Service)', en: 'PaaS (Managed DB, Azure App Service)' } },
        { everyday: { de: 'Fertiges Menü im Restaurant', en: 'Ready meal at a restaurant' }, itConcept: { de: 'SaaS (Microsoft 365, Hosted Nextcloud)', en: 'SaaS (Microsoft 365, Hosted Nextcloud)' } },
      ],
    },
    glossary: [
      { term: 'Shared Responsibility', simpleExplanation: { de: 'Cloud-Anbieter schützt die Infrastruktur (OF the cloud); Kunde schützt Daten, MFA und IAM-Rechte (IN the cloud).', en: 'Provider secures OF the cloud (hardware/DC); customer secures IN the cloud (data, MFA, IAM).' } },
      { term: 'IaC (Terraform / Ansible)', simpleExplanation: { de: 'Server, Netze & Configs als reproduzierbare Textdateien (YAML/HCL) statt per Handklick — mit Idempotenz!', en: 'Provisioning & configuring servers via reproducible text files (YAML/HCL) — idempotently!' } },
      { term: 'Idempotenz', simpleExplanation: { de: '1× oder 10× ausführen erzeugt exakt denselben sauberen Zielzustand ohne Fehler oder Duplikate.', en: 'Running 1× or 10× yields the exact same desired state with no side effects.' } },
      { term: 'HTTP 401 vs. 403', simpleExplanation: { de: '401 Unauthorized = nicht eingeloggt („Wer bist du?“); 403 Forbidden = eingeloggt, aber kein Recht!', en: '401 Unauthorized = not authenticated; 403 Forbidden = authenticated but lacks permission!' } },
    ],
    readingSections: [
      {
        heading: { de: 'Cloud-Modelle & Datenschutz (AVV nach Art. 28 DSGVO)', en: 'Cloud Deployment Models & GDPR DPA (Art. 28)' },
        paragraphs: [
          {
            de: 'Man unterscheidet Public Cloud (skalierbar, OpEx statt CapEx), Private Cloud (exklusiv, volle Kontrolle) und Hybrid Cloud (sensible Kerndaten lokal, skalierbare Dienste in der Public Cloud).',
            en: 'Distinguish Public Cloud (elastic OpEx), Private Cloud (dedicated control), and Hybrid Cloud (sensitive core on-prem, elastic frontends in public cloud).',
          },
          {
            de: 'Verarbeitet ein Cloud-Anbieter personenbezogene Daten, verlangt Art. 28 DSGVO zwingend einen Auftragsverarbeitungsvertrag (AVV), EU/EWR-Standorte und Verschlüsselung bei Übertragung und Speicherung.',
            en: 'Whenever a cloud vendor processes personal data, GDPR Art. 28 mandates a Data Processing Agreement (AVV/DPA), EU/EEA hosting, and encryption in transit & at rest.',
          },
        ],
      },
      {
        heading: { de: 'REST-APIs: Verben & Statuscodes', en: 'REST APIs: HTTP Verbs & Status Codes' },
        paragraphs: [
          {
            de: 'IT-Systeme kommunizieren über REST-APIs (HTTPS + JSON). Verben: GET (lesen), POST (neu anlegen), PUT/PATCH (ändern), DELETE (löschen).',
            en: 'Modern IT platforms integrate via REST APIs (HTTPS + JSON): GET (read), POST (create), PUT/PATCH (update), DELETE (remove).',
          },
        ],
        formulaOrCommand: '200 OK | 201 Created | 400 Bad Request | 401 Unauthorized | 403 Forbidden | 404 Not Found | 500 Server Error',
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungsklassiker zu Cloud & Automatisierung', en: 'IHK Classics on Cloud & Automation' },
      points: [
        { de: 'Vendor Lock-in: Abhängigkeit von einem Anbieter — Gegenmittel: offene Standards (Container/Kubernetes, Terraform) und Exit-Strategie.', en: 'Vendor Lock-in: dependence on one cloud vendor — mitigate with open standards (Kubernetes, Terraform) and an exit plan.' },
        { de: 'CapEx vs. OpEx: Eigene Hardware = Einmalinvestition (CapEx); Cloud = laufende Verbrauchs-Betriebskosten (OpEx).', en: 'CapEx vs. OpEx: Owned servers = upfront CapEx; Cloud = ongoing pay-as-you-go OpEx.' },
        { de: 'Ansible arbeitet agentenlos (SSH bei Linux, WinRM bei Windows) mit YAML-Playbooks.', en: 'Ansible is agentless (SSH on Linux, WinRM on Windows) using YAML playbooks.' },
      ],
    },
    interactiveLab: {
      type: 'osi_encapsulation',
      prompt: {
        de: 'Sieh im OSI-Labor auf Layer 7 nach, wie HTTP/REST-Aufrufe verpackt, per TLS verschlüsselt und über TCP/IP an den Cloud-Endpunkt geschickt werden!',
        en: 'Inspect Layer 7 in the OSI Lab to see how HTTP/REST calls wrap into TLS and TCP/IP packets toward a cloud endpoint!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: 'Bei Microsoft 365 (SaaS) übernimmt Microsoft automatisch unser Backup und unsere DSGVO-Haftung.', en: 'With Microsoft 365 (SaaS), Microsoft handles our backups and GDPR liability.' },
        rightUnderstanding: { de: 'Falsch! Laut Shared-Responsibility haftest DU für DSGVO, MFA und eigene externe Backups gegen Löschfehler oder Ransomware!', en: 'Wrong! Under Shared Responsibility, YOU remain liable for GDPR, MFA, and independent backups!' },
      },
      {
        wrongThought: { de: 'HTTP 401 und 403 bedeuten exakt dasselbe.', en: 'HTTP 401 and 403 mean the exact same thing.' },
        rightUnderstanding: { de: '401 = Authentifizierung fehlt (Login/Token ungültig); 403 = eingeloggt, aber keine Berechtigung (Autorisierung)!', en: '401 = missing/invalid authentication; 403 = authenticated, but lacking authorization!' },
      },
    ],
    workedExample: {
      title: { de: 'Entscheidung: IaaS vs. PaaS vs. SaaS für Firmen-E-Mail', en: 'Choosing IaaS vs. PaaS vs. SaaS for Corporate Email' },
      steps: [
        { de: '1. On-Premises Exchange: volle Kontrolle, aber hoher Patch-Aufwand und eigene Server-Hardware.', en: '1. On-prem Exchange: full control, high patching burden & hardware cost.' },
        { de: '2. IaaS: Exchange-VM in der Cloud — Hardware gespart, aber OS & Exchange weiter selbst patchen.', en: '2. IaaS: Exchange VM in cloud — saves hardware, still requires OS/app patching.' },
        { de: '3. SaaS: Provider patcht OS & Mailserver; IT-Team steuert User, MFA, AVV und externes 3-2-1-Backup.', en: '3. SaaS: provider patches OS & mail; IT manages users, MFA, DPA, and external 3-2-1 backup.' },
      ],
      result: { de: 'Für KMU bietet SaaS + externes Backup die höchste Sicherheit bei kleinstem Wartungsaufwand.', en: 'For SMBs, SaaS + independent backup delivers highest resilience with minimal admin overhead.' },
    },
    miniChecks: [
      {
        question: { de: 'Bei welchem Cloud-Modell mietet der Kunde virtuelle Server und pflegt das Betriebssystem selbst?', en: 'In which cloud model does the customer rent virtual servers and maintain the OS themselves?' },
        options: [{ de: 'SaaS', en: 'SaaS' }, { de: 'PaaS', en: 'PaaS' }, { de: 'IaaS', en: 'IaaS' }, { de: 'FaaS', en: 'FaaS' }],
        correctIndex: 2,
        feedback: { de: 'Genau! Infrastructure as a Service (IaaS) liefert virtuelle Hardware; ab dem OS liegt die Verantwortung beim Kunden.', en: 'Right! IaaS provides virtual infrastructure; OS patching stays with the customer.' },
      },
      {
        question: { de: 'Welcher HTTP-Statuscode meldet: „Du bist eingeloggt, hast aber keine Admin-Rechte“?', en: 'Which HTTP status code means "Authenticated, but lacking admin rights"?' },
        options: [{ de: '200 OK', en: '200 OK' }, { de: '401 Unauthorized', en: '401 Unauthorized' }, { de: '403 Forbidden', en: '403 Forbidden' }, { de: '404 Not Found', en: '404 Not Found' }],
        correctIndex: 2,
        feedback: { de: 'Treffer! 403 Forbidden = Identität bekannt, aber Autorisierung verweigert.', en: 'Spot on! 403 Forbidden = identity known, authorization denied.' },
      },
    ],
    nextAction: {
      label: { de: 'Cloud- & API-Quiz üben', en: 'Practice Cloud & API Quiz' },
      targetView: 'game-rapid-quiz',
    },
  },

  // =========================================================================
  // 31. RAID, 3-2-1-Backup, RPO/RTO & USV (LEGACY ID: les_m5_raid_backup)
  // =========================================================================
  {
    id: 'les_m5_raid_backup',
    order: 31,
    stage: 'ap2',
    subject: 'hardware',
    moduleId: 'M5',
    examPart: 'AP2',
    taskKind: 'calculation',
    estimatedMinutes: 15,
    title: {
      de: 'RAID (0/1/5/6/10), 3-2-1-Backup, RPO/RTO & USV',
      en: 'RAID (0/1/5/6/10), 3-2-1 Backup, RPO/RTO & UPS',
    },
    subtitle: {
      de: 'Nettokapazitäten und Ausfalltoleranzen berechnen, Backup-Strategien planen und USV-Klassen (VFI/VI/VFD) unterscheiden',
      en: 'Calculate net capacities and fault tolerance, design backup strategies, and compare UPS classes (VFI/VI/VFD)',
    },
    keyTakeaway: {
      de: 'RAID ist Verfügbarkeit, NIEMALS ein Backup! Merke 3-2-1-1-0 gegen Ransomware, RPO = max. Datenverlust, RTO = max. Ausfallzeit, und Server brauchen Online-USV (VFI)!',
      en: 'RAID is availability, NEVER a backup! Memorize 3-2-1-1-0 against ransomware, RPO = max data loss, RTO = max downtime, and servers require Online UPS (VFI)!',
    },
    everydayAnalogy: {
      title: {
        de: 'Zwillingsreifen am LKW (RAID) vs. Ersatz-LKW in einer anderen Stadt (Backup)',
        en: 'Twin Truck Tires (RAID) vs. Spare Truck in Another City (Backup)',
      },
      story: {
        de: 'Platzt ein Zwillingsreifen, fährt der LKW einfach weiter — das ist RAID (Verfügbarkeit). Kippt aber die ganze Ladung in den Fluss oder brennt der LKW, helfen Zwillingsreifen nichts! Dafür brauchst du eine Kopie der Ware in einem feuerfesten Lager woanders (Offsite-Backup).',
        en: 'If one twin tire blows out, the truck keeps rolling — that is RAID (availability). If the truck catches fire or dumps its cargo, extra tires cannot save you! You need a copy in a fireproof warehouse elsewhere (offsite backup).',
      },
      mapping: [
        { everyday: { de: 'Zwillingsreifen (weiterfahren bei Defekt)', en: 'Twin tires (keep rolling)' }, itConcept: { de: 'RAID 1 / 5 / 6 / 10 (Hardware-Ausfallschutz)', en: 'RAID 1 / 5 / 6 / 10 (drive-failure resilience)' } },
        { everyday: { de: 'Unveränderliches Archiv woanders', en: 'Immutable archive offsite' }, itConcept: { de: '3-2-1-1-0 Backup (inkl. Offline/Immutable)', en: '3-2-1-1-0 Backup (incl. Offline/Immutable)' } },
        { everyday: { de: 'Wie viele Minuten Arbeit dürfen weg sein?', en: 'Max acceptable data loss?' }, itConcept: { de: 'RPO (Recovery Point Objective)', en: 'RPO (Recovery Point Objective)' } },
        { everyday: { de: 'Wie schnell muss alles wieder laufen?', en: 'Max acceptable downtime?' }, itConcept: { de: 'RTO (Recovery Time Objective)', en: 'RTO (Recovery Time Objective)' } },
      ],
    },
    glossary: [
      { term: 'RAID 5 vs. RAID 6', simpleExplanation: { de: 'RAID 5 (min. 3): Netto (n−1)×K, 1 Ausfall. RAID 6 (min. 4): Netto (n−2)×K, 2 Ausfälle.', en: 'RAID 5 (min 3): net (n−1)×C, 1 failure. RAID 6 (min 4): net (n−2)×C, 2 failures.' } },
      { term: 'RAID 10 (1+0)', simpleExplanation: { de: 'Min. 4 Platten, Netto (n/2)×K; top Schreibleistung (Datenbanken!), übersteht 1 Ausfall pro Spiegelpaar.', en: 'Min 4 disks, net (n/2)×C; fast writes (databases!), survives 1 failure per mirror pair.' } },
      { term: 'Inkrementell vs. Differenziell', simpleExplanation: { de: 'Inkrementell = seit LETZTEM Backup (schnelle Sicherung, lange Kette beim Restore). Differenziell = seit letztem VOLL-Backup (schneller Restore: Voll + letztes Diff).', en: 'Incremental = since LAST backup (fast write, chained restore). Differential = since last FULL backup (fast restore: Full + latest Diff).' } },
      { term: 'USV: VFI / VI / VFD', simpleExplanation: { de: 'VFI (Online/Doppelwandler, 0 ms → Server!), VI (Line-Interactive, 2–4 ms → KMU/Switch), VFD (Offline → nur PC).', en: 'VFI (Online, 0 ms → servers!), VI (Line-Interactive, 2–4 ms → SMB), VFD (Offline → desktop).' } },
    ],
    readingSections: [
      {
        heading: { de: 'RAID-Formeln & die Kleinste-Platte-Regel', en: 'RAID Formulas & The Smallest-Disk Rule' },
        paragraphs: [
          {
            de: 'Bei Hardware-RAID zählt immer die Größe der KLEINSTEN verbauten Platte (K_min) für alle anderen mit! Diese 5 Formeln brauchst du im Schlaf:',
            en: 'In hardware RAID, the SMALLEST installed drive (C_min) limits every drive! Master these 5 formulas:',
          },
        ],
        bulletPoints: [
          { de: 'RAID 0 (min. 2): Netto = n × K | Ausfall = 0 (1 Platte tot = ALLES weg!)', en: 'RAID 0 (min 2): Net = n × C | Fault tolerance = 0' },
          { de: 'RAID 1 (min. 2): Netto = 1 × K | Ausfall = n − 1', en: 'RAID 1 (min 2): Net = 1 × C | Fault tolerance = n − 1' },
          { de: 'RAID 5 (min. 3): Netto = (n − 1) × K | Ausfall = 1', en: 'RAID 5 (min 3): Net = (n − 1) × C | Fault tolerance = 1' },
          { de: 'RAID 6 (min. 4): Netto = (n − 2) × K | Ausfall = 2 (bei großen HDDs wegen Rebuild-Risiko!)', en: 'RAID 6 (min 4): Net = (n − 2) × C | Fault tolerance = 2' },
          { de: 'RAID 10 (min. 4 gerade): Netto = (n / 2) × K | Ausfall = 1 pro Paar', en: 'RAID 10 (min 4 even): Net = (n / 2) × C | Fault tolerance = 1 per pair' },
        ],
        formulaOrCommand: 'RAID 5: (n-1)*K  |  RAID 6: (n-2)*K  |  RAID 10: (n/2)*K   (K = kleinste Platte!)',
      },
      {
        heading: { de: '3-2-1-1-0 Backup-Regel & USV-Dimensionierung', en: '3-2-1-1-0 Backup Rule & UPS Sizing' },
        paragraphs: [
          {
            de: '3-2-1-1-0 schützt gegen Feuer, Diebstahl UND Ransomware: 3 Kopien, auf 2 verschiedenen Medien, 1 extern (Offsite), 1 komplett offline / unveränderlich (Air-Gap / Immutable / WORM) und 0 Fehler im regelmäßigen Restore-Test!',
            en: '3-2-1-1-0 defends against fire, theft, AND ransomware: 3 copies, 2 media types, 1 offsite, 1 offline/immutable (air-gap/WORM), and 0 errors in regular restore drills!',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungsklassiker zu Storage, Backup & USV', en: 'IHK Exam Classics on Storage, Backup & UPS' },
      points: [
        { de: 'Warum schützt RAID nicht vor Ransomware? Weil Verschlüsselung/Löschbefehle in Millisekunden auf alle gespiegelten Platten geschrieben werden!', en: 'Why doesn’t RAID stop ransomware? Encrypt/delete operations replicate across all disks instantly!' },
        { de: 'RPO vs. RTO: RPO = 15 Min („max. 15 Min Datenverlust“); RTO = 1 Std. („spätestens nach 1 Std. wieder online“).', en: 'RPO = max data loss window; RTO = max recovery downtime.' },
        { de: 'USV Scheinleistung (VA) vs. Wirkleistung (W): W = VA × cos(φ) (meist 0,8). Eine 1000-VA-USV trägt bei cos(φ) = 0,8 maximal 800 W!', en: 'UPS VA vs. Watts: W = VA × cos(φ). A 1000 VA UPS at 0.8 PF supports max 800 W!' },
      ],
    },
    interactiveLab: {
      type: 'raid_failure_sim',
      prompt: {
        de: 'Klicke im RAID-Ausfall-Simulator auf einzelne Festplatten, um sie ausfallen zu lassen! Vergleiche RAID 0, 1, 5, 6 und 10 — und sieh, wann RAID 10 trotz zweier gesunder Platten Daten verliert!',
        en: 'Click drives in the RAID Failure Simulator to fail them! Compare RAID 0, 1, 5, 6, and 10 — and see why losing both drives in one RAID 10 mirror pair breaks the array!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: 'Bei RAID 10 mit 4 Platten dürfen immer 2 beliebige Platten ausfallen.', en: 'In a 4-disk RAID 10, any 2 disks may always fail.' },
        rightUnderstanding: { de: 'Garantiert übersteht RAID 10 nur 1 Platte — 2 Ausfälle überlebt es NUR, wenn sie in unterschiedlichen Spiegelpaaren liegen!', en: 'Guaranteed tolerance is 1 disk — 2 failures only survive if they hit different mirror pairs!' },
      },
      {
        wrongThought: { de: 'Eine 2000-VA-USV versorgt Geräte mit 2000 Watt.', en: 'A 2000 VA UPS powers a 2000 Watt load.' },
        rightUnderstanding: { de: 'Nein! Immer mit cos(φ) (z. B. 0,8) multiplizieren: 2000 VA × 0,8 = 1600 W Wirkleistung!', en: 'No! Always multiply by power factor cos(φ) (e.g. 0.8): 2000 VA × 0.8 = 1600 W!' },
      },
    ],
    workedExample: {
      title: { de: 'Nettokapazität: 6 × 4 TB im RAID 6 vs. RAID 10', en: 'Net Capacity: 6 × 4 TB in RAID 6 vs. RAID 10' },
      steps: [
        { de: '1. Brutto gesamt: 6 × 4 TB = 24 TB.', en: '1. Total raw: 6 × 4 TB = 24 TB.' },
        { de: '2. RAID 6: (6 − 2) × 4 TB = 16 TB netto (2 beliebige Platten dürfen ausfallen).', en: '2. RAID 6: (6 − 2) × 4 TB = 16 TB net (any 2 drives may fail).' },
        { de: '3. RAID 10: (6 / 2) × 4 TB = 12 TB netto (höchste Schreibleistung ohne Parität!).', en: '3. RAID 10: (6 / 2) × 4 TB = 12 TB net (peak write IOPS without parity!).' },
      ],
      result: { de: 'Archive/Fileserver → RAID 6 (16 TB); schreibintensive Datenbanken → RAID 10 (12 TB).', en: 'File archives → RAID 6 (16 TB); write-heavy DBs → RAID 10 (12 TB).' },
    },
    miniChecks: [
      {
        question: { de: 'Wie hoch ist die Nettokapazität eines RAID 5 aus 5 Festplatten à 8 TB?', en: 'What is the net capacity of a RAID 5 built from five 8 TB drives?' },
        options: [{ de: '40 TB', en: '40 TB' }, { de: '32 TB', en: '32 TB' }, { de: '24 TB', en: '24 TB' }, { de: '20 TB', en: '20 TB' }],
        correctIndex: 1,
        feedback: { de: 'Richtig! RAID 5 = (n − 1) × K = (5 − 1) × 8 TB = 32 TB.', en: 'Correct! RAID 5 = (n − 1) × C = 4 × 8 TB = 32 TB.' },
      },
      {
        question: { de: 'Welche USV-Klasse hat 0 ms Umschaltzeit und gehört in den Serverraum?', en: 'Which UPS class has 0 ms transfer time and belongs in a server room?' },
        options: [{ de: 'VFD (Offline)', en: 'VFD (Offline)' }, { de: 'VI (Line-Interactive)', en: 'VI (Line-Interactive)' }, { de: 'VFI (Online / Doppelwandler)', en: 'VFI (Online / Double-Conversion)' }, { de: 'Steckdosenleiste', en: 'Power strip' }],
        correctIndex: 2,
        feedback: { de: 'Perfekt! VFI (Doppelwandler) liefert permanent sauberen Strom ohne Umschaltpause.', en: 'Perfect! VFI double-conversion delivers clean power with zero transfer gap.' },
      },
    ],
    nextAction: {
      label: { de: 'RAID & USV im Rechen-Labor üben', en: 'Practice RAID & UPS in Calc Lab' },
      targetView: 'calc-lab',
    },
  },

  // =========================================================================
  // 32. Firewalls, 2-stufige DMZ, VPN & Zero Trust (LEGACY ID: les_m6_firewall_dmz)
  // =========================================================================
  {
    id: 'les_m6_firewall_dmz',
    order: 32,
    stage: 'ap2',
    subject: 'sicherheit',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 14,
    title: {
      de: 'Firewall-Regeln, 2-stufige DMZ, VPN (IPsec/WireGuard) & Zero Trust',
      en: 'Firewall Rules, 2-Tier DMZ, VPN (IPsec/WireGuard) & Zero Trust',
    },
    subtitle: {
      de: 'Whitelist-Prinzip (Top-Down), sichere Pufferzonen für Webserver, verschlüsselte Standort-Tunnel und Zero-Trust-Netze',
      en: 'Whitelist top-down rules, secure buffer zones for public servers, encrypted site tunnels, and Zero Trust architecture',
    },
    keyTakeaway: {
      de: 'Firewall-Regeln werden von OBEN nach UNTEN (First-Match) geprüft und enden IMMER mit „Default Deny Any“! Die 2-stufige DMZ trennt Internet und LAN mit zwei verschiedenen Firewalls.',
      en: 'Firewall rules evaluate TOP-DOWN (first-match) and ALWAYS end with "Default Deny Any"! A 2-tier DMZ isolates Internet and LAN using two distinct firewalls.',
    },
    everydayAnalogy: {
      title: {
        de: 'Die Sicherheits-Schleuse einer Bank (DMZ) mit Türsteher-Liste',
        en: 'A Bank Airlock Lobby (DMZ) with a Bouncer Checklist',
      },
      story: {
        de: 'Eine Bank lässt Kunden von der Straße (Internet) niemals direkt in den Tresorraum (internes LAN). Kunden betreten zuerst die gläserne Kundenhalle (DMZ), in der nur der Geldautomat (Webserver) steht. Zwischen Halle und Tresor steht eine ZWEITE, andere Sicherheitstür (innere Firewall). Und der Türsteher liest seine Gästeliste immer von Zeile 1 nach unten: Wer nicht draufsteht, landet bei „Alle anderen draußen bleiben!“ (Default Deny).',
        en: 'A bank never lets street visitors (Internet) enter the vault (internal LAN). Visitors enter the glass lobby (DMZ) with only the ATM (web server), separated from the vault by a SECOND distinct security door (inner firewall). The bouncer checks the list top-down and denies anyone unlisted at the end.',
      },
      mapping: [
        { everyday: { de: 'Gästeliste von Zeile 1 nach unten', en: 'Guest list read top-to-bottom' }, itConcept: { de: 'Firewall ACL (First-Match, Whitelist + Default Deny)', en: 'Firewall ACL (First-Match, Whitelist + Default Deny)' } },
        { everyday: { de: 'Gläserne Kundenhalle mit zwei Türen', en: 'Glass lobby between two doors' }, itConcept: { de: 'Zweistufige DMZ (2 Firewalls verschiedener Hersteller)', en: '2-Tier DMZ (2 firewalls from different vendors)' } },
        { everyday: { de: 'Gepanzerter Geldtransporter auf Autobahn', en: 'Armored truck on a public highway' }, itConcept: { de: 'VPN-Tunnel (IPsec / WireGuard / OpenVPN)', en: 'VPN Tunnel (IPsec / WireGuard / OpenVPN)' } },
        { everyday: { de: 'Ausweis bei JEDER internen Tür zeigen', en: 'Show badge at EVERY internal door' }, itConcept: { de: 'Zero Trust („Never trust, always verify“)', en: 'Zero Trust ("Never trust, always verify")' } },
      ],
    },
    glossary: [
      { term: 'Stateful Packet Inspection', simpleExplanation: { de: 'Firewall merkt sich aktive Verbindungen in einer State-Table und lässt Antwortpakete automatisch zurück.', en: 'Firewall tracks active connections in a state table and permits reply packets automatically.' } },
      { term: 'NGFW / Reverse Proxy / WAF', simpleExplanation: { de: 'Layer-7-Schutz: terminiert HTTPS am Reverse Proxy und filtert SQL-Injection/XSS (WAF).', en: 'Layer-7 defense: terminates HTTPS at a reverse proxy and blocks SQLi/XSS (WAF).' } },
      { term: 'Site-to-Site vs. End-to-Site VPN', simpleExplanation: { de: 'Site-to-Site verbindet zwei Standorte (Router ↔ Router); End-to-Site verbindet Homeoffice-Laptops mit der Firma.', en: 'Site-to-Site links two offices; End-to-Site connects remote laptops to HQ.' } },
      { term: 'IPsec (ESP) & WireGuard', simpleExplanation: { de: 'IPsec = etablierter Enterprise-Standard (Layer 3, ESP verschlüsselt Daten); WireGuard = schlankes modernes UDP-VPN.', en: 'IPsec = enterprise Layer-3 standard (ESP encrypts payload); WireGuard = ultra-lean modern UDP VPN.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Paketfilter-Regeln richtig schreiben (First-Match!)', en: 'Writing Firewall Rules Correctly (First-Match!)' },
        paragraphs: [
          {
            de: 'Eine Firewall prüft Pakete Zeile für Zeile ab Regel 1. Die erste passende Regel entscheidet (ALLOW/DENY) — alles darunter wird ignoriert! Spezifische Regeln gehören nach OBEN, „Any → Any DENY“ nach GANZ UNTEN.',
            en: 'Firewalls evaluate sequentially from Rule 1. First match wins — put specific rules FIRST and "Any → Any DENY" LAST.',
          },
        ],
        formulaOrCommand: '#1 WAN -> DMZ_Web  TCP 443  ALLOW\n#2 DMZ_Web -> Backend_DB TCP 5432 ALLOW\n#3 Any -> Any      Any       DENY   (Default Deny)',
      },
      {
        heading: { de: '1-stufige vs. 2-stufige DMZ & Zero Trust', en: '1-Tier vs. 2-Tier DMZ & Zero Trust' },
        paragraphs: [
          {
            de: 'Die 2-stufige DMZ nutzt ZWEI getrennte Firewalls verschiedener Hersteller (kein gemeinsamer Zero-Day!). Zero Trust ergänzt den Perimeter: Kein Gerät im LAN wird blind vertraut — jeder Zugriff prüft Identität (MFA), Gerätezustand und Least Privilege.',
            en: 'A 2-tier DMZ uses TWO firewalls from different vendors (no shared zero-day!). Zero Trust verifies identity (MFA), device posture, and least privilege on every request.',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK bei Firewall- & DMZ-Fallstudien abprüft', en: 'What the IHK Checks in Firewall & DMZ Case Studies' },
      points: [
        { de: 'Niemals direkten Internet-Zugriff ins interne LAN erlauben! Öffentliche Server (Web, Reverse Proxy, Mail-Relay) gehören in die DMZ.', en: 'Never allow direct Internet → LAN access! Public servers always belong in the DMZ.' },
        { de: 'Quellport vs. Zielport: Der Client-Quellport ist zufällig („Any“, > 1023), nur der Server-ZIELPORT ist fest (z. B. TCP 443)!', en: 'Client source port is ephemeral ("Any" > 1023); only server DESTINATION port is fixed (e.g. TCP 443)!' },
        { de: 'Datenbank niemals in die DMZ stellen — sondern ins interne Backend-Segment hinter der inneren Firewall.', en: 'Keep databases OUT of the DMZ — place them behind the inner firewall.' },
      ],
    },
    interactiveLab: {
      type: 'crypto_firewall',
      prompt: {
        de: 'Wechsle im Labor zum Firewall-Regel-Simulator: Teste echte Pakete gegen eine Top-Down-ACL und sieh, wie Regelreihenfolge und Default Deny über ALLOW oder DENY entscheiden!',
        en: 'Switch to the Firewall Rule Simulator in the lab: trace packets through a top-down ACL and see how rule order and Default Deny determine ALLOW vs. DENY!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: 'In der HTTPS-Regel setze ich Quellport = 443 UND Zielport = 443.', en: 'In an HTTPS rule I set Source Port = 443 AND Destination Port = 443.' },
        rightUnderstanding: { de: 'Falsch! Der Browser sendet von einem zufälligen hohen Port (> 1023 = Any). Nur der Zielport ist 443!', en: 'Wrong! Browsers use random ephemeral source ports ("Any"). Only the destination port is 443!' },
      },
      {
        wrongThought: { de: '„Any → Any DENY“ gehört ganz nach oben in die Regelliste.', en: '"Any → Any DENY" belongs at the top of the rule list.' },
        rightUnderstanding: { de: 'Dann blockt Regel 1 sofort ALLES (First-Match!). Default Deny steht immer ganz UNTEN!', en: 'Then Rule 1 blocks everything immediately! Default Deny ALWAYS goes LAST!' },
      },
    ],
    workedExample: {
      title: { de: 'Paketprüfung gegen eine 3-Zeilen-ACL', en: 'Tracing a Packet Through a 3-Line ACL' },
      steps: [
        { de: 'Regel 1: WAN → DMZ_Web (172.16.10.5) TCP 443 ALLOW', en: 'Rule 1: WAN → DMZ_Web TCP 443 ALLOW' },
        { de: 'Regel 2: WAN → DMZ_Web (172.16.10.5) TCP 22 DENY', en: 'Rule 2: WAN → DMZ_Web TCP 22 DENY' },
        { de: 'Regel 3: Any → Any Any DENY', en: 'Rule 3: Any → Any Any DENY' },
      ],
      result: { de: 'HTTPS (443) matcht Regel 1 → ALLOW; SSH (22) matcht Regel 2 → DENY; alles andere matcht Regel 3 → DENY.', en: 'HTTPS matches Rule 1 → ALLOW; SSH matches Rule 2 → DENY; everything else hits Rule 3 → DENY.' },
    },
    miniChecks: [
      {
        question: { de: 'In welcher Reihenfolge wertet eine klassische Firewall ihre Regeln aus?', en: 'In what order does a classic firewall evaluate its rules?' },
        options: [{ de: 'Unten nach oben', en: 'Bottom-up' }, { de: 'Oben nach unten (First-Match)', en: 'Top-down (First-Match)' }, { de: 'Immer ALLOW vor DENY', en: 'Always ALLOW first' }, { de: 'Zufällig', en: 'Randomly' }],
        correctIndex: 1,
        feedback: { de: 'Genau! First-Match von oben nach unten — daher Default Deny immer ans Ende.', en: 'Exact! Top-down first-match — always place Default Deny last.' },
      },
      {
        question: { de: 'Warum nutzt man in einer 2-stufigen DMZ idealerweise Firewalls zweier verschiedener Hersteller?', en: 'Why use firewalls from two different vendors in a 2-tier DMZ?' },
        options: [{ de: 'Wegen Rabatt', en: 'For discounts' }, { de: 'Damit eine Zero-Day-Lücke eines Herstellers nicht beide Stufen gleichzeitig knackt', en: 'So one vendor zero-day cannot bypass both tiers simultaneously' }, { de: 'Wegen IPv6', en: 'For IPv6' }, { de: 'Um NAT zu sparen', en: 'To skip NAT' }],
        correctIndex: 1,
        feedback: { de: 'Perfekt — echtes Defense in Depth!', en: 'Perfect — true Defense in Depth!' },
      },
    ],
    nextAction: {
      label: { de: 'Firewall- & Security-Quiz starten', en: 'Start Firewall & Security Quiz' },
      targetView: 'game-rapid-quiz',
    },
  },

  // =========================================================================
  // 33. Kryptografie, PKI/TLS 1.3 & IT-Grundschutz (LEGACY ID: les_m6_crypto_pki)
  // =========================================================================
  {
    id: 'les_m6_crypto_pki',
    order: 33,
    stage: 'ap2',
    subject: 'sicherheit',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 14,
    title: {
      de: 'Kryptografie (AES/RSA/Hash), PKI, TLS 1.3 & BSI-Grundschutz',
      en: 'Cryptography (AES/RSA/Hash), PKI, TLS 1.3 & BSI Standards',
    },
    subtitle: {
      de: 'Symmetrisch, asymmetrisch, hybrid und digitale Signaturen sicher auseinanderhalten sowie Zertifikate, SIEM und NIS2 kennen',
      en: 'Tell symmetric, asymmetric, hybrid crypto, and digital signatures apart plus PKI, SIEM, and NIS2',
    },
    keyTakeaway: {
      de: 'Verschlüsseln mit PUBLIC Key des Empfängers (Vertraulichkeit) — Signieren mit eigenem PRIVATE Key (Integrität & Authentizität)! TLS arbeitet hybrid: asymmetrischer Schlüsseltausch + schnelles symmetrisches AES!',
      en: 'Encrypt with recipient’s PUBLIC key (Confidentiality) — Sign with your own PRIVATE key (Integrity & Authenticity)! TLS is hybrid: asymmetric key exchange + fast symmetric AES!',
    },
    everydayAnalogy: {
      title: {
        de: 'Briefkasten mit Einwurfschlitz (Public Key) & Wachssiegel-Stempel (Signatur)',
        en: 'Mailbox Slot (Public Key) & Personal Wax Seal (Signature)',
      },
      story: {
        de: 'Jeder darf Briefe in Annas Briefkasten werfen (ihr Public Key ist öffentlich), aber NUR Anna hat den Briefkastenschlüssel (Private Key) zum Öffnen. Wenn Anna einen Vertrag schickt, drückt sie ihr persönliches Wachssiegel darauf (Signatur mit ihrem Private Key): Jeder kann mit dem öffentlichen Muster (Public Key) prüfen, ob der Vertrag wirklich von Anna kommt und unverändert blieb.',
        en: 'Anyone can drop a letter into Anna’s mailbox (Public Key), yet ONLY Anna owns the mailbox key (Private Key) to read it. When Anna sends a contract, she stamps her personal wax seal (signing with her Private Key) so anyone can verify authenticity and integrity with her Public Key.',
      },
      mapping: [
        { everyday: { de: 'Ein gemeinsamer Haustürschlüssel', en: 'One shared house key' }, itConcept: { de: 'Symmetrisch (AES-256) — blitzschnell, Schlüsseltausch schwer', en: 'Symmetric (AES-256) — ultra-fast, hard key distribution' } },
        { everyday: { de: 'Briefkasten + eigener Schlüssel', en: 'Mailbox slot + private key' }, itConcept: { de: 'Asymmetrisch (RSA, ECC) — löst Schlüsseltausch & Signatur', en: 'Asymmetric (RSA, ECC) — solves key exchange & signatures' } },
        { everyday: { de: 'Fingerabdruck eines Dokuments', en: 'Document fingerprint' }, itConcept: { de: 'Hash (SHA-256) — Einwegfunktion, Lawineneffekt', en: 'Hash (SHA-256) — one-way function, avalanche effect' } },
        { everyday: { de: 'Notar beglaubigt deinen Ausweis', en: 'Notary certifies your ID' }, itConcept: { de: 'PKI & CA (X.509-Zertifikat, OCSP/CRL)', en: 'PKI & CA (X.509 Certificate, OCSP/CRL)' } },
      ],
    },
    glossary: [
      { term: 'Lawineneffekt (Hash)', simpleExplanation: { de: 'Ändert man 1 Zeichen, verändert sich der gesamte SHA-256-Hash völlig unvorhersehbar. Hashes sind NICHT entschlüsselbar!', en: 'Flipping 1 character scrambles the whole SHA-256 hash. Hashes are ONE-WAY!' } },
      { term: 'Digitale Signatur', simpleExplanation: { de: 'Hash der Nachricht verschlüsselt mit Absender-PRIVATE-Key → beweist Integrität + Authentizität + Nichtabstreitbarkeit.', en: 'Message hash signed with sender’s PRIVATE key → proves integrity, authenticity, and non-repudiation.' } },
      { term: 'PFS (Perfect Forward Secrecy)', simpleExplanation: { de: 'Jede TLS-1.3-Sitzung handelt einen frischen Einmal-Schlüssel (ECDHE) aus: Alte Mitschnitte bleiben selbst bei späterem Key-Diebstahl sicher!', en: 'Each TLS 1.3 session uses fresh ephemeral keys (ECDHE): past traffic stays safe even if the server key leaks later!' } },
      { term: 'SIEM / ISO 27001 / NIS2', simpleExplanation: { de: 'SIEM korreliert Security-Logs zentral; ISO 27001 / BSI IT-Grundschutz sind ISMS-Standards; NIS2 verschärft Cyber-Meldepflichten (24h/72h).', en: 'SIEM correlates security logs; ISO 27001 / BSI Grundschutz are ISMS standards; NIS2 enforces strict incident reporting.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die 4 Säulen der Kryptografie in einer Übersicht', en: 'The 4 Pillars of Cryptography at a Glance' },
        paragraphs: [
          {
            de: 'Präge dir genau ein, welches kryptografische Verfahren welches Schutzziel liefert:',
            en: 'Know exactly which cryptographic tool achieves which protection goal:',
          },
        ],
        bulletPoints: [
          { de: 'Symmetrisch (AES-256, ChaCha20): 1 geheimer Schlüssel → Vertraulichkeit für große Datenmengen (Disk, VPN, HTTPS-Daten).', en: 'Symmetric (AES-256, ChaCha20): 1 secret key → confidentiality for bulk data.' },
          { de: 'Asymmetrisch (RSA ≥ 3072, ECC/Ed25519): Public + Private Key → Schlüsselaustausch und digitale Signaturen.', en: 'Asymmetric (RSA ≥ 3072, ECC/Ed25519): Public + Private key pair → key exchange & signatures.' },
          { de: 'Hybrid (TLS 1.3, PGP, SSH): Asymmetrisch tauscht Session-Key, symmetrisch (AES) verschlüsselt den Datenstrom!', en: 'Hybrid (TLS 1.3, PGP, SSH): Asymmetric negotiates session key, AES encrypts bulk stream!' },
          { de: 'Hashing (SHA-256; Passwörter mit Argon2/bcrypt + Salt): Einweg-Prüfsumme → Integrität & sichere Passwort-Speicherung.', en: 'Hashing (SHA-256; Argon2/bcrypt + salt for passwords): one-way digest → integrity & password storage.' },
        ],
      },
      {
        heading: { de: 'PKI, X.509-Zertifikate & Sperrprüfung (CRL / OCSP)', en: 'PKI, X.509 Certificates & Revocation (CRL / OCSP)' },
        paragraphs: [
          {
            de: 'Eine Zertifizierungsstelle (CA) signiert das X.509-Zertifikat eines Servers und bestätigt damit, dass der Public Key wirklich zur Domain gehört (Schutz vor Man-in-the-Middle). Gestohlene Zertifikate werden vorzeitig gesperrt und über CRL oder OCSP / OCSP-Stapling geprüft.',
            en: 'A Certificate Authority (CA) signs a server’s X.509 certificate to prove domain ownership (stopping MitM). Compromised certificates are revoked via CRL or OCSP / OCSP Stapling.',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungs-Gold für Security & Kryptografie', en: 'IHK Exam Gold for Security & Cryptography' },
      points: [
        { de: 'Schlüsselwahl: Verschlüsseln = Empfänger-PUBLIC-Key. Signieren = Absender-PRIVATE-Key.', en: 'Key rule: Encrypt = Recipient PUBLIC key. Sign = Sender PRIVATE key.' },
        { de: 'Passwörter mit Salt + Argon2/bcrypt hashen: Salt verhindert Rainbow-Tables und identische Hashes bei gleichen Passwörtern!', en: 'Hash passwords with Salt + Argon2/bcrypt to defeat rainbow tables and hide identical passwords!' },
        { de: 'Verboten/unsicher: MD5, SHA-1, DES, 3DES, RC4, TLS 1.0/1.1! Empfehlen: AES-256, SHA-256, ECC/RSA ≥ 3072, TLS 1.3.', en: 'Obsolete: MD5, SHA-1, DES, 3DES, RC4, TLS 1.0/1.1! Always recommend AES-256, SHA-256, ECC/RSA ≥ 3072, TLS 1.3.' },
      ],
    },
    interactiveLab: {
      type: 'crypto_firewall',
      prompt: {
        de: 'Probiere im Kryptografie-Labor den Hash-Lawineneffekt aus: Ändere nur EIN Zeichen im Text und sieh, wie der komplette Fingerabdruck kippt! Vergleiche auch Verschlüsselung vs. Signatur.',
        en: 'Test the Hash Avalanche Effect in the Crypto Lab: change just ONE character and watch the entire digest flip! Also compare Encryption vs. Signature.',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: 'SHA-256 kann man mit dem passenden Schlüssel wieder entschlüsseln.', en: 'SHA-256 can be decrypted with the right key.' },
        rightUnderstanding: { de: 'Nein! Hashing ist eine Einwegfunktion ohne Schlüssel — man vergleicht immer nur neu berechnete Hashes.', en: 'No! Hashing is keyless and one-way — you only verify by re-hashing and comparing digests.' },
      },
      {
        wrongThought: { de: 'HTTPS verschlüsselt die ganze Website direkt mit RSA.', en: 'HTTPS encrypts the whole website directly with RSA.' },
        rightUnderstanding: { de: 'Asymmetrisch wäre viel zu langsam! TLS nutzt Hybrid-Verschlüsselung: ECDHE für den Schlüsseltausch, AES-GCM für die Daten.', en: 'Asymmetric is far too slow! TLS is hybrid: ECDHE key exchange + symmetric AES-GCM for data.' },
      },
    ],
    workedExample: {
      title: { de: 'Bob schickt Alice eine verschlüsselte UND signierte E-Mail', en: 'Bob Sends Alice an Encrypted AND Signed Email' },
      steps: [
        { de: '1. Signatur: SHA-256-Hash mit BOBS PRIVATE Key signieren (Integrität + Absenderbeweis).', en: '1. Signature: sign SHA-256 hash with BOB’s PRIVATE key.' },
        { de: '2. Verschlüsselung: Mail mit Einmal-AES-Key verschlüsseln; AES-Key mit ALICES PUBLIC Key verpacken.', en: '2. Confidentiality: encrypt mail with random AES key; wrap AES key with ALICE’s PUBLIC key.' },
        { de: '3. Bei Alice: AES-Key mit ALICES PRIVATE Key öffnen, Signatur mit BOBS PUBLIC Key prüfen.', en: '3. Alice unwraps AES key with ALICE’s PRIVATE key and verifies signature with BOB’s PUBLIC key.' },
      ],
      result: { de: 'Vertraulichkeit, Integrität und Authentizität sind alle drei gleichzeitig garantiert!', en: 'Confidentiality, integrity, and authenticity are all guaranteed simultaneously!' },
    },
    miniChecks: [
      {
        question: { de: 'Mit welchem Schlüssel wird eine digitale Signatur ERSTELLT?', en: 'Which key is used to CREATE a digital signature?' },
        options: [{ de: 'Public Key des Empfängers', en: 'Recipient’s Public Key' }, { de: 'Private Key des Absenders', en: 'Sender’s Private Key' }, { de: 'Public Key des Absenders', en: 'Sender’s Public Key' }, { de: 'Private Key des Empfängers', en: 'Recipient’s Private Key' }],
        correctIndex: 1,
        feedback: { de: 'Exakt! Nur der Absender besitzt seinen Private Key — jeder prüft mit dem Public Key des Absenders.', en: 'Exact! Only the sender holds their Private Key — anyone verifies with the sender’s Public Key.' },
      },
      {
        question: { de: 'Warum nutzt TLS 1.3 ein hybrides Verfahren statt reiner asymmetrischer Verschlüsselung?', en: 'Why does TLS 1.3 use hybrid crypto instead of pure asymmetric encryption?' },
        options: [{ de: 'Weil symmetrische Verfahren (AES) für große Datenmengen tausendfach schneller sind', en: 'Because symmetric ciphers (AES) are orders of magnitude faster for bulk data' }, { de: 'Weil asymmetrische Verfahren nicht geheim sind', en: 'Because asymmetric ciphers are not secret' }, { de: 'Weil Browser kein AES können', en: 'Because browsers lack AES' }, { de: 'Nur aus Lizenzgründen', en: 'Only for licensing' }],
        correctIndex: 0,
        feedback: { de: 'Perfekt! Sicherer Schlüsseltausch + blitzschnelle AES-Datenübertragung.', en: 'Perfect! Secure key exchange + blazing-fast AES bulk encryption.' },
      },
    ],
    nextAction: {
      label: { de: 'Security-Quiz vertiefen', en: 'Practice Security Quiz' },
      targetView: 'game-rapid-quiz',
    },
  },

  // =========================================================================
  // 34. Datenbank-Design: ER-Modell & Normalisierung 1NF–3NF (LEGACY ID: les_m7_sql_normalization)
  // =========================================================================
  {
    id: 'les_m7_sql_normalization',
    order: 34,
    stage: 'ap2',
    subject: 'datenbanken',
    moduleId: 'M7',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 14,
    title: {
      de: 'Datenbank-Design: ER-Modell, Schlüssel & Normalisierung (1NF–3NF)',
      en: 'Database Design: ER Modeling, Keys & Normalization (1NF–3NF)',
    },
    subtitle: {
      de: 'Redundanzen und Änderungsanomalien beseitigen, 1:n- vs. m:n-Beziehungen auflösen und Tabellen sicher in die 3NF überführen',
      en: 'Eliminate redundancies and anomalies, resolve 1:n vs. m:n relationships, and normalize tables cleanly to 3NF',
    },
    keyTakeaway: {
      de: '1NF = Atomare Zellen (1 Wert pro Feld), 2NF = Voll abhängig vom gesamten Primärschlüssel, 3NF = Keine transitiven Abhängigkeiten (Nicht-Schlüssel hängt nicht von anderem Nicht-Schlüssel ab, z. B. PLZ → Ort)!',
      en: '1NF = Atomic cells (1 value per cell), 2NF = Full dependency on entire primary key, 3NF = No transitive dependencies (e.g. ZIP → City)!',
    },
    everydayAnalogy: {
      title: {
        de: 'Chaos-Excel-Liste vs. sauber sortierter Karteikasten',
        en: 'Messy Spreadsheet vs. Clean Filing Cabinet',
      },
      story: {
        de: 'Steht in einer Excel-Tabelle bei jeder Bestellung wieder Kundenname, Straße, PLZ und Ort, musst du beim Umzug 47 Zeilen ändern — vergisst du eine, widerspricht sich deine Datenbank (Update-Anomalie!). Mit Normalisierung hat jeder Kunde genau EINE Karteikarte (Kunden_ID), und Bestellungen verweisen nur auf diese ID.',
        en: 'Repeating customer name, street, ZIP, and city on every order forces 47 edits when a customer moves — miss one and data contradicts itself (Update Anomaly!). Normalization gives each customer ONE card (Customer_ID), and orders simply reference that ID.',
      },
      mapping: [
        { everyday: { de: 'Eindeutige Ausweisnummer', en: 'Unique ID number' }, itConcept: { de: 'Primärschlüssel (PK, Primary Key)', en: 'Primary Key (PK)' } },
        { everyday: { de: 'Querverweis auf andere Kartei', en: 'Cross-reference to another card' }, itConcept: { de: 'Fremdschlüssel (FK, Foreign Key)', en: 'Foreign Key (FK)' } },
        { everyday: { de: 'Kommalisten in einer Zelle zerlegen', en: 'Splitting comma lists in one cell' }, itConcept: { de: '1. Normalform (1NF — Atomarität)', en: '1st Normal Form (1NF — Atomicity)' } },
        { everyday: { de: 'PLZ → Ort in eigene Tabelle auslagern', en: 'Moving ZIP → City to own table' }, itConcept: { de: '3. Normalform (3NF — keine transitiven Abhängigkeiten)', en: '3rd Normal Form (3NF — no transitive dependencies)' } },
      ],
    },
    glossary: [
      { term: 'Primär- & Fremdschlüssel (PK/FK)', simpleExplanation: { de: 'PK identifiziert jede Zeile eindeutig; FK verweist auf PK einer anderen Tabelle (Referenzielle Integrität).', en: 'PK uniquely identifies each row; FK references another table’s PK (Referential Integrity).' } },
      { term: 'Anomalien (Insert/Update/Delete)', simpleExplanation: { de: 'Fehler durch Redundanz: mehrfache Updates, nichts anlegen ohne Auftrag, Kunden mit letztem Auftrag mitlöschen.', en: 'Redundancy bugs: inconsistent updates, blocked inserts, or unintended cascade data loss.' } },
      { term: 'm:n-Auflösung (Zwischentabelle)', simpleExplanation: { de: 'Jede m:n-Beziehung (Schüler ↔ Kurse) wird durch eine Zwischentabelle mit zwei 1:n-Beziehungen gelöst.', en: 'Every m:n relationship is resolved via a junction table with two 1:n links.' } },
      { term: 'Transitive Abhängigkeit', simpleExplanation: { de: 'PK → Attribut A → Attribut B (z. B. Kunden_ID → PLZ → Ort). Verletzt die 3NF!', en: 'PK → Attribute A → Attribute B (e.g. Customer_ID → ZIP → City). Violates 3NF!' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die 3 Normalformen Schritt für Schritt (IHK-Rezept)', en: 'The 3 Normal Forms Step by Step (IHK Recipe)' },
        paragraphs: [
          {
            de: 'Eine Tabelle erreicht die 3NF, wenn sie Stufe 1, 2 und 3 nacheinander erfüllt:',
            en: 'A table reaches 3NF by satisfying levels 1, 2, and 3 in order:',
          },
        ],
        bulletPoints: [
          { de: '1NF (Atomar): 1 unteilbarer Wert pro Zelle (Vorname + Nachname trennen, keine Kommalisten).', en: '1NF (Atomic): 1 indivisible value per cell (no multi-value lists).' },
          { de: '2NF (Voll abhängig): Jedes Nicht-Schlüssel-Attribut hängt vom GESAMTEN zusammengesetzten PK ab.', en: '2NF (Full dependency): Every non-key column depends on the ENTIRE composite PK.' },
          { de: '3NF (Keine transitiven Abhängigkeiten): Kein Nicht-Schlüssel bestimmt einen anderen Nicht-Schlüssel (PLZ → Ort auslagern!).', en: '3NF (No transitive dependency): No non-key column determines another non-key column.' },
        ],
        formulaOrCommand: 'Codd-Merksatz: „Jedes Attribut hängt vom Schlüssel ab, vom GANZEN Schlüssel (2NF) und von NICHTS als dem Schlüssel (3NF)!“',
      },
      {
        heading: { de: 'Kardinalitäten im ER-Diagramm (1:1, 1:n, m:n)', en: 'Cardinalities in ER Diagrams (1:1, 1:n, m:n)' },
        paragraphs: [
          {
            de: 'Bei 1:n (1 Kunde → n Bestellungen) wandert der PK der 1-Seite (Kunden_ID) IMMER als Fremdschlüssel auf die n-Seite (in Bestellungen)! Bei m:n (Bestellung ↔ Artikel) entsteht eine Zwischentabelle „Bestellpositionen(Bestell_ID, Artikel_ID, Menge)“.',
            en: 'In 1:n (1 Customer → n Orders), the 1-side PK ALWAYS moves as a Foreign Key into the n-side table (Orders)! For m:n, create a junction table OrderItems(Order_ID, Product_ID, Qty).',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungsfallen bei ER-Modell & Normalisierung', en: 'IHK Traps in ER Modeling & Normalization' },
      points: [
        { de: 'Historischer Einzelpreis in „Bestellpositionen“ ist KEINE unerwünschte Redundanz — sonst würden alte Rechnungen sich ändern, wenn der Artikelpreis heute steigt!', en: 'Storing historical unit_price on OrderItems is NOT bad redundancy — old invoices must not change when product prices update!' },
        { de: '1NF + einfacher (1-spaltiger) Primärschlüssel → automatisch schon 2NF!', en: '1NF + single-column primary key → automatically 2NF!' },
        { de: 'PK immer unterstreichen, FK sauber kennzeichnen!', en: 'Always clearly mark PK and FK in exam schemas!' },
      ],
    },
    interactiveLab: {
      type: 'db_norm_algo',
      preset: 'norm',
      prompt: {
        de: 'Klicke im Normalisierungs-Visualizer durch 0NF → 1NF → 2NF → 3NF und sieh live, wie aus einer Chaos-Tabelle saubere verknüpfte Relationen entstehen!',
        en: 'Step through 0NF → 1NF → 2NF → 3NF in the Normalization Visualizer and watch one messy table transform into clean linked relations!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: 'Bei 1:n (1 Abteilung hat n Mitarbeiter) kommt Mitarbeiter_ID in die Tabelle Abteilung.', en: 'In 1:n (1 Dept has n Employees), Employee_ID goes into Department.' },
        rightUnderstanding: { de: 'Umgekehrt! Der Fremdschlüssel wandert IMMER auf die n-Seite: Abteilungs_ID kommt in Mitarbeiter!', en: 'Opposite! The Foreign Key ALWAYS goes on the n-side: Dept_ID sits inside Employees!' },
      },
      {
        wrongThought: { de: 'Eine m:n-Beziehung löse ich mit je einem Fremdschlüssel auf beiden Seiten.', en: 'Resolve m:n with one FK on each side.' },
        rightUnderstanding: { de: 'Unmöglich in 1NF! Jede m:n-Beziehung braucht eine Zwischentabelle mit zwei Fremdschlüsseln.', en: 'Impossible in 1NF! Every m:n relationship needs a junction table.' },
      },
    ],
    workedExample: {
      title: { de: 'Kunden(KundenID, Name, PLZ, Ort) in die 3NF bringen', en: 'Normalizing Customers(CustomerID, Name, ZIP, City) to 3NF' },
      steps: [
        { de: '1. 1NF: Name → Vorname + Nachname (atomar).', en: '1. 1NF: Split Name → FirstName + LastName.' },
        { de: '2. 2NF: Einfacher PK (KundenID) → automatisch 2NF.', en: '2. 2NF: Single PK → automatically 2NF.' },
        { de: '3. 3NF: KundenID → PLZ → Ort (transitiv!) auslagern.', en: '3. 3NF: Extract transitive ZIP → City.' },
      ],
      result: { de: 'Kunden(PK KundenID, Vorname, Nachname, FK PLZ) + Orte(PK PLZ, Ort). 100 % 3NF!', en: 'Customers(PK CustomerID, FirstName, LastName, FK ZIP) + Cities(PK ZIP, City). Clean 3NF!' },
    },
    miniChecks: [
      {
        question: { de: 'Welche Normalform wird verletzt, wenn in „Kunden“ sowohl PLZ als auch Ort stehen?', en: 'Which normal form is violated when Customers stores both ZIP and City?' },
        options: [{ de: '1. Normalform', en: '1st Normal Form' }, { de: '2. Normalform', en: '2nd Normal Form' }, { de: '3. Normalform (transitive Abhängigkeit)', en: '3rd Normal Form (transitive dependency)' }, { de: 'Keine', en: 'None' }],
        correctIndex: 2,
        feedback: { de: 'Genau! Ort hängt vom Nicht-Schlüssel PLZ ab → transitive Abhängigkeit → 3NF verletzt.', en: 'Right! City depends on non-key ZIP → transitive dependency → violates 3NF.' },
      },
      {
        question: { de: 'Wie wird eine m:n-Beziehung zwischen „Schüler“ und „Kurse“ umgesetzt?', en: 'How is an m:n relationship between Students and Courses implemented?' },
        options: [{ de: 'Durch eine Zwischentabelle (FK Schueler_ID & FK Kurs_ID)', en: 'Via a junction table (FK Student_ID & FK Course_ID)' }, { de: 'Durch Kommalisten', en: 'With comma lists' }, { de: 'Gar nicht', en: 'Not possible' }, { de: 'Nur mit Indizes', en: 'Only with indexes' }],
        correctIndex: 0,
        feedback: { de: 'Perfekt! Die Zwischentabelle zerlegt m:n in zwei saubere 1:n-Beziehungen.', en: 'Perfect! The junction table breaks m:n into two clean 1:n links.' },
      },
    ],
    nextAction: {
      label: { de: 'Datenbank- & Normalisierungs-Quiz starten', en: 'Start Database & Normalization Quiz' },
      targetView: 'game-rapid-quiz',
    },
  },

  // =========================================================================
  // 35. SQL-Praxis für die IHK: JOINs, GROUP BY/HAVING, NULL & ACID
  // =========================================================================
  {
    id: 'les_s2_sql_practice',
    order: 35,
    stage: 'ap2',
    subject: 'datenbanken',
    moduleId: 'M7',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 14,
    title: {
      de: 'SQL-Praxis für die IHK: JOINs, GROUP BY/HAVING, NULL & ACID',
      en: 'SQL Practice for IHK: JOINs, GROUP BY/HAVING, NULL & ACID',
    },
    subtitle: {
      de: 'Tabellen sicher verknüpfen, Gruppen mit HAVING filtern, fehlende Datensätze mit LEFT JOIN finden und Transaktionen verstehen',
      en: 'Join tables cleanly, filter aggregates with HAVING, find missing records with LEFT JOIN, and master ACID',
    },
    keyTakeaway: {
      de: 'WHERE filtert EINZELNE Zeilen VOR GROUP BY — HAVING filtert GRUPPEN (COUNT/SUM/AVG) NACH GROUP BY! Auf NULL prüft man IMMER mit „IS NULL“, niemals „= NULL“!',
      en: 'WHERE filters INDIVIDUAL rows BEFORE GROUP BY — HAVING filters GROUPS (COUNT/SUM/AVG) AFTER GROUP BY! Always check NULL with "IS NULL", never "= NULL"!',
    },
    everydayAnalogy: {
      title: {
        de: 'Zwei Schulklassen-Listen zusammenlegen und zählen',
        en: 'Merging Two School Lists and Counting',
      },
      story: {
        de: 'Liste A enthält alle Schüler, Liste B alle ausgeliehenen Bücher. INNER JOIN zeigt nur Schüler MIT Buch. LEFT JOIN zeigt ALLE Schüler — wer kein Buch hat, bekommt hinten ein leeres Feld (NULL). Willst du Schüler finden, die noch NIE ein Buch geliehen haben? LEFT JOIN + WHERE Buch_ID IS NULL!',
        en: 'List A has all students; List B has borrowed books. INNER JOIN shows only students WITH books. LEFT JOIN shows ALL students — those without a book show NULL on the right. Find students with zero books? LEFT JOIN + WHERE Book_ID IS NULL!',
      },
      mapping: [
        { everyday: { de: 'Nur Treffer in beiden Listen', en: 'Matches in both lists only' }, itConcept: { de: 'INNER JOIN ... ON a.id = b.a_id', en: 'INNER JOIN ... ON a.id = b.a_id' } },
        { everyday: { de: 'Alle links + leere Felder wenn rechts nichts passt', en: 'All left rows + NULL on miss' }, itConcept: { de: 'LEFT JOIN (+ WHERE b.id IS NULL)', en: 'LEFT JOIN (+ WHERE b.id IS NULL)' } },
        { everyday: { de: 'Vorher aussortieren vs. nach dem Zählen filtern', en: 'Filter before vs. after counting' }, itConcept: { de: 'WHERE (Zeilen) vs. HAVING (Aggregate)', en: 'WHERE (rows) vs. HAVING (aggregates)' } },
        { everyday: { de: 'Überweisung: ganz oder gar nicht!', en: 'Bank transfer: all or nothing!' }, itConcept: { de: 'ACID-Transaktionen (BEGIN / COMMIT / ROLLBACK)', en: 'ACID Transactions (BEGIN / COMMIT / ROLLBACK)' } },
      ],
    },
    glossary: [
      { term: 'DDL vs. DML', simpleExplanation: { de: 'DDL ändert Struktur (CREATE, ALTER, DROP); DML bearbeitet Daten (SELECT, INSERT, UPDATE, DELETE).', en: 'DDL defines schema (CREATE/ALTER/DROP); DML manipulates rows (SELECT/INSERT/UPDATE/DELETE).' } },
      { term: 'GROUP BY & HAVING', simpleExplanation: { de: 'GROUP BY fasst Zeilen zusammen; HAVING filtert Aggregat-Ergebnisse (COUNT, SUM, AVG, MAX, MIN).', en: 'GROUP BY groups rows; HAVING filters aggregate results (COUNT, SUM, AVG, MAX, MIN).' } },
      { term: 'ACID', simpleExplanation: { de: 'Atomicity (Alles-oder-Nichts), Consistency, Isolation, Durability — die 4 Garantien relationaler Transaktionen.', en: 'Atomicity, Consistency, Isolation, Durability — the 4 transactional guarantees.' } },
      { term: 'Prepared Statements', simpleExplanation: { de: 'Trennt SQL-Befehl von Benutzereingaben (Platzhalter ?) → wirksamster Schutz gegen SQL-Injection!', en: 'Separates SQL from input via placeholders (?) → #1 defense against SQL Injection!' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die feste Klausel-Reihenfolge in SQL SELECT', en: 'The Fixed Clause Order in SQL SELECT' },
        paragraphs: [
          {
            de: 'SQL-Schlüsselwörter müssen immer in genau dieser Reihenfolge stehen:',
            en: 'SQL clauses must always follow this exact sequence:',
          },
        ],
        formulaOrCommand: 'SELECT k.name, COUNT(b.id) AS anzahl\nFROM kunden k\nLEFT JOIN bestellungen b ON k.id = b.kunden_id\nWHERE k.aktiv = 1\nGROUP BY k.id, k.name\nHAVING COUNT(b.id) >= 3\nORDER BY anzahl DESC;',
      },
      {
        heading: { de: 'UPDATE, DELETE & die WHERE-Schutzregel', en: 'UPDATE, DELETE & the Missing WHERE Trap' },
        paragraphs: [
          {
            de: '„DELETE FROM kunden;“ ohne WHERE löscht die gesamte Tabelle! Prüfe Bedingungen immer erst mit SELECT und kapsle kritische Änderungen in Transaktionen (BEGIN; ... COMMIT/ROLLBACK;).',
            en: '"DELETE FROM customers;" without WHERE wipes the whole table! Test conditions with SELECT first and wrap changes in transactions.',
          },
        ],
        formulaOrCommand: 'UPDATE artikel SET preis = preis * 1.05 WHERE kategorie = \'Hardware\';',
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungs-Lieblinge in SQL', en: 'IHK Exam Favorites in SQL' },
      points: [
        { de: '„Alle Kunden OHNE Bestellung“: LEFT JOIN ... WHERE b.id IS NULL — absoluter Klassiker!', en: '"All customers WITHOUT orders": LEFT JOIN ... WHERE b.id IS NULL — appears almost every year!' },
        { de: 'Jede Spalte im SELECT außerhalb einer Aggregatfunktion MUSS im GROUP BY stehen!', en: 'Every non-aggregated column in SELECT MUST appear in GROUP BY!' },
        { de: 'Index (B-Tree): beschleunigt SELECT/WHERE/JOIN enorm, verlangsamt aber INSERT/UPDATE/DELETE leicht.', en: 'Index (B-Tree): speeds up reads dramatically, slightly slows writes.' },
      ],
    },
    interactiveLab: {
      type: 'db_norm_algo',
      preset: 'norm',
      prompt: {
        de: 'Prüfe im Datenbank-Labor die 3NF-Tabellenstruktur und überlege direkt, welche PK/FK-Paare du in deiner JOIN-Bedingung (ON a.pk = b.fk) verbindest!',
        en: 'Inspect the 3NF tables in the Database Lab and identify the exact PK/FK pairs to connect in your JOIN ON clause!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: 'SELECT abteilung, COUNT(*) FROM ma WHERE COUNT(*) > 5 GROUP BY abteilung;', en: 'SELECT dept, COUNT(*) FROM staff WHERE COUNT(*) > 5 GROUP BY dept;' },
        rightUnderstanding: { de: 'Syntaxfehler! Aggregatfunktionen gehören NIEMALS in WHERE, sondern hinter GROUP BY in HAVING COUNT(*) > 5!', en: 'Syntax error! Aggregates are forbidden in WHERE — always place them in HAVING after GROUP BY!' },
      },
      {
        wrongThought: { de: 'WHERE telefon = NULL findet alle Kunden ohne Nummer.', en: 'WHERE phone = NULL finds customers with no phone.' },
        rightUnderstanding: { de: 'Falsch! NULL ist „unbekannt“ — es muss zwingend „WHERE telefon IS NULL“ heißen!', en: 'Wrong! NULL is unknown — always write "WHERE phone IS NULL"!' },
      },
    ],
    workedExample: {
      title: { de: 'Umsatz je Abteilung > 10.000 € absteigend ausgeben', en: 'Revenue per Department > €10,000 Descending' },
      steps: [
        { de: '1. JOIN: abteilungen a JOIN rechnungen r ON a.id = r.abteilungs_id.', en: '1. JOIN departments a and invoices r on dept_id.' },
        { de: '2. Gruppieren: GROUP BY a.id, a.name.', en: '2. Group by department id & name.' },
        { de: '3. Filtern & Sortieren: HAVING SUM(r.betrag) > 10000 ORDER BY umsatz DESC.', en: '3. Filter sum & sort: HAVING SUM(r.amount) > 10000 ORDER BY revenue DESC.' },
      ],
      result: { de: 'SELECT a.name, SUM(r.betrag) AS umsatz FROM abteilungen a JOIN rechnungen r ON a.id = r.abteilungs_id GROUP BY a.id, a.name HAVING SUM(r.betrag) > 10000 ORDER BY umsatz DESC;', en: 'Clean IHK-ready query combining JOIN + GROUP BY + HAVING + ORDER BY DESC.' },
    },
    miniChecks: [
      {
        question: { de: 'Welche Klausel filtert das Ergebnis von GROUP BY (z. B. nur Gruppen mit COUNT(*) > 3)?', en: 'Which clause filters GROUP BY results (e.g. COUNT(*) > 3)?' },
        options: [{ de: 'WHERE', en: 'WHERE' }, { de: 'HAVING', en: 'HAVING' }, { de: 'ORDER BY', en: 'ORDER BY' }, { de: 'DISTINCT', en: 'DISTINCT' }],
        correctIndex: 1,
        feedback: { de: 'Perfekt! WHERE filtert vor GROUP BY, HAVING filtert die Gruppen!', en: 'Perfect! WHERE filters before GROUP BY, HAVING filters the groups!' },
      },
      {
        question: { de: 'Wofür steht „A“ in ACID?', en: 'What does "A" stand for in ACID?' },
        options: [{ de: 'Availability', en: 'Availability' }, { de: 'Atomicity (Alles-oder-Nichts)', en: 'Atomicity (All-or-Nothing)' }, { de: 'Authentication', en: 'Authentication' }, { de: 'Aggregation', en: 'Aggregation' }],
        correctIndex: 1,
        feedback: { de: 'Genau! Eine Transaktion wird entweder komplett ausgeführt (COMMIT) oder komplett rückgängig gemacht (ROLLBACK).', en: 'Right! A transaction either commits completely or rolls back completely.' },
      },
    ],
    nextAction: {
      label: { de: 'SQL-Fragen im Quiz vertiefen', en: 'Practice SQL Questions in Quiz' },
      targetView: 'game-rapid-quiz',
    },
  },
];
