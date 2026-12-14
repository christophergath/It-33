import type { TextbookExpansion } from './textbookTypes';

export const TEXTBOOK_STAGE_3: Record<string, TextbookExpansion> = {
  les_m8_cpm_wiso: {
    extraReadingSections: [
      {
        heading: {
          de: 'Netzplantechnik nach DIN 69900: Vorwärtsrechnung, Rückwärtsrechnung & Pufferzeiten',
          en: 'CPM Network Analysis (DIN 69900): Forward Pass, Backward Pass & Float Calculations',
        },
        paragraphs: [
          {
            de: 'Die Netzplantechnik (Critical Path Method, CPM) ist ein absoluter Klassiker in IHK-AP2- und WiSo-Prüfungen. Jeder Vorgangsknoten besitzt sechs Zeitfelder: Dauer (D), Frühester Anfang (FAZ), Frühestes Ende (FEZ), Spätester Anfang (SAZ), Spätestes Ende (SEZ) sowie Gesamtpuffer (GP) und Freier Puffer (FP). Die Berechnung folgt zwei mechanischen Durchläufen:',
            en: 'Critical Path Method (CPM) is a staple of German IT exams. Each activity node holds Duration (D), Earliest Start/Finish (FAZ/FEZ), Latest Start/Finish (SAZ/SEZ), Total Float (GP), and Free Float (FP), solved in two exact passes:',
          },
          {
            de: 'In der Vorwärtsrechnung (von links nach rechts) gilt FEZ = FAZ + D; treffen mehrere Vorgänger zusammen, gilt das MAXIMUM der Vorgänger-FEZ (erst wenn ALLE Vorgänger fertig sind, darf der Nachfolger starten!). In der Rückwärtsrechnung (von rechts nach links, beginnend mit SEZ = FEZ des Endknotens) gilt SAZ = SEZ − D; zweigen mehrere Nachfolger ab, gilt das MINIMUM der Nachfolger-SAZ. Alle Vorgänge mit Gesamtpuffer GP = 0 bilden den Kritischen Pfad — jede Verzögerung hier verschiebt sofort den gesamten Projektendtermin!',
            en: 'Forward Pass computes FEZ = FAZ + D (taking the MAX of all predecessors at merge points). Backward Pass computes SAZ = SEZ − D (taking the MIN of all successors at branch points). Every node with Total Float GP = 0 lies on the Critical Path — any delay directly pushes back the project deadline.',
          },
        ],
        formulaOrCommand:
          'Vorwärtsrechnung:  FEZ = FAZ + D     |  FAZ(Nachfolger) = MAX(FEZ aller Vorgänger)\nRückwärtsrechnung: SAZ = SEZ − D     |  SEZ(Vorgänger)  = MIN(SAZ aller Nachfolger)\nGesamtpuffer:      GP  = SAZ − FAZ = SEZ − FEZ   (Kritischer Pfad: GP == 0!)\nFreier Puffer:     FP  = MIN(FAZ aller Nachfolger) − FEZ',
        comparisonTable: {
          caption: {
            de: 'Klassisches Projektmanagement (Wasserfall) vs. Agil (Scrum)',
            en: 'Waterfall vs. Agile (Scrum) Project Management',
          },
          headers: [
            { de: 'Merkmal', en: 'Dimension' },
            { de: 'Klassisch (Wasserfall / V-Modell)', en: 'Waterfall / V-Model' },
            { de: 'Agil (Scrum)', en: 'Agile (Scrum)' },
          ],
          rows: [
            [{ de: 'Anforderungen', en: 'Requirements' }, { de: 'Zu Beginn vollständig im Lasten-/Pflichtenheft fixiert', en: 'Fixed upfront in formal specifications' }, { de: 'Dynamisch priorisiertes Product Backlog (User Stories)', en: 'Evolving prioritized Product Backlog' }],
            [{ de: 'Rollen', en: 'Roles' }, { de: 'Projektleiter, Auftraggeber, Fachabteilung', en: 'Project Manager, Sponsor, Team' }, { de: 'Product Owner (WAS), Scrum Master (Prozess), Developers (WIE)', en: 'Product Owner, Scrum Master, Developers' }],
            [{ de: 'Rhythmus & Lieferungen', en: 'Cadence' }, { de: 'Phasen + Meilensteine, Auslieferung meist am Ende', en: 'Sequential phases + milestones' }, { de: 'Timeboxed Sprints (1–4 Wochen) → lauffähiges Increment', en: '1–4 week Sprints delivering working Increments' }],
            [{ de: 'Idealer Einsatz', en: 'Best Fit' }, { de: 'Stabile Infrastrukturprojekte (RZ-Umzug, Verkabelung)', en: 'Predictable infrastructure builds' }, { de: 'Softwareentwicklung mit sich ändernden Anforderungen', en: 'Evolving software products' }],
          ],
        },
      },
      {
        heading: {
          de: 'Magisches Dreieck, SMART-Ziele & Projektstrukturplan (PSP)',
          en: 'Project Management Triangle, SMART Goals & Work Breakdown Structure',
        },
        paragraphs: [
          {
            de: 'Jedes Projekt bewegt sich im Spannungsfeld des Magischen Dreiecks aus Leistung/Qualität (Scope), Termin/Zeit und Kosten/Ressourcen: Wer den Termin verkürzt, muss entweder Budget erhöhen oder den Funktionsumfang straffen. Projektziele formuliert man SMART (Spezifisch, Messbar, Attraktiv/Akzeptiert, Realistisch, Terminiert) und zerlegt sie im Projektstrukturplan (PSP) hierarchisch in planbare Arbeitspakete.',
            en: 'Every project balances Scope/Quality, Time, and Cost (Iron Triangle). Formulate objectives using SMART criteria and decompose deliverables into manageable Work Packages inside a Work Breakdown Structure (PSP).',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Netzplantechnik (DIN 69900) & Kritischer Pfad', en: 'Critical Path Method (CPM)' },
        url: 'https://de.wikipedia.org/wiki/Netzplantechnik',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Scrum — Rollen, Artefakte & Events', en: 'Scrum Framework' },
        url: 'https://de.wikipedia.org/wiki/Scrum',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_s3_itil_monitoring: {
    extraReadingSections: [
      {
        heading: {
          de: 'ITIL 4 Praktiken: Incident vs. Problem vs. Change Enablement & Service Desk',
          en: 'ITIL 4 Practices: Incident vs. Problem vs. Change Enablement',
        },
        paragraphs: [
          {
            de: 'ITIL 4 (Information Technology Infrastructure Library) ist der weltweite Best-Practice-Rahmen für IT-Service-Management (ITSM). In IHK-Prüfungen muss die Abgrenzung der drei Kernpraktiken absolut sitzen: (1) Incident Management stellt bei einer Störung (z. B. Mailserver hängt, Drucker druckt nicht) so SCHNELL wie möglich den normalen Servicebetrieb wieder her — notfalls über einen Workaround (Priorität aus Auswirkung × Dringlichkeit). (2) Problem Management sucht dagegen in Ruhe nach der tieferen Grundursache (Root Cause Analysis) wiederkehrender Incidents, dokumentiert bekannte Fehler in der Known Error Database (KEDB) und stößt nachhaltige Beseitigung an.',
            en: 'ITIL 4 cleanly separates core practices: Incident Management restores service as quickly as possible (even via a workaround; Priority = Impact × Urgency). Problem Management investigates underlying Root Causes of recurring incidents and maintains the Known Error Database (KEDB).',
          },
          {
            de: 'Änderungen an produktiven Systemen (Firewall-Regeln, Kernel-Updates, Migrationen) steuert Change Enablement über drei Kategorien: Standard-Changes (risikoarm, vorab genehmigt, z. B. Passwort-Reset oder neuer Monitor), Normale Changes (erfordern Risikoanalyse, Backout-/Rollback-Plan und Freigabe durch das Change Advisory Board CAB) und Notfall-Changes (Emergency Change — z. B. Zero-Day-Sicherheitslücke sofort patchen über das beschleunigte ECAB, Dokumentation direkt im Anschluss).',
            en: 'Change Enablement categorizes production changes into Standard (low-risk pre-approved), Normal (assessed with rollback plan and CAB approval), and Emergency Changes (urgent security/outage fixes via ECAB).',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'IT-Monitoring-Architektur: SNMP, Agents, Prometheus & Logs',
            en: 'IT Monitoring Protocols & Observability Stack',
          },
          headers: [
            { de: 'Verfahren / Tool', en: 'Method / Tool' },
            { de: 'Protokoll / Prinzip', en: 'Protocol / Model' },
            { de: 'Stärke & Sicherheits-Hinweis', en: 'Strength & Security Note' },
          ],
          rows: [
            [{ de: 'SNMP v3 (vs. v1/v2c)', en: 'SNMP v3' }, { de: 'UDP 161 (Polling) / 162 (Traps) · OIDs/MIBs', en: 'UDP 161 Poll / 162 Trap' }, { de: 'Netzwerkgeräte (Switches, USV, Drucker) — produktiv NUR SNMPv3 (Auth+Verschlüsselung, nie Klartext-Community „public“!)', en: 'Switches/UPS/Printers — always use SNMPv3 authPriv, never v1/v2c "public"' }],
            [{ de: 'Checkmk / Zabbix / Icinga', en: 'Checkmk / Zabbix' }, { de: 'Agentenbasiert + SNMP + aktive Service-Checks', en: 'Agents + SNMP + active checks' }, { de: 'Klassisches Infrastruktur-Monitoring mit Schwellwerten (Warn/Crit) & Eskalation', en: 'Full-stack infrastructure thresholds & alerting' }],
            [{ de: 'Prometheus + Grafana', en: 'Prometheus + Grafana' }, { de: 'Pull-Metriken (Time-Series) + Dashboards', en: 'Pull time-series + dashboards' }, { de: 'Cloud-Native, Container/Kubernetes, hochauflösende Metrik-Graphen', en: 'Cloud-native & Kubernetes observability' }],
            [{ de: 'Syslog / SIEM (Graylog, ELK)', en: 'Syslog / SIEM' }, { de: 'Zentrale Log-Sammlung (UDP/TCP 514 / TLS 6514)', en: 'Centralized logs (514 / TLS 6514)' }, { de: 'Korrelation von Sicherheitsereignissen & manipulationssichere Audit-Trails', en: 'Security correlation & tamper-evident trails' }],
          ],
        },
      },
      {
        heading: {
          de: 'Vertrags-Dreieck (SLA, OLA, UC) & Support-Level (1st / 2nd / 3rd Level)',
          en: 'Agreement Hierarchy (SLA, OLA, UC) & Support Tiers',
        },
        paragraphs: [
          {
            de: 'Ein extern versprochenes SLA (Service Level Agreement mit dem Kunden) lässt sich nur einhalten, wenn es intern durch OLAs (Operational Level Agreements zwischen eigenen Teams, z. B. Service Desk ↔ Netzwerkteam) und extern gegenüber Zulieferern durch UCs (Underpinning Contracts, z. B. Internet-Carrier oder Hardware-Hersteller mit 4h-Austausch) abgesichert ist. Im Support gilt das Single-Point-of-Contact-Prinzip (SPOC): Der 1st-Level-Service-Desk nimmt alle Tickets an, löst Standardfälle direkt und eskaliert komplexe Fälle geordnet an 2nd-Level (Fachadmins) oder 3rd-Level (Hersteller/Entwickler).',
            en: 'External SLAs rely on internal OLAs (between internal teams) and external Underpinning Contracts (UCs with carriers/vendors). A Single Point of Contact (1st-Level Service Desk) triages tickets before escalating to 2nd-Level specialists or 3rd-Level vendors.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'ITIL (IT Infrastructure Library) — Prozesse & Praktiken', en: 'ITIL Overview' },
        url: 'https://de.wikipedia.org/wiki/ITIL',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Simple Network Management Protocol (SNMP v1/v2c/v3)', en: 'SNMP Protocol' },
        url: 'https://de.wikipedia.org/wiki/Simple_Network_Management_Protocol',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_s3_labor_law_bbig: {
    extraReadingSections: [
      {
        heading: {
          de: 'Berufsbildungsgesetz (BBiG): Pflichten, Probezeit (§ 20) & Kündigung (§ 22)',
          en: 'Vocational Training Act (BBiG): Duties, Probation (§ 20) & Termination (§ 22)',
        },
        paragraphs: [
          {
            de: 'Das Berufsbildungsgesetz (BBiG) regelt die duale Berufsausbildung in Deutschland verbindlich. Beide Seiten haben gesetzliche Hauptpflichten: Der Ausbildende (§ 14 BBiG) muss fachlich planmäßig ausbilden, Ausbildungsmittel (Werkzeuge, Fachliteratur) kostenlos stellen, zum Berufsschulbesuch freistellen, eine angemessene, jährlich steigende Ausbildungsvergütung zahlen (§ 17 BBiG, inkl. gesetzlicher Mindestausbildungsvergütung) und am Ende ein qualifiziertes Zeugnis ausstellen. Der Auszubildende (§ 13 BBiG) hat Lernpflicht, Weisungsgebundenheit im Rahmen der Ausbildung, Berufsschulpflicht, Sorgfalts- und Verschwiegenheitspflicht sowie die Pflicht zum Führen des Ausbildungsnachweises (Berichtsheft — Zulassungsvoraussetzung zur Prüfung!).',
            en: 'Germany’s BBiG governs dual apprenticeships: employers (§ 14) must train systematically, supply tools free of charge, grant vocational school release, and pay annually rising remuneration (§ 17); apprentices (§ 13) must learn diligently, attend school, maintain confidentiality, and keep training logs (Berichtsheft).',
          },
          {
            de: 'Besonders prüfungsrelevant ist die Kündigung (§ 20 & § 22 BBiG): Die Probezeit beträgt zwingend mindestens 1 und höchstens 4 Monate — während der Probezeit können beide Seiten jederzeit fristlos und ohne Angabe von Gründen (zwingend schriftlich auf Papier, § 623 BGB — keine E-Mail/WhatsApp!) kündigen. Nach der Probezeit ist eine ordentliche Kündigung durch den Betrieb AUSGESCHLOSSEN! Der Betrieb kann dann nur noch außerordentlich aus wichtigem Grund fristlos kündigen (binnen 2 Wochen ab Kenntnis); der Azubi kann zusätzlich mit 4 Wochen Frist kündigen, wenn er die Ausbildung aufgibt oder den Beruf wechselt.',
            en: 'Probation lasts 1–4 months (§ 20 BBiG), during which either party may terminate immediately without reason (in ink/paper written form!). After probation, ordinary termination by the employer is prohibited — only extraordinary termination for serious cause applies (within 2 weeks of discovery), while the apprentice may quit with 4 weeks notice to change profession.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Arbeitsrecht-Schlüsselgesetze für die WiSo-Prüfung',
            en: 'Key German Labor Laws for WiSo Exams',
          },
          headers: [
            { de: 'Gesetz', en: 'Law' },
            { de: 'Kernregelung (Prüfungswissen)', en: 'Core Statutory Rule' },
          ],
          rows: [
            [{ de: 'ArbZG (Arbeitszeitgesetz)', en: 'Working Hours Act' }, { de: 'Max. 8 h/Werktag (bis 10 h bei Ausgleich binnen 6 Monaten); 30 Min. Pause ab > 6 h, 45 Min. ab > 9 h; 11 h ununterbrochene Ruhezeit!', en: 'Max 8 h/day (10 h with balance); 30 min break >6h, 45 min >9h; 11 h rest' }],
            [{ de: 'JArbSchG (Jugendliche < 18)', en: 'Youth Employment Act' }, { de: 'Max. 8 h/Tag & 40 h/Woche (5-Tage-Woche), keine Nachtarbeit (20–6 Uhr), 60 Min. Pause > 6 h, mehr Urlaub (25–30 Werktage)', en: 'Max 8 h/day, 40 h/wk, no night work, 60 min break >6h' }],
            [{ de: 'BUrlG (Mindesturlaub)', en: 'Federal Leave Act' }, { de: 'Mindestens 24 Werktage bei 6-Tage-Woche (= 20 Arbeitstage bei 5-Tage-Woche); voller Anspruch nach 6 Monaten Wartezeit', en: 'Min 24 workdays (6-day wk) = 20 days (5-day wk)' }],
            [{ de: 'KSchG & § 622 BGB', en: 'Dismissal Protection' }, { de: 'Grundkündigungsfrist 4 Wochen zum 15. oder Monatsende; KSchG gilt ab > 10 Vollzeit-MA & > 6 Monate Betriebszugehörigkeit (soziale Rechtfertigung: personen-, verhaltens- oder betriebsbedingt)', en: '4 wks to 15th/end of month; KSchG applies >10 FTE & >6 mos tenure' }],
            [{ de: 'BetrVG (Betriebsrat & JAV)', en: 'Works Council & JAV' }, { de: 'Betriebsrat ab 5 ständig wahlberechtigten AN; Mitbestimmung bei Arbeitszeit, Überstunden, IT-Überwachung (§ 87 BetrVG) & Anhörung vor JEDER Kündigung (§ 102 BetrVG)!', en: 'Works council from ≥5 employees; mandatory hearing before EVERY dismissal (§ 102)!' }],
          ],
        },
      },
      {
        heading: {
          de: 'Tarifautonomie, Tarifverträge & Arbeitskampf (Streik / Aussperrung)',
          en: 'Collective Bargaining, Union Agreements & Industrial Action',
        },
        paragraphs: [
          {
            de: 'Auf Basis von Art. 9 Abs. 3 GG verhandeln Gewerkschaften (z. B. ver.di, IG Metall) und Arbeitgeberverbände ohne staatliche Einmischung (Tarifautonomie) Manteltarifverträge (Rahmenbedingungen wie Arbeitszeit, Urlaub — lange Laufzeit) und Entgelttarifverträge (Lohnhöhe — meist 1–2 Jahre). Während der Laufzeit gilt Friedenspflicht; erst nach Ablauf und gescheiterter Schlichtung darf nach Urabstimmung (meist ≥ 75 % Zustimmung) gestreikt werden. Es gilt stets das Günstigkeitsprinzip: Ein Einzelarbeitsvertrag darf vom Tarifvertrag nur ZUGUNSTEN des Arbeitnehmers abweichen!',
            en: 'Under Art. 9(3) GG, unions and employer associations negotiate framework and wage agreements freely. Peace obligation holds during valid contracts; individual contracts may only deviate from collective agreements in the employee’s favor (Günstigkeitsprinzip).',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Berufsbildungsgesetz (BBiG) — Volltext', en: 'BBiG Statutory Text' },
        url: 'https://www.gesetze-im-internet.de/bbig_2005/',
        source: 'Gesetze im Internet',
      },
      {
        title: { de: 'Betriebsverfassungsgesetz (BetrVG) & Mitbestimmung', en: 'Works Constitution Act' },
        url: 'https://de.wikipedia.org/wiki/Betriebsverfassungsgesetz',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Kündigungsschutzgesetz (KSchG)', en: 'Dismissal Protection Act' },
        url: 'https://de.wikipedia.org/wiki/K%C3%BCndigungsschutzgesetz',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_s3_social_insurance_legal: {
    extraReadingSections: [
      {
        heading: {
          de: 'Die 5 Säulen der deutschen Sozialversicherung (Solidaritätsprinzip) & Gehaltsabrechnung',
          en: 'The 5 Pillars of German Social Security & Payslip Calculation',
        },
        paragraphs: [
          {
            de: 'Die gesetzliche Sozialversicherung beruht auf dem Solidaritätsprinzip (Beiträge richten sich prozentual nach dem Bruttoeinkommen bis zur Beitragsbemessungsgrenze, Leistungen nach dem Bedarf — anders als das Äquivalenzprinzip privater Versicherungen) und dem Umlageverfahren (Generationenvertrag in der Rente). Genau vier der fünf Zweige werden grundsätzlich paritätisch (je zur Hälfte von Arbeitnehmer und Arbeitgeber) finanziert — mit zwei wichtigen WiSo-Sonderregeln: (1) Die gesetzliche Unfallversicherung (Berufsgenossenschaft, SGB VII) zahlt zu 100 % ALLEIN der Arbeitgeber; (2) in der Pflegeversicherung (SGB XI) zahlen Kinderlose ab 23 Jahren einen eigenen Beitragszuschlag allein (und in Sachsen tragen AN einen höheren Anteil).',
            en: 'German social security follows the Solidarity Principle across five pillars. Four pillars are split roughly 50/50 between employee and employer, with two key exam exceptions: Statutory Accident Insurance (SGB VII) is paid 100% by the employer, and childless employees aged 23+ pay an extra surcharge in Long-Term Care Insurance.',
          },
          {
            de: 'Auf der monatlichen Gehaltsabrechnung werden vom Bruttoentgelt zwei große Blöcke abgezogen: (1) Steuern (Lohnsteuer je nach Steuerklasse I–VI, ggf. Solidaritätszuschlag ab Freigrenze, ggf. Kirchensteuer 8 % in BY/BW bzw. 9 % sonst) und (2) die Arbeitnehmer-Anteile an KV, RV, AV und PV. Wichtig für das Arbeitgeber-Budget: Die echten Personalkosten der Firma liegen durch die Arbeitgeber-Anteile (~20–21 %) deutlich ÜBER dem Bruttogehalt!',
            en: 'Monthly payslips deduct Taxes (income tax per tax class I–VI, solidarity surcharge if applicable, church tax) plus employee social security shares from Gross Pay to yield Net Pay. Employer total payroll cost sits ~20–21% above Gross Pay due to employer matching contributions.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Die 5 Säulen der Sozialversicherung (Träger, Gesetz, Finanzierung)',
            en: 'The 5 Social Insurance Pillars in Germany',
          },
          headers: [
            { de: 'Zweig (SGB)', en: 'Pillar (SGB)' },
            { de: 'Träger', en: 'Carrier' },
            { de: 'Beitragstragung', en: 'Funding Split' },
            { de: 'Kernleistung', en: 'Core Benefit' },
          ],
          rows: [
            [{ de: 'Krankenversicherung (SGB V)', en: 'Health (SGB V)' }, { de: 'GKV (AOK, TK, Barmer …)', en: 'Statutory Health Funds' }, { de: '50 % AN / 50 % AG (inkl. Zusatzbeitrag)', en: '50/50 split' }, { de: 'Arzt, Klinik, Krankengeld ab Woche 7 (Woche 1–6 = Entgeltfortzahlung durch AG!)', en: 'Medical care, sick pay from week 7' }],
            [{ de: 'Rentenversicherung (SGB VI)', en: 'Pension (SGB VI)' }, { de: 'Deutsche Rentenversicherung', en: 'DRV' }, { de: '50 % AN / 50 % AG', en: '50/50 split' }, { de: 'Alters-, Erwerbsminderungs-, Hinterbliebenenrente, Reha', en: 'Old-age/disability pension, rehab' }],
            [{ de: 'Arbeitslosenversicherung (SGB III)', en: 'Unemployment (SGB III)' }, { de: 'Bundesagentur für Arbeit', en: 'Federal Employment Agency' }, { de: '50 % AN / 50 % AG', en: '50/50 split' }, { de: 'ALG I (60 % / 67 % mit Kind), Kurzarbeitergeld, Umschulung!', en: 'ALG I (60%/67%), retraining grants' }],
            [{ de: 'Pflegeversicherung (SGB XI)', en: 'Long-Term Care (SGB XI)' }, { de: 'Pflegekassen bei den GKV', en: 'Care Funds' }, { de: 'Paritätisch + Zuschlag Kinderlose ab 23 (AN allein)', en: 'Split + childless surcharge (employee)' }, { de: 'Pflegegeld / Pflegesachleistungen (Pflegegrade 1–5)', en: 'Home & inpatient care benefits' }],
            [{ de: 'Unfallversicherung (SGB VII)', en: 'Accident (SGB VII)' }, { de: 'Berufsgenossenschaften (z. B. VBG)', en: 'Trade Associations (BG)' }, { de: '100 % ARBEITGEBER ALLEIN!', en: '100% EMPLOYER ONLY!' }, { de: 'Arbeitsunfälle, Wegeunfälle (direkter Arbeitsweg!), Berufskrankheiten', en: 'Workplace & commuting accidents' }],
          ],
        },
      },
      {
        heading: {
          de: 'Rechtsformen von Unternehmen: Personengesellschaften vs. Kapitalgesellschaften',
          en: 'German Business Legal Forms: Partnerships vs. Corporations',
        },
        paragraphs: [
          {
            de: 'Unternehmensformen teilen sich nach Haftung und Mindestkapital in Personengesellschaften (GbR, OHG, KG — persönliche, unbeschränkte Haftung mindestens eines Gesellschafters auch mit Privatvermögen, kein gesetzliches Mindestkapital; bei der KG haftet der Komplementär voll und der Kommanditist nur mit seiner Einlage) und Kapitalgesellschaften (GmbH ab 25.000 € Stammkapital, UG haftungsbeschränkt ab 1 € + 25 % Rücklagenpflicht, AG ab 50.000 € Grundkapital mit Vorstand/Aufsichtsrat/Hauptversammlung — Haftung grundsätzlich auf das Gesellschaftsvermögen beschränkt).',
            en: 'German legal forms split into Partnerships (GbR, OHG, KG — unlimited personal liability, no minimum capital; in a KG the Komplementär has unlimited liability and the Kommanditist is capped at their contribution) and Corporations (GmbH €25k, UG €1 + 25% reserve, AG €50k with executive board, supervisory board, and AGM — liability limited to corporate assets).',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Sozialversicherung (Deutschland) — Die fünf Zweige', en: 'Social Security in Germany' },
        url: 'https://de.wikipedia.org/wiki/Sozialversicherung_(Deutschland)',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Rechtsformen in Deutschland (GmbH, UG, AG, OHG, KG)', en: 'German Corporate Forms' },
        url: 'https://de.wikipedia.org/wiki/Rechtsform',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_s3_capstone_project: {
    extraReadingSections: [
      {
        heading: {
          de: 'Bewertungslogik der IHK-Abschlussprüfung Teil 2 (50-%-Gewichtung) & Projektantrag',
          en: 'IHK Final Exam Part 2 Weighting (50% Capstone) & Project Proposal',
        },
        paragraphs: [
          {
            de: 'Das betriebliche Abschlussprojekt macht gewaltige 50 % deiner gesamten Abschlussnote aus (25 % Projektdokumentation + 25 % Präsentation & Fachgespräch — beide Teile werden zusammen als „Planen und Umsetzen eines Software-/Systemintegrationsprojekts“ bewertet; die schriftlichen Prüfungen AP1 20 %, AP2 Fachbereich 10 % + 10 % und WiSo 10 % bilden die anderen 50 %). Ein starkes Abschlussprojekt hebt deine Gesamtnote massiv an — und beginnt bereits beim genehmigungspflichtigen Projektantrag!',
            en: 'Your capstone project counts for 50% of your entire final grade (25% documentation + 25% presentation & technical defense). Success starts with an approved project proposal.',
          },
          {
            de: 'Damit der Prüfungsausschuss den Antrag sofort genehmigt, braucht dein FISI-Projekt (40 Stunden Zeitrahmen!) eine echte fachliche Entscheidungskompetenz (Evaluierung von mindestens 2–3 technischen Alternativen mit Nutzwertanalyse & Wirtschaftlichkeitsvergleich!), eine realistische, detaillierte Zeitplanung (inkl. ca. 6–8 Stunden explizit für die Dokumentation, 3–5 h Planung, 18–22 h Umsetzung/Tests, 2–4 h Übergabe/Puffer) und einen klar abgegrenzten Eigenanteil.',
            en: 'To get your 40-hour FISI proposal approved on first submission, highlight real engineering decision-making (evaluating 2–3 alternatives via weighted scoring and cost analysis), realistic hour budgets (including 6–8 h for documentation), and a clearly defined personal scope.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Muster-Gliederung einer 100-Punkte-IHK-Projektdokumentation (10–15 Seiten Kern + Anhang)',
            en: 'Gold-Standard IHK Project Documentation Outline',
          },
          headers: [
            { de: 'Kapitel', en: 'Chapter' },
            { de: 'Pflichtinhalte für volle Punktzahl', en: 'Must-Have Content for Top Marks' },
          ],
          rows: [
            [{ de: '1. Einleitung & Ausgangslage', en: '1. Intro & Current State' }, { de: 'Projektumfeld, Ist-Analyse (konkrete Probleme!), Soll-Konzept & klare Projektabgrenzung', en: 'Company context, concrete As-Is problems, Target state & scope boundaries' }],
            [{ de: '2. Projektplanung', en: '2. Planning' }, { de: 'Zeitplan (Soll), Ressourcen, Risikoanalyse, Entscheidungskriterien (fachlich + kaufmännisch)', en: 'Planned schedule, resources, risk table, decision criteria' }],
            [{ de: '3. Evaluierung & Wirtschaftlichkeit', en: '3. Evaluation & ROI' }, { de: 'Objektive Nutzwertanalyse (Gewichtung = 100 %), Make-or-Buy / Amortisationsrechnung / TCO', en: 'Weighted scoring matrix (100%), Make-or-Buy, payback/TCO' }],
            [{ de: '4. Durchführung & Security', en: '4. Implementation & Security' }, { de: 'Architektur-Schaubild, technische Entscheidungen begründet (warum nicht Klickanleitung!), DSGVO/TOMs', en: 'Architecture diagram, reasoned design decisions (not click-by-click), GDPR/security' }],
            [{ de: '5. Qualitätssicherung & Abnahme', en: '5. QA & Handover' }, { de: 'Strukturiertes Testprotokoll (Soll/Ist/Status), Übergabeprotokoll, Einweisung, Benutzerdoku (Anhang)', en: 'Structured test protocol (expected/actual), handover sign-off, admin/user docs in appendix' }],
            [{ de: '6. Fazit & Soll/Ist-Abgleich', en: '6. Conclusion & Review' }, { de: 'Ehrlicher Zeit- und Kostenvergleich (Abweichungen begründen!), Lessons Learned, Ausblick', en: 'Honest planned vs. actual time/cost review, lessons learned, outlook' }],
          ],
        },
      },
      {
        heading: {
          de: 'Präsentation (15 Min.) & Fachgespräch (15 Min.) souverän meistern',
          en: 'Acing the 15-Minute Presentation & 15-Minute Technical Q&A',
        },
        paragraphs: [
          {
            de: 'Denke im Fachgespräch daran: Die Prüfer wollen dich NICHT durchfallen lassen — sie prüfen, ob du das Projekt wirklich selbst verstanden hast und fachliche Zusammenhänge (Netzwerk, Security, Backup, Kosten, DSGVO) transferieren kannst. Wenn du eine Detailfrage einmal nicht auswendig weißt, rate niemals wild drauflos, sondern zeige professionelle Problemlösekompetenz („Den exakten Port habe ich gerade nicht parat, ich würde ihn in der RFC/IANA-Liste bzw. per ss -tulpen verifizieren — konzeptionell läuft das Protokoll aber über …“).',
            en: 'During the 15-minute Q&A, examiners verify authentic ownership and broader IT literacy (networking, security, backups, ROI, GDPR). Never bluff an unknown detail — instead state how you would verify it while explaining the underlying engineering concept.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Fachinformatiker für Systemintegration — Ausbildungsordnung & Prüfung', en: 'FISI Apprenticeship Regulation' },
        url: 'https://de.wikipedia.org/wiki/Fachinformatiker',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Ausbildungsverordnung IT-Berufe (FIAusbV 2020) — Volltext', en: 'German IT Apprenticeship Regulation (FIAusbV)' },
        url: 'https://www.gesetze-im-internet.de/fiausbwv_2020/',
        source: 'Gesetze im Internet',
      },
    ],
  },

  les_s3_learning_psychology: {
    extraReadingSections: [
      {
        heading: {
          de: 'Evidenzbasierte Lernstrategien (Dunlosky-Studie): Active Recall & Spaced Repetition',
          en: 'Evidence-Based Study Techniques: Active Recall & Spaced Repetition',
        },
        paragraphs: [
          {
            de: 'Die große Metastudie der Kognitionspsychologen Dunlosky et al. zeigt klar, warum stundenlanges Markieren mit Textmarker und passives Wiederlesen trotz hohem Zeitaufwand zu schwachen Prüfungsnoten führt: Es erzeugt die gefährliche „Kompetenz-Illusion“ (Illusion of Fluency) — der Text fühlt sich bekannt an, lässt sich in der Prüfung aber nicht aktiv abrufen. Die beiden mit Abstand wirksamsten Methoden sind Active Recall (aktives Abrufen aus dem leeren Gedächtnis durch Selbsttests, Karteikarten, Rechenaufgaben) und Spaced Repetition (verteiltes Wiederholen über wachsende Abstände gegen die Ebbinghaussche Vergessenskurve: Tag 1 → Tag 3 → Tag 7 → Tag 21).',
            en: 'Cognitive science meta-analyses (Dunlosky et al.) prove passive re-reading and highlighting create an Illusion of Fluency. The two highest-utility methods are Active Recall (testing yourself from memory) and Spaced Repetition (expanding review intervals beating Ebbinghaus’s forgetting curve).',
          },
          {
            de: 'Ergänzt werden sie durch Interleaving (Themen wie Subnetting, SQL und WiSo im Wechsel üben statt 5 Stunden stur ein einziges Thema — trainiert die richtige Auswahl der Lösungsmethode in der Prüfung!) und die Feynman-Technik: Erkläre ein Konzept wie Kerberos oder RAID 5 laut und in eigenen, einfachen Worten so, dass es ein 14-Jähriger versteht. Jede Stelle, an der du stockst, entlarvt exakt deine echte Verständnislücke.',
            en: 'Pair these with Interleaving (mixing Subnetting, SQL, and WiSo rather than blocking one topic for hours) and the Feynman Technique (explaining a concept aloud in plain language to instantly expose gaps).',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Wirksamkeit von Lernmethoden nach Kognitionsforschung',
            en: 'Effectiveness of Study Techniques (Cognitive Science)',
          },
          headers: [
            { de: 'Lernmethode', en: 'Technique' },
            { de: 'Wirksamkeit', en: 'Utility' },
            { de: 'Begründung', en: 'Why' },
          ],
          rows: [
            [{ de: 'Active Recall / Übungsprüfungen', en: 'Practice Testing / Recall' }, { de: 'Sehr hoch', en: 'Very High' }, { de: 'Stärkt Abrufpfade im Langzeitgedächtnis direkt (Testing Effect)', en: 'Directly strengthens long-term retrieval pathways' }],
            [{ de: 'Spaced Repetition (Leitner/Anki)', en: 'Distributed Practice' }, { de: 'Sehr hoch', en: 'Very High' }, { de: 'Konsolidiert Synapsen wiederholt kurz vor dem Vergessen', en: 'Consolidates memory right before forgetting' }],
            [{ de: 'Interleaving & Feynman-Erklärung', en: 'Interleaving & Feynman' }, { de: 'Hoch', en: 'High' }, { de: 'Trainiert Transfer & entlarvt Lücken sofort', en: 'Builds transfer & exposes hidden gaps' }],
            [{ de: 'Textmarker & passives Wiederlesen', en: 'Highlighting & Re-reading' }, { de: 'Niedrig', en: 'Low' }, { de: 'Erzeugt nur Wiedererkennung, keinen aktiven Prüfungsabruf', en: 'Creates familiarity without active recall' }],
          ],
        },
      },
      {
        heading: {
          de: 'Schlaf-Konsolidierung, Arbeitsgedächtnis (Chunking) & Pomodoro-Fokus',
          en: 'Sleep Consolidation, Working Memory Chunking & Pomodoro Focus',
        },
        paragraphs: [
          {
            de: 'Das menschliche Arbeitsgedächtnis hält nur etwa 4 ± 1 ungeordnete Einheiten gleichzeitig fest — erst durch „Chunking“ (sinnvolles Gruppieren, z. B. CIDR-Blöcke /24–/30 als Muster statt 32 Einzelbits) wächst deine Denk-Kapazität enorm. Und mindestens genauso wichtig wie das Lernen selbst ist 7–8 Stunden Schlaf: Im Tief- und REM-Schlaf überträgt der Hippocampus das tagsüber Gelernte dauerhaft in den Neokortex. Durchgemachte „Lernnächte“ vor der Prüfung senken die Abrufleistung nachweislich um bis zu 40 %!',
            en: 'Working memory holds ~4 ± 1 chunks; grouping patterns (e.g. CIDR blocks) multiplies capacity. Equally crucial is 7–8 hours of sleep so the hippocampus consolidates memories into long-term cortex storage — all-nighters cut exam recall sharply.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Vergessenskurve (Hermann Ebbinghaus) & Verteiltes Lernen', en: 'Forgetting Curve & Spaced Repetition' },
        url: 'https://de.wikipedia.org/wiki/Vergessenskurve',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Testing-Effekt (Abrufübung / Active Recall)', en: 'Testing Effect' },
        url: 'https://de.wikipedia.org/wiki/Testeffekt',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Feynman-Methode & Pomodoro-Technik', en: 'Pomodoro Technique' },
        url: 'https://de.wikipedia.org/wiki/Pomodoro-Technik',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_s3_exam_anxiety_blackout: {
    extraReadingSections: [
      {
        heading: {
          de: 'Neurobiologie des Blackouts (Amygdala-Hijack) & physiologische Sofort-Deeskalation',
          en: 'Neurobiology of Exam Blackouts (Amygdala Hijack) & Rapid Physiological Reset',
        },
        paragraphs: [
          {
            de: 'Ein Prüfungs-Blackout bedeutet NICHT, dass dein Wissen verschwunden ist — es ist lediglich kurzfristig blockiert! Unter starkem Stress schüttet die Nebenniere Adrenalin und Cortisol aus; die Amygdala schaltet das Gehirn in den Fight-or-Flight-Modus und drosselt den präfrontalen Kortex (dein logisches Rechen- und Abrufzentrum). Gegen einen körperlichen Stressreflex helfen keine strengen Gedanken („Reiß dich zusammen!“), sondern gezielte Atem-Physiologie, die über den Vagusnerv direkt den Parasympathikus aktiviert.',
            en: 'An exam blackout does NOT erase your knowledge — cortisol and adrenaline trigger an Amygdala Hijack that temporarily dampens the prefrontal cortex. Beat a physical stress reflex with physiological breathing that activates the vagus nerve and parasympathetic nervous system.',
          },
          {
            de: 'Die wirksamste 60-Sekunden-Notbremse direkt am Prüfungstisch ist der „Physiologische Seufzer“ (Stanford-Forschung / Andrew Huberman) oder Box-Breathing (4-4-4-4): Zweimal kurz durch die Nase einatmen (zweiter Zug füllt die Lungenbläschen voll), dann sehr langsam und doppelt so lang (6–8 Sekunden) durch den Mund ausatmen — schon nach 3 Wiederholungen sinkt die Herzfrequenz messbar ab und der präfrontale Kortex gibt dein Wissen wieder frei!',
            en: 'The fastest 60-second desk reset is the Physiological Sigh (double inhale through the nose + long slow 6–8 s exhale) or 4-4-4-4 Box Breathing: extending the exhale lowers heart rate within 3 cycles and brings prefrontal recall back online.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Die 3-Pass-Triage-Strategie für 90-Minuten-IHK-Prüfungen',
            en: 'The 3-Pass Triage Strategy for 90-Minute IHK Exams',
          },
          headers: [
            { de: 'Durchgang', en: 'Pass' },
            { de: 'Zeitbudget (90 Min.)', en: 'Time Budget' },
            { de: 'Konkretes Vorgehen', en: 'Concrete Action' },
          ],
          rows: [
            [{ de: 'Pass 1: Sichere Punkte', en: 'Pass 1: Quick Wins' }, { de: 'Min. 0–35', en: '0–35 min' }, { de: 'Alle klaren Fragen sofort sauber lösen → baut Selbstvertrauen auf & sichert die Basis (> 50 %)', en: 'Solve all confident questions immediately to bank baseline points & calm nerves' }],
            [{ de: 'Pass 2: Rechen- & Transferaufgaben', en: 'Pass 2: Deep Problems' }, { de: 'Min. 35–75', en: '35–75 min' }, { de: 'Subnetting, SQL, Netzplan, Bezugskalkulation mit Rechenweg & Einheiten sauber ausarbeiten', en: 'Tackle Subnetting, SQL, CPM, and cost math with full step-by-step workings' }],
            [{ de: 'Pass 3: Harte Nüsse & Qualitätskontrolle', en: 'Pass 3: Hard Items & Audit' }, { de: 'Min. 75–90', en: '75–90 min' }, { de: 'Offene Fragen über Ausschlussverfahren/Teilpunkte lösen + Einheiten, Rundung & leere Felder prüfen', en: 'Use elimination for partial credit + audit units, rounding, and skipped boxes' }],
          ],
        },
      },
      {
        heading: {
          de: 'Teilpunkte strategisch sichern & Vorbereitung in den letzten 48 Stunden',
          en: 'Securing Partial Credit & The Final 48 Hours Before Exam Day',
        },
        paragraphs: [
          {
            de: 'In IHK-Prüfungen werden fast immer FOLGEFEHLER- und TEILPUNKTE vergeben! Schreibe bei Rechenaufgaben immer zuerst die Formel und jeden Zwischenschritt mit sauberer Einheit auf — selbst wenn du dich im letzten Schritt vertippst, rettest du 70–80 % der Punkte. In den letzten 24 Stunden vor der Prüfung: keinen völlig neuen Stoff mehr hineinprügeln, sondern nur leichte Kurz-Wiederholung, Hilfsmittel (zugelassener nicht-programmierbarer Taschenrechner mit frischer Batterie, Ausweis, Einladung, Stifte, Wasser) am Vorabend packen und gut schlafen.',
            en: 'IHK graders award generous partial credit and follow-through marks: always write formulas, intermediate steps, and units. In the final 24 hours, avoid cramming brand-new material, pack your approved calculator/ID/pens the night before, and prioritize sleep.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Prüfungsangst — Ursachen & Bewältigungsstrategien', en: 'Test Anxiety' },
        url: 'https://de.wikipedia.org/wiki/Pr%C3%BCfungsangst',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Yerkes-Dodson-Gesetz (Zusammenhang Stress & Leistung)', en: 'Yerkes-Dodson Law' },
        url: 'https://de.wikipedia.org/wiki/Yerkes-Dodson-Gesetz',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_exp_licenses_it_law: {
    extraReadingSections: [
      {
        heading: {
          de: 'Open-Source-Lizenzen (Permissiv vs. Copyleft) & kommerzielle Lizenzmetriken',
          en: 'Open Source Licenses (Permissive vs. Copyleft) & Commercial License Models',
        },
        paragraphs: [
          {
            de: '„Open Source“ bedeutet NICHT „rechtsfrei“ oder „automatisch kostenlos ohne Pflichten“! Auch Open-Source-Software unterliegt dem Urheberrecht (§ 69a UrhG schützt Computerprogramme wie Sprachwerke — in Deutschland ist das Urheberrecht selbst unübertragbar; es werden stets nur Nutzungsrechte/Lizenzen eingeräumt). Die zentrale juristische Trennlinie bei Open Source verläuft zwischen permissiven Lizenzen (MIT, BSD, Apache 2.0: erlauben Einbindung in proprietäre kommerzielle Software bei Namensnennung) und Copyleft-Lizenzen (strenges Copyleft wie GPL v3: veränderte/verlinkte Weiterverbreitung muss ebenfalls wieder unter GPL offen gelegt werden; schwaches Copyleft LGPL: dynamisches Verlinken als Bibliothek bleibt proprietär erlaubt; AGPL: schließt auch die Cloud/SaaS-Lücke!).',
            en: 'Open Source is still governed by copyright (§ 69a UrhG). Permissive licenses (MIT, BSD, Apache 2.0) allow proprietary reuse with attribution; Copyleft licenses (GPL v3) require distributed derivatives to stay GPL, LGPL allows dynamic linking, and AGPL extends copyleft to SaaS/network use.',
          },
          {
            de: 'Bei kommerzieller Enterprise-Software (Microsoft Windows Server, SQL Server, VMware/Broadcom, Oracle) führen Fehl-Lizenzierungen bei Hersteller-Audits schnell zu sechsstelligen Nachzahlungen. Entscheidend sind die Lizenzmetriken: Pro Core (z. B. Windows Server Standard erfordert mindestens 16 Core-Lizenzen pro physischem Server!), User-CAL vs. Device-CAL (Client Access License: User-CAL lohnt sich, wenn 1 Mitarbeiter mehrere Geräte nutzt; Device-CAL lohnt sich im Schichtbetrieb, wenn 3 Mitarbeiter sich 1 PC teilen!), Named User vs. Concurrent/Floating User sowie Subscription (SaaS-Abo) vs. Perpetual (Dauerlizenz).',
            en: 'Commercial audits punish licensing mistakes heavily. Know key metrics: Per-Core (e.g. Windows Server min 16 cores/host), User CAL (best when 1 employee uses multiple devices) vs. Device CAL (best for shift workers sharing 1 PC), Named vs. Concurrent users, and Subscription vs. Perpetual.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Software-Lizenzen im juristischen & betrieblichen Vergleich',
            en: 'Software Licenses Compared',
          },
          headers: [
            { de: 'Lizenz / Modell', en: 'License / Model' },
            { de: 'Quellcode-Pflicht', en: 'Source Disclosure' },
            { de: 'Kommerzielle Nutzung & Besonderheit', en: 'Commercial Use & Key Rule' },
          ],
          rows: [
            [{ de: 'MIT / BSD', en: 'MIT / BSD' }, { de: 'Nein (Permissiv)', en: 'No (Permissive)' }, { de: 'Erlaubt; Copyright-Hinweis beilegen', en: 'Allowed; keep copyright notice' }],
            [{ de: 'Apache 2.0', en: 'Apache 2.0' }, { de: 'Nein (Permissiv)', en: 'No (Permissive)' }, { de: 'Erlaubt + explizite Patentklausel (enterprise-freundlich)', en: 'Allowed + explicit patent grant' }],
            [{ de: 'GNU GPL v3 / AGPL', en: 'GNU GPL v3 / AGPL' }, { de: 'Ja (Strenges Copyleft)', en: 'Yes (Strong Copyleft)' }, { de: 'Erlaubt, aber Weitergabe (bei AGPL auch SaaS) zwingend unter GPL', en: 'Allowed, but distributed derivatives (and SaaS for AGPL) must stay GPL' }],
            [{ de: 'User-CAL vs. Device-CAL', en: 'User vs. Device CAL' }, { de: 'Proprietär', en: 'Proprietary' }, { de: 'Pro Mensch (viele Geräte) vs. pro Gerät (Schichtdienst)', en: 'Per person (multi-device) vs. per shared workstation' }],
          ],
        },
      },
      {
        heading: {
          de: 'Software-Compliance (SAM), Urheberrecht (§ 69a ff. UrhG) & Gewährleistung bei Mängeln',
          en: 'Software Asset Management (SAM), Copyright (§ 69a UrhG) & IT Warranty',
        },
        paragraphs: [
          {
            de: 'Software Asset Management (SAM) inventarisiert laufend installierte Software gegen gekaufte Lizenzen, vermeidet teure Unterlizenzierung (Compliance-Risiko) ebenso wie unnötige Überlizenzierung (Geldverschwendung). Nach § 69b UrhG stehen die wirtschaftlichen Nutzungsrechte an Programmen, die ein Arbeitnehmer im Rahmen seiner Arbeitsaufgaben schreibt, automatisch dem Arbeitgeber zu.',
            en: 'Software Asset Management (SAM) reconciles deployed installations against purchased entitlements to prevent both audit penalties (under-licensing) and wasted spend (over-licensing). Under § 69b UrhG, employers automatically hold economic usage rights to software written by employees on duty.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Freie Lizenz & Copyleft (MIT, Apache, GPL, LGPL, AGPL)', en: 'Open-Source Licenses & Copyleft' },
        url: 'https://de.wikipedia.org/wiki/Copyleft',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Urheberrechtsgesetz (§ 69a UrhG — Computerprogramme)', en: 'German Copyright Act § 69a' },
        url: 'https://www.gesetze-im-internet.de/urhg/__69a.html',
        source: 'Gesetze im Internet',
      },
    ],
  },

  les_exp_it_economics_kpi: {
    extraReadingSections: [
      {
        heading: {
          de: 'Investitionsrechnung: Amortisation, ROI, Break-Even & Make-or-Buy (Kritische Menge)',
          en: 'IT Capital Budgeting: Payback, ROI, Break-Even & Make-or-Buy',
        },
        paragraphs: [
          {
            de: 'In jeder IHK-AP2-Wirtschaftlichkeitsaufgabe und in deinem Abschlussprojekt musst du technische Entscheidungen mit klaren Euro-Zahlen untermauern. Die statische Amortisationsdauer (Payback Period) zeigt, nach wie vielen Monaten/Jahren sich eine Investition durch jährliche Einsparungen oder Mehrerlöse selbst bezahlt hat (Investition / jährliche Netto-Einsparung). Der Return on Investment (ROI) misst die prozentuale Rentabilität: (Gewinn bzw. Einsparung / eingesetztes Kapital) × 100 %.',
            en: 'Every IT business case backs architecture with hard numbers: Payback Period = Investment / Annual Net Savings; ROI = (Net Benefit / Investment) × 100%.',
          },
          {
            de: 'Beim Kostenvergleich zweier Alternativen (z. B. eigener On-Premises-Server mit hohen Fixkosten K_fix1 und niedrigen laufenden Kosten k_var1 vs. Cloud-Lösung mit niedrigen Fixkosten K_fix2 und höheren variablen Kosten k_var2) liefert die kritische Menge (Break-Even-Schnittpunkt) die exakte Grenze, ab der sich die Investition lohnt: x_krit = (K_fix1 − K_fix2) / (k_var2 − k_var1).',
            en: 'When comparing high-CapEx/low-OpEx (on-prem) against low-CapEx/high-OpEx (cloud), the crossover point is x_crit = (Fix_1 − Fix_2) / (Var_2 − Var_1).',
          },
        ],
        formulaOrCommand:
          'Amortisationszeit:  t = Anschaffungskosten / (jährl. Einsparung − jährl. Betriebskosten)\nROI:                ROI = (Netto-Nutzen / Investition) · 100 %\nBreak-Even-Menge:   x_BE = Fixkosten / (Stückpreis − variable Stückkosten)\nVerfügbarkeit:      A = MTBF / (MTBF + MTTR)  ·  100 %',
        comparisonTable: {
          caption: {
            de: 'IT-Verfügbarkeitsklassen („Nines“) & zulässige Ausfallzeiten',
            en: 'Availability Tiers ("Nines") & Allowed Downtime',
          },
          headers: [
            { de: 'Verfügbarkeit', en: 'Availability' },
            { de: 'Ausfall / Jahr', en: 'Downtime / Year' },
            { de: 'Ausfall / Monat', en: 'Downtime / Month' },
            { de: 'Typische Architektur', en: 'Typical Architecture' },
          ],
          rows: [
            [{ de: '99,0 % (Two Nines)', en: '99.0%' }, { de: '3,65 Tage (87,6 h)', en: '87.6 hours' }, { de: '7,3 Stunden', en: '7.3 hours' }, { de: 'Einzelserver + NBD-Support', en: 'Single server + NBD support' }],
            [{ de: '99,9 % (Three Nines)', en: '99.9%' }, { de: '8,76 Stunden', en: '8.76 hours' }, { de: '43,8 Minuten', en: '43.8 min' }, { de: 'Redundante Netzteile/RAID + USV + Monitoring', en: 'Redundant PSU/RAID + UPS' }],
            [{ de: '99,95 %', en: '99.95%' }, { de: '4,38 Stunden', en: '4.38 hours' }, { de: '21,9 Minuten', en: '21.9 min' }, { de: 'HA-Virtualisierungscluster (Shared Storage)', en: 'HA cluster + shared storage' }],
            [{ de: '99,99 % (Four Nines)', en: '99.99%' }, { de: '52,6 Minuten', en: '52.6 min' }, { de: '4,4 Minuten', en: '4.4 min' }, { de: 'Geo-redundante Cluster, Active-Active', en: 'Active-Active dual-site cluster' }],
            [{ de: '99,999 % (Five Nines)', en: '99.999%' }, { de: '5,26 Minuten', en: '5.26 min' }, { de: '26 Sekunden', en: '26 seconds' }, { de: 'Telko/Banken-Core, Multi-Region Zero-Downtime', en: 'Carrier/banking multi-region' }],
          ],
        },
      },
      {
        heading: {
          de: 'Serielle vs. parallele Systemverfügbarkeit & MTBF / MTTR',
          en: 'Series vs. Parallel Availability Math & MTBF / MTTR',
        },
        paragraphs: [
          {
            de: 'Entscheidend für Rechenzentrums-Design ist die mathematische Verkettung von Verfügbarkeiten: Hängen zwei Komponenten IN REIHE (z. B. Router 99 % × Firewall 99 % — fällt eine aus, steht alles), multiplizieren sich die Verfügbarkeiten und das Gesamtsystem wird SCHLECHTER (0,99 × 0,99 = 98,01 %!). Werden zwei Komponenten dagegen PARALLEL/REDUNDANT betrieben (z. B. zwei 99-%-Firewalls im HA-Cluster — System fällt nur aus, wenn BEIDE gleichzeitig ausfallen), gilt A_ges = 1 − (1 − A1) · (1 − A2) = 1 − (0,01 · 0,01) = 99,99 %!',
            en: 'Components in SERIES degrade overall availability (A_total = A1 × A2; two 99% parts drop to 98.01%). Components in PARALLEL redundancy dramatically improve it: A_total = 1 − (1 − A1)(1 − A2), turning two 99% firewalls into 99.99%!',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Verfügbarkeit (MTBF, MTTR, Reihen- & Parallelschaltung)', en: 'High Availability & MTBF/MTTR' },
        url: 'https://de.wikipedia.org/wiki/Verf%C3%BCgbarkeit',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Amortisationsrechnung & Return on Investment (ROI)', en: 'Payback Period & ROI' },
        url: 'https://de.wikipedia.org/wiki/Amortisationsrechnung',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_exp_umschulung_rhetoric: {
    extraReadingSections: [
      {
        heading: {
          de: 'Lernfelder LF1–LF12 (KMK-Rahmenlehrplan 2020) & gestreckte Abschlussprüfung',
          en: 'Lernfelder LF1–LF12 (2020 Framework) & Two-Part Exam Structure',
        },
        paragraphs: [
          {
            de: 'Seit der Neuordnung der IT-Berufe 2020 (FIAusbV) gliedert sich die Ausbildung bzw. 24-monatige Umschulung zum Fachinformatiker für Systemintegration in 12 Lernfelder: LF1–LF6 bilden den gemeinsamen Kern aller IT-Berufe und werden nach ca. 18 Monaten (Umschulung nach ca. 12 Monaten) in der Gestreckten Abschlussprüfung Teil 1 („Einrichten eines IT-gestützten Arbeitsplatzes“, 90 Min., 20 % der Gesamtnote — zählt bereits endgültig, kann nicht einzeln wiederholt werden!) geprüft.',
            en: 'Under the 2020 German IT framework (FIAusbV), FISI training spans 12 Lernfelder. LF1–LF6 form the shared IT core tested in AP1 (90 min, 20% of final grade, counting directly toward your final certificate).',
          },
          {
            de: 'Ab LF7–LF9 vertiefen sich Systemintegration und Netzwerk/Datenbanken, und LF10a–LF12a sind reine FISI-Spezialisierungs-Lernfelder (Serverdienste, Netzwerksicherheit, komplexe Automatisierung & Troubleshooting). In AP2 folgen drei schriftliche Klausuren (Planen/Umsetzen 10 %, Konzeption/Administration 10 %, WiSo 10 %) sowie das betriebliche Projekt mit Doku, Präsentation und Fachgespräch (50 %). Für das Bestehen brauchst du insgesamt ≥ 50 Punkte, in AP2 mindestens 50 Punkte, mindestens 3 der 4 AP2-Bereiche ≥ 50 und nirgends eine 6 (< 30 Punkte).',
            en: 'LF7–LF12a specialize in networks, servers, security, and automation, culminating in AP2 (three written exams at 10% each + 50% capstone project). Passing requires ≥ 50 points overall, ≥ 50 in AP2, no failing 6 (< 30 pts), and at least 3 of 4 AP2 parts ≥ 50.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Gewichtung & Bestehensregeln der IHK-Abschlussprüfung (FISI 2020)',
            en: 'IHK FISI Final Exam Weighting & Passing Rules',
          },
          headers: [
            { de: 'Prüfungsbereich', en: 'Exam Part' },
            { de: 'Dauer / Format', en: 'Duration / Format' },
            { de: 'Gewichtung', en: 'Weight' },
          ],
          rows: [
            [{ de: 'AP1: IT-gestützter Arbeitsplatz (LF1–LF6)', en: 'AP1 (LF1–LF6)' }, { de: '90 Min. schriftlich', en: '90 min written' }, { de: '20 %', en: '20%' }],
            [{ de: 'AP2: Projekt (Doku + Präs. + Fachgespräch)', en: 'AP2 Capstone' }, { de: '40 h + 15 Min. + 15 Min.', en: '40 h + 15m + 15m' }, { de: '50 % (25 % + 25 %)', en: '50% (25% + 25%)' }],
            [{ de: 'AP2: Planen & Umsetzen (FISI-Teil 1)', en: 'AP2 Written 1' }, { de: '90 Min. schriftlich', en: '90 min written' }, { de: '10 %', en: '10%' }],
            [{ de: 'AP2: Konzeption & Admin (FISI-Teil 2)', en: 'AP2 Written 2' }, { de: '90 Min. schriftlich', en: '90 min written' }, { de: '10 %', en: '10%' }],
            [{ de: 'AP2: WiSo (Wirtschafts- & Sozialkunde)', en: 'AP2 WiSo' }, { de: '60 Min. schriftlich', en: '60 min written' }, { de: '10 %', en: '10%' }],
          ],
        },
      },
      {
        heading: {
          de: 'Souveräne Fachgespräch-Rhetorik: 5-Satz-Technik, Blickkontakt & Rückfragen',
          en: 'Confident Technical Defense Rhetoric: 5-Sentence Method & Body Language',
        },
        paragraphs: [
          {
            de: 'Im Fachgespräch punktet Klarheit mehr als Tempo: Nutze die strukturierte Antwort-Formel (1. Klare Kernaussage/Ja-Nein, 2. Technische Begründung mit Fachbegriff, 3. Konkreter Bezug zu deinem Projekt). Halte gleichmäßigen Blickkontakt zu ALLEN Mitgliedern des Prüfungsausschusses (Arbeitgeber-, Arbeitnehmer- und Berufsschulvertreter!), baue nach wichtigen Punkten bewusste 1-Sekunden-Pausen ein und lass dir bei unklaren Fragen ruhig kurz bestätigen („Meinen Sie die Redundanz auf Layer 2 oder auf Stromversorgungsebene?“).',
            en: 'In your oral defense, clarity beats speed: answer with (1) direct core answer, (2) technical justification using precise terms, and (3) concrete tie-back to your project. Maintain eye contact across the entire committee and clarify ambiguous questions calmly.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Lernfeld-Konzept der Berufsschule (KMK)', en: 'German Lernfeld Curriculum' },
        url: 'https://de.wikipedia.org/wiki/Lernfeld',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Gestreckte Abschlussprüfung (IHK)', en: 'Two-Part IHK Final Exam' },
        url: 'https://de.wikipedia.org/wiki/Gestreckte_Abschlusspr%C3%BCfung',
        source: 'Wikipedia (DE)',
      },
    ],
  },
};
