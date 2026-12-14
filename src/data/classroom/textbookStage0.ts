import type { TextbookExpansion } from './textbookTypes';

export const TEXTBOOK_STAGE_0: Record<string, TextbookExpansion> = {
  les_s0_electro_ohm: {
    extraReadingSections: [
      {
        heading: {
          de: 'Kirchhoffsche Regeln: Reihen- und Parallelschaltung exakt berechnen',
          en: 'Kirchhoff Laws: Series vs. Parallel Circuits Calculated Precisely',
        },
        paragraphs: [
          {
            de: 'In realen IT-Netzteilen, PoE-Leitungen und Sensor-Schaltungen wirken selten einzelne Widerstände allein. Die zwei Kirchhoffschen Regeln (Knoten- und Maschenregel) liefern das mathematische Fundament: In einer Reihenschaltung fließt durch jedes Bauteil derselbe Strom I, während sich die Gesamtspannung U auf die Teilspannungen aufteilt (U_ges = U1 + U2 + …). Der Gesamtwiderstand ergibt sich direkt aus der Summe R_ges = R1 + R2 + … — fällt ein Bauteil durch Unterbrechung aus, ist der gesamte Stromkreis tot.',
            en: 'In real IT power supplies, PoE lines, and sensor circuits, resistors rarely act alone. Kirchhoff’s two laws (node and loop rules) provide the mathematical foundation: in a series circuit the same current I flows through every component while total voltage splits across them (U_total = U1 + U2 + …), and R_total = R1 + R2 + …. If one component breaks open, the entire loop stops.',
          },
          {
            de: 'In einer Parallelschaltung liegt an jedem Zweig dieselbe Betriebsspannung U an (z. B. 230 V an jeder Steckdose einer Server-Steckdosenleiste), während sich der Gesamtstrom gemäß der Knotenregel aufteilt (I_ges = I1 + I2 + …). Jeder zusätzliche Verbraucher senkt den Gesamtwiderstand nach der Kehrwertformel 1/R_ges = 1/R1 + 1/R2 + … und erhöht damit die Gesamtstromaufnahme — genau deshalb löst der Leitungsschutzschalter aus, wenn zu viele Geräte parallel an einem Stromkreis hängen.',
            en: 'In a parallel circuit every branch receives the same voltage U (e.g. 230 V at every rack PDU outlet), while total current splits per the node rule (I_total = I1 + I2 + …). Each added load lowers total resistance via 1/R_total = 1/R1 + 1/R2 + … and increases total current draw — which is why circuit breakers trip when too many loads run in parallel.',
          },
        ],
        formulaOrCommand:
          'Reihe:    I_ges = I1 = I2   | U_ges = U1 + U2   | R_ges = R1 + R2\nParallel: U_ges = U1 = U2   | I_ges = I1 + I2   | 1/R_ges = 1/R1 + 1/R2\nSpezialfall (2 Widerstände parallel): R_ges = (R1 · R2) / (R1 + R2)',
        comparisonTable: {
          caption: {
            de: 'Schaltungsarten im direkten Vergleich (IT-Praxis & IHK)',
            en: 'Series vs. Parallel Circuit Comparison',
          },
          headers: [
            { de: 'Größe', en: 'Quantity' },
            { de: 'Reihenschaltung', en: 'Series Circuit' },
            { de: 'Parallelschaltung', en: 'Parallel Circuit' },
          ],
          rows: [
            [
              { de: 'Stromstärke I', en: 'Current I' },
              { de: 'Überall gleich (I_ges = I1 = I2)', en: 'Identical everywhere (I_total = I1 = I2)' },
              { de: 'Addiert sich (I_ges = I1 + I2)', en: 'Adds up (I_total = I1 + I2)' },
            ],
            [
              { de: 'Spannung U', en: 'Voltage U' },
              { de: 'Teilt sich auf (Spannungsteiler)', en: 'Splits across loads (voltage divider)' },
              { de: 'An jedem Zweig gleich (230 V)', en: 'Same on every branch (230 V)' },
            ],
            [
              { de: 'Gesamtwiderstand R_ges', en: 'Total Resistance' },
              { de: 'Größer als der größte Einzelwiderstand', en: 'Larger than the largest resistor' },
              { de: 'Kleiner als der kleinste Einzelwiderstand', en: 'Smaller than the smallest resistor' },
            ],
            [
              { de: 'IT-Praxisbeispiel', en: 'IT Example' },
              { de: 'Vorwiderstand an Status-LED, USV-Akkubank (2×12 V = 24 V)', en: 'LED current-limiting resistor, UPS battery string' },
              { de: 'Steckdosenleiste (PDU), Lüfter-Array, PoE-Ports', en: 'Rack PDU outlets, fan array, PoE switch ports' },
            ],
          ],
        },
        deepDive: {
          de: 'Prüfungs-Klassiker: Ein Kupferkabel hat selbst einen Leitungswiderstand R_L = (ρ · 2 · l) / A (Hin- und Rückleiter!). Bei 100 m Patchkabel und hohem PoE-Strom entsteht dadurch ein Spannungsabfall ΔU = I · R_L.',
          en: 'Exam classic: Copper cables have line resistance R_L = (ρ · 2 · l) / A (round-trip conductor length!). Over 100 m of cable at high PoE current this causes voltage drop ΔU = I · R_L.',
        },
      },
      {
        heading: {
          de: 'Gleichstrom (DC) vs. Wechselstrom (AC) & Messpraxis mit dem Multimeter',
          en: 'Direct Current (DC) vs. Alternating Current (AC) & Multimeter Measurement',
        },
        paragraphs: [
          {
            de: 'Das öffentliche Stromnetz in Europa liefert einphasigen Wechselstrom (AC) mit 230 V Effektivspannung und einer Netzfrequenz von 50 Hz — die Polarität kehrt sich 100-mal pro Sekunde um. Drehstrom (400 V zwischen Außenleitern L1–L3, 230 V gegen Neutralleiter N) speist große Serverracks und Klimaanlagen. Digitale Mikroelektronik (CPU, RAM, Mainboard) benötigt jedoch hochstabile Gleichspannung (DC) von +12 V, +5 V und +3,3 V — genau diese Wandlung übernimmt das Schaltnetzteil (SMPS) über Gleichrichtung, Glättung und Pulsweitenmodulation.',
            en: 'European mains power supplies single-phase alternating current (AC) at 230 V RMS and 50 Hz. Three-phase power (400 V line-to-line L1–L3, 230 V to neutral N) feeds server racks and chillers. Digital microelectronics (CPU, RAM, motherboard) require tightly regulated DC rails (+12 V, +5 V, +3.3 V), produced by a switched-mode power supply (SMPS).',
          },
          {
            de: 'Beim Messen mit dem Digitalmultimeter gilt eine strikte Anschlussregel: Spannung (Volt) wird immer PARALLEL zum Bauteil gemessen (hochohmiger Eingang ~10 MΩ), Stromstärke (Ampere) immer IN REIHE in den aufgetrennten Stromkreis (niederohmiger Shunt — ein paralleler Anschluss verursacht einen sofortigen Kurzschluss und zerstört die Gerätesicherung!), und Widerstand (Ohm) ausschließlich im spannungsfreien Zustand.',
            en: 'With a digital multimeter, strict hookup rules apply: measure voltage in PARALLEL (high impedance ~10 MΩ), measure current in SERIES by opening the circuit (low-impedance shunt — connecting in parallel causes a direct short circuit!), and measure resistance ONLY when de-energized.',
          },
        ],
        bulletPoints: [
          {
            de: 'DC (Gleichstrom): konstante Polarität (+ / −), z. B. ATX-Netzteil (+12 V / +5 V / +3,3 V), USB-PD (5–48 V), PoE (~48–57 V DC).',
            en: 'DC: constant polarity (+ / −), e.g., ATX PSU rails, USB-PD (5–48 V), PoE (~48–57 V DC).',
          },
          {
            de: 'AC (Wechselstrom): sinusförmiger Verlauf, 230 V Effektivwert (Spitzenwert 230 V · √2 ≈ 325 V), 50 Hz in Europa.',
            en: 'AC: sinusoidal waveform, 230 V RMS (peak ~325 V), 50 Hz in Europe.',
          },
          {
            de: 'ESD-Schutz: Elektrostatische Entladungen ab ca. 30–100 V können bereits moderne Halbleiter-Strukturen beschädigen, obwohl Menschen Entladungen erst ab ~3.000 V spüren.',
            en: 'ESD protection: Static discharges as low as 30–100 V can damage modern silicon even though humans only feel shocks above ~3,000 V.',
          },
        ],
      },
    ],
    extraGlossary: [
      {
        term: 'Kirchhoffsche Regeln',
        simpleExplanation: {
          de: 'Knotenregel (zufließende = abfließende Ströme) und Maschenregel (Summe aller Teilspannungen = Gesamtspannung).',
          en: 'Node rule (currents in = currents out) and loop rule (sum of voltage drops = source voltage).',
        },
      },
      {
        term: 'Spannungsabfall (ΔU)',
        simpleExplanation: {
          de: 'Spannungsverlust entlang eines Kabels durch dessen Eigenwiderstand: ΔU = I · R_Leitung.',
          en: 'Voltage lost along a cable due to conductor resistance: ΔU = I · R_line.',
        },
      },
    ],
    references: [
      {
        title: { de: 'Ohmsches Gesetz — Grundlagen & Gültigkeitsgrenzen', en: "Ohm's Law — Foundations & Limits" },
        url: 'https://de.wikipedia.org/wiki/Ohmsches_Gesetz',
        source: 'Wikipedia (DE)',
        summary: {
          de: 'Herleitung von U = R · I, spezifischer Widerstand und lineare vs. nichtlineare Bauelemente.',
          en: 'Derivation of U = R · I, resistivity, and linear vs. non-linear components.',
        },
      },
      {
        title: { de: 'Kirchhoffsche Regeln (Knoten- und Maschensatz)', en: "Kirchhoff's Circuit Laws" },
        url: 'https://de.wikipedia.org/wiki/Kirchhoffsche_Regeln',
        source: 'Wikipedia (DE)',
        summary: {
          de: 'Rechnerische Analyse von Reihen-, Parallel- und gemischten Widerstandsnetzwerken.',
          en: 'Analysis of series, parallel, and mixed resistor networks.',
        },
      },
      {
        title: { de: 'Elektrischer Widerstand & Leitungsberechnung', en: 'Electrical Resistance' },
        url: 'https://de.wikipedia.org/wiki/Elektrischer_Widerstand',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_s0_electro_power_safety: {
    extraReadingSections: [
      {
        heading: {
          de: 'Wirk-, Schein- und Blindleistung (P, S, Q) & Leistungsfaktor cos φ',
          en: 'Active, Apparent & Reactive Power (P, S, Q) & Power Factor cos φ',
        },
        paragraphs: [
          {
            de: 'Bei Gleichstrom gilt schlicht P = U · I. Im Wechselstromnetz von Rechenzentren und Büros besitzen Netzteile, Transformatoren und Klimakompressoren jedoch induktive oder kapazitive Anteile, die Strom und Spannung phasenverschoben laufen lassen. Deshalb unterscheidet die Elektrotechnik drei Leistungsarten: die tatsächliche Nutzleistung (Wirkleistung P in Watt [W]), die pendelnde Blindleistung (Q in var) und die geometrische Summe aus beiden — die Scheinleistung (S in Voltampere [VA]).',
            en: 'In DC circuits P = U · I suffices. In AC data-center power, switching supplies, transformers, and chillers introduce phase shift, yielding three power quantities: Active power P (Watts [W]), Reactive power Q (var), and Apparent power S (Volt-Amperes [VA]).',
          },
          {
            de: 'Genau deshalb werden USV-Anlagen (Unterbrechungsfreie Stromversorgungen) immer in VA UND Watt angegeben (z. B. 1.500 VA / 1.050 W bei cos φ = 0,7 bis 0,9). Moderne Server-Netzteile mit aktiver Leistungsfaktorkorrektur (Active PFC) erreichen cos φ ≈ 0,98–0,99. In IHK-Aufgaben muss zusätzlich oft der Wirkungsgrad η (Eta) eines Netzteils berücksichtigt werden: Ein Server mit 400 W DC-Bedarf und η = 85 % (80-PLUS Bronze/Gold) zieht aus der Steckdose P_zu = 400 W / 0,85 ≈ 470,6 W!',
            en: 'This is why UPS units are always rated in both VA and Watts (e.g., 1,500 VA / 1,050 W). Modern Active-PFC server PSUs achieve cos φ ≈ 0.98–0.99. In IHK calculations you must also factor PSU efficiency η: a server needing 400 W DC at η = 85% draws P_in = 400 / 0.85 ≈ 470.6 W from the wall.',
          },
        ],
        formulaOrCommand:
          'Wirkleistung:  P = U · I · cos φ  [W]\nScheinleistung: S = U · I          [VA]   |  S² = P² + Q²\nWirkungsgrad:   η = P_ab / P_zu    →  P_zu = P_ab / η\nEnergiekosten:  W = P_zu[kW] · t[h]   |  Kosten = W[kWh] · Preis[€/kWh]',
        comparisonTable: {
          caption: {
            de: 'Schutzklassen elektrischer Betriebsmittel & Schutzorgane (DIN VDE 0100)',
            en: 'Electrical Protection Classes & Protective Devices (DIN VDE 0100)',
          },
          headers: [
            { de: 'Klasse / Schutzorgan', en: 'Class / Device' },
            { de: 'Aufbau / Auslösekriterium', en: 'Design / Trip Mechanism' },
            { de: 'Typisches IT-Beispiel', en: 'Typical IT Example' },
          ],
          rows: [
            [
              { de: 'Schutzklasse I (PE)', en: 'Class I (Protective Earth)' },
              { de: 'Metallgehäuse am Schutzleiter (grün-gelb) geerdet', en: 'Metal chassis bonded to PE earth' },
              { de: 'Desktop-PC, 19"-Server, Rack-Switch (Schuko/C13)', en: 'Desktop PC, 19" server, rack switch' },
            ],
            [
              { de: 'Schutzklasse II (回)', en: 'Class II (Double Insulated)' },
              { de: 'Doppelte/verstärkte Isolierung, kein PE-Anschluss', en: 'Double insulation, no PE required' },
              { de: 'Eurostecker-Netzteil, Fritz!Box, Monitor-Netzteil', en: 'Europlug adapter, SOHO router' },
            ],
            [
              { de: 'Schutzklasse III (SELV)', en: 'Class III (SELV)' },
              { de: 'Schutzkleinspannung ≤ 50 V AC / ≤ 120 V DC', en: 'Safety Extra-Low Voltage ≤ 50 V AC / 120 V DC' },
              { de: 'USB-Geräte (5–20 V), PoE-IP-Telefon, Raspberry Pi', en: 'USB devices, PoE phone, Raspberry Pi' },
            ],
            [
              { de: 'FI / RCD (Typ A / B)', en: 'RCD / GFCI (Type A / B)' },
              { de: 'Summenstromwandler löst bei ΔI ≥ 30 mA in < 40 ms aus', en: 'Trips on ≥ 30 mA differential current in < 40 ms' },
              { de: 'Personenschutz vor tödlichem Stromschlag', en: 'Human life protection against shock' },
            ],
            [
              { de: 'LS-Schalter (B16 / C16)', en: 'Circuit Breaker (B16 / C16)' },
              { de: 'Bimetall (Überlast) + Elektromagnet (Kurzschluss)', en: 'Thermal overload + magnetic short-circuit trip' },
              { de: 'Leitungs- und Brandschutz bis 16 A (3.680 W)', en: 'Cable & fire protection up to 16 A' },
            ],
          ],
        },
      },
      {
        heading: {
          de: 'Die 5 Sicherheitsregeln der Elektrotechnik & DGUV Vorschrift 3',
          en: 'The 5 Electrical Safety Rules & DGUV V3 Periodic Inspection',
        },
        paragraphs: [
          {
            de: 'Vor jeder Arbeit an elektrischen Anlagen (z. B. Rack-Stromverteilung, USV-Festanschluss) gelten europaweit nach DIN VDE 0105-100 zwingend die fünf Sicherheitsregeln in exakter Reihenfolge. Für IT-Fachkräfte ohne Zusatzqualifikation („Elektrotechnisch unterwiesene Person“ oder Elektrofachkraft) gilt zudem: Arbeiten an 230 V/400 V offenen Leitungen sind verboten — wohl aber der Einbau von Kleinspannungskomponenten nach Netzstecker-Trennung.',
            en: 'Before any work on electrical installations, DIN VDE 0105-100 mandates the Five Safety Rules in exact sequence. IT staff without electrical certification may not work on live 230/400 V circuits, only on unplugged equipment or SELV components.',
          },
          {
            de: 'Im betrieblichen Alltag sorgt die DGUV Vorschrift 3 (früher BGV A3) für Rechtssicherheit: Ortsveränderliche elektrische Betriebsmittel (PC-Kaltgerätekabel, Laptop-Netzteile, Mehrfachsteckdosen) müssen regelmäßig durch eine befähigte Person auf Sichtschäden, Schutzleiterwiderstand (R_PE ≤ 0,3 Ω), Isolationswiderstand und Ableitstrom geprüft und mit Prüfplakette dokumentiert werden.',
            en: 'In German workplaces, DGUV Regulation 3 requires periodic inspection of portable electrical equipment (IEC power cords, laptop bricks, power strips) for visual defects, PE resistance (≤ 0.3 Ω), insulation resistance, and leakage current.',
          },
        ],
        bulletPoints: [
          { de: '1. Freischalten — allpolig vom Stromnetz trennen (Sicherung aus / Stecker ziehen).', en: '1. Disconnect completely from all power sources.' },
          { de: '2. Gegen Wiedereinschalten sichern — Schloss/Hinweisschild am Verteiler anbringen.', en: '2. Secure against reconnection (lockout/tagout).' },
          { de: '3. Spannungsfreiheit feststellen — mit geeignetem zweipoligem Spannungsprüfer (Duspol), niemals nur einpoliger Phasenprüfer!', en: '3. Verify absence of voltage with a two-pole voltage tester.' },
          { de: '4. Erden und kurzschließen (bei Anlagen > 1 kV zwingend, darunter situativ).', en: '4. Earth and short-circuit where applicable.' },
          { de: '5. Benachbarte, unter Spannung stehende Teile abdecken oder abschranken.', en: '5. Guard or insulate adjacent live parts.' },
        ],
        deepDive: {
          de: 'Ab ~30–50 mA Wechselstrom (50 Hz) über das Herz droht lebensgefährliches Kammerflimmern — genau deshalb liegt der Auslösestrom von Personenschutz-RCDs bei maximal 30 mA.',
          en: 'From ~30–50 mA AC (50 Hz) across the heart, lethal ventricular fibrillation can occur — which is why personnel-protection RCDs trip at ≤ 30 mA.',
        },
      },
    ],
    extraGlossary: [
      {
        term: 'Wirkungsgrad (η)',
        simpleExplanation: {
          de: 'Verhältnis von abgegebener Nutzleistung zu zugeführter elektrischer Leistung (P_ab / P_zu); die Differenz geht als Abwärme verloren.',
          en: 'Ratio of useful output power to input power (P_out / P_in); the remainder becomes waste heat.',
        },
      },
    ],
    references: [
      {
        title: { de: 'Fehlerstrom-Schutzschalter (FI / RCD)', en: 'Residual-Current Device (RCD)' },
        url: 'https://de.wikipedia.org/wiki/Fehlerstrom-Schutzschalter',
        source: 'Wikipedia (DE)',
        summary: { de: 'Funktionsprinzip des Summenstromwandlers, Typen A/B/F und Auslösezeiten.', en: 'Summation transformer principle, RCD types A/B/F, and trip times.' },
      },
      {
        title: { de: 'Fünf Sicherheitsregeln der Elektrotechnik', en: 'Five Safety Rules' },
        url: 'https://de.wikipedia.org/wiki/F%C3%BCnf_Sicherheitsregeln',
        source: 'Wikipedia (DE)',
        summary: { de: 'Normgerechte Reihenfolge nach DIN VDE 0105-100 vor Arbeiten an elektrischen Anlagen.', en: 'Standard DIN VDE 0105-100 sequence prior to electrical work.' },
      },
      {
        title: { de: 'Scheinleistung, Wirkleistung & Blindleistung', en: 'AC Power (Active, Reactive, Apparent)' },
        url: 'https://de.wikipedia.org/wiki/Scheinleistung',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_s0_binary_hex: {
    extraReadingSections: [
      {
        heading: {
          de: 'Vorzeichenbehaftete Zahlen (Zweierkomplement) & Bitwise-Operationen',
          en: 'Signed Integers (Two’s Complement) & Bitwise Operations',
        },
        paragraphs: [
          {
            de: 'Bisher haben wir nur positive ganze Zahlen (unsigned, z. B. 0 bis 255 bei 8 Bit) betrachtet. Um negative Zahlen ohne eigene Subtraktions-Schaltung im Prozessor darzustellen, nutzen alle modernen CPUs das Zweierkomplement: Das höchstwertige Bit (MSB, ganz links) besitzt ein negatives Gewicht (−128 bei 8 Bit). Um eine Zahl wie +5 (0000 0101) zu negieren, werden zuerst alle Bits invertiert (Einerkomplement: 1111 1010) und anschließend 1 addiert (1111 1011 = −5). Dadurch gibt es keine doppelte Null und der Wertebereich eines signed 8-Bit-Integers reicht von −128 bis +127.',
            en: 'Computers represent negative integers using Two’s Complement so the ALU needs only one adder circuit: the Most Significant Bit carries negative weight (−128 in 8-bit). To negate +5 (0000 0101), invert all bits (1111 1010) and add 1 (1111 1011 = −5). A signed 8-bit integer therefore spans −128 to +127 with a single zero.',
          },
          {
            de: 'Für Netzwerke (IP-Subnetzmasken!) und Linux-Rechte sind bitweise logische Operatoren unverzichtbar: Das bitweise UND (AND, &) setzt ein Ergebnisbit nur dann auf 1, wenn beide Eingangsbits 1 sind — exakt so berechnet jeder Router aus IP-Adresse AND Subnetzmaske die Netz-ID! Das bitweise ODER (OR, |) setzt gezielt Flag-Bits, XOR (^) prüft Ungleichheit (Basis für RAID-5-Parität und Verschlüsselung) und Bit-Shifts (<< 1 multipliziert mit 2, >> 1 teilt ganzzahlig durch 2).',
            en: 'Bitwise logic drives networking and OS permissions: AND (&) outputs 1 only when both bits are 1 — exactly how routers compute Network ID = IP AND Subnet Mask. OR (|) sets flags, XOR (^) detects difference (used in RAID-5 parity and crypto), and shifts (<< 1, >> 1) multiply or divide by powers of two.',
          },
        ],
        formulaOrCommand:
          'Zweierkomplement (−13 in 8-Bit):\n  +13 = 0000 1101  →  Invertieren: 1111 0010  →  +1: 1111 0011 (= −128+64+32+16+2+1 = −13)\n\nBitwise AND (Subnetz-Berechnung):\n  IP:    192.168.10.135 = ... 1000 0111\n  Maske: 255.255.255.192 = ... 1100 0000\n  AND →  192.168.10.128 = ... 1000 0000  (Netz-ID!)',
        comparisonTable: {
          caption: {
            de: 'Nibble-Referenztabelle (Dezimal ↔ Binär ↔ Hexadezimal)',
            en: '4-Bit Nibble Reference Table (Dec ↔ Bin ↔ Hex)',
          },
          headers: [
            { de: 'Dezimal', en: 'Decimal' },
            { de: 'Binär (4 Bit)', en: 'Binary (4-bit)' },
            { de: 'Hex', en: 'Hex' },
            { de: 'Typische IT-Verwendung', en: 'Typical IT Use' },
          ],
          rows: [
            [{ de: '0', en: '0' }, { de: '0000', en: '0000' }, { de: '0', en: '0' }, { de: 'Nullbyte / ungesetzte Flags', en: 'Zero byte / cleared flags' }],
            [{ de: '7', en: '7' }, { de: '0111', en: '0111' }, { de: '7', en: '7' }, { de: 'Linux chmod rwx (4+2+1)', en: 'Linux chmod rwx (4+2+1)' }],
            [{ de: '10', en: '10' }, { de: '1010', en: '1010' }, { de: 'A', en: 'A' }, { de: 'Hex-Ziffer A (0x0A = Line Feed)', en: 'Hex A (0x0A = LF)' }],
            [{ de: '12', en: '12' }, { de: '1100', en: '1100' }, { de: 'C', en: 'C' }, { de: 'CIDR /26 → 192 = 0xC0', en: 'CIDR /26 → 192 = 0xC0' }],
            [{ de: '15', en: '15' }, { de: '1111', en: '1111' }, { de: 'F', en: 'F' }, { de: 'Broadcast-Byte 0xFF = 255', en: 'Broadcast byte 0xFF = 255' }],
          ],
        },
      },
      {
        heading: {
          de: 'Zeichenkodierung: Von ASCII (7-Bit) zu Unicode & UTF-8',
          en: 'Character Encoding: From 7-Bit ASCII to Unicode & UTF-8',
        },
        paragraphs: [
          {
            de: 'Computer speichern auch Text ausschließlich als Bitfolgen. Der historische ASCII-Standard (1963) ordnet 128 Zeichen (7 Bit: 0x00–0x7F) festen Zahlen zu — z. B. „A“ = 65 (0x41), „a“ = 97 (0x61), „0“ = 48 (0x30). Deutsche Umlaute (ä, ö, ü, ß) oder internationale Schriften fehlten in ASCII, weshalb früher konkurrierende 8-Bit-Erweiterungen wie ISO-8859-1 (Latin-1) oder Windows-1252 zu berüchtigten Zeichensalat-Fehlern („Ã¼“ statt „ü“) führten.',
            en: 'Computers also store text as bit patterns. Classic 7-bit ASCII (0x00–0x7F) defines 128 characters (A = 65/0x41, a = 97/0x61, 0 = 48/0x30) but lacked umlauts and non-Latin scripts, leading to conflicting 8-bit encodings like ISO-8859-1 and Windows-1252.',
          },
          {
            de: 'Der heutige weltweite Standard ist Unicode (über 150.000 definierte Codepoints wie U+20AC für €) in der Kodierung UTF-8. Das Geniale an UTF-8: Es arbeitet mit variabler Länge (1 bis 4 Byte pro Zeichen) und ist zu 100 % abwärtskompatibel zu ASCII (alle Zeichen 0–127 belegen exakt 1 Byte mit führender 0). Umlaute wie „ä“ benötigen 2 Byte, das Euro-Zeichen 3 Byte und Emojis 4 Byte.',
            en: 'Today’s global standard is Unicode encoded as UTF-8: variable-length (1–4 bytes per character) and 100% backwards-compatible with ASCII (0–127 use 1 byte). Umlauts take 2 bytes, the Euro sign 3 bytes, and emojis 4 bytes.',
          },
        ],
        deepDive: {
          de: 'IHK-Tipp: Achte auf den Unterschied zwischen Octal (Basis 8, Ziffern 0–7, z. B. chmod 0755) und Hexadezimal (Basis 16, 0xFF, IPv6 & MAC-Adressen). Ein Hex-Zeichen entspricht exakt 4 Bit (1 Nibble), ein Oktal-Zeichen exakt 3 Bit!',
          en: 'IHK tip: Remember 1 hex digit = 4 bits (nibble, used in MAC/IPv6) and 1 octal digit = 3 bits (used in Linux chmod 755).',
        },
      },
    ],
    references: [
      {
        title: { de: 'Dualsystem (Binärsystem) & Stellenwertdarstellung', en: 'Binary Number System' },
        url: 'https://de.wikipedia.org/wiki/Dualsystem',
        source: 'Wikipedia (DE)',
        summary: { de: 'Umrechnungsmethoden (Modulo-Division, Zweierpotenzen) und binäre Arithmetik.', en: 'Conversion methods and binary arithmetic.' },
      },
      {
        title: { de: 'Hexadezimalsystem in der Informatik', en: 'Hexadecimal System' },
        url: 'https://de.wikipedia.org/wiki/Hexadezimalsystem',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Zweierkomplement & UTF-8 Kodierung', en: "Two's Complement & UTF-8" },
        url: 'https://de.wikipedia.org/wiki/UTF-8',
        source: 'Wikipedia (DE)',
        summary: { de: 'Byte-Struktur von UTF-8 und Abwärtskompatibilität zu ASCII.', en: 'UTF-8 byte encoding and ASCII compatibility.' },
      },
    ],
  },

  les_m2_bandwidth_units: {
    extraReadingSections: [
      {
        heading: {
          de: 'Brutto- vs. Nettodatenrate: Protokoll-Overhead & Leitungs-Codierung',
          en: 'Gross vs. Net Throughput: Protocol Overhead & Line Coding',
        },
        paragraphs: [
          {
            de: 'Die beworbene Geschwindigkeit einer Leitung (z. B. 1.000 Mbit/s Gigabit-Ethernet oder 250 Mbit/s VDSL) ist stets die Bruttodatenrate auf Bitübertragungsebene. In der Praxis steht für Nutzdaten (Dateidownload, Backup-Stream) eine geringere Nettodatenrate zur Verfügung, weil jede Schicht des Netzwerkstacks eigene Header hinzufügt: Ein typischer Ethernet-Frame (MTU 1.500 Byte) trägt 18 Byte Ethernet-Header/FCS + 20 Byte Interframe-Gap/Preamble + 20 Byte IPv4-Header + 20 Byte TCP-Header. Von 1.538 Byte auf dem Draht sind also nur 1.460 Byte echte Nutzdaten (≈ 94,9 % Effizienz).',
            en: 'Advertised link speeds (e.g., 1,000 Mbit/s Ethernet) are gross physical rates. Usable payload throughput (net rate) is lower because every protocol layer adds headers: out of 1,538 wire bytes for a standard 1,500-byte MTU frame, only 1,460 bytes are TCP payload (~94.9% efficiency).',
          },
          {
            de: 'Bei Funktechniken (WLAN) oder seriellen Bussen (PCIe, SATA) kommt zusätzlich der Codierungs-Overhead hinzu: SATA nutzt 8b/10b-Codierung (20 % Overhead → aus 6 Gbit/s brutto werden maximal 4,8 Gbit/s = 600 MB/s netto). WLAN arbeitet im Halbduplex mit CSMA/CA, Beacons und ACKs, sodass effektiv meist nur 45–65 % der angezeigten PHY-Rate als TCP-Durchsatz ankommen.',
            en: 'Wireless links and serial buses add line-coding overhead: SATA uses 8b/10b encoding (20% overhead, turning 6 Gbit/s gross into 600 MB/s net), while half-duplex Wi-Fi typically achieves 45–65% of its PHY rate as real TCP throughput.',
          },
        ],
        formulaOrCommand:
          'Netto-Übertragungszeit: t[s] = Dateigröße[Bit] / (Bruttorate[bit/s] · Effizienz)\nBeispiel 10 GiB über 1 Gbit/s (90 % Netto):\n  Größe = 10 · 1024³ · 8 Bit = 85.899.345.920 Bit\n  Rate  = 900.000.000 bit/s  →  t ≈ 95,4 Sekunden',
        comparisonTable: {
          caption: {
            de: 'SI-Dezimalpräfixe (1000ⁿ) vs. IEC-Binärpräfixe (1024ⁿ)',
            en: 'SI Decimal (1000ⁿ) vs. IEC Binary (1024ⁿ) Prefixes',
          },
          headers: [
            { de: 'Stufe', en: 'Scale' },
            { de: 'SI (Dezimal, Basis 1000)', en: 'SI (Decimal, Base 1000)' },
            { de: 'IEC (Binär, Basis 1024)', en: 'IEC (Binary, Base 1024)' },
            { de: 'Abweichung', en: 'Difference' },
          ],
          rows: [
            [{ de: '1', en: '1' }, { de: '1 kB = 1.000 B', en: '1 kB = 1,000 B' }, { de: '1 KiB = 1.024 B', en: '1 KiB = 1,024 B' }, { de: '+2,4 %', en: '+2.4%' }],
            [{ de: '2', en: '2' }, { de: '1 MB = 10⁶ B', en: '1 MB = 10⁶ B' }, { de: '1 MiB = 1.048.576 B', en: '1 MiB = 1,048,576 B' }, { de: '+4,9 %', en: '+4.9%' }],
            [{ de: '3', en: '3' }, { de: '1 GB = 10⁹ B', en: '1 GB = 10⁹ B' }, { de: '1 GiB = 1.073.741.824 B', en: '1 GiB = 1,073,741,824 B' }, { de: '+7,4 %', en: '+7.4%' }],
            [{ de: '4', en: '4' }, { de: '1 TB = 10¹² B', en: '1 TB = 10¹² B' }, { de: '1 TiB = 1.099.511.627.776 B', en: '1 TiB = 1,099,511,627,776 B' }, { de: '+10,0 %', en: '+10.0%' }],
          ],
        },
      },
      {
        heading: {
          de: 'Speicherbedarf von Rastergrafiken, Audio & Video berechnen',
          en: 'Calculating Storage Size for Raster Images, Audio & Video',
        },
        paragraphs: [
          {
            de: 'Eine sehr beliebte IHK-AP1-Aufgabe ist die Berechnung unkomprimierter Mediendaten. Für ein unkomprimiertes Rasterbild (Bitmap) gilt: Speicherbedarf = Breite × Höhe × Farbtiefe (in Bit pro Pixel). Ein Full-HD-Bild (1920 × 1080 Pixel) in 24-Bit-TrueColor (3 Byte/Pixel für RGB) belegt genau 1920 × 1080 × 3 Byte = 6.220.800 Byte ≈ 6,22 MB ≈ 5,93 MiB.',
            en: 'A frequent IHK AP1 task calculates uncompressed media sizes. For a raster image: Size = Width × Height × Color Depth (bits per pixel). A Full-HD (1920 × 1080) 24-bit RGB image uses 1920 × 1080 × 3 = 6,220,800 bytes ≈ 6.22 MB ≈ 5.93 MiB.',
          },
          {
            de: 'Bei unkomprimiertem Video multipliziert man die Einzelbildgröße mit der Bildwiederholrate (fps) und der Laufzeit in Sekunden; bei unkomprimiertem PCM-Audio gilt: Abtastrate (Hz) × Bittiefe × Kanäle × Zeit (s). Eine CD-Audiospur (44.100 Hz × 16 Bit × 2 Kanäle) erzeugt 1.411.200 bit/s (≈ 176,4 kB/s). Erst Verlust-Codecs wie H.265/AV1 oder AAC reduzieren diese Datenflut um den Faktor 20 bis 100.',
            en: 'For raw video, multiply frame size by fps and duration in seconds; for PCM audio, multiply sample rate × bit depth × channels × seconds (CD audio: 44,100 × 16 × 2 = 1,411.2 kbit/s). Lossy codecs like H.265/AV1 or AAC shrink this by 20×–100×.',
          },
        ],
        deepDive: {
          de: 'Achte bei Festplatten-Werbung: Eine „4 TB“-Festplatte hat 4 × 10¹² Byte. Windows zeigt jedoch GiB/TiB (obwohl „TB“ dort steht!) an: 4.000.000.000.000 / 1024⁴ ≈ 3,64 TiB.',
          en: 'Storage vendor trap: A "4 TB" disk holds 4 × 10¹² bytes, which Windows reports as ~3.64 TiB (mislabeled as "TB").',
        },
      },
    ],
    references: [
      {
        title: { de: 'Binärpräfixe nach IEC 80000-13 (KiB, MiB, GiB, TiB)', en: 'IEC Binary Prefixes' },
        url: 'https://de.wikipedia.org/wiki/Bin%C3%A4rpr%C3%A4fix',
        source: 'Wikipedia (DE)',
        summary: { de: 'Normgerechte Abgrenzung zwischen SI-Dezimalpräfixen und binären IEC-Präfixen.', en: 'Standard distinction between SI decimal and IEC binary prefixes.' },
      },
      {
        title: { de: 'Datenübertragungsrate (Bit/s vs. Byte/s)', en: 'Data Transfer Rate' },
        url: 'https://de.wikipedia.org/wiki/Daten%C3%BCbertragungsrate',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_s0_office_word: {
    extraReadingSections: [
      {
        heading: {
          de: 'DIN 5008, Dokumentstruktur & Abschnittswechsel für professionelle Berichte',
          en: 'DIN 5008, Document Structure & Section Breaks for Professional Reports',
        },
        paragraphs: [
          {
            de: 'In Deutschland orientieren sich formale Geschäftsbriefe, Kundenangebote und IHK-Projektdokumentationen an den Schreib- und Gestaltungsregeln der DIN 5008. Dazu gehören einheitliche Seitenränder (typisch links 2,5 cm wegen Lochung/Bindung, rechts 2,0 cm, oben/unten 2,0–2,5 cm), geschützte Leerzeichen (Strg + Shift + Leertaste) zwischen Zahl und Einheit („100 Mbit/s“, „50 €“, „§ 22 BBiG“), damit Einheiten niemals einsam in die nächste Zeile umbrechen, sowie typografisch saubere Gedankenstriche (–) statt Bindestriche (-).',
            en: 'German formal business letters and IHK project documentation follow DIN 5008 formatting rules: consistent margins (typically 2.5 cm left for binding, 2.0 cm right), non-breaking spaces (Ctrl + Shift + Space) between numbers and units ("100 Mbit/s", "50 €") to prevent orphaned units, and proper en-dashes.',
          },
          {
            de: 'Für die IHK-Abschlussdokumentation ist der Unterschied zwischen Seitenumbruch (Strg + Enter) und Abschnittswechsel („Nächste Seite“) entscheidend: Nur ein Abschnittswechsel erlaubt unterschiedliche Kopf-/Fußzeilen und Seitennummerierungen innerhalb derselben Datei — etwa keine Seitenzahl auf dem Deckblatt, römische Ziffern (I, II, III) im Inhaltsverzeichnis, arabische Ziffern (1, 2, 3 …) ab dem Hauptteil und Querformat auf einer einzelnen Seite für ein breites Netzwerkdiagramm!',
            en: 'For IHK documentation, knowing Page Break (Ctrl+Enter) vs. Section Break ("Next Page") is critical: only a Section Break lets you unlink headers/footers ("Link to Previous" off) so the cover page has no page number, front matter uses Roman numerals (I, II), body text restarts at Arabic 1, and wide network diagrams use landscape orientation.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Word-Strukturwerkzeuge für die IHK-Projektdokumentation',
            en: 'Word Structural Tools for IHK Documentation',
          },
          headers: [
            { de: 'Funktion', en: 'Feature' },
            { de: 'Tastenkürzel / Menü', en: 'Shortcut / Menu' },
            { de: 'Praxis-Nutzen', en: 'Practical Purpose' },
          ],
          rows: [
            [
              { de: 'Formatvorlagen (Überschrift 1–3)', en: 'Heading Styles 1–3' },
              { de: 'Start → Formatvorlagen', en: 'Home → Styles' },
              { de: 'Basis für automatisches Inhaltsverzeichnis & PDF-Lesezeichen', en: 'Drives automatic Table of Contents & PDF bookmarks' },
            ],
            [
              { de: 'Abschnittswechsel (Nächste Seite)', en: 'Section Break (Next Page)' },
              { de: 'Layout → Umbrüche', en: 'Layout → Breaks' },
              { de: 'Getrennte Seitenzahlen (römisch/arabisch) & Querformat-Seiten', en: 'Separate numbering (Roman/Arabic) & landscape pages' },
            ],
            [
              { de: 'Beschriftung & Querverweis', en: 'Caption & Cross-Reference' },
              { de: 'Referenzen → Beschriftung', en: 'References → Insert Caption' },
              { de: 'Automatisches Abbildungsverzeichnis & dynamische „siehe Abb. 3“', en: 'Auto list of figures & dynamic figure references' },
            ],
            [
              { de: 'Alle Felder aktualisieren', en: 'Update All Fields' },
              { de: 'Strg + A, dann F9', en: 'Ctrl + A, then F9' },
              { de: 'Aktualisiert Verzeichnisse & Seitenzahlen vor PDF-Export', en: 'Refreshes TOC and cross-references before PDF export' },
            ],
          ],
        },
      },
      {
        heading: {
          de: 'Seriendruck, Änderungsverfolgung & barrierefreier PDF/A-Export',
          en: 'Mail Merge, Track Changes & Accessible PDF/A Export',
        },
        paragraphs: [
          {
            de: 'Im IT-Alltag spart Word über Seriendruck (Mail Merge) enorm viel Zeit: Eine einzige Brief- oder Zugangsdaten-Vorlage wird mit einer Excel- oder CSV-Datenquelle verknüpft, sodass Word automatisch hunderte personalisierte Onboarding-Schreiben generiert. Über „Überprüfen → Änderungen nachverfolgen“ (Track Changes) und Kommentare können Ausbilder und Fachabteilungen Dokumentationen korrigieren, ohne Originalformulierungen zu verlieren.',
            en: 'In daily IT operations, Mail Merge connects a single template to an Excel/CSV list to generate personalized onboarding letters. Track Changes and comments let reviewers propose edits without overwriting originals.',
          },
          {
            de: 'Vor der Abgabe bei der IHK oder Kunden muss das Dokument über „Speichern unter → PDF → Optionen: Textmarken aus Überschriften erstellen“ exportiert werden. Prüfe vor dem Export immer die ausgeblendeten Formatierungszeichen (¶-Symbol, Strg + Shift + *), um versehentliche Mehrfach-Leerzeilen oder doppelte Leerzeichen zu beseitigen.',
            en: 'Before submitting to IHK or clients, export to PDF with "Create bookmarks using Headings" enabled and toggle formatting marks (¶) to catch stray empty paragraphs or double spaces.',
          },
        ],
        deepDive: {
          de: 'Vergiss vor dem finalen PDF-Export niemals den Dreiklang: Strg+A → F9 („Gesamtes Verzeichnis aktualisieren“) → Seitenumbruch-Kontrolle gegen „Schusterjungen“ (erste Zeile allein unten) und „Hurenkinder“ (letzte Zeile allein oben) über Absatz → Zeilen- und Seitenumbruch → Absatzkontrolle!',
          en: 'Before final PDF export: Ctrl+A → F9 (update entire TOC) and enable Widow/Orphan control in paragraph settings.',
        },
      },
    ],
    references: [
      {
        title: { de: 'DIN 5008 — Schreib- und Gestaltungsregeln für Textverarbeitung', en: 'DIN 5008 German Formatting Standard' },
        url: 'https://de.wikipedia.org/wiki/DIN_5008',
        source: 'Wikipedia (DE)',
        summary: { de: 'Regeln zu Leerzeichen, Datumsformat (ISO 8601), Zahlen, Einheiten und Briefgestaltung.', en: 'Rules for spacing, ISO 8601 dates, numbers, units, and letter layout.' },
      },
      {
        title: { de: 'Microsoft Support: Formatvorlagen und Inhaltsverzeichnisse in Word', en: 'Microsoft Support: Styles & TOC in Word' },
        url: 'https://support.microsoft.com/de-de/office/einf%C3%BCgen-eines-inhaltsverzeichnisses-882e8564-0edb-435e-84b5-1d8552ccf0c0',
        source: 'Microsoft Support',
      },
    ],
  },

  les_s0_office_excel_basics: {
    extraReadingSections: [
      {
        heading: {
          de: 'Relative, absolute und gemischte Zellbezüge ($A$1, $A1, A$1) meistern',
          en: 'Mastering Relative, Absolute, and Mixed Cell References ($A$1, $A1, A$1)',
        },
        paragraphs: [
          {
            de: 'Der häufigste Fehler in Excel-Prüfungen und betrieblichen Kalkulationen (z. B. Bezugskalkulation mit 19 % MwSt. oder Stundensatz-Tabelle) entsteht beim Herunterziehen einer Formel mit dem Ausfüllkästchen. Relative Bezüge (A2) wandern Zeile für Zeile und Spalte für Spalte mit. Steht der Mehrwertsteuersatz aber fest in Zelle B1, muss er mit dem Dollarzeichen fixiert werden ($B$1 — Schnelltaste F4 in der Bearbeitungsleiste).',
            en: 'The most frequent error in spreadsheet calculations happens when dragging formulas down. Relative references (A2) shift automatically, whereas fixed constants like a 19% VAT rate in B1 must be locked with dollar signs ($B$1, toggled via F4).',
          },
          {
            de: 'Noch eleganter sind gemischte Bezüge für zweidimensionale Preismatrizen (z. B. Rabattstaffeln oben in Zeile 1 und Stückzahlen links in Spalte A): Mit „=$A2*(1-B$1)“ bleibt beim Kopieren nach rechts die Spalte A fixiert und beim Kopieren nach unten die Zeile 1 fixiert. Eine einzige Formel füllt so sofort eine gesamte 10×10-Matrix fehlerfrei aus.',
            en: 'Mixed references unlock 2D pricing matrices: with "=$A2*(1-B$1)", copying across keeps column A fixed while copying down keeps row 1 fixed — one formula populates an entire matrix.',
          },
        ],
        formulaOrCommand:
          'Relativ:  =B2*C2           (wandert beim Kopieren in Spalte & Zeile)\nAbsolut:  =B2*$F$1         (Spalte F und Zeile 1 bleiben starr — Taste F4)\nGemischt: =$A2*B$1         (Spalte A fest, Zeile 1 fest — ideal für Matrizen)\nVerschachtelte WENN: =WENN(B2>=92;"Note 1";WENN(B2>=81;"Note 2";"Prüfen"))',
        comparisonTable: {
          caption: {
            de: 'Typische Excel-Fehlermeldungen & schnelle Diagnose',
            en: 'Common Excel Error Codes & Diagnosis',
          },
          headers: [
            { de: 'Fehlercode', en: 'Error Code' },
            { de: 'Ursache', en: 'Root Cause' },
            { de: 'Lösung', en: 'Fix' },
          ],
          rows: [
            [{ de: '#DIV/0!', en: '#DIV/0!' }, { de: 'Division durch 0 oder leere Zelle', en: 'Division by zero or empty cell' }, { de: 'Mit =WENNFEHLER(A2/B2; 0) abfangen', en: 'Wrap with IFERROR(A2/B2, 0)' }],
            [{ de: '#WERT!', en: '#VALUE!' }, { de: 'Rechenoperation mit Text statt Zahl (z. B. „10 €“)', en: 'Arithmetic on text instead of number' }, { de: 'Nur reine Zahlen eingeben, Währung als Zellformat', en: 'Store plain numbers and apply currency format' }],
            [{ de: '#NAME?', en: '#NAME?' }, { de: 'Tippfehler im Funktionsnamen oder fehlende Anführungszeichen', en: 'Misspelled function or unquoted text' }, { de: 'Deutschen Funktionsnamen prüfen (SUMME statt SUM)', en: 'Check localized function spelling & quotes' }],
            [{ de: '#BEZUG!', en: '#REF!' }, { de: 'Referenzierte Spalte oder Zeile wurde gelöscht', en: 'Referenced row or column was deleted' }, { de: 'Formelbezug korrigieren oder Rückgängig', en: 'Repair cell reference' }],
            [{ de: '######', en: '######' }, { de: 'Spalte zu schmal für Zahl/Datum (kein Formelfehler)', en: 'Column too narrow (not a formula error)' }, { de: 'Doppelklick auf Spaltentrennlinie', en: 'Double-click column border to autofit' }],
          ],
        },
      },
      {
        heading: {
          de: 'Zahlenformate, Datumsarithmetik & bedingte Formatierung',
          en: 'Number Formatting, Date Arithmetic & Conditional Formatting',
        },
        paragraphs: [
          {
            de: 'Excel speichert Datumsangaben intern als fortlaufende ganze Zahlen (Seriennummer 1 = 01.01.1900) und Uhrzeiten als Dezimalbrüche eines Tages (0,5 = 12:00 Uhr, 0,25 = 06:00 Uhr). Genau deshalb kannst du mit „=B2-A2“ direkt die Anzahl der Projekttage zwischen Start- und Enddatum berechnen oder Arbeitsstunden addieren (Format „[hh]:mm“ für Summen über 24 Stunden!).',
            en: 'Excel stores dates as sequential serial numbers (1 = Jan 1, 1900) and times as fractions of a day (0.5 = 12:00). Subtracting two dates directly yields elapsed days, and "[hh]:mm" formats total durations over 24 hours.',
          },
          {
            de: 'Für betriebliche Auswertungen trennt man konsequent zwischen Rohdaten-Wert und Anzeigeformat: Eine Zelle enthält z. B. 0,19 (formatiert als Prozent „19 %“), niemals den Text „19%“. Mit der bedingten Formatierung lassen sich SLA-Überschreitungen, Budget-Warnungen oder kritische Restlaufzeiten automatisch farblich hervorheben.',
            en: 'Always separate raw numeric values from display formats (store 0.19 formatted as 19%), and apply Conditional Formatting to highlight SLA breaches or budget overruns automatically.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Tabellenkalkulation — Zellbezüge & Funktionsprinzip', en: 'Spreadsheet Fundamentals' },
        url: 'https://de.wikipedia.org/wiki/Tabellenkalkulation',
        source: 'Wikipedia (DE)',
        summary: { de: 'Aufbau von Arbeitsmappen, relative/absolute Adressierung und Neuberechnungslogik.', en: 'Workbook structure, addressing modes, and recalculation.' },
      },
      {
        title: { de: 'Microsoft Support: Excel-Funktionen nach Kategorie', en: 'Microsoft Support: Excel Functions' },
        url: 'https://support.microsoft.com/de-de/office/excel-funktionen-nach-kategorie-5f91f4e9-7b42-46d2-9bd1-63f26a86c0eb',
        source: 'Microsoft Support',
      },
    ],
  },

  les_s0_office_excel_data: {
    extraReadingSections: [
      {
        heading: {
          de: 'SVERWEIS vs. XVERWEIS vs. INDEX/VERGLEICH im direkten Technikvergleich',
          en: 'VLOOKUP vs. XLOOKUP vs. INDEX/MATCH Technical Comparison',
        },
        paragraphs: [
          {
            de: 'In großen IT-Inventarlisten (Asset-Tag → Standort, Artikelnummer → Einkaufspreis) verknüpfen Verweisfunktionen getrennte Tabellen wie ein Datenbank-JOIN. Der klassische SVERWEIS(Suchkriterium; Matrix; Spaltenindex; FALSCH) hat zwei gefürchtete Schwächen: Er sucht ausschließlich in der allerersten Spalte der Matrix (kein Rückwärtssuchen nach links) und bricht sofort, sobald jemand eine Spalte in der Matrix einfügt, weil der Spaltenindex starr als Zahl codiert ist.',
            en: 'In IT asset registers, lookup functions join separate tables like SQL JOINs. Classic VLOOKUP has two major weaknesses: it can only search the leftmost column of the range, and inserting a column breaks the hard-coded column index.',
          },
          {
            de: 'Der moderne XVERWEIS (ab Excel 2021 / Microsoft 365) löst beide Probleme sauber: Suchmatrix und Rückgabematrix werden getrennt angegeben (auch nach links!), die exakte Übereinstimmung ist standardmäßig aktiv (keine vergessene „FALSCH“-Angabe mehr!), und ein optionaler vierter Parameter fängt fehlende Treffer direkt ohne verschachteltes WENNFEHLER ab. Für ältere Excel-Versionen bleibt die Kombination INDEX(Rückgabespalte; VERGLEICH(Suchwert; Suchspalte; 0)) der Goldstandard.',
            en: 'Modern XLOOKUP (Excel 2021 / M365) solves both: search and return ranges are separate (even left-lookup), exact match is the default, and a built-in if_not_found argument replaces IFERROR. For legacy Excel, INDEX/MATCH remains the gold standard.',
          },
        ],
        formulaOrCommand:
          'SVERWEIS: =SVERWEIS(A2; $G$2:$J$100; 3; FALSCH)\nXVERWEIS: =XVERWEIS(A2; $G$2:$G$100; $I$2:$I$100; "Nicht gefunden")\nINDEX/VG: =INDEX($I$2:$I$100; VERGLEICH(A2; $G$2:$G$100; 0))\nSUMMEWENNS: =SUMMEWENNS(Betrag; Abteilung; "IT"; Jahr; 2026)',
        comparisonTable: {
          caption: {
            de: 'Verweisfunktionen in Excel im Vergleich',
            en: 'Excel Lookup Functions Compared',
          },
          headers: [
            { de: 'Funktion', en: 'Function' },
            { de: 'Suche nach links', en: 'Left Lookup' },
            { de: 'Standard-Modus', en: 'Default Match' },
            { de: 'Spalteneinfügen-sicher', en: 'Insert-Column Safe' },
          ],
          rows: [
            [{ de: 'SVERWEIS (VLOOKUP)', en: 'VLOOKUP' }, { de: 'Nein', en: 'No' }, { de: 'Ungefähr (WAHR) — Falle!', en: 'Approximate (TRUE) — Trap!' }, { de: 'Nein (starrer Index)', en: 'No (hard-coded index)' }],
            [{ de: 'INDEX + VERGLEICH', en: 'INDEX + MATCH' }, { de: 'Ja', en: 'Yes' }, { de: 'Explizit 0 für exakt', en: 'Explicit 0 for exact' }, { de: 'Ja', en: 'Yes' }],
            [{ de: 'XVERWEIS (XLOOKUP)', en: 'XLOOKUP' }, { de: 'Ja', en: 'Yes' }, { de: 'Exakt (0) — sicher!', en: 'Exact (0) — safe!' }, { de: 'Ja', en: 'Yes' }],
          ],
        },
      },
      {
        heading: {
          de: 'Intelligente Tabellen (Strg + T), PivotTables & Datenbereinigung',
          en: 'Structured Tables (Ctrl + T), PivotTables & Data Hygiene',
        },
        paragraphs: [
          {
            de: 'Bevor du eine PivotTable erstellst, solltest du Rohdaten immer mit Strg + T als „Intelligente Tabelle“ formatieren. Dadurch wächst der Datenbereich automatisch mit jeder neuen Zeile mit, Formeln werden in lesbarer Struktur-Syntax (z. B. =[@Menge]*[@Preis]) vererbt und PivotTables beziehen neue Datensätze nach einem Klick auf „Alle aktualisieren“ sofort ein.',
            en: 'Always convert raw lists into structured Excel Tables (Ctrl + T) before building PivotTables. Ranges expand automatically when rows are appended, and structured references (=[@Qty]*[@Price]) stay readable.',
          },
          {
            de: 'Saubere Rohdaten für PivotTables folgen drei strengen Regeln: genau eine eindeutige Kopfzeile ohne verbundene Zellen, keine leeren Zwischenzeilen oder manuelle Zwischensummen im Datenblock und einheitliche Datentypen pro Spalte. Mit „Daten → Text in Spalten“ oder Power Query lassen sich CSV-Exporte aus Monitoring-Systemen (Semikolon-getrennt, UTF-8) sauber importieren.',
            en: 'Clean Pivot source data obeys three rules: one unique header row without merged cells, no blank separator rows or manual subtotals, and uniform data types per column. Use Power Query for repeatable UTF-8 CSV imports.',
          },
        ],
        deepDive: {
          de: 'IHK-Falle bei SVERWEIS: Fehlt das 4. Argument („FALSCH“ bzw. 0), nutzt Excel automatisch die ungefähre Suche („WAHR“). Bei unsortierten Artikelnummern liefert das ohne Fehlermeldung komplett falsche Preise!',
          en: 'IHK VLOOKUP trap: Omitting the 4th argument (FALSE/0) defaults to approximate match, silently returning wrong prices on unsorted IDs.',
        },
      },
    ],
    references: [
      {
        title: { de: 'Pivot-Tabelle — Mehrdimensionale Datenanalyse', en: 'Pivot Table Overview' },
        url: 'https://de.wikipedia.org/wiki/Pivot-Tabelle',
        source: 'Wikipedia (DE)',
        summary: { de: 'Funktionsweise von Zeilen-, Spalten-, Filter- und Wertefeldern in der Datenanalyse.', en: 'How row, column, filter, and value fields aggregate datasets.' },
      },
      {
        title: { de: 'Microsoft Support: XVERWEIS-Funktion', en: 'Microsoft Support: XLOOKUP' },
        url: 'https://support.microsoft.com/de-de/office/xverweis-funktion-b7fd680e-6d10-43e6-84f9-88eae8bf5929',
        source: 'Microsoft Support',
      },
    ],
  },

  les_s0_office_powerpoint: {
    extraReadingSections: [
      {
        heading: {
          de: 'Folienmaster, Corporate Design & kognitive Entlastung (Dual-Coding)',
          en: 'Slide Master, Corporate Design & Cognitive Load (Dual-Coding)',
        },
        paragraphs: [
          {
            de: 'Ein professioneller Vortrag entsteht niemals durch manuelles Formatieren jeder einzelnen Folie. Im Folienmaster (Ansicht → Folienmaster) definierst du einmalig das Grundlayout: Unternehmenslogo, Schriftarten (serifenlose Sans-Serif wie Segoe UI, Calibri oder Inter ab mindestens 18–20 pt für Fließtext), Farbschema mit hohem Kontrast (WCAG ≥ 4,5:1 auch bei hellem Beamer-Licht), Kopf-/Fußzeile und automatische Foliennummerierung („Folie 4 / 12“).',
            en: 'Professional decks never style slides manually. In Slide Master (View → Slide Master) you define logo placement, sans-serif fonts (≥ 18–20 pt body text), high-contrast palette suitable for bright projectors, and slide numbering ("4 / 12") once.',
          },
          {
            de: 'Aus der Kognitionspsychologie (Mayer’s Multimedia-Prinzip) ist belegt, dass Zuhörer nicht gleichzeitig dichten Fließtext lesen und einem Sprecher zuhören können — beide Kanäle konkurrieren im sprachlichen Arbeitsgedächtnis. Gute IT-Folien nutzen deshalb „Dual Coding“: Ein klares Architektur-Schaubild (z. B. Vorher/Nachher-Netzplan, Balkendiagramm zur Kostenamortisation) auf der Folie, begleitet von wenigen Anker-Stichpunkten (maximal 5–6 Punkte à 5–6 Wörter), während du die fachlichen Zusammenhänge frei vorträgst.',
            en: 'Cognitive load research shows audiences cannot read dense paragraphs while listening simultaneously. Effective IT slides apply Dual Coding: a clear diagram (before/after topology, ROI bar chart) plus concise anchor bullets while you explain verbally.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Zeit- und Dramaturgieplan für die 15-Minuten-IHK-Präsentation',
            en: '15-Minute IHK Capstone Presentation Blueprint',
          },
          headers: [
            { de: 'Abschnitt', en: 'Segment' },
            { de: 'Zeitbudget', en: 'Time' },
            { de: 'Zielgruppe & Kerninhalt', en: 'Audience & Core Content' },
          ],
          rows: [
            [{ de: '1. Einstieg & Auftrag', en: '1. Intro & Scope' }, { de: '2 Min.', en: '2 min' }, { de: 'Betrieb, Ausgangslage (Ist-Zustand), klares Projektziel', en: 'Company context, current state, project goal' }],
            [{ de: '2. Analyse & Auswahl', en: '2. Analysis & Selection' }, { de: '3 Min.', en: '3 min' }, { de: 'Anforderungen, Nutzwertanalyse / Vergleich, Wirtschaftlichkeit', en: 'Requirements, weighted scoring matrix, ROI' }],
            [{ de: '3. Technische Umsetzung', en: '3. Technical Realization' }, { de: '6 Min.', en: '6 min' }, { de: 'Architektur-Schaubild, Security, Tests, gelöste Probleme', en: 'Architecture diagram, security, testing, challenges' }],
            [{ de: '4. Ergebnis & Fazit', en: '4. Outcome & Conclusion' }, { de: '3 Min.', en: '3 min' }, { de: 'Soll/Ist-Abgleich, Zeit/Kosten, Lessons Learned, Ausblick', en: 'Target vs. actual, time/budget, lessons learned' }],
            [{ de: '5. Puffer / Übergang', en: '5. Buffer / Handover' }, { de: '1 Min.', en: '1 min' }, { de: 'Saubere Schlussfolie („Vielen Dank — ich freue mich auf Ihre Fragen“)', en: 'Clean closing slide transitioning to Q&A' }],
          ],
        },
      },
      {
        heading: {
          de: 'Präsentations-Technik: Referentenansicht, Medienbruch & Notfall-Backup',
          en: 'Delivery Tech: Presenter View, Media Strategy & Contingency Backup',
        },
        paragraphs: [
          {
            de: 'In der Referentenansicht (Alt + F5) siehst du auf deinem Laptop die aktuelle Folie, eine Vorschau der nächsten Folie, deine Stichwort-Notizen und die laufende Stoppuhr, während der Prüfungsausschuss über den Beamer nur die reine Vollbildfolie sieht. Wichtige Tastenkürzel während des Vortrags: „B“ schaltet den Beamer schwarz (um die volle Aufmerksamkeit auf dich oder ein Flipchart zu lenken), „Zahl + Enter“ springt direkt zu einer bestimmten Backup-Folie im anschließenden Fachgespräch!',
            en: 'Presenter View (Alt + F5) displays current slide, next slide, speaker notes, and timer on your screen while the projector shows full-screen slides. Press "B" to black out the screen during discussion, or type a slide number + Enter to jump directly to appendix backup slides during Q&A.',
          },
          {
            de: 'Profis planen stets redundant: Speichere die Präsentation sowohl als .pptx (mit eingebetteten Schriftarten) als auch als PDF auf zwei getrennten Medien (USB-Stick + lokaler Laptop) und lege 3–5 versteckte Backup-Folien (z. B. Detail-Kostenrechnung, VLAN-Tabelle, Firewall-Regelwerk) hinter der Schlussfolie an, falls die Prüfer im Fachgespräch tief nachfragen.',
            en: 'Always carry redundant copies (.pptx with embedded fonts + PDF on laptop and USB) and prepare 3–5 hidden backup slides (detailed cost sheet, VLAN plan, firewall rules) after your closing slide for deep Q&A questions.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Präsentationsprogramm & Folienmaster-Konzept', en: 'Presentation Software & Slide Master' },
        url: 'https://de.wikipedia.org/wiki/Pr%C3%A4sentationsprogramm',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Multimediales Lernen (Kognitive Belastung & Dual-Coding)', en: 'Cognitive Theory of Multimedia Learning' },
        url: 'https://de.wikipedia.org/wiki/Kognitive_Theorie_des_multimedialen_Lernens',
        source: 'Wikipedia (DE)',
        summary: { de: 'Warum Schaubilder + freier Vortrag deutlich wirksamer sind als Textwüsten.', en: 'Why visuals plus spoken narration outperform text-heavy slides.' },
      },
    ],
  },

  les_s0_windows11: {
    extraReadingSections: [
      {
        heading: {
          de: 'Windows-Architektur: Kernel-Mode, User-Mode, Registry & NTFS',
          en: 'Windows Architecture: Kernel Mode, User Mode, Registry & NTFS',
        },
        paragraphs: [
          {
            de: 'Windows 11 basiert auf dem modernen Windows-NT-Kernel und trennt strikt zwischen dem privilegierten Kernel-Mode (Ring 0: Hardware Abstraction Layer HAL, Treiber, Speicher- und Prozessmanager) und dem geschützten User-Mode (Ring 3: Benutzeranwendungen wie Browser, Office, Explorer). Stürzt eine App im User-Mode ab, beendet Windows sauber nur diesen Prozess; ein fehlerhafter Treiber im Kernel-Mode führt hingegen zum Schutzstopp (BSOD / Stopcode) mit Speicherabbild (Minidump unter C:\\Windows\\Minidump).',
            en: 'Windows 11 runs on the Windows NT kernel with strict separation between privileged Kernel Mode (Ring 0: HAL, drivers, memory/process manager) and isolated User Mode (Ring 3: applications). A crashing user app terminates cleanly, whereas a faulty kernel driver triggers a stop error (BSOD) and writes a crash dump.',
          },
          {
            de: 'Zentrale Konfigurationsdatenbank von Windows ist die Registry (regedit.exe), strukturiert in Wurzelzweige (Hives): HKEY_LOCAL_MACHINE (HKLM) speichert systemweite Hardware- und Software-Einstellungen für alle Benutzer, HKEY_CURRENT_USER (HKCU) die Einstellungen des aktuell angemeldeten Kontos. Das Standard-Dateisystem NTFS bietet Journaling (Schutz vor Dateisystem-Korruption bei Stromausfall), granulare Zugriffslisten (ACLs), Dateikomprimierung, Schattenkopien (VSS) und Verschlüsselung (EFS / BitLocker).',
            en: 'The Windows Registry (regedit.exe) stores configuration hierarchically: HKLM holds machine-wide settings while HKCU holds per-user preferences. NTFS provides crash-resilient journaling, granular ACL permissions, Volume Shadow Copies (VSS), and BitLocker integration.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Zentrale Windows-11-Diagnosewerkzeuge für den IT-Support',
            en: 'Core Windows 11 Diagnostics Tools for IT Support',
          },
          headers: [
            { de: 'Werkzeug', en: 'Tool' },
            { de: 'Startbefehl (Win+R)', en: 'Run Command' },
            { de: 'Einsatzgebiet in der Praxis', en: 'Practical Use Case' },
          ],
          rows: [
            [{ de: 'Ereignisanzeige', en: 'Event Viewer' }, { de: 'eventvwr.msc', en: 'eventvwr.msc' }, { de: 'Analyse von Anwendungs-, System- und Sicherheits-Logs (Event-IDs)', en: 'Analyze Application, System, and Security event logs' }],
            [{ de: 'Dienste-Verwaltung', en: 'Services' }, { de: 'services.msc', en: 'services.msc' }, { de: 'Starttyp (Automatisch/Manuell/Deaktiviert) & Dienst-Neustarts', en: 'Startup types and restarting hung services' }],
            [{ de: 'Ressourcenmonitor', en: 'Resource Monitor' }, { de: 'resmon.exe', en: 'resmon.exe' }, { de: 'Live-Engpässe bei CPU, Datenträger-I/O, TCP-Ports & RAM-Fehlern', en: 'Live CPU, Disk I/O, TCP port, and memory bottleneck analysis' }],
            [{ de: 'Geräte-Manager', en: 'Device Manager' }, { de: 'devmgmt.msc', en: 'devmgmt.msc' }, { de: 'Treiberversionen, Hardware-IDs (VEN/DEV) & Fehlercodes', en: 'Driver versions, PCI hardware IDs, error codes' }],
            [{ de: 'Datenträgerverwaltung', en: 'Disk Management' }, { de: 'diskmgmt.msc', en: 'diskmgmt.msc' }, { de: 'GPT-Partitionierung, NTFS-Formatierung & Laufwerksbuchstaben', en: 'GPT partitioning, NTFS formatting, drive letters' }],
          ],
        },
      },
      {
        heading: {
          de: 'Sicherheitsfundament von Windows 11: TPM 2.0, Secure Boot, UAC & BitLocker',
          en: 'Windows 11 Security Foundation: TPM 2.0, Secure Boot, UAC & BitLocker',
        },
        paragraphs: [
          {
            de: 'Windows 11 verlangt zwingend UEFI mit Secure Boot und ein Trusted Platform Module (TPM 2.0). Secure Boot prüft bereits vor dem Start des Betriebssystems die kryptografische Signatur des Bootloaders gegen vertrauenswürdige Schlüssel in der UEFI-Firmware und verhindert so Bootkits. Das TPM 2.0 ist ein dedizierter Sicherheitschip (oder Firmware-TPM in der CPU), der kryptografische Schlüssel sicher verwahrt — unter anderem für Windows Hello for Business und die Laufwerksverschlüsselung BitLocker (AES-XTS-128/256).',
            en: 'Windows 11 mandates UEFI Secure Boot and TPM 2.0. Secure Boot verifies bootloader signatures before OS launch to block bootkits, while TPM 2.0 securely seals keys for Windows Hello and BitLocker full-disk encryption (AES-XTS-128/256).',
          },
          {
            de: 'Im täglichen Betrieb schützt die Benutzerkontensteuerung (UAC) nach dem Prinzip der minimalen Rechte (Least Privilege): Selbst ein Mitglied der Administratoren-Gruppe arbeitet im Alltag mit einem gefilterten Standard-Token und muss administrative Änderungen bewusst bestätigen („Consent Prompt“). Ergänzend kapselt Virtualization-Based Security (VBS) mit Kernisolierung / Speicher-Integrität (HVCI) sicherheitskritische Kernel-Prozesse hardwaregestützt ab.',
            en: 'User Account Control (UAC) enforces Least Privilege by running admin sessions with a filtered standard token until elevation is confirmed. Virtualization-Based Security (VBS) and HVCI further isolate kernel integrity using hardware virtualization.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Microsoft Windows 11 — Systemanforderungen & Architektur', en: 'Windows 11 Overview' },
        url: 'https://de.wikipedia.org/wiki/Microsoft_Windows_11',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Trusted Platform Module (TPM 2.0) & BitLocker', en: 'TPM & Hardware Security' },
        url: 'https://de.wikipedia.org/wiki/Trusted_Platform_Module',
        source: 'Wikipedia (DE)',
        summary: { de: 'Funktionsweise von Hardware-Schlüsselspeichern, Attestation und Laufwerksverschlüsselung.', en: 'Hardware key storage, attestation, and disk encryption.' },
      },
      {
        title: { de: 'Microsoft Learn: Windows 11 Sicherheitsübersicht', en: 'Microsoft Learn: Windows 11 Security' },
        url: 'https://learn.microsoft.com/de-de/windows/security/',
        source: 'Microsoft Learn',
      },
    ],
  },

  les_s0_hardware_pc: {
    extraReadingSections: [
      {
        heading: {
          de: 'Von-Neumann-Architektur, CPU-Befehlszyklus & Speicherhierarchie',
          en: 'Von Neumann Architecture, CPU Instruction Cycle & Memory Hierarchy',
        },
        paragraphs: [
          {
            de: 'Fast jeder heutige PC und Server folgt der Von-Neumann-Architektur: Steuerwerk (Control Unit), Rechenwerk (ALU), Arbeitsspeicher (RAM — speichert Programme UND Daten gemeinsam) und Ein-/Ausgabewerk (I/O) kommunizieren über drei Bussysteme — den Datenbus (überträgt Nutzdaten), den Adressbus (bestimmt die Speicheradresse; 64 Bit adressieren theoretisch 16 Exbibyte) und den Steuerbus (Lese-/Schreibsignale, Takt, Interrupts).',
            en: 'Almost every modern PC and server follows the Von Neumann architecture: Control Unit, ALU, main memory (holding both code and data), and I/O connected via Data, Address, and Control buses.',
          },
          {
            de: 'Jeder Maschinenbefehl durchläuft den klassischen Zyklus Fetch (Befehl aus RAM/Cache holen) → Decode (im Steuerwerk entschlüsseln) → Execute (in der ALU ausführen) → Writeback (Ergebnis zurückschreiben). Da moderner DDR5-RAM (~70 ns Latenz) hunderte Taktzyklen langsamer ist als eine 5-GHz-CPU (0,2 ns pro Takt), überbrückt die Speicherhierarchie diese Lücke („Von-Neumann-Flaschenhals“) mit mehrstufigen SRAM-Caches: winziger, extrem schneller L1-Cache pro Kern (~1 ns), L2-Cache pro Kern (~4 ns) und gemeinsamer L3-Cache (~12 ns).',
            en: 'Each instruction executes through Fetch → Decode → Execute → Writeback. Because DDR5 RAM (~70 ns) is hundreds of cycles slower than a 5 GHz CPU (0.2 ns/cycle), multi-level SRAM caches (L1 ~1 ns, L2 ~4 ns, shared L3 ~12 ns) bridge the Von Neumann bottleneck.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Speicherhierarchie & Schnittstellen moderner Systeme',
            en: 'Memory Hierarchy & Modern Storage Interfaces',
          },
          headers: [
            { de: 'Ebene / Schnittstelle', en: 'Tier / Interface' },
            { de: 'Typische Latenz / Durchsatz', en: 'Latency / Bandwidth' },
            { de: 'Flüchtigkeit & Merkmal', en: 'Volatility & Trait' },
          ],
          rows: [
            [{ de: 'CPU-Register & L1/L2/L3 Cache', en: 'Registers & L1/L2/L3 Cache' }, { de: '0,2–15 ns · > 500 GB/s', en: '0.2–15 ns · > 500 GB/s' }, { de: 'Flüchtig (SRAM), direkt auf CPU-Die', en: 'Volatile SRAM on CPU die' }],
            [{ de: 'DDR5-RAM (Dual-Channel / ECC)', en: 'DDR5 RAM (Dual-Channel / ECC)' }, { de: '~60–80 ns · ~70–100 GB/s', en: '~60–80 ns · ~70–100 GB/s' }, { de: 'Flüchtig (DRAM), Server mit ECC-Fehlerkorrektur', en: 'Volatile DRAM; ECC error correction in servers' }],
            [{ de: 'NVMe SSD (PCIe 4.0 ×4, M.2)', en: 'NVMe SSD (PCIe 4.0 ×4)' }, { de: '~20–80 µs · bis ~7.000 MB/s', en: '~20–80 µs · up to ~7,000 MB/s' }, { de: 'Nichtflüchtig (NAND-Flash), 64K Queues', en: 'Non-volatile NAND, 64K parallel queues' }],
            [{ de: 'SATA-III SSD (AHCI)', en: 'SATA-III SSD (AHCI)' }, { de: '~100 µs · max. ~550 MB/s', en: '~100 µs · max ~550 MB/s' }, { de: 'Nichtflüchtig, begrenzt auf 1 Queue (32 Befehle)', en: 'Non-volatile, single queue (32 commands)' }],
            [{ de: 'HDD (7.200 rpm, Magnetscheibe)', en: 'HDD (7,200 rpm)' }, { de: '~5–12 ms · ~180–250 MB/s', en: '~5–12 ms · ~180–250 MB/s' }, { de: 'Nichtflüchtig, günstig pro TB für Archiv/Backup', en: 'Non-volatile, low €/TB for archives' }],
          ],
        },
      },
      {
        heading: {
          de: 'UEFI-Bootprozess, PCIe-Lanes, ECC-RAM & Formfaktoren',
          en: 'UEFI Boot Sequence, PCIe Lanes, ECC Memory & Form Factors',
        },
        paragraphs: [
          {
            de: 'Nach dem Einschalten prüft die Hauptplatine per Power-Good-Signal die stabilen Spannungen des ATX-Netzteils. Anschließend führt die UEFI-Firmware den POST (Power-On Self-Test) durch, initialisiert RAM, PCIe-Geräte und NVMe-Controller, prüft bei aktivem Secure Boot die Bootloader-Signatur und lädt aus der EFI System Partition (ESP, FAT32 auf einer GPT-Festplatte) den OS-Bootmanager (z. B. bootmgfw.efi oder GRUB).',
            en: 'At power-on, UEFI runs POST (Power-On Self-Test), initializes RAM and PCIe devices, validates bootloader signatures if Secure Boot is active, and loads the OS bootloader (bootmgfw.efi or GRUB) from the FAT32 EFI System Partition on a GPT disk.',
          },
          {
            de: 'Im Serverbereich unterscheidet sich Hardware deutlich von Consumer-PCs: ECC-RAM (Error-Correcting Code, 72 Bit statt 64 Bit Busbreite) erkennt 2-Bit-Fehler und korrigiert 1-Bit-Speicherfehler (z. B. durch kosmische Strahlung) im laufenden Betrieb ohne Absturz. PCIe-Lanes skalieren von ×1 bis ×16 (PCIe 4.0 ≈ 2 GB/s pro Lane, PCIe 5.0 ≈ 4 GB/s pro Lane). Server-Gehäuse werden in 19-Zoll-Höheneinheiten (1 HE / 1U = 44,45 mm) mit redundanten Hot-Swap-Netzteilen verbaut.',
            en: 'Enterprise servers add ECC RAM (correcting single-bit flips on the fly), scalable PCIe lanes (PCIe 4.0 ~2 GB/s/lane, PCIe 5.0 ~4 GB/s/lane), and 19-inch rackmount chassis measured in Rack Units (1U = 44.45 mm) with redundant hot-swap PSUs.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Von-Neumann-Architektur — Aufbau eines Rechners', en: 'Von Neumann Architecture' },
        url: 'https://de.wikipedia.org/wiki/Von-Neumann-Architektur',
        source: 'Wikipedia (DE)',
        summary: { de: 'Zusammenspiel von Steuerwerk, ALU, Speicher, I/O und Bussystemen.', en: 'Interaction of Control Unit, ALU, Memory, I/O, and buses.' },
      },
      {
        title: { de: 'NVM Express (NVMe) & PCI Express (PCIe)', en: 'NVMe & PCI Express' },
        url: 'https://de.wikipedia.org/wiki/NVM_Express',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Unified Extensible Firmware Interface (UEFI)', en: 'UEFI Firmware' },
        url: 'https://de.wikipedia.org/wiki/Unified_Extensible_Firmware_Interface',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_s0_ergonomics_greenit: {
    extraReadingSections: [
      {
        heading: {
          de: 'Arbeitsstättenverordnung (ArbStättV) & Bildschirmarbeitsplatz-Anforderungen',
          en: 'German Workplace Ordinance (ArbStättV) & Display Workstation Standards',
        },
        paragraphs: [
          {
            de: 'Ergonomie ist in Deutschland kein freiwilliger Komfort, sondern über das Arbeitsschutzgesetz (ArbSchG) und den Anhang 6 der Arbeitsstättenverordnung (ArbStättV) gesetzlich verankert. Arbeitgeber sind verpflichtet, vor Einrichtung von Bildschirmarbeitsplätzen eine Gefährdungsbeurteilung durchzuführen und Mitarbeitern gemäß ArbMedVV regelmäßig eine arbeitsmedizinische Augenuntersuchung (früher G37) sowie bei Bedarf eine spezielle Bildschirmarbeitsplatzbrille zu finanzieren.',
            en: 'Ergonomics in Germany is legally mandated under ArbSchG and Annex 6 of ArbStättV. Employers must conduct risk assessments and offer regular occupational eye exams (and prescription computer glasses when medically required).',
          },
          {
            de: 'Die konkreten Messwerte sind klassischer IHK-Prüfungsstoff: Blickrichtung parallel zur Fensterfront (niemals direkt gegen das Fenster oder mit Fenster im Rücken wegen Blendung/Spiegelung!), Sehabstand je nach Displaygröße 50–80 cm, oberste Textzeile leicht unterhalb der horizontalen Augenlinie (Blickneigung 20°–35° nach unten), Beleuchtungsstärke am Büroarbeitsplatz mindestens 500 Lux, Raumtemperatur 20–22 °C und maximaler Schalldruckpegel von 55 dB(A) bei überwiegend geistiger Tätigkeit.',
            en: 'Core exam figures: sit parallel to windows to avoid glare/reflections, 50–80 cm viewing distance, top text line slightly below eye level (20°–35° downward gaze), ≥ 500 lux illuminance, 20–22 °C room temperature, and ≤ 55 dB(A) noise level for cognitive tasks.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Norm- und Richtwerte für Büro-Ergonomie & Green IT',
            en: 'Ergonomics & Green IT Reference Metrics',
          },
          headers: [
            { de: 'Kennzahl / Bereich', en: 'Metric / Domain' },
            { de: 'Richtwert / Formel', en: 'Target / Formula' },
            { de: 'Bedeutung / Norm', en: 'Meaning / Standard' },
          ],
          rows: [
            [{ de: 'Beleuchtungsstärke Büro', en: 'Office Illuminance' }, { de: '≥ 500 Lux (blendfrei)', en: '≥ 500 lux (glare-free)' }, { de: 'ASR A3.4 / DIN EN 12464-1', en: 'ASR A3.4 / EN 12464-1' }],
            [{ de: 'Sehabstand Monitor', en: 'Viewing Distance' }, { de: '50–80 cm (24"–27")', en: '50–80 cm (24"–27")' }, { de: 'ArbStättV Anhang 6 / DGUV 215-410', en: 'ArbStättV Annex 6' }],
            [{ de: 'PUE (Rechenzentrum)', en: 'Data Center PUE' }, { de: 'Gesamtenergie / IT-Energie', en: 'Total Facility Power / IT Power' }, { de: 'Ideal 1,0; sehr gut ≤ 1,2–1,3 (EnEfG!)', en: 'Ideal 1.0; very good ≤ 1.2–1.3' }],
            [{ de: 'Elektroschrott (WEEE)', en: 'E-Waste Disposal' }, { de: 'ElektroG / DIN 66399 (Löschung!)', en: 'ElektroG / DIN 66399 sanitization' }, { de: 'Getrennte Sammlung + vorherige DSGVO-Datenvernichtung', en: 'Separate recycling + certified data destruction first' }],
          ],
        },
      },
      {
        heading: {
          de: 'Green IT im Rechenzentrum: PUE, Kalt-/Warmgang, EnEfG & Lebenszyklus',
          en: 'Data Center Green IT: PUE, Hot/Cold Aisle, EnEfG & Lifecycle',
        },
        paragraphs: [
          {
            de: 'Green IT betrachtet den gesamten Lebenszyklus (Life Cycle Assessment) von IT-Geräten — von der rohstoffintensiven Herstellung („graue Energie“: ein Laptop verursacht bei der Produktion ~250–350 kg CO₂e, weshalb eine Nutzungsdauerverlängerung von 3 auf 5 Jahre oft mehr spart als ein minimal sparsameres Neugerät!) über den energieeffizienten Betrieb bis zum fachgerechten Recycling nach ElektroG (mit vorheriger Datenlöschung/Schredderung nach DIN 66399).',
            en: 'Green IT evaluates the entire lifecycle: manufacturing embodied carbon (a laptop emits ~250–350 kg CO₂e during production, making 5-year lifecycles hugely impactful), efficient operation, and compliant ElektroG recycling after DIN 66399 data destruction.',
          },
          {
            de: 'Im Rechenzentrum misst die Kennzahl PUE (Power Usage Effectiveness = Gesamtenergie des RZ / Energie der IT-Systeme) die Effizienz von Kühlung und USV. Das deutsche Energieeffizienzgesetz (EnEfG) verpflichtet Rechenzentren ab Juli 2026 (Neubauten) sogar zu einem PUE ≤ 1,2 und zur Abwärmenutzung. Technische Hebel sind Server-Virtualisierung (Konsolidierung von 10 % ausgelasteten Blechservern), Kalt-/Warmgang-Einhausung, freie Außenluftkühlung und 80-PLUS-Titanium-Netzteile.',
            en: 'Data centers track PUE (Total Facility Energy / IT Equipment Energy). Germany’s Energy Efficiency Act (EnEfG) mandates PUE ≤ 1.2 for new data centers from July 2026 plus waste-heat reuse, achieved via virtualization, hot/cold aisle containment, free cooling, and 80-PLUS Titanium PSUs.',
          },
        ],
        formulaOrCommand:
          'PUE = P_Gesamt_RZ / P_IT\nBeispiel: RZ verbraucht 150 kW gesamt, davon Server/Storage/Switches 100 kW:\n  PUE = 150 kW / 100 kW = 1,50  (50 kW gehen für Kühlung, USV-Verluste & Licht drauf!)\nDCiE (Kehrwert) = (P_IT / P_Gesamt) · 100 % = 66,7 %',
      },
    ],
    references: [
      {
        title: { de: 'Power Usage Effectiveness (PUE) in Rechenzentren', en: 'Power Usage Effectiveness (PUE)' },
        url: 'https://de.wikipedia.org/wiki/Power_Usage_Effectiveness',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Arbeitsstättenverordnung (ArbStättV) — Gesetzestext', en: 'German Workplace Ordinance (ArbStättV)' },
        url: 'https://www.gesetze-im-internet.de/arbst_ttv_2004/',
        source: 'Gesetze im Internet',
        summary: { de: 'Verbindliche Anforderungen an Bildschirmarbeitsplätze (Anhang 6).', en: 'Statutory requirements for display workstations.' },
      },
      {
        title: { de: 'Green IT — Nachhaltige Informations- und Kommunikationstechnik', en: 'Green Computing' },
        url: 'https://de.wikipedia.org/wiki/Green_IT',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_web_html_css: {
    extraReadingSections: [
      {
        heading: {
          de: 'Semantisches HTML5, Barrierefreiheit (WCAG/ARIA) & CSS-Spezifität',
          en: 'Semantic HTML5, Accessibility (WCAG/ARIA) & CSS Specificity',
        },
        paragraphs: [
          {
            de: 'Semantisches HTML beschreibt die Bedeutung (Struktur) von Inhalten, nicht deren Aussehen. Statt verschachtelter <div>-Wüsten nutzt sauberes HTML5 Landmark-Elemente wie <header>, <nav>, <main>, <article>, <section>, <aside> und <footer> sowie korrekte Überschriften-Hierarchien (genau ein <h1> pro Seite, keine Ebenen überspringen). Das hilft nicht nur Suchmaschinen, sondern ermöglicht Screenreadern und Tastaturnutzern erst die barrierefreie Bedienung nach WCAG 2.1 AA / BFSG.',
            en: 'Semantic HTML conveys meaning rather than visual styling. Landmarks (<header>, <nav>, <main>, <article>, <footer>) and logical heading hierarchies power both SEO and screen-reader accessibility under WCAG 2.1 AA.',
          },
          {
            de: 'In CSS entscheidet die Kaskade über gewinnende Regeln anhand von drei Faktoren: Herkunft, Spezifität und Reihenfolge. Die Spezifität berechnet sich als Tupel (Inline-Style, IDs, Klassen/Attribute/Pseudoklassen, Elemente): Ein ID-Selektor (#nav → 0,1,0,0) überschreibt immer Klassen (.link → 0,0,1,0), die wiederum Elementselektoren (a → 0,0,0,1) schlagen. Moderne Webprojekte setzen zudem konsequent „box-sizing: border-box“, damit width/height inklusive Padding und Border gelten und Layouts nicht überraschend überlaufen.',
            en: 'CSS resolves conflicting declarations via Cascade, Specificity (inline, ID, class/attr, element), and source order. Setting "box-sizing: border-box" ensures padding and border stay inside declared width/height.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Flexbox vs. CSS Grid & Responsive Einheiten',
            en: 'Flexbox vs. CSS Grid & Responsive Units',
          },
          headers: [
            { de: 'Technik / Einheit', en: 'Technique / Unit' },
            { de: 'Stärke / Berechnung', en: 'Strength / Basis' },
            { de: 'Idealer Einsatz', en: 'Best Use Case' },
          ],
          rows: [
            [{ de: 'Flexbox (display: flex)', en: 'Flexbox' }, { de: 'Eindimensional (entweder Zeile ODER Spalte)', en: '1D (row OR column)' }, { de: 'Navigationsleisten, Button-Gruppen, Zentrierung', en: 'Navbars, button rows, alignment' }],
            [{ de: 'CSS Grid (display: grid)', en: 'CSS Grid' }, { de: 'Zweidimensional (Zeilen UND Spalten zugleich)', en: '2D (rows AND columns)' }, { de: 'Seitenraster, Dashboards, Karten-Grids', en: 'Page layouts, dashboards, card grids' }],
            [{ de: 'rem / em', en: 'rem / em' }, { de: 'Relativ zur Root-Schriftgröße (16px) bzw. Elternelement', en: 'Relative to root font size (16px) / parent' }, { de: 'Barrierefreie Typografie & Abstände (Zoom-sicher)', en: 'Accessible zoom-friendly typography' }],
            [{ de: 'Media Queries (@media)', en: 'Media Queries' }, { de: 'Bedingtes Styling nach Viewport-Breite (Mobile-First)', en: 'Breakpoint styling (Mobile-First)' }, { de: 'Responsive Anpassung Smartphone → Tablet → Desktop', en: 'Responsive adaptation across viewports' }],
          ],
        },
      },
      {
        heading: {
          de: 'Formulare, Input-Validierung & saubere Trennung von Struktur, Design und Logik',
          en: 'HTML Forms, Validation & Separation of Concerns',
        },
        paragraphs: [
          {
            de: 'HTML5-Formulare bieten native Typen und Client-Validierung (<input type="email" required>, <input type="number" min="1" max="100">, <label for="user">), die auf Mobilgeräten automatisch passende Tastaturen öffnen und Screenreadern das Label zuordnen. Entscheidend für die IT-Sicherheit: Client-seitige HTML-Validierung dient ausschließlich dem Benutzerkomfort — jede Eingabe muss auf dem Server (PHP/Node/Python) erneut strikt validiert werden!',
            en: 'HTML5 forms provide native input types and constraints (<input type="email" required>, proper <label for="...">), improving UX and accessibility. Crucially, client-side validation is UX only — the server must always re-validate every input.',
          },
        ],
        formulaOrCommand:
          '/* Mobile-First Responsive Grid */\n.card-grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1.5rem;\n}\n@media (min-width: 768px) {\n  .card-grid { grid-template-columns: repeat(3, 1fr); }\n}',
      },
    ],
    references: [
      {
        title: { de: 'MDN Web Docs: HTML — Struktur des Webs', en: 'MDN Web Docs: HTML Guide' },
        url: 'https://developer.mozilla.org/de/docs/Web/HTML',
        source: 'MDN Web Docs',
        summary: { de: 'Vollständige Referenz zu semantischem HTML5, Formularen und Barrierefreiheit.', en: 'Complete reference for semantic HTML5, forms, and accessibility.' },
      },
      {
        title: { de: 'MDN Web Docs: CSS — Box-Modell, Flexbox & Grid', en: 'MDN Web Docs: CSS Guide' },
        url: 'https://developer.mozilla.org/de/docs/Web/CSS',
        source: 'MDN Web Docs',
      },
      {
        title: { de: 'HTML5 — Spezifikation & Geschichte', en: 'HTML5 Specification' },
        url: 'https://de.wikipedia.org/wiki/HTML5',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_win11_admin_shortcuts: {
    extraReadingSections: [
      {
        heading: {
          de: 'Lokale Benutzer, SIDs, Gruppen & Prinzip der minimalen Rechte',
          en: 'Local Users, SIDs, Groups & Principle of Least Privilege',
        },
        paragraphs: [
          {
            de: 'Windows identifiziert Benutzerkonten und Gruppen intern niemals über den anzeigbaren Namen („Max.Mustermann“), sondern über eine eindeutige Security Identifier Nummer (SID, z. B. S-1-5-21-…-1001). Wird ein Konto gelöscht und mit exakt demselben Namen neu angelegt, erhält es eine neue SID — alle bisherigen NTFS-Dateiberechtigungen greifen dann nicht mehr! Deshalb deaktiviert man Konten ausgeschiedener Mitarbeiter in der Praxis zuerst, statt sie vorschnell zu löschen.',
            en: 'Windows identifies accounts internally by Security Identifier (SID, e.g. S-1-5-21-…-1001), never by username. Deleting and recreating an account generates a new SID that loses previous NTFS ACLs — hence admins disable departing accounts before deletion.',
          },
          {
            de: 'In der lokalen Benutzerverwaltung (lusrmgr.msc, ab Windows Pro/Enterprise) weist man Berechtigungen möglichst Gruppen statt Einzelpersonen zu. Das eingebaute Administrator-Konto (RID 500) ist standardmäßig deaktiviert; im Support-Alltag startet man administrative Tools per Rechtsklick „Als Administrator ausführen“ oder Strg + Shift + Enter im Startmenü.',
            en: 'In Local Users and Groups (lusrmgr.msc on Pro/Enterprise), permissions are assigned to groups rather than individuals. Launch elevated tools cleanly via Ctrl + Shift + Enter from Start.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Wichtige MMC-Snap-Ins & Tastenkürzel für Windows-Administratoren',
            en: 'Essential MMC Snap-Ins & Shortcuts for Windows Admins',
          },
          headers: [
            { de: 'Kürzel / Snap-In', en: 'Shortcut / Snap-In' },
            { de: 'Aktion / Konsole', en: 'Action / Console' },
            { de: 'Support-Praxis', en: 'Admin Use Case' },
          ],
          rows: [
            [{ de: 'Win + X', en: 'Win + X' }, { de: 'Power-User-Menü', en: 'Power User Menu' }, { de: 'Schnellzugriff auf Terminal (Admin), Datenträger, Ereignisanzeige', en: 'Quick launch Terminal (Admin), Disk Mgmt, Event Viewer' }],
            [{ de: 'Strg + Shift + Esc', en: 'Ctrl + Shift + Esc' }, { de: 'Task-Manager direkt', en: 'Direct Task Manager' }, { de: 'Hängende Prozesse beenden, Autostart & GPU/CPU prüfen', en: 'Kill hung tasks, inspect startup & resource load' }],
            [{ de: 'Win + L', en: 'Win + L' }, { de: 'Workstation sofort sperren', en: 'Lock Workstation' }, { de: 'Pflicht beim Verlassen des Platzes (Clean-Desk / DSGVO!)', en: 'Mandatory security habit when stepping away' }],
            [{ de: 'compmgmt.msc', en: 'compmgmt.msc' }, { de: 'Computerverwaltung', en: 'Computer Management' }, { de: 'Bündelt Aufgabenplanung, Dienste, Benutzer, Freigaben & Logs', en: 'Unified console for Scheduler, Services, Users, Shares & Logs' }],
            [{ de: 'gpedit.msc / secpol.msc', en: 'gpedit.msc / secpol.msc' }, { de: 'Lokale Gruppen-/Sicherheitsrichtlinie', en: 'Local Group / Security Policy' }, { de: 'Kennwortrichtlinien, Überwachung & Härtung auf Einzelrechnern', en: 'Password policies, audit rules, standalone hardening' }],
          ],
        },
      },
      {
        heading: {
          de: 'Systemwartung: Aufgabenplanung, Wiederherstellung & DISM/SFC',
          en: 'System Maintenance: Task Scheduler, Recovery & DISM/SFC Repair',
        },
        paragraphs: [
          {
            de: 'Die Windows-Aufgabenplanung (taskschd.msc) ist das Gegenstück zu Linux-Cronjobs und führt Skripte zeit- oder ereignisgesteuert (z. B. bei Systemstart oder bestimmter Event-ID) auch unter dedizierten Dienstkonten aus. Bei beschädigten Systemdateien nach abgebrochenen Updates reparieren Admins Windows ohne Neuinstallation über die zweistufige CLI-Kette: Zuerst repariert DISM das lokale Komponenten-Image gegen Windows Update, danach überprüft und ersetzt SFC jede geschützte Systemdatei.',
            en: 'Task Scheduler (taskschd.msc) automates scripts on time or Event-ID triggers. When OS files corrupt after failed updates, admins repair Windows non-destructively via DISM (repair component store) followed by SFC (verify and replace protected files).',
          },
        ],
        formulaOrCommand:
          'REM 1. Windows-Komponentenspeicher prüfen & reparieren (Admin-Terminal)\nDISM /Online /Cleanup-Image /RestoreHealth\n\nREM 2. Geschützte Systemdateien prüfen & wiederherstellen\nsfc /scannow',
      },
    ],
    references: [
      {
        title: { de: 'Microsoft Management Console (MMC) & Snap-Ins', en: 'Microsoft Management Console' },
        url: 'https://de.wikipedia.org/wiki/Microsoft_Management_Console',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Security Identifier (SID) in Windows', en: 'Windows Security Identifier (SID)' },
        url: 'https://de.wikipedia.org/wiki/Security_Identifier',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Microsoft Support: Tastenkombinationen in Windows', en: 'Microsoft Support: Windows Keyboard Shortcuts' },
        url: 'https://support.microsoft.com/de-de/windows/tastenkombinationen-in-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec',
        source: 'Microsoft Support',
      },
    ],
  },
};
