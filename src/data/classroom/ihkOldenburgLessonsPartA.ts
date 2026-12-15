import type { ClassroomLesson } from '../../types/classroom';

/**
 * 5 New IHK Oldenburg FISI (AO 2020) Classroom Units (Part A, Orders 74–78):
 * 74. Cyber-Physische Systeme (CPS), IoT, MQTT & Feldbusse [ap2 · LF7]
 * 75. System-Monitoring & Observability: SNMPv3, Syslog & Prometheus [ap2 · LF11a]
 * 76. NoSQL-Datenbanken, CAP-Theorem, BASE & JSON/XML/YAML [ap2 · LF8]
 * 77. DevOps, CI/CD-Pipelines, IaC & Deployment-Strategien [ap2 · LF10a]
 * 78. ISMS (ISO 27001), PDCA, NIS-2-Richtlinie & KRITIS [ap2 · LF11a]
 */
export const IHK_OLDENBURG_LESSONS_A: ClassroomLesson[] = [
  // =========================================================================
  // 74. CYBER-PHYSISCHE SYSTEME (CPS), IOT, MQTT & FELDBUSSE
  // =========================================================================
  {
    id: 'les_ihk_old_cps_iot_mqtt',
    order: 74,
    stage: 'ap2',
    lernfeld: 'lf7',
    subject: 'hardware',
    moduleId: 'M2',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 22,
    title: {
      de: 'Cyber-Physische Systeme (CPS), IoT, MQTT & Feldbusse (LF 7)',
      en: 'Cyber-Physical Systems (CPS), IoT, MQTT & Fieldbuses (LF 7)',
    },
    subtitle: {
      de: 'Sensoren, Aktoren, A/D-Wandlung, MQTT Publish/Subscribe (QoS 0–2), LoRaWAN & sichere IoT-Segmentierung',
      en: 'Sensors, actuators, ADC conversion, MQTT Publish/Subscribe (QoS 0–2), LoRaWAN & secure IoT segmentation',
    },
    keyTakeaway: {
      de: 'Ein CPS verbindet physische Welt (Sensoren/Aktoren) per Netzwerk mit digitaler Steuerung. MQTT entkoppelt Geräte über einen Broker (Publish/Subscribe) und gehört immer in ein isoliertes IoT-VLAN mit TLS!',
      en: 'A CPS links physical sensors/actuators to digital control over a network. MQTT decouples devices via a broker (Publish/Subscribe) and always belongs in an isolated IoT VLAN with TLS!',
    },
    learningObjectives: [
      {
        de: 'Aufbau eines Cyber-Physischen Systems (Sensor → A/D-Wandler → Mikrocontroller/SPS → Netzwerk → Aktor) erklären',
        en: 'Explain the anatomy of a Cyber-Physical System (sensor → ADC → controller → network → actuator)',
      },
      {
        de: 'Analoge vs. digitale Signale sowie Auflösung (Bit-Tiefe) und Abtastrate bei der A/D-Wandlung berechnen',
        en: 'Distinguish analog vs. digital signals and calculate ADC resolution (bit depth) and sample rate',
      },
      {
        de: 'MQTT (Broker, Topics, Wildcards +/#, QoS 0/1/2, Retain) und Feldbusse (I²C, SPI, Modbus, LoRaWAN) abgrenzen',
        en: 'Compare MQTT (broker, topics, +/# wildcards, QoS 0/1/2, retain) and fieldbuses (I²C, SPI, Modbus, LoRaWAN)',
      },
      {
        de: 'Sicherheitsrisiken von IoT/OT-Geräten erkennen und wirksame Schutzmaßnahmen (VLAN, Firewall, TLS) konzipieren',
        en: 'Identify IoT/OT security risks and design effective safeguards (VLANs, firewalling, TLS)',
      },
    ],
    everydayAnalogy: {
      title: {
        de: 'Das schlaue Gewächshaus mit Wetter-Ansage',
        en: 'The Smart Greenhouse with a Bulletin Board',
      },
      story: {
        de: 'Ein CPS funktioniert wie ein automatisches Gewächshaus: Ein Thermometer misst die Wärme (Sensor), übersetzt den Wert in Zahlen, schickt ihn an eine zentrale Tafel (MQTT-Broker), und die Dachluke (Aktor) liest die Tafel und öffnet sich selbstständig, sobald es zu heiß wird.',
        en: 'A CPS works like an automated greenhouse: a thermometer measures heat (sensor), turns it into numbers, posts it to a bulletin board (MQTT broker), and the roof vent (actuator) reads the board and opens automatically when it gets too hot.',
      },
      simpleStory: [
        {
          de: 'Stell dir ein modernes Gewächshaus vor, in dem Tomaten wachsen. Früher musste jeden Morgen ein Gärtner mit dem Thermometer herumlaufen, die Temperatur ablesen und von Hand ein Fenster aufkurbeln. Ein Cyber-Physisches System (CPS) macht genau diesen Kreislauf automatisch und verbindet ihn mit dem Netzwerk!',
          en: 'Imagine a modern tomato greenhouse. Previously a gardener checked a thermometer and cranked open a window by hand. A Cyber-Physical System (CPS) automates this exact loop and connects it to the network!',
        },
        {
          de: 'Dabei gibt es immer zwei Hauptrollen in der echten Welt: Sensoren sind die Sinnesorgane — sie messen Temperatur, Luftfeuchtigkeit, Bewegung oder Stromverbrauch. Aktoren sind die Muskeln — sie schalten Relais, drehen Motoren, öffnen Ventile oder lassen eine Warnlampe leuchten. Dazwischen sitzt ein kleiner Rechner, der Messwerte in digitale Nullen und Einsen umwandelt.',
          en: 'There are always two physical roles: sensors are the sense organs measuring temperature, humidity, motion, or power; actuators are the muscles switching relays, motors, or valves. Between them sits a tiny computer converting measurements into binary numbers.',
        },
        {
          de: 'Damit hundert Sensoren nicht alle wild durcheinanderreden, nutzt man im IoT oft MQTT wie ein digitales Schwarzes Brett (Broker): Der Sensor heftet einfach einen Zettel ans Thema „halle1/temp: 29 °C“ (Publish). Alle Geräte, die dieses Thema abonniert haben (Subscribe) — etwa Lüfter, Dashboard und Alarm-App — bekommen den Wert sofort zugestellt, ohne dass der Sensor sie überhaupt kennen muss!',
          en: 'To stop hundreds of sensors from talking over each other, IoT commonly uses MQTT like a central bulletin board (broker): a sensor posts to topic "hall1/temp: 29 °C" (Publish), and every subscribed device (Subscribe) receives it immediately without knowing each other directly.',
        },
      ],
      howItWorksSteps: [
        {
          de: '1. Messen (Sensor): Ein physischer Wert (z. B. 28,4 °C im Serverschrank) erzeugt eine kleine analoge elektrische Spannung.',
          en: '1. Sense (Sensor): A physical value (e.g. 28.4 °C in a server rack) generates a small analog electrical voltage.',
        },
        {
          de: '2. Digitalisieren (A/D-Wandler): Der Analog-Digital-Wandler tastet die Spannung regelmäßig ab und speichert sie als Binärzahl (z. B. 10 Bit = 1024 Stufen).',
          en: '2. Digitize (ADC): An analog-to-digital converter samples the voltage and stores it as a binary integer (e.g., 10-bit = 1024 levels).',
        },
        {
          de: '3. Verteilen (MQTT-Broker): Der Mikrocontroller sendet den Wert als schlankes MQTT-Paket über TCP/8883 (TLS) an den zentralen Broker.',
          en: '3. Distribute (MQTT Broker): The microcontroller publishes a lightweight MQTT packet over TCP/8883 (TLS) to the broker.',
        },
        {
          de: '4. Handeln (Aktor): Die Klimasteuerung hat das Topic abonniert, erkennt den Grenzwert und schaltet den Lüfter hoch.',
          en: '4. Act (Actuator): The cooling controller subscribes to the topic, detects the threshold, and ramps up the fan.',
        },
      ],
      ahaMoment: {
        de: 'Aha-Moment: Sensor = Auge/Ohr, Aktor = Hand/Motor, A/D-Wandler = Übersetzer von Natur in Bits, und MQTT-Broker = das Schwarze Brett, an dem alle Geräte locker entkoppelt zusammenarbeiten!',
        en: 'Aha moment: Sensor = eye/ear, actuator = hand/motor, ADC = translator from nature into bits, and MQTT broker = the central board keeping all devices cleanly decoupled!',
      },
      mapping: [
        { everyday: { de: 'Thermometer & Feuchtigkeitsmesser', en: 'Thermometer & humidity meter' }, itConcept: { de: 'Sensor (Eingabe physisch → elektrisch)', en: 'Sensor (physical → electrical input)' } },
        { everyday: { de: 'Motor, Ventil oder Relais-Schalter', en: 'Motor, valve, or relay switch' }, itConcept: { de: 'Aktor (Ausgabe elektrisch → physisch)', en: 'Actuator (electrical → physical action)' } },
        { everyday: { de: 'Schwarzes Brett mit Themen-Fächern', en: 'Bulletin board with labeled folders' }, itConcept: { de: 'MQTT-Broker mit Topics (Publish/Subscribe)', en: 'MQTT Broker with Topics (Publish/Subscribe)' } },
        { everyday: { de: 'Abgesperrter Technik-Raum für Maschinen', en: 'Locked utility room for machinery' }, itConcept: { de: 'Isoliertes OT-/IoT-VLAN mit Firewall-Regeln', en: 'Isolated OT/IoT VLAN with firewall rules' } },
      ],
    },
    glossary: [
      { term: 'CPS (Cyber-Physisches System)', simpleExplanation: { de: 'Verbund aus mechanisch/elektronischen Komponenten (Sensoren, Aktoren) und vernetzter Software zur Steuerung realer Prozesse.', en: 'Networked integration of physical sensors/actuators with software controlling real-world processes.' } },
      { term: 'MQTT (Message Queuing Telemetry Transport)', simpleExplanation: { de: 'Schlankes IoT-Protokoll über TCP (Port 1883 unverschlüsselt, 8883 mit TLS) nach dem Publish/Subscribe-Prinzip über einen zentralen Broker.', en: 'Lightweight TCP IoT protocol (port 1883 plain, 8883 TLS) using Publish/Subscribe via a central broker.' } },
      { term: 'A/D-Wandler (ADC)', simpleExplanation: { de: 'Wandelt zeit- und wertkontinuierliche analoge Messsignale in diskrete digitale Binärwerte um (Auflösung = 2^n Stufen).', en: 'Converts continuous analog signals into discrete binary values (resolution = 2^n steps).' } },
      { term: 'LoRaWAN', simpleExplanation: { de: 'Energiesparendes Langstrecken-Funkprotokoll (LPWAN, mehrere Kilometer Reichweite, winzige Datenraten) für batteriebetriebene Sensoren.', en: 'Low-power wide-area wireless protocol (LPWAN, kilometer range, tiny data rates) for battery sensors.' } },
      { term: 'OT vs. IT', simpleExplanation: { de: 'OT (Operational Technology) steuert physische Maschinen/Sensoren (Fokus: Verfügbarkeit/Echtzeit), IT verarbeitet Geschäftsdaten (Fokus: Vertraulichkeit/Integrität).', en: 'OT controls physical machinery (focus: availability/real-time), IT processes business data (focus: confidentiality/integrity).' } },
    ],
    readingSections: [
      {
        heading: { de: 'Aufbau eines CPS und Grundlagen der A/D-Wandlung', en: 'CPS Architecture and Analog-to-Digital Conversion' },
        paragraphs: [
          {
            de: 'Im KMK-Lernfeld 7 („Cyber-physische Systeme ergänzen“) verlangt die IHK Oldenburg das sichere Zusammenspiel von Sensorik, Aktorik, Embedded-Hardware und Unternehmensnetzwerk. Ein typisches Szenario ist die Temperatur-, Feuchte- und Türkontaktüberwachung in einem Serverraum oder einer Produktionshalle, bei der Messdaten erfasst, digitalisiert, ausgewertet und bei Grenzwertüberschreitung Aktoren oder Alarmmeldungen ausgelöst werden.',
            en: 'In KMK Lernfeld 7 ("Extending Cyber-Physical Systems"), IHK Oldenburg tests the interplay of sensors, actuators, embedded controllers, and corporate networks—for example server-room environmental monitoring triggering alerts or cooling actuators.',
          },
          {
            de: 'Da physikalische Größen wie Temperatur oder Spannung stufenlos (analog) vorliegen, benötigt jeder Mikrocontroller einen Analog-Digital-Wandler (ADC). Zwei Kennzahlen sind prüfungsrelevant: Die Abtastrate (Sampling Rate in Hz) bestimmt, wie oft pro Sekunde gemessen wird, und die Bit-Auflösung n legt fest, in wie viele Stufen (2^n) der Messbereich zerlegt wird. Je höher n, desto kleiner der Quantisierungsfehler.',
            en: 'Because physical quantities are continuous (analog), microcontrollers rely on an ADC. Two exam metrics matter: sampling rate (Hz) sets measurements per second, and bit resolution n defines how many discrete steps (2^n) cover the measurement range.',
          },
        ],
        bulletPoints: [
          { de: 'Sensor-Beispiele: PT100/DHT22 (Temperatur/Feuchte), Reed-Kontakt (Tür), Hall-Sensor (Magnetfeld), Stromzange (Leistung).', en: 'Sensor examples: PT100/DHT22 (temp/humidity), reed switch (door), Hall sensor (magnetic), current clamp.' },
          { de: 'Aktor-Beispiele: Schaltrelais, Schrittmotor, Magnetventil, PWM-gesteuerter Lüfter, akustischer Signalgeber.', en: 'Actuator examples: Relay, stepper motor, solenoid valve, PWM fan, audible alarm.' },
          { de: 'Nyquist-Shannon-Abtasttheorem: Die Abtastfrequenz muss mindestens doppelt so groß sein wie die höchste vorkommende Signalfrequenz (f_a > 2 · f_max).', en: 'Nyquist-Shannon theorem: Sampling frequency must exceed twice the highest signal frequency (f_s > 2 × f_max).' },
        ],
        formulaOrCommand: 'Quantisierungsstufen = 2^n   |   Schrittweite (LSB) = Messbereich / (2^n − 1)   (z. B. 10 Bit bei 0–5 V → 1024 Stufen ≈ 4,89 mV)',
      },
      {
        heading: { de: 'MQTT im Detail: Broker, Topics, Wildcards und QoS-Stufen', en: 'MQTT in Detail: Broker, Topics, Wildcards, and QoS Levels' },
        paragraphs: [
          {
            de: 'MQTT ist das Standardprotokoll in IHK-Prüfungen für IoT-Telemetrie. Im Gegensatz zu klassischem HTTP-Polling (Client fragt Server permanent ab) kommunizieren bei MQTT alle Teilnehmer als Clients über einen zentralen Broker. Publisher senden Nachrichten an hierarchische Topics wie „oldenburg/rz1/rack04/temp“. Subscriber abonnieren gezielte Pfade oder nutzen Wildcards: Das Plus-Zeichen „+“ ersetzt genau eine Ebene, das Doppelkreuz „#“ alle darunterliegenden Ebenen.',
            en: 'MQTT is the go-to IHK IoT telemetry protocol. Unlike HTTP polling, all devices connect as clients to a central broker. Publishers post to hierarchical topics like "oldenburg/dc1/rack04/temp". Subscribers match paths with single-level (+) or multi-level (#) wildcards.',
          },
          {
            de: 'Für zuverlässige Zustellung definiert MQTT drei Quality-of-Service-Stufen (QoS) sowie zwei wichtige Sonderfunktionen: Das Retain-Flag speichert die letzte Nachricht eines Topics auf dem Broker, damit neue Subscriber sofort den aktuellen Status erhalten. Last Will and Testament (LWT) hinterlegt eine Abschiedsnachricht, die der Broker automatisch veröffentlicht, falls ein Sensor unerwartet offline geht.',
            en: 'MQTT defines three Quality of Service (QoS) levels plus two key features: Retain stores the last topic message on the broker for new subscribers, and Last Will and Testament (LWT) publishes an offline alert automatically if a sensor drops unexpectedly.',
          },
        ],
        comparisonTable: {
          caption: { de: 'MQTT Quality-of-Service (QoS) Stufen im IHK-Vergleich', en: 'MQTT Quality-of-Service (QoS) Levels Compared' },
          headers: [
            { de: 'QoS-Stufe', en: 'QoS Level' },
            { de: 'Garantie', en: 'Delivery Guarantee' },
            { de: 'Overhead', en: 'Overhead' },
            { de: 'Typischer Einsatz', en: 'Typical Use Case' },
          ],
          rows: [
            [
              { de: 'QoS 0', en: 'QoS 0' },
              { de: 'At most once (höchstens einmal, Fire & Forget)', en: 'At most once (Fire & Forget)' },
              { de: 'Minimal (kein ACK)', en: 'Minimal (no ACK)' },
              { de: 'Häufige Temperaturwerte alle 5 s', en: 'Frequent 5-second temp readings' },
            ],
            [
              { de: 'QoS 1', en: 'QoS 1' },
              { de: 'At least once (mindestens einmal, Duplikate möglich)', en: 'At least once (duplicates possible)' },
              { de: 'Mittel (PUBACK)', en: 'Medium (PUBACK)' },
              { de: 'Türkontakt, Rauchmelder-Alarm', en: 'Door contact, smoke alarm' },
            ],
            [
              { de: 'QoS 2', en: 'QoS 2' },
              { de: 'Exactly once (genau einmal, 4-Wege-Handshake)', en: 'Exactly once (4-step handshake)' },
              { de: 'Hoch (PUBREC/REL/COMP)', en: 'High (PUBREC/REL/COMP)' },
              { de: 'Abrechnungszähler, kritische Schaltbefehle', en: 'Billing meters, critical switching' },
            ],
          ],
        },
        formulaOrCommand: 'Wildcards:  rz1/+/temp  (alle Racks in rz1)   |   rz1/#  (alle Werte unter rz1)   |   Ports: TCP 1883 (plain) / TCP 8883 (MQTTS)',
      },
      {
        heading: { de: 'Feldbusse & Funkstandards im Vergleich (I²C, SPI, Modbus, OPC UA, LoRaWAN)', en: 'Fieldbuses & Wireless Standards Compared' },
        paragraphs: [
          {
            de: 'Je nach Entfernung, Strombudget und Industrieumgebung kommen unterschiedliche Bus- und Funksysteme zum Einsatz. Auf der Platine sprechen Sensoren per I²C (nur 2 Leitungen SDA/SCL, adressierbar) oder SPI (sehr schnell, 4 Leitungen, Vollduplex). In Industrie- und Gebäudeautomation dominieren Modbus TCP/RTU sowie das moderne, sicherheitsfähige OPC UA.',
            en: 'Depending on distance, power budget, and environment, engineers select different buses. On-board sensors use I²C (2 wires, addressable) or SPI (fast, 4 wires, full duplex). Industrial plants rely on Modbus TCP/RTU and modern secure OPC UA.',
          },
        ],
        bulletPoints: [
          { de: 'I²C (Inter-Integrated Circuit): 2-Draht-Bus (SDA + SCL), kurze Strecken (< 1 m), mehrere Slaves per Adresse.', en: 'I²C: 2-wire bus (SDA + SCL), short distances (< 1 m), multiple addressed slaves.' },
          { de: 'Modbus TCP (Port 502): Einfach, weit verbreitet bei USV/Zählern — aber standardmäßig unverschlüsselt und ohne Authentifizierung!', en: 'Modbus TCP (port 502): Simple, common on UPS/meters — but unencrypted and unauthenticated by default!' },
          { de: 'OPC UA (Port 4840): Plattformunabhängiger Industrie-4.0-Standard mit integrierter X.509-Verschlüsselung und Informationsmodell.', en: 'OPC UA (port 4840): Cross-platform Industry 4.0 standard with built-in X.509 security and data modeling.' },
          { de: 'LoRaWAN vs. WLAN/5G: LoRaWAN erreicht 2–15 km bei jahrelanger Batterielaufzeit, überträgt aber nur wenige Bytes pro Nachricht (kein Video!).', en: 'LoRaWAN vs. Wi-Fi/5G: LoRaWAN spans 2–15 km on years of battery life, carrying only tiny byte payloads (never video!).' },
        ],
      },
      {
        heading: { de: 'IT-Sicherheit für CPS und IoT-Umgebungen (OT-Security)', en: 'IT Security for CPS and IoT Environments (OT Security)' },
        paragraphs: [
          {
            de: 'Viele IoT-Sensoren, Kameras und SPS-Steuerungen haben schwache CPUs, feste Standardpasswörter und erhalten jahrelang keine Firmware-Updates. Werden sie direkt ins normale Büro-LAN gesteckt, entsteht ein ideales Einfallstor für Lateral Movement. Die IHK Oldenburg erwartet daher ein klares Sicherheitskonzept nach Defense-in-Depth.',
            en: 'Many IoT sensors, cameras, and PLCs ship with weak CPUs, default credentials, and rare firmware patches. Plugging them straight into the office LAN creates an easy lateral-movement pivot. IHK Oldenburg expects a Defense-in-Depth hardening plan.',
          },
        ],
        bulletPoints: [
          { de: 'Netzwerksegmentierung: Eigenes IoT-/OT-VLAN ohne direkten Internetzugang; Firewall erlaubt nur genau benötigte Ports (z. B. Sensor → Broker TCP/8883).', en: 'Segmentation: Dedicated IoT/OT VLAN with no direct internet access; firewall allows only required ports (sensor → broker TCP/8883).' },
          { de: 'Verschlüsselung & Auth: MQTTS (TLS 1.3) mit Client-Zertifikaten oder individuellen Zugangsdaten statt anonymem Broker-Zugriff.', en: 'Encryption & Auth: MQTTS (TLS 1.3) with client certificates or unique credentials instead of anonymous broker access.' },
          { de: 'Härtung: Standardpasswörter sofort ändern, ungenutzte Dienste (Telnet/HTTP) abschalten, Signaturprüfung bei Firmware-Updates.', en: 'Hardening: Change default passwords immediately, disable Telnet/HTTP, verify signed firmware updates.' },
        ],
        deepDive: {
          de: 'Prüfungs-Tipp: Bei „Edge Computing“ werden Rohdaten direkt vor Ort auf einem Gateway vorverarbeitet (z. B. Durchschnitt pro Minute statt 100 Werte/Sekunde). Vorteile: weniger Bandbreite, geringere Latenz, Betrieb auch bei WAN-Ausfall und bessere Datensparsamkeit (DSGVO).',
          en: 'Exam tip: Edge computing preprocesses raw sensor streams on a local gateway, saving bandwidth, cutting latency, surviving WAN outages, and supporting GDPR data minimization.',
        },
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_mqtt_qos',
        sentenceBefore: { de: 'Wenn ein Rauchmelder per MQTT garantiert mindestens einmal gemeldet werden muss, aber der 4-Wege-Overhead von QoS 2 zu hoch ist, wählt man', en: 'When a smoke alarm must be delivered at least once over MQTT without the 4-step overhead of QoS 2, choose' },
        sentenceAfter: { de: 'und schützt die Verbindung mit TLS über Port 8883.', en: 'and encrypt the session with TLS over port 8883.' },
        options: [
          { de: 'QoS 1 (At least once)', en: 'QoS 1 (At least once)' },
          { de: 'QoS 0 (At most once)', en: 'QoS 0 (At most once)' },
          { de: 'HTTP GET Polling', en: 'HTTP GET Polling' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'QoS 1 garantiert per PUBACK-Quittung mindestens eine Zustellung — ideal für Alarme bei moderatem Protokoll-Overhead.',
          en: 'QoS 1 guarantees delivery at least once via PUBACK with moderate overhead—ideal for alarms.',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK Oldenburg Kernpunkte zu LF 7 (CPS & IoT)', en: 'IHK Oldenburg Core Points for LF 7 (CPS & IoT)' },
      points: [
        { de: 'MQTT immer sauber beschreiben: Publish/Subscribe-Modell über zentralen Broker, Ports 1883/8883, Wildcards „+“ (1 Ebene) und „#“ (alle Unterebenen), QoS 0/1/2, Retain & LWT.', en: 'Describe MQTT cleanly: Publish/Subscribe via broker, ports 1883/8883, wildcards + and #, QoS 0/1/2, Retain & LWT.' },
        { de: 'Bei IoT-Architekturen in der Klausur IMMER Netzwerksegmentierung (eigenes VLAN + Firewall + TLS) sowie Edge-Vorverarbeitung als Pluspunkte nennen.', en: 'Always specify network segmentation (dedicated VLAN + firewall + TLS) and edge preprocessing in IoT architecture tasks.' },
        { de: 'A/D-Wandler-Rechnung beherrschen: 8 Bit = 256 Stufen, 10 Bit = 1024 Stufen, 12 Bit = 4096 Stufen; Datenrate = Abtastrate × Bit-Tiefe.', en: 'Master ADC math: 8-bit = 256 levels, 10-bit = 1024, 12-bit = 4096; bitrate = sample rate × bit depth.' },
      ],
    },
    references: [
      {
        title: { de: 'Wikipedia: Cyber-physisches System', en: 'Wikipedia: Cyber-physical system' },
        url: 'https://de.wikipedia.org/wiki/Cyber-physisches_System',
        source: 'Wikipedia',
        summary: { de: 'Definition, Architektur und Einsatzfelder von CPS in Industrie 4.0 und IT.', en: 'Definition, architecture, and use cases of CPS in Industry 4.0 and IT.' },
      },
      {
        title: { de: 'Wikipedia: MQTT', en: 'Wikipedia: MQTT' },
        url: 'https://de.wikipedia.org/wiki/MQTT',
        source: 'Wikipedia',
        summary: { de: 'Detaillierte Spezifikation zu Broker, Topics, Wildcards, QoS-Stufen, Retain und Last Will.', en: 'Detailed overview of MQTT broker, topics, wildcards, QoS, Retain, and Last Will.' },
      },
    ],
    interactiveLab: {
      type: 'vlan_routing_sim',
      preset: 'inter_vlan',
      prompt: {
        de: 'Simuliere die Trennung von IoT-/Sensor-Netzen und Produktiv-LAN über eigene VLANs und prüfe, wie der Router bzw. die Firewall den Übergang kontrolliert.',
        en: 'Simulate separating IoT/sensor networks from the production LAN via dedicated VLANs and verify how routing controls traffic between them.',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Bei MQTT senden die Sensoren direkt an die Smartphones der Admins.“', en: '"In MQTT, sensors send packets directly to admin smartphones."' },
        rightUnderstanding: { de: 'Falsch! Alle Clients sprechen ausschließlich mit dem MQTT-Broker. Publisher und Subscriber kennen weder IP noch Existenz voneinander.', en: 'Wrong! Every client communicates exclusively with the MQTT broker; publishers and subscribers are completely decoupled.' },
      },
      {
        wrongThought: { de: '„LoRaWAN ist eine günstige Alternative zu WLAN für Überwachungskameras.“', en: '"LoRaWAN is a cheap Wi-Fi replacement for CCTV cameras."' },
        rightUnderstanding: { de: 'Nein! LoRaWAN überträgt nur winzige Messpakete (ca. 0,3–50 kbit/s, Duty-Cycle-Limit 1 %) — niemals Videostreams.', en: 'No! LoRaWAN only carries tiny telemetry payloads (0.3–50 kbps, 1% duty cycle)—never video streams.' },
      },
    ],
    workedExample: {
      title: { de: '12-Bit-Temperatursensor am A/D-Wandler & MQTT-Topic planen', en: 'Calculating a 12-Bit Temperature ADC & Designing MQTT Topics' },
      steps: [
        { de: 'Aufgabe: Ein Sensor misst 0 °C bis 100 °C mit einem 12-Bit-A/D-Wandler. Wie fein ist die Temperaturauflösung?', en: 'Task: A sensor measures 0 °C to 100 °C using a 12-bit ADC. What is the temperature resolution?' },
        { de: 'Schritt 1 — Anzahl Stufen: 2^12 = 4096 digitale Werte (0 bis 4095).', en: 'Step 1 — Levels: 2^12 = 4096 discrete values (0 to 4095).' },
        { de: 'Schritt 2 — Schrittweite: 100 °C / 4095 ≈ 0,0244 °C pro Bit-Schritt.', en: 'Step 2 — Step size: 100 °C / 4095 ≈ 0.0244 °C per bit step.' },
        { de: 'Schritt 3 — MQTT-Topic-Struktur: firma/oldenburg/rz1/rack02/temp (Subscriber für alle Racks in RZ 1: firma/oldenburg/rz1/+/temp).', en: 'Step 3 — MQTT topic hierarchy: company/oldenburg/dc1/rack02/temp (subscribe to all DC1 racks via company/oldenburg/dc1/+/temp).' },
      ],
      result: { de: 'Auflösung ≈ 0,024 °C bei 4096 Stufen; sichere Zustellung über MQTTS (TCP/8883) im isolierten IoT-VLAN.', en: 'Resolution ≈ 0.024 °C across 4096 steps; secure delivery over MQTTS (TCP/8883) inside an isolated IoT VLAN.' },
    },
    miniChecks: [
      {
        question: { de: 'Welches MQTT-Abo empfängt die Temperaturen aller Racks in Raum „rz1“, aber NICHT die Luftfeuchtigkeit?', en: 'Which MQTT subscription matches temperatures of all racks in "rz1" without receiving humidity?' },
        options: [
          { de: 'oldenburg/rz1/+/temp', en: 'oldenburg/rz1/+/temp' },
          { de: 'oldenburg/rz1/#', en: 'oldenburg/rz1/#' },
          { de: 'oldenburg/+/temp', en: 'oldenburg/+/temp' },
          { de: 'oldenburg/rz1/*/temp', en: 'oldenburg/rz1/*/temp' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! „+“ steht in MQTT für genau eine Topic-Ebene (hier den Rack-Namen), während „#“ auch Feuchte-Topics mitnehmen würde.',
          en: 'Spot on! "+" matches exactly one topic level (the rack name), whereas "#" would include humidity topics too.',
        },
      },
      {
        question: { de: 'Wofür sorgt die MQTT-Funktion „Last Will and Testament“ (LWT)?', en: 'What does MQTT "Last Will and Testament" (LWT) do?' },
        options: [
          { de: 'Der Broker veröffentlicht automatisch eine hinterlegte Meldung, wenn ein Client unerwartet die Verbindung verliert.', en: 'The broker automatically publishes a pre-registered message if a client disconnects unexpectedly.' },
          { de: 'Sie löscht nach 30 Tagen alle alten Sensordaten gemäß DSGVO.', en: 'It deletes old sensor records after 30 days under GDPR.' },
          { de: 'Sie verschlüsselt das MQTT-Payload automatisch mit AES-256.', en: 'It automatically encrypts the MQTT payload with AES-256.' },
          { de: 'Sie erhöht die Sendeleistung von LoRaWAN-Gateways.', en: 'It boosts transmit power on LoRaWAN gateways.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! So erfahren Monitoring-Systeme sofort, wenn ein Sensor ohne sauberes DISCONNECT ausfällt.',
          en: 'Correct! Monitoring systems immediately learn when a sensor drops without a clean DISCONNECT.',
        },
      },
      {
        question: { de: 'Wie viele diskrete Messstufen liefert ein 10-Bit-Analog-Digital-Wandler?', en: 'How many discrete levels does a 10-bit analog-to-digital converter provide?' },
        options: [
          { de: '1024 Stufen (2^10)', en: '1024 levels (2^10)' },
          { de: '256 Stufen (2^8)', en: '256 levels (2^8)' },
          { de: '1000 Stufen (10^3)', en: '1000 levels (10^3)' },
          { de: '512 Stufen (2^9)', en: '512 levels (2^9)' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Perfekt! 2^10 = 1024 diskrete Werte (von 0 bis 1023).',
          en: 'Perfect! 2^10 = 1024 discrete values (0 through 1023).',
        },
      },
    ],
    feynmanKeywords: ['CPS', 'Sensor', 'Aktor', 'A/D-Wandler', 'MQTT-Broker', 'QoS', 'IoT-VLAN'],
    nextAction: { label: { de: 'Im IHK-Prüfungs-Simulator testen', en: 'Test in IHK Exam Simulator' }, targetView: 'game-exam-simulator' },
  },

  // =========================================================================
  // 75. SYSTEM-MONITORING & OBSERVABILITY: SNMPv3, SYSLOG & PROMETHEUS
  // =========================================================================
  {
    id: 'les_ihk_old_monitoring_snmp_prometheus',
    order: 75,
    stage: 'ap2',
    lernfeld: 'lf11a',
    subject: 'netzwerk',
    moduleId: 'M4',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 20,
    title: {
      de: 'System-Monitoring & Observability: SNMPv3, MIB/OID, Syslog & Prometheus',
      en: 'System Monitoring & Observability: SNMPv3, MIB/OID, Syslog & Prometheus',
    },
    subtitle: {
      de: 'Aktives Polling vs. Traps, SNMPv1/v2c vs. v3 (authPriv), Syslog-Severities, Checkmk/Zabbix & Dashboards',
      en: 'Active polling vs. traps, SNMPv1/v2c vs. v3 (authPriv), Syslog severities, Checkmk/Zabbix & dashboards',
    },
    keyTakeaway: {
      de: 'Gutes Monitoring meldet Störungen, bevor der erste Nutzer anruft: SNMPv3 (UDP 161/162) mit authPriv schützt Abfragen, Syslog sammelt Ereignis-Logs zentral, und Metriken + Logs + Traces bilden moderne Observability.',
      en: 'Great monitoring spots failures before users call: SNMPv3 (UDP 161/162) with authPriv secures polling, Syslog centralizes event logs, and metrics + logs + traces form modern observability.',
    },
    learningObjectives: [
      {
        de: 'SNMP-Architektur (Manager, Agent, MIB, OID) sowie Pull/Polling (UDP 161) vs. Push/Traps (UDP 162) erklären',
        en: 'Explain SNMP architecture (Manager, Agent, MIB, OID) and Pull/Polling (UDP 161) vs. Push/Traps (UDP 162)',
      },
      {
        de: 'Warum SNMPv1/v2c unsicher sind (Klartext-Community-Strings) und wie SNMPv3 (noAuthNoPriv, authNoPriv, authPriv) absichert',
        en: 'Explain why SNMPv1/v2c are insecure (plaintext community strings) and how SNMPv3 authPriv secures management',
      },
      {
        de: 'Agentenbasiertes vs. agentenloses Monitoring sowie Blackbox- vs. Whitebox-Checks praxisnah vergleichen',
        en: 'Compare agent-based vs. agentless monitoring and blackbox vs. whitebox checks',
      },
      {
        de: 'Syslog-Schweregrade (0 Emergency bis 7 Debug) und die drei Säulen der Observability anwenden',
        en: 'Apply Syslog severity levels (0 Emergency to 7 Debug) and the three pillars of observability',
      },
    ],
    everydayAnalogy: {
      title: {
        de: 'Das Cockpit im Flugzeug statt Blindflug',
        en: 'An Airplane Cockpit Instead of Flying Blind',
      },
      story: {
        de: 'Ein Serverbetrieb ohne Monitoring ist wie ein Flugzeug ohne Tankanzeige: Du merkst erst, dass der Sprit alle ist, wenn die Triebwerke ausgehen. Monitoring schaut regelmäßig auf alle Instrumente (Polling) und schlägt bei Rauch sofort selbst Alarm (Trap).',
        en: 'Running servers without monitoring is like flying without a fuel gauge: you only notice fuel is empty when engines quit. Monitoring checks instruments on a schedule (polling) and fires instant smoke alarms (traps).',
      },
      simpleStory: [
        {
          de: 'Stell dir vor, du bist Hausmeister für ein riesiges Gebäude mit fünfzig Heizungen, zehn Aufzügen und zweihundert Lampen. Wenn du wartest, bis Mieter wütend anrufen, weil die Heizung seit drei Stunden kalt ist, bist du immer zu spät dran. Viel klüger ist eine zentrale Leitstelle mit Anzeigen für jedes Gerät — genau das ist System-Monitoring in der IT!',
          en: 'Imagine managing a massive building with fifty heaters and ten elevators. Waiting until tenants call angrily means you are always too late. A central control room displaying every machine in real time is far smarter—that is IT system monitoring!',
        },
        {
          de: 'Deine Leitstelle (der Monitoring-Server) kann auf zwei Wegen Informationen bekommen: Entweder fragt sie alle 60 Sekunden reihum jedes Gerät „Wie voll ist deine Festplatte?“ — das nennt man Polling (Pull). Oder ein Gerät ruft sofort von sich aus in der Leitstelle an, sobald ein Netzteil durchbrennt — das ist ein Trap (Push).',
          en: 'Your control room (monitoring server) gathers info in two ways: either it asks each machine every 60 seconds "How full is your disk?"—called polling (pull)—or a machine calls the desk immediately when a power supply fails—called a trap (push).',
        },
        {
          de: 'Damit kein Fremder die Geräte abhören oder verstellen kann, braucht man für diese Gespräche ein sicheres Schloss. Alte SNMP-Versionen rufen ihr Passwort („public“) laut durch den Flur — erst SNMPv3 nutzt echte Benutzernamen, Passwörter und Verschlüsselung!',
          en: 'To prevent strangers from eavesdropping or changing settings, these talks need real encryption. Old SNMP versions shout a plaintext password ("public") down the hall—only SNMPv3 provides real user authentication and encryption!',
        },
      ],
      howItWorksSteps: [
        {
          de: '1. Werte definieren (MIB & OID): Jede Messgröße (z. B. CPU-Last, Port-Traffic) hat weltweit eine eindeutige Zahlen-Adresse (OID), die in einer Art Wörterbuch (MIB) erklärt wird.',
          en: '1. Define metrics (MIB & OID): Every metric (CPU load, port traffic) has a unique numeric address (OID) documented in a dictionary (MIB).',
        },
        {
          de: '2. Einsammeln (Polling & Traps): Der Manager fragt Switches per UDP/161 ab (GET) und lauscht zusätzlich auf UDP/162 auf sofortige Notrufe (Traps).',
          en: '2. Collect (Polling & Traps): The manager polls switches on UDP/161 (GET) while listening on UDP/162 for urgent traps.',
        },
        {
          de: '3. Schwellwerte prüfen (Warning / Critical): Bei 80 % Plattenbelegung gibt es eine gelbe Warnung, bei 95 % roten Alarm per Ticket, Mail oder SMS.',
          en: '3. Evaluate thresholds (Warning / Critical): 80% disk usage raises a yellow warning; 95% triggers a red alert via ticket, mail, or SMS.',
        },
        {
          de: '4. Trends erkennen (Grafana / Kapazitätsplanung): Historische Graphen zeigen, wann RAM oder Storage in drei Monaten voll laufen — so kaufst du rechtzeitig nach.',
          en: '4. Spot trends (Grafana / capacity planning): Historical graphs forecast when RAM or storage will fill up months ahead.',
        },
      ],
      ahaMoment: {
        de: 'Aha-Moment: Polling (UDP 161) ist der regelmäßige Rundgang des Wächters, ein Trap (UDP 162) ist der Feuermelder — und SNMPv3 mit authPriv sorgt dafür, dass niemand den Funkverkehr abhört!',
        en: 'Aha moment: Polling (UDP 161) is the guard’s scheduled patrol, a Trap (UDP 162) is the fire alarm—and SNMPv3 authPriv keeps the radio channel encrypted!',
      },
      mapping: [
        { everyday: { de: 'Regelmäßiger Rundgang mit Klemmbrett', en: 'Scheduled patrol with clipboard' }, itConcept: { de: 'SNMP Polling / GET (UDP Port 161)', en: 'SNMP Polling / GET (UDP Port 161)' } },
        { everyday: { de: 'Sofortiger Notruf bei Rauchmelder-Alarm', en: 'Immediate emergency call on smoke alarm' }, itConcept: { de: 'SNMP Trap / Inform (UDP Port 162)', en: 'SNMP Trap / Inform (UDP Port 162)' } },
        { everyday: { de: 'Artikelkatalog mit Bestellnummern', en: 'Catalog mapping numbers to names' }, itConcept: { de: 'MIB (Management Information Base) & OID', en: 'MIB (Management Information Base) & OID' } },
        { everyday: { de: 'Flugschreiber / Logbuch aller Vorfälle', en: 'Flight recorder / event logbook' }, itConcept: { de: 'Zentraler Syslog-Server (UDP/TCP 514 / TLS 6514)', en: 'Central Syslog Server (UDP/TCP 514 / TLS 6514)' } },
      ],
    },
    glossary: [
      { term: 'SNMP (Simple Network Management Protocol)', simpleExplanation: { de: 'Standardprotokoll zur Überwachung und Steuerung von Switches, Routern, Druckern, USVs und Servern über UDP 161/162.', en: 'Standard protocol to monitor and manage switches, routers, printers, UPS units, and servers via UDP 161/162.' } },
      { term: 'MIB & OID', simpleExplanation: { de: 'Die OID (Object Identifier, z. B. 1.3.6.1.2.1.1.3) adressiert einen Messwert im Baum; die MIB übersetzt die Zahlenfolge in lesbare Namen.', en: 'An OID (e.g. 1.3.6.1.2.1.1.3) addresses a metric node; the MIB translates numbers into human-readable names.' } },
      { term: 'SNMPv3 authPriv', simpleExplanation: { de: 'Höchste Sicherheitsstufe von SNMPv3: Authentifizierung (SHA-2) PLUS Inhaltsverschlüsselung (AES) — Standardforderung in der IHK-Prüfung!', en: 'Highest SNMPv3 security level: authentication (SHA-2) PLUS payload encryption (AES)—standard IHK requirement!' } },
      { term: 'Observability (3 Säulen)', simpleExplanation: { de: 'Zusammenspiel aus Metriken (Zahlenreihen wie CPU %), Logs (Ereigniszeilen) und Traces (Weg einer Anfrage durch Microservices).', en: 'Combination of Metrics (time-series numbers), Logs (event lines), and Traces (request paths across services).' } },
      { term: 'Alert Fatigue', simpleExplanation: { de: 'Alarm-Müdigkeit durch zu viele Fehl- oder Bagatellalarme — echte kritische Ausfälle werden dann leicht übersehen.', en: 'Alert fatigue from noisy or false alarms, causing real critical outages to be missed.' } },
    ],
    readingSections: [
      {
        heading: { de: 'SNMP-Architektur: Manager, Agent, MIB, OID und Versionsvergleich', en: 'SNMP Architecture: Manager, Agent, MIB, OID, and Versions' },
        paragraphs: [
          {
            de: 'In der AP2 für Fachinformatiker Systemintegration taucht SNMP regelmäßig im Zusammenhang mit Switch-, USV- und Server-Überwachung auf. Der SNMP-Manager (z. B. Checkmk, Zabbix, PRTG oder Nagios) fragt den auf dem Zielgerät laufenden SNMP-Agenten über UDP Port 161 ab (SNMP GET, GETNEXT, GETBULK). Umgekehrt kann der Agent bei kritischen Ereignissen wie Link-Down oder Lüfterausfall unaufgefordert einen SNMP-Trap an UDP Port 162 des Managers schicken.',
            en: 'In FISI AP2 exams, SNMP appears regularly for switch, UPS, and server monitoring. The SNMP Manager (Checkmk, Zabbix, PRTG) queries the device Agent over UDP 161 (GET/GETBULK), while the Agent sends unsolicited Traps to UDP 162 on link-down or hardware faults.',
          },
          {
            de: 'Ein beliebter IHK-Prüfungsklassiker ist der Sicherheitsvergleich der SNMP-Versionen: SNMPv1 und SNMPv2c kennen weder Benutzerkonten noch Verschlüsselung — sie nutzen lediglich einen Klartext-Community-String (Standard oft „public“ für Read-Only, „private“ für Read-Write). Jeder Angreifer mit Wireshark im Management-Netz kann diesen String mitlesen. Daher ist produktiv ausschließlich SNMPv3 im Modus authPriv (Authentifizierung + Verschlüsselung) einzusetzen.',
            en: 'A classic IHK exam question compares SNMP versions: SNMPv1 and v2c lack user accounts and encryption, relying solely on plaintext community strings ("public"/"private"). Production networks must exclusively use SNMPv3 with authPriv.',
          },
        ],
        comparisonTable: {
          caption: { de: 'SNMP-Versionen im direkten Sicherheitsvergleich', en: 'SNMP Versions Security Comparison' },
          headers: [
            { de: 'Version', en: 'Version' },
            { de: 'Authentifizierung', en: 'Authentication' },
            { de: 'Verschlüsselung', en: 'Encryption' },
            { de: 'IHK-Bewertung', en: 'IHK Verdict' },
          ],
          rows: [
            [
              { de: 'SNMPv1', en: 'SNMPv1' },
              { de: 'Community-String (Klartext)', en: 'Plaintext community string' },
              { de: 'Keine', en: 'None' },
              { de: 'Veraltet & unsicher (nur 32-Bit-Counter)', en: 'Obsolete & insecure (32-bit counters)' },
            ],
            [
              { de: 'SNMPv2c', en: 'SNMPv2c' },
              { de: 'Community-String (Klartext)', en: 'Plaintext community string' },
              { de: 'Keine', en: 'None' },
              { de: '64-Bit-Counter & GetBulk, aber unverschlüsselt!', en: '64-bit counters & GetBulk, still unencrypted!' },
            ],
            [
              { de: 'SNMPv3 (authNoPriv)', en: 'SNMPv3 (authNoPriv)' },
              { de: 'Benutzer + HMAC-SHA', en: 'User + HMAC-SHA' },
              { de: 'Keine', en: 'None' },
              { de: 'Manipulationsschutz, aber Inhalt lesbar', en: 'Integrity protected, payload readable' },
            ],
            [
              { de: 'SNMPv3 (authPriv)', en: 'SNMPv3 (authPriv)' },
              { de: 'Benutzer + HMAC-SHA', en: 'User + HMAC-SHA' },
              { de: 'AES-128 / AES-256', en: 'AES-128 / AES-256' },
              { de: 'Best Practice — IHK-Musterlösung!', en: 'Best practice — IHK model answer!' },
            ],
          ],
        },
        formulaOrCommand: 'SNMP Polling: UDP 161   |   SNMP Trap/Inform: UDP 162   |   Beispiel-Test: snmpwalk -v3 -l authPriv -u monuser -a SHA -x AES 10.10.0.1',
      },
      {
        heading: { de: 'Agentenbasiert vs. Agentenlos & Blackbox vs. Whitebox', en: 'Agent-Based vs. Agentless & Blackbox vs. Whitebox' },
        paragraphs: [
          {
            de: 'Bei der Planung einer Monitoring-Lösung (z. B. im 40h-Abschlussprojekt oder in einer AP2-Entscheidungsmatrix) müssen Sie Vor- und Nachteile von agentenlosem (SNMP, SSH, WMI, ICMP/HTTP) und agentenbasiertem Monitoring (Checkmk-Agent, Zabbix-Agent, Prometheus Node Exporter) fundiert abwägen.',
            en: 'When designing monitoring (in AP2 or the 40h capstone project), you must weigh agentless monitoring (SNMP, SSH, WMI, ICMP/HTTP) against agent-based monitoring (Checkmk/Zabbix agent, Prometheus Node Exporter).',
          },
        ],
        bulletPoints: [
          { de: 'Agentenlos (SNMP/WMI/ICMP): Kein Software-Rollout nötig — ideal für Switches, Router, Drucker, USVs und Appliances. Nachteil: Weniger Detailtiefe auf OS-Ebene.', en: 'Agentless (SNMP/WMI/ICMP): Zero software install—ideal for switches, routers, printers, UPS. Drawback: Less OS-level depth.' },
          { de: 'Agentenbasiert: Sehr tiefe Einblicke (Prozesse, SMART-Werte, Dienste, Logfiles, Zertifikatsablauf) und geringe Netzlast. Nachteil: Pflege/Updates des Agents auf jedem Server nötig.', en: 'Agent-based: Deep visibility (processes, SMART health, services, cert expiry) and low network overhead. Drawback: Agent lifecycle maintenance.' },
          { de: 'Blackbox- vs. Whitebox-Monitoring: Blackbox prüft von außen („Antwortet HTTPS 200 in < 200 ms?“), Whitebox misst innere Zustände (CPU, RAM, DB-Queue-Länge).', en: 'Blackbox vs. Whitebox: Blackbox tests from outside ("Does HTTPS return 200 in < 200 ms?"); Whitebox measures internals (CPU, RAM, DB queue depth).' },
        ],
      },
      {
        heading: { de: 'Syslog-Standard (RFC 5424) und zentrale Log-Archivierung', en: 'Syslog Standard (RFC 5424) and Centralized Logging' },
        paragraphs: [
          {
            de: 'Während Metriken den Zustand in Zahlen zeigen, erklären Logs das „Warum“. Über Syslog (klassisch UDP/514, zuverlässiger TCP/514 oder verschlüsselt TLS/6514) senden Firewalls, Switches und Linux-Server Ereignisse in Echtzeit an einen zentralen Log-Server oder ein SIEM. Entscheidend für die Forensik ist dabei eine synchronisierte Systemzeit per NTP — sonst lassen sich Ereignisse über mehrere Systeme hinweg nicht korrelieren!',
            en: 'While metrics show numeric health, logs explain why. Via Syslog (UDP/514, TCP/514, or TLS/6514), firewalls, switches, and servers stream events to a central log server or SIEM. Accurate NTP time sync across all hosts is essential for forensic correlation.',
          },
        ],
        bulletPoints: [
          { de: 'Syslog-Severities (0 = am schlimmsten, 7 = am harmlosesten): 0 Emergency, 1 Alert, 2 Critical, 3 Error, 4 Warning, 5 Notice, 6 Informational, 7 Debug.', en: 'Syslog severities (0 most severe → 7 least): 0 Emergency, 1 Alert, 2 Critical, 3 Error, 4 Warning, 5 Notice, 6 Informational, 7 Debug.' },
          { de: 'Zentrale Ablage schützt vor Spurenverwischung: Ein Angreifer auf einem Webserver kann lokale /var/log-Dateien löschen, aber nicht die bereits abgeflossenen Logs auf dem gehärteten Log-Server.', en: 'Centralized logs prevent tampering: an attacker on a web server can wipe local /var/log files, but not logs already shipped to a hardened collector.' },
        ],
      },
      {
        heading: { de: 'Moderne Observability: Prometheus, Grafana & Alarmierungs-Design', en: 'Modern Observability: Prometheus, Grafana & Alerting Design' },
        paragraphs: [
          {
            de: 'In modernen Container- und Cloud-Infrastrukturen ist der Stack aus Prometheus (Time-Series-Datenbank mit Pull-Scraping über HTTP /metrics) und Grafana (Visualisierung & Dashboards) weit verbreitet. Ein professionelles Alarmierungskonzept nutzt gestufte Schwellwerte (Warning vs. Critical), Wartungsfenster (Downtimes) und Abhängigkeiten (Parent-Child: Fällt der Core-Switch aus, löst das 1 Ticket aus — nicht 80 Folgemeldungen aller dahinterliegenden Server!).',
            en: 'Modern container and cloud stacks heavily use Prometheus (pull-based time-series database scraping /metrics) plus Grafana dashboards. Good alerting uses Warning/Critical thresholds, maintenance windows, and parent-child dependencies so one core switch outage triggers 1 alert instead of 80 cascading server alarms.',
          },
        ],
        deepDive: {
          de: 'FISI-Projekt-Gold: Wenn du im IHK-Abschlussprojekt ein Monitoring-System einführst (z. B. Checkmk oder Zabbix), begründe unbedingt: 1) Warum SNMPv3 statt v2c, 2) wie Parent-Child-Abhängigkeiten Alarmstürme verhindern, 3) wie NTP und Rechte-Trennung (Read-Only vs. Admin) umgesetzt sind.',
          en: 'Capstone project gold: When deploying Checkmk or Zabbix, justify SNMPv3 over v2c, parent-child dependency suppression, NTP sync, and RBAC separation.',
        },
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_snmp_ports',
        sentenceBefore: { de: 'Beim klassischen SNMP nutzt der Monitoring-Manager für aktive Abfragen (Polling) UDP Port 161, während Geräte spontane Fehlermeldungen (Traps) an', en: 'In SNMP, the monitoring manager uses UDP port 161 for active polling, whereas devices push unsolicited alerts (Traps) to' },
        sentenceAfter: { de: 'senden.', en: 'on the manager.' },
        options: [
          { de: 'UDP Port 162', en: 'UDP Port 162' },
          { de: 'TCP Port 443', en: 'TCP Port 443' },
          { de: 'UDP Port 514', en: 'UDP Port 514' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'UDP 161 = Polling (Manager → Agent), UDP 162 = Traps/Informs (Agent → Manager). UDP 514 gehört zu Syslog.',
          en: 'UDP 161 = Polling (Manager → Agent), UDP 162 = Traps/Informs (Agent → Manager). UDP 514 is Syslog.',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK Oldenburg Prüfungsfokus: Monitoring & Betrieb', en: 'IHK Oldenburg Exam Focus: Monitoring & Operations' },
      points: [
        { de: 'SNMPv2c vs. SNMPv3: Klartext-Community-String bemängeln und immer SNMPv3 mit authPriv (Authentifizierung + AES-Verschlüsselung) fordern.', en: 'SNMPv2c vs. SNMPv3: Flag plaintext community strings and always mandate SNMPv3 authPriv.' },
        { de: 'Parent-Child-Topologie im Monitoring verhindert Alarmstürme (Alert Flooding), wenn ein vorgelagerter Router oder Switch ausfällt.', en: 'Parent-child dependency mapping prevents alert storms when an upstream router or switch goes down.' },
        { de: 'Für rechtssichere Log-Auswertung (Syslog/SIEM) immer NTP-Zeitsynchronisation und DSGVO-konforme Aufbewahrungsfristen beachten.', en: 'For valid forensic log correlation (Syslog/SIEM), always ensure NTP time sync and GDPR retention limits.' },
      ],
    },
    references: [
      {
        title: { de: 'Wikipedia: Simple Network Management Protocol (SNMP)', en: 'Wikipedia: Simple Network Management Protocol' },
        url: 'https://de.wikipedia.org/wiki/Simple_Network_Management_Protocol',
        source: 'Wikipedia',
        summary: { de: 'Architektur, MIB/OID-Struktur, Ports 161/162 und Sicherheitsstufen von SNMPv1 bis SNMPv3.', en: 'Architecture, MIB/OID hierarchy, ports 161/162, and security levels across SNMPv1–v3.' },
      },
      {
        title: { de: 'Wikipedia: Syslog', en: 'Wikipedia: Syslog' },
        url: 'https://de.wikipedia.org/wiki/Syslog',
        source: 'Wikipedia',
        summary: { de: 'Syslog-Facilities, Severity-Stufen 0 bis 7 und sicherer Transport nach RFC 5424/TLS.', en: 'Syslog facilities, severity levels 0–7, and secure RFC 5424/TLS transport.' },
      },
    ],
    interactiveLab: {
      type: 'wireshark_inspector',
      preset: 'dns_nxdomain',
      prompt: {
        de: 'Analysiere Netzwerkpakete im Inspektor und übe das strukturierte Erkennen von Protokollen, Ports und Fehlercodes wie im echten Monitoring-Betrieb.',
        en: 'Inspect network packets and practice systematically identifying protocols, ports, and error codes as in live operations.',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„SNMPv2c ist sicher genug, weil es 64-Bit-Counter für Gigabit-Ports hat.“', en: '"SNMPv2c is secure enough because it supports 64-bit counters for gigabit links."' },
        rightUnderstanding: { de: 'Falsch! 64-Bit-Counter sind ein Leistungsmerkmal gegen Überläufe, aber SNMPv2c überträgt Community-Strings und Daten weiterhin komplett im Klartext!', en: 'Wrong! 64-bit counters prevent counter wraps, but SNMPv2c still transmits community strings and payloads in plaintext!' },
      },
      {
        wrongThought: { de: '„Syslog Severity 7 ist der schlimmste Notfall.“', en: '"Syslog Severity 7 is the highest emergency."' },
        rightUnderstanding: { de: 'Genau umgekehrt! 0 = Emergency (System unbrauchbar), 3 = Error, 4 = Warning, 7 = Debug (Entwickler-Details).', en: 'Exact opposite! 0 = Emergency (unusable), 3 = Error, 4 = Warning, 7 = Debug.' },
      },
    ],
    workedExample: {
      title: { de: 'Alarmsturm nach Switch-Ausfall verhindern & SNMPv3 härten', en: 'Preventing an Alert Storm After a Switch Outage & Hardening SNMPv3' },
      steps: [
        { de: 'Ausgangslage: An einem Etagen-Switch hängen 35 Access Points und 12 Drucker. Bei Stromausfall auf der Etage feuert das Monitoring 48 rote E-Mails.', en: 'Situation: 35 access points and 12 printers sit behind one floor switch. A floor power outage triggers 48 red emails.' },
        { de: 'Maßnahme 1 (Topologie): Den Etagen-Switch im Monitoring als „Parent“ der 47 Endgeräte eintragen → fällt der Switch aus, werden die Endgeräte auf „UNREACHABLE“ gesetzt statt 47× „CRITICAL“.', en: 'Fix 1 (Topology): Configure the floor switch as Parent of all 47 devices → an outage marks children UNREACHABLE instead of 47 CRITICAL alerts.' },
        { de: 'Maßnahme 2 (Sicherheit): SNMPv2c („public“) auf allen Geräten deaktivieren und SNMPv3-Benutzer mit authPriv (SHA-256 + AES-128) sowie ACL nur für die Monitoring-Server-IP setzen.', en: 'Fix 2 (Security): Disable SNMPv2c ("public") everywhere and enforce SNMPv3 authPriv (SHA-256 + AES-128) restricted by ACL to the monitoring server IP.' },
      ],
      result: { de: 'Statt 48 Chaos-Alarmen erscheint genau 1 präzise Root-Cause-Meldung („Etagen-Switch OG2 down“) bei vollständig verschlüsselter Überwachung.', en: 'Instead of 48 chaotic alerts, operations gets 1 crisp root-cause alert ("Floor Switch 2F down") over fully encrypted polling.' },
    },
    miniChecks: [
      {
        question: { de: 'Welche SNMPv3-Sicherheitsstufe bietet sowohl Authentifizierung als auch Verschlüsselung der Nutzdaten?', en: 'Which SNMPv3 security level provides both authentication and payload encryption?' },
        options: [
          { de: 'authPriv', en: 'authPriv' },
          { de: 'authNoPriv', en: 'authNoPriv' },
          { de: 'noAuthNoPriv', en: 'noAuthNoPriv' },
          { de: 'communityReadOnly', en: 'communityReadOnly' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! authPriv kombiniert Authentifizierung (Integrität/Identität) mit Privacy (AES-Verschlüsselung).',
          en: 'Spot on! authPriv combines authentication with privacy (AES encryption).',
        },
      },
      {
        question: { de: 'Worin liegt der Unterschied zwischen einem SNMP-Trap und einem SNMP-Inform?', en: 'What is the difference between an SNMP Trap and an SNMP Inform?' },
        options: [
          { de: 'Ein SNMP-Inform wird vom Manager bestätigt (ACK); ein klassischer Trap wird unbestätigt per UDP gesendet.', en: 'An SNMP Inform is acknowledged by the manager; a classic Trap is unacknowledged over UDP.' },
          { de: 'Traps nutzen TCP, Informs nutzen ICMP.', en: 'Traps use TCP while Informs use ICMP.' },
          { de: 'Traps funktionieren nur in IPv6-Netzen.', en: 'Traps only work on IPv6 networks.' },
          { de: 'Es gibt keinen Unterschied, beide Begriffe sind identisch.', en: 'There is no difference; both terms are identical.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! Informs (ab SNMPv2c/v3) garantieren per Quittung, dass kritische Ereignisse nicht still im UDP-Netz verloren gehen.',
          en: 'Correct! Informs (SNMPv2c/v3) use acknowledgements so critical events are not silently dropped over UDP.',
        },
      },
      {
        question: { de: 'Welcher Syslog-Schweregrad steht für die kritischste Stufe („System unbrauchbar“)?', en: 'Which Syslog severity represents the most critical level ("System unusable")?' },
        options: [
          { de: '0 (Emergency)', en: '0 (Emergency)' },
          { de: '7 (Debug)', en: '7 (Debug)' },
          { de: '5 (Notice)', en: '5 (Notice)' },
          { de: '10 (Fatal)', en: '10 (Fatal)' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Perfekt gemerkt: 0 = Emergency ist am höchsten, 7 = Debug am niedrigsten.',
          en: 'Well remembered: 0 = Emergency is highest, 7 = Debug is lowest.',
        },
      },
    ],
    feynmanKeywords: ['SNMPv3', 'authPriv', 'MIB', 'OID', 'Polling', 'Trap', 'Syslog', 'Observability'],
    nextAction: { label: { de: 'Direkt im Incident-Terminal anwenden', en: 'Apply in Incident Terminal' }, targetView: 'game-incident-terminal' },
  },

  // =========================================================================
  // 76. NOSQL-DATENBANKEN, CAP-THEOREM, BASE & JSON/XML/YAML
  // =========================================================================
  {
    id: 'les_ihk_old_nosql_cap_datamining',
    order: 76,
    stage: 'ap2',
    lernfeld: 'lf8',
    subject: 'datenbanken',
    moduleId: 'M7',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 20,
    title: {
      de: 'NoSQL-Datenbanken, CAP-Theorem, BASE & Austauschformate (JSON/XML/YAML)',
      en: 'NoSQL Databases, CAP Theorem, BASE & Data Formats (JSON/XML/YAML)',
    },
    subtitle: {
      de: 'Dokument-, Key-Value-, Spalten- & Graph-Datenbanken, ACID vs. BASE, CAP-Dreieck sowie JSON, XML & YAML',
      en: 'Document, Key-Value, Column & Graph databases, ACID vs. BASE, CAP triangle, plus JSON, XML & YAML',
    },
    keyTakeaway: {
      de: 'NoSQL („Not only SQL“) glänzt bei riesigen, unstrukturierten Datenmengen und horizontaler Skalierung — bezahlt aber laut CAP-Theorem bei Netzwerktrennung mit dem Zielkonflikt zwischen Konsistenz (CP) und Verfügbarkeit (AP).',
      en: 'NoSQL ("Not only SQL") shines with massive, flexible data and horizontal scaling—but per the CAP theorem, network partitions force a trade-off between Consistency (CP) and Availability (AP).',
    },
    learningObjectives: [
      {
        de: 'Die 4 NoSQL-Datenbanktypen (Key-Value, Dokument, Spaltenorientiert, Graph) mit konkreten Anwendungsfällen nennen',
        en: 'Name the 4 NoSQL database families (Key-Value, Document, Wide-Column, Graph) with concrete use cases',
      },
      {
        de: 'Relationale Datenbanken (ACID, festes Schema, Scale-Up) gegen NoSQL (BASE, flexibel, Scale-Out/Sharding) abwägen',
        en: 'Weigh relational databases (ACID, fixed schema, scale-up) against NoSQL (BASE, flexible, scale-out/sharding)',
      },
      {
        de: 'Das CAP-Theorem (Consistency, Availability, Partition Tolerance) prüfungssicher erklären',
        en: 'Explain the CAP theorem (Consistency, Availability, Partition Tolerance) with exam precision',
      },
      {
        de: 'JSON, XML (mit XSD) und YAML strukturell lesen, vergleichen und das passende Format auswählen',
        en: 'Read and compare JSON, XML (with XSD), and YAML and pick the right format for each use case',
      },
    ],
    everydayAnalogy: {
      title: {
        de: 'Strenge Excel-Tabelle vs. flexibler Umzugskarton & Pinnwand',
        en: 'Strict Spreadsheet vs. Flexible Moving Boxes & Pinboard',
      },
      story: {
        de: 'Eine SQL-Datenbank ist wie ein strenges Karteikartensystem mit exakt vorgeschriebenen Spalten. Eine NoSQL-Dokumentendatenbank ist wie beschriftete Aktenordner: In einen Ordner passt ein kurzer Zettel, in den nächsten ein ganzes Prospekt mit Fotos — perfekt, wenn nicht jeder Datensatz gleich aussieht!',
        en: 'An SQL database is like strict index cards with fixed columns. A NoSQL document database is like labeled folders: one folder holds a short note, the next holds a brochure with photos—ideal when records vary in structure!',
      },
      simpleStory: [
        {
          de: 'Stell dir vor, du baust einen Online-Shop, der erst nur Bücher verkauft hat. In einer klassischen SQL-Tabelle hat jedes Buch exakt die gleichen Spalten: Titel, Autor, ISBN, Preis. Plötzlich verkauft dein Shop aber auch Fahrräder, T-Shirts, Gutscheine und Smart-Home-Sensoren — ein Fahrrad hat Rahmengröße und Gänge, ein T-Shirt hat Größe M und Baumwolle, aber keine ISBN!',
          en: 'Imagine an online store that first only sold books. In a classic SQL table every book shares identical columns: title, author, ISBN, price. Suddenly the shop adds bikes, T-shirts, and smart sensors—a bike has frame size and gears, a shirt has size M, and neither has an ISBN!',
        },
        {
          de: 'Genau für solche vielfältigen oder extrem schnell wachsenden Daten wurden NoSQL-Datenbanken entwickelt. „NoSQL“ heißt dabei übrigens „Not only SQL“, also nicht „SQL verbieten“, sondern ergänzen! Für Banküberweisungen bleibt SQL mit seinen strengen ACID-Regeln unschlagbar, damit niemals Geld verschwindet.',
          en: 'NoSQL databases were built for exactly this kind of diverse or rapidly scaling data. "NoSQL" means "Not only SQL"—complementing rather than banning SQL! For bank transfers, SQL with strict ACID rules stays unbeatable so money never vanishes.',
        },
        {
          de: 'Und was bedeutet das berühmte CAP-Theorem? Stell dir zwei Kassenbücher in Oldenburg und Bremen vor, deren Telefonleitung reißt (Netzwerktrennung = Partition). Jetzt musst du wählen: Entweder sperrst du den Verkauf, bis die Leitung wieder steht, damit beide Bücher 100 % gleich bleiben (Konsistenz), oder beide Filialen verkaufen weiter und gleichen die Zahlen später ab (Verfügbarkeit). Beides gleichzeitig geht bei getrennter Leitung schlicht nicht!',
          en: 'And what is the famous CAP theorem? Imagine two ledgers in Oldenburg and Bremen when the phone line breaks (Partition). You must choose: pause sales until the line returns so both ledgers match 100% (Consistency), or keep selling and reconcile later (Availability). You physically cannot have both during a split!',
        },
      ],
      howItWorksSteps: [
        {
          de: '1. Anwendungsfall prüfen: Brauchen wir strenge Geld-/Buchungstransaktionen (SQL/ACID) oder flexible Daten/Caching/Beziehungsnetze (NoSQL)?',
          en: '1. Check the use case: Do we need strict financial transactions (SQL/ACID) or flexible schemas, caching, or graph relationships (NoSQL)?',
        },
        {
          de: '2. Passende NoSQL-Familie wählen: Redis (Key-Value-Cache), MongoDB (JSON-Dokumente), Cassandra (Spalten/IoT-Logs), Neo4j (Graph/Freundesnetz).',
          en: '2. Pick the right NoSQL family: Redis (Key-Value cache), MongoDB (JSON documents), Cassandra (Wide-Column/IoT logs), Neo4j (Graph).',
        },
        {
          de: '3. Skalierung planen: Statt einen immer teureren Einzelserver zu kaufen (Scale-Up), verteilt NoSQL Daten per Sharding auf viele normale Server (Scale-Out).',
          en: '3. Plan scaling: Instead of buying one ever-bigger server (Scale-Up), NoSQL spreads data via sharding across many commodity servers (Scale-Out).',
        },
        {
          de: '4. Austauschformat festlegen: JSON für REST-APIs, XML wenn strenge XSD-Schema-Validierung (z. B. E-Rechnung XRechnung) Pflicht ist, YAML für Ansible/Kubernetes-Konfigs.',
          en: '4. Choose the wire format: JSON for REST APIs, XML when strict XSD schema validation is required, YAML for Ansible/Kubernetes configs.',
        },
      ],
      ahaMoment: {
        de: 'Aha-Moment: SQL ist der pingelige Buchhalter (ACID), NoSQL der blitzschnelle Logistik-Profi (BASE & Scale-Out) — und beim CAP-Theorem ist P (Netzwerktrennung) in verteilten Systemen unvermeidbar, also wählst du immer zwischen CP und AP!',
        en: 'Aha moment: SQL is the strict accountant (ACID), NoSQL is the ultra-fast logistics hub (BASE & Scale-Out)—and under CAP, Partition Tolerance (P) is mandatory in distributed networks, forcing a real choice between CP and AP!',
      },
      mapping: [
        { everyday: { de: 'Garderobenmarke → Jacke in 1 Sekunde', en: 'Coat-check ticket → jacket in 1 second' }, itConcept: { de: 'Key-Value Store (z. B. Redis für Sessions)', en: 'Key-Value Store (e.g., Redis for sessions)' } },
        { everyday: { de: 'Aktenordner mit beliebigem Inhalt pro Kunde', en: 'Custom folder per customer' }, itConcept: { de: 'Dokumentendatenbank (z. B. MongoDB, JSON/BSON)', en: 'Document Database (e.g., MongoDB, JSON/BSON)' } },
        { everyday: { de: 'U-Bahn-Netzplan mit Stationen & Linien', en: 'Subway map of stations & lines' }, itConcept: { de: 'Graphdatenbank (z. B. Neo4j: Knoten & Kanten)', en: 'Graph Database (e.g., Neo4j: nodes & edges)' } },
        { everyday: { de: 'Kassensperre vs. Weiterverkauf bei Leitungsriss', en: 'Freeze sales vs. sell offline during outage' }, itConcept: { de: 'CAP-Theorem: CP (Konsistenz) vs. AP (Verfügbarkeit)', en: 'CAP Theorem: CP (Consistency) vs. AP (Availability)' } },
      ],
    },
    glossary: [
      { term: 'CAP-Theorem', simpleExplanation: { de: 'Ein verteiltes System kann gleichzeitig höchstens zwei der drei Eigenschaften garantieren: Consistency (Konsistenz), Availability (Verfügbarkeit), Partition Tolerance (Ausfalltoleranz bei Netzwerktrennung).', en: 'A distributed store can simultaneously guarantee at most two of Consistency, Availability, and Partition Tolerance.' } },
      { term: 'BASE (Eventual Consistency)', simpleExplanation: { de: 'Basically Available, Soft State, Eventual Consistency — Daten gleichen sich nach kurzer Zeit über alle Knoten an, bleiben aber permanent schreib-/lesbar.', en: 'Basically Available, Soft State, Eventual Consistency—nodes converge shortly while staying available.' } },
      { term: 'Sharding (Horizontal Partitioning)', simpleExplanation: { de: 'Aufteilung großer Datenmengen über mehrere Server-Knoten (Scale-Out) anhand eines Shard-Keys (z. B. Kunden-ID A–M auf Server 1, N–Z auf Server 2).', en: 'Splitting large datasets across multiple servers (Scale-Out) using a shard key.' } },
      { term: 'JSON vs. XML vs. YAML', simpleExplanation: { de: 'JSON = kompakt für REST-APIs; XML = Tag-basiert mit strenger XSD-Prüfung & Kommentaren; YAML = einrückungsbasiert, super lesbar für DevOps/Docker/Ansible.', en: 'JSON = compact for REST APIs; XML = tag-based with strict XSD & comments; YAML = indentation-based for DevOps/Docker/Ansible.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Die 4 NoSQL-Datenbanktypen im IHK-Überblick', en: 'The 4 NoSQL Database Families for IHK Exams' },
        paragraphs: [
          {
            de: 'In Lernfeld 8 („Daten systemübergreifend bereitstellen“) prüft die IHK Oldenburg nicht nur klassisches SQL, sondern auch moderne NoSQL-Konzepte. Der Begriff „NoSQL“ steht für „Not only SQL“ und fasst nicht-relationale Datenbankmodelle zusammen, die auf starre Tabellen-Joins verzichten, um enorme Datenmengen (Big Data), flexible Datenstrukturen oder extrem geringe Latenzen zu bewältigen.',
            en: 'In Lernfeld 8, IHK Oldenburg tests both classic SQL and modern NoSQL architectures. "NoSQL" ("Not only SQL") groups non-relational stores that trade rigid table joins for massive scale, schema flexibility, or sub-millisecond latency.',
          },
        ],
        comparisonTable: {
          caption: { de: 'Vergleich der 4 NoSQL-Kategorien für IHK-Entscheidungsaufgaben', en: 'Comparison of the 4 NoSQL Families' },
          headers: [
            { de: 'Typ', en: 'Type' },
            { de: 'Datenmodell', en: 'Data Model' },
            { de: 'Beispiele', en: 'Examples' },
            { de: 'Typischer Einsatz', en: 'Best Use Case' },
          ],
          rows: [
            [
              { de: 'Key-Value', en: 'Key-Value' },
              { de: 'Schlüssel → Wert (oft im RAM)', en: 'Key → Value (often in-memory)' },
              { de: 'Redis, Memcached', en: 'Redis, Memcached' },
              { de: 'Caching, Session-Speicher, Warenkörbe', en: 'Caching, user sessions, carts' },
            ],
            [
              { de: 'Dokumentenorientiert', en: 'Document Store' },
              { de: 'JSON-/BSON-Dokumente (schemaflexibel)', en: 'JSON/BSON documents (flexible schema)' },
              { de: 'MongoDB, CouchDB', en: 'MongoDB, CouchDB' },
              { de: 'Produktkataloge, CMS, Benutzerprofile', en: 'Product catalogs, CMS, profiles' },
            ],
            [
              { de: 'Spaltenorientiert', en: 'Wide-Column' },
              { de: 'Spaltenfamilien für riesige Zeitreihen', en: 'Column families for huge streams' },
              { de: 'Apache Cassandra, HBase', en: 'Apache Cassandra, HBase' },
              { de: 'IoT-Sensordaten, Log-Analyse, Telemetrie', en: 'IoT telemetry, log analytics' },
            ],
            [
              { de: 'Graphdatenbank', en: 'Graph DB' },
              { de: 'Knoten (Nodes) & gerichtete Kanten', en: 'Nodes & directed edges' },
              { de: 'Neo4j', en: 'Neo4j' },
              { de: 'Soziale Netze, Betrugserkennung, Routing', en: 'Social graphs, fraud detection, routing' },
            ],
          ],
        },
      },
      {
        heading: { de: 'ACID vs. BASE und das CAP-Theorem', en: 'ACID vs. BASE and the CAP Theorem' },
        paragraphs: [
          {
            de: 'Relationale Datenbanken garantieren ACID (Atomicity, Consistency, Isolation, Durability): Eine Buchung wird entweder vollständig oder gar nicht ausgeführt und ist sofort für alle Leser sichtbar. Verteilte NoSQL-Cluster setzen dagegen oft auf BASE (Basically Available, Soft State, Eventual Consistency): Änderungen werden asynchron repliziert, sodass das System extrem schnell und hochverfügbar bleibt, kurzzeitig aber leicht unterschiedliche Stände auftreten können.',
            en: 'Relational databases enforce ACID (Atomicity, Consistency, Isolation, Durability). Distributed NoSQL clusters often adopt BASE (Basically Available, Soft State, Eventual Consistency), replicating asynchronously for speed and uptime while allowing brief replication lag.',
          },
          {
            de: 'Das CAP-Theorem (Eric Brewer) beweist für verteilte Datenspeicher, dass im Fall einer Netzwerktrennung (Partition, P) nur entweder Konsistenz (C) oder Verfügbarkeit (A) garantiert werden kann. Da Netzwerkleitungen in der Praxis immer ausfallen können, sind reale verteilte Datenbanken entweder CP-Systeme (z. B. MongoDB im Standard-Quorum, etcd) oder AP-Systeme (z. B. Cassandra, DNS).',
            en: 'Eric Brewer’s CAP theorem proves that during a network partition (P), a distributed system must choose either Consistency (C) or Availability (A). Because real networks do partition, distributed stores are either CP (etcd, quorum MongoDB) or AP (Cassandra, DNS).',
          },
        ],
        formulaOrCommand: 'CAP:  Bei Netzwerktrennung (P) gilt zwingend:  entweder CP (Konsistenz vor Verfügbarkeit)  ODER  AP (Verfügbarkeit + Eventual Consistency)',
      },
      {
        heading: { de: 'Datenaustauschformate: JSON, XML und YAML sicher unterscheiden', en: 'Data Interchange Formats: JSON, XML, and YAML' },
        paragraphs: [
          {
            de: 'In fast jeder zweiten AP2-Aufgabe müssen FISIs einen JSON-Block, ein XML-Dokument oder eine YAML-Konfiguration (z. B. docker-compose.yml oder Ansible Playbook) auswerten oder korrigieren. Typische Syntax-Fallen: JSON erlaubt KEINE Kommentare und KEINE abschließenden Kommas (Trailing Commas), und Schlüssel müssen immer in doppelten Anführungszeichen stehen. YAML reagiert empfindlich auf Einrückung — Tabs sind dort streng verboten (nur Leerzeichen!).',
            en: 'AP2 exams regularly include JSON, XML, or YAML snippets (docker-compose.yml, Ansible playbooks) to inspect or fix. Key syntax traps: JSON forbids comments and trailing commas and mandates double-quoted keys; YAML forbids tab characters for indentation (spaces only!).',
          },
        ],
        bulletPoints: [
          { de: 'JSON: Leichtgewichtig, nativ für JavaScript/REST-APIs, Datentypen (String, Number, Boolean, Array, Object, null). Kein Kommentar-Support!', en: 'JSON: Lightweight, native for REST APIs, typed (string/number/boolean/array/object/null). No comments allowed!' },
          { de: 'XML: Ausführlicher Overhead durch Öffnungs-/Schließ-Tags, aber extrem stark bei strenger Schema-Prüfung (XSD), Namensräumen und Dokumentenstandards (XRechnung, SAML).', en: 'XML: Verbose open/close tags, but excels at strict XSD schema validation, namespaces, and standards (XRechnung, SAML).' },
          { de: 'YAML: Menschenlesbar durch Einrückung mit Leerzeichen, unterstützt Kommentare (#) — Standard für Docker Compose, Kubernetes und Ansible.', en: 'YAML: Human-friendly space indentation with # comments—the standard for Docker Compose, Kubernetes, and Ansible.' },
        ],
      },
      {
        heading: { de: 'Wann SQL, wann NoSQL? (Polyglot Persistence)', en: 'SQL vs. NoSQL Decision Matrix (Polyglot Persistence)' },
        paragraphs: [
          {
            de: 'In realen Unternehmen werden SQL und NoSQL selten als „Entweder-Oder“ gesehen, sondern gezielt kombiniert (Polyglot Persistence): Ein E-Commerce-Unternehmen speichert Rechnungen und Lagerbestände transaktionssicher in PostgreSQL (SQL/ACID), den flexiblen Produktkatalog in MongoDB (Dokument), Benutzersessions blitzschnell in Redis (Key-Value) und Kaufempfehlungen in Neo4j (Graph).',
            en: 'Real enterprises combine both (Polyglot Persistence): invoices and inventory live safely in PostgreSQL (SQL/ACID), flexible product catalogs in MongoDB (Document), user sessions in Redis (Key-Value), and recommendations in Neo4j (Graph).',
          },
        ],
        deepDive: {
          de: 'IHK-Formulierungshilfe: Wenn eine Prüfungsaufgabe nach dem Vorteil von NoSQL fragt, nenne konkret 1) horizontale Skalierbarkeit (Scale-Out/Sharding), 2) Schemaflexibilität für halbstrukturierte Daten und 3) hohen Schreib-/Lesedurchsatz bei Verzicht auf komplexe JOINs.',
          en: 'IHK exam phrasing: When asked for NoSQL benefits, explicitly cite horizontal scaling (scale-out/sharding), schema flexibility, and high read/write throughput without costly JOINs.',
        },
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_cap_choice',
        sentenceBefore: { de: 'Laut CAP-Theorem muss sich ein verteiltes Datenbanksystem im Falle einer Netzwerktrennung (Partition) entscheiden zwischen Konsistenz (CP) und', en: 'According to the CAP theorem, during a network partition a distributed database must choose between Consistency (CP) and' },
        sentenceAfter: { de: 'da beide gleichzeitig physikalisch unmöglich sind.', en: 'because guaranteeing both simultaneously is impossible.' },
        options: [
          { de: 'Verfügbarkeit (AP)', en: 'Availability (AP)' },
          { de: 'Normalisierung (3NF)', en: 'Normalization (3NF)' },
          { de: 'Verschlüsselung (TLS)', en: 'Encryption (TLS)' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'Bei einer Partition (P) bleiben exakt zwei Strategien: CP (konsistent, ggf. Fehlerantwort) oder AP (verfügbar, Eventual Consistency).',
          en: 'During a partition (P), you must pick either CP (consistent, may reject requests) or AP (available, eventually consistent).',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK Oldenburg Prüfungsfokus: NoSQL & Datenformate', en: 'IHK Oldenburg Exam Focus: NoSQL & Formats' },
      points: [
        { de: 'Für Bankbuchungen, ERP und strenge Referentielle Integrität immer SQL (ACID) empfehlen — niemals blind NoSQL für alles vorschlagen!', en: 'Always recommend SQL (ACID) for banking, ERP, and strict referential integrity—never pitch NoSQL blindly for everything!' },
        { de: 'JSON-Syntaxfehler in IHK-Klausuren sofort erkennen: einfache Anführungszeichen, fehlende Anführungszeichen um Keys, Kommentare oder letztes Komma vor „}“ sind ungültig!', en: 'Spot JSON syntax bugs fast: single quotes, unquoted keys, comments, or trailing commas before "}" are all invalid!' },
        { de: 'YAML-Falle in Docker/Ansible: Niemals Tabulatoren zur Einrückung verwenden, sondern ausschließlich konsistente Leerzeichen.', en: 'YAML trap in Docker/Ansible: Never use tab characters for indentation—only consistent spaces.' },
      ],
    },
    references: [
      {
        title: { de: 'Wikipedia: NoSQL', en: 'Wikipedia: NoSQL' },
        url: 'https://de.wikipedia.org/wiki/NoSQL',
        source: 'Wikipedia',
        summary: { de: 'Überblick über die vier NoSQL-Familien, BASE-Prinzip und Unterschiede zu RDBMS.', en: 'Overview of the four NoSQL families, BASE principles, and RDBMS differences.' },
      },
      {
        title: { de: 'Wikipedia: CAP-Theorem', en: 'Wikipedia: CAP theorem' },
        url: 'https://de.wikipedia.org/wiki/CAP-Theorem',
        source: 'Wikipedia',
        summary: { de: 'Formale Herleitung und Praxisbeispiele für CP- und AP-Systeme.', en: 'Formal explanation and real-world examples of CP and AP systems.' },
      },
    ],
    interactiveLab: {
      type: 'db_norm_algo',
      preset: 'normalization',
      prompt: {
        de: 'Vergleiche im Datenbank-Labor, wie strenge relationale Normalisierung Redundanzen vermeidet — im Gegensatz zu denormalisierten NoSQL-Dokumenten.',
        en: 'Explore in the database lab how strict relational normalization eliminates redundancy—contrasting with denormalized NoSQL documents.',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„In JSON darf man Kommentare mit // schreiben.“', en: '"Standard JSON supports // comments."' },
        rightUnderstanding: { de: 'Falsch! Standard-JSON (RFC 8259) kennt keinerlei Kommentare. Wer Kommentare in Konfigurationsdateien braucht, nutzt YAML oder XML.', en: 'Wrong! Standard JSON (RFC 8259) allows zero comments. Use YAML or XML if comments are needed.' },
      },
      {
        wrongThought: { de: '„Ein verteiltes System kann gleichzeitig C, A und P zu 100 % erfüllen.“', en: '"A distributed database can guarantee 100% C, A, and P at the same time."' },
        rightUnderstanding: { de: 'Unmöglich laut CAP-Theorem! Sobald die Netzwerkverbindung zwischen Knoten reißt (P), muss man sich zwischen C und A entscheiden.', en: 'Impossible per the CAP theorem! Once a network split (P) happens, you must pick either C or A.' },
      },
    ],
    workedExample: {
      title: { de: 'Datenbank-Auswahl für eine Smart-Factory in Oldenburg', en: 'Selecting Databases for a Smart Factory in Oldenburg' },
      steps: [
        { de: 'Anforderung A: 5000 Maschinensensoren schreiben jede Sekunde Messwerte (Zeitreihen, 100 Mio. Einträge/Tag).', en: 'Requirement A: 5,000 machine sensors write telemetry every second (100M rows/day).' },
        { de: 'Lösung A: Spaltenorientierte NoSQL-DB (z. B. Cassandra) oder Time-Series-DB wegen extremem Schreibdurchsatz und horizontalem Scale-Out.', en: 'Solution A: Wide-column NoSQL (Cassandra) or Time-Series DB for massive write throughput and horizontal scale-out.' },
        { de: 'Anforderung B: Kundenaufträge, Rechnungen und Lagerbestände müssen 100 % buchhalterisch exakt und GoBD-konform sein.', en: 'Requirement B: Customer orders, invoices, and inventory must be 100% accounting-accurate.' },
        { de: 'Lösung B: Relationales DBMS (PostgreSQL) mit ACID-Transaktionen und Fremdschlüssel-Integrität.', en: 'Solution B: Relational DBMS (PostgreSQL) with ACID transactions and foreign-key integrity.' },
      ],
      result: { de: 'Optimaler Entwurf via Polyglot Persistence: PostgreSQL für ERP/Finanzen, Cassandra für IoT-Telemetrie und Redis für Live-Dashboards.', en: 'Optimal Polyglot Persistence design: PostgreSQL for ERP/finance, Cassandra for IoT telemetry, and Redis for live dashboards.' },
    },
    miniChecks: [
      {
        question: { de: 'Welcher NoSQL-Datenbanktyp eignet sich am besten zur Speicherung von Web-Sessions mit extrem geringer Latenz im Arbeitsspeicher?', en: 'Which NoSQL database type best fits ultra-low-latency in-memory web session storage?' },
        options: [
          { de: 'Key-Value-Datenbank (z. B. Redis)', en: 'Key-Value store (e.g., Redis)' },
          { de: 'Graphdatenbank (z. B. Neo4j)', en: 'Graph database (e.g., Neo4j)' },
          { de: 'XML-Dokumentenspeicher', en: 'XML document store' },
          { de: 'CSV-Flachdatei', en: 'Flat CSV file' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! Key-Value-Stores wie Redis liefern Session-Daten per Schlüssel in unter einer Millisekunde aus dem RAM.',
          en: 'Spot on! Key-Value stores like Redis serve session keys from RAM in under a millisecond.',
        },
      },
      {
        question: { de: 'Welche JSON-Zeile ist syntaktisch FEHLERHAFT?', en: 'Which JSON snippet is syntactically INVALID?' },
        options: [
          { de: '{ "host": "srv01", "port": 443, }', en: '{ "host": "srv01", "port": 443, }' },
          { de: '{ "host": "srv01", "port": 443 }', en: '{ "host": "srv01", "port": 443 }' },
          { de: '{ "active": true, "tags": ["web", "dmz"] }', en: '{ "active": true, "tags": ["web", "dmz"] }' },
          { de: '{ "backup": null }', en: '{ "backup": null }' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Treffer! Das abschließende Komma nach 443 (Trailing Comma) ist in Standard-JSON verboten und führt zu einem Parser-Fehler.',
          en: 'Hit! The trailing comma after 443 is forbidden in standard JSON and causes a parse error.',
        },
      },
      {
        question: { de: 'Wofür steht das „E“ im NoSQL-Konsistenzmodell BASE?', en: 'What does the "E" stand for in the NoSQL BASE model?' },
        options: [
          { de: 'Eventual Consistency (letztendliche Konsistenz)', en: 'Eventual Consistency' },
          { de: 'Encrypted Storage (verschlüsselter Speicher)', en: 'Encrypted Storage' },
          { de: 'Exclusive Locking (exklusive Sperre)', en: 'Exclusive Locking' },
          { de: 'Entity Integrity (Entitätsintegrität)', en: 'Entity Integrity' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! BASE = Basically Available, Soft State, Eventual Consistency.',
          en: 'Correct! BASE = Basically Available, Soft State, Eventual Consistency.',
        },
      },
    ],
    feynmanKeywords: ['NoSQL', 'CAP-Theorem', 'ACID', 'BASE', 'Sharding', 'JSON', 'YAML'],
    nextAction: { label: { de: 'Im Datenbank-Quiz festigen', en: 'Reinforce in Database Quiz' }, targetView: 'game-rapid-quiz' },
  },

  // =========================================================================
  // 77. DEVOPS, CI/CD-PIPELINES, IAC & DEPLOYMENT-STRATEGIEN
  // =========================================================================
  {
    id: 'les_ihk_old_cicd_devops_iac',
    order: 77,
    stage: 'ap2',
    lernfeld: 'lf10a',
    subject: 'programmierung',
    moduleId: 'M4',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 20,
    title: {
      de: 'DevOps, CI/CD-Pipelines, Infrastructure as Code & Deployment-Strategien',
      en: 'DevOps, CI/CD Pipelines, Infrastructure as Code & Deployment Strategies',
    },
    subtitle: {
      de: 'Continuous Integration/Delivery, Blue-Green vs. Canary vs. Rolling Update, Idempotenz, Terraform & Ansible',
      en: 'Continuous Integration/Delivery, Blue-Green vs. Canary vs. Rolling updates, idempotency, Terraform & Ansible',
    },
    keyTakeaway: {
      de: 'CI/CD automatisiert Bauen, Testen und Ausrollen jeder Code-Änderung reproduzierbar. Mit Blue-Green oder Canary Updates rollst du neue Versionen ohne Ausfallzeit aus und kannst bei Fehlern in Sekunden zurückrollen!',
      en: 'CI/CD automates building, testing, and shipping every change reproducibly. Blue-Green and Canary deployments ship new releases with zero downtime and instant rollback!',
    },
    learningObjectives: [
      {
        de: 'DevOps-Kultur sowie Continuous Integration (CI), Continuous Delivery und Continuous Deployment klar unterscheiden',
        en: 'Distinguish DevOps culture and Continuous Integration (CI), Continuous Delivery, and Continuous Deployment',
      },
      {
        de: 'Typische Phasen einer CI/CD-Pipeline (Commit → Build → Unit/Security-Test → Staging → Production) beschreiben',
        en: 'Describe the stages of a CI/CD pipeline (Commit → Build → Test/Security Scan → Staging → Production)',
      },
      {
        de: 'Rolling Update, Blue-Green Deployment und Canary Release nach Risiko, Kosten und Rollback-Zeit vergleichen',
        en: 'Compare Rolling Update, Blue-Green Deployment, and Canary Release by risk, cost, and rollback speed',
      },
      {
        de: 'Infrastructure as Code (IaC): deklarativ vs. imperativ, Idempotenz sowie Terraform vs. Ansible abgrenzen',
        en: 'Contrast Infrastructure as Code (IaC): declarative vs. imperative, idempotency, and Terraform vs. Ansible',
      },
    ],
    everydayAnalogy: {
      title: {
        de: 'Die automatische Qualitäts-Waschstraße mit Ersatzbrücke',
        en: 'The Automated Quality Assembly Line with a Spare Bridge',
      },
      story: {
        de: 'Früher kopierten Admins Updates freitags abends per Hand auf den Server und hofften, dass nichts kaputtgeht. Eine CI/CD-Pipeline prüft jedes Update wie ein automatischer TÜV, und beim Blue-Green-Deployment baust du erst eine nagelneue zweite Brücke, bevor du den Verkehr umschwenkst!',
        en: 'Admins used to upload updates manually on Friday night and pray. A CI/CD pipeline inspects every build like an automated safety check, and Blue-Green deployment builds a brand-new spare bridge before switching traffic over!',
      },
      simpleStory: [
        {
          de: 'Stell dir eine große Bäckerei vor, die ein neues Brötchenrezept ausprobieren will. Wenn der Bäcker das neue Rezept einfach ungetestet in alle hundert Filialen liefert und das Salz vergessen hat, sind alle Kunden sauer. Genau so war früher Software-Auslieferung: Entwickler schrieben Code, warfen ihn über die Mauer zur IT-Administration („Dev“ gegen „Ops“), und beim Einspielen krachte es.',
          en: 'Imagine a bakery testing a new bread recipe. Shipping it untested to 100 stores risks ruining every batch if salt was forgotten. Old IT worked the same way: developers tossed code over the wall to operations ("Dev" vs. "Ops") and releases broke in production.',
        },
        {
          de: 'DevOps reißt diese Mauer ein und automatisiert jeden Schritt mit einer CI/CD-Pipeline: Sobald ein Entwickler eine Änderung in Git speichert, baut ein Roboter das Programm automatisch, startet hunderte Tests, prüft auf Sicherheitslücken und verpackt alles in ein fertiges Container-Image. Schlägt ein einziger Test fehl, stoppt das Fließband sofort!',
          en: 'DevOps tears down that wall and automates every step with a CI/CD pipeline: every Git push triggers an automated build, hundreds of tests, security scans, and container packaging. If one test fails, the line halts immediately!',
        },
        {
          de: 'Und beim Ausrollen gibt es clevere Tricks ohne Ausfallzeit: Beim Blue-Green-Deployment läuft Version 1 (Blau) normal weiter, während nebenan Version 2 (Grün) startklar gemacht wird. Ein Klick am Loadbalancer schaltet alle Nutzer auf Grün — klemmt etwas, schaltest du in einer Sekunde zurück auf Blau. Beim Canary Release probieren erst 5 % der Nutzer die neue Version aus, wie der sprichwörtliche Kanarienvogel im Bergwerk!',
          en: 'Zero-downtime rollouts use clever tricks: Blue-Green keeps Version 1 (Blue) live while preparing Version 2 (Green) beside it, flipping the load balancer in one second (with instant rollback). Canary Release routes just 5% of traffic first—like a canary in a coal mine!',
        },
      ],
      howItWorksSteps: [
        {
          de: '1. Commit & CI-Trigger: Entwickler pusht Code in Git (z. B. GitLab/GitHub) → Pipeline startet vollautomatisch.',
          en: '1. Commit & CI trigger: Developer pushes to Git (GitLab/GitHub) → pipeline starts automatically.',
        },
        {
          de: '2. Build & Automatische Tests: Kompilieren, Linting, Unit-/Integrationstests und Security-Scan (DevSecOps) prüfen die Qualität.',
          en: '2. Build & Automated Tests: Compile, lint, run unit/integration tests, and execute security scans (DevSecOps).',
        },
        {
          de: '3. Artefakt & Staging: Ein unveränderliches Docker-Image wird gebaut und auf der produktionsnahen Staging-Umgebung getestet.',
          en: '3. Artifact & Staging: An immutable Docker image is built and verified on a production-like staging environment.',
        },
        {
          de: '4. Zero-Downtime-Rollout: Auslieferung in Produktion via Rolling, Blue-Green oder Canary plus Live-Monitoring.',
          en: '4. Zero-Downtime Rollout: Ship to production via Rolling, Blue-Green, or Canary alongside live monitoring.',
        },
      ],
      ahaMoment: {
        de: 'Aha-Moment: Continuous Delivery hält das Update per Knopfdruck auslieferbar (Mensch drückt Go), Continuous Deployment rollt nach grünen Tests vollautomatisch live aus — und Idempotenz bei IaC heißt: 10× ausführen ergibt exakt denselben Soll-Zustand wie 1×!',
        en: 'Aha moment: Continuous Delivery stops at a human approval button, Continuous Deployment goes live automatically after green tests—and IaC idempotency means running a script 10 times produces the exact same desired state as running it once!',
      },
      mapping: [
        { everyday: { de: 'Automatisches Prüf-Fließband nach jedem Handgriff', en: 'Automated inspection line after every step' }, itConcept: { de: 'CI/CD-Pipeline (GitLab CI / GitHub Actions)', en: 'CI/CD Pipeline (GitLab CI / GitHub Actions)' } },
        { everyday: { de: 'Zweite fertige Brücke zum Umschalten & Zurückschalten', en: 'Spare finished bridge for instant switch/rollback' }, itConcept: { de: 'Blue-Green Deployment', en: 'Blue-Green Deployment' } },
        { everyday: { de: 'Erst 5 % Testkunden probieren lassen', en: 'Let 5% of test customers try first' }, itConcept: { de: 'Canary Release', en: 'Canary Release' } },
        { everyday: { de: 'Bauplan statt Handarbeit — beliebig oft reproduzierbar', en: 'Blueprint instead of hand-building—repeatable anytime' }, itConcept: { de: 'Infrastructure as Code (Terraform / Ansible)', en: 'Infrastructure as Code (Terraform / Ansible)' } },
      ],
    },
    glossary: [
      { term: 'CI (Continuous Integration)', simpleExplanation: { de: 'Häufiges Zusammenführen von Code-Änderungen in einen Hauptzweig mit sofortigem automatischem Build und Testlauf.', en: 'Frequent merging of code changes into the main branch with immediate automated builds and tests.' } },
      { term: 'Continuous Delivery vs. Deployment', simpleExplanation: { de: 'Delivery = jederzeit per manuellem Klick produktionsbereit; Deployment = jeder grüne Pipeline-Lauf geht vollautomatisch live.', en: 'Delivery = always release-ready behind a manual approval; Deployment = every green run ships automatically.' } },
      { term: 'Idempotenz (bei IaC)', simpleExplanation: { de: 'Eigenschaft von Ansible/Terraform: Mehrfaches Ausführen derselben Konfiguration führt immer zum exakt gleichen Soll-Zustand ohne doppelte Einträge.', en: 'Running the same Ansible/Terraform code repeatedly always converges to the exact same desired state with no duplicates.' } },
      { term: 'DTAP-Umgebungen', simpleExplanation: { de: 'Klassische Stufung: Development (Entwicklung) → Testing → Acceptance/Staging (Abnahme) → Production (Produktivbetrieb).', en: 'Classic stages: Development → Testing → Acceptance/Staging → Production.' } },
    ],
    readingSections: [
      {
        heading: { de: 'Von manueller Administration zu DevOps & CI/CD-Pipelines', en: 'From Manual Ops to DevOps & CI/CD Pipelines' },
        paragraphs: [
          {
            de: 'DevOps verbindet Entwicklung (Development) und IT-Betrieb (Operations) durch gemeinsame Verantwortung, Automatisierung und schnelle Feedback-Schleifen. In der IHK-Prüfung (LF 10a / LF 12) steht vor allem die CI/CD-Pipeline im Fokus: Sie reduziert menschliche Fehler („Works on my machine“), verkürzt Release-Zyklen von Monaten auf Stunden und dokumentiert über Git exakt, wer wann welche Änderung ausgerollt hat.',
            en: 'DevOps unites Development and Operations via shared ownership, automation, and fast feedback loops. IHK exams emphasize CI/CD pipelines because they eliminate "works on my machine" errors, shrink release cycles, and leave a full Git audit trail.',
          },
          {
            de: 'Besonders prüfungsrelevant ist der Zusatz „DevSecOps“: Sicherheitsprüfungen (z. B. Suche nach hartcodierten Passwörtern, SAST-Code-Analyse und Container-Image-Vulnerability-Scans) wandern direkt in die Pipeline („Shift Left“), sodass unsichere Artefakte gar nicht erst in den Produktivbetrieb gelangen.',
            en: 'DevSecOps ("Shift Left") embeds secret scanning, SAST, and container vulnerability scans straight into the pipeline so vulnerable artifacts never reach production.',
          },
        ],
        bulletPoints: [
          { de: 'Typische Pipeline-Stages: 1) Lint/Syntax → 2) Build → 3) Unit-/Integrationstests → 4) Security-Scan → 5) Staging-Deploy → 6) Production-Deploy.', en: 'Typical stages: 1) Lint → 2) Build → 3) Unit/Integration Tests → 4) Security Scan → 5) Staging Deploy → 6) Production Deploy.' },
          { de: 'Secrets-Management: Zugangsdaten und API-Keys niemals im Git-Repository ablegen, sondern verschlüsselt über CI/CD-Variablen oder einen Vault einspeisen!', en: 'Secrets management: Never commit credentials to Git; inject them via encrypted CI/CD variables or a secrets vault!' },
        ],
      },
      {
        heading: { de: 'Deployment-Strategien im Vergleich: Recreate, Rolling, Blue-Green & Canary', en: 'Deployment Strategies Compared: Recreate, Rolling, Blue-Green & Canary' },
        paragraphs: [
          {
            de: 'Wie bringt man Version 2.0 einer Web-Anwendung oder API live, ohne Kunden auszusperren? Die vier wichtigsten Deployment-Strategien unterscheiden sich deutlich bei Ausfallzeit, Hardware-Bedarf und Rollback-Geschwindigkeit.',
            en: 'How do you ship v2.0 of a web app without locking out users? The four major deployment strategies differ sharply in downtime, infrastructure cost, and rollback speed.',
          },
        ],
        comparisonTable: {
          caption: { de: 'IHK-Vergleich der 4 wichtigsten Deployment-Strategien', en: 'IHK Comparison of the 4 Key Deployment Strategies' },
          headers: [
            { de: 'Strategie', en: 'Strategy' },
            { de: 'Ausfallzeit', en: 'Downtime' },
            { de: 'Ressourcenbedarf', en: 'Resource Cost' },
            { de: 'Rollback & Besonderheit', en: 'Rollback & Notes' },
          ],
          rows: [
            [
              { de: 'Recreate (Big Bang)', en: 'Recreate (Big Bang)' },
              { de: 'Ja (Stopp → Start)', en: 'Yes (Stop → Start)' },
              { de: 'Einfach (1×)', en: 'Single (1×)' },
              { de: 'Einfach, aber Wartungsfenster nötig', en: 'Simple, requires maintenance window' },
            ],
            [
              { de: 'Rolling Update', en: 'Rolling Update' },
              { de: 'Keine (0 s)', en: 'Zero' },
              { de: 'Gering (+1 Knoten)', en: 'Low (+1 node)' },
              { de: 'Schrittweiser Tausch; v1 & v2 laufen kurz parallel', en: 'Gradual swap; v1 & v2 coexist briefly' },
            ],
            [
              { de: 'Blue-Green', en: 'Blue-Green' },
              { de: 'Keine (0 s)', en: 'Zero' },
              { de: 'Doppelt (2×)', en: 'Double (2×)' },
              { de: 'Sofortiger Rollback per Loadbalancer-Switch!', en: 'Instant rollback via load balancer flip!' },
            ],
            [
              { de: 'Canary Release', en: 'Canary Release' },
              { de: 'Keine (0 s)', en: 'Zero' },
              { de: 'Mittel (+5–10 %)', en: 'Medium (+5–10%)' },
              { de: 'Kleiner Live-Traffic testet v2 vor Komplett-Rollout', en: 'Small live traffic slice validates v2 first' },
            ],
          ],
        },
      },
      {
        heading: { de: 'Infrastructure as Code (IaC): Deklarativ vs. Imperativ & Idempotenz', en: 'Infrastructure as Code (IaC): Declarative vs. Imperative & Idempotency' },
        paragraphs: [
          {
            de: 'Mit Infrastructure as Code (IaC) werden Server, Netzwerke, VLANs, Firewall-Regeln und Pakete nicht mehr manuell zusammengeklickt („ClickOps“), sondern als versionierte Textdateien im Git beschrieben. Das verhindert „Configuration Drift“ (schleichendes Auseinanderlaufen von Test- und Produktivservern) und ermöglicht Disaster Recovery auf Knopfdruck.',
            en: 'Infrastructure as Code (IaC) describes servers, networks, and packages as versioned Git files instead of manual clicking ("ClickOps"), eliminating configuration drift and enabling repeatable disaster recovery.',
          },
        ],
        bulletPoints: [
          { de: 'Deklarativ („Was ist das Ziel?“): Du beschreibst den gewünschten Endzustand (z. B. Terraform: „Es sollen 3 Webserver existieren“). Das Tool berechnet selbst, was fehlt.', en: 'Declarative ("What is the target?"): Describe the desired end state (Terraform: "3 web servers shall exist"); the tool computes the diff.' },
          { de: 'Imperativ („Wie genau Schritt für Schritt?“): Du schreibst eine feste Befehlsfolge (z. B. klassisches Bash-Skript). Gefahr: Zweites Ausführen erzeugt Fehler oder doppelte Einträge!', en: 'Imperative ("Step-by-step how?"): Explicit sequential commands (classic Bash). Risk: re-running can fail or duplicate config!' },
          { de: 'Terraform vs. Ansible: Terraform provisioniert die Infrastruktur (VMs, VPCs, Cloud-Netze, State-File), Ansible konfiguriert die Betriebssysteme & Dienste darin agentenlos per SSH (YAML-Playbooks).', en: 'Terraform vs. Ansible: Terraform provisions infrastructure (VMs, VPCs, cloud networks with state); Ansible configures OS/services agentlessly over SSH (YAML playbooks).' },
        ],
        formulaOrCommand: 'Ansible-Prinzip:  Agentenlos über SSH (TCP 22) + YAML-Playbooks + idempotent   |   Terraform:  HCL-Dateien + plan → apply',
      },
      {
        heading: { de: 'Immutable Infrastructure & GitOps-Prinzip', en: 'Immutable Infrastructure & GitOps' },
        paragraphs: [
          {
            de: 'In modernen Container-Umgebungen (Docker, Kubernetes) werden laufende Server nicht mehr im Betrieb gepatcht (Mutable), sondern unveränderlich (Immutable) als neues Image aus der Pipeline gebaut und komplett ersetzt. Beim GitOps-Ansatz bildet ein Git-Repository die „Single Source of Truth“ — ein Controller im Cluster gleicht den Ist-Zustand kontinuierlich mit Git ab.',
            en: 'Modern container platforms favor Immutable Infrastructure: instead of patching live servers in place, pipelines build fresh images and replace instances cleanly. GitOps uses Git as the Single Source of Truth, with cluster agents reconciling live state automatically.',
          },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_blue_green',
        sentenceBefore: { de: 'Wenn eine unternehmenskritische Web-App ohne Ausfallzeit aktualisiert werden soll und ein sekundenschneller Rollback über den Loadbalancer gefordert ist, wählt man ein', en: 'When a mission-critical web app requires zero-downtime updates and an instant load-balancer rollback, engineers pick a' },
        sentenceAfter: { de: 'und nimmt dafür vorübergehend doppelte Serverkapazität in Kauf.', en: 'accepting temporarily doubled server capacity.' },
        options: [
          { de: 'Blue-Green Deployment', en: 'Blue-Green Deployment' },
          { de: 'Recreate Deployment', en: 'Recreate Deployment' },
          { de: 'Manuelles FTP-Upload', en: 'Manual FTP upload' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'Blue-Green betreibt alte (Blue) und neue (Green) Umgebung parallel — ein einziger Switch am Loadbalancer reicht für Rollout und Rollback.',
          en: 'Blue-Green runs old (Blue) and new (Green) environments side by side—a single load-balancer flip handles both rollout and rollback.',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK Oldenburg Kernpunkte: DevOps, CI/CD & IaC', en: 'IHK Oldenburg Core Points: DevOps, CI/CD & IaC' },
      points: [
        { de: 'Unterschied Continuous Delivery (manueller Produktions-Freigabeklick) vs. Continuous Deployment (vollautomatisch live) sauber formulieren.', en: 'Clearly distinguish Continuous Delivery (manual prod gate) from Continuous Deployment (fully automatic prod rollout).' },
        { de: 'Idempotenz als Schlüsselbegriff bei Ansible/IaC immer erwähnen — bringt fast garantiert volle Teilpunkte!', en: 'Always mention idempotency for Ansible/IaC—virtually guaranteed exam rubric points!' },
        { de: 'Niemals Passwörter, Private Keys oder Tokens in Git einchecken (auch nicht in privaten Repos) — stattdessen Secrets-Vault / CI-Variablen nutzen.', en: 'Never commit passwords, private keys, or API tokens to Git—always use a secrets vault or protected CI variables.' },
      ],
    },
    references: [
      {
        title: { de: 'Wikipedia: Continuous Integration & CI/CD', en: 'Wikipedia: Continuous integration' },
        url: 'https://de.wikipedia.org/wiki/Kontinuierliche_Integration',
        source: 'Wikipedia',
        summary: { de: 'Grundlagen, Pipeline-Phasen und Abgrenzung von CI, Continuous Delivery und Deployment.', en: 'Fundamentals, pipeline phases, and distinctions across CI, Continuous Delivery, and Deployment.' },
      },
      {
        title: { de: 'Wikipedia: Infrastructure as Code', en: 'Wikipedia: Infrastructure as code' },
        url: 'https://de.wikipedia.org/wiki/Infrastructure_as_Code',
        source: 'Wikipedia',
        summary: { de: 'Deklarative vs. imperative Provisionierung, Idempotenz und typische Werkzeuge.', en: 'Declarative vs. imperative provisioning, idempotency, and major tools.' },
      },
    ],
    interactiveLab: {
      type: 'code_uml_stepper',
      preset: 'array_max',
      prompt: {
        de: 'Verfolge im Code-Stepper, wie automatisierte Testfälle jeden Programmpfad reproduzierbar prüfen — genau wie in der Test-Stage einer CI-Pipeline.',
        en: 'Trace through the code stepper to see how automated test cases verify logic paths reproducibly—just like a CI pipeline test stage.',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„Bei Blue-Green Deployment braucht man keine zusätzliche Hardware.“', en: '"Blue-Green deployment needs no extra hardware."' },
        rightUnderstanding: { de: 'Falsch! Gerade die kurzfristig doppelte Umgebung (Blue + Green parallel) ist der Haupt-Kostenfaktor von Blue-Green.', en: 'Wrong! Running two full parallel environments (Blue + Green) is Blue-Green’s main cost trade-off.' },
      },
      {
        wrongThought: { de: '„Ein normales Bash-Skript ist automatisch idempotent.“', en: '"Any regular Bash script is automatically idempotent."' },
        rightUnderstanding: { de: 'Nein! Ein Befehl wie „echo line >> /etc/hosts“ hängt die Zeile bei jedem Lauf erneut an. Idempotenz prüft erst den Ist-Zustand (z. B. Ansible lineinfile).', en: 'No! Commands like "echo line >> /etc/hosts" append duplicate lines every run. Idempotency checks state first (e.g., Ansible lineinfile).' },
      },
    ],
    workedExample: {
      title: { de: 'Zero-Downtime-Update für ein Kundenportal mit 10.000 Nutzern planen', en: 'Planning a Zero-Downtime Rollout for a 10,000-User Portal' },
      steps: [
        { de: 'Schritt 1 (CI): Git-Push startet automatische Unit-Tests, Trivy-Container-Scan und baut Image portal:v2.4.', en: 'Step 1 (CI): Git push triggers unit tests, Trivy container scan, and builds image portal:v2.4.' },
        { de: 'Schritt 2 (Canary 10 %): Der Loadbalancer leitet zunächst 10 % der Nutzer auf v2.4, während Monitoring Fehlerrate (HTTP 5xx) und Latenz beobachtet.', en: 'Step 2 (Canary 10%): Load balancer routes 10% of traffic to v2.4 while monitoring tracks HTTP 5xx error rates and latency.' },
        { de: 'Schritt 3 (Entscheidung): Nach 30 Minuten ohne Fehler erhöht die Pipeline auf 50 % und schließlich 100 % — bei erhöhten 5xx-Fehlern sofortiger Auto-Rollback auf v2.3.', en: 'Step 3 (Gate): After 30 error-free minutes traffic ramps to 50% and 100%—any 5xx spike triggers automatic rollback to v2.3.' },
      ],
      result: { de: 'Minimaler Risiko-Radius (maximal 10 % betroffen), 0 Sekunden Ausfallzeit und vollständig automatisierte Qualitätssicherung.', en: 'Minimal blast radius (at most 10% affected), zero downtime, and fully automated quality gates.' },
    },
    miniChecks: [
      {
        question: { de: 'Was bedeutet „Idempotenz“ im Zusammenhang mit Infrastructure as Code (z. B. Ansible)?', en: 'What does "idempotency" mean in Infrastructure as Code (e.g., Ansible)?' },
        options: [
          { de: 'Mehrfaches Ausführen desselben Playbooks führt immer zum exakt gleichen Soll-Zustand ohne ungewollte Doppeländerungen.', en: 'Running the same playbook multiple times always produces the exact same desired state without duplicate changes.' },
          { de: 'Server werden nach jedem Neustart automatisch gelöscht.', en: 'Servers are automatically wiped on every reboot.' },
          { de: 'Alle Konfigurationsdateien werden mit SHA-256 verschlüsselt.', en: 'All config files are encrypted with SHA-256.' },
          { de: 'Ein Skript läuft ausschließlich auf einem einzigen Betriebssystem.', en: 'A script only runs on a single operating system.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Perfekt! Idempotenz garantiert reproduzierbare, sichere Automatisierung bei jedem wiederholten Lauf.',
          en: 'Perfect! Idempotency guarantees safe, repeatable automation across repeated runs.',
        },
      },
      {
        question: { de: 'Bei welcher Deployment-Strategie erhält zunächst nur ein kleiner Prozentsatz (z. B. 5 %) der Live-Nutzer die neue Version zum Risikotest?', en: 'Which deployment strategy initially routes only a small percentage (e.g., 5%) of live users to the new version?' },
        options: [
          { de: 'Canary Release', en: 'Canary Release' },
          { de: 'Recreate Deployment', en: 'Recreate Deployment' },
          { de: 'Big-Bang-Migration', en: 'Big-Bang Migration' },
          { de: 'Cold-Standby-Failover', en: 'Cold-Standby Failover' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! Wie der Kanarienvogel im Bergwerk erkennt das Canary Release Probleme frühzeitig bei kleinstem Schadensradius.',
          en: 'Correct! Like a canary in a coal mine, Canary Release catches live defects early with minimal blast radius.',
        },
      },
      {
        question: { de: 'Worin liegt der genaue Unterschied zwischen Continuous Delivery und Continuous Deployment?', en: 'What is the exact difference between Continuous Delivery and Continuous Deployment?' },
        options: [
          { de: 'Continuous Delivery erfordert eine manuelle Freigabe vor Produktion; Continuous Deployment rollt nach bestandenen Tests vollautomatisch aus.', en: 'Continuous Delivery requires manual approval before production; Continuous Deployment ships automatically after passing tests.' },
          { de: 'Continuous Delivery nutzt kein Git.', en: 'Continuous Delivery does not use Git.' },
          { de: 'Continuous Deployment verzichtet auf automatisierte Tests.', en: 'Continuous Deployment skips automated tests.' },
          { de: 'Beide Begriffe bedeuten exakt dasselbe.', en: 'Both terms mean the exact same thing.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! Ein einziges manuelles Freigabe-Gate trennt Delivery von Deployment.',
          en: 'Exactly! One manual release approval gate separates Delivery from Deployment.',
        },
      },
    ],
    feynmanKeywords: ['CI/CD', 'DevSecOps', 'Blue-Green', 'Canary', 'Idempotenz', 'Infrastructure as Code'],
    nextAction: { label: { de: 'Im Cloud- & DevOps-Quiz üben', en: 'Practice in Cloud & DevOps Quiz' }, targetView: 'game-rapid-quiz' },
  },

  // =========================================================================
  // 78. ISMS (ISO 27001), PDCA, NIS-2-RICHTLINIE & KRITIS
  // =========================================================================
  {
    id: 'les_ihk_old_nis2_iso27001_isms',
    order: 78,
    stage: 'ap2',
    lernfeld: 'lf11a',
    subject: 'sicherheit',
    moduleId: 'M6',
    examPart: 'AP2',
    taskKind: 'theory',
    estimatedMinutes: 22,
    title: {
      de: 'ISMS nach ISO/IEC 27001, PDCA-Zyklus, NIS-2-Richtlinie & KRITIS',
      en: 'ISMS under ISO/IEC 27001, PDCA Cycle, NIS2 Directive & KRITIS',
    },
    subtitle: {
      de: 'Informationssicherheits-Management, BSI IT-Grundschutz vs. ISO 27001, 24h/72h-NIS-2-Meldepflicht & Haftung',
      en: 'Information Security Management, BSI IT-Grundschutz vs. ISO 27001, 24h/72h NIS2 reporting & governance',
    },
    keyTakeaway: {
      de: 'Ein ISMS (ISO 27001 / BSI) macht IT-Sicherheit über den PDCA-Zyklus zum dauerhaften Prozess statt zur Einmal-Aktion. Unter NIS-2 gelten strenge Meldefristen (24 h Frühwarnung, 72 h Vorfallsmeldung, 1 Monat Abschlussbericht) und direkte Geschäftsleitungs-Haftung!',
      en: 'An ISMS (ISO 27001 / BSI) turns security into a continuous PDCA cycle instead of a one-off checklist. NIS2 enforces strict reporting deadlines (24h early warning, 72h incident notice, 1-month final report) and direct executive accountability!',
    },
    learningObjectives: [
      {
        de: 'Zweck und Aufbau eines ISMS sowie die vier Phasen des PDCA-Zyklus (Plan-Do-Check-Act) praxisnah anwenden',
        en: 'Explain the purpose of an ISMS and apply all four phases of the PDCA cycle (Plan-Do-Check-Act)',
      },
      {
        de: 'ISO/IEC 27001 (international, risikobasiert, Annex A) und BSI IT-Grundschutz (praxisnahe Bausteine) vergleichen',
        en: 'Compare ISO/IEC 27001 (international, risk-based, Annex A) with BSI IT-Grundschutz (concrete building blocks)',
      },
      {
        de: 'Die EU-NIS-2-Richtlinie (besonders wichtige vs. wichtige Einrichtungen, 24h/72h/1-Monat-Fristen, Lieferkette) erklären',
        en: 'Explain the EU NIS2 Directive (essential vs. important entities, 24h/72h/1-month deadlines, supply chain)',
      },
      {
        de: 'KRITIS-Sektoren und die Unterschiede zwischen DSGVO-Meldung (Datenschutz) und NIS-2/BSI-Meldung (IT-Sicherheit) abgrenzen',
        en: 'Distinguish KRITIS sectors and GDPR breach notification (privacy) vs. NIS2/BSI incident reporting (cybersecurity)',
      },
    ],
    everydayAnalogy: {
      title: {
        de: 'Brandschutz-System im Flughafen statt nur ein Feuerlöscher im Keller',
        en: 'An Airport Fire-Safety System Instead of One Extinguisher in the Basement',
      },
      story: {
        de: 'Eine einzelne Firewall zu kaufen ist wie einen Feuerlöscher in die Ecke zu stellen — ein ISMS dagegen ist der komplette Brandschutz-Kreislauf mit Fluchtplänen, jährlichen Übungen, Prüfsiegeln und sofortigen Verbesserungen nach jedem Probealarm!',
        en: 'Buying one firewall is like putting a lone fire extinguisher in a corner—an ISMS is the complete fire-safety program with escape plans, regular drills, audits, and immediate improvements after every test!',
      },
      simpleStory: [
        {
          de: 'Viele kleine Firmen denken bei IT-Sicherheit: „Wir haben doch einen Virenscanner und eine Firewall, fertig!“ Doch Technik allein altert, Mitarbeiter klicken auf Phishing-Mails und neue Server kommen dazu. Ein ISMS (Informationssicherheits-Managementsystem) sorgt deshalb dafür, dass Sicherheit kein einmaliger Einkauf, sondern eine dauerhafte Gewohnheit im ganzen Unternehmen wird.',
          en: 'Many small companies think buying antivirus and a firewall finishes IT security. Yet technology ages, staff click phishing links, and new servers appear. An ISMS (Information Security Management System) makes security a continuous company-wide habit instead of a one-time purchase.',
        },
        {
          de: 'Der Motor jedes ISMS ist der berühmte PDCA-Kreislauf (Deming-Kreis): Zuerst planst du Regeln und Risiken (Plan), dann setzt du die Schutzmaßnahmen im Alltag um (Do), danach prüfst du durch Audits und Tests, ob alles wirklich greift (Check), und zum Schluss verbesserst du entdeckte Schwachstellen sofort (Act) — und das Rad dreht sich immer weiter!',
          en: 'The engine of every ISMS is the PDCA cycle: Plan policies and risk treatments, Do implement the controls in daily operations, Check effectiveness through audits and tests, and Act to fix gaps—continuously spinning forward!',
        },
        {
          de: 'Weil Cyberangriffe heute ganze Krankenhäuser, Stromnetze und mittelständische Zulieferer lahmlegen können, hat die EU die NIS-2-Richtlinie eingeführt. Sie zwingt tausende Unternehmen zu sauberem Risikomanagement, schützt auch Lieferketten und macht Chefs persönlich verantwortlich — und bei einem schweren Vorfall läuft ab Stunde eins die Stoppuhr für die Meldung ans BSI!',
          en: 'Because cyberattacks now cripple hospitals, power grids, and mid-sized suppliers, the EU enacted NIS2. It mandates risk management and supply-chain security, holds executives personally accountable, and starts a strict reporting clock to the BSI upon any major incident!',
        },
      ],
      howItWorksSteps: [
        {
          de: '1. Plan (Planen): Sicherheitsleitlinie, Geltungsbereich (Scope), Schutzbedarf und Risikobehandlungsplan festlegen.',
          en: '1. Plan: Define security policy, scope, asset protection needs, and risk treatment plan.',
        },
        {
          de: '2. Do (Umsetzen): Technische und organisatorische Maßnahmen (MFA, Backups, Schulungen, Patch-Management) im Betrieb einführen.',
          en: '2. Do: Roll out technical and organizational controls (MFA, backups, awareness training, patching).',
        },
        {
          de: '3. Check (Überprüfen): Interne Audits, Penetrationstests, Log-Auswertung und Kennzahlen kontrollieren die Wirksamkeit.',
          en: '3. Check: Internal audits, pen tests, log reviews, and KPIs verify control effectiveness.',
        },
        {
          de: '4. Act (Verbessern): Abweichungen abstellen, Maßnahmen anpassen und den Zyklus für neue Bedrohungen fortschreiben.',
          en: '4. Act: Remediate findings, adapt controls, and keep improving against emerging threats.',
        },
      ],
      ahaMoment: {
        de: 'Aha-Moment: DSGVO meldet personenbezogene Datenpannen (72 h an Datenschutzbehörde), NIS-2 meldet schwere IT-Betriebsstörungen ans BSI (24 h Frühwarnung → 72 h Bewertung → 1 Monat Abschlussbericht) — bei Ransomware mit Datenabfluss greifen oft BEIDE Pflichten gleichzeitig!',
        en: 'Aha moment: GDPR reports personal data breaches (72h to data protection authority), while NIS2 reports major IT disruptions to the BSI (24h early warning → 72h assessment → 1-month final report)—ransomware with exfiltration triggers BOTH!',
      },
      mapping: [
        { everyday: { de: 'Planen → Machen → Prüfen → Nachbessern', en: 'Plan → Do → Check → Improve' }, itConcept: { de: 'PDCA-Zyklus (kontinuierlicher Verbesserungsprozess)', en: 'PDCA Cycle (Continuous Improvement)' } },
        { everyday: { de: 'Internationaler Führerschein (Risikomodell)', en: 'International driver’s license (risk framework)' }, itConcept: { de: 'ISO/IEC 27001 (inkl. Annex A Kontrollen)', en: 'ISO/IEC 27001 (incl. Annex A controls)' } },
        { everyday: { de: 'Detailliertes Kochbuch für deutsche IT-Teams', en: 'Detailed German IT security cookbook' }, itConcept: { de: 'BSI IT-Grundschutz (Standards 200-1 bis 200-4)', en: 'BSI IT-Grundschutz (Standards 200-1 to 200-4)' } },
        { everyday: { de: 'Lebenswichtige Infrastruktur (Strom, Wasser, Kliniken)', en: 'Vital infrastructure (power, water, hospitals)' }, itConcept: { de: 'KRITIS & NIS-2 besonders wichtige Einrichtungen', en: 'KRITIS & NIS2 Essential Entities' } },
      ],
    },
    glossary: [
      { term: 'ISMS', simpleExplanation: { de: 'Informationssicherheits-Managementsystem: Rahmenwerk aus Richtlinien, Rollen, Prozessen und Kontrollen zur dauerhaften Steuerung von Vertraulichkeit, Integrität und Verfügbarkeit.', en: 'Information Security Management System: structured framework of policies, roles, processes, and controls managing CIA.' } },
      { term: 'ISO/IEC 27001', simpleExplanation: { de: 'Weltweit führende Norm für ein zertifizierbares ISMS. Arbeitet risikobasiert und nutzt die Maßnahmenliste in Anhang A (Annex A).', en: 'Leading international certifiable ISMS standard using risk-based management and Annex A controls.' } },
      { term: 'NIS-2-Richtlinie', simpleExplanation: { de: 'EU-Cybersicherheitsrichtlinie, die deutlich mehr Unternehmen (ab ca. 50 MA / 10 Mio. € Umsatz in 18 Sektoren) zu Risikomanagement, Lieferkettensicherheit und 24h/72h-BSI-Meldungen verpflichtet.', en: 'EU cybersecurity directive requiring risk management, supply-chain security, and 24h/72h reporting across 18 sectors.' } },
      { term: 'KRITIS', simpleExplanation: { de: 'Kritische Infrastrukturen (Energie, Wasser, Gesundheit, Ernährung, Finanzen, Transport, ITK), deren Ausfall dramatische Versorgungsengpässe auslösen würde.', en: 'Critical Infrastructure sectors (energy, water, health, food, finance, transport, ICT) vital to society.' } },
      { term: 'SoA (Statement of Applicability)', simpleExplanation: { de: 'Erklärung zur Anwendbarkeit in ISO 27001: Dokumentiert, welche Kontrollen aus Annex A umgesetzt werden — und begründet schriftlich, warum andere ausgeschlossen wurden.', en: 'ISO 27001 document listing which Annex A controls are implemented and justifying any exclusions.' } },
    ],
    readingSections: [
      {
        heading: { de: 'ISO/IEC 27001 vs. BSI IT-Grundschutz im direkten Vergleich', en: 'ISO/IEC 27001 vs. BSI IT-Grundschutz Compared' },
        paragraphs: [
          {
            de: 'Sowohl ISO/IEC 27001 als auch der BSI IT-Grundschutz verfolgen das Ziel, ein wirksames ISMS nach dem PDCA-Prinzip aufzubauen. Während ISO 27001 weltweit anerkannt ist und vor allem das „Was“ (Anforderungen und Kontrollziele in Annex A) festlegt, liefert das BSI mit seinem IT-Grundschutz-Kompendium sehr konkrete Bausteine und Checklisten für das „Wie“ im deutschen Behörden- und Unternehmensalltag.',
            en: 'Both ISO/IEC 27001 and BSI IT-Grundschutz build a PDCA-driven ISMS. ISO 27001 is globally recognized and focuses on "what" to achieve via risk analysis, whereas BSI IT-Grundschutz provides concrete German implementation blueprints.',
          },
        ],
        comparisonTable: {
          caption: { de: 'IHK-Vergleich: ISO/IEC 27001 vs. BSI IT-Grundschutz', en: 'IHK Comparison: ISO/IEC 27001 vs. BSI IT-Grundschutz' },
          headers: [
            { de: 'Merkmal', en: 'Criterion' },
            { de: 'ISO/IEC 27001', en: 'ISO/IEC 27001' },
            { de: 'BSI IT-Grundschutz', en: 'BSI IT-Grundschutz' },
          ],
          rows: [
            [
              { de: 'Verbreitung', en: 'Reach' },
              { de: 'Weltweiter Standard (internationale Kunden)', en: 'Global standard (international clients)' },
              { de: 'Deutschland (Behörden, KRITIS, Mittelstand)', en: 'Germany (public sector, KRITIS, SMEs)' },
            ],
            [
              { de: 'Ansatz', en: 'Approach' },
              { de: 'Individuelle Risikoanalyse + Annex A + SoA', en: 'Custom risk assessment + Annex A + SoA' },
              { de: 'Vorgefertigte Bausteine (Basis/Standard/Kern)', en: 'Pre-built modules (Basic/Standard/Core)' },
            ],
            [
              { de: 'Detailgrad', en: 'Detail Level' },
              { de: 'Abstraktere Ziele („Was“)', en: 'Higher-level objectives ("What")' },
              { de: 'Sehr konkrete Praxis-Maßnahmen („Wie“)', en: 'Very concrete operational controls ("How")' },
            ],
            [
              { de: 'Zertifizierung', en: 'Certification' },
              { de: 'ISO-27001-Zertifikat', en: 'ISO 27001 certificate' },
              { de: 'ISO 27001 auf Basis von IT-Grundschutz', en: 'ISO 27001 based on IT-Grundschutz' },
            ],
          ],
        },
      },
      {
        heading: { de: 'Die EU-NIS-2-Richtlinie: Pflichten, Fristen und Geschäftsleitungs-Haftung', en: 'EU NIS2 Directive: Obligations, Deadlines, and Governance' },
        paragraphs: [
          {
            de: 'Die NIS-2-Richtlinie hebt das Cybersicherheitsniveau in der gesamten EU massiv an und erweitert den Kreis der betroffenen Unternehmen weit über klassische KRITIS-Betreiber hinaus (z. B. Maschinenbau, Managed Service Provider, Rechenzentren, Chemie, Abfallwirtschaft). Unterschieden wird zwischen „besonders wichtigen Einrichtungen“ (Essential Entities) und „wichtigen Einrichtungen“ (Important Entities).',
            en: 'NIS2 sharply raises EU cybersecurity standards far beyond classic KRITIS operators—covering MSPs, data centers, manufacturing, and more—splitting entities into Essential and Important categories.',
          },
        ],
        bulletPoints: [
          { de: 'Dreistufige Meldepflicht ans BSI bei erheblichen Sicherheitsvorfällen: 1) Frühwarnung innerhalb von 24 Stunden, 2) Vorfallsmeldung mit Erstbewertung innerhalb von 72 Stunden, 3) Abschlussbericht innerhalb von 1 Monat.', en: 'Three-stage BSI incident reporting: 1) Early warning within 24h, 2) Initial assessment within 72h, 3) Final report within 1 month.' },
          { de: 'Mindest-Risikomanagementmaßnahmen: Risikoanalyse, Backup/BCM, Lieferkettensicherheit, Schwachstellenmanagement, MFA, Verschlüsselung und Mitarbeiterschulungen.', en: 'Mandatory risk measures: risk analysis, backup/BCM, supply-chain security, vulnerability handling, MFA, encryption, and staff training.' },
          { de: 'Chefsache: Die Geschäftsleitung muss Maßnahmen billigen, überwachen, selbst Schulungen absolvieren und haftet bei grober Pflichtverletzung!', en: 'Board accountability: Executives must approve and oversee controls, take security training, and face personal liability for negligence!' },
        ],
        formulaOrCommand: 'NIS-2 Meldeuhr:  24 h Frühwarnung  →  72 h Vorfallsbewertung  →  1 Monat Abschlussbericht   |   DSGVO Art. 33:  72 h an Aufsichtsbehörde',
      },
      {
        heading: { de: 'Rollen im ISMS: ISB vs. Datenschutzbeauftragter (DSB)', en: 'ISMS Roles: CISO/ISB vs. Data Protection Officer (DPO)' },
        paragraphs: [
          {
            de: 'Eine häufige Fangfrage der IHK Oldenburg lautet: „Sollte der IT-Administrator gleichzeitig der Informationssicherheitsbeauftragte (ISB) oder Datenschutzbeauftragte (DSB) sein?“ Die klare Antwort lautet NEIN — wegen Interessenkonflikt (Funktionstrennung)! Wer Server selbst betreibt, darf sich nicht selbst kontrollieren. Außerdem trennt man ISB (schützt alle Unternehmenswerte: CIA) und DSB (schützt personenbezogene Daten nach DSGVO).',
            en: 'A favorite IHK Oldenburg trick question asks if the sysadmin should also act as ISB or DPO. The answer is NO due to conflict of interest (segregation of duties): operators cannot audit themselves. Likewise, ISB protects all business assets (CIA), while DPO protects personal data under GDPR.',
          },
        ],
      },
      {
        heading: { de: 'Lieferkettensicherheit (Supply-Chain-Risk) und Audits', en: 'Supply-Chain Security and Audits' },
        paragraphs: [
          {
            de: 'Moderne Angriffe zielen oft auf kleine IT-Dienstleister oder Software-Zulieferer, um über vertrauenswürdige Update-Kanäle oder Fernwartungszugänge bei Großkunden einzudringen. Ein wirksames ISMS prüft daher auch Lieferanten (SLAs, ISO-Zertifikate, AVV, getrennte Admin-Zugänge mit MFA) und führt regelmäßige interne sowie externe Überwachungsaudits durch.',
            en: 'Modern attacks often target small MSPs or software vendors to pivot into enterprise clients. An effective ISMS vets suppliers (SLAs, certifications, DPAs, isolated MFA remote access) and runs regular internal and external audits.',
          },
        ],
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_nis2_clock',
        sentenceBefore: { de: 'Bei einem erheblichen Cybervorfall verlangt die NIS-2-Richtlinie eine erste Frühwarnung an das BSI bereits innerhalb von', en: 'Upon a significant cyber incident, the NIS2 Directive requires an initial early warning to the BSI within' },
        sentenceAfter: { de: 'gefolgt von einer detaillierteren Bewertung nach 72 Stunden.', en: 'followed by a detailed assessment within 72 hours.' },
        options: [
          { de: '24 Stunden', en: '24 hours' },
          { de: '14 Tagen', en: '14 days' },
          { de: '1 Monat', en: '1 month' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'NIS-2-Staffelung: 24 h Frühwarnung → 72 h Vorfallsmeldung → 1 Monat Abschlussbericht.',
          en: 'NIS2 timeline: 24h early warning → 72h incident notice → 1 month final report.',
        },
      },
    ],
    ihkDeepDive: {
      heading: { de: 'IHK Oldenburg Prüfungsfokus: ISMS & NIS-2', en: 'IHK Oldenburg Exam Focus: ISMS & NIS2' },
      points: [
        { de: 'PDCA-Zyklus immer mit konkretem IT-Beispiel je Phase füllen (z. B. Plan = Risikoanalyse, Do = MFA einführen, Check = Audit/Pentest, Act = Lücken schließen).', en: 'Always pair each PDCA step with a concrete IT example (Plan = risk analysis, Do = deploy MFA, Check = audit/pentest, Act = remediate).' },
        { de: 'Funktionstrennung betonen: Ein Systemadministrator darf nicht gleichzeitig eigener Prüfer/DSB sein (Interessenkonflikt).', en: 'Stress segregation of duties: a sysadmin cannot serve as their own auditor or DPO (conflict of interest).' },
        { de: 'DSGVO (72 h Datenschutzbehörde) und NIS-2 (24 h/72 h/1 M BSI) sauber auseinanderhalten.', en: 'Keep GDPR (72h privacy authority) and NIS2 (24h/72h/1m BSI) cleanly separated.' },
      ],
    },
    references: [
      {
        title: { de: 'Wikipedia: ISO/IEC 27001', en: 'Wikipedia: ISO/IEC 27001' },
        url: 'https://de.wikipedia.org/wiki/ISO/IEC_27001',
        source: 'Wikipedia',
        summary: { de: 'Aufbau der ISO-27001-Norm, PDCA-Zyklus, Annex A und Statement of Applicability.', en: 'Structure of ISO 27001, PDCA cycle, Annex A, and Statement of Applicability.' },
      },
      {
        title: { de: 'Wikipedia: NIS-2-Richtlinie', en: 'Wikipedia: NIS2 Directive' },
        url: 'https://de.wikipedia.org/wiki/Richtlinie_(EU)_2022/2555_(NIS-2)',
        source: 'Wikipedia',
        summary: { de: 'Anwendungsbereich, Meldefristen und Risikomanagementpflichten der EU-NIS-2-Richtlinie.', en: 'Scope, reporting timelines, and risk management obligations under EU NIS2.' },
      },
    ],
    interactiveLab: {
      type: 'attack_defense_sim',
      preset: 'ransomware',
      prompt: {
        de: 'Teste im Angriffs-Simulator, wie technische ISMS-Maßnahmen einen Ransomware-Vorfall eindämmen und die Meldepflicht-Folgen drastisch begrenzen.',
        en: 'Test in the attack simulator how technical ISMS controls contain a ransomware incident and limit breach impact.',
      },
    },
    commonMistakes: [
      {
        wrongThought: { de: '„NIS-2 betrifft nur Atomkraftwerke und Großbanken.“', en: '"NIS2 only applies to power plants and giant banks."' },
        rightUnderstanding: { de: 'Falsch! NIS-2 erfasst auch tausende mittelständische Firmen (ab ca. 50 Mitarbeitenden oder 10 Mio. € Umsatz) inkl. IT-Dienstleistern/MSPs.', en: 'Wrong! NIS2 covers thousands of mid-sized organizations (around 50+ staff or €10M turnover) including IT service providers/MSPs.' },
      },
      {
        wrongThought: { de: '„Wenn wir ISO-27001-zertifiziert sind, sind wir 100 % unhackbar.“', en: '"ISO 27001 certification guarantees we can never be hacked."' },
        rightUnderstanding: { de: 'Nein! Es gibt keine 100-%-Sicherheit — ISO 27001 belegt ein strukturiertes Risikomanagement und kontinuierliche Verbesserung (PDCA).', en: 'No! 100% security does not exist—ISO 27001 proves structured risk management and continuous PDCA improvement.' },
      },
    ],
    workedExample: {
      title: { de: 'Ransomware bei einem NIS-2-pflichtigen IT-Dienstleister: Meldeplan', en: 'Ransomware at a NIS2-Regulated MSP: Reporting Checklist' },
      steps: [
        { de: 'Stunde 0: Monitoring erkennt Verschlüsselung auf Fileserver und Datenabfluss von Kunden-E-Mails → Isolation der Hosts, Krisenstab aktivieren.', en: 'Hour 0: Monitoring spots fileserver encryption and customer email exfiltration → isolate hosts, activate crisis team.' },
        { de: 'Innerhalb von 24 h: NIS-2-Frühwarnung an das BSI (Verdacht auf rechtswidrige Handlung / grenzüberschreitende Auswirkung).', en: 'Within 24h: Submit NIS2 early warning to BSI (suspected malicious act / impact).' },
        { de: 'Innerhalb von 72 h: NIS-2-Vorfallsmeldung mit Erstbewertung ans BSI UND parallel DSGVO-Art.-33-Meldung an die Landesdatenschutzbehörde Niedersachsen (personenbezogene Kundendaten betroffen!).', en: 'Within 72h: File NIS2 initial assessment to BSI AND parallel GDPR Art. 33 breach report to the state privacy regulator (personal data affected!).' },
        { de: 'Innerhalb von 1 Monat: NIS-2-Abschlussbericht mit Ursachenanalyse (Root Cause) und neuen PDCA-Maßnahmen.', en: 'Within 1 month: File NIS2 final report with root cause analysis and updated PDCA controls.' },
      ],
      result: { de: 'Alle gesetzlichen Meldefristen (NIS-2 & DSGVO) wurden sauber parallel eingehalten und verhindern hohe Bußgelder.', en: 'All statutory deadlines (NIS2 & GDPR) met cleanly in parallel, avoiding severe regulatory fines.' },
    },
    miniChecks: [
      {
        question: { de: 'Warum darf der leitende Systemadministrator nicht gleichzeitig der Datenschutzbeauftragte (DSB) seines Unternehmens sein?', en: 'Why cannot the lead sysadmin also serve as the company’s Data Protection Officer (DPO)?' },
        options: [
          { de: 'Wegen Interessenkonflikt / fehlender Funktionstrennung (Selbstkontrolle ist unzulässig).', en: 'Due to conflict of interest / lack of segregation of duties (self-auditing is prohibited).' },
          { de: 'Weil Admins keinen Zugang zu Gesetzen haben.', en: 'Because sysadmins lack access to legal texts.' },
          { de: 'Weil der DSB zwingend ein externer Rechtsanwalt sein muss.', en: 'Because a DPO must always be an external lawyer.' },
          { de: 'Weil die DSGVO nur für Personalabteilungen gilt.', en: 'Because GDPR only applies to HR departments.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Exakt! Der Grundsatz der Funktionstrennung verbietet, dass jemand seine eigene IT-Administration unabhängig prüft.',
          en: 'Exactly! Segregation of duties prohibits someone from independently auditing their own IT administration.',
        },
      },
      {
        question: { de: 'Welche Reihenfolge beschreibt den PDCA-Zyklus in einem ISMS korrekt?', en: 'Which sequence correctly describes the PDCA cycle in an ISMS?' },
        options: [
          { de: 'Plan → Do → Check → Act', en: 'Plan → Do → Check → Act' },
          { de: 'Patch → Deploy → Copy → Archive', en: 'Patch → Deploy → Copy → Archive' },
          { de: 'Prepare → Detect → Contain → Audit', en: 'Prepare → Detect → Contain → Audit' },
          { de: 'Protect → Decrypt → Control → Access', en: 'Protect → Decrypt → Control → Access' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! Planen, Umsetzen, Überprüfen und Verbessern als fortlaufender Kreislauf.',
          en: 'Right! Plan, Do, Check, and Act as a continuous improvement loop.',
        },
      },
      {
        question: { de: 'Was dokumentiert das „Statement of Applicability“ (SoA) im Rahmen von ISO/IEC 27001?', en: 'What does the "Statement of Applicability" (SoA) document under ISO/IEC 27001?' },
        options: [
          { de: 'Welche Sicherheitskontrollen aus Anhang A angewendet werden und warum andere ausgeschlossen wurden.', en: 'Which Annex A security controls apply and why any others were excluded.' },
          { de: 'Alle IP-Adressen der Firewall-DMZ.', en: 'All IP addresses in the firewall DMZ.' },
          { de: 'Die Gehaltsliste der IT-Abteilung.', en: 'The IT department payroll.' },
          { de: 'Die Stromrechnung des Rechenzentrums.', en: 'The data center electricity bill.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Perfekt! Die SoA ist das zentrale Nachweisdokument für ISO-27001-Auditoren.',
          en: 'Perfect! The SoA is the core audit compliance record for ISO 27001.',
        },
      },
    ],
    feynmanKeywords: ['ISMS', 'ISO 27001', 'PDCA', 'BSI IT-Grundschutz', 'NIS-2', 'KRITIS', 'Funktionstrennung'],
    nextAction: { label: { de: 'Im IT-Sicherheits-Quiz vertiefen', en: 'Deepen in IT Security Quiz' }, targetView: 'game-rapid-quiz' },
  },
];
