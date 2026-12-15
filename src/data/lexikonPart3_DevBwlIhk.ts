import type { LexikonEntry } from './lexikonTypes';

/**
 * Mega-Lexikon Teil 3:
 * - Datenbanken, ERM, Normalisierung, SQL, ACID, Programmierung, PAP/Struktogramm, UML, REST (12 Einträge)
 * - BWL, Projektmanagement, WiSo, Arbeitsrecht (BBiG/BGB/BetrVG), Sozialversicherung & Rechtsformen (14 Einträge)
 * - IHK Oldenburg: AO 2020 Prüfungsordnung, Bestehensregeln, Projektantrag, Doku, Fachgespräch & Operatoren (7 Einträge)
 */
export const LEXIKON_PART3_DEV_BWL_IHK: LexikonEntry[] = [
  // =========================================================================
  // DATENBANKEN, SQL, CODE, UML & MODELLIERUNG
  // =========================================================================
  {
    id: 'lex_erm_kardinalitaeten',
    term: 'ERM (Entity-Relationship-Modell) & Relationenmodell',
    aliases: ['Kardinalitäten', 'Chen-Notation', 'Krähenfuß', 'Primärschlüssel', 'Fremdschlüssel', 'n:m-Auflösung'],
    letter: 'E',
    category: 'db_dev_uml',
    examParts: ['AP1', 'AP2-T2'],
    lernfelder: ['LF 5', 'LF 8'],
    shortDef: 'Konzeptionelle Modellierung von Datenbankstrukturen aus Entitäten, Attributen und Beziehungen (1:1, 1:n, n:m) sowie Überführung in SQL-Tabellen.',
    deepDive:
      'Im ERM (Chen-Notation: Rechteck = Entität, Oval = Attribut, Raute = Beziehung; Schlüsselattribut unterstrichen) werden Datenobjekte der realen Welt abgebildet. Bei der Überführung ins relationale Tabellenmodell gelten drei feste Regeln: 1) Bei 1:n wandert der Primärschlüssel (PK) der 1-Seite als Fremdschlüssel (FK) in die Tabelle der n-Seite! 2) Bei n:m (z. B. Bestellung ↔ Artikel) MUSS eine eigene Zwischentabelle (Assoziationstabelle, z. B. `Bestellposition`) angelegt werden, die beide Primärschlüssel als Fremdschlüssel aufnimmt (zusammen als zusammengesetzter PK oder mit eigener ID + Attribute wie `Menge`). 3) Referentielle Integrität stellt sicher, dass ein Fremdschlüssel immer auf einen existierenden Primärschlüssel verweist.',
    formulaOrSyntax:
      '1:n → PK der 1-Seite als FK in die n-Tabelle (z. B. Kunde(1) — Bestellung(n) ⇒ Bestellung.kunde_id)\nn:m → Neue Zwischentabelle mit beiden FKs (z. B. Bestellposition(bestell_id, artikel_id, menge))\nPK = eindeutig + NOT NULL | FK = Verweis auf PK einer anderen Tabelle',
    workedExample:
      'Abteilung (1) ↔ Mitarbeiter (n): `mitarbeiter(ma_id PK, name, abt_id FK → abteilung.abt_id)`.\nProjekt (n) ↔ Mitarbeiter (m): Zwischentabelle `projekt_zuordnung(projekt_id FK, ma_id FK, stunden)`.',
    examTrap:
      'Niemals den Fremdschlüssel bei 1:n auf die 1-Seite packen (das würde pro Abteilung nur 1 Mitarbeiter zulassen oder atomare Werte verletzen)!',
    relatedIds: ['lex_normalisierung_3nf', 'lex_sql_komplett', 'lex_acid_indizes'],
  },
  {
    id: 'lex_normalisierung_3nf',
    term: 'Normalisierung (1NF, 2NF, 3NF) & Datenbank-Anomalien',
    aliases: ['Redundanz', 'Einfügeanomalie', 'Änderungsanomalie', 'Löschanomalie', 'Transitive Abhängigkeit'],
    letter: 'N',
    category: 'db_dev_uml',
    examParts: ['AP2-T2'],
    lernfelder: ['LF 5', 'LF 8'],
    shortDef: 'Schrittweise Zerlegung unstrukturierter Tabellen zur Vermeidung von Datenredundanz sowie Einfüge-, Änderungs- und Löschanomalien.',
    deepDive:
      'Normalisierung ist eine der beliebtesten AP2-Aufgaben: 1. Normalform (1NF): Alle Attribute sind atomar (unteilbar — keine kommagetrennten Listen, Vorname/Nachname und PLZ/Ort trennen!) und jede Zeile hat einen Primärschlüssel. 2. Normalform (2NF): 1NF erfüllt UND jedes Nicht-Schlüsselattribut ist VOLL funktional vom gesamten zusammengesetzten Primärschlüssel abhängig (Attribute, die nur von einem Teil-PK abhängen, in eigene Tabelle auslagern). 3. Normalform (3NF): 2NF erfüllt UND keine transitiven Abhängigkeiten zwischen Nicht-Schlüsselattributen (z. B. `kunde_id → plz → ort`: `ort` hängt von `plz` ab, nicht direkt vom Kunden → eigene Tabelle `PLZ(plz PK, ort)`!).',
    formulaOrSyntax:
      '1NF: Atomare Werte (1 Wert je Feld, keine Wiederholungsgruppen)\n2NF: 1NF + keine Teilabhängigkeit bei zusammengesetztem PK\n3NF: 2NF + keine transitive Abhängigkeit (Nicht-PK → Nicht-PK)',
    workedExample:
      'Tabelle `Bestellung(bestell_nr, pos, artikel_nr, artikel_name, kunden_nr, plz, ort)`:\n→ 2NF lagert `artikel_name` in `Artikel(artikel_nr, artikel_name)` aus.\n→ 3NF lagert `ort` in `Ort(plz, ort)` aus!',
    examTrap:
      'Wenn eine Tabelle nur einen EINFACHEN (einspaltigen) Primärschlüssel hat und in 1NF ist, erfüllt sie die 2NF automatisch! Die klassische 3NF-Falle ist fast immer PLZ → Ort oder Abteilung_ID → Abteilungsname.',
    relatedIds: ['lex_erm_kardinalitaeten', 'lex_sql_komplett'],
  },
  {
    id: 'lex_sql_komplett',
    term: 'SQL (DDL, DML, DQL, DCL, JOINs, GROUP BY & HAVING)',
    aliases: ['SELECT', 'INNER JOIN', 'LEFT JOIN', 'Aggregatfunktionen', 'Subquery', 'CREATE TABLE'],
    letter: 'S',
    category: 'db_dev_uml',
    examParts: ['AP1', 'AP2-T2'],
    lernfelder: ['LF 5', 'LF 8'],
    shortDef: 'Standardisierte Datenbanksprache für Strukturdefinition (DDL), Datenänderung (DML), Abfragen (DQL) und Rechtevergabe (DCL).',
    deepDive:
      'SQL gliedert sich in DDL (CREATE, ALTER, DROP), DML (INSERT, UPDATE, DELETE), DQL (SELECT), DCL (GRANT, REVOKE) und TCL (BEGIN, COMMIT, ROLLBACK). Entscheidend für komplexe AP2-Abfragen ist die logische Ausführungsreihenfolge: FROM/JOIN → WHERE (filtert Einzelzeilen VOR dem Gruppieren) → GROUP BY → HAVING (filtert Gruppen NACH Aggregaten wie COUNT/SUM/AVG) → SELECT → ORDER BY → LIMIT. Bei JOINs liefert INNER JOIN nur passende Paare aus beiden Tabellen; LEFT JOIN behält ALLE Zeilen der linken Tabelle (ohne Treffer rechts = NULL — ideal für „Finde Kunden OHNE Bestellung“ mit `WHERE b.id IS NULL`).',
    formulaOrSyntax:
      'SELECT k.name, COUNT(b.id) AS anzahl\nFROM kunden k\nLEFT JOIN bestellungen b ON k.id = b.kunden_id\nWHERE k.aktiv = 1\nGROUP BY k.id, k.name\nHAVING COUNT(b.id) >= 3\nORDER BY anzahl DESC;',
    workedExample:
      'Kunden ohne Ticket finden (Anti-Join): `SELECT k.name FROM kunden k LEFT JOIN tickets t ON k.id = t.kunde_id WHERE t.id IS NULL;`',
    examTrap:
      'NIEMALS `= NULL` schreiben! Vergleiche mit NULL funktionieren in SQL ausschließlich mit `IS NULL` oder `IS NOT NULL`! Und Aggregatfunktionen (`COUNT`, `SUM`) gehören in `HAVING`, nicht in `WHERE`!',
    relatedIds: ['lex_erm_kardinalitaeten', 'lex_normalisierung_3nf', 'lex_acid_indizes'],
  },
  {
    id: 'lex_acid_indizes',
    term: 'ACID-Transaktionen, Indizes & Views (Sichten)',
    aliases: ['Atomicity', 'Consistency', 'Isolation', 'Durability', 'B-Tree', 'Full Table Scan'],
    letter: 'A',
    category: 'db_dev_uml',
    examParts: ['AP2-T2'],
    lernfelder: ['LF 8'],
    shortDef: 'Garantien für fehlersichere Datenbanktransaktionen (ACID) sowie Performance- und Sicherheitswerkzeuge (Index & View).',
    deepDive:
      'Das ACID-Prinzip sichert verlässliche Transaktionen (z. B. Banküberweisung: Abbuchen + Gutschreiben): Atomicity (Alles-oder-Nichts: bei Fehler komplettes ROLLBACK), Consistency (Datenbank bleibt nach Regeln/Constraints konsistent), Isolation (parallele Transaktionen stören sich nicht gegenseitig), Durability (nach COMMIT bleiben Daten auch bei Stromausfall dauerhaft gespeichert). Ein Index (meist B-Tree) wirkt wie ein Stichwortverzeichnis und beschleunigt `WHERE`-, `JOIN`- und `ORDER BY`-Abfragen drastisch (vermeidet Full Table Scan), verlangsamt aber leicht `INSERT/UPDATE/DELETE` und braucht Speicher. Eine View ist eine gespeicherte `SELECT`-Abfrage (virtuelle Tabelle), um sensible Spalten (z. B. Gehalt/Passworthash) vor bestimmten Nutzern zu verbergen.',
    formulaOrSyntax:
      'A = Atomicity (Alles oder Nichts: COMMIT / ROLLBACK)\nC = Consistency (Constraints & FK bleiben gültig)\nI = Isolation (parallele Transaktionen getrennt)\nD = Durability (dauerhaft im Log/auf Disk)\nCREATE INDEX idx_kunde_plz ON kunden(plz);',
    workedExample:
      'Personalabteilung soll Namen & E-Mails sehen, aber KEINE Gehälter → `CREATE VIEW v_kontakt AS SELECT name, email FROM mitarbeiter;` + `GRANT SELECT ON v_kontakt TO support;`',
    examTrap:
      'Zu viele Indizes auf einer Tabelle mit tausenden Schreibvorgängen pro Sekunde bremsen `INSERT/UPDATE` stark aus, weil jeder Index mitgepflegt werden muss!',
    relatedIds: ['lex_sql_komplett', 'lex_erm_kardinalitaeten'],
  },
  {
    id: 'lex_pap_struktogramm',
    term: 'PAP (DIN 66001), Struktogramm (Nassi-Shneiderman) & Pseudocode',
    aliases: ['Programmablaufplan', 'Kontrollstrukturen', 'Kopfgesteuerte Schleife', 'Fußgesteuerte Schleife', 'Schreibtischtest'],
    letter: 'P',
    category: 'db_dev_uml',
    examParts: ['AP1', 'AP2-T2'],
    lernfelder: ['LF 5'],
    shortDef: 'Grafische und textuelle Darstellungsformen für Algorithmen und Skriptlogik in IHK-Prüfungen inklusive Schreibtischtest (Trace-Tabelle).',
    deepDive:
      'Jeder Algorithmus lässt sich aus drei elementaren Kontrollstrukturen aufbauen: 1) Sequenz (Anweisungen nacheinander), 2) Verzweigung/Selektion (IF/ELSE oder Mehrfachauswahl SWITCH/CASE), 3) Schleife/Iteration: Zählschleife (`FOR`), kopfgesteuerte Schleife (`WHILE` — Bedingung wird VOR dem Rumpf geprüft → 0 bis n Durchläufe!) und fußgesteuerte Schleife (`DO...WHILE` — Bedingung NACH dem Rumpf → MINDESTENS 1 Durchlauf!). Im PAP (DIN 66001) gilt: Oval = Start/Ende, Rechteck = Verarbeitung, Parallelogramm = Ein-/Ausgabe, Raute = Verzweigung (Ja/Nein). Ein Struktogramm (Nassi-Shneiderman) nutzt verschachtelte Kästen ohne Pfeile (kein Spaghetti-Code!). Mit einer Trace-Tabelle (Schreibtischtest) verfolgt man Schritt für Schritt jede Variablenänderung.',
    formulaOrSyntax:
      'PAP-Symbole: Oval (Start/Stop) · Parallelogramm (E/A) · Rechteck (Aktion) · Raute (Entscheidung)\nKopfgesteuert (WHILE):  0..n Durchläufe (Prüfung oben)\nFußgesteuert (DO-WHILE): 1..n Durchläufe (Prüfung unten)\nZählschleife (FOR):     bekannte Anzahl Durchläufe',
    workedExample:
      'Array-Durchlauf `for i = 0 bis laenge(arr) - 1`: Achtung auf 0-basierte Indizes (`arr[0]` ist das erste Element, `arr[laenge - 1]` das letzte)!',
    examTrap:
      'Häufigster Fehler in PAP/Pseudocode-Aufgaben: Off-by-One-Fehler (`<= laenge` statt `< laenge`) und vergessenes Inkrementieren der Zählvariable in einer `WHILE`-Schleife (Endlosschleife)!',
    relatedIds: ['lex_uml_oop', 'lex_http_rest_api'],
  },
  {
    id: 'lex_uml_oop',
    term: 'UML-Diagramme & Objektorientierung (OOP)',
    aliases: ['Klassendiagramm', 'Use-Case', 'Aktivitätsdiagramm', 'Sequenzdiagramm', 'Kapselung', 'Vererbung', 'Polymorphie'],
    letter: 'U',
    category: 'db_dev_uml',
    examParts: ['AP2-T2'],
    lernfelder: ['LF 5', 'LF 8'],
    shortDef: 'Standardisierte Modellierungssprache für Software- und Systemarchitektur (UML) sowie die 4 Säulen der Objektorientierung.',
    deepDive:
      'Wichtige UML-Diagramme für FISI: Anwendungsfalldiagramm (Use-Case: Akteure + Systemgrenze + `<<include>>` Pflicht / `<<extend>>` optional), Klassendiagramm (Klassen mit Sichtbarkeiten `+` public, `-` private, `#` protected, Vererbungspfeil mit leerem Dreieck, Komposition gefüllte Raute = Teil stirbt mit Ganzem, Aggregation leere Raute), Aktivitätsdiagramm (Workflows/Parallelität) und Sequenzdiagramm (zeitlicher Nachrichtenaustausch zwischen Systemen, z. B. Client ↔ Server ↔ DB). Die 4 OOP-Prinzipien: Kapselung (Attribute `private`, Zugriff per Getter/Setter), Vererbung (`extends`), Polymorphie (Vielgestaltigkeit / Überschreiben von Methoden) und Abstraktion (Interfaces / abstrakte Klassen).',
    formulaOrSyntax:
      'Sichtbarkeit im UML-Klassendiagramm:\n+ public  |  - private  |  # protected\nBeziehungen: Vererbung (──▷) · Aggregation (◇── Teil überlebt) · Komposition (◆── Teil stirbt mit)\nUse-Case: <<include>> = immer ausgeführt | <<extend>> = nur unter Bedingung',
    workedExample:
      'Komposition vs. Aggregation: Haus ◆── Raum (ohne Haus kein Raum = Komposition). Abteilung ◇── Mitarbeiter (Mitarbeiter existiert auch ohne Abteilung = Aggregation).',
    examTrap:
      'Bei `<<extend>>` zeigt der gestrichelte Pfeil VON der Erweiterung ZUM Basis-Use-Case — bei `<<include>>` VON der Basis ZUM eingebundenen Use-Case!',
    relatedIds: ['lex_pap_struktogramm', 'lex_erm_kardinalitaeten'],
  },
  {
    id: 'lex_http_rest_api',
    term: 'HTTP/HTTPS, Statuscodes, REST-APIs & JSON/XML',
    aliases: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OAuth2', 'JWT', 'Idempotenz'],
    letter: 'H',
    category: 'db_dev_uml',
    examParts: ['AP1', 'AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 5', 'LF 7', 'LF 8'],
    shortDef: 'Web-Protokollarchitektur, HTTP-Methoden, Statuscodes (2xx–5xx) und zustandslose REST-Schnittstellen mit JSON-Datenaustausch.',
    deepDive:
      'REST (Representational State Transfer) nutzt Standard-HTTP-Verben auf eindeutige Ressourcen-URLs (z. B. `/api/v1/devices/42`): GET (lesen, sicher & idempotent), POST (neu anlegen, NICHT idempotent), PUT (vollständig ersetzen, idempotent), PATCH (teilweise aktualisieren), DELETE (löschen). REST ist zustandslos (Stateless) — jede Anfrage trägt ihre Authentifizierung mit (z. B. Bearer JWT / OAuth2-Token im `Authorization`-Header). JSON ist heute gegenüber XML wegen geringerer Dateigröße und direkter JavaScript-Kompatibilität der Standard (XML bietet dafür strikte Schema-Prüfung per XSD).',
    formulaOrSyntax:
      '200 OK · 201 Created · 204 No Content\n301 Moved Permanently · 304 Not Modified\n400 Bad Request · 401 Unauthorized (kein Login) · 403 Forbidden (keine Rechte) · 404 Not Found\n500 Internal Server Error · 502 Bad Gateway · 503 Service Unavailable',
    workedExample:
      'Unterschied 401 vs. 403: Ohne gültigen API-Token liefert der Server `401 Unauthorized`. Mit gültigem Azubi-Token auf `/api/admin/delete` liefert er `403 Forbidden`!',
    examTrap:
      'GET-Anfragen dürfen serverseitig KEINE Daten verändern oder löschen (und Passwörter niemals als GET-URL-Parameter senden — sie landen in Server-Logs & Browser-History)!',
    relatedIds: ['lex_owasp_websecurity', 'lex_reverse_proxy_lb', 'lex_cps_iot_mqtt'],
  },

  // =========================================================================
  // BWL, PROJEKTMANAGEMENT, WISO, ARBEITS- & GESELLSCHAFTSRECHT
  // =========================================================================
  {
    id: 'lex_projektmanagement_phasen',
    term: 'Projektmanagement: Magisches Dreieck, Wasserfall, Scrum & Kanban',
    aliases: ['Lastenheft', 'Pflichtenheft', 'SMART', 'Sprint', 'Product Owner', 'Scrum Master', 'Meilenstein'],
    letter: 'P',
    category: 'bwl_wiso_law',
    examParts: ['AP1', 'AP2-T1', 'WiSo', 'Projekt'],
    lernfelder: ['LF 6', 'LF 12'],
    shortDef: 'Klassische und agile Vorgehensmodelle für IT-Projekte inkl. Zieldefinition (SMART), Anforderungsdokumenten und Rollen.',
    deepDive:
      'Ein Projekt ist einmalig, zeitlich befristet, zielgerichtet, ressourcenbegrenzt und komplex (DIN 69901). Im Magischen Dreieck (Zeit, Kosten, Qualität/Leistung) beeinflusst jede Änderung einer Ecke die anderen beiden! Projektziele werden SMART formuliert (Spezifisch, Messbar, Akzeptiert/Attraktiv, Realistisch, Terminiert). Lastenheft = WAS und WOFÜR der Auftraggeber will; Pflichtenheft = WIE und WOMIT der Auftragnehmer es technisch umsetzt. Das klassische Wasserfallmodell durchläuft feste Phasen (Analyse → Entwurf → Umsetzung → Test → Betrieb) — gut bei stabilen Anforderungen, aber unflexibel bei Änderungen. Agiles Scrum liefert in kurzen Sprints (1–4 Wochen) lauffähige Inkremente mit drei festen Rollen: Product Owner (verantwortet Product Backlog / Was & Priorität), Scrum Master (Methoden-Coach, beseitigt Hindernisse — KEIN disziplinarischer Chef!) und Entwicklungsteam (selbstorganisiert, Wie). Kanban visualisiert Aufgaben auf einem Board mit WIP-Limits (Work in Progress).',
    formulaOrSyntax:
      'SMART: Spezifisch · Messbar · Attraktiv/Akzeptiert · Realistisch · Terminiert\nLastenheft (Auftraggeber: WAS?)  →  Pflichtenheft (Auftragnehmer: WIE?)\nScrum-Rollen: Product Owner · Scrum Master · Developers\nScrum-Events: Sprint Planning · Daily Scrum (15 Min.) · Sprint Review · Sprint Retrospective',
    workedExample:
      'Unterschied Review vs. Retrospektive: Im Sprint Review wird das PRODUKT (Inkrement) mit dem Kunden/Stakeholdern begutachtet; in der Retrospektive verbessert das Team intern seine ZUSAMMENARBEIT und Prozesse!',
    examTrap:
      'Der Scrum Master ist KEIN klassischer Projektleiter, der Aufgaben zuteilt oder Budgets verantwortet — er ist Servant Leader für den Scrum-Prozess!',
    relatedIds: ['lex_netzplantechnik_cpm', 'lex_gantt_meilenstein', 'lex_ihk_projektarbeit'],
  },
  {
    id: 'lex_gantt_meilenstein',
    term: 'Projektstrukturplan (PSP), Gantt-Diagramm & Meilensteine',
    aliases: ['Arbeitspaket', 'Balkendiagramm', 'Kritischer Meilenstein', 'Soll-Ist-Vergleich'],
    letter: 'G',
    category: 'bwl_wiso_law',
    examParts: ['AP1', 'Projekt'],
    lernfelder: ['LF 12'],
    shortDef: 'Hierarchische Zerlegung eines Projekts in Arbeitspakete (PSP) sowie zeitliche Balkendarstellung mit Prüfpunkten (Gantt & Meilensteine).',
    deepDive:
      'Der Projektstrukturplan (PSP) gliedert ein Projekt hierarchisch (phasen- oder objektorientiert) in überschaubare Teilaufgaben und Arbeitspakete (unterste Ebene, mit genau einem Verantwortlichen und Aufwandsschätzung). Das Gantt-Diagramm stellt diese Arbeitspakete als waagerechte Balken auf einer Zeitachse dar — Abhängigkeiten sind per Pfeil sichtbar. Ein Meilenstein hat die Dauer 0 Tage (Raute im Gantt): Er markiert ein wichtiges Zwischenergebnis oder einen Freigabepunkt (z. B. „M2: Soll-Konzept vom Kunden abgenommen“), an dem Soll- und Ist-Stand verglichen werden.',
    formulaOrSyntax:
      'PSP: Projekt → Teilprojekte/Phasen → Arbeitspakete (kleinste planbare Einheit)\nMeilenstein: Dauer = 0 Tage (Prüf- und Entscheidungspunkt)',
    workedExample:
      'In der IHK-Oldenburg-Projektdoku (40 Stunden): Phasenplan mit Soll- vs. Ist-Stunden + Begründung jeder Abweichung (z. B. +1,5 h wegen unerwartetem Treiberproblem, kompensiert durch schnellere Doku).',
    examTrap:
      'Ein Meilenstein hat IMMER die Dauer 0 (es ist ein Ereignis/Zeitpunkt, keine Tätigkeit)!',
    relatedIds: ['lex_netzplantechnik_cpm', 'lex_projektmanagement_phasen', 'lex_ihk_projektarbeit'],
  },
  {
    id: 'lex_bbig_ausbildung',
    term: 'BBiG: Ausbildungsvertrag, Probezeit, Pflichten & Kündigung',
    aliases: ['Berufsbildungsgesetz', 'Probezeit 1–4 Monate', 'Ausbildungsnachweis', 'Berichtsheft', 'Übernahme'],
    letter: 'B',
    category: 'bwl_wiso_law',
    examParts: ['WiSo'],
    lernfelder: ['LF 1'],
    shortDef: 'Gesetzliche Regeln der dualen Berufsausbildung nach BBiG — eines der am häufigsten geprüften WiSo-Themen!',
    deepDive:
      'Das Berufsbildungsgesetz (BBiG) regelt Rechte und Pflichten im dualen System (Betrieb + Berufsschule, Überwachung durch zuständige Stelle = IHK Oldenburg). Die Probezeit MUSS mindestens 1 Monat und darf höchstens 4 Monate betragen (§ 20 BBiG). Während der Probezeit können BEIDE Seiten jederzeit fristlos und ohne Angabe von Gründen schriftlich kündigen (§ 22 Abs. 1). NACH der Probezeit genießt der Azubi extrem starken Kündigungsschutz: Der Betrieb darf nur noch aus wichtigem Grund (fristlos, z. B. Diebstahl, beharrliche Arbeitsverweigerung nach Abmahnung) kündigen! Der Azubi darf nach der Probezeit zusätzlich ordentlich mit 4 Wochen Frist kündigen, wenn er die Ausbildung aufgibt oder den Beruf wechselt (NICHT einfach zum Betriebswechsel im selben Beruf — dafür braucht es einen Aufhebungsvertrag!). Bei Nichtbestehen der Prüfung verlängert sich das Ausbildungsverhältnis auf Verlangen des Azubis bis zur nächsten Wiederholungsprüfung, höchstens um 1 Jahr (§ 21 Abs. 3).',
    formulaOrSyntax:
      'Probezeit (§ 20 BBiG): 1 bis 4 Monate → Kündigung jederzeit fristlos, ohne Grund (schriftlich!)\nNach Probezeit (§ 22 BBiG):\n  • Betrieb: NUR fristlos aus wichtigem Grund (schriftlich + Grund nennen!)\n  • Azubi: fristlos aus wichtigem Grund ODER 4 Wochen bei Berufsaufgabe/-wechsel\nPrüfung bestanden (§ 21 Abs. 2): Ausbildung endet mit Bekanntgabe des Ergebnisses durch den Prüfungsausschuss!',
    workedExample:
      'Ein Azubi besteht das Fachgespräch am 18. Juni, obwohl im Vertrag der 31. Juli steht → Die Ausbildung endet sofort am 18. Juni! Arbeitet er am 19. Juni mit Wissen des Chefs weiter, entsteht automatisch ein unbefristetes Arbeitsverhältnis (§ 24 BBiG)!',
    examTrap:
      'Schriftform (§ 623 BGB) bedeutet eigenhändige Unterschrift auf Papier — eine Kündigung per E-Mail, WhatsApp oder SMS ist rechtlich UNWIRKSAM!',
    relatedIds: ['lex_arbeitsrecht_bgb_kschg', 'lex_betrvg_jav', 'lex_sozialversicherung'],
  },
  {
    id: 'lex_arbeitsrecht_bgb_kschg',
    term: 'Arbeitsrecht: BGB § 622, KSchG, ArbZG, BUrlG & JArbSchG',
    aliases: ['Kündigungsfrist', 'Kündigungsschutzgesetz', 'Abmahnung', 'Urlaub', 'Arbeitszeitgesetz', 'Zeugnis'],
    letter: 'A',
    category: 'bwl_wiso_law',
    examParts: ['WiSo'],
    lernfelder: ['LF 1'],
    shortDef: 'Schutzgesetze für reguläre Arbeitnehmer: Kündigungsfristen, Kündigungsschutz, Arbeitszeiten, Mindesturlaub und Arbeitszeugnis.',
    deepDive:
      'Nach § 622 BGB beträgt die gesetzliche Grundkündigungsfrist 4 Wochen zum 15. oder zum Monatsende (in einer max. 6-monatigen Probezeit: 2 Wochen). Bei längerer Betriebszugehörigkeit verlängert sich die Frist für Kündigungen durch den Arbeitgeber gestaffelt (ab 2 J. = 1 Monat, ab 5 J. = 2 Monate … bis 7 Monate ab 20 J.). Das Kündigungsschutzgesetz (KSchG) greift ab > 6 Monaten Betriebszugehörigkeit in Betrieben mit > 10 Vollzeit-Mitarbeitern: Ordentliche Kündigungen sind dann nur noch personen-, verhaltens- (meist nach vorheriger Abmahnung!) oder betriebsbedingt (Sozialauswahl!) zulässig. Besonderer Kündigungsschutz gilt u. a. für Schwangere (MuSchG), Elternzeit, Schwerbehinderte (SGB IX) und Betriebsräte. Arbeitszeitgesetz (ArbZG): max. 8 h werktäglich (ausnahmsweise 10 h bei Ausgleich innerhalb von 6 Monaten), Pause ab > 6 h = 30 Min., ab > 9 h = 45 Min., mind. 11 h ununterbrochene Ruhezeit. Bundesurlaubsgesetz (BUrlG): mind. 24 Werktage bei 6-Tage-Woche = 20 Arbeitstage bei 5-Tage-Woche.',
    formulaOrSyntax:
      'BGB § 622: Grundfrist 4 Wochen zum 15. oder Monatsende (Probezeit max. 6 Mon.: 2 Wochen)\nKSchG: > 6 Monate im Betrieb UND > 10 Vollzeit-MA → nur personen-, verhaltens- oder betriebsbedingt\nArbZG: 8 h/Tag (max. 10 h mit Ausgleich) · Pause 30 Min. (> 6 h) / 45 Min. (> 9 h) · 11 h Ruhezeit\nBUrlG: min. 20 Arbeitstage (5-Tage-Woche) bzw. 24 Werktage (6-Tage-Woche)',
    workedExample:
      'Mitarbeiter erhält am 10. Mai eine Kündigung (KSchG gilt) → Gegen eine sozial ungerechtfertigte Kündigung muss er innerhalb von 3 Wochen Kündigungsschutzklage beim Arbeitsgericht einreichen!',
    examTrap:
      'Vor einer verhaltensbedingten Kündigung (z. B. wiederholtes Zuspätkommen) ist fast immer eine vorherige ABMAHNUNG erforderlich — bei schweren Vertrauensbrüchen (Diebstahl, Arbeitszeitbetrug) kann auch sofort fristlos gekündigt werden.',
    relatedIds: ['lex_bbig_ausbildung', 'lex_betrvg_jav', 'lex_tarifrecht_streik'],
  },
  {
    id: 'lex_betrvg_jav',
    term: 'Mitbestimmung: Betriebsrat (BetrVG) & JAV',
    aliases: ['Betriebsverfassungsgesetz', '§ 87 Abs. 1 Nr. 6', 'Jugend- und Auszubildendenvertretung', 'Betriebsvereinbarung'],
    letter: 'M',
    category: 'bwl_wiso_law',
    examParts: ['WiSo', 'AP2-T2'],
    lernfelder: ['LF 1', 'LF 11'],
    shortDef: 'Innerbetriebliche Arbeitnehmervertretung, ihre Wahlvoraussetzungen und zwingende Mitbestimmungsrechte bei IT-Systemen.',
    deepDive:
      'Ein Betriebsrat (BR) kann in Betrieben mit mindestens 5 ständigen wahlberechtigten Arbeitnehmern (davon 3 wählbar, mind. 6 Monate im Betrieb) gewählt werden (Amtszeit: 4 Jahre). Besonders wichtig für Fachinformatiker ist § 87 Abs. 1 Nr. 6 BetrVG: Der Betriebsrat hat ein zwingendes Mitbestimmungsrecht bei der Einführung und Anwendung technischer Einrichtungen, die dazu bestimmt (oder objektiv geeignet!) sind, Verhalten oder Leistung der Arbeitnehmer zu überwachen (z. B. Monitoring-Tools, Proxy-Logs, Zeiterfassung, Telefondaten, Microsoft 365 Analytics)! Außerdem muss der BR vor JEDER Kündigung angehört werden (§ 102 BetrVG — sonst ist sie unwirksam!). Eine JAV (Jugend- und Auszubildendenvertretung, Amtszeit 2 Jahre) kann gewählt werden, wenn es bereits einen BR gibt UND mind. 5 jugendliche Arbeitnehmer (< 18) oder Azubis (< 25) im Betrieb sind.',
    formulaOrSyntax:
      'Betriebsrat: ab 5 wahlberechtigten MA (3 wählbar) · Amtszeit 4 Jahre\nJAV:         setzt BR voraus + mind. 5 MA < 18 J. oder Azubis < 25 J. · Amtszeit 2 Jahre\n§ 87 (1) Nr. 6 BetrVG: Zwingende Mitbestimmung bei IT-Überwachungssystemen!\n§ 102 BetrVG: Anhörung des BR vor jeder Kündigung (1 Woche ordentlich / 3 Tage fristlos)',
    workedExample:
      'Die IT will eine neue Firewall mit personenbezogenem URL-Logging einführen → Ohne vorherige Zustimmung/Betriebsvereinbarung mit dem Betriebsrat (§ 87 Abs. 1 Nr. 6 BetrVG) darf das Logging nicht produktiv geschaltet werden!',
    examTrap:
      'Der Betriebsrat darf KEINE Löhne/Tarifverträge aushandeln (Tarifvorbehalt § 77 Abs. 3 BetrVG) und KEINE Streiks ausrufen (Friedenspflicht) — das ist allein Aufgabe der Gewerkschaften!',
    relatedIds: ['lex_tarifrecht_streik', 'lex_bbig_ausbildung', 'lex_dsgvo_grundlagen'],
  },
  {
    id: 'lex_tarifrecht_streik',
    term: 'Tarifautonomie, Tarifverträge & Arbeitskampf (Streik/Aussperrung)',
    aliases: ['Gewerkschaft', 'Arbeitgeberverband', 'Manteltarifvertrag', 'Günstigkeitsprinzip', 'Urabstimmung'],
    letter: 'T',
    category: 'bwl_wiso_law',
    examParts: ['WiSo'],
    lernfelder: ['LF 1'],
    shortDef: 'Verfassungsrechtlich geschützte Aushandlung von Löhnen und Arbeitsbedingungen durch Gewerkschaften und Arbeitgeberverbände ohne Staatseingriff.',
    deepDive:
      'Tarifautonomie (Art. 9 Abs. 3 GG) bedeutet, dass Gewerkschaften und Arbeitgeberverbände eigenständig Tarifverträge schließen: Manteltarifvertrag (langfristig: Arbeitszeit, Urlaub, Kündigungsfristen) und Lohn-/Gehaltstarifvertrag (kurzfristig: Vergütung). Nach dem Günstigkeitsprinzip darf ein Einzelarbeitsvertrag vom Tarifvertrag NUR ZUGUNSTEN des Arbeitnehmers abweichen (z. B. mehr Urlaub oder mehr Gehalt, niemals weniger!). Während der Laufzeit herrscht Friedenspflicht. Ein rechtmäßiger Streik erfordert: 1) Ende der Friedenspflicht, 2) Scheitern der Verhandlungen/Schlichtung, 3) Urabstimmung (meist ≥ 75 % Zustimmung der Gewerkschaftsmitglieder), 4) Streikaufruf durch die Gewerkschaft. Gegenmaßnahme der Arbeitgeber ist die Aussperrung.',
    formulaOrSyntax:
      'Normenpyramide (von oben nach unten, Günstigkeitsprinzip gilt nach unten):\nEU-Recht / Grundgesetz → Gesetze (BGB/ArbZG) → Tarifvertrag → Betriebsvereinbarung → Arbeitsvertrag',
    workedExample:
      'Tarifvertrag sieht 30 Tage Urlaub vor, Arbeitsvertrag nur 26 Tage (beide Seiten tarifgebunden) → Es gelten zwingend die 30 Tage (Günstigkeitsprinzip)!',
    examTrap:
      'Wilde Streiks (ohne Gewerkschaft) und politische Streiks sind in Deutschland rechtswidrig! Beamte haben kein Streikrecht.',
    relatedIds: ['lex_betrvg_jav', 'lex_arbeitsrecht_bgb_kschg'],
  },
  {
    id: 'lex_sozialversicherung',
    term: '5 Säulen der Sozialversicherung & Brutto-Netto-Abrechnung',
    aliases: ['KV', 'PV', 'RV', 'AV', 'UV', 'Berufsgenossenschaft', 'Solidaritätsprinzip', 'Beitragsbemessungsgrenze'],
    letter: 'S',
    category: 'bwl_wiso_law',
    examParts: ['WiSo'],
    lernfelder: ['LF 1'],
    shortDef: 'Das gesetzliche soziale Sicherungssystem Deutschlands (KV, PV, RV, AV, UV), Finanzierungsträger und Abzüge vom Bruttogehalt.',
    deepDive:
      'Die fünf Zweige der gesetzlichen Sozialversicherung folgen dem Solidaritätsprinzip (Beitrag nach Einkommen, Leistung nach Bedarf): 1) Krankenversicherung (KV, paritätisch AG/AN inkl. Zusatzbeitrag), 2) Pflegeversicherung (PV, AG/AN + Beitragszuschlag für Kinderlose ab 23 J. allein durch AN), 3) Rentenversicherung (RV, paritätisch 50/50), 4) Arbeitslosenversicherung (AV, paritätisch 50/50), 5) Gesetzliche Unfallversicherung (UV — Berufsgenossenschaften: schützt bei Arbeitsunfällen, Wegeunfällen und Berufskrankheiten, wird zu 100 % ALLEIN vom Arbeitgeber bezahlt!). Vom Bruttogehalt gehen Lohnsteuer (nach Steuerklasse I–VI), ggf. Kirchensteuer/Soli sowie der AN-Anteil an KV, PV, RV und AV ab → Nettogehalt.',
    formulaOrSyntax:
      'Paritätisch (AG + AN): Kranken- (KV), Pflege- (PV), Renten- (RV), Arbeitslosenversicherung (AV)\n100 % Arbeitgeber:     Gesetzliche Unfallversicherung (UV / Berufsgenossenschaft)\nNetto = Brutto − Steuern (LSt, KiSt, ggf. Soli) − AN-Sozialabgaben (KV, PV, RV, AV)',
    workedExample:
      'Wegeunfall: Direkter Weg zur Arbeit oder Berufsschule ist über die gesetzliche Unfallversicherung (BG) versichert — ein privater Umweg zum Einkaufen unterbricht den Versicherungsschutz!',
    examTrap:
      'Häufigste WiSo-Fangfrage: „Welche Sozialversicherung zahlt der Arbeitgeber zu 100 % allein?“ → Antwort: Unfallversicherung (UV)!',
    relatedIds: ['lex_bbig_ausbildung', 'lex_rechtsformen'],
  },
  {
    id: 'lex_vertragsrecht_bgb',
    term: 'Vertragsrecht (BGB): Kauf-, Werk-, Dienstvertrag, Gewährleistung & Garantie',
    aliases: ['§ 433', '§ 611', '§ 631', 'Mängelhaftung', 'Nacherfüllung', 'Beweislastumkehr', 'AGB'],
    letter: 'V',
    category: 'bwl_wiso_law',
    examParts: ['AP1', 'WiSo'],
    lernfelder: ['LF 1', 'LF 2'],
    shortDef: 'Abgrenzung der wichtigsten IT-Vertragstypen im BGB sowie gesetzliche Gewährleistung (Sachmängelhaftung) vs. freiwillige Garantie.',
    deepDive:
      'Ein Vertrag kommt durch zwei übereinstimmende Willenserklärungen (Antrag + Annahme) zustande. Wichtige Vertragstypen in der IT: 1) Kaufvertrag (§ 433 BGB): Übereignung einer Sache (z. B. Hardware, Standardsoftware). 2) Werkvertrag (§ 631 BGB): Geschuldet wird ein konkreter ERFOLG (z. B. fertige Netzwerkinstallation, individuelle Software) → erfordert förmliche Abnahme! 3) Dienstvertrag (§ 611 BGB): Geschuldet wird nur die fachgerechte TÄTIGKEIT ohne Erfolgsgarantie (z. B. IT-Beratung, Support-Stunden, Schulung). Bei mangelhafter Ware gilt die gesetzliche Gewährleistung (2 Jahre ab Übergabe, B2C): Zuerst hat der Käufer ein Recht auf Nacherfüllung (Nachbesserung/Reparatur oder Nachlieferung). Schlägt diese 2× fehl oder wird verweigert, folgen Rücktritt, Minderung oder Schadensersatz. Im Verbrauchsgüterkauf (B2C) gilt seit 2022 eine 12-monatige Beweislastumkehr zugunsten des Käufers! Eine Garantie ist dagegen eine rein freiwillige Zusatzleistung (meist des Herstellers).',
    formulaOrSyntax:
      'Werkvertrag (§ 631):  Erfolg geschuldet + Abnahme (z. B. Firewall-Projekt, Kabelbau)\nDienstvertrag (§ 611): Tätigkeit geschuldet (z. B. Consulting, Hotline, Arbeitsvertrag)\nGewährleistung: 24 Monate gesetzlich gegen Verkäufer (12 Mon. Beweislastumkehr B2C)\nGarantie:       Freiwillige Zusatzleistung (Bedingungen frei definierbar)',
    workedExample:
      'Unterschied Vorrang der Nacherfüllung: Nach 4 Monaten fällt ein neuer Monitor aus → Kunde kann NICHT sofort Geld zurück verlangen, sondern muss erst Nacherfüllung (Reparatur/Tausch) gewähren!',
    examTrap:
      'Bei „Freibleibend“-Zusatz oder Katalog/Onlineshop-Anzeige liegt rechtlich noch KEIN verbindliches Angebot vor, sondern nur eine „invitatio ad offerendum“ (Aufforderung zur Abgabe eines Angebots)!',
    relatedIds: ['lex_bezugskalkulation', 'lex_rechtsformen'],
  },
  {
    id: 'lex_rechtsformen',
    term: 'Rechtsformen (e.K., GbR, OHG, KG, GmbH, UG & AG) + Vollmachten',
    aliases: ['Haftung', 'Stammkapital', 'Handelsregister', 'Prokura', 'Handlungsvollmacht'],
    letter: 'R',
    category: 'bwl_wiso_law',
    examParts: ['WiSo'],
    lernfelder: ['LF 1'],
    shortDef: 'Vergleich von Einzelunternehmen, Personengesellschaften und Kapitalgesellschaften nach Mindestkapital, Haftung und Geschäftsführung.',
    deepDive:
      'Personengesellschaften (GbR, OHG, KG) erfordern KEIN gesetzliches Mindestkapital, aber mindestens ein Gesellschafter haftet unbeschränkt, unmittelbar und solidarisch auch mit dem Privatvermögen (bei der KG haftet der Komplementär voll, der Kommanditist nur mit seiner Einlage). Kapitalgesellschaften (GmbH, UG, AG) sind eigene juristische Personen — die Haftung ist auf das Gesellschaftsvermögen beschränkt: GmbH (25.000 € Stammkapital, 12.500 € bei Gründung einzuzahlen; Organe: Geschäftsführer + Gesellschafterversammlung), UG (haftungsbeschränkt: ab 1 € Stammkapital, aber 25 % Rücklagenpflicht bis 25.000 € erreicht sind), AG (50.000 € Grundkapital; 3 Organe: Vorstand leitet, Aufsichtsrat kontrolliert, Hauptversammlung der Aktionäre). Vollmachten: Prokura (ppa., Eintrag ins Handelsregister, fast alles außer Grundstücksverkauf/Bilanzunterschrift/Auflösung) vs. Handlungsvollmacht (i. V., für gewöhnliche Geschäfte).',
    formulaOrSyntax:
      'OHG:  kein Mindestkapital | alle Gesellschafter haften unbeschränkt privat\nKG:   Komplementär (Vollhafter, leitet) + Kommanditist (Teilhafter, nur Einlage)\nGmbH: 25.000 € Stammkapital | beschränkte Haftung | Geschäftsführer + Gesellschaftervers.\nUG:   ab 1 € | 25 % Jahresgewinn in Rücklage bis 25.000 €\nAG:   50.000 € Grundkapital | Vorstand (leitet) + Aufsichtsrat (prüft) + Hauptversammlung',
    workedExample:
      'Merkspruch KG: „Komplementär = komplett“ (haftet komplett mit Privatvermögen), „Kommanditist = Konto/Kapital“ (haftet nur bis zur Einlage).',
    examTrap:
      'Auch ein Prokurist (ppa.) darf OHNE besondere Ermächtigung KEINE Grundstücke verkaufen/belasten, den Jahresabschluss nicht unterschreiben und keine neuen Prokuristen ernennen!',
    relatedIds: ['lex_vertragsrecht_bgb', 'lex_sozialversicherung'],
  },

  // =========================================================================
  // IHK OLDENBURG: PRÜFUNGSORDNUNG, PROJEKTARBEIT, FACHGESPRÄCH & OPERATOREN
  // =========================================================================
  {
    id: 'lex_ihk_ao2020_gewichtung',
    term: 'IHK Oldenburg: Gestreckte Abschlussprüfung (AO 2020) & Bestehensregeln',
    aliases: ['AP1', 'AP2', 'Gewichtung', 'Sperrfach', 'Mündliche Ergänzungsprüfung', 'Notenschlüssel'],
    letter: 'I',
    category: 'ihk_oldenburg',
    examParts: ['AP1', 'AP2-T1', 'AP2-T2', 'WiSo', 'Projekt'],
    lernfelder: ['LF 1', 'LF 12'],
    shortDef: 'Verbindliche Gewichtung aller 5 Prüfungsteile sowie die offiziellen Bestehensvoraussetzungen für Fachinformatiker Systemintegration nach AO 2020.',
    deepDive:
      'In der gestreckten Abschlussprüfung (AO 2020) zählt AP1 (im 4. Ausbildungssemester: „Einrichten eines IT-Arbeitsplatzes“) bereits 20 % der Gesamtnote — sie ist NICHT separat wiederholbar, geht aber fest ins Gesamtergebnis ein. AP2 am Ende der Ausbildung zählt 80 %: Betriebliche Projektarbeit (Doku + Präsentation + Fachgespräch) = 50 %; Planen & Umsetzen eines Projekts der Systemintegration (AP2 Teil 1) = 10 %; Konzeption & Administration von IT-Systemen (AP2 Teil 2) = 10 %; WiSo = 10 %. Bestehensregeln: 1) Gesamtergebnis (AP1 + AP2) ≥ 50 Punkte; 2) Projektarbeit ≥ 50 Punkte (Sperrfach!); 3) Mindestens 3 der 4 übrigen Bereiche ≥ 50 Punkte (max. ein „mangelhaft“ 30–49 Pkt. erlaubt); 4) KEIN Bereich „ungenügend“ (< 30 Punkte)! Eine mündliche Ergänzungsprüfung (15 Min.) ist möglich, wenn genau ein schriftlicher AP2-Bereich mangelhaft ist und den Ausschlag fürs Bestehen gibt.',
    formulaOrSyntax:
      'Gesamtnote = 20 % AP1 + 50 % Projektarbeit + 10 % AP2-T1 + 10 % AP2-T2 + 10 % WiSo\nBestehen: Gesamt ≥ 50 Pkt. · Projekt ≥ 50 Pkt. · max. 1× Note 5 (30–49) · 0× Note 6 (< 30)\nNoten: 92–100 = 1 · 81–91 = 2 · 67–80 = 3 · 50–66 = 4 · 30–49 = 5 · 0–29 = 6',
    workedExample:
      'AP1 = 78 Pkt., Projekt = 86 Pkt., AP2-T1 = 62 Pkt., AP2-T2 = 44 Pkt. (Note 5), WiSo = 74 Pkt.:\nGesamt = 0,2×78 + 0,5×86 + 0,1×62 + 0,1×44 + 0,1×74 = 15,6 + 43,0 + 6,2 + 4,4 + 7,4 = 76,6 → 77 Pkt. (Note 3, BESTANDEN!).',
    examTrap:
      'Wer in EINEM einzigen schriftlichen Teil unter 30 Punkte (Note 6) rutscht, fällt selbst bei 95 Punkten in der Projektarbeit durch! Deshalb NIE Aufgaben leer lassen — immer Ansätze & Formeln für Teilpunkte schreiben!',
    relatedIds: ['lex_ihk_projektarbeit', 'lex_ihk_operatoren'],
  },
  {
    id: 'lex_ihk_projektarbeit',
    term: 'IHK Oldenburg: Betriebliche Projektarbeit (40 Std., Doku & Fachgespräch)',
    aliases: ['Projektantrag', 'Projektdokumentation', 'Präsentation', 'Fachgespräch', '50 Prozent', 'Kundendoku'],
    letter: 'I',
    category: 'ihk_oldenburg',
    examParts: ['Projekt'],
    lernfelder: ['LF 12'],
    shortDef: 'Ablauf, Bewertungskriterien und Erfolgsfaktoren der 40-stündigen FISI-Projektarbeit inklusive 15-Minuten-Präsentation und 15-Minuten-Fachgespräch.',
    deepDive:
      'Die betriebliche Projektarbeit macht allein 50 % der Abschlussnote aus (25 % Dokumentation + 25 % Präsentation & Fachgespräch). Ablauf bei der IHK Oldenburg: 1) Projektantrag online im IHK-Portal einreichen (Problemstellung, Ist-Zustand, Ziel/Soll, grobe Zeitplanung exakt 40 Std., geplante Doku) → erst NACH Genehmigung starten! 2) Durchführung & Dokumentation (kompakt, fachlich tief, meist ~10–15 Seiten Kern-Doku + Anhang wie Netzplan, Testprotokoll, Kundendoku, Glossar): zwingend enthalten müssen Ist-Analyse, Soll-Konzept, kaufmännische Wirtschaftlichkeit (Amortisation/TCO/Make-or-Buy), begründete Entscheidungsmatrix (Nutzwertanalyse für mind. 2–3 Lösungen!), Umsetzung, Test/Abnahme, Datenschutz/IT-Sicherheit und Soll-Ist-Fazit. 3) Präsentation (exakt 15 Min. — zielgruppengerecht, nicht ablesen, rote Linie von Problem → Entscheidung → Nutzen). 4) Fachgespräch (ca. 15 Min. — Prüfer fragen vertiefend zu Alternativen, OSI/Security/DSGVO/Kosten und deinem Projekt).',
    formulaOrSyntax:
      'Zeitbudget FISI: exakt 40 Stunden (z. B. Analyse 4 h · Planung/NWA 7 h · Umsetzung 15 h · Test/Abnahme 5 h · Doku 9 h)\nGewichtung: 50 % Projektarbeit = 25 % Doku + 25 % (Präsentation 15 Min. + Fachgespräch 15 Min.)',
    workedExample:
      'Typische Prüferfrage im Fachgespräch: „Sie haben Lösung A gewählt — warum nicht Alternative B, und wie sichern Sie den Server gegen Ransomware und Datenschutzpannen ab?“ → Souverän auf NWA-Kriterien, 3-2-1-1-0-Backup & DSGVO Art. 32 verweisen!',
    examTrap:
      'Ein reines „Installations-Tutorial“ (Klick-Anleitung ohne eigene technische & kaufmännische Entscheidungen!) bringt schlechte Noten. Die Prüfer wollen sehen, WARUM du dich als FISI für Architektur X entschieden hast!',
    relatedIds: ['lex_ihk_ao2020_gewichtung', 'lex_nutzwertanalyse', 'lex_amortisation_tco'],
  },
  {
    id: 'lex_ihk_operatoren',
    term: 'IHK-Operatoren (Nennen, Beschreiben, Erläutern, Begründen, Vergleichen)',
    aliases: ['Aufgabenstellung', 'Bewertungsschema', 'Teilpunkte', 'Folgefehler'],
    letter: 'I',
    category: 'ihk_oldenburg',
    examParts: ['AP1', 'AP2-T1', 'AP2-T2', 'WiSo'],
    lernfelder: ['LF 1', 'LF 12'],
    shortDef: 'Verbindliche Bedeutung der IHK-Aufgabenverben — entscheidet darüber, wie ausführlich eine Antwort für volle Punktzahl formuliert sein muss.',
    deepDive:
      'Viele Prüflinge verlieren unnötig Punkte, weil sie bei „Erläutern“ oder „Begründen“ nur ein einzelnes Stichwort hinschreiben. IHK-Operatoren definieren präzise die geforderte Tiefe: „Nennen / Angeben“ = knappe Stichworte genügen. „Beschreiben“ = Ablauf, Aufbau oder Merkmale in ganzen Sätzen sachlich darstellen. „Erläutern / Erklären“ = Zusammenhänge, Ursache und Wirkung fachlich verständlich ausführen (mit Beispiel/Praxisbezug). „Begründen / Bewerten / Entscheiden“ = klare Position beziehen + stichhaltige technische/wirtschaftliche Argumente („… weil dadurch …“). „Vergleichen / Gegenüberstellen“ = Gemeinsamkeiten UND Unterschiede anhand derselben Kriterien (am besten als saubere Tabelle!). „Berechnen / Ermitteln“ = Formel + gegebene Werte + Rechenweg + Ergebnis mit Einheit (sichert Teilpunkte & Folgefehler-Anerkennung!).',
    formulaOrSyntax:
      'Nennen      → Stichworte (kurz & präzise)\nBeschreiben → Sachverhalt/Ablauf strukturiert darstellen\nErläutern   → Ursache + Wirkung + Zusammenhang ausführen\nBegründen   → Entscheidung + „weil …“ (Pro/Contra-Argument)\nBerechnen   → Formel + Rechenweg + Ergebnis MIT EINHEIT!',
    workedExample:
      'Aufgabe: „Begründen Sie, warum für den Fileserver RAID 6 statt RAID 5 gewählt wird.“\nSchlecht (1/4 Pkt.): „Sicherer.“\nTop (4/4 Pkt.): „Bei 12-TB-HDDs dauert ein Rebuild sehr lange. Fällt während des Rebuilds eine zweite Platte aus (oder tritt ein URE auf), erleidet RAID 5 Totalverlust — RAID 6 verkraftet bis zu 2 gleichzeitige Ausfälle.“',
    examTrap:
      'Bei „Nennen Sie DREI Vorteile…“ nur die 3 stärksten nennen — IHK-Korrektoren werten in der Regel nur die ersten 3 genannten Punkte (falsche Punkte vorweg kosten Chancen)!',
    relatedIds: ['lex_ihk_ao2020_gewichtung', 'lex_ihk_projektarbeit'],
  },
];
