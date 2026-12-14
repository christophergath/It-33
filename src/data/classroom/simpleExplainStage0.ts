import type { SimpleExplanationPack } from './simpleExplainTypes';

export const SIMPLE_EXPLAIN_STAGE_0: Record<string, SimpleExplanationPack> = {
  les_s0_electro_ohm: {
    simpleStory: [
      {
        de: 'Stell dir vor, du stehst im Garten und willst mit einem Gartenschlauch Blumen gießen. Durch den Schlauch fließt Wasser – genau so fließen im Stromkabel winzige unsichtbare Teilchen. Wie viel Wasser jede Sekunde aus dem Schlauch sprudelt, nennt man in der Elektrik die Stromstärke (gemessen in Ampere).',
        en: 'Imagine watering flowers with a garden hose. Water flows through the hose just like tiny invisible particles flow through a wire. How much water pours out every second is called Current (measured in Amps).',
      },
      {
        de: 'Aber das Wasser bewegt sich ja nicht von allein! Erst wenn du den Wasserhahn kräftig aufdrehst, schiebt der Wasserdruck das Wasser vorwärts. Diesen Schub nennt man beim Strom die Spannung (gemessen in Volt). Ohne Spannung passiert gar nichts – genau wie bei einer leeren Batterie.',
        en: 'Water does not move by itself! Turning the faucet creates water pressure that pushes it forward. In electricity, that push is called Voltage (Volts). With zero push, nothing flows—just like a dead battery.',
      },
      {
        de: 'Jetzt stell dir vor, dein kleiner Bruder tritt mitten auf den Schlauch und knickt ihn ein! Sofort kommt viel weniger Wasser heraus, weil der Knick bremst. Genau diese Bremse heißt im Kabel Widerstand (gemessen in Ohm). Je enger der Knick, desto weniger Strom passt durch – außer du drehst den Druck noch stärker auf!',
        en: 'Now imagine someone stepping on the hose and pinching it! Far less water gets through because the pinch resists the flow. That brake is called Resistance (Ohms). The tighter the pinch, the less current flows unless you push harder!',
      },
    ],
    howItWorksSteps: [
      { de: 'Spannung (U in Volt) = wie stark der Strom angeschoben wird (wie Wasserdruck).', en: 'Voltage (U in Volts) = how hard electricity is pushed (water pressure).' },
      { de: 'Widerstand (R in Ohm) = wie stark ein Gerät oder enges Kabel den Strom bremst (Knick im Schlauch).', en: 'Resistance (R in Ohms) = how tightly a wire or device brakes the flow (pinched hose).' },
      { de: 'Stromstärke (I in Ampere) = wie viel Strom am Ende wirklich durchfließt (Wassermenge pro Sekunde).', en: 'Current (I in Amps) = how much electricity actually flows (water per second).' },
      { de: 'Alle drei gehören fest zusammen: Mehr Druck = mehr Strom; mehr Bremse = weniger Strom (U = R · I).', en: 'All three stay linked: more push = more flow; bigger brake = less flow (U = R · I).' },
    ],
    ahaMoment: {
      de: 'Spannung schiebt, Widerstand bremst, und Strom ist das, was am Ende wirklich durchfließt!',
      en: 'Voltage pushes, resistance brakes, and current is what actually flows through!',
    },
  },

  les_s0_electro_power_safety: {
    simpleStory: [
      {
        de: 'Stell dir ein kleines Spielzeug-Wasserrad am Bach vor. Wenn viel Wasser mit hohem Druck auf die Schaufeln prallt, dreht sich das Rad blitzschnell und hat richtig viel Kraft. Genau diese Kraft pro Sekunde nennt man beim Strom Leistung – gemessen in Watt! Ein kleiner Handy-Stecker braucht nur wenig Watt, ein Gaming-PC oder ein Föhn braucht sehr viel Watt.',
        en: 'Picture a toy waterwheel in a stream. Lots of water hitting with strong pressure spins it fast with great power. In electricity, that power per second is measured in Watts—a phone charger needs few Watts, while a hairdryer or gaming PC needs many.',
      },
      {
        de: 'Je länger der Gaming-PC oder der Föhn läuft, desto mehr Strom verbraucht er. Stell dir vor, jede Stunde wirfst du ein paar Cent in eine Spardose für das Kraftwerk. Deshalb rechnet man für die Stromrechnung immer: Leistung (Watt) mal Zeit (Stunden).',
        en: 'The longer a device runs, the more energy it uses—like dropping coins into a piggy bank every hour. That is why electricity bills multiply Power (Watts) by Time (Hours).',
      },
      {
        de: 'Weil Strom aber unsichtbar und gefährlich ist, hat jedes Haus zwei schlaue Bodyguards im Sicherungskasten! Bodyguard 1 (die Sicherung / LS) passt auf die Kabel auf: Fließt zu viel Strom, werden Kabel heiß – zack, schaltet er ab, bevor es brennt. Bodyguard 2 (der FI-Schalter) passt auf MENSCHEN auf: Merkt er, dass auch nur ein winziges bisschen Strom über deinen Körper statt über das Kabel zurückfließt, knipst er in einem Wimpernschlag alles aus!',
        en: 'Because electricity is invisible and dangerous, every home has two clever bodyguards in the fuse box: Breaker #1 protects cables from overheating and fire, while Bodyguard #2 (the RCD/GFCI) protects HUMANS by cutting power in a blink if even a tiny trickle leaks through your body!',
      },
    ],
    howItWorksSteps: [
      { de: 'Leistung (Watt) = Druck (Volt) mal Strommenge (Ampere): P = U · I.', en: 'Power (Watts) = push (Volts) times flow (Amps): P = U · I.' },
      { de: 'Stromkosten = wie viel Leistung (in Kilowatt) mal wie viele Stunden das Gerät an war.', en: 'Power cost = how many kilowatts times how many hours the device ran.' },
      { de: 'LS-Schalter (Leitungsschutz) schützt Kabel und Wände vor Überhitzung und Kurzschluss.', en: 'Circuit breakers protect wires and walls from overload and short circuits.' },
      { de: 'FI-Schalter (RCD) vergleicht Strom hin und Strom zurück – fehlt etwas, schaltet er blitzschnell ab und rettet Leben!', en: 'RCDs compare outgoing and returning current—if any leaks away, power cuts instantly to save lives!' },
    ],
    ahaMoment: {
      de: 'Watt sagt, wie hungrig ein Gerät ist – die Sicherung schützt das Kabel, und der FI-Schalter schützt DICH!',
      en: 'Watts measure how power-hungry a device is—breakers protect the cables, and RCDs protect YOU!',
    },
  },

  les_s0_binary_hex: {
    simpleStory: [
      {
        de: 'Wir Menschen zählen am liebsten bis 10, weil wir genau zehn Finger an unseren Händen haben. Ein Computer hat aber gar keine zehn Finger! Im Inneren eines Computers sitzen Milliarden winziger Lichtschalter. Und jeder Lichtschalter kennt nur genau zwei Stellungen: AUS (0) oder AN (1).',
        en: 'Humans count in tens because we have ten fingers. Computers have no fingers—only billions of tiny light switches that can only be OFF (0) or ON (1).',
      },
      {
        de: 'Wie soll man mit nur AUS und AN bis 200 zählen? Ganz einfach mit einem Zaubertrick! Stell dir eine Reihe aus 8 Lampen vor. Auf der ganz rechten Lampe steht die Zahl 1. Auf der nächsten immer genau das Doppelte: 2, 4, 8, 16, 32, 64 und ganz links 128. Wenn du eine Lampe anknipst, zählst du ihre Zahl dazu!',
        en: 'How can you count to 200 with just ON and OFF? Line up 8 lamps! The rightmost lamp is worth 1, and each lamp to the left doubles: 2, 4, 8, 16, 32, 64, 128. Switch a lamp ON and add its number!',
      },
      {
        de: 'Will der Computer also die Zahl 5 speichern, knipst er einfach die 4er-Lampe und die 1er-Lampe an (4 + 1 = 5), alle anderen bleiben aus: 00000101. Weil lange Ketten aus Nullen und Einsen für Menschen schnell unübersichtlich sind, gibt es noch eine Kurzschrift namens Hexadezimal: Da fasst man immer 4 Lampen zu einem einzigen Zeichen (0–9 und A–F) zusammen!',
        en: 'To store the number 5, the computer switches on the 4-lamp and 1-lamp (00000101). Because long chains of 0s and 1s hurt human eyes, Hexadecimal bundles every 4 lamps into a single compact symbol (0–9 and A–F)!',
      },
    ],
    howItWorksSteps: [
      { de: 'Jede einzelne Lampe (0 oder 1) heißt ein Bit. Acht Lampen nebeneinander sind ein Byte.', en: 'Each single lamp (0 or 1) is a Bit; 8 lamps side-by-side make one Byte.' },
      { de: 'Von rechts nach links verdoppelt sich der Wert jeder Lampe: 1, 2, 4, 8, 16, 32, 64, 128.', en: 'From right to left, each lamp doubles: 1, 2, 4, 8, 16, 32, 64, 128.' },
      { de: 'Zähle einfach alle Zahlen der eingeschalteten Lampen zusammen – schon hast du die normale Zahl!', en: 'Simply add up the values of all lamps that are ON to get the decimal number!' },
      { de: 'Für Hexadezimal teilst du die 8 Lampen in zwei 4er-Päckchen – jedes Päckchen wird eine Hex-Ziffer (0–F).', en: 'For Hex, split 8 lamps into two 4-lamp groups—each becomes one hex character (0–F).' },
    ],
    ahaMoment: {
      de: 'Binär ist kein Geheimcode – es sind einfach Lichtschalter mit verdoppelten Schildern (1, 2, 4, 8, 16 …), die man anknipst und zusammenzählt!',
      en: 'Binary is not magic—just light switches labeled 1, 2, 4, 8, 16… that you flip ON and add together!',
    },
  },

  les_m2_bandwidth_units: {
    simpleStory: [
      {
        de: 'Stell dir vor, du willst eine riesige Kiste voller Lego-Steine über eine Murmelbahn ins Nachbarzimmer schicken. Wie schnell du fertig bist, hängt von zwei Dingen ab: Wie viele Lego-Steine in der Kiste sind (das ist die Dateigröße) und wie viele Steine pro Sekunde durch die Bahn passen (das ist die Internet-Geschwindigkeit).',
        en: 'Imagine sending a huge box of LEGO bricks into the next room through a tube. How long it takes depends on two things: how many bricks are in the box (file size) and how many bricks fit per second (internet speed).',
      },
      {
        de: 'Jetzt kommt der große Trick, auf den sogar Erwachsene ständig hereinfallen: Internetanbieter zählen in einzelnen Mini-Steinen, den BITS (kleines „b“, z. B. Mbit/s). Dein Computer zählt deine Dateien aber in 8er-Päckchen, den BYTES (großes „B“, z. B. MB)! Weil in ein Byte genau 8 Bits passen, musst du die Internet-Zahl immer durch 8 teilen, um echte Megabyte pro Sekunde zu bekommen.',
        en: 'Here is the big trick that fools even adults: internet providers count single tiny bricks called BITS (lowercase "b"), while your computer counts packs of 8 bricks called BYTES (uppercase "B")! Divide internet speed by 8 to see real Megabytes per second.',
      },
      {
        de: 'Und noch eine kleine Gemeinheit: Normale Menschen rechnen Kilo = 1.000 (wie 1.000 Meter = 1 Kilometer). Computer zählen aber mit ihren Zweier-Lampen am liebsten in 1.024er-Schritten! Deshalb gibt es heute zwei saubere Namen: kB/MB/GB mit 1.000 und KiB/MiB/GiB (mit dem kleinen „i“) für 1.024.',
        en: 'One more catch: humans use 1,000 for kilo (1,000 m = 1 km), while binary computers love 1,024! So kB/MB/GB use 1,000, while KiB/MiB/GiB (with an "i") use 1,024.',
      },
    ],
    howItWorksSteps: [
      { de: 'Merke: 1 großes Byte (B) = 8 kleine Bits (b). Klein-b und Groß-B sind ein Faktor-8-Unterschied!', en: 'Remember: 1 big Byte (B) = 8 small bits (b)—an 8× difference!' },
      { de: 'Bei 100 Mbit/s Internet teilst du durch 8 → maximal 12,5 MB pro Sekunde kommen auf deiner Festplatte an.', en: '100 Mbit/s divided by 8 = at most 12.5 MB/s landing on your drive.' },
      { de: 'Ohne „i“ (kB, MB, GB) rechnest du mit 1.000; mit „i“ (KiB, MiB, GiB) rechnest du mit 1.024.', en: 'Without "i" (kB, MB, GB) multiply by 1,000; with "i" (KiB, MiB, GiB) multiply by 1,024.' },
      { de: 'Download-Dauer = Dateigröße (in Bits oder Bytes umgerechnet) geteilt durch Geschwindigkeit.', en: 'Download time = File Size divided by Speed (after matching units!).' },
    ],
    ahaMoment: {
      de: 'Kleines „b“ = Bit, großes „B“ = Byte (8× größer) – und sobald ein „i“ drin steckt (MiB, GiB), rechnest du mit 1.024 statt 1.000!',
      en: 'Lowercase "b" = bit, uppercase "B" = Byte (8× bigger)—and whenever you see an "i" (MiB/GiB), use 1,024 instead of 1,000!',
    },
  },

  les_s0_office_word: {
    simpleStory: [
      {
        de: 'Stell dir vor, du schreibst ein eigenes Buch über Dinosaurier mit 20 Kapiteln. Wenn du jede Überschrift einzeln mit der Maus markierst, größer machst und blau anmalst, bekommst du ein riesiges Problem: Willst du später alle Überschriften doch lieber grün haben, musst du 20-mal alles von Hand ändern – und dein Inhaltsverzeichnis musst du komplett selbst abtippen!',
        en: 'Imagine writing a 20-chapter dinosaur book. If you manually highlight and color every heading blue, changing them to green later means editing 20 headings by hand—and typing the table of contents yourself!',
      },
      {
        de: 'In Word gibt es dafür geniale Etiketten namens „Formatvorlagen“. Du klebst auf jede Kapitel-Überschrift einfach das Etikett „Überschrift 1“ und auf Unterkapitel „Überschrift 2“. Ab sofort weiß Word ganz genau, wie dein Buch aufgebaut ist!',
        en: 'Word solves this with smart labels called Styles. Tag every chapter title as "Heading 1" and sub-sections as "Heading 2" so Word understands your book structure automatically!',
      },
      {
        de: 'Jetzt passiert die Magie: Änderst du das Etikett „Überschrift 1“ einmal auf Grün, werden sofort alle 20 Kapitel gleichzeitig grün. Und mit einem einzigen Klick baut Word dir ein perfektes Inhaltsverzeichnis inklusive aller richtigen Seitenzahlen – egal, wie oft du später noch Bilder oder Absätze einfügst!',
        en: 'Now watch the magic: change "Heading 1" to green once and all 20 chapters update together—and one click builds a complete Table of Contents with accurate page numbers!',
      },
    ],
    howItWorksSteps: [
      { de: 'Schreibe deinen Text erst sauber herunter und nutze niemals 10× Enter für eine neue Seite (nimm Strg + Enter!).', en: 'Write cleanly and never press Enter 10 times for a new page (use Ctrl + Enter!).' },
      { de: 'Klicke jede Kapitel-Überschrift an und gib ihr die Vorlage „Überschrift 1“ oder „Überschrift 2“.', en: 'Assign "Heading 1" and "Heading 2" styles to every heading.' },
      { de: 'Klicke auf „Inhaltsverzeichnis einfügen“ – Word sammelt alle Etiketten samt Seitenzahlen automatisch ein.', en: 'Insert an automatic Table of Contents—Word collects all styled headings and page numbers.' },
      { de: 'Vor dem Speichern als PDF drückst du Strg + A und F9, damit alle Seitenzahlen blitzschnell aktualisiert werden.', en: 'Before exporting to PDF, press Ctrl + A then F9 to refresh every page number.' },
    ],
    ahaMoment: {
      de: 'Formatvorlagen sind wie Zauber-Etiketten: Einmal schön einstellen, überall perfekt einheitlich – und das Inhaltsverzeichnis schreibt sich von selbst!',
      en: 'Styles are magic labels: style once, stay consistent everywhere, and let the Table of Contents build itself!',
    },
  },

  les_s0_office_excel_basics: {
    simpleStory: [
      {
        de: 'Stell dir ein riesiges Schachbrett aus lauter kleinen Briefkästen vor. Jede Spalte hat einen Buchstaben (A, B, C …) und jede Zeile eine Zahl (1, 2, 3 …). Deshalb hat jeder Briefkasten eine eindeutige Adresse wie „B3“ – genau wie bei „Schiffe versenken“!',
        en: 'Picture a giant chessboard of tiny mailboxes. Columns have letters (A, B, C…) and rows have numbers (1, 2, 3…), so every box has an exact address like "B3"—just like Battleship!',
      },
      {
        de: 'Das Geniale an Excel ist: Du rechnest niemals im Kopf „5 + 7“, sondern sagst dem Briefkasten C1 mit einem Gleichheitszeichen am Anfang: „=A1+B1“ (nimm, was in A1 liegt, und zähle B1 dazu!). Änderst du morgen die Zahl in A1, rechnet Excel das Ergebnis sofort von selbst neu aus!',
        en: 'Instead of typing "5 + 7", you start a cell with "=" and say "=A1+B1" (add whatever sits in A1 and B1). Change A1 tomorrow and Excel recalculates the answer automatically!',
      },
      {
        de: 'Wenn du eine Formel nach unten ziehst, wandern die Briefkasten-Adressen schlau mit (aus A1 wird A2, A3 …). Manchmal willst du aber, dass EIN bestimmter Briefkasten – zum Beispiel der Steuersatz in F1 – wie mit Sekundenkleber festgeklebt bleibt. Genau dafür sind die Dollarzeichen da: „$F$1“ klebt Spalte F und Zeile 1 fest!',
        en: 'Dragging a formula down smartly shifts addresses (A1 → A2 → A3). When one special mailbox (like a tax rate in F1) must stay glued in place, wrap it with dollar signs: "$F$1" acts like superglue!',
      },
    ],
    howItWorksSteps: [
      { de: 'Jede Formel in Excel beginnt zwingend mit dem Zeichen „=“ (sonst denkt Excel, es sei normaler Text).', en: 'Every formula MUST start with "=" so Excel knows to calculate.' },
      { de: 'Rechne immer mit Zelladressen (=B2*C2) statt festen Zahlen – so bleiben deine Tabellen lebendig.', en: 'Reference cell addresses (=B2*C2) instead of hard-coded numbers.' },
      { de: 'Mit =SUMME(B2:B10) addierst du ganze Spalten; mit =WENN(...) trifft Excel Ja/Nein-Entscheidungen für dich.', en: 'Use SUM() to total ranges and IF() to make automatic yes/no decisions.' },
      { de: 'Drücke F4 auf einer Zelladresse, um sie mit $A$1 festzukleben, bevor du die Formel herunterziehst.', en: 'Press F4 to lock a fixed cell with $A$1 before dragging formulas down.' },
    ],
    ahaMoment: {
      de: 'Excel ist Schiffe-versenken mit Taschenrechner – und die Dollarzeichen ($A$1) sind der Sekundenkleber für feste Zahlen!',
      en: 'Excel is Battleship with a calculator—and dollar signs ($A$1) are superglue for fixed cells!',
    },
  },

  les_s0_office_excel_data: {
    simpleStory: [
      {
        de: 'Stell dir vor, du hilfst im großen Spielzeugladen aus. An der Kasse hast du eine Liste mit verkauften Artikeln – da steht aber nur die Artikelnummer „4711“, nicht der Preis! Die große Preisliste mit 2.000 Spielzeugen hängt an der Wand im Lager. Willst du wirklich 2.000-mal ins Lager rennen?',
        en: 'Imagine working at a huge toy store. Your sales sheet only lists toy number "4711", while the 2,000-item price list sits in another table. You would not want to look up 2,000 prices by hand!',
      },
      {
        de: 'Genau dafür gibt es in Excel die flinke Such-Helferin (SVERWEIS und die noch schlauere Nachfolgerin XVERWEIS): Du gibst ihr einfach die Nummer „4711“ in die Hand, sie flitzt zur Preisliste, sucht exakt „4711“ heraus und bringt dir blitzschnell den passenden Preis zurück an die Kasse!',
        en: 'Lookup functions (VLOOKUP and the smarter XLOOKUP) act like a super-fast helper: hand them "4711", they race to the price table, find the exact match, and bring the price straight back!',
      },
      {
        de: 'Und wenn am Abend der Chef fragt: „Wie viel Geld haben wir heute mit Lego, wie viel mit Brettspielen und wie viel mit Kuscheltieren gemacht?“, dann zauberst du mit drei Klicks eine Pivot-Tabelle herbei. Die sortiert alle 2.000 Kassenbons blitzschnell in ordentliche Stapel und rechnet jeden Stapel sofort zusammen!',
        en: 'And when the boss asks how much was sold per toy category, a PivotTable sorts all 2,000 receipts into neat stacks and totals each stack in three clicks!',
      },
    ],
    howItWorksSteps: [
      { de: 'Formatiere deine Liste erst sauber (eine Kopfzeile, keine leeren Zeilen dazwischen).', en: 'Keep source data clean: one header row and no blank rows inside.' },
      { de: 'Mit XVERWEIS (oder SVERWEIS + FALSCH) holst du passende Daten automatisch aus einer zweiten Tabelle.', en: 'Use XLOOKUP (or VLOOKUP with FALSE) to fetch matching info from another table.' },
      { de: 'Mit SUMMEWENN zählst du nur genau die Zeilen zusammen, die zu deiner Bedingung passen (z. B. nur „IT“).', en: 'Use SUMIF to total only rows matching your chosen condition.' },
      { de: 'Mit einer Pivot-Tabelle fasst du riesige Listen per Drag-and-Drop in Sekunden zu klaren Übersichten zusammen.', en: 'Drag and drop fields in a PivotTable to summarize thousands of rows effortlessly.' },
    ],
    ahaMoment: {
      de: 'XVERWEIS ist dein flinker Such-Bot zwischen zwei Tabellen – und eine Pivot-Tabelle sortiert tausend Zeilen automatisch auf ordentliche Summen-Stapel!',
      en: 'XLOOKUP fetches matching info across tables, and PivotTables sort huge lists into neat summary stacks in seconds!',
    },
  },

  les_s0_office_powerpoint: {
    simpleStory: [
      {
        de: 'Stell dir vor, du erzählst deiner Klasse im Referat von deinem Lieblingstier. Wenn du hinter dir ein riesiges Plakat mit einer ganzen Buchseite voller winziger Schrift aufhängst, passiert etwas Komisches: Alle versuchen das Plakat zu lesen und hören dir gar nicht mehr zu! Unser Gehirn kann nämlich nicht gleichzeitig viel Text lesen UND jemandem zuhören.',
        en: 'Imagine giving a class talk with a poster covered in tiny paragraphs. Everyone tries to read the wall and stops listening to you! Human brains cannot read dense text and listen at the same time.',
      },
      {
        de: 'Deshalb sind richtig gute PowerPoint-Folien wie große, bunte Bilderbücher für deine Zuhörer: Ein klares Schaubild oder Foto in der Mitte und nur ganz wenige kurze Stichwörter daneben (höchstens 5–6 kurze Zeilen). Die spannende Geschichte dazu erzählst DU frei mit deiner Stimme!',
        en: 'Great PowerPoint slides work like clear picture books: one clean visual or diagram plus a few short anchor words, while YOU tell the story with your voice!',
      },
      {
        de: 'Und damit alle deine Folien wie aus einem Guss aussehen (gleiche Schrift, Logo immer an derselben Ecke, saubere Seitenzahlen), nutzt du einmal am Anfang den „Folienmaster“ – das ist wie die Schablone für dein ganzes Heft!',
        en: 'To keep every slide unified (same font, logo spot, slide numbers), set up the Slide Master once at the start—like a stencil for your entire deck!',
      },
    ],
    howItWorksSteps: [
      { de: 'Lege im Folienmaster einmal Logo, große Schrift (≥ 18–20 pt) und klare Farben für alle Folien fest.', en: 'Configure logo, large readable fonts (≥ 18–20 pt), and high-contrast colors once in Slide Master.' },
      { de: 'Schreibe niemals ganze Sätze auf Folien – zeige lieber ein klares Bild/Diagramm + wenige Stichworte.', en: 'Never put paragraphs on slides—show a clear diagram plus short bullet anchors.' },
      { de: 'Nutze die Referentenansicht: Du siehst deine Spickzettel-Notizen und die Uhr, das Publikum nur die schöne Folie.', en: 'Use Presenter View so you see notes and a timer while the audience sees clean slides.' },
      { de: 'Übe deinen Vortrag einmal mit Stoppuhr (z. B. genau 15 Minuten für die IHK) und packe eine PDF-Sicherung ein.', en: 'Rehearse once with a stopwatch and bring a PDF backup copy.' },
    ],
    ahaMoment: {
      de: 'Folien sind dein Plakat im Hintergrund, nicht dein Vorlesebuch – wenig Text, große Bilder, und DU bist der Star!',
      en: 'Slides are your backdrop poster, not a reading script—big visuals, few words, and YOU carry the story!',
    },
  },

  les_s0_windows11: {
    simpleStory: [
      {
        de: 'Stell dir deinen Computer wie eine große Schule vor: Es gibt Zimmer (Festplatte), Tische (Arbeitsspeicher), Schüler (deine Programme wie Browser oder Spiele) und einen Schulleiter, der alles organisiert. Dieser Schulleiter ist das Betriebssystem – also Windows 11!',
        en: 'Think of your computer as a big school: classrooms (storage), desks (RAM), students (your apps and games), and a principal organizing everything. That principal is your Operating System—Windows 11!',
      },
      {
        de: 'Manchmal zankt sich ein Programm, hängt fest oder frisst plötzlich die ganze Kraft des Computers auf. Genau dafür hat der Schulleiter ein magisches Kontrollfenster: den Task-Manager (Strg + Shift + Esc). Dort siehst du sofort, wer gerade am meisten Arbeit macht, und kannst ein eingefrorenes Programm freundlich vor die Tür setzen.',
        en: 'Sometimes an app freezes or hogs all the energy. The principal’s magic window is Task Manager (Ctrl + Shift + Esc)—it shows who is hogging resources and lets you stop frozen apps.',
      },
      {
        de: 'Im Hintergrund laufen außerdem viele unsichtbare Hausmeister (die Windows-Dienste) für WLAN, Drucker oder Uhrzeit. Und falls mal etwas kaputtgeht, schreibt Windows heimlich ein Tagebuch über jeden einzelnen Vorfall – die Ereignisanzeige. Dort schaut ein IT-Profi immer als Erstes nach, wenn ein PC rätselhafte Fehler macht!',
        en: 'Quiet caretakers called Services run Wi-Fi, printers, and clocks in the background, while Event Viewer keeps a secret diary of every hiccup so IT pros can find what went wrong!',
      },
    ],
    howItWorksSteps: [
      { de: 'Windows 11 ist der Chef zwischen Hardware (Technik) und deinen Programmen.', en: 'Windows 11 manages communication between your hardware and your apps.' },
      { de: 'Hängt ein Programm oder wird der PC lahm? Mit Strg + Shift + Esc den Task-Manager öffnen und prüfen!', en: 'App frozen or PC slow? Press Ctrl + Shift + Esc to inspect Task Manager!' },
      { de: 'Hintergrund-Helfer (wie Druckwarteschlange) startest du in den Diensten (services.msc) neu.', en: 'Restart background helpers (like Print Spooler) in Services (services.msc).' },
      { de: 'Bei geheimnisvollen Abstürzen verrät die Ereignisanzeige (eventvwr.msc) exakt, was passiert ist.', en: 'Check Event Viewer (eventvwr.msc) to read exact error clues after crashes.' },
    ],
    ahaMoment: {
      de: 'Windows ist der Schulleiter deines PCs: Task-Manager zeigt wer bremst, Dienste sind die Hausmeister und die Ereignisanzeige ist das Fehler-Tagebuch!',
      en: 'Windows is the principal of your PC: Task Manager shows busy apps, Services are the janitors, and Event Viewer is the error diary!',
    },
  },

  les_s0_hardware_pc: {
    simpleStory: [
      {
        de: 'Stell dir vor, du sitzt in deinem Zimmer und machst Mathe-Hausaufgaben. Dein Kopf, der die Aufgaben blitzschnell ausrechnet, ist der Prozessor (CPU) – das Gehirn des Computers! Je schneller und wacher dein Gehirn (und je mehr Arme/Kerne es hat), desto flotter rechnet der PC.',
        en: 'Imagine doing homework in your room. Your brain solving math problems fast is the CPU! More cores and speed mean faster thinking.',
      },
      {
        de: 'Die Hefte, die gerade aufgeschlagen vor dir auf dem Schreibtisch liegen, sind der Arbeitsspeicher (RAM). Da greifst du blitzschnell hin! Aber Achtung: Wenn abends das Licht ausgeht (Strom aus), wird der Schreibtisch komplett leergeräumt – der RAM vergisst alles, wenn der PC ausgeht!',
        en: 'The open notebooks spread across your desk are RAM—super fast to reach, but everything on the desk disappears when the power switches off!',
      },
      {
        de: 'Deshalb brauchst du noch dein großes Bücherregal im Zimmer: die Festplatte bzw. SSD (NVMe)! Dort bleiben alle Spiele, Fotos und Dokumente sicher gespeichert, auch wenn der Strom aus ist. Und die große Holzplatte, auf der alles zusammensteckt und miteinander redet, ist das Mainboard. Alles zusammen arbeitet nach dem EVA-Prinzip: Eingabe (Tastatur/Maus) → Verarbeitung (CPU) → Ausgabe (Bildschirm/Lautsprecher)!',
        en: 'So you also need a bookshelf: your SSD/hard drive! Everything stays saved there even when powered off. The Motherboard connects every piece together, following IPO: Input (mouse/keyboard) → Processing (CPU) → Output (monitor/speakers)!',
      },
    ],
    howItWorksSteps: [
      { de: 'EVA-Prinzip: Tastatur/Maus geben Befehle rein (E) → CPU rechnet (V) → Monitor zeigt das Ergebnis (A).', en: 'IPO cycle: Input (keyboard/mouse) → Process (CPU) → Output (screen/speakers).' },
      { de: 'CPU = das rechnende Gehirn; RAM = der schnelle, aber vergessliche Schreibtisch.', en: 'CPU = thinking brain; RAM = super-fast desk that clears on power-off.' },
      { de: 'SSD / NVMe = das dauerhafte Bücherregal (viel schneller als alte drehende HDD-Scheiben!).', en: 'SSD/NVMe = permanent bookshelf (far faster than spinning HDD platters!).' },
      { de: 'Mainboard = das Straßennetz, Netzteil = die Kraftstation, die 230 V Steckdosenstrom zähmt.', en: 'Motherboard = road network; Power Supply = safe energy converter.' },
    ],
    ahaMoment: {
      de: 'CPU ist das Gehirn, RAM ist der schnelle Schreibtisch (leer bei Strom aus), und die SSD ist das dauerhafte Bücherregal!',
      en: 'CPU is the brain, RAM is the fast desk (wiped when power turns off), and SSD is the permanent bookshelf!',
    },
  },

  les_s0_ergonomics_greenit: {
    simpleStory: [
      {
        de: 'Stell dir vor, du müsstest den ganzen Tag auf einem wackeligen Hocker sitzen, während dir die Sonne direkt ins Gesicht blendet und dein Buch ganz schief auf dem Boden liegt. Nach zwei Stunden tun dir Rücken, Nacken und Augen richtig weh! Genau darum geht es bei Ergonomie: Deinen Arbeitsplatz so einzustellen, dass er sich an DEINEN Körper anpasst – nicht umgekehrt.',
        en: 'Imagine sitting all day on a wobbly stool with sunlight glaring in your eyes and your book on the floor—your neck and eyes would hurt fast! Ergonomics means adjusting your desk, chair, and screen to fit YOUR body.',
      },
      {
        de: 'Die goldenen Kinderregeln sind super leicht: Dein Monitor steht eine Armlänge entfernt und so, dass du ganz leicht nach unten schaust (nie den Kopf in den Nacken legen!). Das Fenster ist seitlich neben dir, damit nichts blendet oder spiegelt. Und deine Arme und Beine bilden entspannte rechte Winkel.',
        en: 'Simple rules: sit an arm’s length from the monitor looking slightly downward, keep windows to your side to prevent glare, and keep knees and elbows at relaxed right angles.',
      },
      {
        de: 'Und was ist Green IT? Stell dir ein riesiges Haus voller tausend laufender Computer vor (ein Rechenzentrum). Die werden furchtbar heiß und brauchen riesige Klimaanlagen und gigantisch viel Strom! Green IT bedeutet: Computer schlau und sparsam bauen, sie möglichst lange nutzen (statt ständig neu zu kaufen), alte Geräte richtig recyceln und Abwärme schlau nutzen – gut für die Erde UND den Geldbeutel!',
        en: 'And Green IT? Imagine a giant building packed with thousands of hot servers needing huge air conditioners. Green IT means energy-smart hardware, keeping devices longer, proper recycling, and wasting as little power as possible!',
      },
    ],
    howItWorksSteps: [
      { de: 'Monitor auf 50–80 cm Abstand, oberste Zeile leicht unter Augenhöhe, seitlich zum Fenster.', en: 'Monitor 50–80 cm away, top line slightly below eye level, sideways to windows.' },
      { de: 'Stuhl & Tisch: Füße flach am Boden, Ober- und Unterarme im ~90°-Winkel, öfter mal aufstehen!', en: 'Feet flat on floor, elbows at ~90°, and take short movement breaks.' },
      { de: 'Green IT spart Strom beim Bauen, beim Benutzen (Standby, sparsame Server) und beim Recyceln.', en: 'Green IT saves energy across manufacturing, daily operation, and responsible recycling.' },
      { de: 'Die Zahl PUE misst im Rechenzentrum, wie viel Extra-Strom für Kühlung draufgeht (je näher an 1,0, desto besser!).', en: 'PUE measures data center cooling overhead—the closer to 1.0, the greener!' },
    ],
    ahaMoment: {
      de: 'Ergonomie schützt deinen Körper am Schreibtisch – und Green IT schützt unsere Erde vor stromfressender IT!',
      en: 'Ergonomics protects your body at the desk, and Green IT protects the planet from power-hungry computers!',
    },
  },

  les_web_html_css: {
    simpleStory: [
      {
        de: 'Stell dir vor, du baust ein eigenes Traumhaus! Zuerst mauert der Bauarbeiter die Wände, setzt Fenster ein, baut Türen und legt das Dach drauf – das ist das feste Gerüst des Hauses. Auf jeder Webseite im Internet übernimmt HTML genau diese Rolle: HTML sagt dem Browser, wo die Überschrift steht, wo ein Text beginnt, wo ein Bild hängt und wo ein Knopf ist.',
        en: 'Imagine building a dream house! First the builder puts up walls, doors, windows, and a roof—the solid skeleton. On every webpage, HTML is that skeleton: headings, text, images, and buttons.',
      },
      {
        de: 'Ein Rohbau aus grauem Beton sieht aber ziemlich langweilig aus! Deshalb kommt als Nächstes der Maler und Innenarchitekt vorbei: Er streicht die Wände bunt, wählt schöne Schriften aus, hängt Bilder ordentlich nebeneinander und sorgt für gemütliche Abstände. Dieser Innenarchitekt heißt im Web CSS!',
        en: 'Bare gray walls look boring! Next comes the interior designer painting colors, picking nice fonts, arranging rooms neatly, and adding spacing. On the web, that designer is CSS!',
      },
      {
        de: 'Und in CSS steckt jedes Element in einem unsichtbaren Schuhkarton (das Box-Modell): Innen liegt dein Text, drumherum ist weiches Polster (Padding), dann kommt die Kartonwand (Border) und ganz außen der Abstand zum nächsten Karton (Margin). Wenn du das einmal gesehen hast, verstehst du jedes Web-Layout sofort!',
        en: 'In CSS, every piece sits inside an invisible shoebox (the Box Model): your content inside, soft padding around it, the cardboard border, and outer margin spacing from neighbors!',
      },
    ],
    howItWorksSteps: [
      { de: 'HTML baut das Skelett mit spitzen Klammern (Tags): <h1>Überschrift</h1>, <p>Text</p>, <a href="...">Link</a>.', en: 'HTML builds the skeleton with tags: <h1>Heading</h1>, <p>Text</p>, <a>Link</a>.' },
      { de: 'CSS gestaltet Aussehen, Farben, Schriftgrößen und Anordnung sauber in einer eigenen Datei.', en: 'CSS styles colors, fonts, and layout neatly in a stylesheet.' },
      { de: 'Das Box-Modell regelt jeden Abstand: Inhalt → Innenpolster (padding) → Rahmen (border) → Außenabstand (margin).', en: 'The Box Model controls spacing: Content → Padding → Border → Margin.' },
      { de: 'Mit Flexbox (eine Reihe) und Grid (Schachbrett-Raster) passt sich deine Seite an Handy UND großen Bildschirm an.', en: 'Flexbox (one line) and Grid (rows & columns) make pages look great on phones and desktops alike.' },
    ],
    ahaMoment: {
      de: 'HTML sind die Ziegelsteine und Wände einer Webseite – CSS ist die Farbe, die Möbel und der schicke Anstrich!',
      en: 'HTML is the bricks and walls of a website—CSS is the paint, furniture, and style!',
    },
  },

  les_win11_admin_shortcuts: {
    simpleStory: [
      {
        de: 'Stell dir vor, du spielst dein Lieblingsspiel und musst für jeden Sprung erst ins Menü klicken, dann auf „Aktion“, dann auf „Springen“ – viel zu langsam! Mit Tastenkombinationen (Shortcuts) drückst du einfach zwei Tasten gleichzeitig und bist zehnmal schneller am Ziel. Genau so arbeiten echte IT-Profis an Windows 11!',
        en: 'Imagine pausing a game to open three menus just to jump—way too slow! Keyboard shortcuts let you press two keys together and fly ten times faster. That is how IT pros run Windows 11!',
      },
      {
        de: 'Auf einem Computer arbeiten oft verschiedene Personen – zum Beispiel du, deine Schwester und die Eltern. Damit deine Schwester nicht aus Versehen deine Hausaufgaben löscht oder wichtige Einstellungen verstellt, bekommt jeder seinen eigenen Schlüssel (Benutzerkonto). Nur der „Administrator“ hat den Generalschlüssel für die ganz wichtigen Systemeinstellungen!',
        en: 'When several people share a PC, everyone gets their own key (user account) so nobody deletes each other’s files. Only the Administrator holds the master key for system-wide changes!',
      },
      {
        de: 'Eine super wichtige Sicherheitsregel in jeder Firma: Wenn du kurz aufstehst, um dir ein Wasser zu holen, drückst du immer blitzschnell „Windows-Taste + L“ (wie „Lock“ = abschließen). Schon ist dein Bildschirm gesperrt und niemand kann heimlich an deinen PC!',
        en: 'One golden habit in every office: whenever you step away for water, hit "Windows + L" (Lock) immediately so nobody can peek at or touch your computer!',
      },
    ],
    howItWorksSteps: [
      { de: 'Win + L sperrt den PC sofort; Strg + Shift + Esc öffnet den Task-Manager; Win + X öffnet das Profi-Menü.', en: 'Win + L locks instantly; Ctrl + Shift + Esc opens Task Manager; Win + X opens the Power User menu.' },
      { de: 'Im Alltag arbeitet man mit normalen Rechten – den Admin-Generalschlüssel holt man nur, wenn man wirklich etwas umbaut.', en: 'Use a standard account daily and only pull out Admin privileges when making system changes.' },
      { de: 'Über Gruppen (z. B. „Buchhaltung“) vergibst du Rechte einmal ordentlich statt für jeden Menschen einzeln.', en: 'Assign permissions to Groups instead of individuals to stay organized.' },
      { de: 'In der Computerverwaltung (compmgmt.msc) findest du alle Profi-Werkzeuge sauber in einem einzigen Koffer.', en: 'Computer Management (compmgmt.msc) packs all core admin tools into one toolbox.' },
    ],
    ahaMoment: {
      de: 'Tastenkürzel machen dich blitzschnell (Win + L rettet deine Sicherheit!) – und Benutzerkonten sorgen dafür, dass jeder nur die Schlüssel bekommt, die er braucht!',
      en: 'Shortcuts give you speed (Win + L locks instantly!), and user accounts ensure everyone only carries the keys they need!',
    },
  },
};
