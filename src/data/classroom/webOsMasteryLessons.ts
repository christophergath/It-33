import type { ClassroomLesson } from '../../types/classroom';

/**
 * 8 Deep Bilingual Lessons covering:
 * - Web & Programming: HTML5 & CSS3, JavaScript & DOM/Fetch, PHP & Server-Side Web,
 *   Java & OOP, SQL Deep-Dive (DDL/DML/Views/Indexes/ACID)
 * - OS & Terminal Mastery: Windows 11 Admin/Shortcuts/Groups, What is a Terminal? (Win CMD & PowerShell),
 *   Linux Terminal & Shell Mastery
 */
export const WEB_OS_MASTERY_LESSONS: ClassroomLesson[] = [
  // =========================================================================
  // 56. HTML5 & CSS3
  // =========================================================================
  {
    id: 'les_web_html_css',
    order: 56,
    stage: 'einstieg',
    lernfeld: 'lf5',
    subject: 'programmierung',
    moduleId: 'M7',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    estimatedMinutes: 16,
    title: {
      de: 'HTML5 & CSS3: Struktur, Semantik, Box-Modell, Flexbox & Grid',
      en: 'HTML5 & CSS3: Structure, Semantics, Box Model, Flexbox & Grid',
    },
    subtitle: {
      de: 'Wie Webseiten wirklich aufgebaut sind — vom ersten Tag über Formulare bis zum responsiven Layout',
      en: 'How web pages really work — from semantic tags and forms to responsive Flexbox and Grid layouts',
    },
    keyTakeaway: {
      de: 'HTML ist das Skelett (Inhalt & Bedeutung), CSS ist Kleidung & Layout (Farben, Abstände, Spalten) — beides wird sauber getrennt!',
      en: 'HTML is the skeleton (content & meaning), CSS is the styling & layout — always keep structure and presentation separate!',
    },
    learningObjectives: [
      {
        de: 'Semantische HTML5-Tags (<header>, <nav>, <main>, <article>, <footer>) und Formulare korrekt einsetzen',
        en: 'Use semantic HTML5 tags (<header>, <nav>, <main>, <article>, <footer>) and forms cleanly',
      },
      {
        de: 'Das CSS-Box-Modell (content, padding, border, margin) und Selektoren (Element, .klasse, #id) sicher anwenden',
        en: 'Apply the CSS Box Model (content, padding, border, margin) and selectors (element, .class, #id)',
      },
      {
        de: 'Moderne Layouts mit Flexbox, CSS Grid und Media Queries für Handy & Desktop unterscheiden',
        en: 'Distinguish Flexbox, CSS Grid, and Media Queries for responsive mobile & desktop layouts',
      },
    ],
    everydayAnalogy: {
      title: { de: 'Ein Haus bauen: Rohbau vs. Innenarchitektur', en: 'Building a House: Frame vs. Interior Design' },
      story: {
        de: 'Stell dir ein Haus vor: HTML sind die Wände, Türen, Fenster und die Beschriftung „Küche“ oder „Eingang“ — ohne HTML gibt es keinen Raum. CSS ist der Maler und Innenarchitekt: Wandfarbe, Fliesen, Abstand zwischen den Möbeln und ob das Sofa links oder mittig steht. JavaScript wäre später die Elektrik (Lichtschalter, Klingel).',
        en: 'Think of a house: HTML builds the walls, doors, windows, and room labels — without HTML there is no structure. CSS is the painter and interior designer choosing colors, spacing, and furniture layout. JavaScript adds electricity like light switches and doorbells.',
      },
      mapping: [
        { everyday: { de: 'Bauplan & Räume (Küche, Flur)', en: 'Blueprint & labeled rooms' }, itConcept: { de: 'Semantisches HTML5 (<header>, <main>, <nav>)', en: 'Semantic HTML5 (<header>, <main>, <nav>)' } },
        { everyday: { de: 'Wandfarbe, Tapete, Abstände', en: 'Paint, wallpaper, spacing' }, itConcept: { de: 'CSS-Regeln (color, background, padding, margin)', en: 'CSS rules (color, background, padding, margin)' } },
        { everyday: { de: 'Karton mit Polsterfolie um ein Paket', en: 'Cardboard box with bubble wrap around an item' }, itConcept: { de: 'CSS Box-Modell (Content → Padding → Border → Margin)', en: 'CSS Box Model (Content → Padding → Border → Margin)' } },
      ],
    },
    glossary: [
      { term: 'HTML5 (HyperText Markup Language)', simpleExplanation: { de: 'Auszeichnungssprache (keine Programmiersprache!), die Inhalte einer Webseite mit Tags wie <h1>, <p>, <a> strukturiert.', en: 'Markup language (not a programming language!) structuring web page content with tags like <h1>, <p>, <a>.' } },
      { term: 'CSS3 (Cascading Style Sheets)', simpleExplanation: { de: 'Gestaltungssprache für Farben, Schriftarten, Abstände und responsive Layouts. „Cascading“ bedeutet: Spezifischere Regeln überschreiben allgemeinere.', en: 'Styling language for colors, fonts, spacing, and responsive layouts. Cascading means more specific rules override general ones.' } },
      { term: 'Box-Modell', simpleExplanation: { de: 'Jedes HTML-Element ist ein Rechteck aus Inhalt (content), Innenabstand (padding), Rahmen (border) und Außenabstand (margin).', en: 'Every HTML element is a rectangle made of content, padding (inside), border, and margin (outside).' } },
      { term: 'Flexbox & Grid', simpleExplanation: { de: 'Flexbox ordnet Elemente in 1 Dimension (Zeile ODER Spalte), CSS Grid in 2 Dimensionen (Zeilen UND Spalten gleichzeitig).', en: 'Flexbox arranges items in 1D (row OR column); CSS Grid arranges them in 2D (rows AND columns).' } },
    ],
    readingSections: [
      {
        heading: { de: 'HTML5 Grundgerüst, Semantik & Formulare', en: 'HTML5 Boilerplate, Semantics & Forms' },
        paragraphs: [
          {
            de: 'Jedes gültige HTML5-Dokument startet mit <!DOCTYPE html> und teilt sich in <head> (Metadaten wie UTF-8-Zeichensatz, Titel, CSS-Verknüpfung) und <body> (sichtbarer Seiteninhalt). Statt alles in bedeutungslose <div>-Container zu packen, nutzt modernes HTML5 semantische Elemente — das hilft Screenreadern (Barrierefreiheit / BITV), Suchmaschinen und Entwicklern.',
            en: 'Every valid HTML5 document starts with <!DOCTYPE html> and splits into <head> (metadata like UTF-8, title, stylesheets) and <body> (visible content). Instead of nesting meaningless <div>s everywhere, semantic tags aid screen readers, SEO, and maintainability.',
          },
        ],
        bulletPoints: [
          { de: 'Struktur-Tags: <header>, <nav>, <main>, <section>, <article>, <aside>, <footer>.', en: 'Structural tags: <header>, <nav>, <main>, <section>, <article>, <aside>, <footer>.' },
          { de: 'Text & Medien: <h1>–<h6> (Überschriften-Hierarchie), <p>, <ul>/<ol>/<li>, <a href="...">, <img src="..." alt="Bildbeschreibung">.', en: 'Text & media: <h1>–<h6>, <p>, <ul>/<ol>/<li>, <a href="...">, <img src="..." alt="description">.' },
          { de: 'Formulare (<form action="/login" method="POST">): <label for="mail"> verknüpft mit <input id="mail" type="email" name="email" required>. Immer POST für Passwörter/Änderungen!', en: 'Forms (<form action="/login" method="POST">): pair <label for="mail"> with <input id="mail" type="email" name="email" required>. Always use POST for passwords/writes!' },
        ],
        formulaOrCommand: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>IT-Support Portal</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main><h1>Ticket erstellen</h1></main>
</body>
</html>`,
        deepDive: {
          de: 'Prüfungsdetail Barrierefreiheit (BFSG / WCAG): Jedes <img> braucht ein alt-Attribut (für Screenreader), jedes Formularfeld ein <label for="id">, und Überschriften sollten ohne Sprünge hierarchisch (h1 → h2 → h3) aufgebaut sein.',
          en: 'Exam accessibility note (WCAG): Every <img> needs an alt attribute, every input needs a linked <label for="id">, and headings should follow a strict hierarchy (h1 → h2 → h3).',
        },
      },
      {
        heading: { de: 'CSS3 Selektoren, Spezifität, Box-Modell & Responsive Design', en: 'CSS3 Selectors, Specificity, Box Model & Responsive Design' },
        paragraphs: [
          {
            de: 'CSS wählt HTML-Elemente per Selektor aus und weist ihnen Eigenschaften zu. Wenn zwei Regeln dasselbe Element treffen, entscheidet die Spezifität: Inline-Style (1000) > #id (100) > .klasse (10) > element (1). Mit box-sizing: border-box bleiben Breite und Höhe auch bei Padding und Border exakt berechenbar.',
            en: 'CSS targets elements using selectors. When two rules conflict, specificity decides: inline style (1000) > #id (100) > .class (10) > element (1). Setting box-sizing: border-box keeps width and height predictable even with padding and borders.',
          },
        ],
        bulletPoints: [
          { de: 'padding = Innenabstand (innerhalb des Rahmens) | margin = Außenabstand (zwischen zwei Boxen).', en: 'padding = inner space (inside border) | margin = outer space (between boxes).' },
          { de: 'Flexbox: display: flex; justify-content: space-between; align-items: center; gap: 1rem;.', en: 'Flexbox: display: flex; justify-content: space-between; align-items: center; gap: 1rem;.' },
          { de: 'Responsive Media Queries: @media (max-width: 768px) { .grid { grid-template-columns: 1fr; } } passt Layouts automatisch ans Smartphone an.', en: 'Responsive media queries: @media (max-width: 768px) { .grid { grid-template-columns: 1fr; } } adapts layouts to smartphones.' },
        ],
        formulaOrCommand: `.card {
  box-sizing: border-box;
  padding: 16px;
  border: 1px solid #334155;
  margin-bottom: 12px;
}
.toolbar { display: flex; justify-content: space-between; gap: 12px; }`,
        deepDive: {
          de: 'FISI-Praxisbezug: Auch Systemintegratoren konfigurieren Intranet-Dashboards, Fehlerseiten auf Nginx/Apache (502/404.html) oder Monitoring-Widgets — sicheres HTML/CSS-Basiswissen verhindert kaputte Statusseiten!',
          en: 'FISI practice note: Sysadmins regularly maintain custom Nginx/Apache error pages (502/404.html), intranet portals, and monitoring dashboards.',
        },
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_css_box',
        sentenceBefore: { de: 'Im CSS-Box-Modell bezeichnet', en: 'In the CSS Box Model,' },
        sentenceAfter: { de: 'den Innenabstand zwischen Inhalt und Rahmen.', en: 'is the inner spacing between content and border.' },
        options: [
          { de: 'padding', en: 'padding' },
          { de: 'margin', en: 'margin' },
          { de: 'outline', en: 'outline' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'padding polstert von innen (innerhalb des Rahmens), während margin außen Abstand zu Nachbarelementen schafft.',
          en: 'padding cushions inside the border, whereas margin creates outer space between neighboring elements.',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungswissen Web-Grundlagen', en: 'IHK Exam Essentials: Web Fundamentals' },
      points: [
        { de: 'HTML ist eine Auszeichnungssprache (Markup), KEINE Programmiersprache (keine Schleifen/Verzweigungen).', en: 'HTML is a markup language, NOT a programming language (no loops or conditionals).' },
        { de: 'Klassen (.btn) dürfen beliebig oft auf einer Seite vorkommen; eine ID (#header) muss pro HTML-Dokument eindeutig sein!', en: 'Classes (.btn) can be reused endlessly; an ID (#header) must be unique per HTML document!' },
        { de: 'Externe Stylesheets (<link rel="stylesheet">) werden vom Browser gecacht und trennen Design sauber vom Inhalt.', en: 'External stylesheets (<link rel="stylesheet">) are browser-cached and cleanly separate style from content.' },
      ],
    },
    interactiveLab: {
      type: 'code_uml_stepper',
      preset: 'discount_if',
      prompt: {
        de: 'Verfolge im Code-Stepper, wie saubere Struktur und Bedingungen schrittweise verarbeitet werden — genau wie Browser-Rendering und Web-Logik!',
        en: 'Trace how structured code and conditions execute step by step in the interactive stepper.',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Margin und Padding sind dasselbe — Hauptsache Abstand.“', en: '"Margin and padding are the same — both add space."' },
        rightUnderstanding: { de: 'Padding vergrößert die klickbare Fläche und übernimmt die Hintergrundfarbe der Box; Margin liegt außerhalb des Rahmens und ist transparent.', en: 'Padding expands the clickable box and carries its background color; margin sits outside the border and is transparent.' },
      },
      {
        wrongThought: { de: '„Ich benutze dieselbe id="box" für alle 10 Karten.“', en: '"I can reuse id="box" on all 10 cards."' },
        rightUnderstanding: { de: 'IDs müssen dokumentweit einmalig sein! Für wiederkehrende Elemente immer class="box" verwenden.', en: 'IDs must be unique per document! Always use class="box" for repeated elements.' },
      },
    ],
    workedExample: {
      title: { de: 'Spezifität berechnen: Welche Farbe gewinnt?', en: 'Specificity Calculation: Which Color Wins?' },
      steps: [
        { de: 'HTML-Element: <button id="save" class="btn primary">Speichern</button>', en: 'HTML element: <button id="save" class="btn primary">Save</button>' },
        { de: 'Regel A: button { color: gray; } → Spezifität (0,0,1)', en: 'Rule A: button { color: gray; } → specificity (0,0,1)' },
        { de: 'Regel B: .btn.primary { color: blue; } → Spezifität (0,2,0)', en: 'Rule B: .btn.primary { color: blue; } → specificity (0,2,0)' },
        { de: 'Regel C: #save { color: green; } → Spezifität (1,0,0)', en: 'Rule C: #save { color: green; } → specificity (1,0,0)' },
      ],
      result: { de: 'Regel C (#save → grün) gewinnt, weil eine ID (100) selbst zwei Klassen (20) schlägt.', en: 'Rule C (#save → green) wins because one ID (100) outranks two classes (20).' },
    },
    miniChecks: [
      {
        question: { de: 'Welcher CSS-Selektor wählt alle Elemente mit der Klasse "warning" aus?', en: 'Which CSS selector targets all elements with the class "warning"?' },
        options: [
          { de: '.warning', en: '.warning' },
          { de: '#warning', en: '#warning' },
          { de: 'warning', en: 'warning' },
          { de: '*warning', en: '*warning' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! Ein Punkt (.) steht für Klassen, eine Raute (#) für eindeutige IDs und kein Präfix für HTML-Elementnamen.',
          en: 'Exactly! A dot (.) selects classes, a hash (#) selects unique IDs, and no prefix targets HTML tag names.',
        },
      },
      {
        question: { de: 'Welche HTTP-Methode sollte ein HTML-Login-Formular (<form>) für Benutzername und Passwort zwingend nutzen?', en: 'Which HTTP method must an HTML login <form> use for username and password?' },
        options: [
          { de: 'POST (Daten im Request-Body, nicht in der URL-Zeile sichtbar)', en: 'POST (data in request body, not exposed in the URL bar)' },
          { de: 'GET (hängt Passwörter sichtbar an die URL an)', en: 'GET (appends passwords visibly to the URL)' },
          { de: 'DELETE', en: 'DELETE' },
          { de: 'HEAD', en: 'HEAD' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! Bei GET würden Passwörter im Klartext in Browser-Verlauf, Proxy-Logs und Server-Access-Logs landen. Immer POST + HTTPS!',
          en: 'Right! GET leaks credentials into browser history, proxy logs, and web server access logs. Always use POST + HTTPS!',
        },
      },
    ],
    feynmanKeywords: ['HTML5', 'CSS3', 'Box-Modell', 'Padding', 'Margin', 'Flexbox'],
    nextAction: { label: { de: 'Direkt ins Web- & Code-Quiz', en: 'Practice Web & Code Quiz' }, targetView: 'game-rapid-quiz' },
  },

  // =========================================================================
  // 57. JAVASCRIPT & DOM / FETCH
  // =========================================================================
  {
    id: 'les_web_javascript',
    order: 57,
    stage: 'ap1',
    lernfeld: 'lf5',
    subject: 'programmierung',
    moduleId: 'M7',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    estimatedMinutes: 17,
    title: {
      de: 'JavaScript im Browser & Backend: Variablen, DOM, Events & Fetch-APIs',
      en: 'JavaScript in Browser & Backend: Variables, DOM, Events & Fetch APIs',
    },
    subtitle: {
      de: 'Interaktive Web-Apps, JSON-REST-Abfragen und typische JavaScript-Prüfungsfallen glasklar verstanden',
      en: 'Interactive web apps, JSON REST calls, and classic JavaScript pitfalls explained clearly',
    },
    keyTakeaway: {
      de: 'JavaScript läuft direkt im Browser des Nutzers (Client-Side) — deshalb ersetzt Client-Validierung NIEMALS die Prüfung auf dem Server!',
      en: 'JavaScript runs inside the user’s browser (client-side) — so client-side validation NEVER replaces server-side checks!',
    },
    learningObjectives: [
      { de: 'const, let, Funktionen, Arrays, Objekte und den strengen Vergleich (=== statt ==) sicher nutzen', en: 'Use const, let, functions, arrays, objects, and strict equality (=== vs ==)' },
      { de: 'Das DOM (Document Object Model) verstehen und sicher mit textContent statt innerHTML manipulieren', en: 'Understand the DOM and update elements safely with textContent instead of innerHTML' },
      { de: 'Asynchrone REST-Aufrufe mit fetch() und async/await sowie JSON-Verarbeitung nachvollziehen', en: 'Trace asynchronous REST calls using fetch(), async/await, and JSON parsing' },
    ],
    everydayAnalogy: {
      title: { de: 'Die Fernbedienung für die Webseite', en: 'The Remote Control for a Web Page' },
      story: {
        de: 'Wenn HTML der Fernseher im Wohnzimmer ist und CSS das schicke Gehäuse, dann ist JavaScript die Elektronik und Fernbedienung: Drückst du einen Knopf (Event), wechselt der Sender (DOM-Änderung) oder der Fernseher holt sich das aktuelle TV-Programm aus dem Internet (fetch API), ohne dass du das ganze Gerät neu starten musst!',
        en: 'If HTML is the TV set and CSS is its sleek bezel, JavaScript is the electronics and remote: pressing a button (event) changes channels (DOM update) or loads the program guide from the internet (fetch API) without rebooting the TV!',
      },
      mapping: [
        { everyday: { de: 'Knopfdruck auf der Fernbedienung', en: 'Pressing a remote button' }, itConcept: { de: 'Event-Listener (click, input, submit)', en: 'Event Listener (click, input, submit)' } },
        { everyday: { de: 'Bildschirm-Inhalt live umschalten', en: 'Updating the live screen' }, itConcept: { de: 'DOM-Manipulation (document.querySelector)', en: 'DOM manipulation (document.querySelector)' } },
        { everyday: { de: 'Im Hintergrund Programm-Daten abrufen', en: 'Fetching guide data in background' }, itConcept: { de: 'async/await + fetch("/api/tickets")', en: 'async/await + fetch("/api/tickets")' } },
      ],
    },
    glossary: [
      { term: 'DOM (Document Object Model)', simpleExplanation: { de: 'Die Baumstruktur im Speicher des Browsers, über die JavaScript jedes HTML-Element lesen und live verändern kann.', en: 'The live tree structure in browser memory that lets JavaScript read and modify any HTML element.' } },
      { term: '=== (Strikte Gleichheit)', simpleExplanation: { de: 'Prüft Wert UND Datentyp (5 === "5" ist false). Das lockere == wandelt Typen heimlich um (5 == "5" ist true) — Fehlerquelle!', en: 'Checks value AND type (5 === "5" is false). Loose == coerces types silently (5 == "5" is true) — common bug!' } },
      { term: 'async / await & fetch()', simpleExplanation: { de: 'Moderne Art, Netzwerk-Anfragen (REST/JSON) abzuwarten, ohne dass die Webseite einfriert.', en: 'Modern way to wait for network requests (REST/JSON) without freezing the page.' } },
      { term: 'Node.js', simpleExplanation: { de: 'Laufzeitumgebung, mit der JavaScript nicht nur im Browser, sondern auch auf Servern und in CLI-Tools läuft.', en: 'Runtime enabling JavaScript to run outside the browser on servers and CLI tools.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Moderne JavaScript-Grundlagen (ES6+): Variablen, Arrays & Funktionen', en: 'Modern JavaScript (ES6+): Variables, Arrays & Functions' },
        paragraphs: [
          {
            de: 'In modernem JavaScript nutzt man grundsätzlich const (für Werte, die nicht neu zugewiesen werden) und let (für veränderliche Zähler/Zustände) — das veraltete var wird wegen seines unberechenbaren Function-Scopes vermieden. Arrays bieten mächtige Methoden wie .filter(), .map() und .find(), um Datenlisten sauber zu verarbeiten.',
            en: 'Modern JavaScript defaults to const (immutable binding) and let (block-scoped mutable variables), avoiding legacy var. Arrays provide expressive methods like .filter(), .map(), and .find() for clean data processing.',
          },
        ],
        bulletPoints: [
          { de: 'Immer === und !== statt == / != nutzen, um Type-Coercion-Bugs (z. B. "" == 0 → true) auszuschließen.', en: 'Always prefer === and !== over == / != to eliminate silent type coercion bugs.' },
          { de: 'Arrow Functions: const brutto = (netto) => netto * 1.19; — kompakt und ideal für Callbacks.', en: 'Arrow functions: const gross = (net) => net * 1.19; — concise and ideal for callbacks.' },
          { de: 'Array-Methoden: servers.filter(s => s.online).map(s => s.hostname) liefert alle laufenden Hostnamen.', en: 'Array methods: servers.filter(s => s.online).map(s => s.hostname) extracts all running hostnames.' },
        ],
        formulaOrCommand: `const servers = [{ name: "dc01", cpu: 88 }, { name: "web01", cpu: 24 }];
const critical = servers.filter((s) => s.cpu > 80);
console.log(critical[0].name); // "dc01"`,
        deepDive: {
          de: 'Security-Pflichtwissen DOM-XSS: Wenn Benutzereingaben mit element.innerHTML = userInput eingefügt werden, führt der Browser eingeschleuste <script>-Tags aus! Mit element.textContent = userInput wird alles sicher als harmloser Text gerendert.',
          en: 'Security essential (DOM-XSS): Assigning user input to element.innerHTML executes injected scripts! Using element.textContent renders it safely as plain text.',
        },
      },
      {
        heading: { de: 'DOM-Events & asynchrone REST-APIs mit fetch()', en: 'DOM Events & Asynchronous REST APIs with fetch()' },
        paragraphs: [
          {
            de: 'JavaScript im Browser arbeitet ereignisgesteuert (Event-Driven) und Single-Threaded über die Event Loop. Netzwerkabfragen per fetch() geben ein Promise zurück, das per await aufgelöst wird — während der Server antwortet, bleibt die Oberfläche flüssig bedienbar.',
            en: 'Browser JavaScript is event-driven and single-threaded via the Event Loop. Network calls via fetch() return a Promise resolved with await so the UI stays responsive while waiting for the server.',
          },
        ],
        bulletPoints: [
          { de: 'Event binden: btn.addEventListener("click", () => { ... }) statt veralteter onclick-Attribute im HTML.', en: 'Bind events via btn.addEventListener("click", () => { ... }) instead of inline onclick HTML attributes.' },
          { de: 'Immer response.ok prüfen! fetch() wirft bei HTTP 404 oder 500 keinen automatischen Fehler, sondern nur bei Netzwerkabbruch.', en: 'Always check response.ok! fetch() only rejects on network failures, NOT on HTTP 404 or 500 responses.' },
          { de: 'CORS (Cross-Origin Resource Sharing): Browser blockieren API-Anfragen an fremde Domains, wenn der Server keinen Access-Control-Allow-Origin-Header sendet.', en: 'CORS: Browsers block cross-domain API requests unless the target server sends an Access-Control-Allow-Origin header.' },
        ],
        formulaOrCommand: `async function loadStatus() {
  const res = await fetch("/api/health");
  if (!res.ok) throw new Error("HTTP " + res.status);
  const data = await res.json();
  document.querySelector("#status").textContent = data.state;
}`,
        deepDive: {
          de: 'Client vs. Server-Validierung (IHK-Klassiker): JavaScript-Prüfungen im Formular dienen nur dem Komfort (UX). Ein Angreifer kann sie in den Browser-DevTools (F12) oder per curl komplett umgehen — die eigentliche Sicherheitsprüfung muss IMMER auf dem Server stattfinden!',
          en: 'Client vs. Server validation (IHK classic): JS form checks only help UX. Attackers bypass them trivially via DevTools (F12) or curl — real validation MUST happen server-side!',
        },
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_js_xss',
        sentenceBefore: { de: 'Um DOM-XSS zu verhindern, fügt man unsicheren Benutzertext im Browser mit', en: 'To prevent DOM-XSS, untrusted user text should be inserted using' },
        sentenceAfter: { de: 'statt innerHTML in ein HTML-Element ein.', en: 'instead of innerHTML.' },
        options: [
          { de: 'textContent', en: 'textContent' },
          { de: 'eval()', en: 'eval()' },
          { de: 'document.write()', en: 'document.write()' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'textContent behandelt den Inhalt strikt als reinen Text, sodass eingeschleuste HTML-/Script-Tags nicht ausgeführt werden.',
          en: 'textContent treats input strictly as plain text so injected HTML or script tags cannot execute.',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungswissen JavaScript & Web-Architektur', en: 'IHK Exam Essentials: JavaScript & Web Architecture' },
      points: [
        { de: 'JSON.parse(str) wandelt einen JSON-Text in ein JS-Objekt um; JSON.stringify(obj) macht das Gegenteil.', en: 'JSON.parse(str) converts JSON text to a JS object; JSON.stringify(obj) serializes an object back to JSON.' },
        { de: 'Unterschied === vs. ==: 0 == "0" ist true, aber 0 === "0" ist false (unterschiedliche Datentypen).', en: 'Difference === vs. ==: 0 == "0" is true, whereas 0 === "0" is false (different types).' },
        { de: 'Client-Side-Code (HTML/CSS/JS) ist für jeden Nutzer im Browser komplett einsehbar — niemals API-Secrets oder Passwörter im Frontend-JS ablegen!', en: 'Client-side HTML/CSS/JS is completely visible to any user — never place API keys or secrets in frontend JS!' },
      ],
    },
    interactiveLab: {
      type: 'code_uml_stepper',
      preset: 'array_max',
      prompt: {
        de: 'Trainiere das schrittweise Nachvollziehen von Schleifen, Bedingungen und Variablentabellen im Code-Stepper.',
        en: 'Practice stepping through loops, conditionals, and variable trace tables in the interactive code stepper.',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Mein JavaScript prüft das Passwort-Feld — damit ist das Login sicher.“', en: '"My JavaScript checks the login input — so the form is secure."' },
        rightUnderstanding: { de: 'Jeder kann JavaScript im Browser ausschalten oder den HTTP-Request mit curl/Postman direkt manipulieren. Sicherheit entsteht nur auf dem Server!', en: 'Anyone can bypass browser JS or craft raw HTTP requests with curl/Postman. Real security must live on the server!' },
      },
      {
        wrongThought: { de: '„Java und JavaScript sind fast dieselbe Sprache.“', en: '"Java and JavaScript are basically the same language."' },
        rightUnderstanding: { de: 'Beide teilen nur den Namen aus Marketinggründen der 1990er! Java ist streng typisiert und kompiliert zu JVM-Bytecode; JavaScript ist dynamisch typisiert für Browser & Node.js.', en: 'They only share a 1990s marketing name! Java is statically typed JVM bytecode; JavaScript is dynamically typed for browsers and Node.js.' },
      },
    ],
    workedExample: {
      title: { de: 'JSON-API-Antwort filtern & sicher anzeigen', en: 'Filtering a JSON API Response & Rendering Safely' },
      steps: [
        { de: 'API liefert JSON: [{"host":"db01","up":true},{"host":"mail01","up":false}]', en: 'API returns JSON: [{"host":"db01","up":true},{"host":"mail01","up":false}]' },
        { de: 'const list = await res.json(); wandelt den JSON-Text in ein JS-Array um.', en: 'const list = await res.json(); parses JSON text into a JS array.' },
        { de: 'const down = list.filter(s => s.up === false); findet alle ausgefallenen Server.', en: 'const down = list.filter(s => s.up === false); isolates offline servers.' },
        { de: 'el.textContent = down.map(s => s.host).join(", "); schreibt das Ergebnis XSS-sicher ins DOM.', en: 'el.textContent = down.map(s => s.host).join(", "); writes the result safely to the DOM.' },
      ],
      result: { de: 'Im Status-Element erscheint exakt „mail01“ — ohne Risiko für HTML-Injection.', en: 'The status element displays "mail01" cleanly with zero HTML injection risk.' },
    },
    miniChecks: [
      {
        question: { de: 'Was liefert der JavaScript-Ausdruck `42 === "42"` zurück?', en: 'What does the JavaScript expression `42 === "42"` return?' },
        options: [
          { de: 'false (Zahl und String haben unterschiedliche Datentypen)', en: 'false (number and string have different data types)' },
          { de: 'true (weil der Zahlenwert gleich ist)', en: 'true (because the numeric value matches)' },
          { de: 'undefined', en: 'undefined' },
          { de: 'SyntaxError', en: 'SyntaxError' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! Der dreifache Operator === vergleicht strikt Wert UND Datentyp — Number !== String ergibt false.',
          en: 'Exactly! Triple equals === strictly compares value AND type — Number !== String yields false.',
        },
      },
      {
        question: { de: 'Warum dürfen Datenbank-Passwörter oder private API-Keys niemals im Browser-JavaScript stehen?', en: 'Why must database passwords or private API keys never be placed in browser JavaScript?' },
        options: [
          { de: 'Weil der gesamte JS-Quellcode an den Client-Browser ausgeliefert wird und über DevTools (F12) für jeden lesbar ist.', en: 'Because all browser JS is downloaded to the client and readable by anyone via DevTools (F12).' },
          { de: 'Weil JavaScript keine Strings länger als 16 Zeichen speichern kann.', en: 'Because JavaScript cannot store strings longer than 16 characters.' },
          { de: 'Weil HTTPS JavaScript-Dateien automatisch löscht.', en: 'Because HTTPS strips JavaScript files.' },
          { de: 'Weil Browser nur PHP-Variablen verschlüsseln.', en: 'Because browsers only encrypt PHP variables.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Exakt! Geheimnisse gehören ausschließlich auf den Server (Umgebungsvariablen / Backend-API).',
          en: 'Exactly! Secrets belong strictly on the server (environment variables / backend API).',
        },
      },
    ],
    feynmanKeywords: ['JavaScript', 'DOM', 'fetch', 'JSON', 'textContent', 'Client-Side'],
    nextAction: { label: { de: 'JavaScript & Web im Quiz testen', en: 'Test JS & Web in Quiz' }, targetView: 'game-rapid-quiz' },
  },

  // =========================================================================
  // 58. PHP & SERVER-SIDE WEB DEVELOPMENT
  // =========================================================================
  {
    id: 'les_web_php_backend',
    order: 58,
    stage: 'ap2',
    lernfeld: 'lf5',
    subject: 'programmierung',
    moduleId: 'M7',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 17,
    title: {
      de: 'PHP & Serverseitige Web-Technik: Requests, Sessions, PDO & Web-Sicherheit',
      en: 'PHP & Server-Side Web Tech: Requests, Sessions, PDO & Web Security',
    },
    subtitle: {
      de: 'Wie der Webserver (LAMP/LEMP) dynamisches HTML erzeugt und Datenbanken sicher per PDO abfragt',
      en: 'How LAMP/LEMP servers generate dynamic HTML and query databases safely via PDO',
    },
    keyTakeaway: {
      de: 'PHP läuft auf dem SERVER (der Browser sieht nur das fertige HTML) — Datenbankabfragen gehören IMMER in PDO Prepared Statements und Ausgaben in htmlspecialchars()!',
      en: 'PHP executes on the SERVER (browsers only receive finished HTML) — always use PDO Prepared Statements for SQL and htmlspecialchars() for output!',
    },
    learningObjectives: [
      { de: 'Den Unterschied zwischen serverseitigem PHP (LAMP/PHP-FPM) und clientseitigem JavaScript erklären', en: 'Explain the difference between server-side PHP (LAMP/PHP-FPM) and client-side JavaScript' },
      { de: 'Formular-Daten ($_GET, $_POST), Sessions ($_SESSION) und Passwort-Hashing (password_hash) korrekt einsetzen', en: 'Handle form data ($_GET, $_POST), sessions ($_SESSION), and password hashing (password_hash)' },
      { de: 'SQL-Injection mit PDO Prepared Statements und XSS mit htmlspecialchars() zuverlässig verhindern', en: 'Prevent SQL Injection with PDO Prepared Statements and XSS with htmlspecialchars()' },
    ],
    everydayAnalogy: {
      title: { de: 'Restaurant-Küche (PHP) vs. Speisesaal (Browser)', en: 'Restaurant Kitchen (PHP) vs. Dining Room (Browser)' },
      story: {
        de: 'Im Restaurant bestellst du ein Gericht (HTTP-Request). In der abgeschlossenen Küche (Server mit PHP) holt der Koch Zutaten aus dem Kühlhaus (SQL-Datenbank), kocht nach geheimem Rezept (PHP-Code) und schickt dir nur den fertig angerichteten Teller (HTML) an den Tisch. Du siehst das Rezept der Küche nie — außer der Koch ist unvorsichtig!',
        en: 'At a restaurant you order a meal (HTTP request). Behind closed kitchen doors (PHP server), the chef fetches ingredients from the pantry (SQL database), cooks using secret recipes (PHP code), and serves only the plated dish (HTML) to your table.',
      },
      mapping: [
        { everyday: { de: 'Bestellzettel vom Gast', en: 'Guest order slip' }, itConcept: { de: 'HTTP-Request ($_GET / $_POST)', en: 'HTTP Request ($_GET / $_POST)' } },
        { everyday: { de: 'Abgeschlossene Küche & Rezept', en: 'Closed kitchen & recipe' }, itConcept: { de: 'PHP-FPM / Apache mod_php auf dem Server', en: 'PHP-FPM / Apache mod_php on the server' } },
        { everyday: { de: 'Garderobenmarke für Stammgast', en: 'Coat-check ticket for returning guest' }, itConcept: { de: 'PHPSESSID-Cookie → $_SESSION auf Server', en: 'PHPSESSID cookie → $_SESSION on server' } },
      ],
    },
    glossary: [
      { term: 'LAMP / LEMP Stack', simpleExplanation: { de: 'Klassische Webserver-Architektur: Linux + Apache (oder Nginx = Engine-X) + MySQL/MariaDB + PHP.', en: 'Classic web stack: Linux + Apache (or Nginx) + MySQL/MariaDB + PHP.' } },
      { term: 'PDO Prepared Statement', simpleExplanation: { de: 'Sichere Datenbankschnittstelle in PHP, bei der SQL-Befehl und Benutzereingabe (Platzhalter ? oder :name) strikt getrennt werden.', en: 'Safe PHP database interface separating SQL structure from user values via placeholders (? or :name).' } },
      { term: '$_SESSION', simpleExplanation: { de: 'Serverseitiger Zwischenspeicher pro Benutzer (z. B. ob eingeloggt); der Browser speichert nur eine zufällige Session-ID im Cookie.', en: 'Server-side per-user storage (e.g. login state); the browser only holds a random session ID cookie.' } },
      { term: 'password_hash() / password_verify()', simpleExplanation: { de: 'Sicheres Passwort-Hashing mit automatischem Salt (bcrypt/Argon2) — niemals MD5 oder SHA-1 für Passwörter!', en: 'Secure password hashing with automatic salt (bcrypt/Argon2) — never use MD5 or SHA-1 for passwords!' } },
    ],
    readingSections: [
      {
        heading: { de: 'PHP-Ausführung, Variablen, Arrays & Sessions', en: 'PHP Execution, Variables, Arrays & Sessions' },
        paragraphs: [
          {
            de: 'PHP-Code steht zwischen <?php ... ?> und startet jede Variable mit einem Dollarzeichen ($name). Fordert ein Browser index.php an, übergibt Nginx/Apache die Datei an den PHP-Interpreter (z. B. PHP-FPM), der die Datenbank abfragt und reines HTML an den Browser zurücksendet.',
            en: 'PHP code lives inside <?php ... ?> blocks with $-prefixed variables ($name). When a browser requests index.php, Nginx/Apache passes it to PHP-FPM, which executes the logic and returns plain HTML.',
          },
        ],
        bulletPoints: [
          { de: 'Superglobale Arrays: $_GET["id"] (URL-Parameter ?id=5), $_POST["user"] (Formular-Body), $_SESSION["role"] (Login-Status).', en: 'Superglobals: $_GET["id"] (URL query ?id=5), $_POST["user"] (form body), $_SESSION["role"] (login state).' },
          { de: 'Assoziative Arrays funktionieren wie Dictionaries: $server = ["host" => "web01", "port" => 443];.', en: 'Associative arrays work like dictionaries: $server = ["host" => "web01", "port" => 443];.' },
          { de: 'Sessions starten mit session_start(); — nach dem Login immer session_regenerate_id(true) gegen Session Fixation aufrufen!', en: 'Start sessions with session_start(); — always call session_regenerate_id(true) after login to defeat Session Fixation!' },
        ],
        formulaOrCommand: `<?php
session_start();
$user = $_POST['username'] ?? '';
echo "Willkommen, " . htmlspecialchars($user, ENT_QUOTES, 'UTF-8');
?>`,
        deepDive: {
          de: 'FISI-Konfiguration php.ini (Härtung): Auf Produktivservern gehört display_errors = Off (Fehler nur ins Log, nie Stacktraces an Angreifer!), expose_php = Off (Version verbergen) und session.cookie_httponly = 1 + session.cookie_secure = 1.',
          en: 'FISI php.ini hardening: On production servers set display_errors = Off (log only!), expose_php = Off, and session.cookie_httponly = 1 + session.cookie_secure = 1.',
        },
      },
      {
        heading: { de: 'Sichere Datenbankzugriffe mit PDO Prepared Statements', en: 'Secure Database Access with PDO Prepared Statements' },
        paragraphs: [
          {
            de: 'Die gefährlichste Lücke in alten PHP-Skripten ist das Zusammenkleben von SQL-Strings mit Benutzereingaben ("SELECT * FROM users WHERE name = \'" . $_POST["u"] . "\'"). Ein Angreifer tippt admin\' -- ein und meldet sich ohne Passwort an! PDO Prepared Statements machen das strukturell unmöglich.',
            en: 'The deadliest flaw in legacy PHP is concatenating user input into SQL strings. An attacker types admin\' -- and logs in without a password! PDO Prepared Statements make this structurally impossible.',
          },
        ],
        bulletPoints: [
          { de: 'Schritt 1: $stmt = $pdo->prepare("SELECT id, hash FROM users WHERE email = :email"); (SQL-Struktur wird fix kompiliert).', en: 'Step 1: $stmt = $pdo->prepare("SELECT id, hash FROM users WHERE email = :email"); (SQL structure is fixed).' },
          { de: 'Schritt 2: $stmt->execute([":email" => $email]); (Wert wird strikt als Datenparameter gebunden, nie als SQL-Befehl!).', en: 'Step 2: $stmt->execute([":email" => $email]); (value is bound strictly as data, never executable SQL!).' },
          { de: 'Schritt 3: Passwort mit password_verify($inputPw, $row["hash"]) prüfen.', en: 'Step 3: Verify passwords using password_verify($inputPw, $row["hash"]).' },
        ],
        formulaOrCommand: `$stmt = $pdo->prepare("SELECT id, pw_hash FROM users WHERE email = :email");
$stmt->execute([':email' => $_POST['email']]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);
if ($user && password_verify($_POST['password'], $user['pw_hash'])) { /* Login OK */ }`,
        deepDive: {
          de: 'Veraltete mysql_*-Funktionen wurden bereits in PHP 7 entfernt. In modernen Projekten und IHK-Prüfungen gilt PDO (PHP Data Objects) als Standard, da es datenbankunabhängig (MySQL, PostgreSQL, SQLite) arbeitet.',
          en: 'Legacy mysql_* functions were removed in PHP 7. Modern projects and IHK exams rely on PDO (PHP Data Objects), which supports MySQL, PostgreSQL, and SQLite uniformly.',
        },
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_php_pdo',
        sentenceBefore: { de: 'Um SQL-Injection in PHP sicher zu verhindern, bindet man Benutzereingaben über', en: 'To reliably prevent SQL Injection in PHP, bind user inputs using' },
        sentenceAfter: { de: 'statt String-Verkettung.', en: 'instead of string concatenation.' },
        options: [
          { de: 'PDO Prepared Statements', en: 'PDO Prepared Statements' },
          { de: 'htmlspecialchars()', en: 'htmlspecialchars()' },
          { de: 'echo $_POST', en: 'echo $_POST' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'PDO Prepared Statements trennen SQL-Code und Nutzdaten strikt. htmlspecialchars() schützt dagegen vor XSS in der HTML-Ausgabe!',
          en: 'PDO Prepared Statements separate SQL syntax from user data. htmlspecialchars() protects HTML output against XSS!',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungswissen PHP & Webserver-Betrieb', en: 'IHK Exam Essentials: PHP & Web Server Operations' },
      points: [
        { de: 'PHP-Quellcode bleibt auf dem Server — sieht ein Nutzer im Browser plötzlich „<?php“, ist der PHP-Handler im Webserver (Apache/Nginx) fehlkonfiguriert (kritische Sicherheitslücke!).', en: 'PHP stays on the server — if a browser ever displays raw "<?php", the web server PHP handler is misconfigured (critical exposure!).' },
        { de: 'Passwörter niemals im Klartext oder per MD5/SHA-256 speichern — immer password_hash() mit bcrypt/Argon2 + Salt.', en: 'Never store plaintext or unsalted MD5/SHA-256 passwords — always use password_hash() with bcrypt/Argon2.' },
        { de: 'Cookie-Flags für Sessions: HttpOnly (kein JS-Zugriff bei XSS), Secure (nur HTTPS), SameSite=Lax/Strict (CSRF-Schutz).', en: 'Session cookie flags: HttpOnly (blocks JS theft), Secure (HTTPS only), SameSite=Lax/Strict (CSRF defense).' },
      ],
    },
    interactiveLab: {
      type: 'attack_defense_sim',
      preset: 'sqli',
      prompt: {
        de: 'Teste im Angriffs-Simulator live, wie eine SQL-Injection per String-Verkettung den Login knackt — und wie Prepared Statements den Angriff sofort neutralisieren!',
        en: 'Test live in the Attack Simulator how string-concatenated SQL breaks login — and how Prepared Statements neutralize it immediately!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„htmlspecialchars() schützt mich auch vor SQL-Injection.“', en: '"htmlspecialchars() protects me from SQL Injection too."' },
        rightUnderstanding: { de: 'Nein! htmlspecialchars() schützt die HTML-Ausgabe vor XSS. Gegen SQL-Injection helfen ausschließlich Prepared Statements (PDO).', en: 'No! htmlspecialchars() protects HTML output against XSS. SQL Injection requires Prepared Statements (PDO).' },
      },
      {
        wrongThought: { de: '„Session-Daten liegen verschlüsselt im Browser-Cookie.“', en: '"Session data is stored encrypted inside the browser cookie."' },
        rightUnderstanding: { de: 'In PHP speichert der Browser standardmäßig NUR die Session-ID (PHPSESSID) im Cookie; die eigentlichen Daten ($_SESSION) liegen auf dem Server.', en: 'In PHP, the browser normally stores ONLY the session ID (PHPSESSID) in a cookie; actual $_SESSION data stays on the server.' },
      },
    ],
    workedExample: {
      title: { de: 'Unsicheres PHP-Login auf sicheren Standard umbauen', en: 'Hardening a Vulnerable PHP Login Snippet' },
      steps: [
        { de: 'Alt (unsicher): $sql = "SELECT * FROM users WHERE user=\'" . $_POST["u"] . "\'";', en: 'Old (vulnerable): $sql = "SELECT * FROM users WHERE user=\'" . $_POST["u"] . "\'";' },
        { de: 'Umstellung auf PDO: $stmt = $pdo->prepare("SELECT id, pw_hash FROM users WHERE user = :u");', en: 'Switch to PDO: $stmt = $pdo->prepare("SELECT id, pw_hash FROM users WHERE user = :u");' },
        { de: 'Parameter binden: $stmt->execute([":u" => $_POST["u"] ?? ""]);', en: 'Bind parameter: $stmt->execute([":u" => $_POST["u"] ?? ""]);' },
        { de: 'Hash prüfen & Session erneuern: if ($row && password_verify($pw, $row["pw_hash"])) session_regenerate_id(true);', en: 'Verify hash & rotate session: if ($row && password_verify($pw, $row["pw_hash"])) session_regenerate_id(true);' },
      ],
      result: { de: 'Immun gegen SQL-Injection, Passwort-Leaks und Session Fixation!', en: 'Hardened against SQL Injection, credential leaks, and Session Fixation!' },
    },
    miniChecks: [
      {
        question: { de: 'Was passiert, wenn ein Browser eine .php-Datei von einem korrekt konfigurierten Webserver (Nginx + PHP-FPM) anfordert?', en: 'What happens when a browser requests a .php file from a properly configured web server (Nginx + PHP-FPM)?' },
        options: [
          { de: 'Der Server führt den PHP-Code aus und sendet nur das erzeugte Ergebnis (z. B. HTML/JSON) an den Browser.', en: 'The server executes the PHP code and sends only the generated output (e.g., HTML/JSON) to the browser.' },
          { de: 'Der Browser lädt den PHP-Quellcode herunter und führt ihn lokal in der JavaScript-Engine aus.', en: 'The browser downloads the PHP source code and runs it locally in JS.' },
          { de: 'Der Router übersetzt PHP in CSS.', en: 'The router translates PHP into CSS.' },
          { de: 'PHP läuft nur ohne Webserver im BIOS.', en: 'PHP only runs inside the BIOS.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! PHP ist eine serverseitige Skriptsprache — der Browser bekommt niemals den PHP-Quelltext zu sehen.',
          en: 'Exactly! PHP is server-side — the browser never sees the raw PHP source code.',
        },
      },
      {
        question: { de: 'Welche PHP-Funktion sollte verwendet werden, um ein neues Benutzerpasswort sicher für die Datenbank zu hashen?', en: 'Which PHP function should be used to securely hash a new user password for database storage?' },
        options: [
          { de: 'password_hash($pw, PASSWORD_DEFAULT)', en: 'password_hash($pw, PASSWORD_DEFAULT)' },
          { de: 'md5($pw)', en: 'md5($pw)' },
          { de: 'base64_encode($pw)', en: 'base64_encode($pw)' },
          { de: 'htmlspecialchars($pw)', en: 'htmlspecialchars($pw)' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! password_hash() nutzt moderne, langsame Algorithmen (bcrypt/Argon2) mit automatisch erzeugtem Salt. Base64 ist gar keine Verschlüsselung, und MD5 ist längst geknackt.',
          en: 'Correct! password_hash() uses strong slow hashing (bcrypt/Argon2) with an automatic random salt. Base64 is merely encoding and MD5 is broken.',
        },
      },
    ],
    feynmanKeywords: ['PHP', 'Server', 'PDO', 'Prepared Statement', 'Session', 'htmlspecialchars'],
    nextAction: { label: { de: 'PHP & Security im Quiz festigen', en: 'Practice PHP & Security Quiz' }, targetView: 'game-rapid-quiz' },
  },

  // =========================================================================
  // 59. JAVA & OBJECT-ORIENTED PROGRAMMING (OOP)
  // =========================================================================
  {
    id: 'les_prog_java_oop',
    order: 59,
    stage: 'ap2',
    lernfeld: 'lf5',
    subject: 'programmierung',
    moduleId: 'M7',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 18,
    title: {
      de: 'Java & Objektorientierung (OOP): Klassen, Kapselung, Vererbung & Exceptions',
      en: 'Java & Object-Oriented Programming (OOP): Classes, Encapsulation, Inheritance & Exceptions',
    },
    subtitle: {
      de: 'Die 4 Säulen der OOP, UML-Klassendiagramme in Java-Code übersetzen und JVM-Grundlagen für IHK-Aufgaben',
      en: 'The 4 pillars of OOP, translating UML class diagrams into Java code, and JVM fundamentals for IHK exams',
    },
    keyTakeaway: {
      de: 'Eine Klasse ist der Bauplan, ein Objekt (new ...) das konkrete Exemplar — mit private-Attributen (Kapselung), extends (Vererbung) und Interfaces bleibt Software wartbar!',
      en: 'A class is the blueprint, an object (new ...) is the instance — encapsulation (private), inheritance (extends), and interfaces keep software maintainable!',
    },
    learningObjectives: [
      { de: 'Den Ablauf Quellcode (.java) → Compiler (javac) → Bytecode (.class) → JVM (Plattformunabhängigkeit) erklären', en: 'Explain source (.java) → javac → bytecode (.class) → JVM portability' },
      { de: 'Klassen, Konstruktoren, private-Kapselung mit Getter/Setter und statische Typen in Java lesen & schreiben', en: 'Read and write Java classes, constructors, private encapsulation with getters/setters, and static types' },
      { de: 'Vererbung (extends), Interfaces (implements), Polymorphie und Exception-Handling (try/catch) sicher anwenden', en: 'Apply inheritance (extends), interfaces (implements), polymorphism, and try/catch exception handling' },
    ],
    everydayAnalogy: {
      title: { de: 'Ausstechform (Klasse) & fertige Plätzchen (Objekte)', en: 'Cookie Cutter (Class) & Baked Cookies (Objects)' },
      story: {
        de: 'Eine Java-Klasse ist wie eine Plätzchen-Ausstechform „Server“: Sie definiert, welche Eigenschaften jedes Stück hat (hostname, ramGb) und was es tun kann (neustarten()). Erst mit `new Server("dc01", 64)` stichst du ein echtes Plätzchen (Objekt) aus — und kannst hunderte eigene Server-Objekte mit unterschiedlichen Werten erzeugen!',
        en: 'A Java class is a cookie cutter named "Server" defining attributes (hostname, ramGb) and methods (reboot()). Calling `new Server("dc01", 64)` stamps out an actual cookie (object) — and you can create hundreds of independent instances!',
      },
      mapping: [
        { everyday: { de: 'Bauplan / Ausstechform', en: 'Blueprint / cookie cutter' }, itConcept: { de: 'Klasse (public class Server)', en: 'Class (public class Server)' } },
        { everyday: { de: 'Konkretes Exemplar mit eigenen Werten', en: 'Concrete instance with its own data' }, itConcept: { de: 'Objekt / Instanz (new Server(...))', en: 'Object / instance (new Server(...))' } },
        { everyday: { de: 'Motorhaube zu, Bedienung nur über Pedale', en: 'Hood closed, controlled only via pedals' }, itConcept: { de: 'Kapselung (private Attribute + public Methoden)', en: 'Encapsulation (private fields + public methods)' } },
      ],
    },
    glossary: [
      { term: 'JVM (Java Virtual Machine)', simpleExplanation: { de: 'Laufzeitumgebung, die Java-Bytecode (.class) auf Windows, Linux und macOS gleichermaßen ausführt („Write once, run anywhere“).', en: 'Runtime executing Java bytecode (.class) identically on Windows, Linux, and macOS ("Write once, run anywhere").' } },
      { term: 'Kapselung (Encapsulation)', simpleExplanation: { de: 'Attribute werden als private (-) versteckt und nur über kontrollierte public (+) Getter/Setter-Methoden verändert.', en: 'Fields are hidden as private (-) and modified only through validated public (+) getters/setters.' } },
      { term: 'Vererbung (extends) & Interface (implements)', simpleExplanation: { de: 'Eine Unterklasse erbt Attribute/Methoden einer Oberklasse (Einfachvererbung). Ein Interface definiert einen Vertrag, den Klassen umsetzen müssen.', en: 'A subclass inherits from one superclass (single inheritance). An interface defines a contract that classes must implement.' } },
      { term: 'Polymorphie (Vielgestaltigkeit)', simpleExplanation: { de: 'Dieselbe Methode (z. B. drucken()) verhält sich je nach konkretem Unterklassen-Objekt unterschiedlich (@Override).', en: 'The same method (e.g. print()) behaves differently depending on the concrete subclass object (@Override).' } },
    ],
    readingSections: [
      {
        heading: { de: 'Java-Klassen, Datentypen, Konstruktor & Kapselung', en: 'Java Classes, Data Types, Constructor & Encapsulation' },
        paragraphs: [
          {
            de: 'Java ist streng statisch typisiert: Jede Variable hat einen festen Datentyp (int, double, boolean, String). In IHK-Aufgaben erhalten Sie häufig ein UML-Klassendiagramm mit „-“ (private) und „+“ (public) und müssen daraus die passende Java-Klasse inklusive Konstruktor und Validierung im Setter erstellen.',
            en: 'Java is statically typed: every variable has a fixed type (int, double, boolean, String). IHK exams frequently give you a UML class diagram with "-" (private) and "+" (public) visibility markers to translate into a Java class with constructor and setter validation.',
          },
        ],
        bulletPoints: [
          { de: 'Primitive Typen (klein): int, long, double, boolean, char | Referenztypen (groß): String, ArrayList<Server>, eigene Klassen.', en: 'Primitives (lowercase): int, long, double, boolean, char | Reference types (capitalized): String, ArrayList<Server>, custom classes.' },
          { de: 'Strings in Java IMMER mit a.equals(b) vergleichen — niemals mit == (das vergleicht nur Speicheradressen!).', en: 'Always compare Java Strings using a.equals(b) — NEVER == (which compares memory references!).' },
          { de: 'Konstruktor heißt exakt wie die Klasse, hat keinen Rückgabetyp und initialisiert die Attribute via this.hostname = hostname.', en: 'Constructors share the exact class name, have no return type, and initialize fields via this.hostname = hostname.' },
        ],
        formulaOrCommand: `public class Server {
  private String hostname;
  private int ramGb;

  public Server(String hostname, int ramGb) {
    this.hostname = hostname;
    setRamGb(ramGb);
  }
  public void setRamGb(int ramGb) {
    if (ramGb > 0) this.ramGb = ramGb;
  }
  public int getRamGb() { return ramGb; }
}`,
        deepDive: {
          de: 'Prüfungsklassiker Java-Sichtbarkeit im UML: „-“ = private (nur eigene Klasse), „#“ = protected (Klasse + Unterklassen + Paket), „+“ = public (überall sichtbar).',
          en: 'Exam classic UML visibility in Java: "-" = private, "#" = protected (class + subclasses + package), "+" = public.',
        },
      },
      {
        heading: { de: 'Vererbung, Interfaces, Collections & Exception-Handling', en: 'Inheritance, Interfaces, Collections & Exception Handling' },
        paragraphs: [
          {
            de: 'Java erlaubt pro Klasse nur eine direkte Oberklasse (class WebServer extends Server), aber beliebig viele Interfaces (implements Monitorable, Backupable). So lassen sich gemeinsame Fähigkeiten flexibel bündeln, ohne unübersichtliche Vererbungshierarchien zu bauen.',
            en: 'Java allows only one direct superclass (class WebServer extends Server), but any number of interfaces (implements Monitorable, Backupable) to compose capabilities cleanly.',
          },
        ],
        bulletPoints: [
          { de: 'super(...) ruft im Konstruktor der Unterklasse den Konstruktor der Oberklasse auf.', en: 'super(...) invokes the parent class constructor from the subclass constructor.' },
          { de: 'ArrayList<String> wächst dynamisch im Gegensatz zu festen Arrays (new String[5]).', en: 'ArrayList<String> grows dynamically unlike fixed-length arrays (new String[5]).' },
          { de: 'try { ... } catch (IOException e) { ... } finally { ... } fängt Laufzeitfehler sauber ab und schließt offene Ressourcen.', en: 'try { ... } catch (IOException e) { ... } finally { ... } handles runtime errors cleanly and releases resources.' },
        ],
        formulaOrCommand: `public class WebServer extends Server implements Monitorable {
  private int port;
  public WebServer(String host, int ram, int port) {
    super(host, ram);
    this.port = port;
  }
  @Override public boolean isHealthy() { return port == 443; }
}`,
        deepDive: {
          de: 'Abstract Class vs. Interface: Eine abstrakte Klasse kann bereits Attribute und ausprogrammierte Methoden enthalten (Ist-ein-Beziehung), während ein Interface primär einen Verhaltens-Vertrag (Kann-etwas-Beziehung) beschreibt.',
          en: 'Abstract class vs. Interface: Abstract classes can hold state and shared method implementations ("is-a"), while interfaces define capability contracts ("can-do").',
        },
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_java_equals',
        sentenceBefore: { de: 'Um den Textinhalt zweier String-Objekte in Java korrekt zu vergleichen, verwendet man die Methode', en: 'To compare the text contents of two String objects accurately in Java, use the method' },
        sentenceAfter: { de: 'statt des Operators ==.', en: 'instead of the == operator.' },
        options: [
          { de: '.equals()', en: '.equals()' },
          { de: '.compareRef()', en: '.compareRef()' },
          { de: '===', en: '===' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'In Java prüft == bei Objekten nur, ob beide Variablen auf dieselbe Speicheradresse zeigen — .equals() vergleicht den tatsächlichen Zeicheninhalt.',
          en: 'In Java, == compares object memory addresses — .equals() compares the actual character content.',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungswissen Java & OOP', en: 'IHK Exam Essentials: Java & OOP' },
      points: [
        { de: 'Kapselung schützt Datenintegrität: Über einen Setter kann man verhindern, dass z. B. ramGb = -16 gesetzt wird.', en: 'Encapsulation safeguards invariants: a setter blocks invalid states like ramGb = -16.' },
        { de: 'JVM-Prinzip: javac übersetzt .java in plattformunabhängigen Bytecode (.class); die JVM führt ihn per JIT-Compiler auf dem Zielsystem aus.', en: 'JVM workflow: javac compiles .java to portable bytecode (.class); the JVM runs it via JIT on any OS.' },
        { de: 'Überladen (Overloading) = gleicher Methodenname mit anderer Parameterliste in derselben Klasse; Überschreiben (Overriding) = Neudefinition einer geerbten Methode in der Unterklasse.', en: 'Overloading = same method name with different parameters in one class; Overriding = redefining an inherited method in a subclass.' },
      ],
    },
    interactiveLab: {
      type: 'code_uml_stepper',
      preset: 'uml_class',
      prompt: {
        de: 'Wechsle im Code- & UML-Stepper auf den UML-Explorer und untersuche Klassen, Sichtbarkeiten (-/+), Vererbung und Sequenzdiagramme!',
        en: 'Switch to the UML Explorer in the Code & UML Stepper to inspect classes, visibility (-/+), inheritance, and sequence flows!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„if (eingabe == "admin") prüft in Java, ob der Text gleich ist.“', en: '"if (input == "admin") checks text equality in Java."' },
        rightUnderstanding: { de: 'Falsch! == vergleicht bei Strings nur Objektreferenzen. Richtig ist: if ("admin".equals(eingabe)).', en: 'Wrong! == only compares object references. Correct is: if ("admin".equals(input)).' },
      },
      {
        wrongThought: { de: '„Eine Java-Klasse kann mit extends gleichzeitig von zwei Oberklassen erben.“', en: '"A Java class can extend two parent classes at once."' },
        rightUnderstanding: { de: 'Java kennt nur Einfachvererbung bei Klassen (extends EineKlasse), erlaubt aber beliebig viele Interfaces (implements A, B).', en: 'Java supports only single class inheritance (extends OneClass), while allowing multiple interfaces (implements A, B).' },
      },
    ],
    workedExample: {
      title: { de: 'UML-Klasse „Ticket“ in sauberes Java übersetzen', en: 'Translating UML Class "Ticket" to Clean Java' },
      steps: [
        { de: 'UML Vorgabe: - id: int, - status: String, + close(): void', en: 'UML spec: - id: int, - status: String, + close(): void' },
        { de: 'Klassenkopf & private Attribute anlegen: private int id; private String status;', en: 'Declare class header & private fields: private int id; private String status;' },
        { de: 'Konstruktor ergänzen: public Ticket(int id) { this.id = id; this.status = "OPEN"; }', en: 'Add constructor: public Ticket(int id) { this.id = id; this.status = "OPEN"; }' },
        { de: 'Methode close() implementieren: public void close() { this.status = "CLOSED"; }', en: 'Implement close(): public void close() { this.status = "CLOSED"; }' },
      ],
      result: { de: '100 % IHK-konforme Java-Klasse mit sauberer Kapselung und eindeutiger Zustandsänderung.', en: '100% exam-ready Java class with proper encapsulation and state transition.' },
    },
    miniChecks: [
      {
        question: { de: 'Warum ist Java-Bytecode (.class) auf Windows, Linux und macOS ohne Neukompilierung lauffähig?', en: 'Why does Java bytecode (.class) run on Windows, Linux, and macOS without recompiling?' },
        options: [
          { de: 'Weil die jeweilige Java Virtual Machine (JVM) den plattformunabhängigen Bytecode für das Betriebssystem ausführt.', en: 'Because each platform’s Java Virtual Machine (JVM) executes the portable bytecode.' },
          { de: 'Weil Windows und Linux denselben Maschinencode und Kernel nutzen.', en: 'Because Windows and Linux share the exact same kernel.' },
          { de: 'Weil der Browser Java-Dateien in HTML umwandelt.', en: 'Because browsers convert Java files into HTML.' },
          { de: 'Weil Java keinen Compiler verwendet.', en: 'Because Java does not use a compiler.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! Der javac-Compiler erzeugt universellen Bytecode, und die plattformspezifische JVM übersetzt ihn zur Laufzeit.',
          en: 'Exactly! javac emits universal bytecode, and the platform-specific JVM executes it at runtime.',
        },
      },
      {
        question: { de: 'Welches Schlüsselwort nutzt eine Java-Klasse, um ein Interface umzusetzen?', en: 'Which keyword does a Java class use to implement an interface?' },
        options: [
          { de: 'implements', en: 'implements' },
          { de: 'extends', en: 'extends' },
          { de: 'inherits', en: 'inherits' },
          { de: 'imports', en: 'imports' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! Klassen erben mit `extends` von genau einer Oberklasse und setzen beliebig viele Interfaces mit `implements` um.',
          en: 'Right! Classes inherit from one superclass with `extends` and adopt any number of interfaces with `implements`.',
        },
      },
    ],
    feynmanKeywords: ['Java', 'JVM', 'Klasse', 'Objekt', 'Kapselung', 'Vererbung', 'Interface'],
    nextAction: { label: { de: 'Java & OOP im Quiz prüfen', en: 'Test Java & OOP in Quiz' }, targetView: 'game-rapid-quiz' },
  },

  // =========================================================================
  // 60. SQL DEEP-DIVE (DDL, DML, DQL, VIEWS, INDEXES, ACID)
  // =========================================================================
  {
    id: 'les_db_sql_advanced',
    order: 60,
    stage: 'ap2',
    lernfeld: 'lf8',
    subject: 'datenbanken',
    moduleId: 'M7',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 18,
    title: {
      de: 'SQL Meisterklasse: DDL, DML, JOINs, GROUP BY/HAVING, Views, Indizes & ACID',
      en: 'SQL Mastery: DDL, DML, JOINs, GROUP BY/HAVING, Views, Indexes & ACID',
    },
    subtitle: {
      de: 'Alle 4 SQL-Sprachteile, komplexe Abfragen, Performance-Indizes und sichere Transaktionen für die AP2',
      en: 'All 4 SQL sublanguages, complex queries, B-tree indexes, and reliable ACID transactions for AP2',
    },
    keyTakeaway: {
      de: 'WHERE filtert einzelne Zeilen VOR der Gruppierung, HAVING filtert Gruppen NACH GROUP BY — und Transaktionen sichern kritische Buchungen über ACID!',
      en: 'WHERE filters individual rows BEFORE grouping, HAVING filters groups AFTER GROUP BY — and ACID transactions protect critical writes!',
    },
    learningObjectives: [
      { de: 'DDL (CREATE/ALTER/DROP), DML (INSERT/UPDATE/DELETE), DQL (SELECT) und DCL (GRANT/REVOKE) klar abgrenzen', en: 'Distinguish DDL, DML, DQL, and DCL statements cleanly' },
      { de: 'INNER JOIN vs. LEFT JOIN, GROUP BY + HAVING und Unterabfragen (Subqueries) fehlerfrei formulieren', en: 'Write INNER JOIN vs. LEFT JOIN, GROUP BY + HAVING, and subqueries accurately' },
      { de: 'Den Nutzen von Views, B-Tree-Indizes und den 4 ACID-Eigenschaften (Atomicity, Consistency, Isolation, Durability) erklären', en: 'Explain views, B-tree indexes, and the 4 ACID properties' },
    ],
    everydayAnalogy: {
      title: { de: 'Lagerhalle mit Stichwortverzeichnis & Kassenbon', en: 'Warehouse with an Index Catalog & Cash Register' },
      story: {
        de: 'DDL baut die Regale der Lagerhalle (CREATE TABLE). DML legt Waren hinein oder ändert Preise (INSERT/UPDATE). DQL sucht blitzschnell Waren heraus (SELECT). Ein Datenbank-Index ist wie das Stichwortverzeichnis hinten im Fachbuch: Statt 1.000 Seiten durchzublättern (Full Table Scan), springst du direkt auf Seite 412!',
        en: 'DDL builds the warehouse shelves (CREATE TABLE). DML stocks or updates goods (INSERT/UPDATE). DQL searches inventory (SELECT). A database index is the back-of-book index: instead of reading all 1,000 pages (full table scan), you jump straight to page 412!',
      },
      mapping: [
        { everyday: { de: 'Regale aufbauen / umbauen', en: 'Building or altering shelves' }, itConcept: { de: 'DDL (CREATE TABLE, ALTER TABLE, DROP)', en: 'DDL (CREATE TABLE, ALTER TABLE, DROP)' } },
        { everyday: { de: 'Stichwortverzeichnis im Fachbuch', en: 'Index at the back of a textbook' }, itConcept: { de: 'Datenbank-Index (CREATE INDEX)', en: 'Database Index (CREATE INDEX)' } },
        { everyday: { de: 'Banküberweisung: Ganz oder gar nicht!', en: 'Bank transfer: All or nothing!' }, itConcept: { de: 'ACID-Transaktion (BEGIN → COMMIT / ROLLBACK)', en: 'ACID Transaction (BEGIN → COMMIT / ROLLBACK)' } },
      ],
    },
    glossary: [
      { term: 'DDL / DML / DQL / DCL', simpleExplanation: { de: 'DDL = Struktur (CREATE), DML = Daten ändern (INSERT/UPDATE/DELETE), DQL = Abfragen (SELECT), DCL = Rechte (GRANT/REVOKE).', en: 'DDL = structure (CREATE), DML = modify data (INSERT/UPDATE/DELETE), DQL = query (SELECT), DCL = permissions (GRANT/REVOKE).' } },
      { term: 'HAVING vs. WHERE', simpleExplanation: { de: 'WHERE filtert Rohzeilen vor GROUP BY; HAVING filtert gruppierte Ergebnisse (z. B. HAVING COUNT(*) >= 3).', en: 'WHERE filters raw rows before GROUP BY; HAVING filters aggregated groups (e.g. HAVING COUNT(*) >= 3).' } },
      { term: 'View (Sicht)', simpleExplanation: { de: 'Gespeicherte SELECT-Abfrage als virtuelle Tabelle — vereinfacht komplexe JOINs und schränkt sichtbare Spalten aus Datenschutzgründen ein.', en: 'Saved SELECT query acting as a virtual table — simplifies complex JOINs and hides sensitive columns.' } },
      { term: 'ACID-Prinzip', simpleExplanation: { de: 'Atomicity (alles oder nichts), Consistency (Regeln gewahrt), Isolation (keine Störung paralleler Nutzer), Durability (dauerhaft gespeichert).', en: 'Atomicity (all or nothing), Consistency (valid state), Isolation (concurrent safety), Durability (persisted after commit).' } },
    ],
    readingSections: [
      {
        heading: { de: 'DDL, DML & die exakte Ausführungsreihenfolge von SELECT', en: 'DDL, DML & Exact Execution Order of SELECT' },
        paragraphs: [
          {
            de: 'Auch wenn man SELECT zuerst hinschreibt, wertet die Datenbank eine Abfrage intern in einer festen Reihenfolge aus: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. Wer diese Reihenfolge kennt, macht nie wieder Fehler bei Aggregatfunktionen (COUNT, SUM, AVG, MIN, MAX)!',
            en: 'Even though SELECT is written first, databases evaluate clauses in a strict order: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. Knowing this order prevents aggregate errors forever!',
          },
        ],
        bulletPoints: [
          { de: 'DDL mit Fremdschlüssel: CREATE TABLE tickets (id INT PRIMARY KEY, kunde_id INT NOT NULL, FOREIGN KEY (kunde_id) REFERENCES kunden(id));', en: 'DDL with foreign key: CREATE TABLE tickets (id INT PRIMARY KEY, kunde_id INT NOT NULL, FOREIGN KEY (kunde_id) REFERENCES kunden(id));' },
          { de: 'DML Sicherheitsregel: Niemals UPDATE oder DELETE ohne WHERE-Bedingung abfeuern — sonst werden ALLE Zeilen der Tabelle überschrieben/gelöscht!', en: 'DML safety rule: Never execute UPDATE or DELETE without a WHERE clause — otherwise EVERY row in the table is modified or deleted!' },
          { de: 'LEFT JOIN behält alle Datensätze der linken Tabelle (auch Kunden mit 0 Bestellungen → NULL rechts); INNER JOIN zeigt nur Treffer auf beiden Seiten.', en: 'LEFT JOIN keeps all rows from the left table (even customers with 0 orders → NULL on right); INNER JOIN returns only matches.' },
        ],
        formulaOrCommand: `SELECT k.firma, COUNT(t.id) AS anzahl
FROM kunden k
LEFT JOIN tickets t ON t.kunde_id = k.id
WHERE k.aktiv = 1
GROUP BY k.id, k.firma
HAVING COUNT(t.id) >= 2
ORDER BY anzahl DESC;`,
        deepDive: {
          de: 'Prüfungsfalle NULL-Vergleiche: In SQL ist `status = NULL` IMMER unbekannt (falsch)! Auf fehlende Werte prüft man zwingend mit `IS NULL` oder `IS NOT NULL`.',
          en: 'Exam trap with NULL: In SQL, `status = NULL` is ALWAYS unknown (never true)! Always check missing values with `IS NULL` or `IS NOT NULL`.',
        },
      },
      {
        heading: { de: 'Views, Indizes & ACID-Transaktionen im Rechenzentrum', en: 'Views, Indexes & ACID Transactions in Production' },
        paragraphs: [
          {
            de: 'Ein Index (meist B-Tree) beschleunigt SELECT-Abfragen auf Millionen Zeilen von Sekunden auf Millisekunden — hat aber einen Preis: Er kostet Speicherplatz und verlangsamt INSERT/UPDATE/DELETE leicht, weil der Index mitgepflegt werden muss.',
            en: 'A B-tree index accelerates SELECT lookups across millions of rows from seconds to milliseconds — at the cost of extra disk space and slightly slower writes (INSERT/UPDATE/DELETE) because the index must be maintained.',
          },
        ],
        bulletPoints: [
          { de: 'Wann indizieren? Auf häufigen WHERE-, JOIN- und ORDER-BY-Spalten (Primary Keys sind automatisch indiziert!).', en: 'When to index? On frequent WHERE, JOIN, and ORDER BY columns (Primary Keys are indexed automatically!).' },
          { de: 'Views + GRANT: Ein Praktikant bekommt nur Leserecht auf eine View ohne Gehalts-/Passwort-Spalten (Datensparsamkeit nach DSGVO!).', en: 'Views + GRANT: Grant trainees read access only to a View that hides salary/password columns (GDPR data minimization!).' },
          { de: 'Transaktion: BEGIN; UPDATE konto SET saldo = saldo - 100 WHERE id = 1; UPDATE konto SET saldo = saldo + 100 WHERE id = 2; COMMIT; — bei Stromausfall mittendrin macht ROLLBACK alles rückgängig.', en: 'Transaction: BEGIN; debit account 1; credit account 2; COMMIT; — on crash mid-way, ROLLBACK reverts cleanly.' },
        ],
        formulaOrCommand: `CREATE VIEW v_public_users AS SELECT id, name, abteilung FROM mitarbeiter;
CREATE INDEX idx_tickets_status ON tickets(status);
BEGIN; UPDATE lager SET bestand = bestand - 1 WHERE id = 7; COMMIT;`,
        deepDive: {
          de: 'Referenzielle Integrität: Fremdschlüssel (Foreign Keys) verhindern „verwaiste“ Datensätze (z. B. ein Ticket für eine nicht existierende Kunden-ID). Mit ON DELETE RESTRICT verbietet die DB das Löschen von Kunden, solange noch offene Tickets existieren.',
          en: 'Referential integrity: Foreign keys block orphaned records. ON DELETE RESTRICT prevents deleting a customer while open tickets still reference them.',
        },
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_sql_having',
        sentenceBefore: { de: 'Um nach einer GROUP-BY-Gruppierung nur Gruppen mit mindestens 5 Datensätzen anzuzeigen, verwendet man die Klausel', en: 'To keep only groups with at least 5 records after GROUP BY, use the clause' },
        sentenceAfter: { de: 'COUNT(*) >= 5.', en: 'COUNT(*) >= 5.' },
        options: [
          { de: 'HAVING', en: 'HAVING' },
          { de: 'WHERE', en: 'WHERE' },
          { de: 'ORDER BY', en: 'ORDER BY' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'Aggregatfunktionen wie COUNT(*), SUM() oder AVG() dürfen in SQL nicht in WHERE stehen, sondern gehören in HAVING!',
          en: 'Aggregate functions like COUNT(*), SUM(), or AVG() belong in HAVING, never in WHERE!',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungswissen SQL & Datenbank-Administration', en: 'IHK Exam Essentials: SQL & Database Admin' },
      points: [
        { de: 'DELETE löscht Zeilen (mit WHERE & protokollierbar/ROLLBACK), TRUNCATE leert die ganze Tabelle blitzschnell, DROP löscht die gesamte Tabelle inkl. Struktur!', en: 'DELETE removes rows (supports WHERE & ROLLBACK), TRUNCATE empties all rows fast, DROP destroys the entire table schema!' },
        { de: 'ACID auswendig für AP2: Atomicity, Consistency, Isolation, Durability — das Standard-Kürzel für sichere Transaktionen.', en: 'Memorize ACID for AP2: Atomicity, Consistency, Isolation, Durability.' },
        { de: 'Vertiefe alle SQL-Abfragen, JOINs und Normalformen direkt im Anschluss im Rapid Quiz!', en: 'Reinforce SQL queries, JOINs, and normal forms right away in Rapid Quiz!' },
      ],
    },
    interactiveLab: {
      type: 'db_norm_algo',
      preset: 'sql',
      prompt: {
        de: 'Übe im Datenbank-Labor Normalisierung und SQL-Logik direkt Schritt für Schritt!',
        en: 'Practice database normalization and SQL logic step by step right inside the lab!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„SELECT * FROM kunden WHERE telefon = NULL findet Kunden ohne Nummer.“', en: '"SELECT * FROM kunden WHERE telefon = NULL finds customers without a phone."' },
        rightUnderstanding: { de: 'In SQL ergibt `= NULL` niemals wahr! Es muss zwingend `WHERE telefon IS NULL` heißen.', en: 'In SQL, `= NULL` never evaluates to true! You must write `WHERE telefon IS NULL`.' },
      },
      {
        wrongThought: { de: '„Indizes machen jede Datenbankoperation schneller — also indiziere ich jede Spalte.“', en: '"Indexes speed up every operation — so I should index every column."' },
        rightUnderstanding: { de: 'Indizes beschleunigen Lesezugriffe (SELECT), verlangsamen aber Schreibvorgänge (INSERT/UPDATE/DELETE) und belegen Speicher.', en: 'Indexes speed up reads (SELECT) but add overhead to writes (INSERT/UPDATE/DELETE) and consume disk space.' },
      },
    ],
    workedExample: {
      title: { de: 'Kunden mit mehr als 500 € Gesamtumsatz ermitteln', en: 'Finding Customers Exceeding €500 Total Revenue' },
      steps: [
        { de: 'Tabellen verknüpfen: FROM kunden k INNER JOIN rechnungen r ON r.kunde_id = k.id', en: 'Join tables: FROM kunden k INNER JOIN rechnungen r ON r.kunde_id = k.id' },
        { de: 'Nur bezahlte Rechnungen vorab filtern: WHERE r.bezahlt = 1', en: 'Pre-filter paid invoices: WHERE r.bezahlt = 1' },
        { de: 'Nach Kunde gruppieren: GROUP BY k.id, k.firma', en: 'Group by customer: GROUP BY k.id, k.firma' },
        { de: 'Gruppensumme filtern & sortieren: HAVING SUM(r.betrag) > 500 ORDER BY SUM(r.betrag) DESC;', en: 'Filter & sort group sums: HAVING SUM(r.betrag) > 500 ORDER BY SUM(r.betrag) DESC;' },
      ],
      result: { de: 'Liefert exakt alle zahlenden Top-Kunden über 500 €, absteigend nach Umsatz sortiert.', en: 'Returns all paying top customers above €500 sorted descending by revenue.' },
    },
    miniChecks: [
      {
        question: { de: 'Welche SQL-Anweisung entfernt die gesamte Tabelle „temp_logs“ inklusive ihrer Spaltenstruktur dauerhaft aus der Datenbank?', en: 'Which SQL statement permanently removes the entire "temp_logs" table including its schema?' },
        options: [
          { de: 'DROP TABLE temp_logs;', en: 'DROP TABLE temp_logs;' },
          { de: 'DELETE FROM temp_logs;', en: 'DELETE FROM temp_logs;' },
          { de: 'UPDATE temp_logs SET NULL;', en: 'UPDATE temp_logs SET NULL;' },
          { de: 'REMOVE temp_logs;', en: 'REMOVE temp_logs;' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! DROP TABLE (DDL) löscht Struktur + Daten unwiderruflich, während DELETE (DML) nur die Zeilen entfernt.',
          en: 'Exactly! DROP TABLE (DDL) deletes both schema and data, while DELETE (DML) removes rows only.',
        },
      },
      {
        question: { de: 'Wofür steht das „A“ (Atomicity / Atomarität) im ACID-Prinzip von Datenbanktransaktionen?', en: 'What does "A" (Atomicity) stand for in the ACID principle of database transactions?' },
        options: [
          { de: 'Alles-oder-Nichts: Eine Transaktion wird entweder vollständig ausgeführt (COMMIT) oder bei einem Fehler komplett zurückgerollt (ROLLBACK).', en: 'All-or-nothing: a transaction either commits completely or rolls back entirely on failure.' },
          { de: 'Automatische Komprimierung aller Tabellen.', en: 'Automatic compression of all tables.' },
          { de: 'Asynchrone Replikation über drei Kontinente.', en: 'Asynchronous replication across three continents.' },
          { de: 'Anonyme Anmeldung ohne Benutzerkonto.', en: 'Anonymous login without credentials.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Exakt! Bei einer Banküberweisung darf niemals Geld abgebucht werden, ohne dass es beim Empfänger ankommt.',
          en: 'Exactly! A bank transfer must never debit one account without crediting the other.',
        },
      },
    ],
    feynmanKeywords: ['SQL', 'DDL', 'DML', 'JOIN', 'HAVING', 'Index', 'ACID'],
    nextAction: { label: { de: 'SQL & Datenbanken im Quiz üben', en: 'Practice SQL & Databases in Quiz' }, targetView: 'game-rapid-quiz' },
  },

  // =========================================================================
  // 61. WINDOWS 11 ADMIN, SHORTCUTS, USERS & GROUPS
  // =========================================================================
  {
    id: 'les_win11_admin_shortcuts',
    order: 61,
    stage: 'einstieg',
    lernfeld: 'lf2',
    subject: 'windows',
    moduleId: 'M3',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    estimatedMinutes: 17,
    title: {
      de: 'Windows 11 Admin-Praxis: Tastenkombinationen, Benutzer-/Gruppenverwaltung & MMC',
      en: 'Windows 11 Admin Mastery: Shortcuts, Local Users & Groups, and MMC Tools',
    },
    subtitle: {
      de: 'Wie Administratoren einen Windows-11-PC blitzschnell konfigurieren, absichern und warten',
      en: 'How administrators rapidly configure, harden, and maintain a Windows 11 workstation',
    },
    keyTakeaway: {
      de: 'Profis klicken sich nicht durch 10 Menüs: Mit Win+X, Win+R (*.msc-Konsolen), sauberer Gruppenverwaltung (Least Privilege) und BitLocker ist ein Windows-11-Client sicher eingerichtet!',
      en: 'Pros never click through 10 menus: use Win+X, Win+R (*.msc consoles), Least-Privilege local groups, and BitLocker to configure Windows 11 cleanly!',
    },
    learningObjectives: [
      { de: 'Die wichtigsten Windows-11-Admin-Shortcuts (Win+X, Win+R, Strg+Shift+Esc, Win+L, Win+V) sicher aus dem Kopf anwenden', en: 'Use essential Windows 11 admin shortcuts (Win+X, Win+R, Ctrl+Shift+Esc, Win+L, Win+V) fluently' },
      { de: 'Lokale Benutzer, Gruppen (lusrmgr.msc), Computerverwaltung (compmgmt.msc) & Gruppenrichtlinien (gpedit.msc) konfigurieren', en: 'Configure local users, groups (lusrmgr.msc), Computer Management (compmgmt.msc), and Local GPO (gpedit.msc)' },
      { de: 'Einen Firmen-PC nach Best Practice härten: Standardkonto + getrenntes Admin-Konto, BitLocker, Firewall & Datenträgerverwaltung', en: 'Harden a corporate PC: standard user + separate admin account, BitLocker, firewall & Disk Management' },
    ],
    everydayAnalogy: {
      title: { de: 'Hausmeister-Schlüsselbund & Kontrollraum im Bürogebäude', en: 'Facility Manager’s Keyring & Control Room' },
      story: {
        de: 'Ein normaler Mitarbeiter bekommt nur die Chipkarte für sein Büro (Standardbenutzer). Der Hausmeister (Administrator) öffnet über eine geheime Abkürzung (Win+X / Win+R) sofort den Technikraum (Computerverwaltung), schaut in die Sicherungen (Dienste), legt neue Chipkarten für Abteilungen an (Benutzergruppen) und prüft das Wachbuch (Ereignisanzeige).',
        en: 'Regular staff get a badge for their own office (standard user). The facility admin uses a shortcut key (Win+X / Win+R) to enter the control room (Computer Management), manage access groups, inspect services, and read the security log (Event Viewer).',
      },
      mapping: [
        { everyday: { de: 'Geheime Abkürzung zum Technikraum', en: 'Shortcut door to the control room' }, itConcept: { de: 'Win+X (Admin-Menü) & Win+R (Ausführen *.msc)', en: 'Win+X (Power User menu) & Win+R (*.msc)' } },
        { everyday: { de: 'Abteilungs-Schlüsselgruppen statt Einzelschlüssel', en: 'Department key groups instead of individual keys' }, itConcept: { de: 'Lokale Gruppen (lusrmgr.msc): Administratoren, Benutzer, Remotedesktopbenutzer', en: 'Local Groups (lusrmgr.msc): Administrators, Users, Remote Desktop Users' } },
        { everyday: { de: 'Wachbuch für Störungen & Einbrüche', en: 'Security & fault logbook' }, itConcept: { de: 'Ereignisanzeige (eventvwr.msc)', en: 'Event Viewer (eventvwr.msc)' } },
      ],
    },
    glossary: [
      { term: 'MMC (*.msc Konsolen)', simpleExplanation: { de: 'Microsoft Management Console — modulare Admin-Werkzeuge, direkt startbar über Win+R (z. B. compmgmt.msc, diskmgmt.msc, services.msc).', en: 'Microsoft Management Console — modular admin snap-ins launched directly via Win+R (compmgmt.msc, diskmgmt.msc, services.msc).' } },
      { term: 'lusrmgr.msc', simpleExplanation: { de: 'Verwaltung für „Lokale Benutzer und Gruppen“ unter Windows 11 Pro/Enterprise (in Windows Home nicht verfügbar!).', en: 'Local Users and Groups snap-in on Windows 11 Pro/Enterprise (unavailable on Windows Home!).' } },
      { term: 'Least Privilege (Prinzip minimaler Rechte)', simpleExplanation: { de: 'Mitarbeiter arbeiten im Alltag IMMER als Standardbenutzer — Admin-Rechte werden nur gezielt für Installationen über UAC genutzt.', en: 'Users work daily as Standard Users — Admin privileges are elevated strictly when needed via UAC.' } },
      { term: 'gpedit.msc & secpol.msc', simpleExplanation: { de: 'Lokaler Gruppenrichtlinien-Editor (Systemregeln, USB-Sperre, Update-Steuerung) und lokale Sicherheitsrichtlinie (Passwortlänge, Kontosperrung).', en: 'Local Group Policy Editor (OS rules, USB blocks, updates) and Local Security Policy (password policy, lockout).' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die wichtigsten Windows-11-Tastenkombinationen & Win+R Admin-Konsolen', en: 'Must-Know Windows 11 Shortcuts & Win+R Admin Consoles' },
        paragraphs: [
          {
            de: 'Im Helpdesk und bei der Einrichtung neuer Arbeitsplätze sparst du mit Tastenkombinationen jede Woche Stunden. Besonders mächtig sind Win+X (öffnet sofort das Power-User-Menü mit Terminal-Admin, Geräte-Manager, Datenträgerverwaltung) und Win+R für direkte MMC-Konsolen.',
            en: 'In IT support and workstation staging, shortcuts save hours every week. Win+X (Power User menu with Admin Terminal, Device Manager, Disk Management) and Win+R for direct MMC consoles are essential.',
          },
        ],
        bulletPoints: [
          { de: 'Alltags- & Admin-Shortcuts: Win+X (Admin-Menü) · Win+R (Ausführen) · Strg+Shift+Esc (Task-Manager) · Win+L (Sofort sperren!) · Win+I (Einstellungen) · Win+E (Explorer) · Win+V (Zwischenablage-Verlauf) · Win+Shift+S (Screenshot).', en: 'Essential shortcuts: Win+X (Admin menu) · Win+R (Run) · Ctrl+Shift+Esc (Task Manager) · Win+L (Lock PC!) · Win+I (Settings) · Win+E (Explorer) · Win+V (Clipboard history) · Win+Shift+S (Snip).' },
          { de: 'Wichtigste Win+R Konsolen: compmgmt.msc (Computerverwaltung) · lusrmgr.msc (Benutzer & Gruppen) · diskmgmt.msc (Partitionen/Datenträger) · devmgmt.msc (Geräte-Manager/Treiber) · services.msc (Dienste) · eventvwr.msc (Logs).', en: 'Key Win+R consoles: compmgmt.msc (Computer Mgmt) · lusrmgr.msc (Users & Groups) · diskmgmt.msc (Disk Mgmt) · devmgmt.msc (Device Mgmt) · services.msc (Services) · eventvwr.msc (Logs).' },
          { de: 'Netzwerk & Sicherheit direkt: ncpa.cpl (Netzwerkadapter/IPv4-Einstellungen!) · wf.msc (Windows Defender Firewall mit erweiterter Sicherheit) · gpedit.msc (Lokale Gruppenrichtlinien) · sysdm.cpl (Computername & Domänenbeitritt).', en: 'Network & Security direct: ncpa.cpl (Network adapters/IPv4!) · wf.msc (Advanced Firewall) · gpedit.msc (Local Group Policy) · sysdm.cpl (Hostname & Domain join).' },
        ],
        formulaOrCommand: `Win+X → Power-User Menü  |  Win+L → Sperren  |  Strg+Shift+Esc → Task-Manager
Win+R → compmgmt.msc | lusrmgr.msc | diskmgmt.msc | services.msc | ncpa.cpl | wf.msc | gpedit.msc`,
        deepDive: {
          de: 'Windows 11 Home vs. Pro in der IHK-Prüfung: Firmen brauchen zwingend Windows 11 Pro oder Enterprise! Nur Pro/Enterprise bieten Domänenbeitritt (Active Directory / Entra ID), BitLocker-Vollverschlüsselung, Gruppenrichtlinien (gpedit.msc), lusrmgr.msc, Hyper-V und RDP-Host!',
          en: 'Windows 11 Home vs. Pro on IHK exams: Businesses require Windows 11 Pro or Enterprise for Domain Join (AD/Entra ID), full BitLocker, Group Policy (gpedit.msc), lusrmgr.msc, Hyper-V, and RDP Host!',
        },
      },
      {
        heading: { de: 'Benutzer- & Gruppenverwaltung, NTFS-Rechte & PC-Einrichtung als Admin', en: 'User & Group Administration, NTFS Rights & PC Staging Checklist' },
        paragraphs: [
          {
            de: 'Berechtigungen werden in Windows niemals einzeln an Personen geklebt, sondern an Gruppen vergeben! In lusrmgr.msc (oder im Active Directory) steckst du Benutzer in passende Gruppen (z. B. „Buchhaltung“, „Remotedesktopbenutzer“) und vergibst NTFS-Ordnerrechte auf die Gruppe.',
            en: 'Permissions in Windows are assigned to Groups, never directly to individual users! In lusrmgr.msc (or Active Directory), place users into role groups (e.g., "Accounting", "Remote Desktop Users") and grant NTFS permissions to those groups.',
          },
        ],
        bulletPoints: [
          { de: 'Checkliste Firmen-PC einrichten: 1) UEFI Secure Boot + TPM 2.0 prüfen · 2) Windows 11 Pro installieren & Updates/Treiber (devmgmt.msc) · 3) Hostname + Domäne/Entra (sysdm.cpl) · 4) BitLocker aktivieren + Recovery-Key sichern · 5) Standardkonto statt Admin für den Nutzer · 6) Firewall (wf.msc) + Defender prüfen.', en: 'Workstation staging checklist: 1) Verify UEFI Secure Boot + TPM 2.0 · 2) Install Win 11 Pro + drivers/updates · 3) Hostname & Domain/Entra join · 4) Enable BitLocker + escrow key · 5) Standard user account · 6) Verify Defender & Firewall.' },
          { de: 'Wichtige eingebaute Gruppen: Administratoren (Vollzugriff), Benutzer (Alltagsarbeit), Remotedesktopbenutzer (darf per RDP zugreifen), Sicherungs-Operatoren (Backup-Rechte).', en: 'Built-in groups: Administrators (full control), Users (daily work), Remote Desktop Users (RDP login), Backup Operators (backup rights).' },
          { de: 'Profi-Tipp: Mit `Strg+Shift+Enter` im Win+R-Dialog startest du ein Programm (z. B. `cmd` oder `wt`) SOFORT als Administrator!', en: 'Pro tip: Pressing `Ctrl+Shift+Enter` inside the Win+R Run box launches any tool (like `cmd` or `wt`) immediately as Administrator!' },
        ],
        formulaOrCommand: `lusrmgr.msc → Gruppe "Remotedesktopbenutzer" → Mitglied hinzufügen: m.mueller
secpol.msc  → Kontorichtlinien → Kennwortrichtlinie (min. 12 Zeichen, Komplexität, Kontosperrung nach 5 Fehlversuchen)`,
        deepDive: {
          de: 'Clean-Desk & Win+L (DSGVO): Wer seinen Arbeitsplatz verlässt, drückt reflexartig Win+L zum Sperren — zusätzlich erzwingen Admins per Gruppenrichtlinie (gpedit.msc / AD-GPO) eine automatische Bildschirmsperre nach 5–10 Minuten Inaktivität.',
          en: 'Clean-Desk & Win+L (GDPR): Always press Win+L when leaving your desk — admins also enforce an automatic screen lock after 5–10 minutes of inactivity via Group Policy.',
        },
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_win11_msc',
        sentenceBefore: { de: 'Über Win+R öffnet ein Administrator die lokale Benutzer- und Gruppenverwaltung unter Windows 11 Pro direkt mit dem Befehl', en: 'Via Win+R, an administrator opens Local Users and Groups on Windows 11 Pro directly with' },
        sentenceAfter: { de: '.', en: '.' },
        options: [
          { de: 'lusrmgr.msc', en: 'lusrmgr.msc' },
          { de: 'diskmgmt.msc', en: 'diskmgmt.msc' },
          { de: 'devmgmt.msc', en: 'devmgmt.msc' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'lusrmgr.msc = Local Users and Groups Manager. diskmgmt.msc verwaltet Festplatten/Partitionen und devmgmt.msc die Hardware-Treiber.',
          en: 'lusrmgr.msc = Local Users and Groups Manager. diskmgmt.msc manages disks/partitions and devmgmt.msc manages device drivers.',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungswissen Windows-11-Client-Administration', en: 'IHK Exam Essentials: Windows 11 Client Admin' },
      points: [
        { de: 'Warum Windows 11 Pro statt Home im Unternehmen? Domänenbeitritt, GPOs (gpedit.msc), BitLocker, RDP-Server und Hyper-V fehlen in Home!', en: 'Why Windows 11 Pro over Home for businesses? Domain join, GPOs, BitLocker, RDP host, and Hyper-V are absent in Home!' },
        { de: 'Standardbenutzer vs. Admin (Least Privilege): Fängt sich ein Standardbenutzer Malware ein, kann diese weder Windows-Systemdateien noch Schattenkopien anderer Nutzer manipulieren.', en: 'Standard User vs. Admin (Least Privilege): Malware run under a standard user cannot tamper with system files or shadow copies.' },
        { de: 'Hardware-Voraussetzungen Windows 11: 64-Bit-CPU, UEFI mit Secure Boot, TPM 2.0, mind. 4 GB RAM, 64 GB Speicher.', en: 'Windows 11 requirements: 64-bit CPU, UEFI + Secure Boot, TPM 2.0, >= 4 GB RAM, >= 64 GB storage.' },
      ],
    },
    interactiveLab: {
      type: 'windows_ntfs_gpo',
      preset: 'ntfs',
      prompt: {
        de: 'Teste im Windows-Rechte-Labor, wie NTFS- und Freigabeberechtigungen sowie ein explizites „Verweigern“ (Deny) zusammenwirken!',
        en: 'Test in the Windows Permissions Lab how NTFS permissions, Share permissions, and explicit Deny combine!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Ich gebe jedem Mitarbeiter Admin-Rechte, dann muss ich nicht dauernd Programme installieren.“', en: '"I’ll give everyone local admin rights so I don’t have to install apps for them."' },
        rightUnderstanding: { de: 'Fataler Sicherheitsfehler! Verstößt gegen Least Privilege & BSI-Grundschutz — ein einziger Phishing-Klick kompromittiert sofort den ganzen PC inkl. Netzwerk-Credentials.', en: 'Critical security flaw! Violates Least Privilege — a single phish immediately compromises the entire machine and cached credentials.' },
      },
      {
        wrongThought: { de: '„Windows 11 Home reicht für einen Firmen-Laptop in der Domäne völlig aus.“', en: '"Windows 11 Home is fine for a domain-joined company laptop."' },
        rightUnderstanding: { de: 'Windows 11 Home kann keiner Active-Directory-Domäne beitreten und unterstützt kein vollständiges BitLocker oder gpedit.msc.', en: 'Windows 11 Home cannot join an Active Directory domain and lacks full BitLocker and gpedit.msc.' },
      },
    ],
    workedExample: {
      title: { de: 'Neuen Mitarbeiter-PC mit RDP-Zugriff für den Support einrichten', en: 'Staging a Staff PC with Support RDP Access' },
      steps: [
        { de: 'Win+R → sysdm.cpl → PC umbenennen (z. B. WKS-BUHA-04) & Domäne/Arbeitsgruppe prüfen.', en: 'Win+R → sysdm.cpl → rename PC (e.g. WKS-BUHA-04) & verify domain/workgroup.' },
        { de: 'Win+R → lusrmgr.msc → lokales Konto „l.schmidt“ als Standardbenutzer anlegen (Gruppe „Benutzer“).', en: 'Win+R → lusrmgr.msc → create standard user "l.schmidt" (member of "Users").' },
        { de: 'In lusrmgr.msc → Gruppe „Remotedesktopbenutzer“ öffnen → Support-Konto hinzufügen.', en: 'In lusrmgr.msc → open "Remote Desktop Users" → add support account.' },
        { de: 'Win+R → wf.msc → prüfen, ob Remotedesktop (TCP 3389) nur im Domänen-/Privatprofil erlaubt ist, und BitLocker aktivieren.', en: 'Win+R → wf.msc → verify Remote Desktop (TCP 3389) is restricted to Domain/Private profile and enable BitLocker.' },
      ],
      result: { de: 'Sauber gehärteter Windows-11-Client nach Least-Privilege-Prinzip mit funktionierendem Support-Zugang.', en: 'Cleanly hardened Least-Privilege Windows 11 workstation with controlled support access.' },
    },
    miniChecks: [
      {
        question: { de: 'Welche Tastenkombination öffnet unter Windows 11 direkt das Admin-Schnellmenü (Terminal, Geräte-Manager, Datenträgerverwaltung)?', en: 'Which shortcut opens the Windows 11 Power User admin menu (Terminal, Device Manager, Disk Management)?' },
        options: [
          { de: 'Win + X', en: 'Win + X' },
          { de: 'Win + L', en: 'Win + L' },
          { de: 'Alt + F4', en: 'Alt + F4' },
          { de: 'Strg + C', en: 'Ctrl + C' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! Win + X öffnet das Power-User-Menü (dasselbe wie Rechtsklick auf den Start-Button). Win + L sperrt den Bildschirm.',
          en: 'Right! Win + X opens the Power User menu (same as right-clicking Start). Win + L locks the screen.',
        },
      },
      {
        question: { de: 'Welche Windows-11-Edition wird mindestens benötigt, um einen PC einer Active-Directory-Domäne hinzuzufügen und Gruppenrichtlinien (gpedit.msc) zu nutzen?', en: 'Which minimum Windows 11 edition is required to join an Active Directory domain and use Group Policy (gpedit.msc)?' },
        options: [
          { de: 'Windows 11 Pro (oder Enterprise)', en: 'Windows 11 Pro (or Enterprise)' },
          { de: 'Windows 11 Home reicht aus', en: 'Windows 11 Home is sufficient' },
          { de: 'Windows 11 S-Modus', en: 'Windows 11 S Mode' },
          { de: 'Jede beliebige Edition', en: 'Any edition' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! Active Directory, GPOs, lusrmgr.msc, BitLocker-Vollversion und RDP-Host sind erst ab Windows 11 Pro enthalten.',
          en: 'Exactly! Active Directory, GPOs, lusrmgr.msc, full BitLocker, and RDP host require Windows 11 Pro or higher.',
        },
      },
    ],
    feynmanKeywords: ['Windows 11', 'Win+X', 'lusrmgr.msc', 'Least Privilege', 'BitLocker', 'gpedit.msc'],
    nextAction: { label: { de: 'Windows-11-Wissen im Quiz testen', en: 'Test Windows 11 in Quiz' }, targetView: 'game-rapid-quiz' },
  },

  // =========================================================================
  // 62. WHAT IS A TERMINAL? WINDOWS TERMINAL, CMD & POWERSHELL COMMANDS
  // =========================================================================
  {
    id: 'les_win11_terminal_cli',
    order: 62,
    stage: 'ap1',
    lernfeld: 'lf2',
    subject: 'windows',
    moduleId: 'M3',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    estimatedMinutes: 17,
    title: {
      de: 'Was ist ein Terminal? Windows Terminal, CMD & PowerShell Befehle für Admins',
      en: 'What Is a Terminal? Windows Terminal, CMD & PowerShell Admin Commands',
    },
    subtitle: {
      de: 'Vom ersten Verständnis „Was ist eigentlich ein Terminal?“ bis zu den 20 wichtigsten Windows-CLI-Befehlen',
      en: 'From "What actually is a terminal?" to the 20 most essential Windows CLI commands for admins',
    },
    keyTakeaway: {
      de: 'Das Terminal ist nur das Fenster, die Shell (CMD, PowerShell, Bash) ist der Übersetzer, der deine Textbefehle direkt an das Betriebssystem weitergibt!',
      en: 'The Terminal is just the window; the Shell (CMD, PowerShell, Bash) is the interpreter translating your text commands directly to the OS!',
    },
    learningObjectives: [
      { de: 'Klar erklären können, was ein Terminal, eine Shell (CLI) und eine GUI unterscheidet — und warum Profis das Terminal lieben', en: 'Explain the difference between a Terminal, a Shell (CLI), and a GUI — and why pros rely on CLI' },
      { de: 'Windows-Netzwerkdiagnose im Terminal durchführen (ipconfig, ping, tracert, nslookup, netstat, arp)', en: 'Run Windows network diagnostics in the terminal (ipconfig, ping, tracert, nslookup, netstat, arp)' },
      { de: 'Benutzer, Gruppen, Richtlinien, Pakete und Systemreparatur per CLI steuern (net user, gpupdate, winget, sfc, PowerShell)', en: 'Manage users, groups, policies, packages, and repairs via CLI (net user, gpupdate, winget, sfc, PowerShell)' },
    ],
    everydayAnalogy: {
      title: { de: 'Speisekarte mit Bildern (GUI) vs. Direktbestellung beim Koch (Terminal)', en: 'Picture Menu (GUI) vs. Talking Directly to the Chef (Terminal)' },
      story: {
        de: 'Die grafische Oberfläche (GUI mit Maus und Fenstern) ist wie eine bunte Bild-Speisekarte: Einsteiger finden sofort etwas, aber für 100 Sonderwünsche klickst du dich kaputt. Das Terminal (CLI = Command Line Interface) ist das direkte Sprechrohr zum Betriebssystem: Ein einziger Satz wie `ipconfig /flushdns` oder `winget upgrade --all` erledigt in 1 Sekunde, wofür man mit der Maus 20 Klicks bräuchte — und lässt sich speichern & automatisieren!',
        en: 'A GUI is like a picture menu: easy to browse, slow for repetitive bulk work. A Terminal (CLI) is a direct intercom to the OS: a single command like `ipconfig /flushdns` or `winget upgrade --all` finishes in 1 second what takes 20 clicks — and can be automated in scripts!',
      },
      mapping: [
        { everyday: { de: 'Das Mikrofon / Fenster', en: 'The microphone / window' }, itConcept: { de: 'Terminal (z. B. Windows Terminal `wt`)', en: 'Terminal emulator (e.g. Windows Terminal `wt`)' } },
        { everyday: { de: 'Der Dolmetscher dahinter', en: 'The interpreter behind it' }, itConcept: { de: 'Shell (PowerShell, CMD, Linux Bash)', en: 'Shell (PowerShell, CMD, Linux Bash)' } },
        { everyday: { de: 'Einzelner klarer Auftrag', en: 'A single precise instruction' }, itConcept: { de: 'Befehl + Parameter (z. B. `ping -t 1.1.1.1`)', en: 'Command + flags (e.g. `ping -t 1.1.1.1`)' } },
      ],
    },
    glossary: [
      { term: 'Terminal vs. Shell', simpleExplanation: { de: 'Windows Terminal (`wt`) ist das moderne Tab-Fenster. Darin läuft eine Shell — z. B. PowerShell (modern, objektorientiert), CMD (klassisch) oder WSL-Bash (Linux).', en: 'Windows Terminal (`wt`) is the tabbed window host. Inside it runs a Shell — PowerShell (modern, object-based), CMD (legacy), or WSL Bash (Linux).' } },
      { term: 'Prompt & Arbeitsverzeichnis', simpleExplanation: { de: 'Zeigt an, wo du dich gerade befindest (z. B. `PS C:\\Users\\Admin>`). Mit `cd` wechselst du den Ordner, mit `dir` / `ls` listest du den Inhalt.', en: 'Shows your current working directory (`PS C:\\Users\\Admin>`). Use `cd` to change folders and `dir`/`ls` to list files.' } },
      { term: 'Admin-Terminal (Elevated)', simpleExplanation: { de: 'Viele Systembefehle (`sfc`, `net user`, `netsh`) erfordern Administratorrechte: Rechtsklick → „Als Administrator ausführen“ (oder Win+X → A).', en: 'System commands (`sfc`, `net user`, `netsh`) require elevation: Right-click → Run as Administrator (or Win+X → A).' } },
      { term: 'winget', simpleExplanation: { de: 'Der offizielle Windows-11-Paketmanager im Terminal — installiert und aktualisiert Programme mit einer Zeile (`winget install 7zip.7zip`).', en: 'Official Windows 11 CLI package manager — installs and updates apps in one line (`winget install 7zip.7zip`).' } },
    ],
    readingSections: [
      {
        heading: { de: 'Netzwerk- & System-Diagnose im Windows Terminal (Die Top-Befehle)', en: 'Network & System Diagnostics in Windows Terminal (Top Commands)' },
        paragraphs: [
          {
            de: 'Egal ob im First-Level-Support oder in der IHK-Prüfung: Wenn ein Windows-PC „kein Internet“ hat, greifen Profis sofort zum Terminal und prüfen Schicht für Schicht von unten nach oben — IP-Konfiguration, Gateway, DNS und offene Ports.',
            en: 'Whether in helpdesk support or an IHK exam: when a Windows PC has "no internet", pros open the terminal and verify layer by layer — IP config, gateway, DNS, and listening ports.',
          },
        ],
        bulletPoints: [
          { de: 'ipconfig /all (zeigt IP, Maske, Gateway, DNS, MAC, DHCP-Lease) · ipconfig /release && ipconfig /renew (neue DHCP-IP) · ipconfig /flushdns (DNS-Cache leeren).', en: 'ipconfig /all (IP, mask, gateway, DNS, MAC, DHCP) · ipconfig /release && /renew · ipconfig /flushdns (clear DNS cache).' },
          { de: 'ping 8.8.8.8 (ICMP-Erreichbarkeit; -t für Dauerping, Abbruch mit Strg+C) · tracert www.ihk.de (zeigt jeden Router-Hop auf dem Weg).', en: 'ping 8.8.8.8 (ICMP reachability; -t continuous, Ctrl+C stops) · tracert www.ihk.de (traces router hops).' },
          { de: 'nslookup www.ihk.de (prüft DNS-Auflösung) · arp -a (zeigt IP↔MAC-Tabelle im LAN) · netstat -ano (offene Ports inkl. Prozess-ID PID!).', en: 'nslookup www.ihk.de (DNS lookup) · arp -a (IP↔MAC LAN table) · netstat -ano (open ports + owning PID!).' },
        ],
        formulaOrCommand: `ipconfig /all
ipconfig /flushdns
nslookup server01.firma.local
netstat -ano | findstr :443
Test-NetConnection 10.10.20.5 -Port 443   # PowerShell TCP-Port-Test`,
        deepDive: {
          de: 'Terminal-Turbo-Tasten: Mit `Tab` vervollständigt die Shell Ordner- und Befehlsnamen automatisch! Mit `Pfeil hoch ↑` holst du frühere Befehle zurück, `cls` leert den Bildschirm, und `Strg+C` bricht hängende Befehle sofort ab.',
          en: 'Terminal speed keys: `Tab` auto-completes paths and commands, `Up Arrow ↑` recalls command history, `cls` clears the screen, and `Ctrl+C` aborts running commands.',
        },
      },
      {
        heading: { de: 'Benutzer, Gruppen, Gruppenrichtlinien & Wartung per CLI', en: 'Users, Groups, Group Policy & Maintenance via CLI' },
        paragraphs: [
          {
            de: 'Alles, was in der grafischen Verwaltung geht, funktioniert im Terminal noch schneller — und lässt sich für 50 Rechner skripten! Besonders wichtig sind Benutzer-/Gruppenbefehle, Gruppenrichtlinien-Updates und die Windows-Systemreparatur.',
            en: 'Everything available in graphical tools runs even faster in the terminal — and scales to 50 PCs via scripts! Focus on user/group commands, GPO refresh, and OS integrity repair.',
          },
        ],
        bulletPoints: [
          { de: 'Identität & Rechte prüfen: `whoami` (aktueller Benutzer) · `whoami /groups` (alle Gruppenmitgliedschaften) · `hostname` (PC-Name).', en: 'Identity & groups: `whoami` · `whoami /groups` · `hostname`.' },
          { de: 'Benutzer & Gruppen im Admin-Terminal: `net user max Passwort123! /add` · `net localgroup Administratoren max /add` (oder PowerShell `Add-LocalGroupMember`).', en: 'Local users & groups (Admin): `net user max Pass123! /add` · `net localgroup Administrators max /add` (or `Add-LocalGroupMember`).' },
          { de: 'GPO, Updates & Reparatur: `gpupdate /force` (GPOs sofort neu laden) · `gpresult /r` (angewendete GPOs anzeigen) · `sfc /scannow` (Systemdateien prüfen) · `winget upgrade --all` · `robocopy C:\\Daten D:\\Backup /MIR` · `shutdown /r /t 0` (sofort neu starten).', en: 'GPO, packages & repair: `gpupdate /force` · `gpresult /r` · `sfc /scannow` · `winget upgrade --all` · `robocopy C:\\Data D:\\Backup /MIR` · `shutdown /r /t 0`.' },
        ],
        formulaOrCommand: `whoami /groups
gpupdate /force && gpresult /r
net localgroup Remotedesktopbenutzer support01 /add
winget list  |  winget upgrade --all`,
        deepDive: {
          de: 'CMD vs. PowerShell Merkregel: CMD kennt nur Text und klassische `.bat`-Dateien. PowerShell verarbeitet echte .NET-Objekte (`Verb-Nomen` wie `Get-LocalUser`, `Get-Service`, `Restart-Service`) und kann nahezu alle CMD-Befehle zusätzlich mit ausführen!',
          en: 'CMD vs. PowerShell rule: CMD handles plain text and `.bat` scripts. PowerShell handles .NET objects (`Verb-Noun` like `Get-LocalUser`, `Get-Service`) and also runs classic CMD commands seamlessly!',
        },
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_win_gpupdate',
        sentenceBefore: { de: 'Um geänderte Gruppenrichtlinien auf einem Windows-11-Client sofort neu anzufordern, führt der Admin im Terminal', en: 'To immediately force a refresh of Group Policies on a Windows 11 client, the admin runs' },
        sentenceAfter: { de: 'aus.', en: 'in the terminal.' },
        options: [
          { de: 'gpupdate /force', en: 'gpupdate /force' },
          { de: 'ipconfig /renew', en: 'ipconfig /renew' },
          { de: 'sfc /scannow', en: 'sfc /scannow' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'gpupdate /force erzwingt das sofortige Neuladen aller Computer- und Benutzerrichtlinien; mit gpresult /r prüft man das Ergebnis.',
          en: 'gpupdate /force immediately reapplies computer and user Group Policies; gpresult /r verifies applied policies.',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungswissen Windows-Kommandozeile', en: 'IHK Exam Essentials: Windows CLI' },
      points: [
        { de: 'Diagnose-Kette bei Netzwerkstörung: 1) `ipconfig /all` (IP & Gateway?) → 2) `ping <Gateway>` → 3) `ping 8.8.8.8` (Routing?) → 4) `nslookup` (DNS?).', en: 'Network triage chain: 1) `ipconfig /all` → 2) `ping <gateway>` → 3) `ping 8.8.8.8` (routing?) → 4) `nslookup` (DNS?).' },
        { de: '`netstat -ano` zeigt offene Verbindungen/Ports plus PID; mit `tasklist /fi "PID eq 1234"` findest du sofort das zugehörige Programm.', en: '`netstat -ano` shows open ports plus PID; `tasklist /fi "PID eq 1234"` reveals the owning executable.' },
        { de: 'Um einen Remote-Dienst auf TCP-Port 443 zu testen, reicht `ping` (ICMP) nicht — nutze PowerShell `Test-NetConnection <IP> -Port 443`!', en: 'ICMP `ping` cannot verify TCP ports — use PowerShell `Test-NetConnection <IP> -Port 443`!' },
      ],
    },
    interactiveLab: {
      type: 'windows_ntfs_gpo',
      preset: 'gpo',
      prompt: {
        de: 'Prüfe im Windows-Labor die Auswertungsreihenfolge (LSDOU) von Gruppenrichtlinien, die du anschließend per gpupdate /force aktivierst!',
        en: 'Explore Group Policy evaluation order (LSDOU) in the Windows lab before refreshing with gpupdate /force!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Terminal und CMD sind genau dasselbe.“', en: '"Terminal and CMD are the exact same thing."' },
        rightUnderstanding: { de: 'Windows Terminal (`wt`) ist die moderne App mit Tabs; CMD und PowerShell sind die eigentlichen Shells, die darin laufen.', en: 'Windows Terminal (`wt`) is the modern tabbed host app; CMD and PowerShell are the shells running inside it.' },
      },
      {
        wrongThought: { de: '„Wenn ping auf eine Webseite scheitert, ist garantiert das Kabel kaputt.“', en: '"If pinging a website fails, the cable must be broken."' },
        rightUnderstanding: { de: 'Viele Server/Firewalls blockieren ICMP-Ping! Prüfe immer erst `ipconfig /all`, Gateway-Ping, `nslookup` und `Test-NetConnection -Port 443`.', en: 'Many servers/firewalls drop ICMP ping! Always check `ipconfig /all`, gateway ping, `nslookup`, and `Test-NetConnection -Port 443`.' },
      },
    ],
    workedExample: {
      title: { de: 'Störung: Intranet-Server zeigt nach IP-Wechsel noch die alte Adresse', en: 'Troubleshooting: Intranet Server Still Resolves to Old IP' },
      steps: [
        { de: 'Win+X → Terminal öffnen → `nslookup intranet.firma.local` zeigt noch die veraltete IP.', en: 'Win+X → open Terminal → `nslookup intranet.firma.local` shows the stale IP.' },
        { de: 'Lokalen Windows-DNS-Cache leeren: `ipconfig /flushdns`.', en: 'Flush local Windows DNS cache: `ipconfig /flushdns`.' },
        { de: 'Erneut prüfen mit `nslookup intranet.firma.local` → liefert jetzt die neue IP 10.10.20.45.', en: 'Re-check via `nslookup intranet.firma.local` → now resolves to 10.10.20.45.' },
        { de: 'HTTPS-Erreichbarkeit per PowerShell bestätigen: `Test-NetConnection 10.10.20.45 -Port 443` → TcpTestSucceeded : True.', en: 'Verify HTTPS reachability: `Test-NetConnection 10.10.20.45 -Port 443` → TcpTestSucceeded : True.' },
      ],
      result: { de: 'Störung in 30 Sekunden per Terminal sauber diagnostiziert und behoben!', en: 'Issue diagnosed and fixed cleanly via terminal in 30 seconds!' },
    },
    miniChecks: [
      {
        question: { de: 'Welcher Windows-Terminal-Befehl leert den lokalen DNS-Zwischenspeicher nach einer DNS-Umstellung?', en: 'Which Windows terminal command clears the local DNS cache after a DNS record change?' },
        options: [
          { de: 'ipconfig /flushdns', en: 'ipconfig /flushdns' },
          { de: 'arp -a', en: 'arp -a' },
          { de: 'gpresult /r', en: 'gpresult /r' },
          { de: 'chkdsk /f', en: 'chkdsk /f' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! `ipconfig /flushdns` löscht veraltete DNS-Einträge im lokalen Windows-Resolver-Cache.',
          en: 'Exactly! `ipconfig /flushdns` purges stale entries from the local Windows DNS resolver cache.',
        },
      },
      {
        question: { de: 'Mit welchem Befehl prüfen Sie unter Windows (CMD/Terminal) alle offenen Ports inklusive der zugehörigen Prozess-ID (PID)?', en: 'Which Windows command lists all open ports along with their owning Process ID (PID)?' },
        options: [
          { de: 'netstat -ano', en: 'netstat -ano' },
          { de: 'whoami /all', en: 'whoami /all' },
          { de: 'tracert localhost', en: 'tracert localhost' },
          { de: 'sfc /scannow', en: 'sfc /scannow' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! `-a` zeigt alle Verbindungen/Listening-Ports, `-n` numerisch (schnell), `-o` die Prozess-ID (PID).',
          en: 'Right! `-a` lists all sockets, `-n` displays numeric addresses/ports, and `-o` includes the owning PID.',
        },
      },
    ],
    feynmanKeywords: ['Terminal', 'Shell', 'PowerShell', 'ipconfig', 'netstat', 'gpupdate', 'winget'],
    nextAction: { label: { de: 'CLI-Diagnose im Incident Terminal üben', en: 'Practice CLI Diagnostics in Incident Terminal' }, targetView: 'game-incident-terminal' },
  },

  // =========================================================================
  // 63. LINUX TERMINAL & SHELL MASTERY
  // =========================================================================
  {
    id: 'les_linux_terminal_mastery',
    order: 63,
    stage: 'ap1',
    lernfeld: 'lf5',
    subject: 'linux',
    moduleId: 'M3',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    estimatedMinutes: 18,
    title: {
      de: 'Linux Terminal & Shell-Meisterschaft: Shortcuts, Dateien, Benutzer, Pakete & Prozesse',
      en: 'Linux Terminal & Shell Mastery: Shortcuts, Files, Users, Packages & Processes',
    },
    subtitle: {
      de: 'Sicher auf jedem Linux-Server (SSH/Bash) bewegen — von `cd`/`ls` bis `sudo`, `usermod`, `apt`, `tar` und `systemctl`',
      en: 'Navigate any Linux server (SSH/Bash) with confidence — from `cd`/`ls` to `sudo`, `usermod`, `apt`, `tar`, and `systemctl`',
    },
    keyTakeaway: {
      de: 'Auf Linux-Servern gibt es fast nie eine Maus: Wer Navigation (`ls/cd/find/grep`), Benutzer (`sudo/usermod`), Prozesse (`ps/ss/systemctl`) und Bash-Shortcuts (`Tab/Strg+R/Strg+C`) beherrscht, meistert jeden Server!',
      en: 'Linux servers rarely have a GUI: mastering navigation (`ls/cd/find/grep`), users (`sudo/usermod`), processes (`ps/ss/systemctl`), and Bash shortcuts (`Tab/Ctrl+R/Ctrl+C`) unlocks every server!',
    },
    learningObjectives: [
      { de: 'Sich per Bash-Shortcuts (Tab, Strg+R, Strg+C, Strg+L) und Dateibefehlen (pwd, ls -la, cp, mv, rm, find, grep) sicher bewegen', en: 'Navigate fluently using Bash shortcuts (Tab, Ctrl+R, Ctrl+C, Ctrl+L) and file commands' },
      { de: 'Benutzer, Gruppen, sudo-Rechte und Software-Pakete (apt / dnf) im Linux-Terminal verwalten', en: 'Manage Linux users, groups, sudo privileges, and software packages (apt / dnf)' },
      { de: 'Prozesse, Festplattenplatz, Archive (tar), Dienste (systemctl) und Netzwerk (ip, ss) souverän analysieren', en: 'Inspect processes, disk usage, archives (tar), services (systemctl), and networking (ip, ss)' },
    ],
    everydayAnalogy: {
      title: { de: 'Flugzeug-Cockpit per Tastatur statt Touchscreen', en: 'Aircraft Cockpit via Precision Switches' },
      story: {
        de: 'Ein Linux-Server im Rechenzentrum hat oft gar keinen Monitor angeschlossen — du schaltest dich per SSH verschlüsselt auf sein Terminal. Weil dort jedes Zeichen zählt, hat Linux ultrakurze Standardbefehle (`ls` = list, `cp` = copy, `mv` = move, `rm` = remove) und geniale Abkürzungen wie `Tab` (Autovervollständigung) und `Strg+R` (Suche in alten Befehlen).',
        en: 'A datacenter Linux server rarely has a monitor — you connect over encrypted SSH into its terminal. Every keystroke counts, so Linux uses crisp short verbs (`ls`, `cp`, `mv`, `rm`) and fast shortcuts like `Tab` completion and `Ctrl+R` reverse history search.',
      },
      mapping: [
        { everyday: { de: 'Verschlüsselte Fernsteuerung zum Server', en: 'Encrypted remote link to server' }, itConcept: { de: 'SSH (`ssh admin@10.10.20.5`) → Bash-Shell', en: 'SSH (`ssh admin@10.10.20.5`) → Bash shell' } },
        { everyday: { de: 'Kurzzeitiger Master-Schlüssel für Umbau', en: 'Temporary master key for maintenance' }, itConcept: { de: '`sudo <befehl>` (Root-Rechte nur für 1 Aktion)', en: '`sudo <command>` (root elevation for 1 command)' } },
        { everyday: { de: 'Umzugskarton packen & komprimieren', en: 'Packing & compressing a moving box' }, itConcept: { de: '`tar -czvf backup.tar.gz /etc/nginx`', en: '`tar -czvf backup.tar.gz /etc/nginx`' } },
      ],
    },
    glossary: [
      { term: 'Bash (Bourne Again Shell)', simpleExplanation: { de: 'Die Standard-Kommandozeile auf fast allen Linux-Systemen; interpretiert Befehle, Pipes (|), Variablen und Shell-Skripte.', en: 'The default command-line shell on most Linux distributions; runs commands, pipes (|), variables, and scripts.' } },
      { term: 'sudo (Superuser Do)', simpleExplanation: { de: 'Führt genau einen Befehl mit Administrator-(root-)Rechten aus und protokolliert die Aktion sauber im Log.', en: 'Executes a single command with root privileges while logging who ran it.' } },
      { term: 'Case-Sensitivity (Groß-/Kleinschreibung)', simpleExplanation: { de: 'Anders als Windows unterscheidet Linux streng zwischen `Config.txt` und `config.txt` — das sind zwei verschiedene Dateien!', en: 'Unlike Windows, Linux is strictly case-sensitive: `Config.txt` and `config.txt` are two completely different files!' } },
      { term: 'man & --help', simpleExplanation: { de: 'Eingebautes Handbuch direkt im Terminal: `man grep` oder `ss --help` erklärt jede Option auch komplett offline.', en: 'Built-in offline manual right in the terminal: `man grep` or `ss --help` documents every flag.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Bash-Shortcuts & die 15 wichtigsten Datei- und Suchbefehle', en: 'Bash Shortcuts & the 15 Most Essential File & Search Commands' },
        paragraphs: [
          {
            de: 'Einsteiger tippen oft ganze Pfade mühsam Buchstabe für Buchstabe ab. Mit den 6 wichtigsten Terminal-Shortcuts arbeitest du sofort dreimal schneller und machst kaum Tippfehler:',
            en: 'Beginners often type long paths letter by letter. Mastering these 6 Bash shortcuts instantly triples your speed and eliminates typos:',
          },
        ],
        bulletPoints: [
          { de: 'Terminal-Shortcuts: `Tab` (vervollständigt Befehle/Dateien) · `Strg+C` (bricht laufenden Befehl ab) · `Strg+L` (Bildschirm leeren) · `Strg+R` (alte Befehle durchsuchen!) · `Strg+A / Strg+E` (Zeilenanfang / -ende) · `Strg+D` (Shell/SSH beenden).', en: 'Terminal shortcuts: `Tab` (auto-complete) · `Ctrl+C` (abort) · `Ctrl+L` (clear screen) · `Ctrl+R` (search history!) · `Ctrl+A / Ctrl+E` (line start/end) · `Ctrl+D` (logout).' },
          { de: 'Navigation & Dateien: `pwd` (Wo bin ich?) · `ls -la` (alle Dateien inkl. versteckte `.dateien` & Rechte) · `cd /var/log` (`cd ..` hoch, `cd ~` Home) · `mkdir -p a/b/c` · `cp -r` · `mv` (verschieben/umbenennen) · `rm -i` (löschen; Vorsicht bei `rm -rf`!).', en: 'Navigation & files: `pwd` · `ls -la` (all files + permissions) · `cd /var/log` (`cd ..`, `cd ~`) · `mkdir -p` · `cp -r` · `mv` · `rm -i` (careful with `rm -rf`!).' },
          { de: 'Lesen & Suchen: `cat` (kurze Datei) · `less` (blättern, `q` beendet) · `tail -f /var/log/syslog` (Live-Log!) · `grep -rn "ERROR" /var/log/` (Textsuche) · `find /etc -name "*.conf"` (Dateisuche).', en: 'Read & search: `cat` · `less` (`q` quits) · `tail -f /var/log/syslog` (live tail!) · `grep -rn "ERROR" /var/log/` · `find /etc -name "*.conf"`.' },
        ],
        formulaOrCommand: `pwd && ls -lah /etc/nginx
tail -n 30 -f /var/log/syslog
grep -i "failed" /var/log/auth.log | wc -l`,
        deepDive: {
          de: 'Sicherheitstipp `rm -rf`: Linux hat im Terminal KEINEN Papierkorb! Ein falsch gesetztes Leerzeichen bei `sudo rm -rf / tmp` löscht das gesamte Root-Dateisystem — vor dem Löschen immer erst mit `ls` prüfen!',
          en: 'Safety warning on `rm -rf`: The Linux terminal has NO Recycle Bin! Always preview wildcards with `ls` before running `rm`!',
        },
      },
      {
        heading: { de: 'Benutzer, Gruppen, Pakete, Prozesse, Speicher & Netzwerk', en: 'Users, Groups, Packages, Processes, Storage & Networking' },
        paragraphs: [
          {
            de: 'Als Linux-Administrator richtest du Benutzerkonten ein, hältst Pakete aktuell, überwachst CPU/RAM/Festplatte und steuerst Dienste über systemd. Fast alle wichtigen Informationen liegen als reine Textdateien (z. B. `/etc/passwd`, `/etc/group`, `/etc/hosts`).',
            en: 'As a Linux admin you manage accounts, keep packages patched, watch CPU/RAM/disks, and control services via systemd. Nearly all config lives in readable text files (`/etc/passwd`, `/etc/group`, `/etc/hosts`).',
          },
        ],
        bulletPoints: [
          { de: 'Benutzer & Gruppen: `sudo adduser anna` · `sudo usermod -aG sudo,docker anna` (WICHTIG: `-a` für append, sonst verliert der User alle alten Gruppen!) · `id anna` · `passwd`.', en: 'Users & groups: `sudo adduser anna` · `sudo usermod -aG sudo,docker anna` (CRITICAL: `-a` appends so existing groups aren’t wiped!) · `id anna` · `passwd`.' },
          { de: 'Pakete (Debian/Ubuntu): `sudo apt update && sudo apt upgrade -y` · `sudo apt install htop curl` (RedHat/Fedora: `sudo dnf install ...`).', en: 'Packages (Debian/Ubuntu): `sudo apt update && sudo apt upgrade -y` · `sudo apt install htop curl` (RHEL/Fedora: `sudo dnf install ...`).' },
          { de: 'Prozesse, Speicher, Archive & Netz: `ps aux` / `htop` / `kill -15 <PID>` · `df -h` (freie Partitionen) · `du -sh *` (Ordnergröße) · `tar -czvf archiv.tar.gz ordner/` (packen) / `tar -xzvf` (entpacken) · `ip a` · `ip r` · `ss -tulpen` · `systemctl status/restart nginx`.', en: 'Processes, disk, tar & net: `ps aux` / `htop` / `kill -15 <PID>` · `df -h` · `du -sh *` · `tar -czvf` / `tar -xzvf` · `ip a` · `ip r` · `ss -tulpen` · `systemctl status/restart nginx`.' },
        ],
        formulaOrCommand: `sudo usermod -aG sudo anna && id anna
sudo apt update && sudo apt install -y curl htop
df -h && ss -tulpen
tar -czvf etc-backup.tar.gz /etc/nginx`,
        deepDive: {
          de: 'Prüfungsklassiker `usermod -aG` vs. `usermod -G`: Vergisst man das `-a` (append), überschreibt Linux die komplette Zusatzgruppenliste des Benutzers — im schlimmsten Fall sperrt sich ein Admin selbst aus der `sudo`-Gruppe aus!',
          en: 'Exam classic `usermod -aG` vs. `usermod -G`: Omitting `-a` (append) replaces the user’s entire supplementary group list — potentially locking an admin out of `sudo`!',
        },
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_linux_usermod',
        sentenceBefore: { de: 'Um einen Linux-Benutzer einer neuen Zusatzgruppe hinzuzufügen, OHNE seine bisherigen Gruppen zu löschen, nutzt man', en: 'To add a Linux user to a supplementary group WITHOUT removing their existing groups, run' },
        sentenceAfter: { de: 'docker anna.', en: 'docker anna.' },
        options: [
          { de: 'sudo usermod -aG', en: 'sudo usermod -aG' },
          { de: 'sudo usermod -G', en: 'sudo usermod -G' },
          { de: 'sudo chmod -R', en: 'sudo chmod -R' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'Das Flag `-a` (append) hängt die Gruppe an die bestehenden Mitgliedschaften an, statt sie zu überschreiben!',
          en: 'The `-a` (append) flag adds the group while preserving all existing memberships!',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK-Prüfungswissen Linux Terminal & Administration', en: 'IHK Exam Essentials: Linux Terminal & Admin' },
      points: [
        { de: 'Moderne Befehle kennen: `ip a` / `ip r` statt veraltetem `ifconfig`/`route`; `ss -tulpen` statt `netstat`; `systemctl` statt `service`.', en: 'Know modern tools: `ip a`/`ip r` over legacy `ifconfig`/`route`; `ss -tulpen` over `netstat`; `systemctl` over `service`.' },
        { de: 'Text-Editoren im Terminal: `nano datei.conf` (einsteigerfreundlich: Strg+O speichern, Strg+X beenden) oder `vim` (`i` einfügen, `Esc`, `:wq` speichern & schließen).', en: 'Terminal editors: `nano file.conf` (beginner-friendly: Ctrl+O save, Ctrl+X exit) or `vim` (`i` insert, `Esc`, `:wq` save & quit).' },
        { de: 'Die wichtigsten Log-Dateien liegen in `/var/log/` — bei systemd-Systemen liest man Dienst-Logs zentral mit `journalctl -u <dienst> -n 50`.', en: 'Logs live in `/var/log/` — on systemd hosts inspect service logs via `journalctl -u <service> -n 50`.' },
      ],
    },
    interactiveLab: {
      type: 'linux_chmod_fhs',
      preset: 'fhs',
      prompt: {
        de: 'Erkunde im Linux-Labor den Verzeichnisbaum (FHS) und berechne Oktalrechte (chmod) interaktiv per Klick!',
        en: 'Explore the Linux Filesystem Hierarchy Standard (FHS) and calculate chmod octal modes interactively!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Auf Linux darf ich mich dauerhaft direkt als root einloggen, das ist bequemer.“', en: '"Logging in directly as root all the time is more convenient."' },
        rightUnderstanding: { de: 'Schwere Sicherheitslücke! Direkt-Root-Login über SSH immer sperren (`PermitRootLogin no`) und stattdessen als normaler Benutzer mit `sudo` arbeiten (Nachvollziehbarkeit + Schutz vor Tippfehlern).', en: 'Major security risk! Disable SSH root login (`PermitRootLogin no`) and use a standard user with `sudo` for auditing and safety.' },
      },
      {
        wrongThought: { de: '„`apt update` installiert automatisch alle Sicherheitsupdates.“', en: '"`apt update` automatically installs all security updates."' },
        rightUnderstanding: { de: '`apt update` lädt NUR die aktuellen Paketlisten herunter. Erst `apt upgrade` installiert tatsächlich die neuen Paketversionen!', en: '`apt update` ONLY refreshes package index lists. You must run `apt upgrade` to actually install updated packages!' },
      },
    ],
    workedExample: {
      title: { de: 'Volle Festplatte auf einem Ubuntu-Server finden & bereinigen', en: 'Locating & Freeing a Full Disk on an Ubuntu Server' },
      steps: [
        { de: '`df -h` zeigt: Partition `/` ist zu 99 % belegt (100 % voll → Datenbank schreibt nicht mehr!).', en: '`df -h` shows `/` partition is 99% full (database refuses writes!).' },
        { de: '`sudo du -sh /var/* | sort -h` findet den Übeltäter: `/var/log` belegt 18 GB.', en: '`sudo du -sh /var/* | sort -h` pinpoints `/var/log` consuming 18 GB.' },
        { de: 'Alte Logs sicher archivieren oder Journal begrenzen: `sudo journalctl --vacuum-size=500M`.', en: 'Shrink oversized systemd journal cleanly: `sudo journalctl --vacuum-size=500M`.' },
        { de: 'Erneut `df -h` + `systemctl status postgresql` prüfen → wieder 35 % frei und Dienst aktiv (running)!', en: 'Verify with `df -h` and `systemctl status postgresql` → 35% free and service active!' },
      ],
      result: { de: 'Server-Engpass rein über das Terminal ohne Neustart sauber behoben.', en: 'Disk outage resolved cleanly from the terminal with zero reboot.' },
    },
    miniChecks: [
      {
        question: { de: 'Was bewirkt die Kombination `sudo apt update && sudo apt upgrade` unter Debian/Ubuntu?', en: 'What does `sudo apt update && sudo apt upgrade` do on Debian/Ubuntu?' },
        options: [
          { de: 'Zuerst werden die Paketlisten aktualisiert (`update`), danach werden die installierten Pakete auf neue Versionen gebracht (`upgrade`).', en: 'First refreshes package index lists (`update`), then upgrades installed packages (`upgrade`).' },
          { de: 'Es löscht alle installierten Programme und installiert Linux neu.', en: 'It removes all apps and reinstalls Linux.' },
          { de: 'Es ändert das Root-Passwort.', en: 'It resets the root password.' },
          { de: 'Es startet nur die Firewall neu.', en: 'It only restarts the firewall.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! `&&` führt den zweiten Befehl (`upgrade`) nur dann aus, wenn der erste (`update`) fehlerfrei abgeschlossen wurde.',
          en: 'Exactly! `&&` runs the second command (`upgrade`) only if `update` succeeded cleanly.',
        },
      },
      {
        question: { de: 'Mit welcher Tastenkombination durchsuchen Sie im Linux-Terminal (Bash) blitzschnell Ihre bereits früher eingegebenen Befehle?', en: 'Which keyboard shortcut lets you quickly reverse-search your previous commands in Bash?' },
        options: [
          { de: 'Strg + R (Reverse-i-Search)', en: 'Ctrl + R (Reverse-i-Search)' },
          { de: 'Alt + F4', en: 'Alt + F4' },
          { de: 'Strg + X', en: 'Ctrl + X' },
          { de: 'Win + E', en: 'Win + E' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! Nach `Strg + R` einfach ein Stichwort wie `systemctl` oder `ssh` tippen — Bash findet sofort den passenden früheren Befehl.',
          en: 'Right! Press `Ctrl + R` and type any fragment like `systemctl` or `ssh` to jump straight to matching history entries.',
        },
      },
    ],
    feynmanKeywords: ['Bash', 'sudo', 'usermod', 'apt', 'grep', 'df -h', 'systemctl'],
    nextAction: { label: { de: 'Linux-Störungen im Incident Terminal lösen', en: 'Solve Linux Tickets in Incident Terminal' }, targetView: 'game-incident-terminal' },
  },
];
