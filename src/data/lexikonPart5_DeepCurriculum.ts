import type { LexikonEntry } from './lexikonTypes';

/**
 * Mega-Lexikon Teil 5:
 * 22 vertiefende IHK-Oldenburg-Prüfungsthemen (Serverraum, Topologien, LWL-Stecker,
 * Wireshark, PowerShell, RegEx, QM/ISO 9001, BGB-Verzug, BWL-Kennzahlen, CPS-Busse u. v. m.)
 */
export const LEXIKON_PART5_DEEP: LexikonEntry[] = [
  {
    id: 'lex_topologien',
    term: 'Netzwerk-Topologien (Stern, Erweiterter Stern, Baum, Mesh, Ring, Bus)',
    aliases: ['Physische Topologie', 'Logische Topologie', 'Vollvermascht', 'Teilweise vermascht'],
    letter: 'N',
    category: 'net_protocols',
    examParts: ['AP1', 'AP2-T1'],
    lernfelder: ['LF 3', 'LF 9'],
    shortDef: 'Strukturformen physischer und logischer Netzwerkverbindungen inkl. Vor-/Nachteile bei Ausfallsicherheit, Kosten und Skalierbarkeit.',
    deepDive:
      'In modernen LANs dominiert die (erweiterte) Sterntopologie mit Switches als zentralen Knoten: Fällt ein Endgerät oder Kabel aus, läuft das übrige Netz ungestört weiter — fällt jedoch der zentrale Switch aus (SPOF), ist das Segment tot. Deshalb nutzt man im Core/Backbone-Bereich teilvermaschte (Partial Mesh) oder vollvermaschte (Full Mesh) Topologien mit redundanten Switches und STP/LACP. Die alte Bustopologie (Koax-Kabel mit Abschlusswiderständen) und physische Ringtopologien sind im Ethernet-LAN historisch, kommen aber in industriellen Feldbussen (CAN, Profibus) noch vor.',
    formulaOrSyntax:
      'Vollvermaschtes Netz (Full Mesh) mit n Knoten:\nAnzahl benötigter Direktverbindungen = n × (n − 1) / 2',
    workedExample:
      '6 Rechenzentrums-Standorte sollen vollvermascht verbunden werden:\n6 × 5 / 2 = 15 Direktleitungen (sehr hohe Ausfallsicherheit, aber hohe Leitungskosten!).',
    examTrap:
      'Bei Vollvermaschung steigt die Leitungsanzahl quadratisch! Ab 5–6 Standorten ist eine teilvermaschte Topologie oder Hub-and-Spoke mit redundantem Core wirtschaftlicher.',
    relatedIds: ['lex_stp_rstp', 'lex_en50173_verkabelung'],
  },
  {
    id: 'lex_lwl_stecker_spleissen',
    term: 'Glasfaser-Technik: Stecker (LC, SC, ST), Dämpfung & Spleißen',
    aliases: ['Duplex', 'Simplex', 'Fusionsspleiß', 'OTDR', 'Biegeradius', 'Transceiver SFP+'],
    letter: 'G',
    category: 'net_protocols',
    examParts: ['AP1', 'AP2-T1'],
    lernfelder: ['LF 3', 'LF 9'],
    shortDef: 'Lichtwellenleiter-Steckverbinder, SFP/SFP+-Module, Dämpfungsbudget und fachgerechte Verbindungstechnik durch Fusionsspleißen.',
    deepDive:
      'LWL überträgt Daten mittels Lichtimpulsen über Totalreflexion im Glaskern. Im Rechenzentrum ist heute der kompakte LC-Duplex-Stecker (Lucent Connector, halbe Größe von SC) für SFP/SFP+/QSFP-Transceiver Standard; SC (quadratisch, Push-Pull) findet man oft an Hausanschlüssen/Patchfeldern, ST (Bajonett) in Altinstallationen. Glasfasern werden per Fusionsspleiß (Lichtbogen verschmilzt Faserenden, extrem geringe Dämpfung < 0,05 dB) dauerhaft verbunden. Zu enge Biegeradien oder verschmutzte Stecker-Stirnflächen verursachen hohe Dämpfung oder Totalausfall (Messung per OTDR).',
    formulaOrSyntax:
      'LC-Duplex: Standard im RZ (SFP/SFP+) · SC: Push-Pull · MPO/MTP: 12/24 Fasern für 40G/100G/400G\nSinglemode (OS2, gelb, 9/125 µm, Laser 1310/1550 nm) vs. Multimode (OM3/OM4, 50/125 µm, 850 nm)',
    examTrap:
      'Bei Glasfaser-Patchkabeln muss Senden (TX) immer auf Empfangen (RX) der Gegenseite treffen (Cross-Over in Duplex-Patchkabeln) — und niemals mit bloßem Auge in aktive Laser-SFP-Ports blicken!',
    relatedIds: ['lex_en50173_verkabelung'],
  },
  {
    id: 'lex_wireshark_paketanalyse',
    term: 'Wireshark & Netzwerkanalyse (PCAP, Filter, SPAN / Mirror-Port)',
    aliases: ['Sniffer', 'Display Filter', 'Port Mirroring', 'TCP Stream', 'Troubleshooting'],
    letter: 'W',
    category: 'net_protocols',
    examParts: ['AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 9', 'LF 11'],
    shortDef: 'Mitschnitt und Detailanalyse von Netzwerkpaketen auf Frame-, IP-, TCP- und Anwendungsebene zur Fehlersuche und Forensik.',
    deepDive:
      'Da ein Switch Unicast-Frames gezielt nur an den Zielport sendet, sieht ein Diagnose-Laptop mit Wireshark an einem normalen Port nur eigenen Traffic und Broadcasts. Um den Verkehr eines Servers oder VLANs mitzuschneiden, konfiguriert man auf dem Switch einen Mirror-/SPAN-Port (oder nutzt einen physischen Network TAP). Wichtige Wireshark Display-Filter: `ip.addr == 10.0.10.5`, `tcp.port == 443`, `dns`, `http.request`, `tcp.flags.syn == 1 && tcp.flags.ack == 0` (SYN-Scan erkennen) und `tcp.analysis.retransmission` (Paketverlust/Leitungsproblem erkennen).',
    formulaOrSyntax:
      'Display-Filter Beispiele:\nip.src == 192.168.1.10 && tcp.dstport == 443\ndns || arp\ntcp.analysis.retransmission',
    examTrap:
      'Datenschutz-Falle: Das Mitschneiden fremder Mitarbeiter-Datenpakete ohne konkreten Störungsanlass / Betriebsvereinbarung verstößt gegen DSGVO & BetrVG § 87 Abs. 1 Nr. 6!',
    relatedIds: ['lex_tcp_udp', 'lex_mac_switch_learning', 'lex_betrvg_jav'],
  },
  {
    id: 'lex_serverraum_klima_brandschutz',
    term: 'Rechenzentrum: Brandschutz, Kühlung (Kaltgang) & Tier-Klassen',
    aliases: ['Inertgas', 'Brandfrüherkennung', 'RAS', 'Kaltgangeinhausung', 'ASHRAE', 'Zutrittskontrolle'],
    letter: 'R',
    category: 'hw_storage',
    examParts: ['AP1', 'AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 4', 'LF 10'],
    shortDef: 'Physische Sicherheit, effiziente Luftführung und rückstandsfreier Brandschutz für Serverräume und Rechenzentren.',
    deepDive:
      'Ein normgerechter Serverraum schützt Verfügbarkeit und Vertraulichkeit physisch: 1) Zutrittskontrolle (elektronischer Transponder + Protokollierung, Fensterlosigkeit/F90-Brandschutztür, keine Wasserleitungen über Racks, Wassermelder im Doppelboden). 2) Kühlung: Racks stehen Front-an-Front (Kaltgang) und Rückseite-an-Rückseite (Warmgang) mit Kaltgang- oder Warmgangeinhausung + Blindblenden in freien Höheneinheiten (HE), damit sich kalte Zuluft und heiße Abluft nicht mischen (senkt den PUE deutlich!). 3) Brandschutz: Rauchansaugsystem (RAS) zur Früherkennung + Löschanlage mit Inertgas (Stickstoff/Argon) oder chemischem Löschgas (Novec 1230) — NIEMALS klassische Wasser-Sprinkler oder Pulverlöscher auf laufende Server (Totalschaden durch Kurzschluss/Korrosion)!',
    formulaOrSyntax:
      'Server-Rack Maße: 19 Zoll Breite | 1 HE (Höheneinheit / 1U) = 44,45 mm (Standard-Rack = 42 HE)\nBrandschutz RZ: Rauchansaugsystem (RAS) + Inertgas / Novec 1230 (Sauerstoff absenken, rückstandsfrei)\nTier-Klassen (Uptime Institute): Tier I (99,67 %) → Tier II → Tier III (99,98 %, wartbar ohne Ausfall) → Tier IV (99,995 %, fehlertolerant)',
    examTrap:
      'Pulverlöscher zerstören durch feinen leitfähigen Staub sofort jede IT-Elektronik im Raum — bei kleinen Räumen CO₂-Löscher, im RZ Inertgas-Löschanlagen (mit Personenschutz-Vorwarnzeit!).',
    relatedIds: ['lex_pue_green_it', 'lex_usv_auslegung', 'lex_bsi_grundschutz'],
  },
  {
    id: 'lex_green_it_elektrog',
    term: 'Green IT, Lebenszyklus, Blauer Engel & ElektroG (WEEE)',
    aliases: ['Nachhaltigkeit', 'Energy Star', '80 PLUS', 'TCO Certified', 'Datenträgervernichtung DIN 66399'],
    letter: 'G',
    category: 'hw_storage',
    examParts: ['AP1', 'WiSo'],
    lernfelder: ['LF 2', 'LF 4'],
    shortDef: 'Ressourcenschonende Beschaffung, effizienter Betrieb und datenschutzgerechte Entsorgung von IT-Hardware über den gesamten Lebenszyklus.',
    deepDive:
      'Green IT betrachtet den gesamten Lebenszyklus: Herstellung (Graue Energie/CO₂, konfliktfreie Rohstoffe, Reparierbarkeit → Gütesiegel: Blauer Engel, TCO Certified, EPEAT, Energy Star), Betrieb (Virtualisierung/Konsolidierung, effiziente 80-PLUS-Gold/Platinum-Netzteile, Power-Management/Standby, Duplexdruck, Thin Clients, PUE-Optimierung) und Entsorgung (ElektroG / WEEE-Richtlinie: kostenlose Rücknahmepflicht, Recycling statt Restmüll). Vor Verkauf oder Entsorgung alter Datenträger (HDDs, SSDs, Multifunktionsdrucker-Speicher!) ist die unwiderrufliche Datenlöschung nach DSGVO / DIN 66399 Pflicht (z. B. kryptografisches Löschen / Secure Erase bei SSDs oder physisches Schreddern/Degaussing nach Sicherheitsstufe H-4/H-5).',
    formulaOrSyntax:
      '80 PLUS Wirkungsgrad (50 % Last): Bronze 85 % · Silver 88 % · Gold 90 % · Platinum 92 % · Titanium 94 %\nDIN 66399 Sicherheitsstufen (Datenträger): P (Papier), H (Festplatten), E (SSDs/Flash) — mind. Stufe 4/5 für sensible Firmendaten',
    examTrap:
      'Ein einfaches „Schnellformatieren“ unter Windows löscht KEINE Daten — nur das Inhaltsverzeichnis! Und bei SSDs funktioniert klassisches Mehrfach-Überschreiben wegen Wear-Leveling nicht zuverlässig (stattdessen ATA Secure Erase / Crypto-Erase / Schreddern)!',
    relatedIds: ['lex_pue_green_it', 'lex_dsgvo_grundlagen', 'lex_hardware_cpu_ram_pcie'],
  },
  {
    id: 'lex_thin_thick_dedup',
    term: 'Storage-Funktionen: Thin vs. Thick Provisioning, Deduplizierung & Write-Cache',
    aliases: ['Overprovisioning', 'Kompression', 'BBU', 'Write-Back', 'Write-Through', 'IOPS'],
    letter: 'S',
    category: 'hw_storage',
    examParts: ['AP2-T1'],
    lernfelder: ['LF 10'],
    shortDef: 'Speicher-Optimierungstechniken in Virtualisierungs- und SAN/NAS-Systemen sowie sicheres Caching am RAID-Controller.',
    deepDive:
      'Bei Thick Provisioning wird der gesamte konfigurierte Speicherplatz einer VM-Festplatte (z. B. 500 GB) sofort physisch auf dem Storage reserviert (kein Risiko des Vollaufens, konstante Performance). Bei Thin Provisioning wird physisch nur der tatsächlich geschriebene Platz belegt (z. B. 45 GB) — spart enorm Platz, birgt aber bei Überbuchung (Overprovisioning) die Gefahr, dass das Storage vollläuft und ALLE VMs pausieren/abstürzen → strenges Monitoring-Alarming ab 80 % Pflicht! Deduplizierung speichert identische Datenblöcke (z. B. 50 Windows-VMs mit identischen Systemdateien) nur einmal. Bei RAID-Controllern puffert Write-Back-Cache Schreibzugriffe im RAM (extrem schnell), erfordert aber zwingend eine Battery/Flash-Backed Unit (BBU/FBWC) + USV, sonst gehen ungeschriebene Cache-Daten bei Stromausfall verloren!',
    formulaOrSyntax:
      'Thick = Platz sofort reserviert (sicher) | Thin = Platz wächst dynamisch (Monitoring ab 80 % Pflicht!)\nWrite-Through = direkt auf Disk (sicher, langsamer) | Write-Back = erst Cache (schnell, NUR mit BBU/USV!)',
    examTrap:
      'Deduplizierung verbraucht deutlich mehr RAM/CPU auf dem Storage-System und wirkt bei bereits verschlüsselten oder komprimierten Daten (ZIP, JPEG, Video) kaum!',
    relatedIds: ['lex_storage_das_nas_san', 'lex_raid_level', 'lex_virtualisierung_hypervisor'],
  },
  {
    id: 'lex_powershell_pipeline',
    term: 'PowerShell: Objekt-Pipeline, Cmdlets & Automatisierung',
    aliases: ['Verb-Noun', 'Get-ADUser', 'Where-Object', 'ForEach-Object', 'ExecutionPolicy', 'CSV-Import'],
    letter: 'P',
    category: 'server_cloud',
    examParts: ['AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 5', 'LF 9', 'LF 10'],
    shortDef: 'Objektorientierte Windows-Automatisierungs-Shell nach dem Verb-Nomen-Schema für Massenverwaltung von AD, Diensten und Systemen.',
    deepDive:
      'Anders als klassische Linux-Pipes (die reinen Text weitergeben) reicht die PowerShell-Pipeline (`|`) echte .NET-Objekte mit Eigenschaften und Methoden weiter! Dadurch muss man keine Textspalten mühsam mit `awk`/`cut` zerschneiden, sondern filtert direkt nach Objekteigenschaften (`Where-Object { $_.Status -eq "Stopped" }`). Alle Cmdlets folgen streng dem Schema `Verb-Nomen` (`Get-`, `Set-`, `New-`, `Remove-`, `Test-`, `Import-`). In AP2 sehr beliebt: Automatisches Anlegen von 50 AD-Benutzern aus einer CSV-Datei mittels `Import-Csv` + `ForEach-Object` + `New-ADUser`.',
    formulaOrSyntax:
      'Get-Service | Where-Object { $_.Status -eq "Stopped" } | Select-Object Name, DisplayName\nImport-Csv .\\users.csv -Delimiter ";" | ForEach-Object { New-ADUser -Name $_.Name -SamAccountName $_.Login }\nHilfe: Get-Help <Cmdlet> -Examples  |  Eigenschaften: Get-Service | Get-Member',
    examTrap:
      'Vergleichsoperatoren in PowerShell sind NICHT `==`, `>`, `<`, sondern `-eq`, `-ne`, `-gt`, `-lt`, `-ge`, `-le`, `-like`, `-match`!',
    relatedIds: ['lex_active_directory', 'lex_pap_struktogramm'],
  },
  {
    id: 'lex_regex_grundlagen',
    term: 'Reguläre Ausdrücke (RegEx)',
    aliases: ['Regular Expressions', 'Mustererkennung', 'Quantoren', 'grep', 'Validierung'],
    letter: 'R',
    category: 'db_dev_uml',
    examParts: ['AP2-T2'],
    lernfelder: ['LF 5', 'LF 8'],
    shortDef: 'Kompakte Mustersprache zum Suchen, Extrahieren und Validieren von Zeichenketten in Logs, Skripten und Formularen.',
    deepDive:
      'Reguläre Ausdrücke sparen hunderte Zeilen String-Prüfcode bei der Validierung von PLZs, E-Mails, IP-Adressen oder Log-Auswertungen mit `grep -E` und PowerShell `-match`. Anker legen Start (`^`) und Ende (`$`) fest; Zeichenklassen wie `[0-9]` (`\d`), `[A-Za-z]` oder `.` (beliebiges Zeichen) definieren erlaubte Zeichen; Quantoren bestimmen die Häufigkeit (`?` = 0 oder 1, `*` = 0 bis n, `+` = 1 bis n, `{5}` = exakt 5, `{2,4}` = 2 bis 4).',
    formulaOrSyntax:
      '^ = Zeilenanfang · $ = Zeilenende · . = beliebiges Zeichen · \\d = Ziffer [0-9] · \\w = Wortzeichen\n? = 0..1 · * = 0..n · + = 1..n · {n,m} = n bis m mal · (a|b) = a oder b\nDeutsche PLZ (exakt 5 Ziffern): ^\\d{5}$',
    workedExample:
      'Prüfung einer MAC-Adresse (6 Hex-Paare mit Doppelpunkt): `^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$`.',
    examTrap:
      'Ohne `^` und `$` prüft `\\d{5}` nur, ob IRGENDWO im Text 5 Ziffern vorkommen (würde also auch „123456789“ fälschlich akzeptieren)!',
    relatedIds: ['lex_powershell_pipeline', 'lex_pap_struktogramm'],
  },
  {
    id: 'lex_cps_busse_schnittstellen',
    term: 'CPS- & Embedded-Schnittstellen (I²C, SPI, UART, GPIO, Modbus & LoRaWAN)',
    aliases: ['Feldbus', 'Mikrocontroller', 'PWM', 'LPWAN', 'OPC UA'],
    letter: 'C',
    category: 'hw_storage',
    examParts: ['AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 7'],
    shortDef: 'Hardwarenahe Busse zur Anbindung von Sensoren/Aktoren sowie stromsparende Funk- und Industrieprotokolle im IoT.',
    deepDive:
      'In cyber-physischen Systemen (LF 7) kommunizieren Sensoren und Mikrocontroller (z. B. ESP32, Raspberry Pi, SPS) über spezialisierte Schnittstellen: GPIO (digitale Ein-/Ausgänge 0/1, PWM für Helligkeit/Motoren), I²C (2 Leitungen SDA/SCL, synchron, mehrere adressierbare Sensoren am Bus, kurze Distanz), SPI (4 Leitungen MOSI/MISO/SCLK/CS, sehr schnell, Vollduplex), UART/RS-232/RS-485 (seriell, RS-485 störsicher über hunderte Meter → Basis für Modbus RTU; im LAN Modbus TCP Port 502). Für batteriebetriebene Fern-Sensoren (Smart City, Landwirtschaft in Oldenburg/Weser-Ems!) nutzt man LPWAN wie LoRaWAN (mehrere Kilometer Reichweite, winzige Datenpakete, jahrelange Batterielaufzeit).',
    formulaOrSyntax:
      'I²C: 2 Drähte (SDA, SCL) · Multi-Slave per Adresse | SPI: 4 Drähte, schneller Vollduplex\nLoRaWAN: Kilometerreichweite, extrem wenig Strom, kleine Payloads (Byte-Bereich)\nOPC UA: Plattformunabhängiger, verschlüsselter Industrie-4.0-Standard (TCP 4840)',
    examTrap:
      'Klassisches Modbus TCP (Port 502) besitzt KEINE eingebaute Verschlüsselung oder Authentifizierung — niemals ungeschützt ins normale Firmen-LAN oder Internet stellen!',
    relatedIds: ['lex_cps_iot_mqtt', 'lex_vlan_8021q'],
  },
  {
    id: 'lex_qm_iso9001_fmea',
    term: 'Qualitätsmanagement (ISO 9001, KVP, PDCA) & Risikoanalyse (FMEA)',
    aliases: ['Qualitätssicherung', 'Kontinuierlicher Verbesserungsprozess', 'Risikoprioritätszahl', 'Kundenzufriedenheit'],
    letter: 'Q',
    category: 'bwl_wiso_law',
    examParts: ['AP1', 'WiSo', 'Projekt'],
    lernfelder: ['LF 1', 'LF 6', 'LF 12'],
    shortDef: 'Prozessorientierte Sicherung von Produkt- und Servicequalität (ISO 9001) sowie vorbeugende Fehleranalyse mittels FMEA.',
    deepDive:
      'DIN EN ISO 9001 beschreibt Anforderungen an ein Qualitätsmanagementsystem (QMS): Kundenorientierung, klare Prozessbeschreibungen, Messbarkeit (KPIs) und KVP (Kontinuierlicher Verbesserungsprozess nach PDCA). In der FMEA (Fehlermöglichkeits- und Einflussanalyse) werden potenzielle Projekt- oder Betriebsrisiken vorab bewertet: Bedeutung/Schaden (B, 1–10) × Auftretenswahrscheinlichkeit (A, 1–10) × Entdeckungswahrscheinlichkeit (E, 1–10) = Risikoprioritätszahl (RPZ, max. 1.000). Hohe RPZ-Werte erfordern sofortige Gegenmaßnahmen!',
    formulaOrSyntax:
      'RPZ (FMEA) = B (Bedeutung) × A (Auftreten) × E (Entdeckung)  [jeweils Skala 1–10]\nPDCA = Plan → Do → Check → Act (KVP)',
    examTrap:
      'Bei der FMEA bedeutet E = 10, dass ein Fehler EXTREM SCHWER zu entdecken ist (also besonders gefährlich!), nicht leicht!',
    relatedIds: ['lex_iso27001_nis2_kritis', 'lex_softwaretests', 'lex_projektmanagement_phasen'],
  },
  {
    id: 'lex_bwl_kennzahlen',
    term: 'Betriebswirtschaftliche Kennzahlen (Rentabilität, Liquidität, Produktivität)',
    aliases: ['Eigenkapitalrentabilität', 'Wirtschaftlichkeit', 'Umsatzrentabilität', 'Cashflow', 'Umlaufvermögen'],
    letter: 'K',
    category: 'bwl_wiso_law',
    examParts: ['WiSo', 'AP1'],
    lernfelder: ['LF 1', 'LF 2'],
    shortDef: 'Zentrale Kennzahlen zur Messung von Erfolg, Effizienz und Zahlungsfähigkeit eines Unternehmens.',
    deepDive:
      'In WiSo-Aufgaben müssen Produktivität (mengenmäßig!), Wirtschaftlichkeit (wertmäßig!) und Rentabilität (prozentualer Gewinnbezug!) scharf getrennt werden: Produktivität = Output-Menge / Input-Menge (z. B. 120 Tickets / 8 Arbeitsstunden = 15 Tickets/Std.). Wirtschaftlichkeit = Ertrag (€) / Aufwand (€) — ab > 1,0 arbeitet man mit Gewinn. Eigenkapitalrentabilität zeigt die Verzinsung des eingesetzten Kapitals. Liquidität misst die Fähigkeit, fällige Rechnungen jederzeit pünktlich zu bezahlen (Zahlungsunfähigkeit = Insolvenzgrund!).',
    formulaOrSyntax:
      'Produktivität (Menge) = Ausbringungsmenge / Einsatzmenge\nWirtschaftlichkeit (€) = Ertrag / Aufwand  (> 1 = Gewinn)\nEigenkapitalrentabilität [%] = (Gewinn / Eigenkapital) × 100 %\nUmsatzrentabilität [%]       = (Gewinn / Umsatz) × 100 %',
    workedExample:
      'IT-Systemhaus macht 90.000 € Gewinn bei 450.000 € Eigenkapital und 1.500.000 € Umsatz:\nEK-Rentabilität = (90.000 / 450.000) × 100 = 20 % | Umsatzrentabilität = (90.000 / 1.500.000) × 100 = 6 %.',
    examTrap:
      'Ein Unternehmen kann auf dem Papier hohen Gewinn machen und trotzdem INSOLVENT gehen, wenn die Liquidität fehlt (z. B. Kunden zahlen Rechnungen zu spät)!',
    relatedIds: ['lex_break_even_deckungsbeitrag', 'lex_amortisation_tco', 'lex_vwl_markt_konjunktur'],
  },
  {
    id: 'lex_verzug_eigentum_verjaehrung',
    term: 'BGB-Praxis: Lieferverzug, Zahlungsverzug, Eigentumsvorbehalt & Verjährung',
    aliases: ['Mahnung', 'Nachfrist', 'Besitz vs Eigentum', 'Verzugszinsen', 'Regelverjährung 3 Jahre'],
    letter: 'B',
    category: 'bwl_wiso_law',
    examParts: ['WiSo', 'AP1'],
    lernfelder: ['LF 1', 'LF 2'],
    shortDef: 'Kaufmännische Pflichten und Rechte bei gestörtem Kaufvertrag (Verspätung, Nichtzahlung) sowie Trennung von Besitz und Eigentum.',
    deepDive:
      'Besitz ist die tatsächliche Sachherrschaft (z. B. geliehener Firmenlaptop oder geleastes Auto); Eigentum ist die rechtliche Herrschaft. Beim Eigentumsvorbehalt (§ 449 BGB) geht der Besitz bei Lieferung auf den Käufer über, das Eigentum aber erst nach VOLLSTÄNDIGER Bezahlung! Bei Lieferverzug (Fälligkeit überschritten + Mahnung, bzw. entbehrlich bei festem Kalenderdatum wie „Lieferung am 15.05.“) muss der Käufer i. d. R. eine angemessene Nachfrist setzen, bevor er zurücktritt oder Schadensersatz statt der Leistung verlangt. Bei Zahlungsverzug (spätestens 30 Tage nach Fälligkeit/Rechnung im B2B) fallen Verzugszinsen an (B2C: Basiszinssatz + 5 Prozentpunkte; B2B: Basiszinssatz + 9 Prozentpunkte + 40 € Pauschale). Die regelmäßige Verjährungsfrist (§ 195 BGB) beträgt 3 Jahre, beginnend am ENDE des Jahres, in dem der Anspruch entstanden ist!',
    formulaOrSyntax:
      'Besitz = tatsächliche Gewalt (Mieter/Käufer) | Eigentum = rechtliches Gehören (Eigentümer)\nVerzugszinsen (§ 288 BGB): B2C = Basiszins + 5 %-Pkt. | B2B = Basiszins + 9 %-Pkt. (+ 40 €)\nRegelverjährung (§ 195/199 BGB): 3 Jahre ab 31.12. des Entstehungsjahres!',
    workedExample:
      'Rechnung vom 14. März 2026 → Fristbeginn am 31.12.2026 → verjährt mit Ablauf des 31.12.2029 (24:00 Uhr)!',
    examTrap:
      'Bei der 3-jährigen Regelverjährung immer bis zum 31.12. des Entstehungsjahres zählen und dann +3 Jahre addieren — nicht einfach 3 Jahre ab Rechnungsdatum!',
    relatedIds: ['lex_vertragsrecht_bgb', 'lex_bezugskalkulation'],
  },
  {
    id: 'lex_schutzrechte_urhg_patent',
    term: 'Gewerbliche Schutzrechte: Urheberrecht, Patent, Gebrauchsmuster & Marke',
    aliases: ['UrhG', 'DPMA', '20 Jahre Patent', 'Designschutz', 'Software-Urheberrecht'],
    letter: 'U',
    category: 'bwl_wiso_law',
    examParts: ['WiSo', 'AP1'],
    lernfelder: ['LF 1', 'LF 5'],
    shortDef: 'Schutz geistigen Eigentums bei Software, technischen Erfindungen und Firmennamen inkl. Schutzdauer und Anmeldung.',
    deepDive:
      'Das Urheberrecht (UrhG) entsteht AUTOMATISCH mit der Schöpfung eines Werks (z. B. Quellcode, Texte, Grafiken, Fotos) — ohne Anmeldung und kostenlos — und erlischt erst 70 Jahre nach dem Tod des Urhebers! (Bei Arbeitnehmern liegen die wirtschaftlichen Nutzungsrechte an dienstlich erstellter Software nach § 69b UrhG automatisch beim Arbeitgeber.) Technische Erfindungen (neu, erfinderisch, gewerblich anwendbar) schützt man per Patent (Anmeldung beim DPMA/EPA, max. 20 Jahre) oder schneller/günstiger als Gebrauchsmuster („kleines Patent“, max. 10 Jahre — nicht für Verfahren!). Logos, Produktnamen und Slogans schützt die Marke (10 Jahre, beliebig oft verlängerbar).',
    formulaOrSyntax:
      'Urheberrecht (Software/Code): automatisch (keine Anmeldung!), 70 Jahre nach Tod\nPatent (techn. Erfindung):    DPMA-Anmeldung, max. 20 Jahre\nGebrauchsmuster:              max. 10 Jahre (ungeprüftes Registerrecht)\nMarke (Name/Logo):            10 Jahre (unbegrenzt verlängerbar)',
    examTrap:
      'Reine Software-Algorithmen „als solche“ sind in Europa grundsätzlich NICHT patentierbar — sie unterliegen dem Urheberrecht (§ 69a UrhG)!',
    relatedIds: ['lex_softwarelizenzen', 'lex_vertragsrecht_bgb'],
  },
  {
    id: 'lex_zero_downtime_deployment',
    term: 'Deployment-Strategien: Blue/Green, Canary & Rolling Update',
    aliases: ['Rollback', 'Release Management', 'Wartungsfenster', 'Hochverfügbarkeit'],
    letter: 'Z',
    category: 'server_cloud',
    examParts: ['AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 10'],
    shortDef: 'Verfahren zum Einspielen neuer Software- und Serverversionen ohne spürbare Ausfallzeit und mit blitzschnellem Rollback.',
    deepDive:
      'Bei kritischen Diensten sind lange Wartungsfenster unerwünscht. 1) Rolling Update (Standard in Kubernetes): Instanzen werden schrittweise nacheinander aktualisiert (geringer Ressourcenbedarf, aber temporär laufen Alt- und Neuversion parallel). 2) Blue/Green Deployment: Zwei identische Umgebungen („Blue“ = live, „Green“ = neue Version wird getestet) → nach erfolgreichem Test schaltet der Load Balancer schlagartig um; bei Fehlern reicht 1 Klick zurück auf Blue! 3) Canary Release: Erst nur ein kleiner Teil der Nutzer (z. B. 5 % Traffic) landet auf der neuen Version — bei stabilen Metriken/Logs wird schrittweise auf 100 % hochskaliert.',
    formulaOrSyntax:
      'Blue/Green: 2 volle Umgebungen → Sofort-Umschaltung & Sofort-Rollback (doppelte Ressourcen)\nCanary:     Erst 5 % Traffic testen → Schrittweise auf 100 % (geringstes Risiko)\nRolling:    Instanzen nacheinander tauschen (ressourcensparend)',
    examTrap:
      'Datenbank-Schemaänderungen müssen bei Blue/Green und Rolling Updates rückwärtskompatibel sein, damit alte und neue App-Version während der Umstellung fehlerfrei auf dieselbe DB zugreifen können!',
    relatedIds: ['lex_docker_kubernetes', 'lex_reverse_proxy_lb', 'lex_cicd_devops_iac'],
  },
];
