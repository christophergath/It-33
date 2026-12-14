import type { SimpleExplanationPack } from './simpleExplainTypes';

export const SIMPLE_EXPLAIN_STAGE_1: Record<string, SimpleExplanationPack> = {
  les_m1_osi_tcp: {
    simpleStory: [
      {
        de: 'Stell dir vor, du schreibst deiner Oma in einer anderen Stadt eine geheime Geburtstagskarte. Du wirfst den Zettel aber nicht einfach nackt auf die Straße! Zuerst steckst du ihn in einen hübschen Umschlag, klebst Omas Namen drauf, steckst ihn in einen gelben Postkasten, der Postwagen fährt ihn ins große Verteilzentrum, dort geht er in einen LKW auf die Autobahn und am Ende wirft Omas Briefträger ihn genau in ihren Briefkasten.',
        en: 'Imagine mailing a birthday card to Grandma in another city. You never toss the bare note into the street—you put it in an envelope, write her address, drop it in a mailbox, a truck carries it down the highway, and her mail carrier delivers it to her door.',
      },
      {
        de: 'Exakt so verschicken Computer Daten übers Internet! Damit sich kein Hersteller streitet, hat man die ganze Reise in 7 saubere Arbeitsschritte aufgeteilt – das OSI-Modell (Schicht 7 ganz oben bei deiner App bis Schicht 1 ganz unten beim Kabel). Jede Schicht packt einen neuen Umschlag mit eigenen Infos drumherum; beim Empfänger werden alle 7 Umschläge der Reihe nach wieder ausgepackt!',
        en: 'Computers send data the exact same way in 7 organized steps—the OSI Model (Layer 7 at your app down to Layer 1 at the cable). Each layer wraps an extra envelope around the message, and the receiver unwraps them one by one!',
      },
      {
        de: 'Und was sind Ports? Stell dir ein großes Hochhaus vor: Die IP-Adresse ist die Hausnummer auf der Straße, damit die Post das richtige Haus findet. Der PORT ist die Klingelnummer an der Haustür! Klingel 443 gehört dem Webbrowser (HTTPS), Klingel 22 dem Fernwartungs-Chef (SSH), Klingel 53 dem Telefonbuch (DNS). So landet jedes Paket in genau der richtigen Wohnung!',
        en: 'And what are Ports? Picture an apartment building: the IP address is the street address, while the PORT is the apartment doorbell! Bell 443 rings the web browser (HTTPS), Bell 22 rings remote admin (SSH), and Bell 53 rings the phonebook (DNS)!',
      },
    ],
    howItWorksSteps: [
      { de: 'Schicht 7–5 (Oben): Deine App erstellt die eigentliche Nachricht (z. B. Webseite oder Chat-Text).', en: 'Layers 7–5 (Top): Your app creates the actual message or webpage request.' },
      { de: 'Schicht 4 (Transport): Wählt TCP (sicher mit Quittung) oder UDP (super schnell ohne Quittung) + die Tür-Nummer (Port).', en: 'Layer 4 (Transport): Picks TCP (reliable with receipts) or UDP (super fast) plus the doorbell (Port).' },
      { de: 'Schicht 3 (IP) & Schicht 2 (MAC): Schreibt die Fern-Adresse (IP für Router) und die Nah-Adresse (MAC für Switches) drauf.', en: 'Layers 3 & 2: Adds the city-wide IP address (for routers) and local MAC address (for switches).' },
      { de: 'Schicht 1 (Kabel/Funk): Verwandelt alles in echte Stromimpulse, Lichtblitze oder WLAN-Wellen!', en: 'Layer 1 (Physical): Turns everything into real electrical pulses, light flashes, or Wi-Fi waves!' },
    ],
    ahaMoment: {
      de: 'Das OSI-Modell ist wie 7 Post-Abteilungen hintereinander: IP findet das richtige Haus, und der Port klingelt an genau der richtigen Wohnungstür!',
      en: 'The OSI model is 7 postal stages in a row: IP finds the right building, and the Port rings the exact apartment bell!',
    },
  },

  les_s1_cabling_en50173: {
    simpleStory: [
      {
        de: 'Stell dir ein riesiges Schulgelände mit drei Gebäuden vor. Wie kommen Wasser und Strom in jedes einzelne Klassenzimmer? Draußen zwischen den Gebäuden liegen dicke Hauptrohre unter der Erde, im Treppenhaus laufen mittlere Rohre nach oben in jedes Stockwerk, und auf dem Flur gehen dünnere Rohre bis zu jedem einzelnen Waschbecken!',
        en: 'Picture a big school campus with three buildings. Thick main pipes run underground between buildings, medium pipes climb the stairwells to each floor, and smaller pipes branch out to each classroom sink!',
      },
      {
        de: 'Genau so baut man ordentliche Netzwerkkabel in Firmen auf („Strukturierte Verkabelung“): Zwischen Gebäuden (Primär) und zwischen Stockwerken (Sekundär) verlegt man super schnelle Glasfaserkabel, durch die winzige Lichtblitze rasen – sogar kilometerweit und unempfindlich gegen Blitze! Vom Flur-Verteiler bis zu deinem Schreibtisch (Tertiär) laufen Kupferkabel (Twisted Pair) mit dem bekannten RJ45-Stecker.',
        en: 'Office networks are wired the exact same way: super-fast fiber-optic cables shoot light flashes between buildings (Primary) and floors (Secondary), while copper Twisted-Pair cables run from the floor closet to your desk (Tertiary)!',
      },
      {
        de: 'Warum sind die feinen Kupferdrähte im Netzwerkkabel eigentlich wie Zöpfe verdrillt und oft in Alufolie eingewickelt? Weil Stromkabel daneben Störgeräusche aussenden – genau wie wenn dein Nachbar laut Musik hört, während du telefonierst! Durch das Verdrillen und die Folie bleiben die Signale glasklar – aber nach genau 100 Metern wird das Kupfer-Signal zu schwach!',
        en: 'Why are copper network wires twisted like braids and wrapped in foil? To block electrical noise from nearby power lines—like earplugs in a loud room! Even so, copper signals fade after 100 meters!',
      },
    ],
    howItWorksSteps: [
      { de: 'Primär = zwischen Gebäuden (fast immer Glasfaser OS2 wegen großer Strecke & Blitzschutz).', en: 'Primary = between buildings (usually single-mode OS2 fiber for long distance).' },
      { de: 'Sekundär = im Gebäude von Stockwerk zu Stockwerk (meist Glasfaser OM4/OS2).', en: 'Secondary = floor-to-floor vertical risers inside a building (fiber OM4/OS2).' },
      { de: 'Tertiär = vom Etagen-Switch bis zur Wanddose am Schreibtisch (Kupfer Cat 6A, maximal 100 m gesamt!).', en: 'Tertiary = floor switch to wall outlet at your desk (Cat 6A copper, max 100 m total!).' },
      { de: 'Kupfer nutzt Stromimpulse (max. 100 m), Glasfaser nutzt Lichtblitze (extrem schnell & weit!).', en: 'Copper carries electrical pulses (max 100 m); fiber carries light pulses (ultra-fast & long reach!).' },
    ],
    ahaMoment: {
      de: 'Netzwerkkabel sind wie Straßen: Glasfaser ist die Licht-Autobahn zwischen Gebäuden und Etagen, Kupfer (max. 100 m) ist die letzte Straße bis zu deinem Schreibtisch!',
      en: 'Fiber is the light-speed highway between buildings and floors; copper (max 100 m) is the final street to your desk!',
    },
  },

  les_s1_ipv4_dhcp_dns: {
    simpleStory: [
      {
        de: 'Stell dir vor, du kommst ganz neu auf eine riesige Kinder-Freizeit mit 200 Kindern und weißt noch gar nicht, in welchem Zimmer du schläfst. Du rufst laut in die Halle: „Hallo, ich bin neu hier – welches Bett gehört mir?“ Sofort meldet sich der Betreuer mit dem Klemmbrett und sagt: „Hey, du bekommst Zimmer 192.168.1.25!“ Genau dieser hilfsbereite Betreuer heißt im Netzwerk DHCP!',
        en: 'Imagine arriving at a big summer camp with 200 kids and asking: "Hi, I’m new—which bunk is mine?" A friendly counselor checks a clipboard and hands you Bunk 192.168.1.25. In a network, that counselor is DHCP!',
      },
      {
        de: 'Wenn du jetzt eine Webseite wie „wikipedia.de“ öffnen willst, kennt dein Computer das Wort „wikipedia.de“ gar nicht – Computer verstehen nur Nummern wie „185.15.58.224“! Wer merkt sich schon hundert Telefonnummern auswendig? Niemand! Deshalb fragt dein PC blitzschnell das Internet-Telefonbuch namens DNS: „Welche Nummer gehört zu wikipedia.de?“ Und DNS antwortet in Millisekunden!',
        en: 'When you type "wikipedia.org", computers cannot dial words—they only dial numbers like 185.15.58.224! Nobody memorizes 100 phone numbers, so your PC asks the internet phonebook called DNS to look up the number in milliseconds!',
      },
      {
        de: 'Und warum können zu Hause 10 Handys und Laptops gleichzeitig ins Internet, obwohl euer Router draußen nur eine einzige öffentliche Adresse hat? Wegen NAT! Der Router schreibt bei jedem Paket nach draußen seine eigene Haustür-Adresse drauf und merkt sich auf einem Zettel genau, welches Handy gefragt hat – so bringt er jede Antwort wieder ans richtige Gerät zurück!',
        en: 'And how do 10 phones at home share ONE internet address? Through NAT! Your home router puts its own front-door address on outgoing requests and keeps a note of which phone asked so replies return to the right person!',
      },
    ],
    howItWorksSteps: [
      { de: 'IP-Adresse = die eindeutige Hausnummer jedes Geräts im Netzwerk (privat zu Hause z. B. 192.168.x.x).', en: 'IP address = every device’s unique house number on the network.' },
      { de: 'DHCP (DORA) verteilt automatisch IP-Adresse, Ausgangstür (Gateway) und Telefonbuch (DNS) an neue Geräte.', en: 'DHCP automatically hands new devices their IP, exit door (Gateway), and phonebook (DNS).' },
      { de: 'DNS übersetzt menschenfreundliche Namen (google.de) blitzschnell in Computer-Nummern (IPs).', en: 'DNS translates human names (google.com) into computer IP numbers.' },
      { de: 'NAT am Router teilt eine einzige öffentliche Internet-Adresse clever unter allen Geräten im Heimnetz auf.', en: 'NAT lets your router share one public IP among all private home devices.' },
    ],
    ahaMoment: {
      de: 'DHCP gibt dir deine Zimmernummer, DNS ist das Internet-Telefonbuch für Namen → Nummern, und NAT ist der Pförtner an der Haustür!',
      en: 'DHCP assigns your room number, DNS is the internet phonebook, and NAT is the front-door receptionist!',
    },
  },

  les_s1_linux_basics: {
    simpleStory: [
      {
        de: 'Bei Windows hat jede Festplatte und jeder USB-Stick einen eigenen Buchstaben: C:, D:, E: – wie getrennte Häuser nebeneinander. Linux macht etwas viel Ordentlicheres: Alles auf dem ganzen Computer hängt wie Äste an einem EINZIGEN großen Baum! Ganz unten die Wurzel heißt einfach Schrägstrich „/“.',
        en: 'Windows uses separate drive letters (C:, D:, E:) like separate houses. Linux hangs EVERYTHING on one single giant tree starting at the root "/"!',
      },
      {
        de: 'Jeder Ast an diesem Baum hat eine feste Aufgabe: Im Ast „/home“ liegen deine eigenen Kinderzimmer (deine Dateien), im Ast „/etc“ liegen alle Spielregeln und Einstellungen des Systems, und im Ast „/var/log“ liegen die Tagebücher, in denen Linux alles mitschreibt.',
        en: 'Every branch has a clear purpose: "/home" holds personal rooms (your files), "/etc" holds system rules and settings, and "/var/log" holds the diaries of everything happening.',
      },
      {
        de: 'Und warum tippen Linux-Profis so gerne im schwarzen Terminal-Fenster statt mit der Maus zu klicken? Weil sie dort kleine Zauber-Werkzeuge mit einem senkrechten Strich „|“ (einer Rohrleitung / Pipe) wie eine Förderband-Fabrik zusammenstecken können: Werkzeug 1 liest eine riesige Datei, schickt sie durch das Rohr an Werkzeug 2 zum Suchen und dann an Werkzeug 3 zum Sortieren – fertig in einer Sekunde!',
        en: 'Why do Linux pros love the terminal? Because the pipe symbol "|" snaps tiny tools together like a factory conveyor belt: Tool 1 reads a giant file, pipes it to Tool 2 to filter, and pipes to Tool 3 to sort—done in one second!',
      },
    ],
    howItWorksSteps: [
      { de: 'Alles beginnt bei der Wurzel „/“ – selbst USB-Sticks werden einfach als Ordner an den Baum gehängt.', en: 'Everything starts at root "/"—even USB sticks mount as folders on the same tree.' },
      { de: 'Mit pwd schaust du „Wo bin ich?“, mit ls „Was liegt hier?“, und mit cd wechselst du den Ordner.', en: 'pwd shows where you are, ls lists what is here, and cd moves between folders.' },
      { de: 'Mit der Pipe „|“ gibst du das Ergebnis eines Befehls direkt als Futter an den nächsten Befehl weiter.', en: 'The pipe "|" feeds the output of one command straight into the next.' },
      { de: 'Mit „>“ schreibst du die Ausgabe in eine Datei, statt sie nur auf dem Bildschirm anzuzeigen.', en: 'Use ">" to save command output straight into a file.' },
    ],
    ahaMoment: {
      de: 'Linux ist ein einziger ordentlicher Ordner-Baum ab „/“ – und mit der Pipe „|“ baust du dir blitzschnelle Befehls-Förderbänder!',
      en: 'Linux is one tidy folder tree starting at "/", and pipes "|" snap commands into lightning-fast conveyor belts!',
    },
  },

  les_m3_linux_permissions: {
    simpleStory: [
      {
        de: 'Stell dir dein geheimes Tagebuch in der Schule vor! Wer darf was damit machen? Es gibt genau drei Gruppen von Menschen auf der Welt: (1) DU selbst (der Besitzer), (2) deine beste Freunde-Gruppe (die Gruppe) und (3) alle anderen fremden Kinder auf dem Schulhof (Others).',
        en: 'Picture your secret diary at school! Who is allowed to touch it? There are exactly three circles of people: (1) YOU (Owner), (2) your close friends (Group), and (3) everyone else on the playground (Others).',
      },
      {
        de: 'Und für jeden dieser drei Kreise darfst du drei kleine Erlaubnis-Karten vergeben: r = lesen (reinschauen), w = schreiben (etwas hineinschreiben oder ausradieren) und x = ausführen (wie einen Startknopf drücken – bei einem Ordner bedeutet x: du darfst überhaupt in das Zimmer eintreten!).',
        en: 'For each circle, you hand out three permission cards: r = read (look inside), w = write (edit), and x = execute (run a program—or on a folder, step inside the room!).',
      },
      {
        de: 'Damit man diese Karten noch schneller per Zahl eintippen kann, hat jede Karte Punkte: Lesen (r) = 4 Punkte, Schreiben (w) = 2 Punkte, Ausführen (x) = 1 Punkt. Zählst du sie zusammen, entsteht ein dreistelliger Code wie „750“: Du selbst bekommst 4+2+1 = 7 (alles!), deine Freunde 4+1 = 5 (lesen & reinsehen), und Fremde bekommen 0 (Finger weg!).',
        en: 'For speed, each card has points: Read = 4, Write = 2, Execute = 1. Add them up to get a 3-digit code like "750": You get 7 (everything), friends get 5 (read/enter), strangers get 0 (hands off!).',
      },
    ],
    howItWorksSteps: [
      { de: 'Merke die 3 Gruppen von links nach rechts: Besitzer (u) · Gruppe (g) · Alle anderen (o).', en: 'Remember the 3 circles left to right: Owner (u) · Group (g) · Others (o).' },
      { de: 'Merke die 3 Punktwerte: r (lesen) = 4, w (schreiben) = 2, x (ausführen/betreten) = 1.', en: 'Remember the point values: r = 4, w = 2, x = 1.' },
      { de: 'Addiere für jede Gruppe die Punkte: z. B. 644 = du darfst lesen+schreiben (6), alle anderen nur lesen (4).', en: 'Add points per circle: e.g., 644 = owner read+write (6), everyone else read-only (4).' },
      { de: 'Mit chmod änderst du die Rechte-Karten, mit chown änderst du, wem die Datei gehört.', en: 'Use chmod to change permissions and chown to change file ownership.' },
    ],
    ahaMoment: {
      de: 'Linux-Rechte sind ein einfaches 4-2-1-Punktespiel für drei Kreise: Ich, meine Freunde und der Rest der Welt!',
      en: 'Linux permissions are a simple 4-2-1 points game for three circles: Me, My Friends, and Everyone Else!',
    },
  },

  les_s1_powershell: {
    simpleStory: [
      {
        de: 'Stell dir vor, du bist Chef über 500 Computer in einer großen Firma und sollst auf jedem einzelnen PC prüfen, ob der Drucker-Dienst noch läuft. Würdest du wirklich zu 500 Schreibtischen rennen und überall klicken? Niemals! Dafür gibt es unter Windows die PowerShell – wie ein magisches Megafon, mit dem du Windows klare Befehle gibst!',
        en: 'Imagine managing 500 office PCs and checking whether the printer service is running on all of them. Running desk-to-desk takes forever—PowerShell is your magic megaphone for giving Windows crisp commands!',
      },
      {
        de: 'Das Schönste an PowerShell: Alle Befehle sind super logisch aufgebaut nach dem Muster „Tu-Wort + Ding“ (Verb-Noun) auf Englisch! Willst du etwas holen? Get-Service! Willst du etwas anhalten? Stop-Service! Willst du etwas neu starten? Restart-Service! Man kann oft schon am Namen erraten, was der Befehl tut.',
        en: 'Best of all, every PowerShell command follows a friendly "Action-Thing" (Verb-Noun) pattern: Get-Service, Stop-Service, Restart-Service—you can practically guess commands from their names!',
      },
      {
        de: 'Und anders als bei einfachen Text-Shells reicht PowerShell in ihrer Rohrleitung „|“ keine losen Papier-Zettel weiter, sondern ordentliche Spielkarten mit fertigen Feldern (Name, Status, Größe)! So kannst du super einfach sagen: „Hol alle Dienste → filtere nur die gestoppten heraus → sortiere sie nach Name!“',
        en: 'And through its pipe "|", PowerShell passes neat structured cards (objects with Name, Status, Size fields) instead of messy text, making filtering and sorting effortless!',
      },
    ],
    howItWorksSteps: [
      { de: 'Alle PowerShell-Befehle folgen dem Schema Verb-Substantiv: Get-Process, Get-ChildItem, Restart-Service.', en: 'Commands follow Verb-Noun naming: Get-Process, Get-ChildItem, Restart-Service.' },
      { de: 'Mit der Pipe „|“ leitest du fertige Objekt-Karten direkt an den nächsten Befehl weiter.', en: 'Use "|" to pass structured object cards directly to the next cmdlet.' },
      { de: 'Where-Object filtert Karten nach deinen Regeln, Select-Object wählt die gewünschten Spalten aus.', en: 'Where-Object filters items and Select-Object picks the columns you want.' },
      { de: 'Mit „-WhatIf“ kannst du gefährliche Befehle erst gefahrlos im Trockenlauf ausprobieren!', en: 'Add "-WhatIf" to safely dry-run changes before applying them!' },
    ],
    ahaMoment: {
      de: 'PowerShell spricht „Tu-Wort minus Ding“ (Get-Service) und schickt fertige Info-Karten statt losem Buchstabensalat durch die Leitung!',
      en: 'PowerShell speaks "Action-Thing" (Get-Service) and pipes structured info cards instead of messy text!',
    },
  },

  les_s1_algorithms_struktogramm: {
    simpleStory: [
      {
        de: 'Stell dir vor, ein freundlicher Roboter aus dem Weltall landet in deiner Küche und will Pfannkuchen backen. Er weiß aber GAR NICHTS von selbst! Wenn du nur sagst „Mach Pfannkuchen“, steht er ratlos da. Du musst ihm jeden winzigen Schritt in der exakten Reihenfolge aufschreiben: 1. Schüssel holen, 2. Ei aufschlagen, 3. Mehl dazugeben, 4. Rühren, bis keine Klumpen mehr da sind! Genau so ein wasserdichtes Rezept heißt in der Informatik „Algorithmus“.',
        en: 'Imagine a friendly robot landing in your kitchen wanting to make pancakes—it knows NOTHING on its own! You must write every tiny step in exact order: get bowl, crack egg, add flour, stir until smooth. That airtight recipe is an Algorithm!',
      },
      {
        de: 'Und das Verblüffende: Jedes noch so riesige Computerprogramm der Welt – sogar komplexe Videospiele – besteht am Ende aus nur DREI winzigen Bauklötzen! Klotz 1: Schritte nacheinander (Sequenz). Klotz 2: Eine Ja/Nein-Frage (Verzweigung: „Regnet es? Ja → Schirm mitnehmen, Nein → Sonnenbrille!“). Klotz 3: Etwas wiederholen, solange etwas gilt (Schleife: „Rühre weiter, solange noch Klumpen da sind!“).',
        en: 'Amazingly, every program on Earth—even huge video games—is built from just THREE tiny LEGO blocks: Sequence (step-by-step), Branching (if raining → umbrella, else sunglasses), and Loops (keep stirring while lumps remain)!',
      },
      {
        de: 'Damit alle Programmierer ein Rezept sofort verstehen, bevor sie überhaupt eine einzige Zeile Code tippen, malt man es auf: entweder als bunte Kästchen-Stapel (Struktogramm) oder als Pfeil-Landkarte (Programmablaufplan / PAP).',
        en: 'Before writing any code, programmers sketch the recipe either as stacked boxes (Nassi-Shneiderman diagram) or arrow maps (Flowcharts / PAP).',
      },
    ],
    howItWorksSteps: [
      { de: 'Baustein 1 – Sequenz: Ein Schritt ordentlich nach dem anderen.', en: 'Block 1 — Sequence: one step neatly after another.' },
      { de: 'Baustein 2 – Verzweigung (WENN/SONST): Je nach Bedingung links oder rechts abbiegen.', en: 'Block 2 — Branch (IF/ELSE): take the left or right path based on a condition.' },
      { de: 'Baustein 3 – Schleife (SOLANGE): Wiederholen, bis die Stopp-Bedingung erfüllt ist (sonst Endlosschleife!).', en: 'Block 3 — Loop (WHILE/FOR): repeat until the stop rule is met (never forget to stop!).' },
      { de: 'Mit einem Schreibtischtest spielst du selbst den Roboter und schreibst jeden Variablenwert Zeile für Zeile mit.', en: 'In a desk check, you pretend to be the robot and write down every variable step by step.' },
    ],
    ahaMoment: {
      de: 'Ein Algorithmus ist ein wasserdichtes Kochrezept für Roboter – gebaut aus nur 3 Bausteinen: Nacheinander, Entweder-Oder und Wiederholen!',
      en: 'An algorithm is a foolproof robot recipe built from just 3 blocks: Step-by-Step, Either-Or, and Repeat!',
    },
  },

  les_s1_python_json: {
    simpleStory: [
      {
        de: 'Stell dir vor, du willst einem Computer Aufgaben beibringen, ohne kryptische Sonderzeichen-Rätsel lösen zu müssen. Python ist eine Programmiersprache, die sich fast so leicht liest wie normales Englisch! Du packst Werte in beschriftete Kisten (Variablen), machst Listen und lässt Python mit wenigen Zeilen langweilige Arbeit für hunderte Dateien erledigen.',
        en: 'Python is a programming language that reads almost like plain English! Put values into labeled boxes (variables), organize lists, and let a few lines automate boring work across hundreds of files.',
      },
      {
        de: 'Wenn zwei verschiedene Computerprogramme miteinander reden wollen (zum Beispiel eine Wetter-App auf deinem Handy und der Wetter-Server), brauchen sie eine gemeinsame, ordentliche Sprache für ihre Daten. Genau dafür gibt es JSON!',
        en: 'When two apps need to exchange data (like your phone’s weather app talking to a weather server), they use a tidy shared format called JSON!',
      },
      {
        de: 'JSON sieht aus wie ein kleiner Steckbrief in geschweiften Klammern: {"name": "Bello", "alter": 4, "lieblingsessen": ["Knochen", "Käse"]}. Jeder Mensch kann es sofort lesen – und Python kann es mit einem einzigen Befehl („json.load“) direkt einlesen und weiterverarbeiten!',
        en: 'JSON looks like a neat profile card in curly braces: {"name": "Buddy", "age": 4, "snacks": ["bone", "cheese"]}. Humans can read it instantly, and Python loads it in one line!',
      },
    ],
    howItWorksSteps: [
      { de: 'In Python bestimmen saubere Einrückungen (Leerzeichen), was zusammengehört – das macht Code super lesbar!', en: 'Python uses clean indentation so code stays super readable.' },
      { de: 'Listen ([...]) halten mehrere Dinge geordnet; Dictionaries ({...}) speichern Schlüssel-Wert-Paare wie ein Steckbrief.', en: 'Lists ([...]) hold ordered items; Dictionaries ({...}) store key-value profile cards.' },
      { de: 'JSON speichert verschachtelte Daten mit doppelten Anführungszeichen; CSV speichert einfache Tabellen mit Komma/Semikolon.', en: 'JSON stores nested data with double quotes; CSV stores simple flat tables.' },
      { de: 'Mit „with open(...) as f:“ öffnest und schließt Python Dateien immer sauber und sicher.', en: 'Use "with open(...) as f:" so files always close cleanly.' },
    ],
    ahaMoment: {
      de: 'Python ist der freundliche Automatisierungs-Helfer – und JSON sind die ordentlichen Steckbrief-Karten, die Programme einander zuschicken!',
      en: 'Python is your friendly automation helper, and JSON is the neat profile card format apps pass between each other!',
    },
  },

  les_s1_bwl_procurement: {
    simpleStory: [
      {
        de: 'Stell dir vor, du willst dir ein neues Fahrrad kaufen. Laden A ruft 500 € auf, gibt dir aber 10 % Rabatt und kostenlosen Versand. Laden B ruft nur 460 € auf, verlangt aber 30 € Lieferkosten! Welches Fahrrad ist am Ende wirklich günstiger? Genau das rechnest du bei der Bezugskalkulation aus – Schritt für Schritt bis zum echten Endpreis!',
        en: 'Imagine buying a bike. Shop A asks €500 with 10% off and free shipping; Shop B asks €460 plus €30 delivery! Procurement calculation works out the true final landed price step by step.',
      },
      {
        de: 'In Firmen geht es aber nicht nur um den billigsten Euro! Was nützt ein spottbilliger Server, wenn er ständig abstürzt und der Hersteller nie ans Telefon geht? Deshalb bauen Einkäufer eine „Nutzwertanalyse“: eine kleine Punkte-Tabelle für wichtige Eigenschaften (z. B. Geschwindigkeit, Garantie, Stromverbrauch). Was besonders wichtig ist, zählt doppelt – und am Ende gewinnt das Gerät mit den meisten Gesamtpunkten!',
        en: 'Cheap is not always best! A Weighted Scoring Table rates quality, warranty, and support with points—more important criteria weigh heavier so the smartest overall choice wins!',
      },
      {
        de: 'Und wenn eine Firma einen teuren Computer für 3.000 € kauft, der 3 Jahre hält, darf sie den Kaufpreis beim Finanzamt schön gerecht auf die 3 Jahre verteilen (jedes Jahr 1.000 € Wertverlust). Dieses faire Aufteilen über die Lebensdauer heißt Abschreibung (AfA)!',
        en: 'When a company buys a €3,000 server lasting 3 years, it spreads the cost fairly across those 3 years (€1,000/year) for taxes—that is called Depreciation (AfA)!',
      },
    ],
    howItWorksSteps: [
      { de: 'Bezugskalkulation: Erst Rabatt abziehen → dann Skonto (Blitz-Zahler-Bonus) abziehen → am Schluss Versand drauf!', en: 'Landed Cost: subtract discount → subtract quick-pay Skonto → add shipping last!' },
      { de: 'Firmen rechnen immer NETTO (ohne 19 % Mehrwertsteuer), weil sie die Steuer vom Finanzamt zurückbekommen.', en: 'Businesses compare NET prices (without VAT), since VAT is refunded.' },
      { de: 'Nutzwertanalyse vergleicht Qualität mit Punkten × Gewichtung (alle Gewichte zusammen = 100 %).', en: 'Weighted scoring compares quality via Points × Weight (weights total 100%).' },
      { de: 'AfA verteilt teure Anschaffungen gleichmäßig auf ihre Nutzungsjahre (Geräte bis 800 € netto sofort als GWG!).', en: 'Depreciation spreads big purchases across their useful life (items ≤ €800 net are expensed right away).' },
    ],
    ahaMoment: {
      de: 'Bezugskalkulation findet den echten Endpreis, Nutzwertanalyse findet die beste Qualität – und AfA teilt teure Käufe fair auf ihre Lebensjahre auf!',
      en: 'Landed Cost finds the true price, Weighted Scoring finds the best quality, and Depreciation spreads big purchases fairly across years!',
    },
  },

  les_s1_contracts_specs: {
    simpleStory: [
      {
        de: 'Stell dir vor, du willst dir ein tolles Baumhaus bauen lassen! Zuerst schreibst DU als Wunsch-Zettel auf, WAS du willst: „Es soll im großen Apfelbaum sitzen, Platz für 4 Freunde haben, regendicht sein und höchstens 500 € kosten.“ Dieser Wunsch-Zettel vom Kunden heißt in der IT das „Lastenheft“!',
        en: 'Imagine hiring someone to build a treehouse! First YOU write your wish list of WHAT you want: "Fits 4 friends, waterproof, max €500." In IT, the customer’s wish list is called the Lastenheft!',
      },
      {
        de: 'Danach schaut sich der Schreiner deinen Baum an und schreibt dir genau auf, WIE er es baut: „Ich nehme 12 cm dicke Fichtenbalken, verschraube sie mit Edelstahl und decke das Dach mit grüner Teichfolie.“ Dieser genaue Bauplan vom Profi heißt das „Pflichtenheft“!',
        en: 'Next, the carpenter inspects the tree and writes HOW they will build it: wood type, screws, roof panels. That builder’s blueprint is called the Pflichtenheft!',
      },
      {
        de: 'Und jetzt noch ein riesiger Unterschied bei Verträgen: Beim „Werkvertrag“ bezahlst du für das fertige, trockene Baumhaus – regnet es rein, muss der Schreiner kostenlos nachbessern! Beim „Dienstvertrag“ (wie bei einem Nachhilfelehrer) bezahlst du dagegen einfach für seine Zeit pro Stunde – ob du die Note 1 schreibst, kann er ja nicht garantieren!',
        en: 'And notice the two contract types: a Contract for Work (Werkvertrag) pays for a finished, leak-free treehouse with warranty; a Service Contract (Dienstvertrag, like a tutor) pays for time and diligent effort per hour!',
      },
    ],
    howItWorksSteps: [
      { de: 'Lastenheft = der Kunde beschreibt WAS er braucht und WOFÜR.', en: 'Lastenheft = customer states WHAT is needed and WHY.' },
      { de: 'Pflichtenheft = der IT-Dienstleister beschreibt WIE und WOMIT er es baut.', en: 'Pflichtenheft = IT provider details HOW and WITH WHAT they will build it.' },
      { de: 'Werkvertrag = fertiges Ergebnis geschuldet (+ Gewährleistung); Dienstvertrag = fleißige Arbeitszeit geschuldet.', en: 'Werkvertrag = finished result owed; Dienstvertrag = diligent time/effort owed.' },
      { de: 'SLA (Service Level Agreement) = klares Versprechen, wie schnell Hilfe kommt und wie selten der Dienst ausfällt.', en: 'SLA = clear promise on uptime and how fast support responds.' },
    ],
    ahaMoment: {
      de: 'Lastenheft = „WAS ich mir wünsche“ (Kunde), Pflichtenheft = „WIE ich es baue“ (Profi) – und Werkvertrag schuldet das fertige Werk, Dienstvertrag die Arbeit!',
      en: 'Lastenheft = WHAT the customer wants, Pflichtenheft = HOW the pro builds it—Werkvertrag owes the result, Dienstvertrag owes the effort!',
    },
  },

  les_s1_dsgvo_cia: {
    simpleStory: [
      {
        de: 'Stell dir vor, deine Klasse hat ein geheimes Freundebuch mit Adresse, Geburtstag, Allergien und Telefonnummer von jedem Kind. Niemand möchte, dass Fremde darin blättern, heimlich lustige Sachen dazu kritzeln oder das ganze Buch ins Wasser werfen! Genau dieses Recht, dass jeder Mensch selbst über seine persönlichen Daten bestimmt, schützt die DSGVO.',
        en: 'Imagine a class friend-book holding everyone’s address, birthday, allergies, and phone number. Nobody wants strangers peeking inside, changing entries, or throwing it in a puddle! GDPR protects every person’s right over their personal data.',
      },
      {
        de: 'Um das Freundebuch zu beschützen, passen drei große Wächter auf – die berühmten CIA-Schutzziele der IT-Sicherheit! Wächter 1 heißt Vertraulichkeit: Nur wer den Schlüssel hat, darf lesen (Schloss & Verschlüsselung). Wächter 2 heißt Integrität: Niemand darf heimlich etwas verändern oder fälschen. Wächter 3 heißt Verfügbarkeit: Das Buch ist auch wirklich da, wenn du es brauchst (Backup!).',
        en: 'Three guardians protect the book—the CIA Triad! Guardian 1 (Confidentiality): only keyholders may read it. Guardian 2 (Integrity): nobody can secretly alter it. Guardian 3 (Availability): it is actually there when you need it!',
      },
      {
        de: 'Und falls das Freundebuch doch mal geklaut wird (z. B. ein unverschlüsselter Firmen-Laptop geht verloren), darf eine Firma das nicht unter den Teppich kehren: Sie muss den Vorfall innerhalb von 72 Stunden der Datenschutz-Behörde melden!',
        en: 'And if the book ever gets stolen (like a lost unencrypted laptop), a company cannot hide it—it must notify the data protection authority within 72 hours!',
      },
    ],
    howItWorksSteps: [
      { de: 'Personenbezogene Daten = alles, was auf einen bestimmten Menschen zeigt (Name, Mail, IP-Adresse, Foto).', en: 'Personal data = anything identifying a real person (name, email, IP address, photo).' },
      { de: 'Datenminimierung: Sammle nur das, was du wirklich brauchst – und lösche es, wenn du es nicht mehr brauchst!', en: 'Data minimization: collect only what you truly need and delete it when done!' },
      { de: 'Die 3 CIA-Wächter: Vertraulichkeit (geheim), Integrität (unverfälscht), Verfügbarkeit (erreichbar).', en: 'The 3 CIA guardians: Confidentiality (secret), Integrity (unaltered), Availability (reachable).' },
      { de: 'Helfen externe Firmen (z. B. Cloud)? Dann ist ein AVV-Vertrag Pflicht; bei Datenpannen gilt die 72-Stunden-Meldepflicht!', en: 'Using external cloud helpers requires a DPA (AVV); data breaches require reporting within 72 hours!' },
    ],
    ahaMoment: {
      de: 'Datenschutz schützt DICH als Mensch – und IT-Sicherheit schützt Daten mit drei Wächtern: geheim (C), unverfälscht (I) und immer erreichbar (A)!',
      en: 'Privacy protects YOU as a person—and IT security guards data with three watchmen: secret (C), untampered (I), and ready when needed (A)!',
    },
  },

  les_exp_protocols_flow: {
    simpleStory: [
      {
        de: 'Stell dir vor, du rufst deinen besten Freund mit zwei Dosen-Telefonen übers Fenster an. Bevor du dein großes Geheimnis erzählst, prüft ihr erst kurz, ob die Leitung überhaupt klappt: Du rufst „Hallo, hörst du mich?“ (SYN). Dein Freund antwortet „Ja, ich hör dich – hörst du mich auch?“ (SYN-ACK). Du sagst „Klar, es geht los!“ (ACK). Genau diese höfliche 3-Schritte-Begrüßung heißt TCP-3-Wege-Handshake!',
        en: 'Imagine calling a friend on a tin-can telephone. Before sharing your secret, you check the line: "Hi, hear me?" (SYN) → "Yep, hear me too?" (SYN-ACK) → "Yes, let’s talk!" (ACK). That polite 3-step hello is the TCP 3-Way Handshake!',
      },
      {
        de: 'Wenn ihr aber über ein offenes Fenster redet, könnten neugierige Nachbarn mithören! Deshalb vereinbart ihr vor dem Gespräch noch blitzschnell eine Geheimsprache, die nur ihr zwei versteht – das ist der TLS-1.3-Handshake (das kleine Schloss oben im Browser bei HTTPS).',
        en: 'Since neighbors might eavesdrop outside the window, you quickly agree on a secret language only you two know—that is the TLS 1.3 handshake (the padlock in HTTPS)!',
      },
      {
        de: 'Und genau wie bei jedem guten Gespräch gibt es auch beim Auflegen eine höfliche Verabschiedung (FIN → ACK): Beide Seiten sagen „Tschüss!“, damit kein Wort mitten im Satz abgeschnitten wird!',
        en: 'And when hanging up, both sides politely say goodbye (FIN → ACK) so no words get cut off mid-sentence!',
      },
    ],
    howItWorksSteps: [
      { de: 'TCP-Handshake (3 Schritte): SYN („Hallo?“) → SYN-ACK („Ja, und du?“) → ACK („Los geht’s!“).', en: 'TCP 3-Way Handshake: SYN → SYN-ACK → ACK.' },
      { de: 'TLS 1.3 legt direkt danach in nur einem Hin-und-Her eine abhörsichere Verschlüsselung darüber.', en: 'TLS 1.3 immediately wraps the connection in strong encryption in just one round trip.' },
      { de: 'DHCP-DORA holt vorher automatisch die IP-Adresse ab: Discover → Offer → Request → Acknowledge.', en: 'DHCP DORA grabs your IP first: Discover → Offer → Request → Acknowledge.' },
      { de: 'Geordnetes Auflegen läuft über FIN/ACK; ein plötzliches RST ist wie sofort den Hörer aufknallen.', en: 'Polite hang-up uses FIN/ACK; RST slams the phone down immediately.' },
    ],
    ahaMoment: {
      de: 'Protokoll-Handshakes sind die höflichen Begrüßungen im Internet: Erst prüfen ob die Leitung steht (TCP), dann Geheimsprache abmachen (TLS)!',
      en: 'Protocol handshakes are polite internet greetings: verify the line (TCP), then agree on a secret code (TLS)!',
    },
  },

  les_exp_uml_diagrams: {
    simpleStory: [
      {
        de: 'Stell dir vor, fünf Kinder wollen zusammen eine riesige Lego-Ritterburg bauen. Wenn jeder einfach drauflosbaut ohne Bauplan, passt am Ende der Turm nicht auf die Mauer und die Zugbrücke ist zu kurz! Deshalb malen Software-Entwickler vorher vier verschiedene Landkarten in einer gemeinsamen Bildsprache namens UML.',
        en: 'Imagine five friends building a giant LEGO castle with no blueprint—the tower won’t fit the wall! Software engineers draw four clear visual maps first using a shared picture language called UML.',
      },
      {
        de: 'Jede Karte zeigt einen anderen Blick auf die Burg: Das Use-Case-Diagramm zeigt mit Strichmännchen, WER was mit der Burg machen darf (z. B. Ritter öffnet Tor). Das Aktivitätsdiagramm zeigt den Weg Schritt für Schritt wie eine Schatzkarte. Das Sequenzdiagramm zeigt wie ein Comic-Drehbuch, wer wem wann eine Nachricht schickt. Und das Klassendiagramm zeigt genau die Baupläne aller einzelnen Bauklötze!',
        en: 'Each map gives a different view: Use-Case shows stick figures and what they can do, Activity shows the step-by-step path, Sequence shows who messages whom over time like a comic strip, and Class shows the blueprints of every building block!',
      },
    ],
    howItWorksSteps: [
      { de: 'Use-Case-Diagramm: Strichmännchen + Ovale zeigen „Wer kann was im System tun?“', en: 'Use-Case diagram: stick figures + ovals show who can do what.' },
      { de: 'Aktivitätsdiagramm: Zeigt Abläufe, Abzweigungen (Raute) und Dinge, die gleichzeitig passieren (dicker Balken).', en: 'Activity diagram: maps flows, decisions (diamonds), and parallel tracks (thick bars).' },
      { de: 'Sequenzdiagramm: Liest man von oben nach unten wie die Zeit – Pfeile zeigen Nachrichten zwischen Objekten.', en: 'Sequence diagram: reads top-to-bottom in time, showing messages passing between objects.' },
      { de: 'Klassendiagramm: Dreigeteilte Kästchen zeigen Name, Eigenschaften (+) und Fähigkeiten (Methoden) jedes Bauteils.', en: 'Class diagram: 3-part boxes list each blueprint’s Name, Attributes, and Methods.' },
    ],
    ahaMoment: {
      de: 'UML ist die universelle Bauplan-Sprache der IT: Strichmännchen zeigen Wer, Flusskarten zeigen Ablauf, und Kästchen zeigen den Aufbau!',
      en: 'UML is IT’s universal blueprint language: stick figures show Who, flows show Order, and boxes show Structure!',
    },
  },

  les_web_javascript: {
    simpleStory: [
      {
        de: 'Erinnerst du dich an unser Traumhaus? HTML waren die Wände, CSS war die bunte Farbe. Aber bis jetzt ist das Haus komplett starr: Kein Lichtschalter funktioniert, keine Klingel läutet und die Tür bewegt sich nicht! Genau dafür sorgt JavaScript – es ist die Elektrik und das Gehirn, das eine Webseite lebendig macht!',
        en: 'Remember our dream house? HTML is the walls and CSS is the paint—but nothing moves yet! JavaScript is the electricity and brain that makes buttons click, menus open, and games come alive!',
      },
      {
        de: 'JavaScript wartet geduldig auf Ereignisse (Events) wie einen Mausklick oder Tastendruck. Sobald du auf einen Knopf drückst, greift JavaScript in den unsichtbaren Bauplan der Seite (das DOM) und ändert blitzschnell Text, Farben oder Bilder – ganz ohne dass die ganze Seite neu laden muss!',
        en: 'JavaScript listens patiently for Events like clicks or keystrokes, then updates the live page blueprint (the DOM) instantly without reloading the entire website!',
      },
      {
        de: 'Außerdem kann JavaScript mit „fetch()“ heimlich im Hintergrund wie ein flinker Bote zu einem Server flitzen, frische Daten (z. B. das aktuelle Wetter oder Highscores) abholen und sofort auf deiner Seite anzeigen!',
        en: 'And with "fetch()", JavaScript sends a quick messenger to a server in the background to grab fresh data (like live weather or scores) and show it right on screen!',
      },
    ],
    howItWorksSteps: [
      { de: 'Werte speicherst du mit „const“ (fest) oder „let“ (änderbar) und prüfst Gleichheit immer streng mit „===“.', en: 'Store values with const/let and always compare strictly with "===".' },
      { de: 'Mit addEventListener lauscht JavaScript auf Klicks, Tastendrücke oder Formulare.', en: 'addEventListener listens for clicks, keypresses, and form submits.' },
      { de: 'Mit textContent änderst du Texte sicher im DOM (ohne gefährlichen HTML-Code einzuschleusen!).', en: 'Update text safely in the DOM using textContent (never raw innerHTML with user input!).' },
      { de: 'Mit async/await und fetch() holt JavaScript neue Daten vom Server, ohne die Seite einzufrieren.', en: 'Use async/await with fetch() to pull server data smoothly without freezing the page.' },
    ],
    ahaMoment: {
      de: 'HTML baut das Haus, CSS streicht es bunt – und JavaScript bringt Lichtschalter, Klingeln und echte Interaktion hinein!',
      en: 'HTML builds the house, CSS paints it, and JavaScript wires up the switches, doorbells, and action!',
    },
  },

  les_win11_terminal_cli: {
    simpleStory: [
      {
        de: 'Stell dir vor, du bist ein kleiner Detektiv und plötzlich geht das WLAN im ganzen Büro nicht mehr. Statt wild auf 20 Knöpfe zu drücken, öffnest du das Windows Terminal und stellst deinem Computer 4 super kurze Detektiv-Fragen!',
        en: 'Imagine being a detective when office Wi-Fi suddenly stops working. Instead of randomly clicking 20 settings, you open Windows Terminal and ask your PC 4 quick detective questions!',
      },
      {
        de: 'Frage 1: „ipconfig /all“ – hast du überhaupt eine echte Zimmernummer (IP) bekommen oder nur eine Notfall-Nummer (169.254…)? Frage 2: „ping“ – du wirfst einen kleinen Tischtennisball zum Router und schaust, ob er zurückkommt! Frage 3: „tracert“ – auf welcher Straße bleibt mein Ball stecken? Frage 4: „nslookup“ – funktioniert das Telefonbuch (DNS)?',
        en: 'Question 1: "ipconfig /all" (do I have a valid room number?). Question 2: "ping" (toss a ping-pong ball to the router—does it bounce back?). Question 3: "tracert" (which road is blocked?). Question 4: "nslookup" (is the phonebook working?).',
      },
      {
        de: 'In weniger als 30 Sekunden weißt du als Terminal-Detektiv ganz genau, ob das Kabel lose ist, der Router schläft oder nur DNS streikt!',
        en: 'In under 30 seconds, you know whether the cable is loose, the router is down, or only DNS is stuck!',
      },
    ],
    howItWorksSteps: [
      { de: 'ipconfig /all zeigt deine IP-Adresse, dein Gateway und deinen DNS-Server auf einen Blick.', en: 'ipconfig /all displays your IP, gateway, and DNS server at a glance.' },
      { de: 'ping prüft wie ein Echo-Ruf, ob ein anderes Gerät antwortet und wie schnell (in Millisekunden).', en: 'ping checks like an echo whether another machine replies and how fast.' },
      { de: 'tracert zeigt jede einzelne Router-Kreuzung auf dem Weg zum Ziel an.', en: 'tracert lists every router intersection along the road to your destination.' },
      { de: 'Mit winget installierst du Programme blitzschnell per Befehl; mit robocopy kopierst du riesige Ordner sicher.', en: 'winget installs apps via command line; robocopy safely copies huge folder trees.' },
    ],
    ahaMoment: {
      de: 'Das Windows Terminal ist dein Detektiv-Werkzeugkoffer: ipconfig prüft dich, ping wirft den Echo-Ball, und nslookup testet das Telefonbuch!',
      en: 'Windows Terminal is your detective kit: ipconfig checks your address, ping bounces an echo ball, and nslookup tests the phonebook!',
    },
  },

  les_linux_terminal_mastery: {
    simpleStory: [
      {
        de: 'Stell dir vor, du leitest eine riesige Küchen-Mannschaft auf einem Linux-Server. Auf einem Server gibt es oft gar keine bunte Maus-Oberfläche – alles läuft über schnelle, präzise Zurufe im Terminal! Mit einem einzigen Blick (htop oder ps) siehst du sofort, welcher Koch (Prozess) gerade schwitzt und zu viel Energie verbraucht.',
        en: 'Picture leading a busy kitchen crew on a Linux server. Servers rarely have mouse menus—everything happens via crisp terminal commands! One glance at htop/ps shows which chef (process) is working too hard.',
      },
      {
        de: 'Wenn ein Koch mal komplett festhängt, klopfst du ihm zuerst höflich auf die Schulter („kill <PID>“ = SIGTERM: „Bitte stell den Topf ab und mach Pause!“). Nur wenn er gar nicht mehr reagiert, ziehst du im Notfall den Stecker („kill -9“ = SIGKILL)!',
        en: 'If a chef freezes, tap their shoulder politely first (kill <PID> = SIGTERM: "please wrap up cleanly"). Only pull the plug (kill -9 = SIGKILL) as a last resort!',
      },
      {
        de: 'Und um in einer riesigen Log-Datei mit 100.000 Zeilen genau die 3 Fehlermeldungen zu finden, schickst du deine Such-Spürhunde los: „grep“ schnüffelt das Wort heraus, „find“ durchsucht alle Schubladen nach alten Dateien, und „df -h“ verrät dir, wie viel Platz noch im Vorratsschrank (Festplatte) frei ist!',
        en: 'To spot 3 errors inside a 100,000-line diary, send your helper tools: grep sniffs out matching words, find locates files anywhere, and df -h checks how much cupboard space (disk) is left!',
      },
    ],
    howItWorksSteps: [
      { de: 'Prozesse beobachten mit ps aux / htop; erst freundlich beenden (kill), nur im Notfall hart (kill -9).', en: 'Inspect processes with ps/htop; end politely with kill first, kill -9 only in emergencies.' },
      { de: 'Speicher prüfen: df -h (ganze Platten), du -sh * (welcher Ordner ist der größte Platzfresser?).', en: 'Check disk space: df -h (whole disks), du -sh * (biggest folders).' },
      { de: 'Netzwerk prüfen: ip a (IP-Adressen), ip r (Routen), ss -tulpen (welche Türen/Ports sind offen?).', en: 'Check networking: ip a (addresses), ip r (routes), ss -tulpen (open ports).' },
      { de: 'Mit grep suchst du Text, mit tar -czvf packst du Ordner ordentlich in ein Backup-Päckchen.', en: 'grep searches text; tar -czvf bundles folders neatly into compressed backup archives.' },
    ],
    ahaMoment: {
      de: 'Im Linux-Terminal steuerst du den ganzen Server mit kurzen Zurufen: grep findet alles, df prüft den Platz, und kill bittet hängende Programme freundlich raus!',
      en: 'In Linux Terminal, short commands run the whole server: grep finds anything, df checks space, and kill politely stops stuck apps!',
    },
  },
};
