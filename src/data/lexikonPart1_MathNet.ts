import type { LexikonEntry } from './lexikonTypes';

/**
 * Mega-Lexikon Teil 1:
 * - IT-Mathematik, Zahlensysteme, Medien- & Datenraten, Elektrotechnik, USV, SLA, CPM (22 Einträge)
 * - Netzwerktechnik, OSI/TCP-IP, IPv4/IPv6, Subnetting, VLAN, Routing, DNS/DHCP, WLAN & Verkabelung (26 Einträge)
 */
export const LEXIKON_PART1_MATH_NET: LexikonEntry[] = [
  // =========================================================================
  // IT-MATHEMATIK, ELEKTRO & FORMELN
  // =========================================================================
  {
    id: 'lex_zahlensysteme',
    term: 'Zahlensysteme (Binär, Dezimal, Hexadezimal)',
    aliases: ['Dualsystem', 'Hex', 'Nibble', 'Oktett', 'Stellenwertsystem'],
    letter: 'Z',
    category: 'it_math_calc',
    examParts: ['AP1', 'AP2-T1'],
    lernfelder: ['LF 2', 'LF 3', 'LF 5'],
    shortDef: 'Darstellung von Zahlen zur Basis 2 (Binär), Basis 10 (Dezimal) und Basis 16 (Hexadezimal: 0–9, A–F) für IP-Adressen, MACs, Farben und Register.',
    deepDive:
      'Computer verarbeiten intern ausschließlich binäre Zustände (0 und 1). Weil lange Bitfolgen für Menschen schwer lesbar sind, fasst das Hexadezimalsystem exakt 4 Bit (1 Nibble) zu einer Ziffer (0–9, A=10 bis F=15) zusammen. Ein Byte (8 Bit = 1 Oktett) entspricht damit exakt zwei Hex-Ziffern (0x00 bis 0xFF = 0 bis 255). Für die Umrechnung Dezimal → Binär nutzt man die Stellenwert-Subtraktion (128, 64, 32, 16, 8, 4, 2, 1) oder das Divisionsverfahren mit Rest (von unten nach oben lesen!).',
    formulaOrSyntax:
      '8-Bit Stellenwerte: 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1\n1 Byte = 8 Bit = 2 Hex-Ziffern (max. 255 = 0xFF)\nA=10, B=11, C=12, D=13, E=14, F=15',
    workedExample:
      'Dezimal 192 → Binär & Hex:\n192 = 128 + 64 → 1100 0000₂\nOberes Nibble 1100₂ = 12 = C | Unteres Nibble 0000₂ = 0 → 0xC0.',
    examTrap:
      'Beim Divisionsverfahren mit Rest die Reste IMMER von unten nach oben ablesen! Außerdem 10₂ (= 2) nicht mit 10₁₀ verwechseln.',
    relatedIds: ['lex_si_iec_praefixe', 'lex_ipv4_cidr', 'lex_ipv6_adressen'],
  },
  {
    id: 'lex_si_iec_praefixe',
    term: 'SI- vs. IEC-Präfixe (GB vs. GiB)',
    aliases: ['Binärpräfix', 'Dezimalpräfix', 'KiB', 'MiB', 'GiB', 'TiB', 'kB', 'MB'],
    letter: 'S',
    category: 'it_math_calc',
    examParts: ['AP1', 'AP2-T1'],
    lernfelder: ['LF 2', 'LF 3', 'LF 10'],
    shortDef: 'Exakte Trennung zwischen Dezimalpräfixen (Basis 1000: kB, MB, GB, TB) und Binärpräfixen (Basis 1024: KiB, MiB, GiB, TiB).',
    deepDive:
      'In IHK-Oldenburg-Prüfungen ist die Unterscheidung zwischen Dezimal- (SI, Faktor 1000) und Binärpräfixen (IEC, Faktor 1024) eine der häufigsten Punktequellen. Netzwerk-Übertragungsraten (Mbit/s, Gbit/s) und Festplatten-Herstellerangaben verwenden fast immer SI (Basis 1000). Betriebssysteme, RAM-Module und Dateisysteme arbeiten hingegen mit IEC (Basis 1024). Deshalb zeigt Windows bei einer gekauften „4-TB-Festplatte“ nur ca. 3,64 TiB an.',
    formulaOrSyntax:
      'SI (Basis 1000): 1 kB = 10³ B | 1 MB = 10⁶ B | 1 GB = 10⁹ B | 1 TB = 10¹² B\nIEC (Basis 1024): 1 KiB = 2¹⁰ B | 1 MiB = 2²⁰ B | 1 GiB = 2³⁰ B | 1 TiB = 2⁴⁰ B\nUmrechnung: x TB × (1000⁴ / 1024⁴) ≈ x × 0,9095 TiB',
    workedExample:
      'Eine 4-TB-SSD in TiB umrechnen:\n4 × 10¹² Byte / 1024⁴ = 4.000.000.000.000 / 1.099.511.627.776 ≈ 3,64 TiB.',
    examTrap:
      'Wenn in der IHK-Aufgabe „GiB“ steht, MUSS mit 1024 gerechnet werden — bei „GB“ mit 1000! Ein falsches Basis-System kostet sofort Folgefehler-Punkte.',
    relatedIds: ['lex_datenrate_uebertragungszeit', 'lex_raid_level', 'lex_zahlensysteme'],
  },
  {
    id: 'lex_datenrate_uebertragungszeit',
    term: 'Datenübertragungszeit & Bandbreite',
    aliases: ['Übertragungsdauer', 'Durchsatz', 'Netto-Datenrate', 'Overhead', 'Mbit/s'],
    letter: 'D',
    category: 'it_math_calc',
    examParts: ['AP1', 'AP2-T1'],
    lernfelder: ['LF 2', 'LF 3', 'LF 10'],
    shortDef: 'Berechnung der Zeit zum Übertragen einer Datenmenge über eine Leitung inkl. Bit/Byte-Umrechnung und Protokoll-Overhead.',
    deepDive:
      'Dateigrößen werden fast immer in Byte (MB/MiB/GB/GiB) angegeben, Leitungsgeschwindigkeiten jedoch in Bit pro Sekunde (Mbit/s, Gbit/s). Vor der Division müssen beide Größen auf dieselbe Basiseinheit gebracht werden (meist Bit oder Byte, Faktor 8). Oft nennt die IHK zudem einen Protokoll-Overhead (z. B. 10 % für Ethernet/IP/TCP-Header) oder eine effektive Auslastung (z. B. 80 % Nutzdatenrate).',
    formulaOrSyntax:
      't [s] = Datenmenge [Bit] / Übertragungsrate [Bit/s]\n1 Byte = 8 Bit\nMit Auslastung η: Rate_eff = Rate_brutto × η\nMit Overhead p%: Daten_brutto = Daten_netto / (1 − p)  oder  Rate_netto = Rate_brutto × (1 − p)',
    workedExample:
      'Backup von 50 GiB über 1 Gbit/s Leitung bei 80 % Nutzdatenrate:\n1) 50 GiB = 50 × 1024³ × 8 Bit = 429.496.729.600 Bit\n2) Rate_eff = 1.000.000.000 Bit/s × 0,8 = 800.000.000 Bit/s\n3) t = 429.496.729.600 / 800.000.000 = 536,87 s ≈ 8 Min. 57 Sek.',
    examTrap:
      'Nie MB durch Mbit/s teilen, ohne Faktor 8 und ohne Prüfung auf MB (1000²) vs. MiB (1024²)! Ergebnis am Ende sauber in Stunden/Minuten/Sekunden angeben.',
    relatedIds: ['lex_si_iec_praefixe', 'lex_bild_audio_video_groesse', 'lex_backup_32110'],
  },
  {
    id: 'lex_bild_audio_video_groesse',
    term: 'Dateigrößen: Bild, Audio & Video (unkomprimiert)',
    aliases: ['Farbtiefe', 'Abtastrate', 'Samplingrate', 'Pixelberechnung', 'Bitrate'],
    letter: 'D',
    category: 'it_math_calc',
    examParts: ['AP1'],
    lernfelder: ['LF 2', 'LF 5'],
    shortDef: 'Berechnung unkomprimierter Rastergrafiken, PCM-Audiodateien und Videoströme aus Auflösung, Farbtiefe, Abtastrate und Bildwiederholrate.',
    deepDive:
      'Ein Klassiker in AP1: Unkomprimierte Bilddateien ergeben sich aus Breite × Höhe × Farbtiefe (in Bit, z. B. True Color RGB = 24 Bit = 3 Byte; RGBA = 32 Bit; Graustufen 256 Stufen = 8 Bit, da 2⁸ = 256). Bei Scans rechnet man erst die Zollmaße (cm / 2,54) × DPI in Pixel um. Bei Audio gilt Abtastrate (Hz) × Auflösung (Bit) × Kanäle (Mono=1, Stereo=2) × Dauer (s). Bei Video multipliziert man ein Einzelbild mit fps (Bilder/s) × Dauer (s).',
    formulaOrSyntax:
      'Bild [Byte] = (Breite_px × Höhe_px × Farbtiefe_Bit) / 8\nScan: Pixel = (Länge_cm / 2,54) × DPI\nAudio [Byte] = (Samplingrate [Hz] × Bit_pro_Sample × Kanäle × Zeit [s]) / 8\nVideo [Byte] = Bildgröße × fps × Dauer [s]',
    workedExample:
      'Full-HD-Bild (1920 × 1080 px) mit 24 Bit Farbtiefe:\n1920 × 1080 = 2.073.600 Pixel × 3 Byte = 6.220.800 Byte ≈ 5,93 MiB (oder 6,22 MB).',
    examTrap:
      'Bei „256 Farben“ ist die Farbtiefe NICHT 256 Bit, sondern 8 Bit (2⁸ = 256)! Bei „65.536 Farben“ sind es 16 Bit (2¹⁶).',
    relatedIds: ['lex_si_iec_praefixe', 'lex_datenrate_uebertragungszeit'],
  },
  {
    id: 'lex_ohm_elektrotechnik',
    term: 'Ohmsches Gesetz, Elektrische Leistung & Arbeit',
    aliases: ['Spannung', 'Stromstärke', 'Widerstand', 'Watt', 'kWh', 'Absicherung'],
    letter: 'O',
    category: 'it_math_calc',
    examParts: ['AP1', 'AP2-T1'],
    lernfelder: ['LF 2', 'LF 7', 'LF 10'],
    shortDef: 'Grundformeln der Elektrotechnik für Netzteil-, Rack-, Absicherungs- und Stromkostenberechnungen.',
    deepDive:
      'Für die Planung von Arbeitsplätzen und Server-Racks muss die maximale Anschlussleistung einer Sicherung (Schuko-Stromkreis: 230 V, 16 A → 3.680 W) sowie die elektrische Arbeit in kWh berechnet werden. Das Ohmsche Gesetz verknüpft Spannung U (Volt), Stromstärke I (Ampere) und Widerstand R (Ohm). Bei der Berechnung von Stromkosten zählt die elektrische Arbeit W = P × t in Kilowattstunden (kWh).',
    formulaOrSyntax:
      'Ohmsches Gesetz: U = R × I  |  I = U / R  |  R = U / I\nElektrische Leistung: P [W] = U [V] × I [A]\nElektrische Arbeit: W [kWh] = (P [W] / 1000) × t [h]\nStromkosten = W [kWh] × Preis [€/kWh]\nWirkungsgrad: η = P_ab / P_zu  (z. B. 80-PLUS Gold ≈ 90 %)',
    workedExample:
      'Server zieht 350 W Dauerlast im 24/7-Betrieb (8.760 h/Jahr) bei 0,32 €/kWh:\nW = (350 / 1000) × 8.760 h = 3.066 kWh\nKosten = 3.066 × 0,32 € = 981,12 €/Jahr.',
    examTrap:
      'Wenn ein Netzteil 450 W ABGIBT und 90 % Wirkungsgrad (η = 0,9) hat, zieht es aus der Steckdose MEHR Leistung: P_zu = 450 W / 0,9 = 500 W (nicht mal 0,9!).',
    relatedIds: ['lex_usv_auslegung', 'lex_pue_green_it', 'lex_poe_standards'],
  },
  {
    id: 'lex_usv_auslegung',
    term: 'USV-Auslegung (VA, Watt, cos φ & Autonomiezeit)',
    aliases: ['UPS', 'Scheinleistung', 'Wirkleistung', 'Leistungsfaktor', 'VFD', 'VI', 'VFI'],
    letter: 'U',
    category: 'it_math_calc',
    examParts: ['AP1', 'AP2-T1'],
    lernfelder: ['LF 2', 'LF 10'],
    shortDef: 'Dimensionierung einer Unterbrechungsfreien Stromversorgung aus Scheinleistung (VA), Wirkleistung (W), Leistungsfaktor cos φ und Überbrückungszeit.',
    deepDive:
      'Server-Netzteile werden in Watt (Wirkleistung P) angegeben, USV-Anlagen hingegen meist in Voltampere (Scheinleistung S). Beide Größen hängen über den Leistungsfaktor cos φ (typisch 0,7 bis 0,9) zusammen. Zusätzlich plant man in der Praxis 20–30 % Leistungsreserve ein. Bei den USV-Klassen unterscheidet die IEC 62040-3 drei Typen: Klasse 3 Offline/VFD (nur bei Stromausfall, Umschaltzeit 4–10 ms), Klasse 2 Line-Interactive/VI (zusätzlich AVR-Spannungsregelung, 2–4 ms) und Klasse 1 Online/Dauerwandler/VFI (0 ms Umschaltzeit, ständige Doppelwandlung AC→DC→AC — Pflicht für kritische Server!).',
    formulaOrSyntax:
      'Wirkleistung: P [W] = S [VA] × cos φ\nBenötigte Scheinleistung: S [VA] = (P_gesamt [W] / cos φ) × Reservefaktor (z. B. 1,2)\nAutonomiezeit: t [h] = (Batterieenergie [Wh] × η) / Last [W]\nBatterieenergie: E [Wh] = U_akku [V] × Kapazität [Ah]',
    workedExample:
      'Last = 1.400 W, cos φ = 0,8, gewünschte Reserve = 20 %:\nS_min = 1.400 / 0,8 = 1.750 VA\nMit 20 % Reserve: 1.750 × 1,2 = 2.100 VA → Wahl: 2.200 VA oder 3.000 VA Online-USV (VFI).',
    examTrap:
      'Die USV schützt NICHT stundenlang für den Normalbetrieb, sondern dient dem kontrollierten Herunterfahren oder Überbrücken bis zum Start eines Notstromaggregats (NEA).',
    relatedIds: ['lex_ohm_elektrotechnik', 'lex_hochverfuegbarkeit_sla', 'lex_pue_green_it'],
  },
  {
    id: 'lex_pue_green_it',
    term: 'PUE-Wert & Green IT',
    aliases: ['Power Usage Effectiveness', 'Kaltgangeinhausung', 'Energieeffizienz', 'DCiE'],
    letter: 'P',
    category: 'it_math_calc',
    examParts: ['AP1', 'AP2-T1'],
    lernfelder: ['LF 2', 'LF 10'],
    shortDef: 'Kennzahl für die Energieeffizienz eines Rechenzentrums: Verhältnis von gesamter RZ-Energie zur reinen IT-Energie.',
    deepDive:
      'Der PUE-Wert (Power Usage Effectiveness) zeigt, wie viel Energie zusätzlich zu Servern, Storage und Switches für Kühlung, USV-Verluste, Beleuchtung und Lüftung verbraucht wird. Der theoretische Idealwert liegt bei 1,0 (100 % der Energie geht in die IT). Moderne Rechenzentren erreichen 1,15–1,35 (z. B. durch Freie Kühlung, Kalt-/Warmgangeinhausung, höhere Kaltgangtemperatur 24–27 °C, Blindblenden im Rack und Virtualisierung/Serverkonsolidierung). Der Kehrwert heißt DCiE = (1 / PUE) × 100 %.',
    formulaOrSyntax:
      'PUE = Gesamtenergie_RZ / IT-Energie  (stets ≥ 1,0)\nGesamtenergie = IT-Energie + Kühlung + USV-Verluste + Infrastruktur\nDCiE [%] = (IT-Energie / Gesamtenergie_RZ) × 100 %',
    workedExample:
      'Server/Netzwerk benötigen 120 kW, Kühlung & USV-Verluste 48 kW:\nGesamt = 168 kW → PUE = 168 / 120 = 1,40.',
    examTrap:
      'Ein PUE-Wert KANN NIEMALS kleiner als 1,0 sein! Wenn dein Ergebnis < 1 ist, hast du Zähler und Nenner vertauscht.',
    relatedIds: ['lex_ohm_elektrotechnik', 'lex_usv_auslegung', 'lex_amortisation_tco'],
  },
  {
    id: 'lex_hochverfuegbarkeit_sla',
    term: 'Verfügbarkeit, SLA, MTBF & MTTR',
    aliases: ['Availability', 'Ausfallzeit', 'Reaktionszeit', 'Wiederherstellungszeit', '99,9%'],
    letter: 'V',
    category: 'it_math_calc',
    examParts: ['AP1', 'AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 6', 'LF 10'],
    shortDef: 'Prozentuale Betriebszeit eines IT-Systems pro Zeitraum (meist 8.760 h/Jahr) sowie Berechnung aus MTBF und MTTR.',
    deepDive:
      'Die Verfügbarkeit (Availability) gibt an, wie viel Prozent der vereinbarten Betriebszeit ein Dienst tatsächlich nutzbar ist. Sie wird in Service Level Agreements (SLAs) mit Kunden vertraglich vereinbart. MTBF (Mean Time Between Failures) ist die mittlere Zeit zwischen zwei Ausfällen, MTTR (Mean Time To Repair) die mittlere Wiederherstellungszeit. Bei Reihenschaltung (System A UND B nötig) multiplizieren sich die Einzelverfügbarkeiten (sinkt!), bei Parallelschaltung (Redundanz A ODER B) sinkt die Ausfallwahrscheinlichkeit enorm.',
    formulaOrSyntax:
      'Verfügbarkeit V = MTBF / (MTBF + MTTR)\nMax. Ausfallzeit = Gesamtzeit × (1 − V)\n99 % = 87,6 h/Jahr | 99,5 % = 43,8 h | 99,9 % = 8,76 h | 99,99 % = 52,56 Min.\nReihe (seriell): V_ges = V₁ × V₂\nParallel (redundant): V_ges = 1 − ((1 − V₁) × (1 − V₂))',
    workedExample:
      'Zwei redundante Netzteile mit je 99 % Verfügbarkeit (parallel):\nAusfallwahrscheinlichkeit je Netzteil = 0,01.\nBeide fallen gleichzeitig aus: 0,01 × 0,01 = 0,0001.\nV_ges = 1 − 0,0001 = 99,99 %!',
    examTrap:
      'Achte exakt auf die vereinbarte Servicezeit! Gilt der SLA 24/7 (= 8.760 h/Jahr) oder nur Mo–Fr 08–18 Uhr (z. B. 250 Tage × 10 h = 2.500 h/Jahr)?',
    relatedIds: ['lex_itil_service_mgmt', 'lex_rpo_rto', 'lex_usv_auslegung'],
  },
  {
    id: 'lex_netzplantechnik_cpm',
    term: 'Netzplantechnik (CPM: FAZ, FEZ, SAZ, SEZ, GP, FP)',
    aliases: ['Kritischer Pfad', 'Pufferzeit', 'Gesamtpuffer', 'Freier Puffer', 'Vorgangsknoten'],
    letter: 'N',
    category: 'it_math_calc',
    examParts: ['AP1', 'AP2-T1', 'Projekt'],
    lernfelder: ['LF 12'],
    shortDef: 'Verfahren zur Terminplanung von IT-Projekten mit Vorwärts-/Rückwärtsrechnung, Pufferzeiten und Bestimmung des kritischen Pfades.',
    deepDive:
      'Im Vorgangsknotennetzplan (Standard bei IHK Oldenburg) hat jeder Vorgang eine Dauer (D), Frühesten Anfang/Ende (FAZ/FEZ), Spätesten Anfang/Ende (SAZ/SEZ) sowie Gesamtpuffer (GP) und Freien Puffer (FP). Zuerst läuft die Vorwärtsrechnung (bei mehreren Vorgängern das MAXIMUM der FEZ nehmen!). Dann folgt die Rückwärtsrechnung vom Projektende (bei mehreren Nachfolgern das MINIMUM der SAZ nehmen!). Alle Vorgänge mit GP = 0 bilden den kritischen Pfad — jede Verzögerung hier verschiebt den gesamten Projektendtermin.',
    formulaOrSyntax:
      'Vorwärts: FEZ = FAZ + D  |  FAZ = max(FEZ aller Vorgänger)\nRückwärts: SAZ = SEZ − D  |  SEZ = min(SAZ aller Nachfolger)\nGesamtpuffer: GP = SAZ − FAZ  (= SEZ − FEZ)\nFreier Puffer: FP = min(FAZ aller direkten Nachfolger) − FEZ',
    workedExample:
      'Vorgang B hat Vorgänger A (FEZ=4), Dauer D=6, Nachfolger C (FAZ=13, SAZ=15):\nFAZ=4 → FEZ=10 | SEZ=15 → SAZ=9\nGP = 9 − 4 = 5 Tage | FP = 13 − 10 = 3 Tage.',
    examTrap:
      'Vorwärts = MAXIMUM der Vorgänger, Rückwärts = MINIMUM der Nachfolger! Und am Endknoten gilt immer SEZ = FEZ (GP = 0).',
    relatedIds: ['lex_projektmanagement_phasen', 'lex_gantt_meilenstein'],
  },
  {
    id: 'lex_amortisation_tco',
    term: 'Amortisationsdauer, ROI & TCO',
    aliases: ['Payback Period', 'Total Cost of Ownership', 'Return on Investment', 'Wirtschaftlichkeit'],
    letter: 'A',
    category: 'it_math_calc',
    examParts: ['AP1', 'AP2-T1', 'WiSo', 'Projekt'],
    lernfelder: ['LF 2', 'LF 12'],
    shortDef: 'Kennzahlen zur Bewertung, ob sich eine IT-Investition rechnet, wann sie sich bezahlt macht und welche Gesamtkosten über die Lebensdauer anfallen.',
    deepDive:
      'Bei IT-Beschaffungen reicht der reine Kaufpreis nie aus. TCO (Total Cost of Ownership) erfasst sämtliche direkten und indirekten Kosten über die gesamte Nutzungsdauer: Anschaffung, Installation, Lizenzen, Strom, Wartung, Schulung, Ausfallkosten und Entsorgung. Die Amortisationsdauer zeigt, nach wie vielen Jahren die jährlichen Einsparungen (z. B. weniger Strom oder weniger Admin-Stunden) die Investition gedeckt haben. Der ROI (Return on Investment) setzt Gewinn/Einsparung prozentual ins Verhältnis zum eingesetzten Kapital.',
    formulaOrSyntax:
      'Amortisation [Jahre] = Investitionskosten / jährliche Ersparnis (bzw. Rückfluss)\nROI [%] = (Gewinn bzw. Netto-Ersparnis / Investitionskosten) × 100 %\nTCO = Anschaffung + (laufende Kosten/Jahr × Nutzungsdauer) + Entsorgung − Restwert',
    workedExample:
      'Neuer Server kostet 6.000 € und spart 1.500 € Strom + 500 € Wartung pro Jahr (= 2.000 €/Jahr):\nAmortisationsdauer = 6.000 € / 2.000 €/Jahr = 3,0 Jahre.',
    examTrap:
      'Bei Ersparnis IMMER die Differenz (Alt − Neu) berechnen! Falls das Altgerät verkauft wird, mindert der Restwert die Netto-Investition.',
    relatedIds: ['lex_afa_abschreibung', 'lex_nutzwertanalyse', 'lex_bezugskalkulation'],
  },
  {
    id: 'lex_afa_abschreibung',
    term: 'Abschreibung (Lineare AfA & GWG)',
    aliases: ['Absetzung für Abnutzung', 'Restbuchwert', 'Nutzungsdauer', 'Geringwertige Wirtschaftsgüter'],
    letter: 'A',
    category: 'it_math_calc',
    examParts: ['AP1', 'WiSo', 'Projekt'],
    lernfelder: ['LF 2', 'LF 12'],
    shortDef: 'Planmäßige Verteilung der Anschaffungskosten von IT-Anlagegütern auf die betriebsgewöhnliche Nutzungsdauer.',
    deepDive:
      'Anlagegüter (Server, Switches, Notebooks) werden über ihre Nutzungsdauer steuerlich und kalkulatorisch abgeschrieben. Bei der linearen AfA wird jedes Jahr derselbe Betrag abgeschrieben. Geringwertige Wirtschaftsgüter (GWG) bis 800 € netto dürfen sofort im Anschaffungsjahr zu 100 % abgeschrieben werden. Hinweis: In IHK-Rechenaufgaben wird die maßgebliche Nutzungsdauer (z. B. 3 Jahre für PCs/Server oder 5 Jahre) immer explizit in der Aufgabe angegeben — stets mit dem angegebenen Wert rechnen! Bei unterjähriger Anschaffung gilt die zeitanteilige AfA (pro rata temporis, inkl. Anschaffungsmonat).',
    formulaOrSyntax:
      'Jahres-AfA = Anschaffungskosten (netto) / Nutzungsdauer [Jahre]\nZeitanteilige AfA = Jahres-AfA × (genutzte Monate / 12)\nRestbuchwert = Anschaffungskosten − kumulierte Abschreibungen\nGWG-Sofortabschreibung: ≤ 800 € netto (selbstständig nutzbar)',
    workedExample:
      'Rack-Server 9.000 € netto, Nutzungsdauer 3 Jahre, Kauf am 01.07.:\nJahres-AfA = 3.000 € | Im 1. Jahr (Jul–Dez = 6 Monate): 3.000 × 6/12 = 1.500 €.\nRestbuchwert am 31.12. = 7.500 €.',
    examTrap:
      'Abschreibungen werden IMMER vom NETTO-Anschaffungspreis (inkl. Anschaffungsnebenkosten wie Lieferung/Montage, minus Rabatt/Skonto) berechnet — niemals inklusive Umsatzsteuer!',
    relatedIds: ['lex_bezugskalkulation', 'lex_amortisation_tco'],
  },
  {
    id: 'lex_bezugskalkulation',
    term: 'Bezugskalkulation & Angebotsvergleich',
    aliases: ['Listenpreis', 'Rabatt', 'Zielpreis', 'Skonto', 'Barpreis', 'Bezugspreis'],
    letter: 'B',
    category: 'it_math_calc',
    examParts: ['AP1', 'WiSo'],
    lernfelder: ['LF 2'],
    shortDef: 'Standardisiertes kaufmännisches Schema zum rechnerischen Preisvergleich mehrerer Lieferantenangebote.',
    deepDive:
      'Um Angebote objektiv zu vergleichen, ermittelt man den Einstands- bzw. Bezugspreis netto. Entscheidend ist die exakte Reihenfolge: Zuerst wird der Lieferantenrabatt vom Listeneinkaufspreis abgezogen → Zieleinkaufspreis. Erst auf diesen Zieleinkaufspreis wird das Skonto (Preisnachlass bei schneller Zahlung) angewendet → Bareinkaufspreis. Ganz am Ende werden Bezugskosten (Fracht, Verpackung, Transportversicherung) addiert → Bezugspreis (Einstandspreis).',
    formulaOrSyntax:
      '  Listeneinkaufspreis (netto)\n− Lieferrabatt (%)\n= Zieleinkaufspreis\n− Liefererskonto (% vom Zielpreis!)\n= Bareinkaufspreis\n+ Bezugskosten (Fracht/Versand)\n= Bezugspreis (Einstandspreis)',
    workedExample:
      'Liste 2.000 € netto, 10 % Rabatt, 2 % Skonto, 35 € Versand:\n1) Zielpreis = 2.000 × 0,90 = 1.800 €\n2) Barpreis = 1.800 × 0,98 = 1.764 €\n3) Bezugspreis = 1.764 + 35 = 1.799 €.',
    examTrap:
      'Niemals Rabatt und Skonto einfach addieren (10 % + 2 % ≠ 12 %)! Und Bezugskosten (Fracht) werden erst NACH dem Skonto aufgeschlagen.',
    relatedIds: ['lex_nutzwertanalyse', 'lex_amortisation_tco', 'lex_afa_abschreibung'],
  },
  {
    id: 'lex_nutzwertanalyse',
    term: 'Nutzwertanalyse (NWA / Scoring-Modell)',
    aliases: ['Punktbewertungsverfahren', 'Gewichtete Entscheidungsmatrix', 'Qualitativer Vergleich'],
    letter: 'N',
    category: 'it_math_calc',
    examParts: ['AP1', 'AP2-T1', 'Projekt'],
    lernfelder: ['LF 2', 'LF 12'],
    shortDef: 'Methode zur objektiven Bewertung mehrerer Alternativen anhand gewichteter qualitativer und quantitativer Kriterien.',
    deepDive:
      'Die Nutzwertanalyse ist sowohl in der AP1-Prüfung als auch in der IHK-Oldenburg-Projektdokumentation (Auswahl zwischen 2–3 technischen Lösungen, z. B. Firewall A vs. B vs. C) absoluter Standard. Man definiert Bewertungskriterien (z. B. Preis, Sicherheit, Support, Erweiterbarkeit), verteilt Gewichtungen mit der Gesamtsumme 100 % (bzw. 1,0), vergibt pro Lösung Punkte auf einer einheitlichen Skala (z. B. 1–10) und berechnet Teilnutzwerte = Gewichtung × Punkte. Die Alternative mit der höchsten Gesamtsumme gewinnt.',
    formulaOrSyntax:
      'Σ Gewichtungen = 100 % (bzw. 1,0)\nTeilnutzwert_i = Gewichtung_i × Punktzahl_i\nGesamtnutzwert = Σ Teilnutzwerte',
    workedExample:
      'Sicherheit (40 %): 9 Pkt → 3,6 | Preis (35 %): 6 Pkt → 2,1 | Support (25 %): 8 Pkt → 2,0\nGesamtnutzwert = 3,6 + 2,1 + 2,0 = 7,7 Punkte.',
    examTrap:
      'Prüfe immer, ob die Summe der Gewichtungen exakt 100 % ergibt! Und nenne als Schwäche der NWA die Subjektivität bei der Kriterienwahl und Punktevergabe.',
    relatedIds: ['lex_bezugskalkulation', 'lex_ihk_projektarbeit'],
  },
  {
    id: 'lex_break_even_deckungsbeitrag',
    term: 'Break-Even-Point & Deckungsbeitrag',
    aliases: ['Gewinnschwelle', 'Fixkosten', 'Variable Kosten', 'Make-or-Buy'],
    letter: 'B',
    category: 'it_math_calc',
    examParts: ['AP1', 'WiSo'],
    lernfelder: ['LF 2', 'LF 12'],
    shortDef: 'Absatzmenge (oder Nutzungsmenge), ab der die Erlöse genau die gesamten fixen und variablen Kosten decken (Gewinn = 0).',
    deepDive:
      'Der Stückdeckungsbeitrag (db) ist der Betrag, den jede verkaufte Einheit zur Deckung der Fixkosten beiträgt (Verkaufspreis p minus variable Stückkosten k_v). Teilt man die Fixkosten durch db, erhält man die Break-Even-Menge. Im IT-Bereich nutzt man das Prinzip auch für Make-or-Buy-Vergleiche (z. B. Eigenbetrieb Server vs. Cloud-Miete pro Benutzer): Gleichsetzen der beiden Kostenfunktionen K₁(x) = K₂(x) liefert die kritische Benutzerzahl.',
    formulaOrSyntax:
      'Stückdeckungsbeitrag: db = p − k_v\nBreak-Even-Menge: x_BE = K_fix / (p − k_v)\nKritische Menge (Make-or-Buy): K_fix1 + k_v1 × x = K_fix2 + k_v2 × x',
    workedExample:
      'On-Prem: 4.800 € fix + 10 €/User | SaaS: 0 € fix + 50 €/User:\n4.800 + 10x = 50x → 40x = 4.800 → x = 120 User (ab 121 Usern ist On-Prem günstiger).',
    examTrap:
      'Bei nicht-ganzzahligen Break-Even-Mengen (z. B. 42,2 Stück) für die Gewinnzone IMMER aufrunden (43 Stück)!',
    relatedIds: ['lex_amortisation_tco', 'lex_cloud_service_modelle'],
  },

  // =========================================================================
  // NETZWERKTECHNIK, OSI, IPV4/IPV6, VLAN, ROUTING & PROTOKOLLE
  // =========================================================================
  {
    id: 'lex_osi_modell',
    term: 'ISO/OSI 7-Schichten-Referenzmodell',
    aliases: ['OSI-Modell', 'Schichtenmodell', 'PDU', 'Kapselung', 'Enkapsulierung'],
    letter: 'O',
    category: 'net_protocols',
    examParts: ['AP1', 'AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 3', 'LF 9'],
    shortDef: 'Standardisiertes 7-Schichten-Modell zur Beschreibung und Fehlersuche von Netzwerkkommunikation von der Bitübertragung (L1) bis zur Anwendung (L7).',
    deepDive:
      'Jede Schicht erfüllt eine klar abgegrenzte Aufgabe und kommuniziert logisch mit derselben Schicht der Gegenseite. Beim Senden fügt jede Schicht ihren Header hinzu (Enkapsulierung: Daten → Segment → Paket → Frame → Bits); beim Empfänger werden die Header von unten nach oben wieder entfernt (Dekapsulierung). Merkspruch von L7 nach L1: „Alle Deutschen Studenten Trinken Verschiedene Sorten Bier“ (Anwendung, Darstellung, Sitzung, Transport, Vermittlung, Sicherung, Bitübertragung).',
    formulaOrSyntax:
      'L7 Anwendung (Daten): HTTP, DNS, DHCP, SMTP, SSH\nL6 Darstellung (Daten): TLS, UTF-8, JSON, Kompression\nL5 Sitzung (Daten): RPC, Session-Steuerung\nL4 Transport (Segment/Datagramm): TCP, UDP, Ports\nL3 Vermittlung (Paket): IPv4, IPv6, ICMP, OSPF, Router\nL2 Sicherung (Frame): Ethernet, MAC, ARP, VLAN 802.1Q, STP, Switch\nL1 Bitübertragung (Bit): Cat6A/7, LWL, WLAN-Funk, Hub, Repeater',
    workedExample:
      'Troubleshooting Bottom-Up: 1) Link-LED/Kabel (L1) → 2) MAC/VLAN am Switch (L2) → 3) IP/Ping Gateway (L3) → 4) Port 443 mit Test-NetConnection (L4) → 5) DNS/HTTP-Antwort (L7).',
    examTrap:
      'Switch = Layer 2 (MAC), Router = Layer 3 (IP), Hub/Repeater/Patchpanel = Layer 1! ARP liegt zwischen L2 und L3 (oft L2 zugeordnet).',
    relatedIds: ['lex_tcp_udp', 'lex_vlan_8021q', 'lex_arp_ndp'],
  },
  {
    id: 'lex_ipv4_cidr',
    term: 'IPv4, CIDR & VLSM-Subnetting',
    aliases: ['Subnetzmaske', 'Netz-ID', 'Broadcast', 'Hostanteil', 'RFC 1918', 'APIPA'],
    letter: 'I',
    category: 'net_protocols',
    examParts: ['AP1', 'AP2-T1'],
    lernfelder: ['LF 3', 'LF 9'],
    shortDef: '32-Bit-Adressierung mit variabler Netz-/Host-Trennung (CIDR) und bedarfsgerechter Teilnetzaufteilung (VLSM).',
    deepDive:
      'Eine IPv4-Adresse besteht aus 32 Bit (4 Oktette). Die CIDR-Notation (/n) gibt an, wie viele Bits den Netzanteil bilden; die restlichen h = 32 − n Bits sind der Hostanteil. Pro Subnetz fallen stets 2 Adressen weg: die erste (Netz-ID, alle Host-Bits 0) und die letzte (Broadcast, alle Host-Bits 1). Beim VLSM (Variable Length Subnet Masking) werden Netze IMMER beginnend mit dem GRÖSSTEN Hostbedarf absteigend vergeben, um Überlappungen zu vermeiden! Private Bereiche nach RFC 1918: 10.0.0.0/8, 172.16.0.0/12 (bis 172.31.255.255), 192.168.0.0/16. APIPA (ohne DHCP): 169.254.0.0/16.',
    formulaOrSyntax:
      'Nutzbare Hosts = 2^(32 − CIDR) − 2\nMagic Number (Schrittweite) = 256 − letztes Oktett der Maske\n/24 = 254 | /25 = 126 | /26 = 62 | /27 = 30 | /28 = 14 | /29 = 6 | /30 = 2 Hosts',
    workedExample:
      'VLSM aus 192.168.10.0/24 für 50 Hosts (A), 20 Hosts (B), 2 Router-Links (C):\n1) A (50 Hosts → /26, 62 Hosts): 192.168.10.0/26 (.1–.62, BC .63)\n2) B (20 Hosts → /27, 30 Hosts): 192.168.10.64/27 (.65–.94, BC .95)\n3) C (2 Hosts → /30, 2 Hosts): 192.168.10.96/30 (.97–.98, BC .99).',
    examTrap:
      'Beim VLSM NIEMALS mit dem kleinsten Subnetz anfangen — sonst starten größere Blöcke an ungültigen Adressgrenzen (ein /26 darf nur bei .0, .64, .128 oder .192 beginnen)!',
    relatedIds: ['lex_zahlensysteme', 'lex_ipv6_adressen', 'lex_nat_pat'],
  },
  {
    id: 'lex_ipv6_adressen',
    term: 'IPv6: Aufbau, Adresstypen, RFC 5952 & SLAAC',
    aliases: ['GUA', 'ULA', 'Link-Local', 'Multicast', 'NDP', 'EUI-64', 'Privacy Extensions'],
    letter: 'I',
    category: 'net_protocols',
    examParts: ['AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 9'],
    shortDef: '128-Bit-Internetprotokoll (8 Hex-Blöcke à 16 Bit) ohne Broadcast, mit integrierter Autokonfiguration (SLAAC) und NDP statt ARP.',
    deepDive:
      'IPv6 löst die IPv4-Adressknappheit mit 2¹²⁸ Adressen. Ein Standard-Subnetz hat immer die Präfixlänge /64 (64 Bit Netzpräfix + 64 Bit Interface-ID). Es gibt KEINEN Broadcast mehr — stattdessen Multicast (ff00::/8). Jeder Host erzeugt automatisch eine Link-Local-Adresse (fe80::/10) für lokale Nachbarkommunikation und empfängt per Router Advertisement (ICMPv6) sein globales Präfix (SLAAC). Kürzungsregeln (RFC 5952): 1. Führende Nullen je Hextett weglassen (0042 → 42, 0000 → 0). 2. Längste zusammenhängende Folge aus reinen Null-Blöcken EINMAL durch :: ersetzen.',
    formulaOrSyntax:
      '2000::/3     = Global Unicast (GUA, öffentlich routbar)\nfc00::/7     = Unique Local (ULA, meist fd00::/8, intern)\nfe80::/10    = Link-Local (LLA, nicht routbar, Standard-Gateway)\nff00::/8     = Multicast (ff02::1 Alle Hosts, ff02::2 Alle Router)\n::1/128      = Loopback (localhost)',
    workedExample:
      '2001:0db8:0000:0000:0000:00a0:0000:0001\n→ Führende Nullen weg: 2001:db8:0:0:0:a0:0:1\n→ Längste Nullfolge komprimieren: 2001:db8::a0:0:1',
    examTrap:
      ':: darf in einer IPv6-Adresse HÖCHSTENS EINMAL vorkommen — sonst ist die Anzahl der fehlenden Blöcke nicht eindeutig rekonstruierbar!',
    relatedIds: ['lex_ipv4_cidr', 'lex_arp_ndp', 'lex_dhcp_dora'],
  },
  {
    id: 'lex_tcp_udp',
    term: 'TCP vs. UDP, 3-Way-Handshake & Ports',
    aliases: ['Transmission Control Protocol', 'User Datagram Protocol', 'SYN-ACK', 'Flow Control', 'Ports'],
    letter: 'T',
    category: 'net_protocols',
    examParts: ['AP1', 'AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 3', 'LF 9'],
    shortDef: 'Die beiden Transportprotokolle auf OSI Layer 4: verbindungsorientiertes, zuverlässiges TCP vs. schnelles, verbindungsloses UDP.',
    deepDive:
      'TCP baut vor der Datenübertragung eine Verbindung per 3-Way-Handshake (SYN → SYN-ACK → ACK) auf, garantiert Reihenfolge, Vollständigkeit (Sequenz-/Quittungsnummern, Neuübertragung bei Verlust) und Flusskontrolle (Sliding Window). Der Abbau erfolgt per FIN/ACK (4-Wege). UDP verzichtet auf Handshake und Quittungen — minimaler Overhead und geringe Latenz, ideal für Echtzeitdaten (VoIP, Video-Streaming, Online-Gaming) sowie kurze Anfragen (DNS, DHCP, NTP, SNMP). Ports (16 Bit: 0–65.535) adressieren Anwendungen: Well-Known (0–1023), Registered (1024–49151), Dynamic/Ephemeral (49152–65535).',
    formulaOrSyntax:
      'TCP Verbindungsaufbau: Client [SYN] → Server [SYN-ACK] → Client [ACK]\nTCP Abbau: FIN → ACK → FIN → ACK  (Abbruch: RST)\nSocket = IP-Adresse : Port (z. B. 192.168.10.5:443)',
    workedExample:
      'Warum nutzt DNS standardmäßig UDP 53, aber für Zonentransfers (AXFR) TCP 53? Kurze Einzelabfragen sollen latenzfrei sein (UDP), große Zonentransfers oder DNSSEC-Antworten brauchen garantierte Vollständigkeit (TCP).',
    examTrap:
      'Beim SYN-Flooding (DoS) sendet der Angreifer massenhaft SYN-Pakete ohne abschließendes ACK → halboffene Verbindungen füllen die State-Table (Gegenmaßnahme: SYN-Cookies).',
    relatedIds: ['lex_osi_modell', 'lex_dns_records', 'lex_firewall_dmz'],
  },
  {
    id: 'lex_dhcp_dora',
    term: 'DHCP (DORA-Ablauf, Lease & Relay Agent)',
    aliases: ['Dynamic Host Configuration Protocol', 'IP-Helper', 'DHCP-Snooping', 'Reservierung'],
    letter: 'D',
    category: 'net_protocols',
    examParts: ['AP1', 'AP2-T1'],
    lernfelder: ['LF 3', 'LF 9'],
    shortDef: 'Automatische Zuweisung von IP-Adresse, Subnetzmaske, Gateway und DNS-Server an Clients über den 4-stufigen DORA-Prozess (UDP 67/68).',
    deepDive:
      'Ein Client ohne IP sendet ein Broadcast-Paket (DHCP Discover) ins LAN. Der DHCP-Server antwortet mit einem Angebot (Offer), der Client fordert es an (Request) und der Server bestätigt verbindlich (Acknowledge) inklusive Lease-Dauer. Nach 50 % der Lease-Zeit (T1) versucht der Client per Unicast beim selben Server zu verlängern; nach 87,5 % (T2) per Broadcast an alle DHCP-Server. Da Router Broadcasts standardmäßig NICHT weiterleiten, benötigt man in getrennten VLANs/Subnetzen einen DHCP Relay Agent (Cisco: `ip helper-address`), der den Broadcast als Unicast an den zentralen DHCP-Server weiterleitet.',
    formulaOrSyntax:
      'D = Discover (Client → Broadcast 255.255.255.255, UDP 68→67)\nO = Offer    (Server → Client, UDP 67→68)\nR = Request  (Client → Broadcast, wählt Angebot)\nA = Ack      (Server → Client, vergibt Lease)',
    workedExample:
      'Schutz vor Rogue-DHCP-Servern (Angreifer verteilt falsches Gateway): Auf Access-Switches „DHCP Snooping“ aktivieren — nur der Uplink-Port zum echten Server ist „Trusted“.',
    examTrap:
      'Fällt der DHCP-Server aus, bekommt ein neuer Windows-Client KEINE Fehlermeldung ohne IP, sondern eine APIPA-Adresse aus 169.254.0.0/16 (nur lokal erreichbar, kein Internet!).',
    relatedIds: ['lex_ipv4_cidr', 'lex_vlan_8021q', 'lex_dns_records'],
  },
  {
    id: 'lex_dns_records',
    term: 'DNS (Auflösung, Zonen & Resource Records)',
    aliases: ['Domain Name System', 'A-Record', 'AAAA', 'CNAME', 'MX', 'PTR', 'TXT', 'SPF', 'SRV'],
    letter: 'D',
    category: 'net_protocols',
    examParts: ['AP1', 'AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 3', 'LF 9'],
    shortDef: 'Hierarchisches Namensauflösungssystem (UDP/TCP Port 53), das Domainnamen in IP-Adressen (Forward) und IPs in Namen (Reverse) übersetzt.',
    deepDive:
      'DNS arbeitet baumförmig: Root-Server (.) → TLD-Server (.de, .com) → Autoritative Nameserver der Domain. Ein Client stellt eine rekursive Anfrage an seinen lokalen Resolver (z. B. Firmen-DNS); dieser fragt iterativ Root → TLD → autoritativ ab und cached das Ergebnis gemäß TTL (Time To Live). Active Directory ist ohne funktionierendes DNS (insbesondere SRV-Records zum Auffinden von Domänencontrollern) nicht betriebsfähig!',
    formulaOrSyntax:
      'A     = Hostname → IPv4          | AAAA = Hostname → IPv6\nCNAME = Alias → anderer Hostname | MX   = Mailserver + Priorität (kleiner = bevorzugt)\nPTR   = IP → Hostname (Reverse)  | NS   = Zuständiger Nameserver\nSRV   = Dienst + Port (AD/SIP)   | TXT  = Freitext (SPF, DKIM, DMARC, Verifikation)\nSOA   = Start of Authority (Seriennummer, Refresh, Retry, TTL)',
    workedExample:
      'Diagnose per CLI: `nslookup -type=MX ihk-oldenburg.de` oder unter Linux `dig +short MX ihk-oldenburg.de`.',
    examTrap:
      'Bei MX-Records gewinnt die KLEINERE Prioritätszahl (Priorität 10 wird vor Priorität 20 versucht)! Und ein CNAME darf nicht mit anderen Records auf der Root-Domain koexistieren.',
    relatedIds: ['lex_active_directory', 'lex_email_security', 'lex_tcp_udp'],
  },
  {
    id: 'lex_arp_ndp',
    term: 'ARP & NDP (Adressauflösung IP ↔ MAC)',
    aliases: ['Address Resolution Protocol', 'Neighbor Discovery Protocol', 'ARP-Spoofing', 'DAI'],
    letter: 'A',
    category: 'net_protocols',
    examParts: ['AP1', 'AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 3', 'LF 9', 'LF 11'],
    shortDef: 'Protokolle zur Ermittlung der Hardware-MAC-Adresse zu einer bekannten Ziel-IP im lokalen Subnetz (ARP bei IPv4, NDP bei IPv6).',
    deepDive:
      'Für die Zustellung eines Ethernet-Frames auf Layer 2 braucht der Sender die Ziel-MAC. Liegt das Ziel im eigenen Subnetz, sendet ARP bei IPv4 einen Broadcast (FF:FF:FF:FF:FF:FF): „Wer hat IP X?“. Das Ziel antwortet per Unicast mit seiner MAC, die im ARP-Cache (`arp -a`) gespeichert wird. Liegt das Ziel in einem ANDEREN Subnetz, wird per ARP die MAC des Standard-Gateways (Routers) ermittelt! Da ARP keine Authentifizierung hat, ist es anfällig für ARP-Spoofing (Man-in-the-Middle) — Gegenmaßnahme: Dynamic ARP Inspection (DAI). Bei IPv6 übernimmt NDP (ICMPv6 Neighbor Solicitation / Advertisement) über Multicast diese Aufgabe.',
    formulaOrSyntax:
      'IPv4: ARP Request (Broadcast) → ARP Reply (Unicast)\nIPv6: NDP Neighbor Solicitation (Multicast) → Neighbor Advertisement\nCLI: arp -a (Windows)  |  ip neigh (Linux)',
    workedExample:
      'PC (192.168.1.10/24) pingt 8.8.8.8: Ziel ist fremdes Netz → Ziel-IP im Paket bleibt 8.8.8.8, aber Ziel-MAC im Ethernet-Frame ist die MAC des Routers!',
    examTrap:
      'Router tauschen beim Weiterleiten eines Pakets IMMER Quell- und Ziel-MAC-Adresse (Layer 2) aus, lassen Quell- und Ziel-IP (Layer 3, außer bei NAT) aber unverändert!',
    relatedIds: ['lex_osi_modell', 'lex_ipv6_adressen', 'lex_routing_ospf_bgp'],
  },
  {
    id: 'lex_vlan_8021q',
    term: 'VLAN & IEEE 802.1Q Tagging',
    aliases: ['Virtual LAN', 'Access Port', 'Trunk Port', 'Inter-VLAN Routing', 'Router-on-a-Stick'],
    letter: 'V',
    category: 'net_protocols',
    examParts: ['AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 9', 'LF 11'],
    shortDef: 'Logische Segmentierung eines physischen Switches in getrennte Broadcast-Domänen auf OSI Layer 2 mittels 4-Byte-VLAN-Tag.',
    deepDive:
      'VLANs trennen Abteilungen, Gäste-WLAN, VoIP, Management und IoT-Geräte sauber voneinander — für mehr Sicherheit, geringere Broadcast-Last und flexible Standortwahl. Access-Ports verbinden Endgeräte und senden ungetaggte Frames genau eines VLANs. Trunk-Ports verbinden Switches untereinander oder zum Router und transportieren mehrere VLANs gleichzeitig mithilfe eines 4-Byte-Tags (IEEE 802.1Q, 12-Bit VLAN-ID = bis zu 4.094 nutzbare VLANs). Kommunikation zwischen verschiedenen VLANs erfordert zwingend Layer-3-Routing (L3-Switch oder Router-on-a-Stick mit Subinterfaces).',
    formulaOrSyntax:
      '802.1Q Tag (4 Byte im Ethernet-Header): TPID (0x8100, 16 Bit) + PCP/DEI + VID (12 Bit: 1–4094)\nAccess-Port: 1 VLAN, untagged (Endgeräte)\nTrunk-Port: mehrere VLANs, tagged (Switch ↔ Switch / Router)',
    workedExample:
      'VLAN 10 (Verwaltung 10.0.10.0/24), VLAN 20 (Produktion 10.0.20.0/24), VLAN 99 (Management): Alle 3 laufen über denselben 10G-Glasfaser-Trunk zum Core-L3-Switch.',
    examTrap:
      'VLAN 1 (Standard-VLAN) und das Native VLAN auf Trunks aus Sicherheitsgründen nie produktiv nutzen (Schutz vor VLAN-Hopping)!',
    relatedIds: ['lex_stp_rstp', 'lex_routing_ospf_bgp', 'lex_firewall_dmz'],
  },
  {
    id: 'lex_stp_rstp',
    term: 'STP / RSTP & LACP (Layer-2-Redundanz)',
    aliases: ['Spanning Tree Protocol', 'Broadcast-Sturm', 'Root Bridge', 'Link Aggregation', '802.3ad'],
    letter: 'S',
    category: 'net_protocols',
    examParts: ['AP2-T1'],
    lernfelder: ['LF 9', 'LF 10'],
    shortDef: 'Mechanismen zur Vermeidung von Switching-Loops (STP/RSTP) und zur aktiven Bündelung paralleler Switch-Links (LACP).',
    deepDive:
      'Verbindet man Switches redundant im Ring, entstehen ohne Schutz sofort zerstörerische Broadcast-Stürme (Ethernet-Frames haben keine TTL!). STP (IEEE 802.1D) bzw. das schnellere RSTP (802.1w, Konvergenz < 2 s statt 30–50 s) wählt eine Root Bridge (niedrigste Bridge-ID = Priorität + MAC) und setzt redundante Pfade logisch in den Blocking/Discarding-Zustand. Will man hingegen mehrere parallele Kabel zwischen zwei Switches oder einem Server GLEICHZEITIG für doppelte Bandbreite und Ausfallsicherheit nutzen, bündelt man sie mit Link Aggregation / LACP (IEEE 802.3ad / 802.1AX) zu einem logischen Link.',
    formulaOrSyntax:
      'Bridge-ID = Priorität (Standard 32768, Schritte à 4096) + MAC-Adresse\nRoot Bridge = Switch mit KLEINSTER Bridge-ID!\nRSTP: IEEE 802.1w | LACP: IEEE 802.3ad / 802.1AX',
    workedExample:
      'Core-Switch manuell auf Priority 4096 konfigurieren, damit kein versehentlich angeschlossener kleiner Access-Switch mit niedrigerer MAC-Adresse zur Root Bridge wird.',
    examTrap:
      'STP blockiert redundante Pfade (keine doppelte Bandbreite!), LACP bündelt sie aktiv. Beides ergänzt sich ideal in Campus-Netzen.',
    relatedIds: ['lex_vlan_8021q', 'lex_hochverfuegbarkeit_sla'],
  },
  {
    id: 'lex_routing_ospf_bgp',
    term: 'Routing (Statisch, OSPF, BGP & Standardroute)',
    aliases: ['Routingtabelle', 'Longest Prefix Match', 'Metrik', 'Autonomes System', 'Default Route'],
    letter: 'R',
    category: 'net_protocols',
    examParts: ['AP2-T1'],
    lernfelder: ['LF 9'],
    shortDef: 'Weiterleitung von IP-Paketen zwischen verschiedenen Netzen anhand der Routingtabelle (Longest Prefix Match) über statische oder dynamische Verfahren.',
    deepDive:
      'Ein Router prüft bei jedem Paket die Ziel-IP gegen seine Routingtabelle und wählt den Eintrag mit der längsten übereinstimmenden Präfixlänge (Longest Prefix Match, z. B. /26 vor /24 vor 0.0.0.0/0). Statische Routen sind einfach und ressourcensparend für kleine Netze, passen sich aber bei Leitungsausfällen nicht automatisch an. Dynamische Routing-Protokolle tauschen Routen selbstständig aus: OSPF (Interior Gateway Protocol, Link-State, Dijkstra-Algorithmus, Metrik = Bandbreiten-Kosten) innerhalb von Unternehmen; BGP (Exterior Gateway Protocol, Path-Vector, TCP Port 179) zwischen Autonomen Systemen (ISPs) im Internet.',
    formulaOrSyntax:
      'Standardroute (IPv4): 0.0.0.0/0 via <Next-Hop>\nStandardroute (IPv6): ::/0 via <Next-Hop>\nOSPF: IGP (Link-State, IP-Protokoll 89, Dijkstra)\nBGP:  EGP (Path-Vector, TCP Port 179, AS-Pfad)',
    workedExample:
      'Ziel-IP 10.10.5.20 passt zu 10.10.0.0/16 (Gateway A) und 10.10.5.0/24 (Gateway B) → Router wählt Gateway B (/24 ist spezifischer als /16!).',
    examTrap:
      'Verwechsle niemals Standard-Gateway (nur für unbekannte Netze via 0.0.0.0/0) mit einer spezifischen statischen Route!',
    relatedIds: ['lex_ipv4_cidr', 'lex_vlan_8021q', 'lex_nat_pat'],
  },
  {
    id: 'lex_nat_pat',
    term: 'NAT, PAT (NAPT) & Port-Forwarding',
    aliases: ['Network Address Translation', 'Masquerading', 'SNAT', 'DNAT', 'Overloading'],
    letter: 'N',
    category: 'net_protocols',
    examParts: ['AP1', 'AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 3', 'LF 9', 'LF 11'],
    shortDef: 'Übersetzung privater LAN-IPv4-Adressen (RFC 1918) in öffentliche IP-Adressen (und umgekehrt) am Router oder an der Firewall.',
    deepDive:
      'Da private IPv4-Adressen (192.168.x.x, 10.x.x.x) im Internet nicht geroutet werden, ersetzt der Router ausgehend die Quell-IP durch seine öffentliche WAN-IP (SNAT). Damit hunderte interne Clients gleichzeitig über EINE einzige öffentliche IP surfen können, nutzt PAT (Port Address Translation / NAPT / Masquerading) zusätzlich eindeutige Quellports in einer NAT-Tabelle. Für erreichbare Server (z. B. Webserver in der DMZ) wird DNAT / Port-Forwarding genutzt: Anfragen an <WAN-IP>:443 werden gezielt auf <DMZ-Server>:443 umgeleitet.',
    formulaOrSyntax:
      'SNAT / PAT (Ausgehend): 192.168.1.25:51234 → 203.0.113.5:40001\nDNAT / Port-Forwarding (Eingehend): 203.0.113.5:443 → 172.16.10.20:443',
    workedExample:
      'Client A (192.168.1.10:50000) und Client B (192.168.1.11:50000) greifen gleichzeitig auf HTTPS zu → Router ordnet extern unterschiedliche Ports (z. B. :61001 und :61002) zu, damit Antworten eindeutig rückübersetzt werden.',
    examTrap:
      'NAT ist KEINE echte Firewall-Sicherheitsfunktion (auch wenn es indirekt direkte Zugriffe erschwert) — und bei IPv6 wird NAT im Normalfall gar nicht mehr benötigt!',
    relatedIds: ['lex_ipv4_cidr', 'lex_firewall_dmz', 'lex_reverse_proxy_lb'],
  },
  {
    id: 'lex_en50173_verkabelung',
    term: 'Strukturierte Gebäudeverkabelung (EN 50173 / ISO 11801)',
    aliases: ['Primärbereich', 'Sekundärbereich', 'Tertiärbereich', 'Cat6A', 'Cat7', 'LWL', 'OS2', 'OM4'],
    letter: 'S',
    category: 'net_protocols',
    examParts: ['AP1', 'AP2-T1'],
    lernfelder: ['LF 3', 'LF 9'],
    shortDef: 'Genormte dreistufige Verkabelungsstruktur aus Campus- (Primär), Gebäude- (Sekundär) und Etagenverkabelung (Tertiär) mit Kupfer- und Glasfaserstandards.',
    deepDive:
      'EN 50173 trennt ein Netzwerk sauber in drei Ebenen: 1) Primärbereich (Gelände/Campus, zwischen Gebäuden): Singlemode-LWL (OS2, gelber Mantel, 9/125 µm) — Kilometerreichweite, EMV-immun, galvanische Trennung (Blitzschutz!). 2) Sekundärbereich (Steigbereich im Gebäude zwischen Gebäude- und Etagenverteiler): Multimode-LWL (OM3/OM4 türkis/violett, 50/125 µm, bis 300–400 m bei 10G) oder Singlemode. 3) Tertiärbereich (Etage vom Etagenverteiler zur Dose): Twisted-Pair-Kupferkabel Cat6A/Cat7 (S/FTP), max. 100 m Gesamtlänge (90 m starres Verlegekabel + max. 10 m flexible Patchkabel).',
    formulaOrSyntax:
      'Tertiär (Kupfer): max. 100 m = 90 m Permanent Link + 10 m Patchkabel\nCat6A: 500 MHz → 10 Gbit/s bis 100 m (RJ45)\nLWL Multimode (OM3/OM4): 50/125 µm (LED/VCSEL, ~300–400 m @ 10G)\nLWL Singlemode (OS2): 9/125 µm (Laser, mehrere km @ 10G/100G)',
    workedExample:
      'Warum zwischen zwei Werkshallen (180 m Abstand) zwingend Glasfaser statt Cat7? 1) Kupfer max. 100 m überschritten, 2) keine Potenzialverschleppung/Blitzschutz, 3) unempfindlich gegen EMV-Störungen durch Maschinen.',
    examTrap:
      'Stecker RJ45 ist nur bis Cat6A spezifiziert — Cat7-Verlegekabel nutzt in der Praxis oft Cat6A-RJ45-Module, wodurch die Gesamtstrecke (Channel) der Klasse EA (Cat6A) entspricht!',
    relatedIds: ['lex_poe_standards', 'lex_wlan_standards'],
  },
  {
    id: 'lex_poe_standards',
    term: 'PoE (Power over Ethernet: af / at / bt)',
    aliases: ['802.3af', '802.3at', '802.3bt', 'PSE', 'PD', 'PoE-Budget'],
    letter: 'P',
    category: 'net_protocols',
    examParts: ['AP1', 'AP2-T1'],
    lernfelder: ['LF 3', 'LF 9'],
    shortDef: 'Gleichzeitige Strom- und Datenversorgung netzwerkfähiger Endgeräte (APs, VoIP-Telefone, IP-Kameras) über ein einziges Twisted-Pair-Kabel.',
    deepDive:
      'Ein PoE-Switch oder PoE-Injektor (PSE = Power Sourcing Equipment) versorgt Endgeräte (PD = Powered Device) ohne separate Steckdose. In der Prüfung muss häufig das Gesamt-PoE-Budget eines Switches geprüft werden: Wenn ein 24-Port-Switch nur 180 W Gesamtbudget hat, kann er NICHT 24 Geräte mit je 15 W (= 360 W) versorgen!',
    formulaOrSyntax:
      'IEEE 802.3af (PoE):     max. 15,4 W am Switch  → 12,95 W am Endgerät\nIEEE 802.3at (PoE+):    max. 30,0 W am Switch  → 25,5 W am Endgerät\nIEEE 802.3bt (PoE++):   Typ 3: 60 W (51 W PD) | Typ 4: 90–100 W (71 W PD)',
    workedExample:
      '12 Access Points à 18 W (PoE+) + 10 VoIP-Telefone à 6 W:\nBedarf = (12 × 18 W) + (10 × 6 W) = 216 + 60 = 276 W → Switch benötigt mind. ~350–370 W PoE-Budget (inkl. Reserve).',
    examTrap:
      'Durch den Leitungswiderstand auf bis zu 100 m Kupferkabel kommt am Endgerät immer WENIGER Leistung an als am Switch eingespeist wird!',
    relatedIds: ['lex_en50173_verkabelung', 'lex_wlan_standards', 'lex_ohm_elektrotechnik'],
  },
  {
    id: 'lex_wlan_standards',
    term: 'WLAN-Standards (Wi-Fi 5/6/6E/7, Kanäle & WPA3)',
    aliases: ['IEEE 802.11ax', '802.11be', '2,4 GHz', '5 GHz', '6 GHz', 'WPA3-Enterprise', 'SAE'],
    letter: 'W',
    category: 'net_protocols',
    examParts: ['AP1', 'AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 3', 'LF 9', 'LF 11'],
    shortDef: 'Drahtlose Netzwerkstandards nach IEEE 802.11, überlappungsfreie Frequenzkanäle sowie sichere Verschlüsselung mit WPA3.',
    deepDive:
      'WLAN nutzt die lizenzfreien Frequenzbänder 2,4 GHz (höhere Reichweite/Wanddurchdringung, aber voll — in Europa nur 3 überlappungsfreie Kanäle: 1, 6, 11 oder 1, 5, 9, 13), 5 GHz (mehr Kanäle, höhere Datenrate, DFS-Radar-Erkennung) und 6 GHz (Wi-Fi 6E/7, extrem breite Kanäle). Für Unternehmensnetze ist WPA3-Enterprise mit IEEE 802.1X / RADIUS (individuelle Zertifikate/Zugangsdaten je Nutzer statt geteiltem WLAN-Passwort) der Goldstandard. WPA3-Personal nutzt SAE (Simultaneous Authentication of Equals) gegen Offline-Wörterbuchangriffe.',
    formulaOrSyntax:
      '802.11ac = Wi-Fi 5 (nur 5 GHz)\n802.11ax = Wi-Fi 6 (2,4 + 5 GHz, OFDMA) | Wi-Fi 6E (+ 6 GHz)\n802.11be = Wi-Fi 7 (MLO Multi-Link Operation, 320-MHz-Kanäle)\n2,4 GHz überlappungsfrei: Kanäle 1, 6, 11 (20 MHz)',
    workedExample:
      'Mitarbeiter-WLAN (VLAN 10, WPA3-Enterprise mit 802.1X) strikt trennen von Gäste-WLAN (VLAN 50, Captive Portal, Client-Isolation, Firewall blockt Zugriff ins interne LAN).',
    examTrap:
      '„SSID verstecken“ und „MAC-Filter“ sind KEINE wirksamen Sicherheitsmaßnahmen — beide lassen sich in Sekunden mitgeschnitten/gespooft umgehen!',
    relatedIds: ['lex_8021x_nac', 'lex_vlan_8021q', 'lex_poe_standards'],
  },
  {
    id: 'lex_reverse_proxy_lb',
    term: 'Forward Proxy, Reverse Proxy & Load Balancer',
    aliases: ['Nginx', 'HAProxy', 'TLS-Terminierung', 'Round Robin', 'WAF'],
    letter: 'R',
    category: 'net_protocols',
    examParts: ['AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 9', 'LF 10', 'LF 11'],
    shortDef: 'Vermittlungsserver vor Clients (Forward Proxy) oder vor Backend-Servern (Reverse Proxy / Load Balancer) für Schutz, Caching und Lastverteilung.',
    deepDive:
      'Ein Forward Proxy steht stellvertretend für interne Clients (URL-Filter, Caching, Anonymisierung interner IPs Richtung Internet). Ein Reverse Proxy steht in der DMZ VOR den eigenen Web-/App-Servern: Er nimmt externe HTTPS-Anfragen entgegen, führt TLS-Terminierung durch, verbirgt die interne Server-Topologie und prüft Anfragen (oft als WAF). Ein Load Balancer verteilt den Traffic per Algorithmus (Round Robin, Least Connections, IP-Hash) plus Health-Checks auf mehrere Backend-Instanzen für Skalierung und Hochverfügbarkeit.',
    formulaOrSyntax:
      'Forward Proxy: Client → [Proxy] → Internet\nReverse Proxy / LB: Internet → [DMZ Reverse Proxy / LB] → Backend 1, 2, 3',
    workedExample:
      'Ausfall von Webserver 2 wird vom HAProxy-Healthcheck nach 3 Sekunden erkannt — neue Anfragen gehen automatisch nur noch an Webserver 1 & 3.',
    examTrap:
      'Forward Proxy schützt/kontrolliert CLIENTS (ausgehend), Reverse Proxy schützt/skaliert SERVER (eingehend)!',
    relatedIds: ['lex_firewall_dmz', 'lex_hochverfuegbarkeit_sla', 'lex_http_rest_api'],
  },
];
