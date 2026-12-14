import type { ClassroomLesson } from '../../types/classroom';

export const STAGE_0_LESSONS: ClassroomLesson[] = [
  // 01: Elektrotechnik Basis
  {
    id: 'les_s0_electro_ohm',
    order: 1,
    stage: 'einstieg',
    subject: 'elektrotechnik',
    moduleId: 'M2',
    examPart: 'AP1',
    taskKind: 'calculation',
    estimatedMinutes: 8,
    title: {
      de: 'Elektrotechnik Basis: Strom, Spannung, Widerstand & Ohmsches Gesetz',
      en: 'Electrical Basics: Current, Voltage, Resistance & Ohm’s Law',
    },
    subtitle: {
      de: 'Ohne Formelangst ab 10. Klasse: U, R und I mit dem Wasserrohr-Modell ein für alle Mal verstehen.',
      en: 'From zero prior knowledge: understand U, R, and I using the water-pipe analogy.',
    },
    keyTakeaway: {
      de: 'Merke dir das URI-Dreieck: U = R · I (Spannung in Volt = Widerstand in Ohm × Stromstärke in Ampere).',
      en: 'Remember U = R · I (Voltage in Volts = Resistance in Ohms × Current in Amperes).',
    },
    everydayAnalogy: {
      title: { de: 'Stromkreis wie ein Gartenschlauch mit Wasser', en: 'Electricity as a Garden Hose' },
      story: {
        de: 'Stell dir vor, Wasser fließt durch einen Gartenschlauch. Der Wasserdruck aus dem Hahn ist die Spannung U (Volt). Die Menge an Wasser, die pro Sekunde durchfließt, ist der Strom I (Ampere). Und wenn du mit dem Fuß auf den Schlauch trittst, erzeugst du eine Engstelle — das ist der Widerstand R (Ohm)!',
        en: 'Picture water flowing through a garden hose. Water pressure is Voltage (U), flow rate is Current (I), and stepping on the hose creates Resistance (R).',
      },
      mapping: [
        { everyday: { de: 'Wasserdruck am Hahn', en: 'Water pressure' }, itConcept: { de: 'Spannung U in Volt (V)', en: 'Voltage U (Volts)' } },
        { everyday: { de: 'Wassermenge pro Sekunde', en: 'Water flow rate' }, itConcept: { de: 'Stromstärke I in Ampere (A)', en: 'Current I (Amperes)' } },
        { everyday: { de: 'Engstelle / Knick im Schlauch', en: 'Narrow pinch in hose' }, itConcept: { de: 'Widerstand R in Ohm (Ω)', en: 'Resistance R (Ohms)' } },
      ],
    },
    glossary: [
      { term: 'Spannung (U)', simpleExplanation: { de: 'Der elektrische „Antrieb“ oder Druck zwischen Plus- und Minuspol (Einheit: Volt, V). Steckdose = 230 V.', en: 'Electrical pressure difference between poles (Volts, V).' } },
      { term: 'Stromstärke (I)', simpleExplanation: { de: 'Wie viele Elektronen pro Sekunde durch das Kabel fließen (Einheit: Ampere, A). Zu viel Strom macht Kabel heiß!', en: 'Rate of electric charge flow (Amperes, A).' } },
      { term: 'Widerstand (R)', simpleExplanation: { de: 'Bremst den Stromfluss ab (Einheit: Ohm, Ω). Jeder Verbraucher (Server, Lampe) hat einen Widerstand.', en: 'Opposes current flow (Ohms, Ω).' } },
      { term: 'Gleichstrom (DC) vs. Wechselstrom (AC)', simpleExplanation: { de: 'Aus der Steckdose kommt Wechselstrom (230 V AC, 50 Hz). PC-Netzteile wandeln das in Gleichstrom (12 V / 5 V DC) um.', en: 'Wall outlets provide AC; PC power supplies convert it to DC.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Das Ohmsche Gesetz ganz einfach umstellen', en: 'Rearranging Ohm’s Law Effortlessly' },
        paragraphs: [
          {
            de: 'Die wichtigste Formel der gesamten Elektrotechnik lautet U = R · I. Sie sagt: Je größer der Druck (Spannung U), desto mehr Strom (I) fließt. Je größer aber der Widerstand (R), desto weniger Strom kommt durch.',
            en: 'The core law is U = R · I: higher voltage pushes more current; higher resistance restricts current.',
          },
          {
            de: 'Zum Umstellen denkst du an ein Dreieck mit U oben und R · I unten: Halte die gesuchte Größe zu! Suchst du I, bleibt U geteilt durch R übrig (I = U / R). Suchst du R, bleibt U / I übrig.',
            en: 'Cover the variable you want in the U/(R·I) triangle: I = U / R and R = U / I.',
          },
        ],
        formulaOrCommand: 'U = R · I   |   I = U / R   |   R = U / I',
      },
      {
        heading: { de: 'Reihenschaltung vs. Parallelschaltung', en: 'Series vs. Parallel Circuits' },
        paragraphs: [
          {
            de: 'In einer Reihenschaltung stehen Verbraucher hintereinander wie eine alte Lichterkette: Der Strom hat nur EINEN Weg (I ist überall gleich), die Widerstände addieren sich (R_ges = R1 + R2). Fällt eine Lampe aus, geht alles aus.',
            en: 'In series, current has one path and resistances add up (R_total = R1 + R2).',
          },
          {
            de: 'In einer Parallelschaltung hat jeder Verbraucher eine eigene Leitung (wie alle Steckdosen in deinem Zimmer): Überall liegen volle 230 V an! Da der Strom mehrere Wege hat, sinkt der Gesamtwiderstand (bei zwei gleichen Widerständen halbiert er sich: R_ges = R / 2).',
            en: 'In parallel, every device gets full voltage and total resistance drops (two equal resistors give R/2).',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK dazu fragt', en: 'What IHK Exams Test' },
      points: [
        { de: 'Berechnung von Stromstärke I bei gegebenem Server-Netzteil oder Widerstand (inkl. Einheitenumrechnung mA → A!).', en: 'Computing current I from given voltage and resistance (including mA → A conversion).' },
        { de: 'Erkennen, warum zu viele Mehrfachsteckdosen parallel eine 16-A-Sicherung auslösen (Gesamtwiderstand sinkt → Gesamtstrom steigt!).', en: 'Why daisy-chaining too many parallel loads trips a 16A breaker.' },
      ],
    },
    interactiveLab: {
      type: 'electro_circuit',
      preset: 'ohm',
      prompt: {
        de: 'Schiebe Spannung U hoch und Widerstand R herunter — beobachte die Strom-Impulse und schalte zwischen Reihe und Parallel um. Schaffe es, den 16-A-LS-Schalter auszulösen!',
        en: 'Adjust voltage U and resistance R, switch Series vs. Parallel, and see when the 16A breaker trips!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Bei 200 mA rechne ich einfach mit 200 weiter.“', en: '"I can plug 200 mA directly into U = R·I."' },
        rightUnderstanding: { de: 'Falsch! Milliampere (mA) immer erst durch 1000 teilen: 200 mA = 0,2 A.', en: 'Always convert milliamps to amps first: 200 mA = 0.2 A.' },
      },
      {
        wrongThought: { de: '„Bei Parallelschaltung wird der Gesamtwiderstand größer.“', en: '"Parallel circuits increase total resistance."' },
        rightUnderstanding: { de: 'Genau umgekehrt! Mehr parallele Wege bedeuten WENIGER Gesamtwiderstand und MEHR Gesamtstrom.', en: 'More parallel paths mean LOWER total resistance and HIGHER total current.' },
      },
    ],
    workedExample: {
      title: { de: 'Rechenbeispiel: PoE-Switch-Port mit 48 V und 120 Ω Last', en: 'Example: 48V PoE Port with 120 Ω Load' },
      steps: [
        { de: 'Gegeben: U = 48 V, R = 120 Ω. Gesucht: Stromstärke I.', en: 'Given U = 48 V, R = 120 Ω. Find current I.' },
        { de: 'Formel aus dem URI-Dreieck: I = U / R = 48 V / 120 Ω.', en: 'Formula: I = U / R = 48 / 120.' },
        { de: 'Ergebnis: I = 0,4 A (entspricht 400 mA).', en: 'Result: I = 0.4 A (400 mA).' },
      ],
      result: { de: 'Durch die Leitung fließen 0,4 A (400 mA).', en: 'Current draw is 0.4 A (400 mA).' },
    },
    miniChecks: [
      {
        question: { de: 'Welche Stromstärke fließt bei U = 24 V und einem Widerstand von R = 6 Ω?', en: 'What current flows at U = 24 V and R = 6 Ω?' },
        options: [{ de: '4 A', en: '4 A' }, { de: '144 A', en: '144 A' }, { de: '0,25 A', en: '0.25 A' }],
        correctIndex: 0,
        feedback: { de: 'Perfekt! I = U / R = 24 / 6 = 4 A.', en: 'Spot on! I = 24 / 6 = 4 A.' },
      },
      {
        question: { de: 'Wie verändert sich der Gesamtwiderstand, wenn zwei gleiche Widerstände PARALLEL geschaltet werden?', en: 'What happens to total resistance when two equal resistors are placed in PARALLEL?' },
        options: [{ de: 'Er verdoppelt sich', en: 'It doubles' }, { de: 'Er halbiert sich', en: 'It halves' }, { de: 'Er bleibt gleich', en: 'It stays the same' }],
        correctIndex: 1,
        feedback: { de: 'Genau! Zwei parallele Bahnen lassen doppelt so viel Strom durch → halber Gesamtwiderstand.', en: 'Correct! Two parallel paths halve the total resistance.' },
      },
    ],
    nextAction: { label: { de: 'Im Rechen-Labor üben', en: 'Practice in Calc Lab' }, targetView: 'calc-lab' },
  },

  // 02: Elektrische Leistung, Stromkosten & Schutztechnik
  {
    id: 'les_s0_electro_power_safety',
    order: 2,
    stage: 'einstieg',
    subject: 'elektrotechnik',
    moduleId: 'M2',
    examPart: 'AP1',
    taskKind: 'calculation',
    estimatedMinutes: 8,
    title: {
      de: 'Elektrische Leistung (P = U·I), Stromkosten & Schutztechnik (FI/LS)',
      en: 'Electrical Power (P = U·I), Energy Cost & Circuit Protection',
    },
    subtitle: {
      de: 'Wie du Watt, Kilowattstunden (kWh), Jahresstromkosten und Lebensretter-Sicherungen sicher beherrschst.',
      en: 'Master Watts, kWh energy billing, PSU efficiency, and RCD/MCB electrical safety.',
    },
    keyTakeaway: {
      de: 'P = U · I (Watt) · Arbeit W = P · t (kWh) · Ein LS-Schalter schützt Kabel (16 A), ein FI/RCD schützt MENSCHEN (30 mA)!',
      en: 'P = U·I (Watts), Energy W = P·t (kWh). MCB protects cables (16A), RCD protects HUMANS (30mA)!',
    },
    everydayAnalogy: {
      title: { de: 'Leistung vs. Arbeit wie Tempo vs. gefahrene Kilometer', en: 'Power vs. Energy Like Speed vs. Distance' },
      story: {
        de: 'Watt (W) ist wie die Geschwindigkeit (km/h) auf dem Tacho — sie sagt, wie viel Power ein Server JETZT gerade zieht. Kilowattstunden (kWh) sind die gefahrenen Kilometer am Jahresende, die du beim Stromanbieter bezahlst!',
        en: 'Watts are like speed on a speedometer right now; kilowatt-hours (kWh) are the total distance on your bill.',
      },
      mapping: [
        { everyday: { de: 'Momentanes Tempo (km/h)', en: 'Current speed' }, itConcept: { de: 'Leistung P in Watt (W)', en: 'Power P in Watts (W)' } },
        { everyday: { de: 'Gefahrene Strecke (km)', en: 'Total distance driven' }, itConcept: { de: 'Energie/Arbeit W in kWh', en: 'Energy W in kWh' } },
        { everyday: { de: 'Airbag für den Menschen', en: 'Airbag for humans' }, itConcept: { de: 'FI-Schutzschalter / RCD (30 mA)', en: 'RCD / GFCI (30 mA)' } },
      ],
    },
    glossary: [
      { term: 'Wirkungsgrad (η)', simpleExplanation: { de: 'Verhältnis von Nutzleistung zu aufgenommener Leistung (z. B. 85 % = 0,85). Der Rest wird Abwärme!', en: 'Ratio of output power to wall input power.' } },
      { term: 'LS-Schalter (Leitungsschutz)', simpleExplanation: { de: 'Die normale Sicherung im Sicherungskasten (meist 16 A → max. 3.680 W an 230 V). Schützt Leitungen vor Brand.', en: 'Circuit breaker protecting cables from overload/short circuits.' } },
      { term: 'FI-Schalter (RCD)', simpleExplanation: { de: 'Vergleicht hin- und rückfließenden Strom. Fehlen ≥ 30 mA (weil Strom durch einen Menschen abfließt), schaltet er in Millisekunden ab!', en: 'Trips within milliseconds when ≥30 mA leaks to ground, saving lives.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Jahresstromkosten in 3 simplen Schritten (IHK-Dauerbrenner!)', en: 'Annual Power Cost in 3 Simple Steps' },
        paragraphs: [
          {
            de: '1) Leistung in Kilowatt (kW) umrechnen: Watt durch 1.000 teilen (z. B. 250 W = 0,25 kW). 2) Mit den Betriebsstunden multiplizieren: bei 24/7-Servern sind das 24 h × 365 Tage = 8.760 Stunden pro Jahr! 3) Mit dem Strompreis (z. B. 0,35 €/kWh) multiplizieren.',
            en: 'Convert Watts to kW (÷1000), multiply by hours (24×365 = 8,760h for 24/7 servers), then multiply by €/kWh.',
          },
          {
            de: 'Achtung Wirkungsgrad: Wenn ein Server 300 W innen braucht und das Netzteil 80 % Wirkungsgrad hat, zieht er aus der Steckdose MEHR Strom: P_zu = 300 W / 0,80 = 375 W!',
            en: 'Watch efficiency: 300W internal load at 80% PSU efficiency draws 300 / 0.80 = 375W from the wall!',
          },
        ],
        formulaOrCommand: 'P = U · I  |  W(kWh) = (P_Watt / 1000) · Stunden  |  P_zu = P_ab / η',
      },
      {
        heading: { de: 'Schutzklassen I, II und III in der IT', en: 'Electrical Protection Classes I, II, III' },
        paragraphs: [
          {
            de: 'Schutzklasse I (Schutzerdung): Metallgehäuse (PC, Server-Rack) mit grün-gelbem Schutzleiter PE. Schutzklasse II (Schutzisolierung, Doppelquadrat): Kunststoff-Netzteil ohne PE (z. B. Laptop-Ladegerät). Schutzklasse III (Schutzkleinspannung ≤ 50 V AC / 120 V DC): z. B. USB-Geräte oder 12-V-Router.',
            en: 'Class I uses Protective Earth (PE); Class II uses double insulation; Class III uses Safety Extra-Low Voltage (SELV).',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK dazu fragt', en: 'What IHK Exams Test' },
      points: [
        { de: 'Maximal zulässige Leistung an einer 230-V-Steckdose mit 16-A-LS-Schalter: P = 230 V × 16 A = 3.680 W.', en: 'Max load on a standard 230V / 16A German circuit: 3,680 W.' },
        { de: 'Unterschied Scheinleistung (VA bei USV) vs. Wirkleistung (W): P(W) = S(VA) × cos(φ).', en: 'Apparent power (VA) vs. real power (W): W = VA × power factor.' },
      ],
    },
    interactiveLab: {
      type: 'electro_circuit',
      preset: 'power',
      prompt: {
        de: 'Stelle 230 V und 24 h/Tag ein (Server-Dauerbetrieb) und beobachte, wie stark sich Widerstand und Leistung auf die Jahresstromkosten auswirken.',
        en: 'Set 230V and 24h/day continuous server operation to see how load drives annual electricity costs.',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Bei 80 % Wirkungsgrad rechne ich 300 W × 0,80 = 240 W aus der Steckdose.“', en: '"At 80% efficiency, wall draw is 300 × 0.80 = 240 W."' },
        rightUnderstanding: { de: 'Falsch! Ein Netzteil kann keine Energie herbeizaubern — die Steckdose liefert IMMER MEHR als der PC verbraucht: 300 ÷ 0,80 = 375 W!', en: 'Wall draw is always HIGHER than internal load: 300 ÷ 0.80 = 375 W!' },
      },
    ],
    workedExample: {
      title: { de: 'Server mit 200 W Wirkleistung läuft 24/7 bei 0,35 €/kWh', en: '200W Server Running 24/7 at €0.35/kWh' },
      steps: [
        { de: 'Schritt 1: 200 W ÷ 1.000 = 0,2 kW.', en: '200 W ÷ 1,000 = 0.2 kW.' },
        { de: 'Schritt 2: 0,2 kW × 24 h × 365 Tage = 1.752 kWh/Jahr.', en: '0.2 kW × 8,760 h = 1,752 kWh/year.' },
        { de: 'Schritt 3: 1.752 kWh × 0,35 €/kWh = 613,20 €.', en: '1,752 × €0.35 = €613.20.' },
      ],
      result: { de: 'Der Server kostet exakt 613,20 € Strom pro Jahr.', en: 'Annual electricity cost is €613.20.' },
    },
    miniChecks: [
      {
        question: { de: 'Wofür ist ein FI-Schutzschalter (RCD, 30 mA) primär zuständig?', en: 'What is the primary purpose of a 30 mA RCD (FI breaker)?' },
        options: [{ de: 'Personenschutz vor gefährlichem Stromschlag', en: 'Protecting humans from lethal electric shock' }, { de: 'Erhöhung der WLAN-Reichweite', en: 'Boosting Wi-Fi range' }, { de: 'Spannungsstabilisierung bei Stromausfall', en: 'Battery backup during outages' }],
        correctIndex: 0,
        feedback: { de: 'Richtig! Der FI rettet Menschenleben, der LS-Schalter schützt die Kabel.', en: 'Correct! RCD protects people, MCB protects wiring.' },
      },
    ],
    nextAction: { label: { de: 'USV & Stromkosten im Rechen-Labor', en: 'Practice Power Math in Calc Lab' }, targetView: 'calc-lab' },
  },

  // 03: Zahlensysteme (Binär, Dezimal, Hex)
  {
    id: 'les_s0_binary_hex',
    order: 3,
    stage: 'einstieg',
    subject: 'it_mathe',
    moduleId: 'M1',
    examPart: 'AP1/AP2',
    taskKind: 'calculation',
    estimatedMinutes: 7,
    title: {
      de: 'Zahlensysteme ohne Angst: Binär (Dual), Dezimal & Hexadezimal',
      en: 'Number Systems Demystified: Binary, Decimal & Hexadecimal',
    },
    subtitle: {
      de: 'Warum Computer nur 0 und 1 kennen — und wie du jedes Byte in 5 Sekunden im Kopf umrechnest.',
      en: 'Why computers only know 0 and 1 — and how to convert any byte in 5 seconds.',
    },
    keyTakeaway: {
      de: 'Ein Byte hat 8 Bits mit den festen Werten 128 · 64 · 32 · 16 · 8 · 4 · 2 · 1. Vier Bits (Nibble) ergeben exakt EINE Hex-Ziffer (0–F)!',
      en: 'One byte has 8 bit weights (128..1). Four bits (a nibble) equal exactly ONE hex digit (0–F)!',
    },
    everydayAnalogy: {
      title: { de: '8 Lichtschalter mit Preisschildern', en: '8 Light Switches With Price Tags' },
      story: {
        de: 'Stell dir 8 Lichtschalter nebeneinander vor. Über jedem Schalter steht ein Wert: 128, 64, 32, 16, 8, 4, 2, 1. Ist ein Schalter AN (1), zählst du seinen Wert dazu. Ist er AUS (0), ignorierst du ihn. Das ist schon das ganze Geheimnis von Binärzahlen!',
        en: 'Imagine 8 light switches labeled 128 down to 1. Add the labels of every switch turned ON (1). That is all binary is!',
      },
      mapping: [
        { everyday: { de: 'Schalter AUS / AN', en: 'Switch OFF / ON' }, itConcept: { de: '1 Bit (0 oder 1)', en: '1 Bit (0 or 1)' } },
        { everyday: { de: '8 Schalter als Gruppe', en: 'Group of 8 switches' }, itConcept: { de: '1 Byte (Werte 0 bis 255)', en: '1 Byte (0 to 255)' } },
        { everyday: { de: 'Abkürzung für 4 Schalter', en: 'Shorthand for 4 switches' }, itConcept: { de: '1 Hex-Ziffer (0–9, A=10 … F=15)', en: '1 Hex digit (0–9, A=10 … F=15)' } },
      ],
    },
    glossary: [
      { term: 'Bit', simpleExplanation: { de: 'Kleinste Informationseinheit (Binary Digit): kennt nur 0 (kein Strom) oder 1 (Strom an).', en: 'Smallest data unit: 0 or 1.' } },
      { term: 'Byte', simpleExplanation: { de: 'Genau 8 Bits zusammen — kann 2^8 = 256 verschiedene Zustände (0 bis 255) darstellen.', en: '8 bits together representing 0–255.' } },
      { term: 'Hexadezimal (Basis 16)', simpleExplanation: { de: 'Kompaktschreibweise für Binär (z. B. bei MAC- & IPv6-Adressen): Nach 9 kommen A(10), B(11), C(12), D(13), E(14), F(15).', en: 'Base-16 shorthand used in MAC and IPv6 addresses.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Vom Binär- in den Hex-Code (Der 4er-Trick!)', en: 'Binary to Hex Using the 4-Bit Split Trick' },
        paragraphs: [
          {
            de: 'Teile eine 8-Bit-Zahl einfach in der Mitte in zwei 4er-Blöcke (Nibbles). Jeder 4er-Block hat die Stellenwerte 8 · 4 · 2 · 1 und liegt immer zwischen 0 und 15!',
            en: 'Split any 8-bit byte down the middle into two 4-bit nibbles (weights 8, 4, 2, 1).',
          },
          {
            de: 'Beispiel: 1100 1010 → Links: 8 + 4 = 12 = C. Rechts: 8 + 2 = 10 = A. Ergebnis: 0xCA! Kein mühsames Teilen durch 16 nötig!',
            en: 'Example: 1100 1010 → Left: 8+4=12 (C), Right: 8+2=10 (A) → 0xCA!',
          },
        ],
        formulaOrCommand: 'A=10 · B=11 · C=12 · D=13 · E=14 · F=15  |  1111 1111 = 255 = 0xFF',
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Warum das in der IHK-Prüfung Gold wert ist', en: 'Why This Unlocks IHK Exam Points' },
      points: [
        { de: 'Subnetzmasken wie 255.255.255.192 sind im Kern nur 1-Bits: 192 = 128 + 64 = 11000000.', en: 'Subnet masks like .192 are just 11000000 (128 + 64).' },
        { de: 'IPv6- und MAC-Adressen bestehen komplett aus Hex-Ziffern (1 Hex-Zeichen = 4 Bits).', en: 'IPv6 and MAC addresses use 4 bits per hex character.' },
      ],
    },
    interactiveLab: {
      type: 'binary_units',
      preset: 'bits',
      prompt: {
        de: 'Klicke die 8 Bit-Schalter an und baue die Zahl 192 (Subnetzmaske /26) sowie 0xFF (255) nach!',
        en: 'Flip the 8 bit switches to build 192 (/26 mask) and 0xFF (255)!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„1111 im Binärsystem ist 16.“', en: '"Binary 1111 equals 16."' },
        rightUnderstanding: { de: 'Achtung! 8 + 4 + 2 + 1 = 15 (F)! Es gibt zwar 16 Werte (0 bis 15), aber der größte Wert ist 15.', en: '8+4+2+1 = 15 (0xF). There are 16 states (0–15), max value is 15.' },
      },
    ],
    workedExample: {
      title: { de: 'Wandle 172 (aus 172.16.0.0) in Binär und Hex um', en: 'Convert 172 to Binary and Hex' },
      steps: [
        { de: 'Passt 128 in 172? Ja → 1 (Rest 44). Passt 64? Nein → 0. Passt 32? Ja → 1 (Rest 12).', en: '128 fits (1, rem 44); 64 no (0); 32 fits (1, rem 12).' },
        { de: 'Passt 16? Nein → 0. Passt 8? Ja → 1 (Rest 4). Passt 4? Ja → 1 (Rest 0). Rest 2 & 1 = 0.', en: '16 no (0); 8 yes (1, rem 4); 4 yes (1, rem 0); 2 & 1 are 0.' },
        { de: 'Binär: 1010 1100 → Links 10 (A), Rechts 12 (C) → 0xAC.', en: 'Binary: 1010 1100 → Hex: 0xAC.' },
      ],
      result: { de: '172 = 10101100₂ = 0xAC', en: '172 = 10101100₂ = 0xAC' },
    },
    miniChecks: [
      {
        question: { de: 'Welcher Dezimalzahl entspricht die Binärzahl 11000000?', en: 'What decimal value is binary 11000000?' },
        options: [{ de: '128', en: '128' }, { de: '192', en: '192' }, { de: '224', en: '224' }],
        correctIndex: 1,
        feedback: { de: 'Klasse! 128 + 64 = 192.', en: 'Great! 128 + 64 = 192.' },
      },
    ],
    nextAction: { label: { de: 'Im Rechen-Labor weiterüben', en: 'Practice in Calc Lab' }, targetView: 'calc-lab' },
  },

  // 04: Datenmengen & Übertragungsraten (existing ID preserved!)
  {
    id: 'les_m2_bandwidth_units',
    order: 4,
    stage: 'einstieg',
    subject: 'it_mathe',
    moduleId: 'M2',
    examPart: 'AP1',
    taskKind: 'calculation',
    estimatedMinutes: 7,
    title: {
      de: 'Datenmengen & Übertragungsraten: kB vs. KiB & Mbit/s vs. MB/s',
      en: 'Data Units & Transfer Speeds: kB vs. KiB & Mbps vs. MB/s',
    },
    subtitle: {
      de: 'Warum eine 1-TB-Festplatte in Windows nur 931 GiB anzeigt und 100 Mbit/s nur 12,5 MB/s sind.',
      en: 'Why a 1 TB drive shows 931 GiB in Windows and 100 Mbps downloads at 12.5 MB/s.',
    },
    keyTakeaway: {
      de: 'Kleines b = Bit, Großes B = Byte (× 8)! Dezimal (kB/MB/GB) rechnet mit 1.000 — Binär (KiB/MiB/GiB) rechnet mit 1.024!',
      en: 'Lowercase b = bit, uppercase B = Byte (×8). Decimal (kB/GB) uses 1,000; Binary (KiB/GiB) uses 1,024!',
    },
    everydayAnalogy: {
      title: { de: 'Eierkartons (Bytes) vs. einzelne Eier (Bits)', en: 'Egg Cartons (Bytes) vs. Single Eggs (Bits)' },
      story: {
        de: 'Internetanbieter werben gerne mit möglichst großen Zahlen — deshalb zählen sie einzelne „Eier“ (Megabit pro Sekunde). Dein Computer zeigt beim Download aber ganze „8er-Kartons“ (Megabyte pro Sekunde). Deshalb musst du die Internet-Zahl immer durch 8 teilen!',
        en: 'ISPs advertise individual bits (bigger numbers), while your OS shows 8-bit Bytes — so always divide Mbps by 8!',
      },
      mapping: [
        { everyday: { de: '1 einzelnes Ei', en: '1 single egg' }, itConcept: { de: '1 Bit (b)', en: '1 bit (b)' } },
        { everyday: { de: '1 voller 8er-Karton', en: '1 carton of 8' }, itConcept: { de: '1 Byte (B) = 8 Bit', en: '1 Byte (B) = 8 bits' } },
        { everyday: { de: 'Hersteller-Rechnung (1000)', en: 'Manufacturer math (1000)' }, itConcept: { de: 'SI-Präfix: kB, MB, GB, TB', en: 'SI prefix: kB, MB, GB, TB' } },
      ],
    },
    glossary: [
      { term: 'SI-Präfix (Dezimal)', simpleExplanation: { de: '1 kB = 1.000 B, 1 MB = 1.000 kB, 1 GB = 1.000 MB. Wird auf Festplatten-Verpackungen und bei Netzwerkleitungen genutzt.', en: 'Base-1000 prefixes used on drive labels and network speeds.' } },
      { term: 'IEC-Präfix (Binär)', simpleExplanation: { de: '1 KiB = 1.024 B, 1 MiB = 1.024 KiB, 1 GiB = 1.024 MiB. Das kleine „i“ steht für „binary“!', en: 'Base-1024 prefixes (the "i" means binary).' } },
    ],
    readingSections: [
      {
        heading: { de: 'Der sichere 3-Schritt für jede IHK-Download-Aufgabe', en: '3-Step Method for Every IHK Transfer Calculation' },
        paragraphs: [
          {
            de: '1) Dateigröße konsequent in Bit umrechnen (z. B. 4 GiB × 1024³ × 8). 2) Leitungskapazität in Bit/s umrechnen (100 Mbit/s = 100 × 1000² Bit/s — Netzwerke rechnen IMMER dezimal mit 1.000!). 3) Zeit = Dateigröße (Bit) ÷ Rate (Bit/s).',
            en: 'Convert file size to bits, convert network speed to bits/s (networks always use base 1000!), then divide.',
          },
        ],
        formulaOrCommand: 'Zeit (s) = Datenmenge (Bit) / Datenrate (Bit/s)   |   1 Byte = 8 Bit',
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK dazu fragt', en: 'What IHK Exams Test' },
      points: [
        { de: 'Präzise Unterscheidung zwischen GB (10^9) und GiB (2^30) in AP1-Aufgaben — Rundungsfehler vermeiden!', en: 'Strict distinction between GB (10^9) and GiB (2^30) in AP1 calculations.' },
        { de: 'Berücksichtigung von Protokoll-Overhead (z. B. nutzbare Netto-Rate = 80 % der Brutto-Leitung).', en: 'Factoring in protocol overhead (e.g., 80% net throughput).' },
      ],
    },
    interactiveLab: {
      type: 'binary_units',
      preset: 'units',
      prompt: {
        de: 'Verschiebe Dateigröße (GiB) und Bandbreite (Mbit/s) und vergleiche sofort GiB mit GB sowie die echte Downloadzeit!',
        en: 'Slide file size (GiB) and bandwidth (Mbps) to see exact GB conversion and download time!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„100 Mbit/s teilen durch 1024 statt 1000.“', en: '"Divide 100 Mbps by 1024."' },
        rightUnderstanding: { de: 'Übertragungsraten (bit/s, Mbit/s, Gbit/s) nutzen IMMER den Faktor 1.000, niemals 1.024!', en: 'Transfer rates (bps, Mbps, Gbps) ALWAYS use 1,000 — never 1,024!' },
      },
    ],
    workedExample: {
      title: { de: 'Wie lange dauert ein 500-MB-Backup (dezimal) über 100 Mbit/s?', en: '500 MB (Decimal) Backup Over 100 Mbps' },
      steps: [
        { de: '500 MB × 8 Bit/Byte = 4.000 Mbit.', en: '500 MB × 8 = 4,000 Mbit.' },
        { de: '4.000 Mbit ÷ 100 Mbit/s = 40 Sekunden.', en: '4,000 Mbit ÷ 100 Mbit/s = 40 seconds.' },
      ],
      result: { de: 'Der Transfer dauert exakt 40 Sekunden.', en: 'The transfer takes exactly 40 seconds.' },
    },
    miniChecks: [
      {
        question: { de: 'Wie viele Megabyte pro Sekunde (MB/s) leistet eine 1-Gbit/s-Ethernet-Leitung maximal theoretisch?', en: 'What is the theoretical max MB/s of a 1 Gbps Ethernet link?' },
        options: [{ de: '100 MB/s', en: '100 MB/s' }, { de: '125 MB/s', en: '125 MB/s' }, { de: '1.000 MB/s', en: '1,000 MB/s' }],
        correctIndex: 1,
        feedback: { de: 'Exakt! 1.000 Mbit/s ÷ 8 = 125 MB/s.', en: 'Exact! 1,000 Mbps ÷ 8 = 125 MB/s.' },
      },
    ],
    nextAction: { label: { de: 'Rechen-Quiz (M2) starten', en: 'Launch Math Quiz' }, targetView: 'calc-lab' },
  },

  // 05: Microsoft Word
  {
    id: 'les_s0_office_word',
    order: 5,
    stage: 'einstieg',
    subject: 'word',
    moduleId: 'M8',
    examPart: 'AP1/AP2',
    taskKind: 'theory',
    estimatedMinutes: 8,
    title: {
      de: 'Microsoft Word Profi: Formatvorlagen, Inhaltsverzeichnis & IHK-Doku',
      en: 'Microsoft Word Pro: Styles, Automatic TOC & IHK Documentation',
    },
    subtitle: {
      de: 'Nie wieder verrutschte Seiten! So formatierst du saubere Geschäftsbriefe, Serienbriefe und deine 15-Seiten-IHK-Projektdokumentation.',
      en: 'Never fight broken layouts again — master Styles, Section Breaks, Mail Merge, and IHK project docs.',
    },
    keyTakeaway: {
      de: 'Niemals Überschriften von Hand fett machen oder 10× Enter für eine neue Seite drücken — Formatvorlagen + Abschnittswechsel sparen Stunden!',
      en: 'Always use Heading Styles and Page/Section Breaks — never manual bolding or repeated Enter keys!',
    },
    everydayAnalogy: {
      title: { de: 'Formatvorlagen wie ein Kleiderbügel-System statt einzeln nähen', en: 'Styles Like Uniform Templates' },
      story: {
        de: 'Wenn du 30 Überschriften einzeln größer und blau machst, musst du bei jeder Änderung alle 30 neu anfassen. Mit einer Formatvorlage („Überschrift 1“) änderst du sie EINMAL — und das ganze 20-Seiten-Dokument plus Inhaltsverzeichnis aktualisiert sich in 1 Sekunde!',
        en: 'Instead of styling 30 headings by hand, Heading Styles update the entire document and Table of Contents in one click.',
      },
      mapping: [
        { everyday: { de: 'Kapitel-Etiketten', en: 'Chapter labels' }, itConcept: { de: 'Formatvorlagen (Überschrift 1–3)', en: 'Heading Styles 1–3' } },
        { everyday: { de: 'Trennwand zwischen zwei Räumen', en: 'Wall between two rooms' }, itConcept: { de: 'Abschnittswechsel (Nächste Seite)', en: 'Section Break (Next Page)' } },
        { everyday: { de: '1 Brief an 500 Kunden automatisch', en: '1 letter to 500 customers' }, itConcept: { de: 'Serienbrief (Word + Excel-Datenquelle)', en: 'Mail Merge (Word + Excel)' } },
      ],
    },
    glossary: [
      { term: 'Formatvorlage', simpleExplanation: { de: 'Gespeichertes Design-Profil (Schriftart, Größe, Abstand) für Text oder Überschriften — Pflicht für ein automatisches Inhaltsverzeichnis.', en: 'Reusable formatting profile required for automatic TOCs.' } },
      { term: 'Abschnittswechsel', simpleExplanation: { de: 'Trennt ein Dokument in unabhängige Zonen — nur so kannst du z. B. das Deckblatt ohne Seitenzahl lassen und ab Seite 3 mit „1“ starten!', en: 'Splits a document so headers/footers/orientation can differ per section.' } },
      { term: 'Steuerzeichen (¶)', simpleExplanation: { de: 'Das Absatz-Symbol oben in Word macht unsichtbare Leerzeichen, Tabulatoren und Seitenumbrüche sichtbar — der Röntgenblick jedes Word-Profis!', en: 'Formatting marks button showing hidden spaces, tabs, and breaks.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die 5 goldenen Word-Regeln für Schule, Beruf & IHK-Projektdoku', en: '5 Golden Word Rules for Professional Docs' },
        paragraphs: [
          {
            de: '1. Schalte beim Schreiben immer die Steuerzeichen (¶) ein — so siehst du sofort doppelte Leerzeichen oder kaputte Umbrüche. 2. Vergib für jedes Kapitel die Formatvorlagen „Überschrift 1“, „Überschrift 2“ und „Überschrift 3“.',
            en: 'Enable formatting marks (¶) and apply Heading 1–3 consistently to every chapter.',
          },
          {
            de: '3. Füge das Inhaltsverzeichnis über „Referenzen → Inhaltsverzeichnis“ automatisch ein (vor dem PDF-Export mit F9 aktualisieren!). 4. Nutze für Bilder „Beschriftung einfügen“ → automatisches Abbildungsverzeichnis! 5. Für eine neue Seite drücke Strg + Enter (Seitenumbruch), für wechselnde Kopf-/Fußzeilen „Layout → Umbrüche → Abschnittswechsel (Nächste Seite)“ und deaktiviere „Mit vorheriger verknüpfen“.',
            en: 'Insert automatic TOC and Figure Captions; use Ctrl+Enter for page breaks and Section Breaks (unlink from previous) for independent page numbering.',
          },
        ],
        formulaOrCommand: 'Strg + Enter = Seitenumbruch  |  Strg + Shift + * = Steuerzeichen (¶)  |  F9 = Felder/TOC aktualisieren',
      },
      {
        heading: { de: 'Serienbrief & DIN 5008 im Büroalltag', en: 'Mail Merge & Business Letters' },
        paragraphs: [
          {
            de: 'Beim Serienbrief verbindest du ein Word-Hauptdokument mit einer Excel-Adressliste (Sendungen → Empfänger auswählen). Über Seriendruckfelder wie «Vorname» «Nachname» und Regel-Blöcke („Wenn Geschlecht = w, dann Sehr geehrte Frau…“) entstehen hunderte fehlerfreie Briefe in Sekunden.',
            en: 'Mail Merge binds a Word template to an Excel table using merge fields and conditional greetings.',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK-Prüfer an deiner Word-Projektdoku lieben', en: 'What IHK Examiners Reward in Word Docs' },
      points: [
        { de: 'Saubere Trennung: Deckblatt (keine Seitenzahl), Verzeichnisse (römisch I, II), Hauptteil (arabisch 1–15), Anhang.', en: 'Clean numbering: cover unnumbered, front matter Roman, body Arabic 1–15.' },
        { de: 'Einheitliche Schrift (z. B. 11 pt Calibri/Arial, 1,15–1,5 Zeilenabstand), Blocksatz mit aktivierter Silbentrennung, Export als PDF/A.', en: 'Consistent typography, justified text with hyphenation, exported as PDF.' },
      ],
    },
    interactiveLab: {
      type: 'office_inspector',
      preset: 'word',
      prompt: {
        de: 'Vergleiche im Vorher/Nachher-Inspektor eine unsaubere Word-Seite mit einer IHK-Note-1-Projektdokumentation!',
        en: 'Compare a messy Word page against an IHK Grade-1 documentation layout!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Ich tippe das Inhaltsverzeichnis kurz am Ende mit Punkten selber ab.“', en: '"I will just type the Table of Contents manually at the end."' },
        rightUnderstanding: { de: 'Katastrophe bei jeder kleinen Änderung! Automatisches Inhaltsverzeichnis + F9 stimmt garantiert auf die Seite genau.', en: 'Manual TOCs drift immediately — use Heading Styles + automatic TOC.' },
      },
    ],
    workedExample: {
      title: { de: 'Deckblatt ohne Seitenzahl, Hauptteil ab Seite 1 nummerieren', en: 'Unnumbered Cover Page, Body Starting at Page 1' },
      steps: [
        { de: '1. Am Ende des Deckblatts: Layout → Umbrüche → Abschnittswechsel (Nächste Seite).', en: 'Insert Section Break (Next Page) at the end of the cover page.' },
        { de: '2. Doppelklick in die Fußzeile von Seite 2 → „Mit vorheriger verknüpfen“ AUSSCHALTEN.', en: 'Open footer on page 2 and disable "Link to Previous".' },
        { de: '3. Seitenzahl einfügen → „Seitenzahlen formatieren → Beginnen bei: 1“.', en: 'Insert page number → Format → Start at 1.' },
      ],
      result: { de: 'Deckblatt bleibt sauber leer, der Hauptteil startet professionell bei Seite 1!', en: 'Cover stays clean while body begins cleanly at page 1!' },
    },
    miniChecks: [
      {
        question: { de: 'Welche Funktion in Word brauchst du zwingend, damit ab Seite 3 andere Kopf-/Fußzeilen gelten als auf dem Deckblatt?', en: 'Which Word feature is required to have different headers/footers starting on page 3?' },
        options: [{ de: 'Mehrmals Enter drücken', en: 'Pressing Enter repeatedly' }, { de: 'Abschnittswechsel (Nächste Seite)', en: 'Section Break (Next Page)' }, { de: 'Tabulator-Taste', en: 'Tab key' }],
        correctIndex: 1,
        feedback: { de: 'Richtig! Nur der Abschnittswechsel trennt Kopf- und Fußzeilen sauber voneinander.', en: 'Correct! Section Breaks isolate headers and footers.' },
      },
    ],
    nextAction: { label: { de: 'Im IHK-Prüfungssimulator testen', en: 'Test in IHK Exam Simulator' }, targetView: 'game-exam-simulator' },
  },

  // 06: Microsoft Excel Grundlagen & Logik
  {
    id: 'les_s0_office_excel_basics',
    order: 6,
    stage: 'einstieg',
    subject: 'excel',
    moduleId: 'M8',
    examPart: 'AP1',
    taskKind: 'calculation',
    estimatedMinutes: 9,
    title: {
      de: 'Microsoft Excel Basis: Zellen, $A$1-Fixierung, SUMME & WENN',
      en: 'Microsoft Excel Basics: Cells, $A$1 Locking, SUM & IF Logic',
    },
    subtitle: {
      de: 'Das Schweizer Taschenmesser im IT-Büro: Nie wieder #WERT!-Fehler beim Runterziehen von Formeln.',
      en: 'Master relative vs. absolute references ($A$1), SUM, AVERAGE, and IF conditions without formula errors.',
    },
    keyTakeaway: {
      de: 'Jede Excel-Formel startet mit = ! Das $-Zeichen (Taste F4) nagelt Spalte und/oder Zeile fest, damit sie beim Kopieren nicht verrutscht.',
      en: 'Every Excel formula starts with = ! Dollar signs ($B$1, press F4) lock cells when autofilling.',
    },
    everydayAnalogy: {
      title: { de: 'Relative vs. absolute Bezüge wie Wegbeschreibung vs. feste Adresse', en: 'Relative vs. Absolute References Like Directions vs. Street Address' },
      story: {
        de: 'Ein relativer Bezug (B2) sagt: „Nimm die Zelle zwei links von mir.“ Ziehst du die Formel eine Zeile runter, wandert er mit zu B3. Ein absoluter Bezug ($B$1) sagt: „Nimm IMMER das MwSt-Feld ganz oben in B1 — egal wo ich stehe!“',
        en: 'Relative (B2) means "two cells left of me" and moves when dragged. Absolute ($B$1) is a fixed street address that never shifts.',
      },
      mapping: [
        { everyday: { de: '„Der Nachbar links neben mir“', en: '"Neighbor to my left"' }, itConcept: { de: 'Relativer Bezug (B2)', en: 'Relative Reference (B2)' } },
        { everyday: { de: '„Immer Hauptstraße 1“', en: '"Always 1 Main St"' }, itConcept: { de: 'Absoluter Bezug ($B$1 via F4)', en: 'Absolute Reference ($B$1 via F4)' } },
        { everyday: { de: 'Türsteher mit Ja/Nein-Regel', en: 'Bouncer with Yes/No rule' }, itConcept: { de: '=WENN(Bedingung; Dann; Sonst)', en: '=IF(Condition; True; False)' } },
      ],
    },
    glossary: [
      { term: 'Zellbereich (D2:D5)', simpleExplanation: { de: 'Der Doppelpunkt bedeutet „von … bis …“ (alle Zellen D2, D3, D4, D5). Ein Semikolon (;) bedeutet „und“ (nur diese einzelnen Zellen).', en: 'Colon (:) means continuous range; semicolon (;) separates arguments.' } },
      { term: 'F4-Taste', simpleExplanation: { de: 'Setzt in der Bearbeitungsleiste automatisch $-Zeichen: B1 → $B$1 → B$1 → $B1.', en: 'Cycles through absolute and mixed cell reference locks.' } },
      { term: 'WENN-Funktion', simpleExplanation: { de: 'Aufbau: =WENN(Prüfung; Wert_wenn_wahr; Wert_wenn_falsch). Text-Ausgaben immer in Anführungszeichen "Rabatt"!', en: 'Structure: =IF(test; value_if_true; value_if_false).' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die 5 wichtigsten Grundfunktionen für Schule & Ausbildung', en: '5 Core Excel Functions You Need Daily' },
        paragraphs: [
          {
            de: 'Mit SUMME(Bereich), MITTELWERT(Bereich), MIN(Bereich), MAX(Bereich) und ANZAHL(Bereich) wertest du jede Angebots- oder Messwertliste in Sekunden aus. Textzellen werden dabei automatisch ignoriert.',
            en: 'SUM, AVERAGE, MIN, MAX, and COUNT handle 80% of everyday spreadsheet reporting cleanly.',
          },
          {
            de: 'Mit WENN + UND/ODER baust du echte Entscheidungslogik: =WENN(UND(D2>=500; B2>=2); "Rabatt"; "Standard"). Merke: In deutschen Excel-Versionen trennt das Semikolon (;) die Parameter!',
            en: 'Combine IF with AND/OR for multi-condition rules. German Excel uses semicolons (;) as parameter separators.',
          },
        ],
        formulaOrCommand: '=SUMME(D2:D5)  |  =WENN(D2>=500; "5% Rabatt"; "Standard")  |  =D2*(1+$B$1)',
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was in Umschulungs-Tests & IHK-BWL-Tabellen drankommt', en: 'What Retraining & IHK Exams Ask' },
      points: [
        { de: 'Warum eine kopierte Formel falsche Ergebnisse liefert (fehlendes $ bei MwSt- oder Stundensatz-Zelle!).', en: 'Diagnosing broken copied formulas caused by missing $ locks.' },
        { de: 'Korrekte Schreibweise von verschachtelten WENN-Formeln für Rabattstaffeln (z. B. ab 500 € = 3 %, ab 2.000 € = 7 %).', en: 'Writing tiered discount logic with nested IF formulas.' },
      ],
    },
    interactiveLab: {
      type: 'excel_sandbox',
      preset: 'abs_good',
      prompt: {
        de: 'Teste in der Live-Excel-Sandbox SUMME, WENN und den direkten Unterschied zwischen $B$1 (richtig!) und B2 ohne $ (kaputt!) — und drehe am MwSt-Regler!',
        en: 'Test SUM, IF, and $B$1 vs. unlocked references in the live spreadsheet sandbox!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Texte in der WENN-Formel schreibe ich einfach ohne Anführungszeichen.“', en: '"I can write text outputs inside IF without quotes."' },
        rightUnderstanding: { de: 'Ohne Anführungszeichen sucht Excel nach einem Zellnamen und wirft #NAME?! Immer "Text" schreiben!', en: 'Unquoted text causes #NAME? error — always wrap text in quotes!' },
      },
    ],
    workedExample: {
      title: { de: 'Bruttopreis mit festem MwSt-Satz in Zelle B1 berechnen', en: 'Calculate Gross Price Using Fixed VAT in B1' },
      steps: [
        { de: 'Nettopreis steht in D2 (2.850 €), MwSt-Satz (19 %) steht oben in B1.', en: 'Net price is in D2 (€2,850), VAT (19%) is in B1.' },
        { de: 'Formel in E2: =D2 * (1 + $B$1).', en: 'Formula in E2: =D2 * (1 + $B$1).' },
        { de: 'Nach unten ziehen auf E3 → wird automatisch zu =D3 * (1 + $B$1) — perfekt!', en: 'Autofill down to E3 → automatically becomes =D3 * (1 + $B$1)!' },
      ],
      result: { de: 'E2 = 3.391,50 € — fehlerfrei kopierbar für 1.000 Zeilen!', en: 'E2 = €3,391.50 — scales cleanly to 1,000 rows!' },
    },
    miniChecks: [
      {
        question: { de: 'Was bewirkt das $-Zeichen in der Formel =D2 * $B$1?', en: 'What does $B$1 do inside =D2 * $B$1?' },
        options: [{ de: 'Es wandelt Euro in US-Dollar um', en: 'Converts Euros to USD' }, { de: 'Es fixiert Spalte B und Zeile 1 beim Kopieren der Formel', en: 'Locks column B and row 1 when copying the formula' }, { de: 'Es rundet die Zahl auf ganze Euro', en: 'Rounds to whole Euros' }],
        correctIndex: 1,
        feedback: { de: 'Genau! $ hat in Excel nichts mit Währung zu tun — es fixiert den Zellbezug!', en: 'Spot on! $ locks the cell reference.' },
      },
    ],
    nextAction: { label: { de: 'Weiter zu Excel SVERWEIS', en: 'Continue to Calc Lab' }, targetView: 'calc-lab' },
  },

  // 07: Microsoft Excel Datenanalyse (SVERWEIS/XVERWEIS, SUMMEWENN, Pivot)
  {
    id: 'les_s0_office_excel_data',
    order: 7,
    stage: 'einstieg',
    subject: 'excel',
    moduleId: 'M8',
    examPart: 'AP1/AP2',
    taskKind: 'calculation',
    estimatedMinutes: 8,
    title: {
      de: 'Microsoft Excel Profi: SVERWEIS, XVERWEIS, SUMMEWENN & Pivot-Logik',
      en: 'Microsoft Excel Pro: VLOOKUP, XLOOKUP, SUMIF & Pivot Logic',
    },
    subtitle: {
      de: 'Aus tausenden Zeilen Ticket- oder Lagerdaten in Sekunden die richtigen Kennzahlen ziehen.',
      en: 'Extract exact lookups and KPI summaries from huge inventory or ticket sheets.',
    },
    keyTakeaway: {
      de: 'SVERWEIS(Suchwert; Tabelle; Spaltenindex; FALSCH) — der 4. Parameter FALSCH (0) ist Pflicht für exakte Treffer!',
      en: 'VLOOKUP(lookup_value; table; col_index; FALSE) — always pass FALSE for exact matches!',
    },
    everydayAnalogy: {
      title: { de: 'SVERWEIS wie die Speisekarte im Restaurant', en: 'VLOOKUP Like Reading a Restaurant Menu' },
      story: {
        de: 'Du suchst auf der Speisekarte links das Gericht „Pizza Margherita“ (Suchkriterium), fährst mit dem Finger in derselben Zeile nach rechts in die 3. Spalte (Spaltenindex) und liest dort den Preis ab!',
        en: 'You scan down the left column for "Pizza Margherita", slide right to column 3, and read the price!',
      },
      mapping: [
        { everyday: { de: 'Name des Gerichts', en: 'Dish name' }, itConcept: { de: 'Suchkriterium (z. B. Artikelnummer)', en: 'Lookup value' } },
        { everyday: { de: 'Die gesamte Speisekarte', en: 'Entire menu' }, itConcept: { de: 'Matrix ($A$2:$D$50)', en: 'Table array ($A$2:$D$50)' } },
        { everyday: { de: '3. Spalte (Preis)', en: '3rd column (Price)' }, itConcept: { de: 'Spaltenindex = 3', en: 'Column index = 3' } },
      ],
    },
    glossary: [
      { term: 'SVERWEIS (VLOOKUP)', simpleExplanation: { de: 'Senkrechter Verweis: Sucht einen Wert in der 1. Spalte einer Tabelle und liefert einen Wert aus einer Spalte rechts davon.', en: 'Vertical lookup searching the first column and returning a column to its right.' } },
      { term: 'XVERWEIS (XLOOKUP)', simpleExplanation: { de: 'Der moderne Nachfolger von SVERWEIS: Kann auch nach LINKS suchen, braucht kein Spaltenzählen und erlaubt eigenen Fehlertext!', en: 'Modern successor supporting left lookups and custom not-found fallback.' } },
      { term: 'Pivot-Tabelle', simpleExplanation: { de: 'Interaktive Auswertungstabelle per Drag & Drop — gruppiert z. B. 5.000 Support-Tickets sofort nach Abteilung und Monat ohne Formeln!', en: 'Drag-and-drop summary table grouping thousands of rows without formulas.' } },
    ],
    readingSections: [
      {
        heading: { de: 'SVERWEIS vs. SUMMEWENN & ZÄHLENWENN', en: 'VLOOKUP vs. SUMIF & COUNTIF' },
        paragraphs: [
          {
            de: 'Willst du EINEN konkreten Preis zu einer Artikelnummer nachschlagen → SVERWEIS oder XVERWEIS. Willst du alle Umsätze oder Tickets einer bestimmten Kategorie addieren/zählen → SUMMEWENN(Bereich; Kriterium; Summenbereich) bzw. ZÄHLENWENN(Bereich; Kriterium).',
            en: 'Use VLOOKUP/XLOOKUP to fetch a single matching record; use SUMIF/COUNTIF to aggregate matching rows.',
          },
          {
            de: 'Profi-Tipp: Formatiere Datenlisten mit Strg + T als „Intelligente Tabelle“. Dann wachsen Formeln und Diagramme automatisch mit, sobald unten neue Zeilen dazukommen!',
            en: 'Format data ranges as Tables (Ctrl+T) so formulas and charts expand automatically.',
          },
        ],
        formulaOrCommand: '=SVERWEIS("24-Port Switch"; $A$2:$D$5; 4; FALSCH)  |  =ZÄHLENWENN(C2:C99; "Offen")',
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Typische Aufgaben in Umschulungs-Prüfungen', en: 'Common Retraining & Exam Tasks' },
      points: [
        { de: 'Warum SVERWEIS #NV liefert: Suchwert steht nicht in Spalte 1 der Matrix oder hat versteckte Leerzeichen.', en: 'Why #N/A happens: missing key, wrong first column, or trailing spaces.' },
        { de: 'Warum der 4. Parameter bei SVERWEIS auf FALSCH stehen muss (bei WAHR sucht Excel nur ungefähr nach aufsteigend sortierten Bereichen!).', en: 'Why the 4th parameter must be FALSE for exact ID/name matching.' },
      ],
    },
    interactiveLab: {
      type: 'excel_sandbox',
      preset: 'vlookup',
      prompt: {
        de: 'Wähle in der Excel-Sandbox „SVERWEIS“ aus und verfolge, wie Excel Zeile 3 („24-Port Switch“) findet und Spalte 4 (420 €) zurückgibt!',
        en: 'Select VLOOKUP in the sandbox to watch Excel locate row 3 and return column 4!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Den 4. Parameter bei SVERWEIS lasse ich einfach weg.“', en: '"I can omit the 4th argument of VLOOKUP."' },
        rightUnderstanding: { de: 'Sehr gefährlich! Standard ist WAHR (ungefähre Suche) — das liefert bei Artikelnummern völlig falsche Treffer! Immer FALSCH schreiben.', en: 'Default is TRUE (approximate match), which silently returns wrong items! Always pass FALSE.' },
      },
    ],
    workedExample: {
      title: { de: 'Offene P1-Tickets zählen mit ZÄHLENWENN', en: 'Counting Open P1 Tickets With COUNTIF' },
      steps: [
        { de: 'In Spalte C (C2:C100) steht der Ticket-Status ("Offen" / "Gelöst").', en: 'Column C (C2:C100) stores ticket status.' },
        { de: 'Formel: =ZÄHLENWENN(C2:C100; "Offen").', en: 'Formula: =COUNTIF(C2:C100, "Open").' },
      ],
      result: { de: 'Liefert sofort die exakte Anzahl offener Tickets.', en: 'Instantly returns the exact count of open tickets.' },
    },
    miniChecks: [
      {
        question: { de: 'Welcher Wert muss im 4. Parameter von SVERWEIS stehen, wenn eine Artikelnummer EXAKT gefunden werden soll?', en: 'What 4th parameter does VLOOKUP need for an EXACT match?' },
        options: [{ de: 'WAHR (1)', en: 'TRUE (1)' }, { de: 'FALSCH (0)', en: 'FALSE (0)' }, { de: 'EXAKT', en: 'EXACT' }],
        correctIndex: 1,
        feedback: { de: 'Perfekt! FALSCH (oder 0) erzwingt eine 100 % exakte Übereinstimmung.', en: 'Correct! FALSE (or 0) enforces exact match.' },
      },
    ],
    nextAction: { label: { de: 'Datenbank- & Excel-Fragen im Quiz üben', en: 'Practice Data Questions in Quiz' }, targetView: 'game-rapid-quiz' },
  },

  // 08: Microsoft PowerPoint
  {
    id: 'les_s0_office_powerpoint',
    order: 8,
    stage: 'einstieg',
    subject: 'powerpoint',
    moduleId: 'M8',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 7,
    title: {
      de: 'Microsoft PowerPoint: Folienmaster, 6×6-Regel & 15-Min-IHK-Vortrag',
      en: 'Microsoft PowerPoint: Slide Master, 6×6 Rule & 15-Min IHK Talk',
    },
    subtitle: {
      de: 'Warum Folien kein Teleprompter sind — und wie du Prüfer in 15 Minuten souverän überzeugst.',
      en: 'Why slides are visual anchors, not scripts — build high-impact slides for your 15-minute IHK defense.',
    },
    keyTakeaway: {
      de: 'Die 6×6-Regel: Max. 6 Stichpunkte à max. 6 Wörter pro Folie, Schrift ≥ 18 pt, einheitliches Design über den Folienmaster!',
      en: '6×6 Rule: max 6 bullets of max 6 words, font ≥ 18pt, unified design via Slide Master!',
    },
    everydayAnalogy: {
      title: { de: 'Folien wie Plakate an der Autobahn statt ein Taschenbuch', en: 'Slides Like Highway Billboards, Not Paperback Novels' },
      story: {
        de: 'An einem Autobahn-Plakat fährst du in 3 Sekunden vorbei — wenn dort 200 Wörter stehen, liest es niemand. Genau so schauen IHK-Prüfer auf deine Folie: Eine klare Kernaussage, 3–5 kurze Stichworte oder ein Diagramm — den Rest erzählst DU frei!',
        en: 'Drivers have 3 seconds to read a billboard. Examiners glance at your slide for key points while listening to YOU.',
      },
      mapping: [
        { everyday: { de: 'Einheitliches Firmen-Briefpapier', en: 'Unified company letterhead' }, itConcept: { de: 'Folienmaster (Ansicht → Folienmaster)', en: 'Slide Master' } },
        { everyday: { de: 'Autobahn-Plakat (3-Sekunden-Test)', en: '3-second billboard test' }, itConcept: { de: '6×6-Regel & mindestens 18 pt Schrift', en: '6×6 rule & ≥18pt font' } },
        { everyday: { de: 'Spickzettel nur auf deinem Laptop', en: 'Private cue cards' }, itConcept: { de: 'Referentenansicht (Notizen)', en: 'Presenter View (Notes)' } },
      ],
    },
    glossary: [
      { term: 'Folienmaster', simpleExplanation: { de: 'Die zentrale Design-Vorlage: Logo, Schriftart, Farben und Foliennummer werden EINMAL eingestellt und gelten für alle Folien.', en: 'Central design blueprint controlling logo, fonts, and page numbers.' } },
      { term: '6×6-Regel', simpleExplanation: { de: 'Faustregel gegen Textwände: Höchstens 6 Zeilen mit höchstens 6 Wörtern pro Folie — keine ausformulierten Sätze!', en: 'Anti-clutter guideline: max 6 bullets, max 6 words each.' } },
      { term: 'Referentenansicht', simpleExplanation: { de: 'Der Beamer zeigt dem Publikum nur die saubere Folie, während dein Laptop dir Uhrzeit, nächste Folie und Stichwort-Notizen anzeigt.', en: 'Shows clean slides on projector while giving you timer and notes privately.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die ideale Struktur für deine 15-Minuten-IHK-Präsentation', en: 'Ideal Structure for a 15-Minute IHK Presentation' },
        paragraphs: [
          {
            de: 'Plane ca. 10 bis 12 Folien (ca. 1–1,5 Minuten pro Folie): 1) Titelfolie & Vorstellung (1 Min.), 2) Betrieb & Ausgangslage / Ist-Problem (2 Min.), 3) Ziel & Soll-Konzept (2 Min.), 4) Alternativenvergleich & Nutzwertanalyse (3 Min.), 5) Wirtschaftlichkeit / Kosten (2 Min.), 6) Technische Umsetzung & Architektur-Schaubild (3 Min.), 7) Test, Fazit & Ausblick (2 Min.).',
            en: 'Aim for 10–12 slides covering Intro, Current State, Target, Alternatives/Scoring, ROI, Technical Architecture, and Testing/Conclusion.',
          },
          {
            de: 'Wichtig für visuelle Ruhe: Nutze maximal 2–3 Farben, verzichte auf wilde Dreh-Animationen und formuliere Überschriften als Aussage („OPNsense spart 3.200 €/Jahr“ statt nur „Ergebnis“).',
            en: 'Stick to 2–3 colors, skip distracting spinning animations, and write takeaway headlines.',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Prüfer-Geheimtipps für volle Punktzahl', en: 'Examiner Secrets for Top Marks' },
      points: [
        { de: 'Immer die Zielgruppe benennen (z. B. „Ich präsentiere vor der Geschäftsführung / IT-Leitung“).', en: 'Always state your target audience at the beginning.' },
        { de: 'PDF-Backup auf USB-Stick mitnehmen, falls PowerPoint auf dem IHK-Rechner Schriftarten verschiebt!', en: 'Always bring a PDF backup in case fonts shift on the exam PC!' },
      ],
    },
    interactiveLab: {
      type: 'office_inspector',
      preset: 'ppt',
      prompt: {
        de: 'Schalte im Inspektor zwischen „PowerPoint (15 Min.) · Note 5“ und „IHK-Bestnote (Note 1)“ hin und her und achte auf die Textmenge und Überschrift!',
        en: 'Toggle between the poor slide and the Grade-1 IHK slide in the inspector!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Ich schreibe meinen ganzen Vortragstext auf die Folien, damit ich nichts vergesse.“', en: '"I will paste my full speech onto the slides so I never forget anything."' },
        rightUnderstanding: { de: 'Das kostet massiv Punkte! Wenn die Prüfer lesen, hören sie dir nicht zu. Stichworte gehören in die Referentennotizen oder auf Moderationskarten!', en: 'Text walls kill your score — keep slides crisp and put cues in Presenter Notes.' },
      },
    ],
    workedExample: {
      title: { de: 'Textwand in 30 Sekunden auf Note-1-Folie kürzen', en: 'Turning a Text Wall Into a Grade-1 Slide' },
      steps: [
        { de: 'Alt: „Nach dem Vergleich von drei Firewalls haben wir uns für OPNsense entschieden, weil es keine Lizenzgebühren kostet und in unter einer Sekunde umschaltet.“', en: 'Old: Long 30-word sentence pasted on the slide.' },
        { de: 'Neu (Überschrift): „Entscheidung: OPNsense HA siegt mit 8,4/10 Punkten“.', en: 'New headline: "Decision: OPNsense HA wins (8.4/10 pts)".' },
        { de: 'Neu (3 Bullets): • 0 € Lizenzkosten · • Failover < 1 Sek. · • 100 % DSGVO-konform.', en: 'New bullets: 3 short high-contrast facts.' },
      ],
      result: { de: 'In 3 Sekunden erfassbar — volle Aufmerksamkeit für deinen freien Vortrag!', en: 'Readable in 3 seconds — keeps focus on your spoken presentation!' },
    },
    miniChecks: [
      {
        question: { de: 'Wo stellst du in PowerPoint Logo, Schriftart und Foliennummer EINMAL zentral für die ganze Präsentation ein?', en: 'Where do you configure logo, font, and slide numbers once for the entire deck?' },
        options: [{ de: 'Im Folienmaster', en: 'In the Slide Master' }, { de: 'Auf jeder Folie einzeln', en: 'Manually on each slide' }, { de: 'In den Übergängen', en: 'In Transitions' }],
        correctIndex: 0,
        feedback: { de: 'Genau! Der Folienmaster garantiert ein einheitliches, professionelles Layout.', en: 'Correct! The Slide Master keeps every slide consistent.' },
      },
    ],
    nextAction: { label: { de: 'Im IHK-Prüfungssimulator testen', en: 'Test in IHK Exam Simulator' }, targetView: 'game-exam-simulator' },
  },

  // 09: Windows 11 Grundlagen
  {
    id: 'les_s0_windows11',
    order: 9,
    stage: 'einstieg',
    subject: 'windows',
    moduleId: 'M3',
    examPart: 'AP1',
    taskKind: 'theory',
    estimatedMinutes: 8,
    title: {
      de: 'Windows 11 Grundlagen: Task-Manager, Dienste, Ereignisanzeige & Netzwerk',
      en: 'Windows 11 Foundations: Task Manager, Services, Event Viewer & Network',
    },
    subtitle: {
      de: 'Vom normalen PC-Nutzer zum echten IT-Admin: Die 6 wichtigsten Windows-Werkzeuge im Arbeitsalltag.',
      en: 'Transition from casual user to IT admin with the 6 essential Windows 11 diagnostic tools.',
    },
    keyTakeaway: {
      de: 'Wenn ein PC streikt, schaut der Admin nicht ratlos auf den Desktop, sondern in Task-Manager, Ereignisanzeige (eventvwr.msc) und ipconfig /all!',
      en: 'Real admins diagnose issues using Task Manager, Event Viewer (eventvwr.msc), Services (services.msc), and ipconfig /all!',
    },
    everydayAnalogy: {
      title: { de: 'Windows-Tools wie das Armaturenbrett und die Werkstatt-Diagnose eines Autos', en: 'Windows Tools Like a Car Dashboard & OBD Scanner' },
      story: {
        de: 'Der Task-Manager ist dein Drehzahlmesser (CPU, RAM, SSD live). Die Ereignisanzeige ist der Fehlerspeicher in der Werkstatt, der genau aufschreibt, wann welcher Dienst abgestürzt ist. Und Dienste (services.msc) sind die unsichtbaren Helfer im Motorraum!',
        en: 'Task Manager is the speedometer, Event Viewer is the fault-code log, and Services are the background engines.',
      },
      mapping: [
        { everyday: { de: 'Drehzahl- & Tankanzeige', en: 'Live dashboard gauges' }, itConcept: { de: 'Task-Manager (Strg+Shift+Esc)', en: 'Task Manager (Ctrl+Shift+Esc)' } },
        { everyday: { de: 'Fehlerspeicher in der Werkstatt', en: 'Car fault memory' }, itConcept: { de: 'Ereignisanzeige (eventvwr.msc)', en: 'Event Viewer (eventvwr.msc)' } },
        { everyday: { de: 'Unsichtbare Motoren im Hintergrund', en: 'Background engines' }, itConcept: { de: 'Windows-Dienste (services.msc)', en: 'Windows Services (services.msc)' } },
      ],
    },
    glossary: [
      { term: 'UAC (Benutzerkontensteuerung)', simpleExplanation: { de: 'Die Sicherheitsabfrage („Möchten Sie zulassen…?“), die verhindert, dass Schadsoftware heimlich mit Admin-Rechten startet.', en: 'Security prompt preventing silent privilege escalation.' } },
      { term: 'NTFS', simpleExplanation: { de: 'Das Standard-Dateisystem von Windows: unterstützt feine Benutzerrechte (ACLs), Dateiverschlüsselung (EFS) und Dateien > 4 GB (anders als FAT32!).', en: 'Windows filesystem supporting ACL permissions and files >4 GB.' } },
      { term: 'BitLocker', simpleExplanation: { de: 'Integrierte Festplatten-Vollverschlüsselung in Windows Pro/Enterprise (nutzt den TPM-2.0-Chip) — Pflicht für Firmen-Laptops nach DSGVO!', en: 'Full-disk encryption using TPM 2.0 — essential for GDPR laptop security.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die 6 wichtigsten Admin-Kürzel für Windows 11 (Win + R)', en: '6 Essential Admin Shortcuts (Win + R)' },
        paragraphs: [
          {
            de: 'Drücke Win + R und tippe: services.msc (Dienste neu starten, z. B. Druckwarteschlange Spooler), eventvwr.msc (System- & Anwendungsfehler prüfen), diskmgmt.msc (Festplatten partitionieren), devmgmt.msc (Treiber im Geräte-Manager prüfen), ncpa.cpl (Netzwerkadapter & IP konfigurieren), cmd oder wt (Eingabeaufforderung / Windows Terminal).',
            en: 'Win+R launches services.msc, eventvwr.msc, diskmgmt.msc, devmgmt.msc, ncpa.cpl, and Windows Terminal instantly.',
          },
          {
            de: 'Im Terminal prüfst du Netzwerkprobleme systematisch von innen nach außen: 1) ipconfig /all (Habe ich eine gültige IP oder nur 169.254.x.x APIPA?), 2) ping 127.0.0.1 (eigener TCP/IP-Stack), 3) ping Standardgateway (Router erreichbar?), 4) nslookup google.de (funktioniert DNS?).',
            en: 'Troubleshoot networking step-by-step: ipconfig /all → ping 127.0.0.1 → ping gateway → nslookup.',
          },
        ],
        formulaOrCommand: 'ipconfig /all  |  ipconfig /flushdns  |  ping -t 192.168.1.1  |  sfc /scannow',
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK zu Windows-Clients (AP1) fragt', en: 'IHK AP1 Windows Client Topics' },
      points: [
        { de: 'Warum Windows 11 zwingend TPM 2.0, UEFI und Secure Boot voraussetzt (Schutz vor Bootkits & Basis für BitLocker).', en: 'Why Windows 11 requires TPM 2.0, UEFI, and Secure Boot.' },
        { de: 'Unterschied FAT32 (max. 4 GB Dateigröße, keine Rechte), exFAT (USB-Sticks > 4 GB) und NTFS (Rechte, Journaling, Verschlüsselung).', en: 'FAT32 vs. exFAT vs. NTFS filesystem limits and features.' },
      ],
    },
    interactiveLab: {
      type: 'windows_ntfs_gpo',
      prompt: {
        de: 'Teste im Windows-Rechte-Labor, wie NTFS-Ordnerrechte, Netzwerk-Freigaben und „Verweigern“ (Deny) zusammenwirken!',
        en: 'Experiment with NTFS permissions, SMB shares, and explicit Deny in the Windows lab!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Ich arbeite im Alltag einfach immer mit dem Administrator-Konto, das ist bequemer.“', en: '"Using an Administrator account every day is more convenient."' },
        rightUnderstanding: { de: 'Gefährlich! Prinzip der minimalen Rechte (Least Privilege): Im Alltag Standardkonto nutzen, Admin-Rechte nur bei Bedarf per UAC anfordern.', en: 'Violates Least Privilege! Always use a standard user account daily and elevate only when needed.' },
      },
    ],
    workedExample: {
      title: { de: 'Fehlerdiagnose: Mitarbeiter hat kein Internet (IP 169.254.44.12)', en: 'Troubleshooting: User Has No Internet (169.254.44.12)' },
      steps: [
        { de: '1. ipconfig /all zeigt IP 169.254.44.12 → Das ist eine APIPA-Notadresse!', en: 'ipconfig /all shows 169.254.44.12 — an APIPA fallback address!' },
        { de: '2. Bedeutung: Windows konnte keinen DHCP-Server erreichen (Kabel lose, falsches VLAN oder DHCP-Dienst down).', en: 'Meaning: Client failed to reach a DHCP server.' },
        { de: '3. Patchkabel/Switch-Port prüfen, dann ipconfig /release & ipconfig /renew ausführen.', en: 'Check cable/VLAN, then run ipconfig /release and /renew.' },
      ],
      result: { de: 'PC erhält wieder 192.168.10.x vom DHCP-Server — Internet läuft!', en: 'PC receives a valid DHCP lease and connectivity returns!' },
    },
    miniChecks: [
      {
        question: { de: 'Wofür steht die Windows-IP-Adresse 169.254.x.x?', en: 'What does a 169.254.x.x IP address indicate on Windows?' },
        options: [{ de: 'Eine öffentliche Internet-IP', en: 'A public Internet IP' }, { de: 'APIPA — der DHCP-Server war nicht erreichbar', en: 'APIPA — DHCP server could not be reached' }, { de: 'Die Loopback-Adresse', en: 'The loopback address' }],
        correctIndex: 1,
        feedback: { de: 'Volltreffer! 169.254.0.0/16 vergibt Windows selbst, wenn DHCP scheitert.', en: 'Spot on! 169.254.0.0/16 is APIPA.' },
      },
    ],
    nextAction: { label: { de: 'NOC-Störungen im Incident Terminal lösen', en: 'Solve Tickets in Incident Terminal' }, targetView: 'game-incident-terminal' },
  },

  // 10: PC-Hardware & EVA-Prinzip
  {
    id: 'les_s0_hardware_pc',
    order: 10,
    stage: 'einstieg',
    subject: 'hardware',
    moduleId: 'M2',
    examPart: 'AP1',
    taskKind: 'theory',
    estimatedMinutes: 8,
    title: {
      de: 'Hardware-Anatomie eines PCs: EVA-Prinzip, CPU, RAM, NVMe & PCIe',
      en: 'PC Hardware Anatomy: IPO Model, CPU, RAM, NVMe & PCIe',
    },
    subtitle: {
      de: 'Was steckt im Gehäuse, wie arbeiten CPU, RAM und SSD zusammen und worauf achten Unternehmen beim Kauf?',
      en: 'Understand what is inside a PC, how CPU/RAM/SSD interact, and what matters in enterprise procurement.',
    },
    keyTakeaway: {
      de: 'EVA-Prinzip (Eingabe → Verarbeitung → Ausgabe) · Speicherhierarchie von schnell/klein zu groß/langsam: CPU-Register → Cache → RAM → NVMe SSD → HDD.',
      en: 'IPO Model (Input → Processing → Output). Speed hierarchy: Registers → Cache → RAM → NVMe SSD → HDD.',
    },
    everydayAnalogy: {
      title: { de: 'Computer wie ein Schreibtisch im Büro', en: 'Your PC as an Office Desk' },
      story: {
        de: 'Die CPU bist DU (du arbeitest und rechnest). Der RAM ist deine Schreibtisch-Platte: Je größer sie ist, desto mehr Ordner kannst du gleichzeitig aufschlagen (abends wird abgeräumt = flüchtig!). Die SSD/HDD ist der Aktenschrank: Dort bleiben alle Dokumente dauerhaft liegen!',
        en: 'The CPU is your brain, RAM is your desk surface (fast but cleared at night), and the SSD is your permanent filing cabinet.',
      },
      mapping: [
        { everyday: { de: 'Dein Kopf beim Rechnen', en: 'Your brain working' }, itConcept: { de: 'CPU (Rechenwerk ALU + Steuerwerk)', en: 'CPU (ALU + Control Unit)' } },
        { everyday: { de: 'Schreibtisch-Fläche', en: 'Desk workspace' }, itConcept: { de: 'RAM (flüchtiger Arbeitsspeicher)', en: 'RAM (volatile memory)' } },
        { everyday: { de: 'Aktenschrank', en: 'Filing cabinet' }, itConcept: { de: 'SSD / HDD (nicht-flüchtig)', en: 'SSD / HDD (persistent storage)' } },
      ],
    },
    glossary: [
      { term: 'Von-Neumann-Architektur', simpleExplanation: { de: 'Das Grundprinzip fast aller PCs: Rechenwerk, Steuerwerk, Speicher (für Daten UND Programme gemeinsam!) und Ein-/Ausgabewerk über ein Bussystem verbunden.', en: 'Classic computer architecture sharing memory for instructions and data.' } },
      { term: 'ECC-RAM', simpleExplanation: { de: 'Fehlerkorrigierender Server-Arbeitsspeicher — erkennt und repariert 1-Bit-Fehler im laufenden Betrieb, verhindert Server-Abstürze.', en: 'Error-Correcting Code RAM preventing server crashes.' } },
      { term: 'NVMe vs. SATA', simpleExplanation: { de: 'SATA-SSDs laufen über alte Festplatten-Protokolle (~550 MB/s). M.2-NVMe-SSDs sitzen direkt auf PCIe-Lanes und erreichen 3.500–7.000+ MB/s!', en: 'NVMe connects directly to PCIe lanes for 10x+ SATA throughput.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Schnittstellen & Anschlüsse sicher unterscheiden', en: 'Interfaces & Expansion Buses' },
        paragraphs: [
          {
            de: 'Intern: PCIe (x1, x4, x16) für Grafikkarten, 10-Gbit-Netzwerkkarten und NVMe-SSDs; M.2 als kompakter Steckplatz. Extern: USB-C (kann USB 3.2, Thunderbolt 4, DisplayPort-Video und bis 100–240 W Power Delivery über ein einziges Kabel!), HDMI 2.1 und DisplayPort (im Büro-Multimonitor-Betrieb bevorzugt wegen Daisy-Chaining!).',
            en: 'Internal: PCIe & M.2. External: USB-C (data + video + Power Delivery), DisplayPort (supports daisy-chaining), and HDMI.',
          },
        ],
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK (AP1) gerne fragt', en: 'Common AP1 Hardware Questions' },
      points: [
        { de: 'Warum ein PC beim Öffnen von 40 Browser-Tabs extrem langsam wird (RAM voll → Auslagerung / Swapping auf SSD!).', en: 'Why running out of RAM causes slowdowns (swapping to disk).' },
        { de: 'Unterschied BIOS (alt, MBR, max. 2 TB Boot-Platte) vs. UEFI (modern, GPT, Secure Boot, Maus-UI, > 2 TB).', en: 'Legacy BIOS/MBR vs. modern UEFI/GPT with Secure Boot.' },
      ],
    },
    interactiveLab: {
      type: 'hardware_mainboard',
      prompt: {
        de: 'Klicke alle 4 Kernkomponenten im Mainboard-Explorer an und teste rechts den Green-IT PUE-Schieberegler!',
        en: 'Inspect all 4 core components on the motherboard and experiment with the Green-IT PUE slider!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„M.2 ist automatisch immer NVMe.“', en: '"Every M.2 SSD is automatically NVMe."' },
        rightUnderstanding: { de: 'Achtung IHK-Falle! M.2 ist nur der mechanische Steckplatz (Formfaktor) — es gibt langsamere M.2-SATA-SSDs UND schnelle M.2-NVMe-SSDs!', en: 'M.2 is just the physical form factor — it can carry either SATA or PCIe NVMe!' },
      },
    ],
    workedExample: {
      title: { de: 'Kaufentscheidung: Buchhaltungs-PC vs. Virtualisierungs-Server', en: 'Sizing an Office PC vs. Virtualization Server' },
      steps: [
        { de: 'Office-PC: Mittelklasse-CPU, 16 GB Dual-Channel RAM, 512 GB NVMe, effizientes 80-Plus-Netzteil.', en: 'Office PC: mid-range CPU, 16 GB RAM, 512 GB NVMe, 80-Plus PSU.' },
        { de: 'VM-Server: Viele CPU-Kerne, viel ECC-RAM (128+ GB), redundante Hot-Swap-Netzteile, RAID-Storage.', en: 'VM Server: high core count, ECC RAM, redundant PSUs, RAID storage.' },
      ],
      result: { de: 'Bedarfsgerechte Hardware spart Budget und Strom!', en: 'Right-sized hardware saves both budget and electricity!' },
    },
    miniChecks: [
      {
        question: { de: 'Welcher Speicher verliert beim Ausschalten des Computers seinen gesamten Inhalt (flüchtig)?', en: 'Which memory loses all data when power is turned off (volatile)?' },
        options: [{ de: 'NVMe SSD', en: 'NVMe SSD' }, { de: 'RAM (Arbeitsspeicher)', en: 'RAM (Main Memory)' }, { de: 'UEFI-Flash-ROM', en: 'UEFI Flash ROM' }],
        correctIndex: 1,
        feedback: { de: 'Richtig! RAM ist flüchtig — deshalb speichert man wichtige Dateien auf der SSD/HDD.', en: 'Correct! RAM is volatile.' },
      },
    ],
    nextAction: { label: { de: 'Hardware-Theorie (M2) trainieren', en: 'Drill M2 Hardware Theory' }, targetView: 'game-rapid-quiz' },
  },

  // 11: Ergonomie, Arbeitsschutz & Green IT
  {
    id: 'les_s0_ergonomics_greenit',
    order: 11,
    stage: 'einstieg',
    subject: 'hardware',
    moduleId: 'M2',
    examPart: 'AP1',
    taskKind: 'theory',
    estimatedMinutes: 6,
    title: {
      de: 'Ergonomie am IT-Arbeitsplatz, Arbeitsschutz & Green IT (PUE)',
      en: 'IT Workplace Ergonomics, Safety & Green IT (PUE)',
    },
    subtitle: {
      de: 'Gesund arbeiten nach ArbStättV und Strom sparen im Rechenzentrum — sichere Punkte in jeder AP1!',
      en: 'Healthy workstation setup (ArbStättV) and datacenter energy efficiency (PUE) — reliable AP1 exam points.',
    },
    keyTakeaway: {
      de: 'Sehabstand 50–70 cm, oberste Bildschirmzeile unter Augenhöhe, Licht seitlich zum Monitor (kein Gegenlicht!) und PUE = Gesamtenergie ÷ IT-Energie (Ideal = 1,0).',
      en: 'Monitor 50–70 cm away, top line below eye level, side daylight, and PUE = Total Power ÷ IT Power (ideal 1.0).',
    },
    everydayAnalogy: {
      title: { de: 'PUE wie beim Benzinverbrauch: Wie viel landet wirklich auf der Straße?', en: 'PUE Like Fuel Efficiency' },
      story: {
        de: 'Bei einem PUE von 2,0 steckst du 2 Euro Strom ins Rechenzentrum, aber nur 1 Euro rechnet tatsächlich auf den Servern — der andere Euro verpufft für Klimaanlage und Verluste. Ein modernes Rechenzentrum schafft PUE 1,2!',
        en: 'At PUE 2.0, half of your power bill goes to cooling instead of computing. Modern datacenters reach PUE 1.2.',
      },
      mapping: [
        { everyday: { de: 'Reine Motorleistung auf der Straße', en: 'Useful power on the road' }, itConcept: { de: 'IT-Last (Server, Switches, Storage)', en: 'IT Load' } },
        { everyday: { de: 'Wärmeverlust & Klimaanlage', en: 'Heat loss & AC' }, itConcept: { de: 'Overhead (Kühlung, USV-Verlust)', en: 'Facility Overhead' } },
      ],
    },
    glossary: [
      { term: 'ArbStättV', simpleExplanation: { de: 'Arbeitsstättenverordnung: Regelt gesetzlich Bildschirm-Ergonomie, Beleuchtung (≥ 500 Lux im Büro), Platzbedarf und Raumklima.', en: 'German workplace regulation covering monitors, lighting (≥500 lux), and ergonomics.' } },
      { term: 'PUE (Power Usage Effectiveness)', simpleExplanation: { de: 'Kennzahl für Rechenzentrums-Effizienz: Gesamtstrom ÷ IT-Strom. Je näher an 1,0, desto besser!', en: 'Datacenter efficiency metric: Total Facility Energy ÷ IT Energy.' } },
      { term: 'WEEE / ElektroG', simpleExplanation: { de: 'Regelt die fachgerechte Entsorgung und das Recycling von Alt-Hardware (nie in den Hausmüll — vorher Datenträger nach BSI/DIN 66399 löschen/schreddern!).', en: 'E-waste disposal law (always wipe/shred drives before recycling!).' } },
    ],
    readingSections: [
      {
        heading: { de: 'Der perfekte Bildschirmarbeitsplatz (AP1-Checkliste)', en: 'Ergonomic Workstation Checklist (AP1)' },
        paragraphs: [
          {
            de: 'Tisch & Stuhl: Ober- und Unterarme bilden ca. 90°, ebenso Ober- und Unterschenkel; Füße stehen flach auf dem Boden. Monitor: 50–70 cm Abstand, entspiegelt, Blickrichtung parallel zum Fenster (kein Fenster im Rücken = Spiegelung, kein Fenster direkt dahinter = Blendung!).',
            en: '90° elbow/knee angles, feet flat, matte screen 50–70 cm away, positioned parallel to windows to prevent glare.',
          },
          {
            de: 'Green IT Maßnahmen: Virtualisierung (Server-Konsolidierung!), Warm-/Kaltgangeinhausung, freie Außenluftkühlung, 80-Plus-Titanium-Netzteile, Wake-on-LAN & automatischer Ruhezustand, Zertifikate wie Blauer Engel, TCO Certified und Energy Star.',
            en: 'Green IT: server consolidation via virtualization, hot/cold aisle containment, 80-Plus PSUs, sleep policies, and eco-labels (Blauer Engel, TCO).',
          },
        ],
        formulaOrCommand: 'PUE = Gesamtenergie_RZ / IT-Energie   |   Büro-Beleuchtung ≥ 500 Lux',
      },
    ],
    ihkDeepDive: {
      heading: { de: 'Was die IHK dazu fragt', en: 'What IHK Exams Test' },
      points: [
        { de: 'Warum man vor der Entsorgung alter Firmen-SSDs/HDDs eine zertifizierte Datenlöschung (DSGVO / DIN 66399) braucht.', en: 'Mandatory secure data erasure/destruction before hardware disposal.' },
        { de: 'Berechnung des PUE-Wertes und Bewertung konkreter Stromsparmaßnahmen.', en: 'Computing PUE and recommending concrete Green IT actions.' },
      ],
    },
    interactiveLab: {
      type: 'hardware_mainboard',
      prompt: {
        de: 'Senke rechts im Green-IT-Rechner den Kühlungs-Overhead von 40 kW auf 8 kW und beobachte, wie der PUE-Wert in den grünen Bereich wandert!',
        en: 'Lower the cooling overhead slider on the right and watch the PUE drop into the green zone!',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Ein PUE von 2,5 ist besser als ein PUE von 1,2.“', en: '"PUE 2.5 is better than PUE 1.2."' },
        rightUnderstanding: { de: 'Genau umgekehrt! Je NIEDRIGER der PUE (näher an 1,0), desto weniger Strom wird verschwendet!', en: 'Lower is better! PUE 1.0 is theoretical perfection.' },
      },
    ],
    workedExample: {
      title: { de: 'PUE berechnen: 120 kW Gesamtstrom, davon 80 kW IT-Last', en: 'Compute PUE: 120 kW Total, 80 kW IT Load' },
      steps: [
        { de: 'Formel: PUE = Gesamtstrom ÷ IT-Last.', en: 'PUE = Total ÷ IT Load.' },
        { de: 'Rechnung: 120 kW ÷ 80 kW = 1,50.', en: '120 ÷ 80 = 1.50.' },
      ],
      result: { de: 'PUE = 1,50 (solider Durchschnitt, durch Kaltgangeinhausung verbesserbar).', en: 'PUE = 1.50 (average, improvable via aisle containment).' },
    },
    miniChecks: [
      {
        question: { de: 'Wie sollte ein Bildschirm idealerweise zu einem hellen Bürofenster aufgestellt werden?', en: 'How should a monitor be positioned relative to a bright window?' },
        options: [{ de: 'Blickrichtung parallel zum Fenster (Licht kommt seitlich)', en: 'Line of sight parallel to the window (side light)' }, { de: 'Direkt vor das Fenster', en: 'Directly facing the window' }, { de: 'Mit dem Rücken zum Fenster', en: 'Back directly to the window' }],
        correctIndex: 0,
        feedback: { de: 'Richtig! Seitliches Licht verhindert sowohl Blendung als auch Spiegelungen.', en: 'Correct! Side light prevents both glare and reflections.' },
      },
    ],
    nextAction: { label: { de: 'AP1-Prüfungsfragen üben', en: 'Practice AP1 Questions' }, targetView: 'game-rapid-quiz' },
  },
];
