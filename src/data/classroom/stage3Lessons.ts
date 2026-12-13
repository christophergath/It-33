import type { ClassroomLesson } from '../../types/classroom';

export const STAGE_3_LESSONS: ClassroomLesson[] = [
  // =========================================================================
  // 36. Projektmanagement: Wasserfall, Scrum & CPM-Netzplan (LEGACY ID: les_m8_cpm_wiso)
  // =========================================================================
  {
    id: 'les_m8_cpm_wiso',
    order: 36,
    stage: 'pruefung',
    subject: 'bwl_wiso',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'calculation',
    estimatedMinutes: 15,
    title: {
      de: 'Projektmanagement: Wasserfall, Scrum & CPM-Netzplan',
      en: 'Project Management: Waterfall, Scrum & CPM Network Diagram',
    },
    subtitle: {
      de: 'Vorwärts- & Rückwärtsrechnung (FAZ/FEZ/SAZ/SEZ), Gesamtpuffer vs. Freien Puffer und den kritischen Pfad sicher berechnen',
      en: 'Master forward & backward pass (ES/EF/LS/LF), Total vs. Free Float, and the Critical Path cleanly',
    },
    keyTakeaway: {
      de: 'Vorwärts (links → rechts): MAXIMUM der Vorgänger-FEZ! Rückwärts (rechts → links): MINIMUM der Nachfolger-SAZ! Kritischer Pfad = alle Knoten mit GP = 0!',
      en: 'Forward pass (left → right): MAXIMUM of predecessor EF! Backward pass (right → left): MINIMUM of successor LS! Critical Path = all nodes with Total Float = 0!',
    },
    everydayAnalogy: {
      title: {
        de: 'Ein komplettes 3-Gänge-Menü punktgenau für Gäste kochen',
        en: 'Cooking a 3-Course Dinner on Time for Guests',
      },
      story: {
        de: 'Du kochst für 19:00 Uhr: Der Braten braucht 90 Minuten im Ofen, der Salat nur 10 Minuten. Wenn du den Salat 20 Minuten später anfängst, ist trotzdem alles pünktlich fertig — der Salat hat „Puffer“! Aber wenn du den Braten auch nur 5 Minuten zu spät in den Ofen schiebst, verzögert sich das ganze Essen um 5 Minuten — der Braten liegt auf dem „kritischen Pfad“ (Gesamtpuffer = 0)!',
        en: 'Dinner is at 7:00 PM: the roast takes 90 minutes, the salad takes 10. Starting the salad 20 minutes late still finishes on time — it has "Float"! Delaying the roast by even 5 minutes delays the entire dinner — the roast is on the "Critical Path" (Total Float = 0)!',
      },
      mapping: [
        { everyday: { de: 'Frühester möglicher Start des Bratens', en: 'Earliest possible roast start' }, itConcept: { de: 'FAZ (Frühester Anfangszeitpunkt)', en: 'ES (Earliest Start)' } },
        { everyday: { de: 'Spätester Start, ohne Gäste warten zu lassen', en: 'Latest start without delaying dinner' }, itConcept: { de: 'SAZ (Spätester Anfangszeitpunkt)', en: 'LS (Latest Start)' } },
        { everyday: { de: 'Reservezeit, bis der ganze Abend kippt', en: 'Slack before the whole dinner slips' }, itConcept: { de: 'GP (Gesamtpuffer = SAZ − FAZ = SEZ − FEZ)', en: 'Total Float (TF = LS − ES = LF − EF)' } },
        { everyday: { de: 'Reserve, ohne den nächsten Koch zu bremsen', en: 'Slack without delaying the next task' }, itConcept: { de: 'FP (Freier Puffer = min(FAZ_Nachfolger) − FEZ)', en: 'Free Float (FF = min(ES_next) − EF)' } },
      ],
    },
    glossary: [
      { term: 'Vorwärtsrechnung (MAX)', simpleExplanation: { de: 'FAZ = max(FEZ aller Vorgänger); FEZ = FAZ + Dauer. Liefert die Gesamtprojektdauer!', en: 'ES = max(EF of all predecessors); EF = ES + duration. Determines total project duration!' } },
      { term: 'Rückwärtsrechnung (MIN)', simpleExplanation: { de: 'SEZ = min(SAZ aller Nachfolger); SAZ = SEZ − Dauer. Startet am Ende mit SEZ = FEZ!', en: 'LF = min(LS of all successors); LS = LF − duration. Starts at end with LF = EF!' } },
      { term: 'Kritischer Pfad (GP = 0)', simpleExplanation: { de: 'Längster Weg durch den Netzplan — jede Verzögerung hier verlängert das gesamte Projekt!', en: 'Longest path through the network — any delay here pushes back the project deadline!' } },
      { term: 'Scrum-Rollen (PO, SM, Dev)', simpleExplanation: { de: 'Product Owner („WAS“ / Backlog-Prio), Scrum Master („WIE“ / beseitigt Hindernisse), Entwicklerteam (setzt im 1–4-Wochen-Sprint um).', en: 'Product Owner (WHAT / backlog), Scrum Master (HOW / removes blockers), Dev Team (delivers each sprint).' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die 6 CPM-Formeln auf einen Blick', en: 'The 6 CPM Formulas at a Glance' },
        paragraphs: [
          {
            de: 'Fast jede zweite IHK-Prüfung bringt einen CPM-Netzplan mit 10–18 Punkten! Wer diese 6 Formeln auswendig kann, holt diese Punkte praktisch geschenkt:',
            en: 'CPM network diagrams regularly carry 10–18 IHK points. Memorize these 6 exact formulas:',
          },
        ],
        formulaOrCommand: '1) FAZ = max(FEZ Vorgänger)   |  2) FEZ = FAZ + Dauer\n3) SEZ = min(SAZ Nachfolger)  |  4) SAZ = SEZ - Dauer\n5) GP  = SAZ - FAZ (oder SEZ - FEZ)\n6) FP  = min(FAZ Nachfolger) - FEZ    (Achtung: FP <= GP!)',
      },
      {
        heading: { de: 'Klassisch (Wasserfall) vs. Agil (Scrum & Kanban)', en: 'Classic (Waterfall) vs. Agile (Scrum & Kanban)' },
        paragraphs: [
          {
            de: 'Wasserfall eignet sich für fest definierte, stabile Anforderungen (z. B. strukturierte Gebäudeverkabelung). Agiles Vorgehen (Scrum) glänzt, wenn sich Anforderungen während des Projekts ändern: feste Sprints (2–4 Wochen), Daily Standup (15 Min), Sprint Review (Demo am Produkt-Inkrement) und Retrospektive (Prozess verbessern).',
            en: 'Waterfall suits fixed, stable requirements (e.g., structured cabling). Scrum excels when requirements evolve: timeboxed 2–4 week Sprints, 15-min Daily Standups, Sprint Reviews (demo), and Retrospectives (process improvement).',
          },
          {
            de: 'Merke auch die Projekt-Ziele nach SMART: Spezifisch, Messbar, Attraktiv/Akzeptiert, Realistisch, Terminiert — Pflicht im IHK-Projektantrag!',
            en: 'Remember SMART goals: Specific, Measurable, Achievable, Relevant, Time-bound — mandatory in your IHK capstone proposal!',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungsfallen beim Netzplan', en: 'IHK Traps in Network Diagrams' },
      points: [
        { de: 'Prüfungs-Falle Nr. 1: Bei mehreren Vorgängern im Vorwärtslauf IMMER das MAXIMUM nehmen (erst wenn ALLE Vorgänger fertig sind, darf der Knoten starten!).', en: 'Trap #1: With multiple predecessors in the forward pass, ALWAYS pick the MAXIMUM (all predecessors must finish first!).' },
        { de: 'Prüfungs-Falle Nr. 2: Bei mehreren Nachfolgern im Rückwärtslauf IMMER das MINIMUM der Nachfolger-SAZ nehmen!', en: 'Trap #2: With multiple successors in the backward pass, ALWAYS pick the MINIMUM successor LS!' },
        { de: 'Plausibilitäts-Check: Ein negativer Puffer oder FP > GP ist mathematisch unmöglich — sofort nachrechnen!', en: 'Sanity check: Negative float or FF > TF is mathematically impossible — recheck immediately!' },
      ],
    },
    interactiveLab: {
      type: 'biz_psych_coach',
      preset: 'nwa',
      prompt: {
        de: 'Nutze im Projekt- & Wirtschaftlichkeits-Labor die Nutzwertanalyse (NWA), um Projektalternativen nach gewichteten Kriterien objektiv zu vergleichen — danach wartet die große CPM-Fallstudie!',
        en: 'Use the Weighted Scoring Matrix (NWA) in the lab to objectively evaluate project options — then jump straight into the full CPM case study!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: 'Bei zwei Vorgängern (FEZ = 4 und FEZ = 9) startet der nächste Vorgang bei FAZ = 4.', en: 'With two predecessors (EF = 4 and EF = 9), the next task starts at ES = 4.' },
        rightUnderstanding: { de: 'Nein! Du musst auf den LANGSAMEREN Vorgänger warten → FAZ = max(4, 9) = 9!', en: 'No! You must wait for the SLOWER predecessor → ES = max(4, 9) = 9!' },
      },
      {
        wrongThought: { de: 'Der Scrum Master ist der Chef, der dem Team die Aufgaben zuweist.', en: 'The Scrum Master is the boss assigning tasks to developers.' },
        rightUnderstanding: { de: 'Falsch! Der Scrum Master ist Servant Leader (Coach & Hindernis-Beseitiger); das Team organisiert sich selbst, und der Product Owner priorisiert das Backlog.', en: 'Wrong! The Scrum Master is a servant leader removing blockers; the team self-organizes and the PO prioritizes the backlog.' },
      },
    ],
    workedExample: {
      title: { de: 'Mini-Netzplan mit 2 parallelen Wegen berechnen', en: 'Solving a Mini Network with 2 Parallel Paths' },
      steps: [
        { de: '1. Start A (Dauer 2): FAZ=0, FEZ=2. Danach parallel B (Dauer 5) und C (Dauer 2). Ende D (Dauer 3).', en: '1. Start A (dur 2): ES=0, EF=2. Parallel B (5) and C (2). End D (3).' },
        { de: '2. Vorwärts: B (2→7), C (2→4). D braucht max(7, 4) = 7 → D (7→10). Projektdauer = 10 Tage!', en: '2. Forward: B (2→7), C (2→4). D takes max(7,4)=7 → D (7→10). Total = 10 days!' },
        { de: '3. Rückwärts: D (7←10), B (2←7, GP=0, FP=0), C (5←7, GP=3, FP=7−4=3), A (0←min(2,5)=2, GP=0).', en: '3. Backward: D (7←10), B (2←7, TF=0), C (5←7, TF=3, FF=3), A (0←min(2,5)=2, TF=0).' },
      ],
      result: { de: 'Kritischer Pfad: A → B → D (10 Tage). Vorgang C hat 3 Tage Gesamtpuffer und 3 Tage Freien Puffer.', en: 'Critical Path: A → B → D (10 days). Task C has 3 days Total Float and 3 days Free Float.' },
    },
    miniChecks: [
      {
        question: { de: 'Woran erkennst du im fertig gerechneten CPM-Netzplan die Vorgänge auf dem kritischen Pfad?', en: 'How do you identify Critical Path tasks in a completed CPM diagram?' },
        options: [{ de: 'Sie haben die längste Einzeldauer', en: 'They have the longest single duration' }, { de: 'Ihr Gesamtpuffer (GP) ist gleich 0', en: 'Their Total Float (GP) equals 0' }, { de: 'Ihr Freier Puffer ist größer als 5', en: 'Their Free Float exceeds 5' }, { de: 'Sie haben keine Vorgänger', en: 'They have no predecessors' }],
        correctIndex: 1,
        feedback: { de: 'Exakt! Jeder Knoten mit GP = 0 (FAZ = SAZ) liegt auf dem kritischen Pfad.', en: 'Exact! Every node with Total Float = 0 lies on the critical path.' },
      },
      {
        question: { de: 'Ein Vorgang hat FEZ = 10, SEZ = 14 und sein einziger Nachfolger hat FAZ = 12. Wie groß sind GP und FP?', en: 'A task has EF = 10, LF = 14, and its sole successor has ES = 12. What are TF and FF?' },
        options: [{ de: 'GP = 4, FP = 2', en: 'TF = 4, FF = 2' }, { de: 'GP = 2, FP = 4', en: 'TF = 2, FF = 4' }, { de: 'GP = 0, FP = 0', en: 'TF = 0, FF = 0' }, { de: 'GP = 4, FP = 4', en: 'TF = 4, FF = 4' }],
        correctIndex: 0,
        feedback: { de: 'Super gerechnet! GP = 14 − 10 = 4; FP = 12 − 10 = 2 (und wie immer: FP ≤ GP!).', en: 'Great math! TF = 14 − 10 = 4; FF = 12 − 10 = 2 (always FF ≤ TF!).' },
      },
    ],
    nextAction: {
      label: { de: 'IHK-Rechenaufgaben im Rechen-Labor üben', en: 'Practice IHK Math in Calc Lab' },
      targetView: 'calc-lab',
    },
  },

  // =========================================================================
  // 37. ITIL v4, Service Desk, SLA & Monitoring (SNMP/Prometheus)
  // =========================================================================
  {
    id: 'les_s3_itil_monitoring',
    order: 37,
    stage: 'pruefung',
    subject: 'netzwerk',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 12,
    title: {
      de: 'ITIL v4 (Incident/Problem/Change), SLA & Monitoring',
      en: 'ITIL v4 (Incident/Problem/Change), SLA & Monitoring',
    },
    subtitle: {
      de: 'Störungen schnell beheben vs. Ursachen dauerhaft lösen, Verfügbarkeiten in Minuten umrechnen und Server überwachen',
      en: 'Restore incidents quickly vs. fix root causes permanently, convert SLA nines to minutes, and monitor servers',
    },
    keyTakeaway: {
      de: 'Incident = schneller Workaround („Hauptsache es läuft wieder!“), Problem = dauerhafte Ursachenforschung (Root Cause), Change = kontrollierte Änderung! Und 99,9 % SLA = max. 8,76 Stunden Ausfall pro Jahr!',
      en: 'Incident = fast restoration/workaround, Problem = permanent Root Cause Analysis, Change = controlled modification! And 99.9% SLA = max 8.76 hours downtime per year!',
    },
    everydayAnalogy: {
      title: {
        de: 'Wasserrohrbruch im Keller: Eimer drunter (Incident) vs. Rohr schweißen (Problem)',
        en: 'Leaking Basement Pipe: Place Bucket (Incident) vs. Replace Pipe (Problem)',
      },
      story: {
        de: 'Wenn im Büro Wasser von der Decke tropft, stellst du sofort einen Eimer drunter und verschiebst den PC, damit die Mitarbeiter weiterarbeiten können — das ist Incident Management. Wenn der Eimer jeden Dienstag wieder voll ist, schaut der Klempner in die Wand, findet das durchgerostete Rohr (Problem Management) und plant den sauberen Austausch am Wochenende (Change Management).',
        en: 'When water drips onto a desk, you immediately place a bucket and move the PC so staff keep working — that is Incident Management. When the bucket fills every Tuesday, a plumber opens the wall to find the rusted pipe (Problem Management) and schedules a weekend replacement (Change Management).',
      },
      mapping: [
        { everyday: { de: 'Sofort Eimer drunter (schnelle Hilfe)', en: 'Quick bucket (fast restore)' }, itConcept: { de: 'Incident Management (Workaround, SLA-Uhr stoppen)', en: 'Incident Management (workaround, stop SLA clock)' } },
        { everyday: { de: 'Ursache in der Wand suchen', en: 'Find root cause inside the wall' }, itConcept: { de: 'Problem Management (Root Cause, Known Error DB)', en: 'Problem Management (Root Cause, KEDB)' } },
        { everyday: { de: 'Geplanter Umbau am Wochenende', en: 'Planned weekend repair' }, itConcept: { de: 'Change Enablement (Standard / Normal / Emergency + CAB)', en: 'Change Enablement (Standard / Normal / Emergency + CAB)' } },
        { everyday: { de: 'Fieberthermometer & Rauchmelder im Haus', en: 'Thermometer & smoke detector' }, itConcept: { de: 'Monitoring (SNMPv3, Prometheus, Zabbix, Checkmk)', en: 'Monitoring (SNMPv3, Prometheus, Zabbix, Checkmk)' } },
      ],
    },
    glossary: [
      { term: 'SPOC (Single Point of Contact)', simpleExplanation: { de: 'Ein zentraler Service Desk nimmt alle Tickets an (1st Level → Eskalation an 2nd/3rd Level).', en: 'One central Service Desk handles all tickets (1st Level → escalate to 2nd/3rd Level).' } },
      { term: 'SLA / OLA / UC', simpleExplanation: { de: 'SLA = Vertrag mit dem Kunden; OLA = interne Vereinbarung zwischen IT-Teams; UC = Vertrag mit externen Lieferanten.', en: 'SLA = customer agreement; OLA = internal IT team agreement; UC = external vendor contract.' } },
      { term: 'SNMPv3 vs. SNMPv1/v2c', simpleExplanation: { de: 'Netzwerk-Überwachungsprotokoll (UDP 161, Traps 162): Nur SNMPv3 bietet Authentifizierung UND Verschlüsselung!', en: 'Network monitoring protocol (UDP 161, Traps 162): Only SNMPv3 provides authentication AND encryption!' } },
      { term: 'MTBF & MTTR', simpleExplanation: { de: 'MTBF = mittlere Zeit zwischen Ausfällen; MTTR = mittlere Reparaturzeit. Verfügbarkeit = MTBF / (MTBF + MTTR).', en: 'MTBF = Mean Time Between Failures; MTTR = Mean Time To Repair. Availability = MTBF / (MTBF + MTTR).' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die „Neunen“ der Verfügbarkeit im Kopf berechnen', en: 'Calculating SLA "Nines" in Your Head' },
        paragraphs: [
          {
            de: 'Ein Jahr hat 365 × 24 = 8.760 Stunden (= 525.600 Minuten). Daraus ergeben sich die IHK-Prüfungswerte für Service Level Agreements (SLA):',
            en: 'A year has 365 × 24 = 8,760 hours (525,600 minutes). This yields the classic SLA downtime budgets:',
          },
        ],
        bulletPoints: [
          { de: '99 % Verfügbarkeit → 1 % Ausfall = 87,6 Stunden / Jahr (≈ 3,65 Tage)', en: '99% availability → 1% downtime = 87.6 hours / year (~3.65 days)' },
          { de: '99,9 % („3 Neunen“) → 0,1 % Ausfall = 8,76 Stunden / Jahr', en: '99.9% ("Three Nines") → 0.1% downtime = 8.76 hours / year' },
          { de: '99,99 % („4 Neunen“) → 0,01 % Ausfall = 52,56 Minuten / Jahr (erfordert HA-Cluster!)', en: '99.99% ("Four Nines") → 0.01% downtime = 52.56 minutes / year (requires HA!)' },
          { de: '99,999 % („5 Neunen“) → 0,001 % Ausfall = 5,26 Minuten / Jahr (georedundantes RZ!)', en: '99.999% ("Five Nines") → 0.001% downtime = 5.26 minutes / year (geo-redundant DC!)' },
        ],
        formulaOrCommand: 'Verfügbarkeit V = MTBF / (MTBF + MTTR)  |  Reihe: V_ges = V1 * V2  |  Parallel (Redundanz): V_ges = 1 - (1-V1)*(1-V2)',
      },
      {
        heading: { de: 'Proaktives Monitoring & Eskalationsstufen', en: 'Proactive Monitoring & Support Tiers' },
        paragraphs: [
          {
            de: 'Statt darauf zu warten, dass wütende Nutzer anrufen, überwachen Tools wie Checkmk, Zabbix oder Prometheus + Grafana aktiv CPU, RAM, Plattenplatz (z. B. Warning bei 80 %, Critical bei 90 %), Zertifikats-Ablaufdaten und Dienste-Ports — per Polling (Abfrage) oder Traps/Alerts (Ereignismeldung).',
            en: 'Rather than waiting for angry calls, Checkmk, Zabbix, or Prometheus + Grafana proactively watch CPU, RAM, disk (Warning 80%, Critical 90%), certificate expiry, and service ports via polling or traps.',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK zu ITIL, SLA & Monitoring fragt', en: 'What the IHK Asks on ITIL, SLA & Monitoring' },
      points: [
        { de: 'Incident vs. Service Request: „Drucker druckt nicht“ = Incident (Störung); „Ich brauche einen neuen Monitor / Zugriffsrecht“ = Service Request!', en: 'Incident vs. Service Request: "Printer broken" = Incident; "Need new monitor / folder access" = Service Request!' },
        { de: 'Priorisierung von Incidents = Auswirkung (Impact) × Dringlichkeit (Urgency) — niemals nach „Wer am lautesten schreit“!', en: 'Incident Priority = Impact × Urgency — never "whoever shouts loudest"!' },
        { de: 'SNMPv1/v2c senden Community-Strings („public“) im KLARTEXT — in der IHK-Antwort immer SNMPv3 (AuthPriv) fordern!', en: 'SNMPv1/v2c send community strings in PLAINTEXT — always specify SNMPv3 (AuthPriv)!' },
      ],
    },
    interactiveLab: {
      type: 'linux_chmod_fhs',
      preset: 'fhs',
      prompt: {
        de: 'Sieh im Linux-FHS-Explorer nach, wo System-Logs (/var/log), Prozessdaten (/proc) und Configs (/etc) liegen, die Monitoring-Agenten auswerten!',
        en: 'Explore in the Linux FHS Explorer where logs (/var/log), process metrics (/proc), and configs (/etc) live for monitoring agents!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: 'Ein Problem in ITIL ist einfach ein besonders schlimmer Incident.', en: 'In ITIL, a Problem is just a very severe Incident.' },
        rightUnderstanding: { de: 'Nein! Ein schwerer Ausfall ist ein „Major Incident“. Ein „Problem“ ist die zugrunde liegende URSACHE von einem oder mehreren Incidents!', en: 'No! A severe outage is a "Major Incident". A "Problem" is the underlying ROOT CAUSE behind one or more incidents!' },
      },
      {
        wrongThought: { de: 'Zwei Server mit je 99 % in Reihe geschaltet haben zusammen 99 % Verfügbarkeit.', en: 'Two 99% components in series have 99% combined availability.' },
        rightUnderstanding: { de: 'Falsch! In Reihe sinkt die Verfügbarkeit: 0,99 × 0,99 = 98,01 %. Erst durch PARALLELE Redundanz steigt sie auf 1 − (0,01 × 0,01) = 99,99 %!', en: 'Wrong! Series lowers availability: 0.99 × 0.99 = 98.01%. Parallel redundancy raises it to 1 − 0.01² = 99.99%!' },
      },
    ],
    workedExample: {
      title: { de: 'Ausfallbudget & Parallel-Redundanz berechnen', en: 'Calculating Downtime Budget & Parallel Redundancy' },
      steps: [
        { de: '1. Zwei redundante Netzteile mit je V = 99 % (Ausfallwahrscheinlichkeit je 1 % = 0,01).', en: '1. Two redundant PSUs at 99% each (failure probability 0.01 each).' },
        { de: '2. Ausfall beider gleichzeitig: 0,01 × 0,01 = 0,0001 (= 0,01 %).', en: '2. Both fail simultaneously: 0.01 × 0.01 = 0.0001 (0.01%).' },
        { de: '3. Gesamtverfügbarkeit: 1 − 0,0001 = 99,99 % → nur 52,56 Minuten Ausfall pro Jahr!', en: '3. Combined availability: 1 − 0.0001 = 99.99% → only 52.56 minutes downtime/year!' },
      ],
      result: { de: 'Schon ein zweites redundantes Bauteil katapultiert die Verfügbarkeit von 87,6 Stunden auf unter 1 Stunde Ausfall im Jahr!', en: 'Just one redundant component improves downtime from 87.6 hours to under 1 hour per year!' },
    },
    miniChecks: [
      {
        question: { de: 'Wie viel maximale Ausfallzeit pro Jahr erlaubt ein SLA mit 99,9 % Verfügbarkeit?', en: 'How much max downtime per year does a 99.9% SLA allow?' },
        options: [{ de: 'ca. 87,6 Stunden', en: '~87.6 hours' }, { de: 'ca. 8,76 Stunden', en: '~8.76 hours' }, { de: 'ca. 52,6 Minuten', en: '~52.6 minutes' }, { de: 'ca. 5,3 Minuten', en: '~5.3 minutes' }],
        correctIndex: 1,
        feedback: { de: 'Richtig! 0,1 % von 8.760 Stunden = 8,76 Stunden pro Jahr.', en: 'Correct! 0.1% of 8,760 hours = 8.76 hours/year.' },
      },
      {
        question: { de: 'Welcher ITIL-Prozess sucht nach der dauerhaften Ursache wiederkehrender Server-Abstürze?', en: 'Which ITIL process investigates the permanent root cause of recurring crashes?' },
        options: [{ de: 'Incident Management', en: 'Incident Management' }, { de: 'Problem Management', en: 'Problem Management' }, { de: 'Service Request Management', en: 'Service Request Management' }, { de: 'Asset Management', en: 'Asset Management' }],
        correctIndex: 1,
        feedback: { de: 'Genau! Incident stellt schnell wieder her, Problem beseitigt die Ursache dauerhaft.', en: 'Right! Incident restores service fast; Problem eliminates the root cause.' },
      },
    ],
    nextAction: {
      label: { de: 'SLA- & Betriebs-Quiz spielen', en: 'Play SLA & Ops Quiz' },
      targetView: 'game-rapid-quiz',
    },
  },

  // =========================================================================
  // 38. Ausbildung, Arbeitsrecht (BBiG, BGB § 622, KSchG) & Betriebsrat
  // =========================================================================
  {
    id: 'les_s3_labor_law_bbig',
    order: 38,
    stage: 'pruefung',
    subject: 'bwl_wiso',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 12,
    title: {
      de: 'WiSo: Ausbildung (BBiG), Arbeitsrecht, Kündigung & Betriebsrat',
      en: 'WiSo: Vocational Law (BBiG), Labor Law, Termination & Works Council',
    },
    subtitle: {
      de: 'Rechte & Pflichten im Betrieb, Probezeit, gesetzliche Kündigungsfristen (BGB § 622), KSchG und Mitbestimmung (BetrVG)',
      en: 'Apprentice rights & duties, probation, statutory notice periods, dismissal protection, and works council rules',
    },
    keyTakeaway: {
      de: 'Ausbildungs-Probezeit: 1–4 Monate (jederzeit fristlos schriftlich kündbar); danach kann der Betrieb dem Azubi NUR noch aus wichtigem Grund kündigen! Und jede Kündigung muss in Deutschland zwingend SCHRIFTLICH auf Papier (BGB § 623) erfolgen — niemals per E-Mail oder WhatsApp!',
      en: 'Apprenticeship probation: 1–4 months (immediate written notice); afterward the employer can ONLY terminate for severe cause! Every German employment termination MUST be signed on PAPER (§ 623 BGB) — never email or WhatsApp!',
    },
    everydayAnalogy: {
      title: {
        de: 'Spielregeln im Verein, damit niemand unfair vom Platz fliegt',
        en: 'Fair play rules so nobody gets unfairly kicked off the team',
      },
      story: {
        de: 'Das Arbeitsrecht schützt die schwächere Seite — den einzelnen Arbeitnehmer gegenüber einem großen Konzern. Deshalb gibt es klare Schutzschilde: Mindesturlaub (24 Werktage bei 6-Tage-Woche = 20 Tage bei 5-Tage-Woche), maximale Arbeitszeit (8h/Tag, max. 10h mit Ausgleich), Kündigungsschutz für Schwangere und Betriebsräte, und einen gewählten Betriebsrat als Sprachrohr der Belegschaft.',
        en: 'German labor law protects individual workers against unfair power imbalance: minimum paid vacation (20 days on a 5-day week), max 8h/day working hours (10h with compensation), special dismissal protection, and an elected Works Council representing staff.',
      },
      mapping: [
        { everyday: { de: 'Spielvertrag für die Ausbildung', en: 'Apprenticeship contract' }, itConcept: { de: 'BBiG (Probezeit 1–4 Mon., Berichtsheft, Vergütung)', en: 'BBiG (1–4 mo probation, logbook, statutory pay)' } },
        { everyday: { de: 'Papier-Brief mit Original-Unterschrift', en: 'Signed paper letter' }, itConcept: { de: 'Schriftformpflicht bei Kündigung (§ 623 BGB)', en: 'Mandatory written paper form (§ 623 BGB)' } },
        { everyday: { de: 'Gewählte Mitarbeiter-Vertretung', en: 'Elected employee council' }, itConcept: { de: 'Betriebsrat ab 5 ständigen Wahlberechtigten (BetrVG)', en: 'Works Council from 5 eligible employees (BetrVG)' } },
        { everyday: { de: 'Streik erst nach Friedenspflicht & Urabstimmung', en: 'Strike only after peace obligation & ballot' }, itConcept: { de: 'Tarifautonomie (Gewerkschaft ↔ Arbeitgeberverband)', en: 'Collective bargaining (Union ↔ Employer Assoc.)' } },
      ],
    },
    glossary: [
      { term: 'BBiG (Berufsbildungsgesetz)', simpleExplanation: { de: 'Regelt die duale Ausbildung: Probezeit 1–4 Monate, kostenlose Ausbildungsmittel, Freistellung für Berufsschule/Prüfung, Zeugnisanspruch.', en: 'Governs German dual apprenticeships: 1–4 mo probation, free training tools, paid school/exam leave, reference letter.' } },
      { term: 'BGB § 622 (Kündigungsfrist)', simpleExplanation: { de: 'Grundkündigungsfrist für Arbeitnehmer: 4 Wochen zum 15. oder Monatsende; Probezeit (max. 6 Mon. im Arbeitsverhältnis): 2 Wochen.', en: 'Basic statutory notice: 4 weeks to the 15th or end of month; normal job probation (max 6 mo): 2 weeks.' } },
      { term: 'KSchG (Kündigungsschutzgesetz)', simpleExplanation: { de: 'Greift ab > 10 Vollzeit-Mitarbeitern und > 6 Monaten Betriebszugehörigkeit → ordentliche Kündigung braucht betriebs-, personen- oder verhaltensbedingten Grund!', en: 'Applies with >10 FTEs and >6 months tenure → ordinary dismissal requires operational, personal, or conduct grounds!' } },
      { term: 'JAV & Betriebsrat (BetrVG)', simpleExplanation: { de: 'Betriebsrat ab 5 wahlberechtigten AN (alle 4 Jahre); JAV (Jugend- und Auszubildendenvertretung) ab 5 Jugendlichen/Azubis (< 25 J., alle 2 Jahre).', en: 'Works Council from 5 staff (every 4 yrs); Youth/Apprentice Rep (JAV) from 5 apprentices/youths (every 2 yrs).' } },
    ],
    readingSections: [
      {
        heading: { de: 'Rechte & Pflichten in der Ausbildung (BBiG)', en: 'Apprentice Rights & Duties (BBiG)' },
        paragraphs: [
          {
            de: 'Ein Ausbildungsvertrag verpflichtet beide Seiten. Der Betrieb muss ausbilden, Ausbildungsmittel kostenlos stellen, für Berufsschule und IHK-Prüfungen (inkl. dem Arbeitstag vor der schriftlichen Abschlussprüfung!) bezahlt freistellen und ein Zeugnis ausstellen.',
            en: 'Both sides have statutory duties: employers must train, supply tools for free, grant paid leave for vocational school and exams (including the workday before the written final exam!), and issue a certificate.',
          },
          {
            de: 'Azubis haben Lernpflicht, Sorgfaltspflicht, Berufsschulpflicht, Schweigepflicht über Betriebsgeheimnisse und die Pflicht zum Führen des Ausbildungsnachweises (Berichtsheft — Zulassungsvoraussetzung zur Prüfung!).',
            en: 'Apprentices must learn diligently, attend vocational school, respect trade secrets, and keep their training logbook (mandatory for exam admission!).',
          },
        ],
        formulaOrCommand: 'Kündigung im Arbeitsverhältnis: IMMER schriftlich auf Papier (§ 623 BGB) + Betriebsrat vorher anhören (§ 102 BetrVG)!',
      },
      {
        heading: { de: 'Ordentliche vs. Außerordentliche Kündigung & Besonderer Schutz', en: 'Ordinary vs. Extraordinary Termination & Special Protection' },
        paragraphs: [
          {
            de: 'Die ordentliche Kündigung hält Fristen ein (Grundfrist 4 Wochen zum 15./Monatsende; für den Arbeitgeber steigen sie mit den Betriebsjahren). Die außerordentliche (fristlose) Kündigung nach § 626 BGB braucht einen „wichtigen Grund“ (z. B. Diebstahl, Arbeitszeitbetrug) und muss binnen 2 Wochen ab Kenntnis erfolgen.',
            en: 'Ordinary termination respects notice periods; extraordinary (immediate) termination (§ 626 BGB) requires severe cause (e.g., theft) within 2 weeks of discovery.',
          },
          {
            de: 'Besonderen Kündigungsschutz genießen: Schwangere & Mütter (MuSchG), Elternzeit, Schwerbehinderte (Integrationsamt nötig), Betriebsratsmitglieder und Auszubildende nach der Probezeit!',
            en: 'Special dismissal protection covers pregnant/maternity staff, parental leave, severely disabled staff, Works Council members, and apprentices after probation!',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'WiSo-Punktegaranten im Arbeitsrecht', en: 'Guaranteed WiSo Points in Labor Law' },
      points: [
        { de: 'Aufgepasst bei der Klagefrist: Gegen eine unwirksame Kündigung muss binnen 3 Wochen Kündigungsschutzklage beim Arbeitsgericht eingereicht werden!', en: 'Lawsuit deadline: Workers have exactly 3 weeks to file an unfair dismissal claim at the Labor Court!' },
        { de: 'Unterschied Ausbildungs-Probezeit (1–4 Monate, fristlos) vs. normale Job-Probezeit (max. 6 Monate, 2 Wochen Frist) — die IHK mischt das extrem gern in Multiple-Choice-Fragen!', en: 'Apprentice probation (1–4 mo, 0-day notice) vs. regular job probation (max 6 mo, 2-week notice) — classic IHK MC trap!' },
        { de: 'Kein Betriebsrat angehört? Nach § 102 BetrVG ist jede Kündigung ohne vorherige Anhörung des bestehenden Betriebsrats automatisch UNWIRKSAM!', en: 'Existing Works Council not consulted beforehand? Termination is automatically VOID (§ 102 BetrVG)!' },
      ],
    },
    interactiveLab: {
      type: 'biz_psych_coach',
      preset: 'brutto',
      prompt: {
        de: 'Öffne im WiSo-Labor den Brutto-Netto-Rechner und sieh direkt, welche gesetzlichen Abzüge auf deiner ersten IT-Gehaltsabrechnung stehen!',
        en: 'Open the German Gross-to-Net Calculator in the WiSo Lab to see the exact statutory deductions on your first IT payslip!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: 'Eine Kündigung per E-Mail mit eingescanntem PDF-Brief ist rechtsgültig.', en: 'Termination sent as a signed PDF via email is legally valid.' },
        rightUnderstanding: { de: 'NEIN! § 623 BGB schließt die elektronische Form ausdrücklich aus — nur eigenhändig unterschriebenes Papier gilt!', en: 'NO! § 623 BGB explicitly bans electronic notice — only wet-ink signed paper is valid!' },
      },
      {
        wrongThought: { de: 'Bei Krankheit bekomme ich ab Tag 1 Krankengeld von der Krankenkasse (70 %).', en: 'When sick, health insurance pays 70% sick pay from Day 1.' },
        rightUnderstanding: { de: 'Nein! Die ersten 6 Wochen zahlt der ARBEITGEBER 100 % Entgeltfortzahlung (EFZG). Erst ab der 7. Woche springt die Krankenkasse mit Krankengeld ein!', en: 'No! The EMPLOYER pays 100% salary for the first 6 weeks (EFZG). Health insurance pays sick pay starting week 7!' },
      },
    ],
    workedExample: {
      title: { de: 'Prüfung einer Kündigung nach der Ausbildung', en: 'Checking Validity of a Termination Letter' },
      steps: [
        { de: '1. Form prüfen: Kam die Kündigung auf Papier mit echter Unterschrift (§ 623 BGB)?', en: '1. Form check: Signed paper (§ 623 BGB)?' },
        { de: '2. Betriebsrat: Existiert ein Betriebsrat und wurde er vorher angehört (§ 102 BetrVG)?', en: '2. Works Council: Consulted beforehand (§ 102 BetrVG)?' },
        { de: '3. Frist & KSchG: Passt die Frist (§ 622 BGB) und liegt bei >10 MA & >6 Monaten ein zulässiger Grund vor?', en: '3. Notice & KSchG: Valid period (§ 622) and valid cause if >10 staff & >6 months?' },
      ],
      result: { de: 'Fehlt auch nur EINE dieser Bedingungen, ist die Kündigung angreifbar — Klage binnen 3 Wochen!', en: 'Missing even ONE requirement makes dismissal challengeable within 3 weeks!' },
    },
    miniChecks: [
      {
        question: { de: 'Wie lang darf die Probezeit in einem Berufsausbildungsvertrag (BBiG) sein?', en: 'How long may probation last in a German apprenticeship contract (BBiG)?' },
        options: [{ de: 'Genau 6 Monate', en: 'Exactly 6 months' }, { de: 'Mindestens 1 Monat, höchstens 4 Monate', en: 'Minimum 1 month, maximum 4 months' }, { de: '2 Wochen', en: '2 weeks' }, { de: '12 Monate', en: '12 months' }],
        correctIndex: 1,
        feedback: { de: 'Richtig! Im BBiG gilt 1–4 Monate (nicht verwechseln mit den max. 6 Monaten im normalen Arbeitsvertrag!).', en: 'Correct! BBiG specifies 1–4 months (distinct from max 6 months in standard employment).' },
      },
      {
        question: { de: 'Ist eine Kündigung per WhatsApp oder E-Mail in Deutschland wirksam?', en: 'Is termination via WhatsApp or email valid in Germany?' },
        options: [{ de: 'Ja, bei Zustellbestätigung', en: 'Yes, with read receipt' }, { de: 'Nein, § 623 BGB verlangt zwingend Schriftform auf Papier mit eigenhändiger Unterschrift', en: 'No, § 623 BGB mandates signed paper form' }, { de: 'Nur in der Probezeit', en: 'Only during probation' }, { de: 'Nur vom Arbeitnehmer', en: 'Only from employees' }],
        correctIndex: 1,
        feedback: { de: 'Treffer! § 623 BGB kennt keine Ausnahme — Papier + echte Unterschrift!', en: 'Spot on! § 623 BGB has zero exceptions — wet-ink paper only!' },
      },
    ],
    nextAction: {
      label: { de: 'WiSo-Quiz direkt üben', en: 'Practice WiSo Quiz' },
      targetView: 'game-rapid-quiz',
    },
  },

  // =========================================================================
  // 39. Sozialversicherung (5 Säulen), Brutto→Netto & Rechtsformen
  // =========================================================================
  {
    id: 'les_s3_social_insurance_legal',
    order: 39,
    stage: 'pruefung',
    subject: 'bwl_wiso',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'calculation',
    estimatedMinutes: 13,
    title: {
      de: 'WiSo: Sozialversicherung (5 Säulen), Brutto→Netto & Rechtsformen',
      en: 'WiSo: German Social Insurance (5 Pillars), Gross→Net & Legal Forms',
    },
    subtitle: {
      de: 'Lohnabrechnung verstehen, Parität vs. Unfallversicherung unterscheiden und GmbH, UG, OHG, KG & AG sicher abgrenzen',
      en: 'Read German payslips, distinguish shared vs. employer-only insurance, and compare GmbH, UG, OHG, KG & AG',
    },
    keyTakeaway: {
      de: 'Von den 5 Säulen der Sozialversicherung werden 4 geteilt (KV, RV, AV, PV) — NUR die Gesetzliche Unfallversicherung (Berufsgenossenschaft) zahlt der Arbeitgeber zu 100 % ALLEIN!',
      en: 'Of Germany’s 5 social insurance pillars, 4 are shared (Health, Pension, Unemployment, Care) — ONLY Statutory Accident Insurance (BG) is paid 100% by the employer ALONE!',
    },
    everydayAnalogy: {
      title: {
        de: 'Das 5-Seile-Sicherheitsnetz beim Bergsteigen',
        en: 'A 5-Rope Safety Harness for Mountain Climbing',
      },
      story: {
        de: 'Auf deinem ersten FISI-Gehaltszettel stehen vielleicht 3.600 € Brutto, aber auf dem Konto landen rund 2.380 € Netto. Wo ist der Rest? Ein Teil sind Steuern (Lohnsteuer, ggf. Kirchensteuer) und der andere Teil ist dein 5-Seile-Sicherheitsnetz: wirst du krank (KV), alt (RV), pflegebedürftig (PV), arbeitslos (AV) oder hast einen Arbeitsunfall (UV), fängt dich das Solidaritätsprinzip auf!',
        en: 'Your first payslip might say €3,600 gross, yet ~€2,380 lands in your bank account. The difference funds taxes plus Germany’s 5-rope safety net: health (KV), pension (RV), care (PV), unemployment (AV), and workplace accidents (UV)!',
      },
      mapping: [
        { everyday: { de: 'Gesundheit, Rente, Pflege, Jobverlust', en: 'Health, pension, care, unemployment' }, itConcept: { de: 'KV, RV, PV, AV (paritätisch AG + AN geteilt)', en: 'KV, RV, PV, AV (shared employer + employee)' } },
        { everyday: { de: 'Unfall im Büro oder auf direktem Arbeitsweg', en: 'Workplace or commute accident' }, itConcept: { de: 'Unfallversicherung (BG — 100 % Arbeitgeber!)', en: 'Accident Insurance (BG — 100% Employer!)' } },
        { everyday: { de: 'Privatvermögen haftet voll mit', en: 'Personal assets fully liable' }, itConcept: { de: 'Personengesellschaft (e. K., GbR, OHG, Komplementär KG)', en: 'Partnership (Sole Proprietor, GbR, OHG, KG General Partner)' } },
        { everyday: { de: 'Haftung auf Firmenvermögen begrenzt', en: 'Liability limited to company capital' }, itConcept: { de: 'Kapitalgesellschaft (GmbH 25.000 €, UG ab 1 €, AG 50.000 €)', en: 'Corporation (GmbH €25k, UG €1, AG €50k)' } },
      ],
    },
    glossary: [
      { term: 'Solidaritätsprinzip', simpleExplanation: { de: 'Beiträge richten sich nach Einkommen (%), Leistungen nach Bedarf — Gesunde & Gutverdiener stützen Kranke & Familien.', en: 'Contributions scale with income (%), benefits match medical need.' } },
      { term: 'Steuerklassen I–VI', simpleExplanation: { de: 'I = Ledig; II = Alleinerziehend; III/V oder IV/IV = Verheiratet; VI = Zweitjob (höchste Abzüge).', en: 'I = Single; II = Single parent; III/V or IV/IV = Married; VI = Second job.' } },
      { term: 'GmbH vs. UG vs. AG', simpleExplanation: { de: 'Kapitalgesellschaften (juristische Personen): GmbH (25.000 € Stammkapital), UG („Mini-GmbH“ ab 1 €, 25 % Rücklagenpflicht), AG (50.000 € Grundkapital).', en: 'Limited-liability corporations: GmbH (€25k), UG (from €1, 25% reserve rule), AG (€50k).' } },
      { term: 'KG (Komplementär & Kommanditist)', simpleExplanation: { de: 'Komplementär = Vollhafter (leitet Firma, haftet privat); Kommanditist = Teilhafter (haftet nur bis zur Einlage).', en: 'General partner (Komplementär) manages & has unlimited liability; Limited partner (Kommanditist) liable only up to stake.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Vom Brutto zum Netto (und was die Firma wirklich zahlt)', en: 'From Gross to Net (and True Employer Cost)' },
        paragraphs: [
          {
            de: 'Von deinem Bruttogehalt werden erst die Steuern (Lohnsteuer + ggf. Kirchensteuer) und dein Arbeitnehmer-Anteil der 4 paritätischen Sozialversicherungen (~20–21 %) abgezogen. Wichtig: Dein Arbeitgeber zahlt OBENDRAUF nochmal ca. 20 % Arbeitgeberanteil plus 100 % Unfallversicherung — ein Mitarbeiter mit 3.500 € Brutto kostet die Firma also rund 4.250 €!',
            en: 'From your gross pay, income tax plus your ~20–21% employee share of the 4 shared insurances are deducted. On TOP of gross, your employer pays another ~20% plus 100% accident insurance — so a €3,500 gross salary costs the company ~€4,250!',
          },
        ],
        formulaOrCommand: 'Netto = Brutto - (Lohnsteuer + KiSt) - (KV_AN + RV_AN + AV_AN + PV_AN)\nLohnnebenkosten Firma ≈ Brutto + ~21 % AG-Anteil + 100 % BG (UV)',
      },
      {
        heading: { de: 'Personengesellschaften vs. Kapitalgesellschaften', en: 'Partnerships vs. Corporations in Germany' },
        paragraphs: [
          {
            de: 'Die IHK fragt ständig nach Haftung, Mindestkapital und Vertretung bei Unternehmensformen:',
            en: 'IHK WiSo exams frequently compare liability, minimum capital, and management across legal forms:',
          },
        ],
        bulletPoints: [
          { de: 'Einzelunternehmen / OHG: Kein Mindestkapital, einfache Gründung, aber unbeschränkte persönliche Haftung mit Privatvermögen!', en: 'Sole Proprietor / OHG: No minimum capital, easy setup, but unlimited personal liability!' },
          { de: 'GmbH: 25.000 € Stammkapital (12.500 € bei Gründung einzahlen), Haftung begrenzt auf Gesellschaftsvermögen, vertreten durch Geschäftsführer.', en: 'GmbH: €25,000 share capital, limited liability, represented by Managing Director (Geschäftsführer).' },
          { de: 'AG: 50.000 € Grundkapital, 3 Organe: Vorstand (leitet), Aufsichtsrat (kontrolliert), Hauptversammlung (Aktionäre).', en: 'AG: €50,000 capital, 3 organs: Executive Board (Vorstand), Supervisory Board (Aufsichtsrat), General Assembly.' },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'WiSo-Klassiker zu Sozialversicherung & Unternehmen', en: 'WiSo Classics on Social Insurance & Legal Forms' },
      points: [
        { de: 'Wegeunfall: Der direkte Weg zwischen Wohnung und Arbeitsplatz ist über die Berufsgenossenschaft (UV) versichert — ein privater Umweg zum Supermarkt aber NICHT!', en: 'Commute accident: Direct route home ↔ work is covered by BG accident insurance — personal detours are NOT!' },
        { de: 'Kinderlose ab 23 Jahren zahlen in der Pflegeversicherung (PV) einen kleinen Beitragszuschlag (+0,6 %) allein.', en: 'Childless employees aged 23+ pay a small extra surcharge (+0.6%) on long-term care insurance.' },
        { de: 'GmbH & Co. KG: Verbindet Steuervorteile einer KG mit Haftungsbegrenzung, weil der Vollhafter (Komplementär) selbst eine GmbH ist!', en: 'GmbH & Co. KG combines KG tax flexibility with limited liability by making a GmbH the general partner!' },
      ],
    },
    interactiveLab: {
      type: 'biz_psych_coach',
      preset: 'brutto',
      prompt: {
        de: 'Schiebe im Brutto-Netto-Labor das Gehalt von Azubi-Lohn (1.100 €) bis Einstiegsgehalt (4.200 €) und schalte „Kinderlos ab 23“ um — beobachte exakt alle 5 Sozialversicherungs-Säulen!',
        en: 'Slide the gross salary from apprentice pay (€1,100) to starting FISI salary (€4,200) and toggle the childless surcharge to inspect all 5 social insurance pillars live!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: 'Die Unfallversicherung (BG) zahlen Arbeitgeber und Arbeitnehmer je zur Hälfte.', en: 'Accident insurance (BG) is split 50/50 between employer and employee.' },
        rightUnderstanding: { de: 'Klassische WiSo-Falle! Die Gesetzliche Unfallversicherung zahlt IMMER zu 100 % der Arbeitgeber allein!', en: 'Classic WiSo trap! Statutory Accident Insurance is ALWAYS paid 100% by the employer!' },
      },
      {
        wrongThought: { de: 'Bei einer KG haften alle Gesellschafter nur mit ihrer Einlage.', en: 'In a KG, all partners have limited liability.' },
        rightUnderstanding: { de: 'Nein! Nur der Kommanditist haftet beschränkt (Merkhilfe: Komman-D-itist = D wie Deckel). Der Komplementär haftet voll mit seinem Privatvermögen!', en: 'No! Only the Kommanditist has limited liability. The Komplementär has unlimited personal liability!' },
      },
    ],
    workedExample: {
      title: { de: 'Brutto-Netto-Überschlag bei 3.500 € Brutto (Steuerklasse I)', en: 'Gross-to-Net Estimate at €3,500 Gross (Tax Class I)' },
      steps: [
        { de: '1. Brutto: 3.500 €.', en: '1. Gross: €3,500.' },
        { de: '2. AN-Sozialabgaben (~20,8 %): KV ~8,2 %, RV 9,3 %, AV 1,3 %, PV ~2,3 % ≈ 738 €.', en: '2. Employee social insurance (~20.8%): KV + RV + AV + PV ≈ €738.' },
        { de: '3. Lohnsteuer (StKl I, ca. 460 €) abziehen → Netto ≈ 2.300 €.', en: '3. Subtract income tax (~€460) → Net ≈ €2,300.' },
      ],
      result: { de: 'Netto ca. 2.300 €, während die Arbeitgeber-Gesamtkosten bei ca. 4.230 € liegen.', en: 'Net ~€2,300 while total employer cost sits around €4,230.' },
    },
    miniChecks: [
      {
        question: { de: 'Welche der 5 Sozialversicherungen wird zu 100 % allein vom Arbeitgeber finanziert?', en: 'Which of the 5 German social insurances is funded 100% by the employer alone?' },
        options: [{ de: 'Krankenversicherung', en: 'Health Insurance' }, { de: 'Rentenversicherung', en: 'Pension Insurance' }, { de: 'Gesetzliche Unfallversicherung (Berufsgenossenschaft)', en: 'Statutory Accident Insurance (BG)' }, { de: 'Arbeitslosenversicherung', en: 'Unemployment Insurance' }],
        correctIndex: 2,
        feedback: { de: 'Volltreffer! KV, RV, AV und PV werden geteilt — nur die Unfallversicherung trägt der Arbeitgeber allein.', en: 'Bullseye! KV, RV, AV, and PV are shared — only Accident Insurance is 100% employer-funded.' },
      },
      {
        question: { de: 'Wie hoch ist das gesetzliche Mindest-Stammkapital einer regulären GmbH?', en: 'What is the statutory minimum share capital of a regular German GmbH?' },
        options: [{ de: '1 €', en: '€1' }, { de: '10.000 €', en: '€10,000' }, { de: '25.000 €', en: '€25,000' }, { de: '50.000 €', en: '€50,000' }],
        correctIndex: 2,
        feedback: { de: 'Genau! 25.000 € für die GmbH (UG ab 1 €, AG 50.000 €).', en: 'Exact! €25,000 for GmbH (UG from €1, AG €50,000).' },
      },
    ],
    nextAction: {
      label: { de: 'WiSo im Prüfungssimulator testen', en: 'Test WiSo in Exam Simulator' },
      targetView: 'game-exam-simulator',
    },
  },

  // =========================================================================
  // 40. 50-%-Abschlussprojekt & 15-Min-Fachgespräch
  // =========================================================================
  {
    id: 'les_s3_capstone_project',
    order: 40,
    stage: 'pruefung',
    subject: 'powerpoint',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 14,
    title: {
      de: 'Dein 50-%-Abschlussprojekt: 40h-Plan, Word-Doku & Fachgespräch',
      en: 'Your 50% Capstone Project: 40h Budget, Documentation & Defense',
    },
    subtitle: {
      de: 'Wie du die Hälfte deiner gesamten IHK-Abschlussnote souverän abräumst — vom Projektantrag bis zur 15-Minuten-Präsentation',
      en: 'How to ace 50% of your entire IHK final grade — from project proposal to your 15-minute oral defense',
    },
    keyTakeaway: {
      de: 'Die Betriebliche Projektarbeit zählt 50 % der gesamten Abschlussnote (Doku 25 % + Präsentation & Fachgespräch 25 %)! Prüfer bewerten vor allem DEINE eigenen technischen & kaufmännischen Entscheidungen — nicht bloßes „Klicken nach Anleitung“!',
      en: 'Your Capstone Project counts for 50% of your entire final grade (Doc 25% + Presentation & Q&A 25%)! Examiners reward YOUR technical & business decisions — never blind step-by-step clicking!',
    },
    everydayAnalogy: {
      title: {
        de: 'Das Meisterstück — du bist nicht nur Monteur, sondern auch Architekt',
        en: 'Your Masterpiece — You Are the Architect, Not Just the Installer',
      },
      story: {
        de: 'Viele Prüflinge glauben, sie müssten 15 Seiten Screenshots zeigen, wie man „Weiter → Weiter → Fertigstellen“ klickt. Ein IHK-Prüfer schläft dabei ein! Was 95 Punkte bringt: Zeige wie ein echter Systemintegrator, WELCHES Problem der Betrieb hatte, WELCHE 3 Lösungen du technisch und wirtschaftlich (NWA + Kosten!) verglichen hast, WARUM du dich für Lösung B entschieden hast, wie du Security/Datenschutz/Tests bewiesen hast und ob es sich gelohnt hat (Soll-Ist-Vergleich).',
        en: 'Many candidates fill 15 pages with "Next → Next → Finish" screenshots — examiners hate that! What earns 95%: show the business problem, compare 3 real alternatives technically and financially (weighted matrix + cost!), justify WHY you picked option B, prove testing & security, and deliver an honest target-vs-actual review.',
      },
      mapping: [
        { everyday: { de: 'Bauantrag vor Baubeginn', en: 'Building permit before starting' }, itConcept: { de: 'IHK-Projektantrag (40 Stunden FISI, kaufm. & techn. Tiefe)', en: 'IHK Project Proposal (40h FISI budget, tech + biz depth)' } },
        { everyday: { de: 'Architekten-Bericht ohne Klicken-Roman', en: 'Architect report without click-novels' }, itConcept: { de: 'Projektdokumentation (10–15 S. Kern + Anhang für Screenshots)', en: 'Documentation (10–15 core pages + appendix for screenshots)' } },
        { everyday: { de: '15-Minuten-Pitch vor Geschäftsführung', en: '15-minute executive pitch' }, itConcept: { de: 'Präsentation (12–15 Min, klares Zielpublikum, max. 12–15 Folien)', en: 'Presentation (12–15 min, clear audience, max 12–15 slides)' } },
        { everyday: { de: 'Fachliche Rückfragen auf Augenhöhe', en: 'Peer-level technical Q&A' }, itConcept: { de: 'Fachgespräch (15 Min: Projekt-Tiefe + angrenzendes FISI-Wissen)', en: 'Oral Defense (15 min: project depth + related FISI topics)' } },
      ],
    },
    glossary: [
      { term: '40-Stunden-Zeitbudget (FISI)', simpleExplanation: { de: 'Nach Neuordnung 2020 stehen dem FISI 40 Stunden inkl. Doku zu — typische Verteilung: Analyse/Planung ~10h, Durchführung ~16h, Test/Übergabe ~6h, Doku ~8h.', en: 'Under the 2020 German FISI regulation, the project budget is 40 hours total including documentation.' } },
      { term: 'Make-or-Buy & Amortisation', simpleExplanation: { de: 'Vergleich „Selbst bauen vs. Einkaufen/Cloud“ sowie Rechnung, nach wie vielen Monaten sich die Investition lohnt!', en: 'Evaluating build vs. buy/cloud and calculating payback period in months!' } },
      { term: 'Qualitätssicherung & Abnahme', simpleExplanation: { de: 'Testprotokoll gegen die Soll-Anforderungen + unterschriebenes Übergabeprotokoll (im Anhang!).', en: 'Test protocol against target specs + signed handover sign-off (in the appendix!).' } },
      { term: 'Kundendoku vs. Projektdoku', simpleExplanation: { de: 'Projektdoku beschreibt den Projektverlauf für die IHK; Kundendoku (Admin-Handbuch) erklärt dem Betrieb die Bedienung (gehört in den Anhang).', en: 'Project doc tells the IHK how you executed; Admin manual belongs in the appendix.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die perfekte Gliederung der IHK-Projektdokumentation', en: 'The Winning Structure of an IHK Project Documentation' },
        paragraphs: [
          {
            de: 'Halte den Hauptteil schlank (ca. 10–15 Seiten gemäß deiner lokalen IHK-Vorgabe!), formatiere sauber in Word mit Formatvorlagen (automatisches Inhalts-, Abbildungs- und Tabellenverzeichnis) und verbanne lange Configs, Netzpläne in Groß und Screenshots in den Anhang:',
            en: 'Keep the main body crisp (10–15 pages per your local IHK guidelines), format cleanly using Word Styles (auto TOC & figure list), and move raw configs and big screenshots to the appendix:',
          },
        ],
        bulletPoints: [
          { de: '1. Einleitung & Umfeld (Ausgangssituation, Ist-Analyse, Problemstellung)', en: '1. Intro & Environment (current state, pain points)' },
          { de: '2. Soll-Konzept & Projektplanung (SMART-Ziele, Ressourcen, Zeitplan, Risikoanalyse)', en: '2. Target Concept & Planning (SMART goals, schedule, risks)' },
          { de: '3. Evaluierung & Wirtschaftlichkeit (mind. 2–3 Alternativen, NWA, TCO / Amortisation!)', en: '3. Evaluation & Economics (2–3 options, weighted matrix, TCO / ROI!)' },
          { de: '4. Realisierung & Sicherheit (Architektur-Entscheidungen, Härtung, DSGVO — KEIN Klick-Roman!)', en: '4. Implementation & Security (architecture decisions, hardening, GDPR — no click-by-click!)' },
          { de: '5. Test, Abnahme & Fazit (Testprotokoll, Soll-Ist-Vergleich von Zeit/Kosten, Ausblick)', en: '5. Testing, Handover & Conclusion (test results, target-vs-actual time/cost, outlook)' },
        ],
      },
      {
        heading: { de: '15 Minuten Präsentation + 15 Minuten Fachgespräch meistern', en: 'Acing the 15-Min Presentation + 15-Min Oral Defense' },
        paragraphs: [
          {
            de: 'Nenne zu Beginn sofort deine Zielgruppe (z. B. „Geschäftsführung und IT-Leitung“), sprich frei statt abzulesen, nutze echte Architektur-Schaubilder statt Textwüsten und halte die Zeit punktgenau (13:30–14:30 Min — vorher mit Stoppuhr 3× laut durchsprechen!).',
            en: 'State your target audience upfront, speak freely instead of reading slides, use crisp architecture visuals, and rehearse aloud with a stopwatch to land right around 14:00 minutes!',
          },
          {
            de: 'Im Fachgespräch darfst du kurz nachdenken („Gute Frage, lassen Sie mich das kurz einordnen…“). Wenn du eine Detail-Frage wirklich nicht weißt, bleib ehrlich statt zu raten — und leite geschickt auf verwandtes Wissen über, das du sicher beherrschst.',
            en: 'In the Q&A, pause briefly to structure your answer. If you truly do not know a detail, stay honest instead of bluffing — and connect calmly to what you know well.',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Wofür IHK-Prüfer sofort Extra-Punkte (oder Abzug) geben', en: 'What Earns Instant Bonus Points (or Deductions) from IHK Examiners' },
      points: [
        { de: 'Top-Pluspunkte: Ehrlicher Soll-Ist-Vergleich! Wenn eine Aufgabe 2 Stunden länger dauerte und du schlüssig erklärst, warum und wie du es aufgefangen hast, wirkt das extrem professionell.', en: 'Major bonus: Honest target-vs-actual review! Explaining a 2-hour variance and how you recovered shows true engineering maturity.' },
        { de: 'Top-Pluspunkte: Eigene Entscheidungsbegründung (NWA + Kostenrechnung) + Security/Backup/DSGVO mitgedacht!', en: 'Major bonus: Justified decision matrix + cost calculation + security, backup, and GDPR addressed!' },
        { de: 'Häufigster Punktekiller: Keine Wirtschaftlichkeitsbetrachtung, abgebrochene Zeit (18 Min statt 15 Min!), oder im Fachgespräch die eigenen verwendeten Protokolle (z. B. VLAN, RAID, TLS, AD) nicht erklären können!', en: 'Biggest point killers: Missing business case, running over 15 minutes, or being unable to explain the protocols used in your own project!' },
      ],
    },
    interactiveLab: {
      type: 'office_inspector',
      preset: 'ppt',
      prompt: {
        de: 'Prüfe im Präsentations- & Dokumentations-Inspektor eine typische „Textwüste“-Folie gegen eine IHK-95%-Folie und entdecke die sofortigen Verbesserungen!',
        en: 'Compare a cluttered "wall-of-text" slide against a 95% IHK defense slide in the Office Inspector!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: 'In der Präsentation erkläre ich einfach meine ganze Dokumentation noch mal von vorne bis hinten.', en: 'In the presentation I just recap my whole documentation page by page.' },
        rightUnderstanding: { de: 'Die Prüfer haben deine Doku schon gelesen! Setze Schwerpunkte: Problem, deine Entscheidung (warum?), Architektur-Highlights, Wirtschaftlichkeit und Nutzen für den Betrieb!', en: 'Examiners already read your doc! Spotlight the business problem, your technical/economic decision, architecture highlights, and real ROI!' },
      },
      {
        wrongThought: { de: 'Wenn ich „Eigenleistungen“ erfinde und 40,0 Stunden exakt auf die Minute ohne Abweichung plane, gibt das 100 %.', en: 'Reporting zero variance (exactly 40.0 hours to the minute) earns 100%.' },
        rightUnderstanding: { de: 'Im Gegenteil — ein komplett glatter 0-Abweichungs-Plan wirkt unglaubwürdig! Realistische kleine Abweichungen (+1h Test, −1h Installation) mit Begründung überzeugen Prüfer viel mehr.', en: 'Zero variance looks fake! Realistic minor variances (+1h testing, −1h install) with clear reasoning impress examiners far more.' },
      },
    ],
    workedExample: {
      title: { de: '15-Minuten-Zeitplan für eine 95-%-IHK-Präsentation', en: '15-Minute Pacing Plan for a 95% IHK Presentation' },
      steps: [
        { de: '00:00–02:00: Begrüßung, Zielgruppe, Ausgangslage & konkretes Problem (2 Folien).', en: '00:00–02:00: Welcome, target audience, current pain points (2 slides).' },
        { de: '02:00–05:30: Soll-Ziele, Alternativenvergleich (NWA) & Wirtschaftlichkeit / Amortisation (3 Folien).', en: '02:00–05:30: Goals, weighted comparison (NWA) & ROI/payback (3 slides).' },
        { de: '05:30–11:30: Technische Architektur-Grafik, Umsetzung, Security/Backup & Test-Ergebnisse (5 Folien).', en: '05:30–11:30: Architecture diagram, rollout, security/backup & test proof (5 slides).' },
        { de: '11:30–14:00: Soll-Ist-Vergleich, Fazit, Ausblick & Einladung zu Fragen (2 Folien).', en: '11:30–14:00: Target-vs-actual, conclusion, outlook & invite Q&A (2 slides).' },
      ],
      result: { de: '12 saubere Folien in 14:00 Minuten — entspannter Puffer, null Hetze, souveräner Einstieg ins Fachgespräch!', en: '12 clean slides in 14:00 minutes — calm pacing, zero rush, confident transition into Q&A!' },
    },
    miniChecks: [
      {
        question: { de: 'Wie hoch ist der Anteil der Betrieblichen Projektarbeit (Doku + Präsentation + Fachgespräch) an der FISI-Gesamtnote?', en: 'What share of the final FISI grade does the Capstone Project (Doc + Defense) represent?' },
        options: [{ de: '20 %', en: '20%' }, { de: '30 %', en: '30%' }, { de: '50 %', en: '50%' }, { de: '10 %', en: '10%' }],
        correctIndex: 2,
        feedback: { de: 'Exakt! 50 % der gesamten Abschlussnote (25 % Doku + 25 % Präsentation & Fachgespräch) — dein größter Notenhebel!', en: 'Exact! 50% of your entire final grade — your single biggest grade lever!' },
      },
      {
        question: { de: 'Was gehört in den ANHANG der Projektdokumentation statt in den Fließtext?', en: 'What belongs in the APPENDIX rather than the main body of your project doc?' },
        options: [{ de: 'Die Entscheidungsbegründung (NWA)', en: 'Your decision rationale (NWA)' }, { de: 'Lange Konfigurationsdateien, vollständige Testprotokolle & große Screenshots', en: 'Long config files, full test protocols & big screenshots' }, { de: 'Die Problemstellung', en: 'The problem statement' }, { de: 'Das Fazit', en: 'The conclusion' }],
        correctIndex: 1,
        feedback: { de: 'Perfekt! Hauptteil = roter Faden & Entscheidungen; Anhang = Belege, Configs und Protokolle.', en: 'Perfect! Main body = storyline & decisions; Appendix = proofs, configs, and protocols.' },
      },
    ],
    nextAction: {
      label: { de: 'Im Projekt- & Fachgespräch-Studio trainieren', en: 'Train in Project & Defense Studio' },
      targetView: 'project-studio',
    },
  },

  // =========================================================================
  // 41. Lernpsychologie: Gehirngerecht lernen (Active Recall, Spaced Repetition, Feynman)
  // =========================================================================
  {
    id: 'les_s3_learning_psychology',
    order: 41,
    stage: 'pruefung',
    subject: 'lernpsychologie',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 11,
    title: {
      de: 'Lernpsychologie: Gehirngerecht lernen statt Bulimie-Pauken',
      en: 'Learning Psychology: Brain-Friendly Study Instead of Cramming',
    },
    subtitle: {
      de: 'Warum reines Markieren kaum hilft und wie du mit Active Recall, Spaced Repetition & Feynman-Technik doppelt so schnell lernst',
      en: 'Why passive highlighting barely sticks and how Active Recall, Spaced Repetition & Feynman double retention',
    },
    keyTakeaway: {
      de: 'Dein Gehirn speichert nicht, was du 5× passiv liest, sondern was du AKTIV aus dem Kopf abrufst (Active Recall) — verteilt über mehrere Tage (Spaced Repetition) statt in einer Nachtschicht!',
      en: 'Your brain does not remember what you passively re-read 5×, but what you ACTIVELY retrieve (Active Recall) — spaced across multiple days (Spaced Repetition) instead of all-nighters!',
    },
    everydayAnalogy: {
      title: {
        de: 'Muskeln im Fitnessstudio vs. „Hanteln nur anschauen“',
        en: 'Building Muscle at the Gym vs. "Just Watching Weights"',
      },
      story: {
        de: 'Stell dir vor, du liest 3 Stunden lang ein Skript und markierst alles bunt mit Textmarker. Es fühlt sich vertraut an — das nennt die Psychologie die „Kompetenz-Illusion“! Aber im Fitnessstudio wachsen Muskeln auch nicht vom Zuschauen, sondern vom eigenen Heben. Erst wenn du das Buch ZUKLAPPST und dir selbst erklärst „Wie funktioniert eigentlich RAID 5?“ (Active Recall), verknüpft dein Gehirn die Neuronen dauerhaft!',
        en: 'Re-reading and highlighting a textbook for 3 hours feels familiar — psychologists call this the "Illusion of Competence"! Muscles never grow from watching weights; they grow from lifting them. Closing the book and explaining "How does RAID 5 work?" out loud (Active Recall) is what builds permanent neural pathways!',
      },
      mapping: [
        { everyday: { de: 'Hantel selbst stemmen (Buch zuklappen)', en: 'Lifting weights yourself (close the book)' }, itConcept: { de: 'Active Recall (aktives Abrufen statt Wiederlesen)', en: 'Active Recall (retrieval practice)' } },
        { everyday: { de: '3× pro Woche trainieren statt 1× 8 Stunden', en: 'Train 3× a week instead of 1× 8 hours' }, itConcept: { de: 'Spaced Repetition (Ebbinghaus-Vergessenskurve knacken)', en: 'Spaced Repetition (beating the Ebbinghaus curve)' } },
        { everyday: { de: 'Es einem 10.-Klässler einfach erklären', en: 'Explain simply to a 10th-grader' }, itConcept: { de: 'Feynman-Methode (entlarvt sofort jede Wissenslücke!)', en: 'Feynman Technique (instantly exposes blind spots!)' } },
        { everyday: { de: 'Smartphone ins andere Zimmer legen', en: 'Put phone in another room' }, itConcept: { de: 'Pomodoro (25 Min Fokus + 5 Min echte Pause ohne Scrollen)', en: 'Pomodoro (25m deep focus + 5m screen-free break)' } },
      ],
    },
    glossary: [
      { term: 'Ebbinghaus-Vergessenskurve', simpleExplanation: { de: 'Ohne Wiederholung vergisst man bis zu 70 % in 24h. Kurze Wiederholungen nach Tag 1, 3, 7 und 21 machen Wissen prüfungsfest!', en: 'Without review we forget up to 70% within 24h. Reviews at Day 1, 3, 7, and 21 lock knowledge in!' } },
      { term: 'Active Recall (Testing-Effekt)', simpleExplanation: { de: 'Sich selbst abfragen (Quiz, leeres Blatt, Mini-Check) erzeugt bis zu 3× stärkeren Lernerfolg als reines Lesen.', en: 'Self-testing (quizzes, blank sheet, mini-checks) yields up to 3× stronger retention than re-reading.' } },
      { term: 'Feynman-Methode', simpleExplanation: { de: 'Erkläre ein IT-Thema laut in Alltagssprache ohne Fachchinesisch — wo du stockst, genau dort sitzt deine Lücke!', en: 'Explain a topic aloud in plain everyday words — wherever you stumble is your exact gap!' } },
      { term: 'Schlaf-Konsolidierung', simpleExplanation: { de: 'Im Tief- und REM-Schlaf verschiebt dein Gehirn Gelerntes vom Kurzzeit- ins Langzeitgedächtnis. Nachtschichten zerstören diesen Prozess!', en: 'During deep & REM sleep your brain consolidates short-term memories into long-term storage. All-nighters break this!' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die 4 wissenschaftlich stärksten Lerntechniken für die FISI-Prüfung', en: 'The 4 Highest-Impact Study Techniques for the FISI Exam' },
        paragraphs: [
          {
            de: 'Große Meta-Studien der Lernpsychologie (Dunlosky et al.) zeigen glasklar, welche Methoden funktionieren — und welche nur Zeit fressen:',
            en: 'Cognitive psychology meta-analyses clearly separate high-utility techniques from time-wasters:',
          },
        ],
        bulletPoints: [
          { de: '1. Active Recall (Höchste Wirkung!): Nach jeder Unterrichtseinheit hier sofort den Verständnis-Check und das passende Quiz/Labor machen — nicht nur lesen!', en: '1. Active Recall (Top impact!): Right after reading, solve the check, lab, and quiz from memory!' },
          { de: '2. Spaced Repetition (Verteiltes Lernen): Lieber täglich 45 Minuten konzentriert als sonntags 6 Stunden erschöpft! Nutze die Fehler-Wiederholung.', en: '2. Spaced Repetition: 45 focused minutes daily beats 6 exhausted Sunday hours!' },
          { de: '3. Interleaving (Themen mischen): Abwechseln zwischen z. B. Subnetting, SQL und WiSo trainiert dein Gehirn darauf, in der Prüfung blitzschnell die richtige Methode zu erkennen!', en: '3. Interleaving: Alternating Subnetting, SQL, and WiSo trains your brain to pick the right strategy on exam day!' },
          { de: '4. Feynman-Check: Kannst du VLAN oder RAID deiner Oma in 3 Sätzen erklären? Wenn ja, sitzt es auch in der IHK-Prüfung!', en: '4. Feynman Check: Can you explain VLAN or RAID in 3 plain sentences? If yes, you truly own it!' },
        ],
      },
      {
        heading: { de: 'Die 5-Minuten-Einstiegsregel gegen Aufschieberitis (Prokrastination)', en: 'The 5-Minute Rule Against Procrastination' },
        paragraphs: [
          {
            de: 'Aufschieben ist kein Faulheits-Problem, sondern eine emotionale Abwehr gegen ein riesig wirkendes Ziel („Ich muss ALLES für die AP2 lernen!“). Der psychologische Hack: Verabrede dich mit dir selbst für NUR 5 Minuten („Ich mache heute nur Lektion 1 Phase 1“). Sobald die Start-Hürde überwunden ist, trägt dich der Flow fast immer von selbst weiter!',
            en: 'Procrastination is not laziness — it is emotional overwhelm from a giant goal ("Study EVERYTHING for AP2!"). The psychological hack: commit to JUST 5 minutes ("I will only open Phase 1"). Once friction breaks, momentum carries you forward!',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Dein optimaler 4-Wochen-Lernrhythmus in der Lernzentrale IT-33', en: 'Your Optimal 4-Week Study Rhythm in Lernzentrale IT-33' },
      points: [
        { de: 'Woche 1–2 (Verstehen): Täglich 2 Unterrichts-Einheiten inklusive Mitmach-Labor + Verständnis-Check (Stufe 0 → AP1 → AP2).', en: 'Weeks 1–2 (Understand): 2 classroom lessons daily including hands-on lab + check.' },
        { de: 'Woche 3 (Anwenden): Rechen-Labor (Subnetting, Strom, RAID, Bandbreite) + Incident Terminal & Rapid Quiz.', en: 'Week 3 (Apply): Calc Lab (Subnetting, Power, RAID, Bandwidth) + Incident Terminal & Rapid Quiz.' },
        { de: 'Woche 4 (Prüfungs-Fitness): 2–3 komplette Durchläufe im IHK-Prüfungssimulator auf Zeit + gezieltes Nachlernen schwacher Module + ausreichend Schlaf!', en: 'Week 4 (Exam Fitness): 2–3 timed runs in the IHK Exam Simulator + targeted review of weak modules + full sleep!' },
      ],
    },
    interactiveLab: {
      type: 'biz_psych_coach',
      preset: 'psych',
      prompt: {
        de: 'Teste im Lernpsychologie-Coach den Pomodoro-Fokus-Timer & die 4-7-8-Ruheatmung — dein Werkzeugkasten für ruhige, hochproduktive Lernsessions!',
        en: 'Try the Pomodoro Focus Timer & 4-7-8 Calm Breathing guide in the Learning Psychology Coach!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: 'Wenn ich 5 Stunden am Stück lerne und nebenbei alle 3 Minuten aufs Handy schaue, war ich mega fleißig.', en: 'Studying 5 hours straight while checking my phone every 3 minutes is super productive.' },
        rightUnderstanding: { de: 'Jede Smartphone-Unterbrechung kostet durch „Attention Residue“ Minuten an Fokus! Zwei saubere 25-Min-Blöcke mit Handy im Flugmodus schlagen 4 Stunden Dauerscrollen.', en: 'Every phone check leaves "attention residue" costing minutes of deep thought! Two clean 25-minute airplane-mode blocks beat 4 distracted hours.' },
      },
      {
        wrongThought: { de: 'In der Nacht vor der Prüfung lerne ich bis 03:00 Uhr durch, damit alles frisch ist.', en: 'Pulling an all-nighter until 3 AM keeps everything fresh.' },
        rightUnderstanding: { de: 'Schlafmangel senkt das Arbeitsgedächtnis und die Rechenleistung dramatisch (vergleichbar mit Alkohol!). Ab 19:00 Uhr am Vorabend gilt: Stift weg, entspannen, 8 Stunden schlafen!', en: 'Sleep deprivation cripples working memory and calculation speed. Stop studying by 7 PM the night before and get 8 hours of sleep!' },
      },
    ],
    workedExample: {
      title: { de: 'Eine perfekte 60-Minuten-Lernsession für FISI-Prüflinge', en: 'A Perfect 60-Minute Study Session' },
      steps: [
        { de: 'Min 00–25 (Pomodoro 1): 1 Unterrichts-Einheit lesen + Mitmach-Labor ausprobieren + 3 Merksätze aus dem Kopf aufschreiben.', en: 'Min 00–25 (Pomodoro 1): Read 1 lesson + experiment in the lab + write 3 takeaways from memory.' },
        { de: 'Min 25–30 (Echte Pause): Aufstehen, Wasser trinken, kurz ans Fenster schauen — KEIN Social Media!', en: 'Min 25–30 (Real Break): Stand up, drink water, look outside — NO social media!' },
        { de: 'Min 30–55 (Pomodoro 2): 10 Rapid-Quiz-Fragen oder 1 Rechenaufgabe lösen + Fehler kurz verstehen.', en: 'Min 30–55 (Pomodoro 2): Solve 10 quiz questions or 1 calc drill + review any mistakes.' },
        { de: 'Min 55–60: Kurzes Fazit — „Was kann ich heute sicher, was wiederhole ich in 2 Tagen?“', en: 'Min 55–60: Quick wrap-up — "What did I master today, what do I review in 2 days?"' },
      ],
      result: { de: 'Hohe Konzentration, null Ausbrennen, nachhaltiges Langzeitwissen!', en: 'Peak focus, zero burnout, lasting long-term memory!' },
    },
    miniChecks: [
      {
        question: { de: 'Welche Lerntechnik hat laut Lernpsychologie die HÖCHSTE Behaltenswirkung?', en: 'Which study technique has the HIGHEST proven long-term retention?' },
        options: [{ de: 'Text 5× bunt markieren', en: 'Highlighting text 5×' }, { de: 'Active Recall (aktives Abrufen aus dem Gedächtnis) + Spaced Repetition', en: 'Active Recall + Spaced Repetition' }, { de: 'Eine Nachtschicht vor der Klausur', en: 'An all-nighter before the exam' }, { de: 'Nebenbei Serien schauen', en: 'Watching TV while reading' }],
        correctIndex: 1,
        feedback: { de: 'Genau! Aktives Abrufen in verteilten Abständen baut die stabilsten Gedächtnisspuren.', en: 'Right! Active retrieval spaced over time builds the strongest memory traces.' },
      },
      {
        question: { de: 'Wie funktioniert die Feynman-Methode?', en: 'How does the Feynman Technique work?' },
        options: [{ de: 'Alle Fachbegriffe lateinisch auswendig lernen', en: 'Memorize jargon verbatim' }, { de: 'Ein Thema so einfach erklären, als säße ein 10.-Klässler vor dir — und genau dort nachlernen, wo es hakt', en: 'Explain a topic simply as if to a 10th-grader — and fill the exact gaps where you stumble' }, { de: 'Nur Multiple-Choice raten', en: 'Guess multiple choice' }, { de: 'Texte abschreiben', en: 'Copy texts word for word' }],
        correctIndex: 1,
        feedback: { de: 'Perfekt! Wenn du etwas einfach erklären kannst, hast du es wirklich tief verstanden.', en: 'Perfect! Simple explanation is the ultimate proof of deep understanding.' },
      },
    ],
    nextAction: {
      label: { de: 'Active Recall im Rapid Quiz starten', en: 'Start Active Recall in Rapid Quiz' },
      targetView: 'game-rapid-quiz',
    },
  },

  // =========================================================================
  // 42. Prüfungsangst besiegen, Blackout-Notfallplan & 3-Pass-Triage
  // =========================================================================
  {
    id: 'les_s3_exam_anxiety_blackout',
    order: 42,
    stage: 'pruefung',
    subject: 'lernpsychologie',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 11,
    title: {
      de: 'Prüfungsangst besiegen, Blackout-Notfallplan & 3-Pass-Triage',
      en: 'Beating Exam Anxiety, Blackout Rescue Plan & 3-Pass Triage',
    },
    subtitle: {
      de: 'Was bei Herzrasen im Gehirn passiert, wie 4-7-8-Atmung deinen Kopf in 60 Sekunden freimacht und wie du in 90 Minuten maximal punktest',
      en: 'Understand the neuroscience of stress, clear a blackout in 60 seconds with 4-7-8 breathing, and maximize points in 90 minutes',
    },
    keyTakeaway: {
      de: 'Ein Blackout heißt NICHT „Ich weiß nichts“, sondern nur „Mein Stress-Alarm (Amygdala) blockiert kurz den Zugriff“! Mit 3× 4-7-8-Atmung + 3-Pass-Triage (leichte Punkte zuerst!) übernimmst du sofort wieder das Steuer!',
      en: 'A blackout does NOT mean "I know nothing" — it just means your stress alarm (amygdala) temporarily blocked recall! 3 rounds of 4-7-8 breathing + 3-Pass Triage (easy wins first!) put you right back in control!',
    },
    everydayAnalogy: {
      title: {
        de: 'CPU bei 100 % Auslastung durch einen Fehlalarm — einfach kurz Prozess neu starten',
        en: 'CPU Pegged at 100% by a False Alarm — Just Calmly Reset the Process',
      },
      story: {
        de: 'Stell dir dein Gehirn wie einen Server vor: Deine ganze IT-Festplatte ist voll mit Wissen! Wenn du aber die erste fiese Prüfungsaufgabe siehst, schlägt deine Amygdala (das Angst-Zentrum) Alarm und schüttet Adrenalin/Cortisol aus — wie ein DDoS-Angriff auf dein RAM (Arbeitsgedächtnis). Sobald du langsam und LÄNGER AUSATMEST als einatmest (4-7-8), aktivierst du den Vagusnerv (deine biologische Bremse), die CPU-Last fällt sofort und deine Festplatte ist wieder voll erreichbar!',
        en: 'Think of your brain like a server: your hard drive is packed with knowledge! Seeing one scary exam question triggers your amygdala to flood adrenaline — like a DDoS attack on your RAM (working memory). Breathing OUT slower than you breathe IN (4-7-8) activates your vagus nerve, drops CPU panic load in seconds, and unlocks your knowledge again!',
      },
      mapping: [
        { everyday: { de: 'Fehlalarm-DDoS im RAM', en: 'False-alarm DDoS in RAM' }, itConcept: { de: 'Amygdala-Hijack / Cortisol blockiert Arbeitsgedächtnis', en: 'Amygdala hijack / cortisol blocks working memory' } },
        { everyday: { de: 'Hardware-Reset-Knopf des Körpers', en: 'Body’s biological reset button' }, itConcept: { de: '4-7-8-Atmung aktiviert Parasympathikus (Vagusnerv)', en: '4-7-8 breathing activates parasympathetic calm' } },
        { everyday: { de: 'Erst sichere Beeren pflücken', en: 'Pick low-hanging fruit first' }, itConcept: { de: '3-Pass-Triage (Durchgang 1: sofort klare Aufgaben!)', en: '3-Pass Triage (Pass 1: instant sure-win tasks!)' } },
        { everyday: { de: 'Teilpunkte-Goldgrube nutzen', en: 'Claim partial-credit goldmine' }, itConcept: { de: 'Rechenweg, Formel & Skizze IMMER hinschreiben (IHK-Teilpunkte!)', en: 'ALWAYS write formulas, steps & sketches (IHK partial credit!)' } },
      ],
    },
    glossary: [
      { term: '4-7-8-Atmung', simpleExplanation: { de: '4 Sekunden ruhig durch die Nase einatmen, 7 Sekunden halten, 8 Sekunden sanft ausatmen — senkt Puls und Cortisol in 60 Sekunden.', en: 'Inhale 4s, hold 7s, exhale gently 8s — lowers heart rate and cortisol in 60 seconds.' } },
      { term: '3-Pass-Triage (90 Min)', simpleExplanation: { de: 'Durchgang 1 (35 Min): Alle sicheren Punkte abräumen. Durchgang 2 (40 Min): Rechen- & Fallaufgaben. Durchgang 3 (15 Min): Nüsse knacken + Gegenlesen.', en: 'Pass 1 (35m): Grab all sure points. Pass 2 (40m): Calc & case tasks. Pass 3 (15m): Tough items + review.' } },
      { term: 'IHK-Teilpunkte-Prinzip', simpleExplanation: { de: 'Korrektoren vergeben Punkte für Ansatz, Formel und Folgefehler! Ein leeres Feld gibt sicher 0 Punkte — ein sauberer Ansatz rettet oft 60–80 %!', en: 'Graders award partial credit for formulas, approach, and follow-through errors! Blank = 0; clean setup saves 60–80%!' } },
      { term: 'Operatoren genau lesen', simpleExplanation: { de: '„Nennen“ = Stichpunkte reichen; „Erläutern/Begründen“ = ganze Sätze mit Warum; „Berechnen“ = Rechenweg + Einheit!', en: '"Name" = bullets suffice; "Explain/Justify" = full sentences with why; "Calculate" = steps + unit!' } },
    ],
    readingSections: [
      {
        heading: { de: 'Dein 4-Schritte-Notfallplan bei einem Blackout im Prüfungsraum', en: 'Your 4-Step Blackout Rescue Protocol in the Exam Room' },
        paragraphs: [
          {
            de: 'Wenn im Prüfungsraum plötzlich der Kopf leer scheint — kein Drama! Folge ruhig genau diesem Protokoll:',
            en: 'If your mind suddenly goes blank during the exam — stay calm and run this exact protocol:',
          },
        ],
        bulletPoints: [
          { de: '1. Stift kurz ablegen & Füße fest auf den Boden spüren (Grounding — holt dich aus der Panikspirale ins Hier und Jetzt).', en: '1. Set your pen down and press both feet flat on the floor (grounding).' },
          { de: '2. 3 Zyklen 4-7-8-Atmung (ca. 60 Sekunden) — langes Ausatmen schaltet den Stress-Reflex biologisch ab.', en: '2. Run 3 cycles of 4-7-8 breathing (~60s) — long exhales shut off the stress reflex.' },
          { de: '3. Aufgabe SOFORT überspringen und eine leichte Aufgabe lösen! Das erste kleine Erfolgserlebnis flutet Dopamin und öffnet dein Gedächtnis wieder.', en: '3. SKIP the scary question immediately and crush an easy one! That quick win restores confidence and unlocks recall.' },
          { de: '4. Später zurückkehren und einfach 3 Stichworte / Formel auf Schmierpapier notieren — das Wissen kommt schlagartig zurück!', en: '4. Return later and jot 3 keywords/formulas on scratch paper — the rest floods back!' },
        ],
      },
      {
        heading: { de: 'Zeitmanagement & Punkte-Strategie in der 90-Minuten-Klausur', en: 'Time & Points Strategy in a 90-Minute Exam' },
        paragraphs: [
          {
            de: 'Rechne grob mit 0,8–0,9 Minuten pro Prüfungspunkt (100 Punkte in 90 Minuten). Verbeiße dich niemals 20 Minuten lang in eine fiese 4-Punkte-Teilaufgabe, während hinten 18 einfache Punkte warten! Und schau bei JEDER Rechenaufgabe am Schluss 10 Sekunden auf die Einheit (Bit vs. Byte, Sekunden vs. Minuten, Netto vs. Brutto).',
            en: 'Budget ~0.8–0.9 minutes per point (100 points in 90 minutes). Never burn 20 minutes on one tricky 4-point sub-question while 18 easy points wait on the last page! Always double-check units (bits vs. bytes, net vs. gross) at the end.',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Die 3 goldenen IHK-Prüfer-Geheimnisse', en: 'The 3 Golden IHK Examiner Secrets' },
      points: [
        { de: 'Geheimnis 1 — Folgefehler-Regel: Hast du in Teil a) einen Zahlendreher, rechnest aber in Teil b) mit deinem falschen Zwischenergebnis richtig weiter, bekommst du in b) VOLLE Punkte — aber NUR wenn dein Rechenweg lesbar dasteht!', en: 'Secret 1 — Follow-through credit: If part (a) has a typo but part (b) applies the right formula to your value, you earn FULL points on (b) — ONLY if your steps are written down!' },
        { de: 'Geheimnis 2 — „Nennen Sie 3 Vorteile“: Prüfer werten genau die ersten 3 Antworten. Schreibe deine 3 stärksten, klarsten Punkte statt 6 unsichere!', en: 'Secret 2 — "Name 3 benefits": Graders score the first 3 answers. Write your 3 strongest, clearest points!' },
        { de: 'Geheimnis 3 — Bestehensgrenze im Kopf behalten: Ab 50 % hast du bestanden (AP1 zählt 20 %, AP2 schriftlich 30 %, Projekt 50 %) — du musst nicht perfekt sein, um erfolgreich FISI zu werden!', en: 'Secret 3 — Keep perspective: 50% passes (AP1 20%, AP2 written 30%, Capstone 50%) — you do not need perfection to become a certified FISI!' },
      ],
    },
    interactiveLab: {
      type: 'biz_psych_coach',
      preset: 'psych',
      prompt: {
        de: 'Starte jetzt im Anti-Stress-Coach den interaktiven 4-7-8-Atemkreis und atme 2 Runden ruhig mit — spüre selbst, wie sofort Ruhe einkehrt!',
        en: 'Start the interactive 4-7-8 Breathing Circle in the Anti-Stress Coach and follow 2 calm rounds right now!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: 'Wenn ich mir bei einer Rechenaufgabe nicht 100 % sicher bin, lasse ich sie lieber leer, statt etwas Falsches hinzuschreiben.', en: 'If I am not 100% sure on a calculation, I will leave it blank.' },
        rightUnderstanding: { de: 'Größter Fehler überhaupt! Es gibt bei der IHK KEINE Minuspunkte. Formel + gegebene Werte + sauberer Ansatz bringen fast immer wertvolle Teilpunkte!', en: 'Biggest mistake of all! There are NO negative points on IHK exams. Writing formulas + given values + approach almost always earns partial credit!' },
      },
      {
        wrongThought: { de: 'Kurz vor Prüfungsbeginn auf dem Flur noch hektisch mit nervösen Mitschülern über „Was kommt dran?“ reden.', en: 'Cramming nervously with panicking classmates in the hallway 5 minutes before the exam.' },
        rightUnderstanding: { de: 'Fremde Panik ist ansteckend! Bleib die letzten 15 Minuten ruhig für dich, trink einen Schluck Wasser, atme tief durch — du bist vorbereitet!', en: 'Other people’s panic is contagious! Stay calm by yourself for the final 15 minutes, sip water, breathe deeply — you are prepared!' },
      },
    ],
    workedExample: {
      title: { de: 'Deine 90-Minuten-Taktik in der AP2', en: 'Your 90-Minute AP2 Execution Plan' },
      steps: [
        { de: 'Min 00–03: Durchblättern, alle Aufgaben kurz sichten, Hilfsmittel (Taschenrechner, Tabellenbuch falls erlaubt) bereitlegen.', en: 'Min 00–03: Skim all tasks, arrange calculator and allowed references.' },
        { de: 'Min 03–38 (Pass 1): Alle Aufgaben lösen, die dir sofort klar sind — baut sofort ein Punktekissen und Sicherheit auf!', en: 'Min 03–38 (Pass 1): Answer every task you know immediately — builds points and calm!' },
        { de: 'Min 38–78 (Pass 2): Komplexere Rechen- und Fallaufgaben (VLSM, SQL, CPM, Firewall) konzentriert mit sauberem Rechenweg lösen.', en: 'Min 38–78 (Pass 2): Tackle calculation & case tasks cleanly with full step-by-step work.' },
        { de: 'Min 78–90 (Pass 3): Offene Lücken füllen (kein Feld leer lassen!), Einheiten prüfen, Name/Prüflingsnummer kontrollieren.', en: 'Min 78–90 (Pass 3): Fill any gaps (leave nothing blank!), verify units & candidate ID.' },
      ],
      result: { de: 'Du gehst souverän, ohne Zeitpanik und mit maximaler Punkteausbeute aus dem Prüfungsraum!', en: 'You walk out calmly, on time, and with maximum points!' },
    },
    miniChecks: [
      {
        question: { de: 'Was solltest du als Erstes tun, wenn dich mitten in der Prüfung ein Blackout trifft?', en: 'What should you do FIRST if a blackout hits mid-exam?' },
        options: [{ de: '15 Minuten verzweifelt auf dieselbe Frage starren', en: 'Stare hopelessly at the same question for 15 minutes' }, { de: 'Stift kurz ablegen, 3× 4-7-8 atmen und erst eine leichtere Aufgabe lösen', en: 'Set pen down, run 3× 4-7-8 breaths, and solve an easier task first' }, { de: 'Sofort abgeben', en: 'Hand in immediately' }, { de: 'Noch schneller flach atmen', en: 'Breathe faster and shallower' }],
        correctIndex: 1,
        feedback: { de: 'Perfekt! 60 Sekunden Ruhe + ein schnelles Erfolgserlebnis lösen den Stress-Block sofort auf.', en: 'Perfect! 60 seconds of calm + one quick win immediately unlocks your memory.' },
      },
      {
        question: { de: 'Warum solltest du bei Rechenaufgaben IMMER die Formel und Zwischenschritte aufschreiben?', en: 'Why should you ALWAYS write down the formula and intermediate steps on calculation tasks?' },
        options: [{ de: 'Nur für Schönschrift', en: 'Just for neatness' }, { de: 'Für wertvolle IHK-Teilpunkte und die Folgefehler-Regel', en: 'To earn valuable IHK partial credit and follow-through credit' }, { de: 'Weil Endergebnisse nicht zählen', en: 'Because final answers do not count' }, { de: 'Um Zeit zu verbrauchen', en: 'To burn time' }],
        correctIndex: 1,
        feedback: { de: 'Genau! Ein sauberer Rechenweg ist deine beste Punkte-Versicherung in jeder IHK-Klausur!', en: 'Right! Clear work steps are your best score insurance on every IHK exam!' },
      },
    ],
    nextAction: {
      label: { de: 'Echte IHK-Prüfungssimulation starten', en: 'Start Full IHK Exam Simulation' },
      targetView: 'game-exam-simulator',
    },
  },
];
