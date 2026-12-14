import type { SimpleExplanationPack } from './simpleExplainTypes';

export const SIMPLE_EXPLAIN_STAGE_3: Record<string, SimpleExplanationPack> = {
  les_m8_cpm_wiso: {
    simpleStory: [
      {
        de: 'Stell dir vor, du planst deine große Geburtstagsparty! Manche Dinge kannst du nicht in beliebiger Reihenfolge tun: Erst musst du den Kuchenteig rühren, dann backen, dann verzieren – aber während der Kuchen im Ofen bäckt, kannst du GLEICHZEITIG schon Luftballons aufblasen!',
        en: 'Imagine planning your birthday party! You must mix batter before baking and frosting—yet while the cake bakes, you can blow up balloons AT THE SAME TIME!',
      },
      {
        de: 'Genau so eine clevere Party-Zeitkarte heißt im Projektmanagement „Netzplan“ (CPM)! Bei manchen Aufgaben hast du etwas Spielraum („Puffer“ – ob du die Ballons 10 Minuten früher oder später aufbläst, ist egal). Aber es gibt eine ganz bestimmte Kette von Aufgaben ohne eine einzige Sekunde Pause – den „Kritischen Pfad“! Wenn der Ofen 10 Minuten zu spät angeht, startet die ganze Party 10 Minuten zu spät!',
        en: 'That smart schedule map is a CPM Network Plan! Some tasks have wiggle room (Float), while one tight chain has ZERO slack—the Critical Path! Any delay on the Critical Path delays the entire party!',
      },
      {
        de: 'Und bei der Arbeitsweise gibt es zwei Stile: „Wasserfall“ ist wie ein fester Lego-Bausatz, bei dem von Anfang an jeder Schritt feststeht. „Scrum (Agil)“ ist wie Bauen in kurzen 2-Wochen-Etappen (Sprints): Nach jeder Etappe zeigst du das Zwischenergebnis, fragst ob es gefällt und passt den Plan flexibel an!',
        en: 'And two work styles exist: Waterfall plans every step upfront like a fixed blueprint, while Agile Scrum builds in short 2-week Sprints, gathering feedback after every step!',
      },
    ],
    howItWorksSteps: [
      { de: 'Vorwärtsrechnung (links → rechts): Frühestes Ende = Anfang + Dauer; bei mehreren Vorgängern zählt der LANGSAMSTE (Maximum)!', en: 'Forward pass (left → right): Early Finish = Start + Duration; wait for the SLOWEST predecessor (Max)!' },
      { de: 'Rückwärtsrechnung (rechts → links): Spätester Anfang = Ende − Dauer; bei mehreren Nachfolgern zählt der FRÜHESTE (Minimum)!', en: 'Backward pass (right → left): Late Start = Finish − Duration; take the EARLIEST successor (Min)!' },
      { de: 'Gesamtpuffer (GP) = wie viel Verspätung erlaubt ist. Alle Kästchen mit GP = 0 bilden den Kritischen Pfad!', en: 'Total Float = wiggle room allowed. Every node with Float = 0 is on the Critical Path!' },
      { de: 'Scrum arbeitet mit 3 klaren Rollen: Product Owner (WAS), Scrum Master (Prozess-Coach) und Developers (WIE).', en: 'Scrum uses 3 clear roles: Product Owner (WHAT), Scrum Master (process), and Developers (HOW).' },
    ],
    ahaMoment: {
      de: 'Der Kritische Pfad im Netzplan ist die Kette ohne Puffer (GP = 0) – trödelt hier eine einzige Aufgabe, verspätet sich das ganze Projekt!',
      en: 'The Critical Path is the zero-slack chain (Float = 0)—any delay here delays the entire project!',
    },
  },

  les_s3_itil_monitoring: {
    simpleStory: [
      {
        de: 'Stell dir vor, auf der Schul-Toilette platzt ein Wasserrohr und der Flur läuft voll! Was machst du ZUERST? Du drehst blitzschnell den Haupthahn zu und wischst das Wasser weg, damit alle wieder laufen können! Das ist im ITIL-Service-Management ein „Incident“: Störung so schnell wie möglich beheben!',
        en: 'Imagine a school water pipe bursts! Step one: shut the valve and mop up ASAP so everyone can walk safely again! In ITIL, fixing an immediate disruption fast is Incident Management!',
      },
      {
        de: 'Wenn dasselbe Rohr aber schon zum dritten Mal in einem Monat platzt, reicht Wischen nicht mehr! Jetzt holst du einen Rohrexperten, der in Ruhe die Wände untersucht und merkt: „Aha, alle alten Rohre sind durchgerostet!“ Diese Tiefen-Ursachensuche heißt „Problem Management“! Und wenn du danach die neuen Rohre ordentlich planst und umbaust, ohne die ganze Schule zu fluten, ist das „Change Management“!',
        en: 'If the pipe bursts three times in a month, mopping is not enough! Finding the hidden rusted-pipe root cause is Problem Management, and safely scheduling the replacement is Change Management!',
      },
      {
        de: 'Und wie merkst du schon VORHER, dass ein Server kurz vorm Überhitzen ist oder eine Festplatte zu 95 % voll läuft? Mit Monitoring (Checkmk, Zabbix, Prometheus) – das ist wie die Warnlampen im Auto-Cockpit, die piepen, BEVOR der Motor liegen bleibt!',
        en: 'And Monitoring (Checkmk, Zabbix, Prometheus) is your car’s dashboard warning lights—alerting you BEFORE the engine ever stalls!',
      },
    ],
    howItWorksSteps: [
      { de: 'Incident = Feuerwehr! Schnell wieder ans Laufen bringen (notfalls per Übergangslösung / Workaround).', en: 'Incident = Fire Brigade! Restore normal work ASAP (even via a workaround).' },
      { de: 'Problem = Detektiv! Tiefe Grundursache (Root Cause) finden, damit der Fehler nie wieder passiert.', en: 'Problem = Detective! Hunt down the root cause so incidents stop recurring.' },
      { de: 'Change = Bauleitung! Änderungen mit Risiko-Check, Rückfallplan (Rollback) und Freigabe sauber durchführen.', en: 'Change = Site Manager! Roll out changes safely with testing, rollback plan, and approval.' },
      { de: 'Monitoring misst laufend CPU, RAM, Platten und Netze (per SNMPv3 oder Agent) und warnt rechtzeitig!', en: 'Monitoring continuously watches CPU, RAM, disks, and links (SNMPv3/agents) before outages hit!' },
    ],
    ahaMoment: {
      de: 'Incident löscht das Feuer sofort, Problem sucht den Brandstifter, Change baut sicher um – und Monitoring ist dein Rauchmelder!',
      en: 'Incident puts out the fire fast, Problem finds the spark, Change rebuilds safely, and Monitoring is your smoke detector!',
    },
  },

  les_s3_labor_law_bbig: {
    simpleStory: [
      {
        de: 'Stell dir eine große Fußballmannschaft vor: Ohne klare Spielregeln und Schiedsrichter gäbe es nur Chaos und unfaire Fouls! In der Berufswelt sind die Spielregeln für Azubis und Betriebe das Berufsbildungsgesetz (BBiG) und das Arbeitsrecht – damit beide Seiten fair behandelt werden!',
        en: 'Like a fair soccer match needs clear rules, Germany’s Vocational Training Act (BBiG) and labor laws guarantee fairness for both apprentices and employers!',
      },
      {
        de: 'Am Anfang deiner Ausbildung gibt es eine Schnupper-Zeit namens Probezeit (1 bis 4 Monate): In dieser Zeit dürfen sowohl du als auch der Betrieb sofort ohne Grund schriftlich sagen „Das passt leider nicht“. Aber SOBALD die Probezeit vorbei ist, hast du als Azubi einen riesigen Schutzschild: Der Betrieb darf dich nicht einfach so kündigen – nur noch bei wirklich schlimmen Verstößen (z. B. Diebstahl)!',
        en: 'Every apprenticeship begins with a 1–4 month probation period where either side can end it on paper without reason. Once probation finishes, apprentices gain a huge protective shield: employers can no longer fire you ordinarily—only for serious misconduct!',
      },
      {
        de: 'Außerdem passen Gesetze auf deine Gesundheit auf: Du darfst nicht endlos ohne Pause schuften (ab 6 Stunden mindestens 30 Minuten Pause, 11 Stunden Schlaf-/Ruhezeit zwischen zwei Tagen!), du hast Anspruch auf bezahlten Urlaub – und in Firmen ab 5 Mitarbeitern passt der gewählte Betriebsrat mit auf, dass alles gerecht bleibt!',
        en: 'Laws also guard your health: mandatory breaks (30 min after 6 hours), 11 hours of daily rest, paid vacation, and in companies with 5+ staff an elected Works Council protects employee rights!',
      },
    ],
    howItWorksSteps: [
      { de: 'BBiG-Pflichten: Betrieb muss ausbilden, Werkzeug stellen, Berufsschule freigeben & Vergütung zahlen; Azubi lernt & führt Berichtsheft.', en: 'BBiG: employer trains, provides tools, pays salary; apprentice learns diligently and keeps logs.' },
      { de: 'Probezeit (1–4 Monate): Beide Seiten fristlos & ohne Grund (schriftlich!). Danach: Betrieb nur noch aus wichtigem Grund!', en: 'Probation (1–4 mos): instant written exit either way. Afterward: employer needs serious cause only!' },
      { de: 'Arbeitszeitgesetz: max. 8 h/Tag (Ausnahme 10 h mit Ausgleich), 30 Min. Pause > 6 h, 11 h Ruhezeit.', en: 'Working Hours Act: max 8 h/day, 30 min break > 6 h, 11 h unbroken rest.' },
      { de: 'Betriebsrat (ab 5 AN) hat starke Mitbestimmung – vor JEDER Kündigung muss er angehört werden (§ 102 BetrVG)!', en: 'Works Council (5+ staff) has co-determination and MUST be consulted before every dismissal!' },
    ],
    ahaMoment: {
      de: 'In der Probezeit (1–4 Monate) schnuppern beide Seiten frei – danach schützt das BBiG dich als Azubi wie ein starker Ritterschild!',
      en: 'Probation (1–4 months) lets both sides test the fit—afterward, BBiG protects apprentices like a knight’s shield!',
    },
  },

  les_s3_social_insurance_legal: {
    simpleStory: [
      {
        de: 'Stell dir ein großes Dorf vor, in dem jeder Einwohner jeden Monat ein paar Goldmünzen in eine gemeinsame Dorf-Schatzkiste wirft. Wenn plötzlich jemand krank wird, alt ist, seinen Job verliert oder Pflege braucht, zahlt die ganze Dorfgemeinschaft aus dieser Kiste zusammen, damit niemand allein dasteht! Genau dieses faire „Alle helfen einander“-Prinzip heißt in Deutschland Sozialversicherung (Solidaritätsprinzip).',
        en: 'Imagine a village where everyone puts a few coins into a shared chest every month. Whenever someone gets sick, grows old, loses a job, or needs care, the whole village helps from that chest! That is Germany’s Social Security Solidarity Principle.',
      },
      {
        de: 'Die große Dorf-Kiste hat genau 5 Fächer (die 5 Säulen): (1) Krankenversicherung, (2) Rentenversicherung, (3) Arbeitslosenversicherung, (4) Pflegeversicherung und (5) Unfallversicherung. Das Super-Tolle: Bei vier Fächern teilst du dir den Beitrag 50:50 mit deinem Chef – und das fünfte Fach (Unfallversicherung bei Arbeits- und Wegeunfällen!) zahlt dein Chef zu 100 % ganz allein!',
        en: 'The chest has 5 compartments (pillars): Health, Pension, Unemployment, Long-Term Care, and Accident Insurance. You split 4 of them 50/50 with your employer—and your employer pays 100% of Accident Insurance alone!',
      },
      {
        de: 'Und warum kommt auf deinem Bankkonto am Monatsende weniger an (Netto) als im Vertrag steht (Brutto)? Weil genau diese Sozial-Fächer plus Steuern vorher automatisch abgezogen werden! Und bei Firmen-Formen (GbR vs. GmbH) geht es um eine einfache Frage: Haftest du bei Pleite mit deinem privaten Sparschwein (OHG/GbR) oder nur mit dem Firmen-Konto (GmbH ab 25.000 €)?',
        en: 'Gross pay minus taxes and those social pillars equals Net pay in your bank! And business forms (GbR/OHG vs. GmbH) simply answer: if the company goes broke, do you risk your personal piggy bank or only the company’s capital?',
      },
    ],
    howItWorksSteps: [
      { de: 'Brutto (Vertragsgehalt) − Steuern − Arbeitnehmer-Sozialabgaben = Netto (was wirklich aufs Konto kommt).', en: 'Gross Pay − Taxes − Employee Social Security = Net Pay arriving in your bank.' },
      { de: '5 Säulen merken: KV (krank), RV (alt), AV (Job weg), PV (Pflege), UV (Arbeits-/Wegeunfall = 100 % Chef!).', en: '5 Pillars: Health, Pension, Unemployment, Care, and Accident (100% employer-funded!).' },
      { de: 'Personengesellschaft (GbR, OHG) = volle Privathaftung; Kapitalgesellschaft (GmbH, UG, AG) = beschränkte Haftung.', en: 'Partnerships (GbR, OHG) = personal liability; Corporations (GmbH, UG, AG) = limited liability.' },
    ],
    ahaMoment: {
      de: 'Fünf Schutz-Säulen fangen dich im Leben auf: Vier teilst du fair mit dem Chef, und die Unfallversicherung zahlt der Chef ganz allein!',
      en: 'Five safety pillars catch you in life: four split fairly with your employer, and Accident Insurance is paid 100% by the employer!',
    },
  },

  les_s3_capstone_project: {
    simpleStory: [
      {
        de: 'Stell dir vor, du hast jahrelang gelernt, wie man kocht – und am Ende darfst du in der großen Abschlussprüfung dein EIGENES 3-Gänge-Meistermenü planen, kochen, aufschreiben und der Jury präsentieren! Genau das ist das 40-Stunden-IHK-Abschlussprojekt – und es zählt gigantische 50 % deiner ganzen Abschlussnote!',
        en: 'Your 40-hour IHK Capstone Project is your signature master dish: plan a real IT solution, compare options, build and test it, document why you chose it, and present it—worth a massive 50% of your entire final grade!',
      },
      {
        de: 'Der wichtigste Geheimtipp, den viele nicht wissen: Die IHK-Prüfer wollen KEINE langweilige Klick-Anleitung („Dann habe ich auf Weiter geklickt“)! Sie wollen sehen, dass du wie ein echter IT-Profi DENKEN und ENTSCHEIDEN kannst: Was war das Problem? Welche 2–3 Lösungen hast du verglichen? Warum war deine Lösung technisch UND finanziell die beste? Hast du an Sicherheit und Tests gedacht?',
        en: 'Big secret: examiners do NOT want a boring click-by-click manual! They want to see real engineering judgment: What was the problem? Which 2–3 solutions did you compare? Why was yours best technically and financially? Did you test and secure it?',
      },
      {
        de: 'Am Ende erzählst du in 15 lockeren Minuten deine Projekt-Geschichte und beantwortest 15 Minuten lang interessierte Fragen – und da du dein Projekt selbst gebaut hast, bist DU der Experte im Raum!',
        en: 'At the end, you share your story in 15 clear minutes and answer 15 minutes of questions—and because you built it, YOU are the expert in the room!',
      },
    ],
    howItWorksSteps: [
      { de: 'Projektantrag: Klares Problem + echte Auswahl zwischen Alternativen + realistische 40-Stunden-Aufteilung (inkl. 6–8 h Doku!).', en: 'Proposal: clear problem + real alternative comparison + realistic 40-hour budget (including 6–8 h docs!).' },
      { de: 'Dokumentation: Ist-Analyse → Soll-Konzept → Nutzwertanalyse & Kosten → Architektur & Security → Testprotokoll → Soll/Ist-Fazit.', en: 'Docs: As-Is → Target → Scoring & ROI → Architecture & Security → Test log → Planned vs. Actual review.' },
      { de: 'Präsentation (15 Min.): Ruhig, frei sprechen, klare Diagramme statt Textwände, vorher 3× mit Stoppuhr üben.', en: 'Presentation (15 min): clear diagrams over text walls, rehearse 3× with a timer.' },
      { de: 'Fachgespräch (15 Min.): Direkt antworten, mit Fachbegriffen begründen, ehrlich bleiben statt raten!', en: 'Technical Q&A (15 min): answer clearly, justify with technical terms, never bluff!' },
    ],
    ahaMoment: {
      de: 'Dein Abschlussprojekt ist deine halbe Note (50 %): Nicht Klicks aufzählen, sondern kluge Entscheidungen, Kosten, Sicherheit und Tests überzeugend zeigen!',
      en: 'Your capstone is half your final grade (50%): skip click-by-click logs and showcase smart decisions, ROI, security, and testing!',
    },
  },

  les_s3_learning_psychology: {
    simpleStory: [
      {
        de: 'Stell dir vor, du willst Fahrradfahren lernen – aber statt aufs Rad zu steigen, liest du 10 Stunden lang ein Buch übers Fahrradfahren und malst jede Seite neon-gelb mit Textmarker an! Fällst du beim ersten echten Aufsteigen trotzdem um? Ja klar! Genau so funktioniert dein Gehirn beim Lernen!',
        en: 'Imagine trying to learn to ride a bike by reading a book for 10 hours and highlighting every page yellow—you would still wobble the second you get on! Your brain works the exact same way!',
      },
      {
        de: 'Passives Durchlesen täuscht deinem Gehirn nur vor „Kenn ich schon!“ (Lern-Illusion). Wirklich stark wird dein Gedächtnis erst durch zwei echte Superkräfte: Superkraft 1 (Active Recall) = Buch zuklappen und dich SELBST fragen oder es laut jemandem in eigenen Worten erklären (Feynman-Technik)! Jedes Mal, wenn dein Gehirn aktiv nach der Antwort gräbt, wird der Trampelpfad im Kopf zu einer breiten Autobahn!',
        en: 'Passive re-reading tricks your brain into thinking "I know this!" Real memory grows via Active Recall (closing the book and testing yourself or explaining aloud!)—every active retrieval widens the memory highway!',
      },
      {
        de: 'Superkraft 2 (Spaced Repetition) = lieber 4-mal 20 Minuten über zwei Wochen verteilt lernen als einmal 5 Stunden am Stück vor der Prüfung! Und nachts im Schlaf speichert dein Gehirn das Gelernte wie ein fleißiger Bibliothekar dauerhaft ab – Schlaf ist also heimliche Lernzeit!',
        en: 'Superpower 2 (Spaced Repetition): four short 20-minute sessions spread over two weeks crush one 5-hour cramming marathon—and sleep literally locks memories into permanent storage!',
      },
    ],
    howItWorksSteps: [
      { de: 'Active Recall: Buch zu, Fragen lösen, laut erklären (Feynman) – schlägt Markieren um Welten!', en: 'Active Recall: close the book, quiz yourself, explain aloud—crushes highlighting!' },
      { de: 'Spaced Repetition: Kurz vor dem Vergessen wiederholen (Tag 1 → Tag 3 → Tag 7 → Tag 21).', en: 'Spaced Repetition: review right before forgetting (Day 1 → 3 → 7 → 21).' },
      { de: 'Pomodoro (25 Min. Fokus + 5 Min. echte Pause ohne Handy) hält deinen Kopf frisch und konzentriert.', en: 'Pomodoro (25 min focus + 5 min phone-free break) keeps focus sharp.' },
      { de: '7–8 Stunden Schlaf sind Pflicht: Im Schlaf wandert dein Wissen ins Langzeitgedächtnis!', en: '7–8 hours of sleep are non-negotiable: sleep transfers learning into long-term memory!' },
    ],
    ahaMoment: {
      de: 'Dein Gehirn ist ein Muskel: Durch Lesen wird er nicht stark – sondern durch aktives Abfragen, kleine Abstände und guten Schlaf!',
      en: 'Your brain is a muscle: passive reading won’t train it—active testing, spaced reviews, and solid sleep will!',
    },
  },

  les_s3_exam_anxiety_blackout: {
    simpleStory: [
      {
        de: 'Stell dir vor, im Prüfungsraum rasen plötzlich deine Gedanken, dein Herz klopft und dein Kopf fühlt sich komplett leer an – ein Blackout! Die wichtigste Wahrheit zuerst: Dein ganzes Wissen ist NICHT weg! Es sitzt nur kurz hinter einer geschlossenen Tür, weil dein innerer Alarm-Knopf (die Amygdala) aus Versehen „Hilfe, ein Säbelzahntiger!“ gedrückt hat.',
        en: 'Ever feel your heart race and your mind go blank in an exam? First truth: your knowledge is NOT gone! Your brain’s built-in smoke alarm (the Amygdala) just accidentally shouted "Tiger!" and briefly closed the thinking door.',
      },
      {
        de: 'Gegen einen körperlichen Fehlalarm hilft kein Schimpfen („Denk jetzt nach!“), sondern ein 30-Sekunden-Körper-Hack: Der „Physiologische Seufzer“! Zweimal kurz durch die Nase einatmen, und dann ganz langsam und doppelt so lang (6–8 Sekunden) durch den Mund ausatmen. Schon nach 3 Atemzügen merkt dein Körper „Oh, gar kein Tiger da!“, dein Puls sinkt und die Wissens-Tür springt wieder auf!',
        en: 'You beat a body alarm with a 30-second body hack—the Physiological Sigh: two short inhales through your nose, then one long slow exhale for 6–8 seconds. After 3 breaths, your pulse drops and the thinking door swings wide open!',
      },
      {
        de: 'Und gegen Zeitdruck hilft der geniale 3-Runden-Plan: In Runde 1 sammelst du blitzschnell alle leichten Punkte (das gibt sofort Sicherheit!), in Runde 2 löst du die Rechenaufgaben sauber mit Rechenweg (für Teilpunkte!), und erst in Runde 3 knackst du entspannt die harten Nüsse!',
        en: 'And beat time pressure with the 3-Pass Plan: Pass 1 grabs easy wins (instant confidence!), Pass 2 solves calculation problems with step-by-step partial credit, and Pass 3 calmly tackles the hardest questions!',
      },
    ],
    howItWorksSteps: [
      { de: 'Bei Blackout: Stift kurz hinlegen, 3× tief doppelt einatmen & doppelt so lang langsam ausatmen!', en: 'Blackout reset: set pen down, do 3 double-inhale / long-exhale breaths!' },
      { de: 'Pass 1 (Min. 0–35): Alle sicheren Fragen sofort lösen – baut Ruhe auf und sichert über die Hälfte der Punkte.', en: 'Pass 1 (0–35 min): bank all confident answers first for calm momentum.' },
      { de: 'Pass 2 (Min. 35–75): Rechenaufgaben & SQL sauber mit Formel + Zwischenschritten (Teilpunkte retten!).', en: 'Pass 2 (35–75 min): write formulas and workings for full & partial credit.' },
      { de: 'Pass 3 (Min. 75–90): Schwere Fragen per Ausschlussverfahren lösen + Einheiten & leere Felder prüfen.', en: 'Pass 3 (75–90 min): solve tough items by elimination and double-check units.' },
    ],
    ahaMoment: {
      de: 'Ein Blackout ist nur ein Fehlalarm: 3× lang ausatmen öffnet deinen Kopf wieder – und 3 Prüfungs-Runden sichern dir entspannt jeden Punkt!',
      en: 'A blackout is just a false alarm: 3 long exhales reopen your mind, and 3 exam passes smoothly collect every point!',
    },
  },

  les_exp_licenses_it_law: {
    simpleStory: [
      {
        de: 'Stell dir vor, du erfindest ein cooles Brettspiel und schreibst die Regeln auf. Ab der Sekunde gehört dir das Urheberrecht – niemand darf es einfach kopieren und als seines verkaufen! Wenn du anderen erlaubst es zu nutzen, gibst du ihnen eine „Lizenz“ (einen Erlaubnisschein mit Bedingungen).',
        en: 'If you invent a board game, copyright is automatically yours—nobody may copy it without permission! Giving someone permission with rules is called a License.',
      },
      {
        de: 'Bei kostenloser „Open-Source“-Software gibt es zwei große Familien von Erlaubnisscheinen: Die super lockere Familie (MIT, Apache 2.0) sagt: „Nimm meinen Code, bau ihn sogar in dein eigenes Kauf-Programm ein – nenne nur fair meinen Namen!“ Die „Teilen-bleibt-Pflicht“-Familie (GPL / Copyleft) sagt dagegen: „Wenn du mein Spiel erweiterst und weitergibst, musst du deine Erweiterung auch wieder für alle offen teilen!“',
        en: 'Open-Source licenses split into two families: Permissive (MIT, Apache 2.0) says "reuse freely even in commercial apps, just credit me!"; Copyleft (GPL) says "if you improve and distribute it, you must share your improvements openly too!"',
      },
      {
        de: 'Und bei gekaufter Firmen-Software (wie Microsoft Windows Server) zählt man genau die richtigen Eintrittskarten (CALs): Nutzt 1 Mitarbeiter Handy, Laptop UND PC, ist 1 „User-CAL“ (Personen-Ticket) am günstigsten. Teilen sich dagegen 3 Schichtarbeiter nacheinander denselben PC, ist 1 „Device-CAL“ (Geräte-Ticket) dreimal billiger!',
        en: 'For commercial servers, pick the smarter ticket (CAL): 1 worker with 3 devices → 1 User CAL; 3 shift workers sharing 1 PC → 1 Device CAL!',
      },
    ],
    howItWorksSteps: [
      { de: 'Urheberrecht entsteht automatisch beim Schreiben von Code – Lizenzen regeln, was andere damit tun dürfen.', en: 'Copyright arises automatically; licenses specify what others are allowed to do.' },
      { de: 'MIT / Apache 2.0 = permissiv (auch proprietär nutzbar); GPL / AGPL = Copyleft (Weitergabe bleibt offen!).', en: 'MIT/Apache = permissive; GPL/AGPL = copyleft (distributed derivatives stay open!).' },
      { de: 'User-CAL = pro Mensch (gut bei vielen Geräten); Device-CAL = pro PC (gut im Schichtbetrieb!).', en: 'User CAL = per human (multi-device); Device CAL = per PC (shift work!).' },
      { de: 'Software Asset Management (SAM) verhindert teure Strafen bei Hersteller-Prüfungen.', en: 'Software Asset Management (SAM) prevents costly audit penalties.' },
    ],
    ahaMoment: {
      de: 'Open Source hat trotzdem Spielregeln (MIT = locker, GPL = Teilen bleibt Pflicht) – und User- vs. Device-CAL spart Firmen tausende Euro!',
      en: 'Open Source still has rules (MIT = flexible, GPL = share-alike), and picking User vs. Device CALs saves companies thousands!',
    },
  },

  les_exp_it_economics_kpi: {
    simpleStory: [
      {
        de: 'Stell dir vor, du überlegst dir, für 600 € einen eigenen kleinen Eis-Automaten zu kaufen. Jeden Monat spart er dir 100 € gegenüber der Eisdiele. Wann hast du dein Geld wieder drin? Richtig: Nach genau 6 Monaten (600 € ÷ 100 €)! Genau diese super einfache „Wann lohnt es sich?“-Rechnung heißt Amortisationsdauer!',
        en: 'Suppose you buy a €600 ice-cream machine that saves €100 every month. When does it pay for itself? After 6 months (€600 ÷ €100)! That simple "when do I break even?" math is Payback Period!',
      },
      {
        de: 'Und was bedeuten die berühmten „Neunen“ bei der Server-Verfügbarkeit (99 % vs. 99,9 % vs. 99,99 %)? Ein Jahr hat 8.760 Stunden: Bei 99 % darf ein Server fast 3,6 Tage im Jahr ausfallen; bei 99,9 % nur noch knapp 9 Stunden; und bei 99,99 % weniger als 1 Stunde im ganzen Jahr!',
        en: 'And what do the "Nines" of uptime mean? Out of 8,760 hours a year, 99% allows 3.6 days of downtime, 99.9% allows ~8.8 hours, and 99.99% allows less than 1 hour all year!',
      },
      {
        de: 'Der coolste Mathe-Trick im Rechenzentrum: Hängst du zwei Teile hintereinander (Reihe), wird es wackeliger (0,99 × 0,99 = 98 %). Stellst du sie dagegen doppelt nebeneinander (Parallel / Redundant), wird aus zweimal 99 % plötzlich gigantische 99,99 % Sicherheit!',
        en: 'Coolest data-center math trick: putting parts in series makes uptime weaker (99% × 99% = 98%), while putting two 99% parts in parallel boosts uptime to 99.99%!',
      },
    ],
    howItWorksSteps: [
      { de: 'Amortisation = Kaufpreis geteilt durch jährliche Ersparnis (wie viele Jahre bis es sich gelohnt hat?).', en: 'Payback = Investment ÷ Annual Net Savings.' },
      { de: 'ROI = (Gewinn / Einsatz) × 100 %; TCO zählt ALLE Kosten (Kauf + Strom + Wartung + Lizenzen!).', en: 'ROI = (Net Benefit ÷ Cost) × 100%; TCO counts ALL costs including power and support!' },
      { de: 'Verfügbarkeit = MTBF (Laufzeit bis Ausfall) ÷ (MTBF + MTTR Reparaturzeit).', en: 'Availability = MTBF ÷ (MTBF + MTTR).' },
      { de: 'Reihe macht anfälliger (A1 · A2), Parallele Redundanz macht bombenfest: 1 − (1−A1)·(1−A2)!', en: 'Series reduces reliability (A1 × A2); Parallel redundancy rockets it up: 1 − (1−A1)(1−A2)!' },
    ],
    ahaMoment: {
      de: 'Amortisation fragt „Wann hab ich mein Geld zurück?“, TCO zählt versteckte Stromkosten mit, und doppelte Geräte (parallel) machen 99 % zu 99,99 %!',
      en: 'Payback asks "when do I earn my money back?", TCO counts hidden running costs, and parallel backup gear turns 99% into 99.99%!',
    },
  },

  les_exp_umschulung_rhetoric: {
    simpleStory: [
      {
        de: 'Stell dir deine FISI-Ausbildung oder Umschulung wie eine spannende Schatzkarte mit 12 Etappen vor – das sind die 12 Lernfelder (LF1 bis LF12a)! Die ersten 6 Etappen sind dein festes Fundament (Hardware, Strom, Netzwerke, Datenschutz, BWL) und werden in Prüfung Teil 1 (AP1 = 20 % deiner Note) abgefragt.',
        en: 'Think of your FISI journey as a 12-stage treasure map (Lernfelder LF1–LF12a)! The first 6 stages build your solid IT foundation and count for Part 1 (AP1 = 20% of your final grade).',
      },
      {
        de: 'Danach geht es auf den großen Berg (AP2 = 80 % deiner Note): Drei schriftliche Prüfungen (zusammen 30 %) und dein großes Praxis-Abschlussprojekt mit Doku, Vortrag und Gespräch (50 %!). Wenn du diese Karte einmal kennst, weißt du immer genau, wo du stehst und worauf es ankommt!',
        en: 'Next comes Part 2 (AP2 = 80%): three written exams (30% total) plus your real-world capstone project, documentation, talk, and Q&A (50%!). Knowing the map removes all mystery!',
      },
      {
        de: 'Und im mündlichen Fachgespräch brauchst du überhaupt keine Angst vor großen Reden: Antworte einfach nach der 3-Schritte-Regel – (1) klare kurze Antwort, (2) warum technisch so, (3) Beispiel aus deinem Projekt! Schau alle Prüfer freundlich an, sprich ruhig – und wenn du mal etwas nicht weißt, sag offen, wie du es als Profi nachschlagen würdest!',
        en: 'For the oral defense, use the simple 3-step formula: (1) clear direct answer, (2) short technical reason, (3) link back to your project! Smile, look at all examiners, and stay calm!',
      },
    ],
    howItWorksSteps: [
      { de: 'AP1 (LF1–LF6) = 20 % der Gesamtnote (zählt direkt mit!).', en: 'AP1 (LF1–LF6) = 20% of your final grade (counts directly!).' },
      { de: 'AP2 schriftlich = FISI Teil 1 (10 %) + FISI Teil 2 (10 %) + WiSo (10 %) = 30 %.', en: 'AP2 written = 10% + 10% + 10% WiSo = 30%.' },
      { de: 'AP2 Projekt = Dokumentation (25 %) + Präsentation & Fachgespräch (25 %) = 50 %!', en: 'AP2 Capstone = Documentation (25%) + Presentation & Q&A (25%) = 50%!' },
      { de: 'Rhetorik-Formel: Kurz antworten → Fachbegriff erklären → Bezug zum Projekt → freundlich Blickkontakt halten.', en: 'Rhetoric formula: answer directly → explain technically → link to your project → calm eye contact.' },
    ],
    ahaMoment: {
      de: 'Mit der 12-Lernfelder-Karte hast du den vollen Überblick (20 % AP1 + 30 % Klausuren + 50 % Projekt) – und Klarheit schlägt im Gespräch immer Tempo!',
      en: 'With the 12-Lernfeld map (20% AP1 + 30% written + 50% project) you always know where you stand—and clarity always beats speed in Q&A!',
    },
  },
};
