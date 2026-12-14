import type { SimpleExplanationPack } from './simpleExplainTypes';

export const SIMPLE_EXPLAIN_STAGE_2_PART_B: Record<string, SimpleExplanationPack> = {
  les_s2_sql_practice: {
    simpleStory: [
      {
        de: 'Stell dir eine gigantische Schulbibliothek mit Millionen von Karteikarten vor – und einen superschnellen Bibliothekar, der perfekt Englisch versteht. Statt selbst tausende Schubladen durchzuwühlen, rufst du ihm einfach einen klaren Satz zu: „SELECT titel FROM buecher WHERE thema = \'Dinos\' ORDER BY jahr DESC!“ – das ist SQL!',
        en: 'Imagine a giant library with millions of cards and a lightning-fast librarian. Instead of searching drawers yourself, you just ask in clear English: "SELECT title FROM books WHERE topic = \'Dinos\' ORDER BY year DESC!"—that is SQL!',
      },
      {
        de: 'Wenn die Infos auf ZWEI Schubladen verteilt sind (z. B. Kunden und Bestellungen), legt der Bibliothekar sie über ihre gemeinsame Kunden-Nummer sauber nebeneinander – das heißt JOIN! Mit INNER JOIN zeigt er nur Kunden, die schon bestellt haben; mit LEFT JOIN zeigt er ALLE Kunden, auch die ohne Bestellung (da steht rechts dann einfach „NULL“ = leer/unbekannt).',
        en: 'When facts sit in TWO drawers (Customers and Orders), a JOIN matches them by Customer ID! INNER JOIN shows only matching pairs; LEFT JOIN keeps ALL customers even if they never ordered (showing NULL = empty/unknown).',
      },
      {
        de: 'Und bei wichtigen Aktionen wie einer Geld-Überweisung (erst Geld abziehen, dann drüben dazuzählen) nutzt SQL eine „Transaktion“ (ACID): Entweder klappen BEIDE Schritte perfekt (COMMIT), oder es wird alles wie per Zeitmaschine rückgängig gemacht (ROLLBACK), damit niemals Geld im Nichts verschwindet!',
        en: 'And for critical actions like bank transfers, SQL Transactions (ACID) guarantee all-or-nothing: either BOTH steps succeed (COMMIT) or everything rewinds safely (ROLLBACK)!',
      },
    ],
    howItWorksSteps: [
      { de: 'SELECT sagt WAS du sehen willst, FROM aus WELCHER Tabelle, WHERE filtert einzelne Zeilen heraus.', en: 'SELECT picks columns, FROM picks the table, WHERE filters rows.' },
      { de: 'JOIN verknüpft Tabellen über Primär- und Fremdschlüssel (INNER = nur Treffer, LEFT = alle von links!).', en: 'JOIN combines tables via PK/FK (INNER = matches only, LEFT = keep all left rows!).' },
      { de: 'GROUP BY bildet Stapel (z. B. pro Abteilung), und HAVING filtert fertige Stapel-Ergebnisse (COUNT, SUM).', en: 'GROUP BY creates groups, and HAVING filters aggregated group totals.' },
      { de: 'Auf leere Felder prüfst du IMMER mit „IS NULL“ (niemals „= NULL“!) – und ACID schützt Überweisungen.', en: 'Always check missing values with "IS NULL" (never "= NULL"!), and trust ACID for safe writes.' },
    ],
    ahaMoment: {
      de: 'SQL ist deine Wunsch-Bestellung an den Daten-Bibliothekar: WHERE filtert Zeilen, JOIN legt Tabellen zusammen, GROUP BY stapelt und ACID verhindert halbe Sachen!',
      en: 'SQL is asking a super-fast librarian: WHERE filters rows, JOIN links drawers, GROUP BY stacks totals, and ACID prevents half-finished updates!',
    },
  },

  les_m6_dns_email_security: {
    simpleStory: [
      {
        de: 'Stell dir eine normale Papier-Postkarte vor: JEDER Scherzkeks kann hinten als Absender einfach „Bundeskanzler“ oder „Deine Bank“ draufschreiben und sie in den Briefkasten werfen! Genau so unsicher war E-Mail ganz am Anfang erfunden worden – deshalb bekommen Menschen ständig gefälschte Phishing-Mails!',
        en: 'On a paper postcard, ANY prankster can write "From: Your Bank" on the back! Early email worked the exact same way—which is why phishing emails are everywhere!',
      },
      {
        de: 'Um E-Mail-Betrüger sofort zu entlarven, stellen Firmen heute drei schlaue Sicherheits-Zettel ins öffentliche DNS-Telefonbuch: (1) SPF ist eine Gästeliste: „Nur diese echten Postwagen (IP-Adressen) dürfen in unserem Namen Briefe bringen!“ (2) DKIM ist ein fälschungssicheres Wachssiegel auf dem Brief: Verändert unterwegs jemand ein Wort, zerbricht das Siegel!',
        en: 'To catch email fakers, companies post three security notes in DNS: (1) SPF lists which mail trucks (IPs) are authorized to deliver for them, and (2) DKIM puts a tamper-proof wax seal on every letter!',
      },
      {
        de: 'Und (3) DMARC ist die klare Anweisung an das Postamt des Empfängers: „Wenn weder der Postwagen (SPF) noch das Wachssiegel (DKIM) zur sichtbaren Absender-Adresse passt – wirf den falschen Brief sofort in den Müll (reject) und sag uns Bescheid!“ Und DNSSEC klebt genau so ein Echtheits-Siegel auch auf das Telefonbuch selbst!',
        en: 'And (3) DMARC tells the receiving post office: "If neither SPF nor DKIM matches the visible sender, throw the fake letter straight in the trash (reject)!" DNSSEC adds the same authenticity seal to the phonebook itself!',
      },
    ],
    howItWorksSteps: [
      { de: 'DNS-Einträge: A/AAAA = IP-Adresse, MX = welcher Mailserver Briefe annimmt, TXT = Platz für Sicherheits-Regeln.', en: 'DNS records: A/AAAA = IP address, MX = mail server, TXT = security policy notes.' },
      { de: 'SPF prüft: Kam die Mail wirklich von einem erlaubten Absender-Server?', en: 'SPF checks: did this email come from an authorized server IP?' },
      { de: 'DKIM prüft per kryptografischer Signatur: Wurde der Text unterwegs nicht heimlich verändert?', en: 'DKIM checks via digital signature: was the message left untouched?' },
      { de: 'DMARC verknüpft beides mit dem sichtbaren „Von:“-Feld und sagt, was bei Betrug passiert (none / quarantine / reject).', en: 'DMARC aligns both with the visible From header and sets the rule (none / quarantine / reject).' },
    ],
    ahaMoment: {
      de: 'SPF = erlaubte Postwagen, DKIM = fälschungssicheres Wachssiegel, DMARC = „Fälschungen ab in den Müll!“',
      en: 'SPF = approved mail trucks, DKIM = tamper-proof wax seal, DMARC = "trash any fakes!"',
    },
  },

  les_exp_routing_nat_arp: {
    simpleStory: [
      {
        de: 'Stell dir vor, du fährst mit dem Zug von München nach Hamburg. Auf deiner Fahrkarte stehen Start (München) und Ziel (Hamburg) – diese beiden Städte (IP-Adressen) bleiben auf der ganzen Reise IMMER gleich! Aber unterwegs musst du an Bahnhöfen umsteigen: Von Gleis 4 zu Gleis 9 (MAC-Adressen) ändert sich an jedem Bahnhof (Router)!',
        en: 'Imagine taking a train from Munich to Hamburg. Your ticket’s Start and End cities (IP addresses) stay the same all trip—while platform-to-platform hops (MAC addresses) change at every station (Router)!',
      },
      {
        de: 'Wie weiß ein Router an einer großen Kreuzung, welche Ausfahrt die richtige ist? Er schaut auf sein großes Wegweiser-Schild (Routing-Tabelle). Stehen dort zwei passende Schilder – einmal grob „Richtung Norden“ (/8) und einmal ganz genau „Hauptstraße 5“ (/24) – folgt er IMMER dem genaueren Schild (Longest Prefix Match)!',
        en: 'At a big intersection, a router checks its signposts (Routing Table). If one sign says "North" (/8) and another says "Main Street" (/24), it ALWAYS picks the more specific sign (Longest Prefix Match)!',
      },
      {
        de: 'Und für den allerletzten Meter auf der eigenen Straße ruft dein Computer kurz per ARP in die Runde: „Hallo Nachbarn, wer hat hier die IP 192.168.1.1? Sag mir bitte deine echte Geräte-Nummer (MAC)!“ Schon weiß er genau, wohin das Paket muss!',
        en: 'For the final step on its own street, your PC shouts via ARP: "Hey neighbors, who owns 192.168.1.1? Tell me your hardware MAC!"',
      },
    ],
    howItWorksSteps: [
      { de: 'Routing-Tabelle entscheidet den nächsten Schritt – der genaueste Eintrag (/24 vor /16 vor /0) gewinnt immer!', en: 'Routing table picks the next hop—most specific prefix (/24 before /16 before /0) always wins!' },
      { de: 'Zwischen Routern bleiben Start- und Ziel-IP gleich (ohne NAT), aber MAC-Adressen wechseln an jedem Hop!', en: 'Across routers, IPs stay constant (without NAT) while L2 MAC addresses rewrite at every hop!' },
      { de: 'ARP übersetzt im lokalen Netz eine IP-Adresse in die zugehörige MAC-Adresse.', en: 'ARP resolves a local IP address into its hardware MAC address.' },
      { de: 'SNAT/PAT lässt viele interne Geräte über 1 öffentliche IP raus; DNAT leitet von außen auf einen DMZ-Server.', en: 'SNAT/PAT shares 1 public IP outbound; DNAT forwards inbound ports to a DMZ server.' },
    ],
    ahaMoment: {
      de: 'IP ist deine Fern-Fahrkarte (bleibt gleich), MAC ist der Bahnsteig (wechselt bei jedem Router), und auf Schildern gewinnt immer die genaueste Angabe!',
      en: 'IP is your long-distance ticket, MAC is the local platform changing at every router, and the most specific signpost always wins!',
    },
  },

  les_exp_wireshark_analysis: {
    simpleStory: [
      {
        de: 'Stell dir vor, Datenpakete rasen wie unsichtbare kleine Rennautos durch dein Netzwerkkabel – Millionen Stück in jeder Minute! Wenn plötzlich eine Webseite nicht mehr lädt, kannst du ja nicht einfach ins Kabel hineinschauen. Genau dafür gibt es Wireshark: Es ist eine gigantische Zeitlupen-Lupe für dein Netzwerk!',
        en: 'Data packets zoom like invisible race cars through your cable—millions per minute! Wireshark is a giant slow-motion magnifying glass that lets you inspect every single car!',
      },
      {
        de: 'Mit Wireshark frierst du den Verkehr ein und kannst jedes einzelne Auto aufklappen: Von wem kommt es? Wo will es hin? Hat der Server geantwortet oder hat er die Tür zugeschlagen (TCP RST)? Oder musste dasselbe Auto fünfmal neu losfahren, weil unterwegs ein Kabel wackelt (TCP Retransmission)?',
        en: 'You can freeze traffic and open any packet: Who sent it? Did the server slam the door (TCP RST)? Or did the same car resend five times because of a bad cable (Retransmission)?',
      },
      {
        de: 'Weil auf einer Autobahn viel zu viele Autos auf einmal fahren, setzt du dir in Wireshark eine schlaue Filter-Brille (Display-Filter) auf: „Zeig mir bitte NUR noch DNS-Autos oder NUR noch rote Fehler-Autos!“ Und schon siehst du den echten Fehler glasklar vor dir!',
        en: 'Because highways are busy, Display Filters act like magic glasses: "Show me ONLY DNS cars or ONLY red error cars!" Suddenly the root cause jumps right off the screen!',
      },
    ],
    howItWorksSteps: [
      { de: 'Capture-Filter filtern VOR dem Aufzeichnen (spart Speicher); Display-Filter filtern flexibel in der Anzeige.', en: 'Capture filters trim BEFORE saving; Display filters slice flexibly during viewing.' },
      { de: 'Schau auf 3 Bereiche: Paketliste (oben), alle OSI-Umschläge aufgeklappt (Mitte) und echte Bytes (unten).', en: 'Read 3 panes: packet list (top), OSI layers expanded (middle), raw bytes (bottom).' },
      { de: 'Schwarze/rote Zeilen („Retransmission“, „RST“, „DNS NXDOMAIN“) zeigen dir sofort, wo es klemmt!', en: 'Red/black alerts (Retransmission, RST, DNS NXDOMAIN) pinpoint problems instantly!' },
      { de: 'Auf Linux-Servern ohne Bildschirm schneidest du mit „tcpdump -w test.pcap“ mit und öffnest die Datei in Wireshark.', en: 'On headless Linux servers, capture with tcpdump -w file.pcap and analyze in Wireshark.' },
    ],
    ahaMoment: {
      de: 'Wireshark ist deine Röntgen-Lupe fürs Netzwerkkabel – mit dem richtigen Filter findest du unsichtbare Fehler in Sekunden!',
      en: 'Wireshark is an X-ray microscope for your network cable—with the right filter, invisible bugs become obvious in seconds!',
    },
  },

  les_exp_voip_sip_poe: {
    simpleStory: [
      {
        de: 'Früher brauchte jedes Büro-Telefon eine eigene alte Telefonleitung und ein eigenes Stromkabel. Heute telefoniert man direkt über das normale Netzwerkkabel (VoIP)! Und dabei teilen sich zwei Team-Partner die Arbeit: Partner 1 heißt SIP – er ist der freundliche Anklopfer („Klingeling, magst du sprechen?“ → „Ja!“ → am Ende „Tschüss!“). Partner 2 heißt RTP – er trägt danach deine echte Stimme in winzigen Echtzeit-Päckchen hin und her!',
        en: 'Modern office phones run right over network cables (VoIP) using two partners: SIP rings the bell and starts/ends the call, while RTP carries your live voice in tiny real-time packets!',
      },
      {
        de: 'Wenn im selben Kabel gerade jemand riesige Filme herunterlädt, könnten deine Sprach-Päckchen im Stau steckenbleiben – dann klingt dein Gespräch abgehackt wie ein Roboter! Deshalb bekommen Sprach-Päckchen per QoS (Quality of Service) ein Blaulicht aufs Dach: Alle anderen Daten müssen kurz Platz machen, damit Sprache immer flüssig durchrauscht!',
        en: 'If someone downloads giant files at the same time, voice packets could get stuck and sound robotic! So QoS puts a flashing ambulance siren on voice packets so they skip every traffic jam!',
      },
      {
        de: 'Und woher bekommt das Telefon an der Wand oder der WLAN-Sender an der Decke seinen Strom, wenn da gar keine Steckdose ist? Durch PoE (Power over Ethernet)! Der Switch schickt Daten UND Strom ganz sicher gleichzeitig durch dasselbe Netzwerkkabel!',
        en: 'And how does a ceiling Wi-Fi AP get power with no wall outlet nearby? Through PoE (Power over Ethernet)—the switch safely sends BOTH data and electricity down the very same network cable!',
      },
    ],
    howItWorksSteps: [
      { de: 'SIP (Port 5060/5061) klingelt an, handelt den Sprach-Codec aus und legt wieder auf.', en: 'SIP (5060/5061) dials, negotiates voice codecs, and hangs up.' },
      { de: 'RTP über UDP überträgt die echte Stimme (ohne Warten auf verlorene Pakete – Latenz < 150 ms, Jitter < 30 ms!).', en: 'RTP over UDP streams live audio (latency < 150 ms, jitter < 30 ms).' },
      { de: 'QoS (DSCP EF) gibt VoIP im eigenen Voice-VLAN Vorfahrt vor Downloads.', en: 'QoS (DSCP EF) gives VoIP priority over bulk downloads in its own Voice VLAN.' },
      { de: 'PoE (802.3af 15 W / at 30 W / bt 60–90 W) liefert Strom übers Patchkabel – aber Gesamtbudget des Switches beachten!', en: 'PoE (af/at/bt) powers devices over copper—always check the switch’s total wattage budget!' },
    ],
    ahaMoment: {
      de: 'SIP klingelt an, RTP trägt die Stimme mit Blaulicht (QoS), und PoE liefert den Strom gleich mit durchs Netzwerkkabel!',
      en: 'SIP rings the bell, RTP streams voice with a priority siren (QoS), and PoE sends power down the very same cable!',
    },
  },

  les_exp_san_ups_datacenter: {
    simpleStory: [
      {
        de: 'Stell dir ein riesiges Rechenzentrum wie eine moderne Großstadt für Computer vor! Wo lagern hunderte Server ihre gigantischen Datenberge? Entweder auf einem NAS (wie einem gemeinsamen Aktenschrank im Flur – alle holen fertige Dateien) oder in einem SAN (wie einer blitzschnellen Hochgeschwindigkeits-Speicherbank über Glasfaser, die jeder Server wie seine eigene eingebaute Super-Festplatte sieht!).',
        en: 'Where do hundreds of data-center servers store huge mountains of data? Either on a NAS (a shared hallway file cabinet) or a SAN (an ultra-fast fiber storage vault that each server treats like its own internal super-disk)!',
      },
      {
        de: 'Was passiert aber, wenn plötzlich draußen ein Blitz einschlägt und in der ganzen Stadt der Strom ausfällt? Wenn 100 Server mitten beim Schreiben schlagartig ausgehen, sind Datenbanken kaputt! Deshalb steht vor den Servern eine riesige Super-Powerbank: die USV (Unterbrechungsfreie Stromversorgung)! Die beste Klasse (Online / VFI) schaltet mit genau 0 Millisekunden Verzögerung – der Server merkt den Stromausfall nicht einmal!',
        en: 'What if lightning knocks out city power? Sudden shutdowns corrupt databases! A giant super-powerbank called a UPS catches the outage—top-tier Online (VFI) models switch in 0 milliseconds so servers never even blink!',
      },
      {
        de: 'Und wenn ein Server mal komplett abstürzt und das Betriebssystem eingefroren ist, hat jeder Profi-Server noch eine geheime Hintertür (IPMI / iLO / iDRAC): einen kleinen Extra-Mini-Computer auf dem Mainboard, über den du aus der Ferne sogar auf den „Einschalt-Knopf“ drücken kannst!',
        en: 'And if a server freezes solid, a tiny secret helper chip on the motherboard (IPMI / iLO / iDRAC) lets admins remotely view the screen and press the power button from miles away!',
      },
    ],
    howItWorksSteps: [
      { de: 'NAS = dateibasiert (SMB/NFS) wie ein gemeinsamer Ordner; SAN = blockbasiert (iSCSI/FC) wie lokale Hochleistungs-Platten.', en: 'NAS = file-level shares (SMB/NFS); SAN = block-level disks (iSCSI/Fibre Channel).' },
      { de: 'MPIO nutzt zwei getrennte Kabel zum SAN: Fällt ein Weg aus, läuft alles ohne Unterbrechung weiter!', en: 'MPIO runs dual storage paths so a broken cable never interrupts data access.' },
      { de: 'USV-Klassen: VFD (einfach, 4–10 ms) → VI (Spannungs-Ausgleich, 2–4 ms) → VFI (Online-Profi, 0 ms!).', en: 'UPS classes: VFD (basic) → VI (line-interactive) → VFI (0 ms online double-conversion!).' },
      { de: 'IPMI / iLO / iDRAC erlaubt Fern-Neustart & BIOS-Zugriff – gehört aber unbedingt in ein eigenes geschütztes Management-VLAN!', en: 'IPMI/iLO/iDRAC gives remote power/BIOS control—always lock it inside an isolated Management VLAN!' },
    ],
    ahaMoment: {
      de: 'NAS teilt Dateien, SAN liefert rasend schnelle Roh-Platten, die USV ist die rettende Server-Powerbank, und iLO/IPMI ist der Fern-Einschaltknopf!',
      en: 'NAS shares files, SAN delivers raw high-speed disks, UPS is the lifesaving server battery, and iLO/IPMI is the remote power button!',
    },
  },

  les_exp_bash_scripting: {
    simpleStory: [
      {
        de: 'Stell dir vor, du musst jeden Morgen genau die gleichen 10 Linux-Befehle tippen: Alte Dateien prüfen, Backup packen, freien Speicher testen, Bericht schreiben. Nach einer Woche ist das todlangweilig – und irgendwann vertippst du dich! Deshalb schreibst du alle 10 Befehle einmal ordentlich untereinander auf eine kleine Aufgabenliste (Textdatei mit „.sh“) – das ist ein Bash-Skript!',
        en: 'Typing the exact same 10 Linux commands every morning gets boring—and mistakes happen! Write them once into a neat checklist file (".sh") and let Linux run all 10 automatically—that is a Bash Script!',
      },
      {
        de: 'Ganz oben in Zeile 1 klebst du ein Schild („#!/usr/bin/env bash“ – der Shebang), damit Linux weiß, wer die Liste vorlesen soll. Und in Zeile 2 schreibst du die magische Sicherheitsbremse „set -euo pipefail“: Wenn irgendein Schritt schiefgeht oder ein Name leer ist, stoppt das Skript sofort, statt blind weiterzumachen und Schaden anzurichten!',
        en: 'Line 1 gets a label ("#!/usr/bin/env bash"), and Line 2 adds the safety brake ("set -euo pipefail") so the script stops immediately if anything goes wrong instead of causing damage!',
      },
      {
        de: 'Mit Variablen ($NAME), Wenn-Dann-Prüfungen (if) und Schleifen (for) übernimmt dein Skript in 2 Sekunden die Arbeit von 2 Stunden – jeden Tag pünktlich und fehlerfrei!',
        en: 'With variables ($NAME), if-checks, and for-loops, your script finishes 2 hours of work in 2 seconds—every single day!',
      },
    ],
    howItWorksSteps: [
      { de: 'Zeile 1: #!/usr/bin/env bash (Shebang), Zeile 2: set -euo pipefail (Sicherheitsbremse!).', en: 'Line 1: #!/usr/bin/env bash; Line 2: set -euo pipefail (strict safety brake).' },
      { de: 'Variablen immer in doppelte Anführungszeichen ("$DATEI"), damit Leerzeichen im Namen nichts kaputtmachen!', en: 'Always wrap variables in double quotes ("$FILE") so spaces never break paths!' },
      { de: 'Mit chmod +x mein_skript.sh machst du die Aufgabenliste ausführbar und startest sie mit ./mein_skript.sh.', en: 'Make it executable with chmod +x script.sh and run via ./script.sh.' },
      { de: 'Mit „bash -x mein_skript.sh“ schaust du deinem Skript Schritt für Schritt in Zeitlupe über die Schulter.', en: 'Run "bash -x script.sh" to watch every single step execute in slow motion for debugging.' },
    ],
    ahaMoment: {
      de: 'Ein Bash-Skript ist deine automatische Befehls-Checkliste: Einmal sauber mit Sicherheitsbremse geschrieben, spart es dir hunderte Stunden Tipparbeit!',
      en: 'A Bash script is your automated command checklist—write it safely once and save hundreds of hours!',
    },
  },

  les_exp_windows_enterprise: {
    simpleStory: [
      {
        de: 'Stell dir vor, deine Firma wächst riesig und hat jetzt 5 Standorte und 2.000 Windows-Laptops! Du kannst nicht mehr jedes Windows per USB-Stick von Hand installieren und nicht zu jedem Schreibtisch rennen, um Updates einzuspielen. Im großen Enterprise-Betrieb laufen vier geniale Maschinen Hand in Hand:',
        en: 'When a company grows to 5 offices and 2,000 laptops, installing Windows from USB sticks by hand is impossible! Four smart enterprise engines work together instead:',
      },
      {
        de: 'Maschine 1 (WDS / Windows Autopilot + Intune): Ein fabrikneuer Laptop wird direkt an den Mitarbeiter geschickt – er meldet sich mit seiner Firmen-Mail an, und schwupps richten sich alle Programme, WLAN und Sicherheit vollautomatisch ein! Maschine 2 (WSUS / Update-Ringe): Neue Windows-Updates werden erst bei 10 Test-PCs geprüft, bevor alle 2.000 sie bekommen – so stürzt nie die ganze Firma auf einmal ab!',
        en: 'Engine 1 (WDS / Autopilot + Intune): brand-new laptops auto-configure apps, Wi-Fi, and security the moment an employee signs in! Engine 2 (WSUS / Update Rings): test updates on 10 pilot PCs before rolling out to all 2,000!',
      },
      {
        de: 'Und im Active Directory sorgen die 5 speziellen Chef-Ämter (FSMO-Rollen – z. B. der oberste Zeitgeber PDC-Emulator) dafür, dass sich mehrere Domain Controller niemals ins Gehege kommen!',
        en: 'And inside Active Directory, 5 special referee roles (FSMO—including the master timekeeper PDC Emulator) make sure multiple Domain Controllers never step on each other’s toes!',
      },
    ],
    howItWorksSteps: [
      { de: '5 FSMO-Rollen: 2 für den ganzen Forest (Schema, Domain Naming) + 3 pro Domäne (PDC, RID, Infrastructure).', en: '5 FSMO roles: 2 per Forest (Schema, Domain Naming) + 3 per Domain (PDC, RID, Infrastructure).' },
      { de: 'WDS verteilt Windows per Netzwerkboot (PXE) im Büro; Autopilot + Intune über die Cloud bis ins Homeoffice.', en: 'WDS images PCs over LAN via PXE; Autopilot + Intune provisions zero-touch over the cloud.' },
      { de: 'WSUS / Update-Ringe testen Sicherheits-Patches geordnet in Ringen (Test → Pilot → Alle).', en: 'WSUS / Update Rings roll out security patches safely in waves (Test → Pilot → All).' },
      { de: 'Admin-Tiering: Domänen-Admins melden sich NIEMALS auf normalen Büro-PCs an (Schutz vor Passwort-Diebstahl!).', en: 'Admin Tiering: Domain Admins NEVER log onto everyday workstations (blocks credential theft!).' },
    ],
    ahaMoment: {
      de: 'Enterprise-Windows heißt Automatisierung im Großformat: Autopilot richtet PCs aus der Ferne ein, Update-Ringe testen Patches erst klein, und FSMO hält Ordnung im AD!',
      en: 'Enterprise Windows automates at scale: Autopilot sets up PCs remotely, Update Rings test patches first, and FSMO keeps AD orderly!',
    },
  },

  les_exp_attacks_defense: {
    simpleStory: [
      {
        de: 'Wie brechen Computer-Einbrecher eigentlich ein? Meistens gar nicht wie in Hollywood-Filmen mit grünen Zahlen, sondern durch ganz alltägliche Tricks! Trick 1 (Phishing): Ein Dieb verkleidet sich als Briefträger und bittet dich freundlich um dein Passwort. Trick 2 (SQL-Injection): Auf einem Formular-Zettel schreibst du statt deinem Namen heimlich einen Befehl für den Datenbank-Roboter hinein – und der dumme Roboter führt ihn einfach aus!',
        en: 'Real hackers rarely look like Hollywood movies—they use clever everyday tricks! Phishing pretends to be someone you trust asking for your password. SQL Injection sneaks a secret command into a login box that a careless database obeys!',
      },
      {
        de: 'Trick 3 (XSS): Ein Schlingel schmuggelt kleinen Programmcode in einen Kommentar auf einer Webseite, der dann im Browser anderer Besucher ausgeführt wird. Trick 4 (Ransomware): Ein Erpresser-Programm schleicht sich rein, verschließt alle deine Dateien mit einem fremden Schloss und verlangt Geld für den Schlüssel!',
        en: 'XSS hides sneaky code inside a webpage comment that runs in other visitors’ browsers. Ransomware sneaks in, locks all your files with a kidnapper’s padlock, and demands money!',
      },
      {
        de: 'Die beste Verteidigung ist wie eine Zwiebel mit vielen Schichten (Defense-in-Depth): Zwei-Faktor-Anmeldung (MFA) stoppt geklaute Passwörter, Prepared Statements stoppen SQL-Injection, Updates schließen offene Fenster, und ein unveränderliches Offline-Backup macht selbst Ransomware machtlos!',
        en: 'The best defense is an onion with many layers (Defense-in-Depth): MFA stops stolen passwords, Prepared Statements stop SQLi, patches close broken windows, and offline backups defeat ransomware!',
      },
    ],
    howItWorksSteps: [
      { de: 'Gegen SQL-Injection: Prepared Statements trennen Befehl und Benutzereingabe strikt voneinander!', en: 'Stop SQLi: Prepared Statements strictly separate SQL code from user input!' },
      { de: 'Gegen XSS: Niemals fremde Texte ungeschützt als HTML ausgeben (immer maskieren + HttpOnly-Cookies!).', en: 'Stop XSS: Always escape untrusted output and set HttpOnly cookies!' },
      { de: 'Gegen ARP-Spoofing im LAN: Switch-Schutz (DAI + DHCP Snooping) und durchgehende TLS-Verschlüsselung.', en: 'Stop LAN ARP Spoofing: enable Switch DAI + DHCP Snooping and use TLS everywhere.' },
      { de: 'Bei einem echten Angriff: Befallenen PC sofort vom Netz trennen (nicht ausschalten!), Offline-Backup prüfen & sauber neu aufbauen!', en: 'During a breach: unplug from network immediately (don’t power off!), verify backups, rebuild clean!' },
    ],
    ahaMoment: {
      de: 'Sicherheit ist wie eine Zwiebel: MFA, Updates, saubere Eingabeprüfung und ein Offline-Backup sorgen dafür, dass ein einzelner Trick nie reicht!',
      en: 'Security is like an onion: MFA, patches, clean input handling, and offline backups ensure no single trick ever wins!',
    },
  },

  les_web_php_backend: {
    simpleStory: [
      {
        de: 'Stell dir ein gemütliches Restaurant vor! Du sitzt als Gast im Speisesaal (das ist dein Browser mit HTML, CSS und JavaScript). Du siehst die Speisekarte und dein fertiges Essen – aber du siehst NICHT die geheime Küche hinter der Schwingtür! In dieser geschützten Küche auf dem Server arbeitet PHP!',
        en: 'Picture a restaurant! You sit in the dining room (your browser with HTML/CSS/JS) enjoying your meal, while behind closed doors sits the secret kitchen on the server—that kitchen is PHP!',
      },
      {
        de: 'Wenn du im Browser ein Formular abschickst (deine Bestellung), nimmt PHP sie in der Küche entgegen, prüft heimlich in der Datenbank nach, ob dein Passwort stimmt, kocht daraus genau deine persönliche HTML-Antwort und schickt nur das fertige Gericht an deinen Tisch zurück. Dein geheimer PHP-Code und deine Datenbank-Passwörter verlassen niemals die Küche!',
        en: 'When you submit a form (your order), PHP checks your credentials safely against the database in the kitchen and sends back only the finished HTML dish—secret server code and database passwords never leave the kitchen!',
      },
      {
        de: 'Damit der Kellner dich nach 2 Minuten noch wiedererkennt (weil HTTP eigentlich sofort alles vergisst), gibt PHP dir eine geheime Garderoben-Marke (Session-Cookie). Und für sichere Küchen-Hygiene nutzt PHP immer PDO Prepared Statements gegen SQL-Injection und password_hash() für Passwörter!',
        en: 'Since HTTP is forgetful, PHP hands you a secret coat-check ticket (Session cookie) to remember you—and uses PDO Prepared Statements and password_hash() to keep the kitchen spotless and safe!',
      },
    ],
    howItWorksSteps: [
      { de: 'PHP läuft nur auf dem Server – der Browser sieht niemals PHP-Quelltext, sondern nur fertiges HTML/JSON.', en: 'PHP runs strictly server-side—browsers only ever receive finished HTML or JSON.' },
      { de: 'GET schickt Infos sichtbar in der URL (?seite=2); POST schickt Daten (wie Logins) verdeckt im Paket-Bauch.', en: 'GET passes params in the URL; POST sends sensitive payloads inside the request body.' },
      { de: 'Sessions merken sich eingeloggte Nutzer serverseitig über eine sichere Zufalls-ID im Cookie.', en: 'Sessions keep users logged in server-side via a secure random session cookie.' },
      { de: 'Immer PDO Prepared Statements (gegen SQLi), password_hash() (für Passwörter) & htmlspecialchars() (gegen XSS)!', en: 'Always use PDO Prepared Statements, password_hash(), and htmlspecialchars()!' },
    ],
    ahaMoment: {
      de: 'PHP ist die geschützte Restaurant-Küche auf dem Server: Der Gast (Browser) bekommt das fertige Gericht, sieht aber niemals die geheimen Rezepte!',
      en: 'PHP is the protected server kitchen: guests (browsers) receive the finished dish without ever seeing the secret recipes!',
    },
  },

  les_prog_java_oop: {
    simpleStory: [
      {
        de: 'Stell dir vor, du erfindest ein großes Auto-Rennspiel mit 200 Autos! Statt jedes einzelne Auto komplett neu zu programmieren, zeichnest du ZUERST einen einzigen Bauplan (eine „Klasse“ namens Auto): Jedes Auto hat eine Farbe, eine Geschwindigkeit und kann hupen() und bremsen(). Aus diesem EINEN Bauplan stempelst du dann blitzschnell 200 echte Autos (die „Objekte“) – ein rotes, ein blaues, ein schnelles!',
        en: 'Building a racing game with 200 cars? Instead of coding 200 cars from scratch, draw ONE blueprint (a Class called Car) with color, speed, and honk()/brake()—then stamp out 200 real cars (Objects) from that single blueprint!',
      },
      {
        de: 'Und jetzt kommen die drei coolen Superkräfte der Objektorientierung (OOP): (1) Kapselung = der Motor steckt sicher unter einer verschlossenen Motorhaube (private) – niemand kann einfach eine negative Geschwindigkeit (-500 km/h) reinfummeln, sondern nur sauber über das Gaspedal (public Methode)!',
        en: 'OOP adds three superpowers: (1) Encapsulation puts the engine under a locked hood (private) so nobody sets speed to −500 km/h except through safe pedal controls (public methods)!',
      },
      {
        de: '(2) Vererbung = willst du zusätzlich ein Feuerwehrauto bauen, kopierst du nicht den ganzen Bauplan, sondern sagst einfach „Feuerwehrauto erbt von Auto (extends)“ und ergänzt nur noch Blaulicht & Leiter! (3) Polymorphie = du rufst bei allen Fahrzeugen einfach „losfahren()“ – und das Auto brummt, das Fahrrad klingelt, das Flugzeug hebt ab!',
        en: '(2) Inheritance lets FireTruck inherit everything from Car (extends) and just add a siren! (3) Polymorphism lets you call go() on any vehicle and each behaves in its own way!',
      },
    ],
    howItWorksSteps: [
      { de: 'Klasse = der Bauplan (Keks-Ausstecher); Objekt = das echte Ding daraus (der fertige Keks mit „new“).', en: 'Class = cookie cutter (blueprint); Object = real cookie created with "new".' },
      { de: 'Kapselung: Daten „private“ schützen und nur über geprüfte Methoden (Getter/Setter) verändern.', en: 'Encapsulation keeps data private and validates changes through public methods.' },
      { de: 'Vererbung (extends) spart Doppelcode; Interfaces legen gemeinsame Fähigkeiten-Verträge fest.', en: 'Inheritance (extends) reuses base code; Interfaces define shared capability contracts.' },
      { de: 'Achtung in Java: Texte (Strings) IMMER mit „.equals()“ vergleichen, niemals mit „==“!', en: 'Java rule: always compare Strings with ".equals()", never "=="!' },
    ],
    ahaMoment: {
      de: 'Eine Klasse ist der Keks-Ausstecher, Objekte sind die fertigen Kekse – und Kapselung, Vererbung und Polymorphie machen riesigen Code super ordentlich!',
      en: 'A Class is the cookie cutter, Objects are the cookies—and encapsulation, inheritance, and polymorphism keep huge programs tidy!',
    },
  },

  les_db_sql_advanced: {
    simpleStory: [
      {
        de: 'Stell dir vor, du hast ein riesiges 1.000-Seiten-Lexikon vor dir und suchst das Wort „Pinguin“. Ohne Stichwortverzeichnis müsstest du bei Seite 1 anfangen und jede einzelne Seite durchblättern – das dauert ewig! Mit dem alphabetischen Stichwortverzeichnis ganz hinten (einem Datenbank-INDEX!) schlägst du direkt bei „P“ auf und bist in 2 Sekunden auf Seite 714!',
        en: 'Searching for "Penguin" in a 1,000-page encyclopedia page-by-page takes forever! Flip to the alphabetical Index in the back (a Database INDEX!) and you jump straight to page 714 in 2 seconds!',
      },
      {
        de: 'Genau so beschleunigen B-Tree-Indizes riesige Datenbanken mit Millionen Zeilen um das Tausendfache! Aber ein kleiner Haken: Wenn du neue Seiten ins Buch einfügst, muss das Stichwortverzeichnis mitgeschrieben werden – deshalb legt man Indizes nur auf Spalten an, nach denen auch wirklich oft gesucht wird.',
        en: 'B-Tree indexes make million-row queries 1,000× faster—just don’t index every single column, because updating indexes takes a little extra work when writing new rows!',
      },
      {
        de: 'Und was ist eine „View“? Wie ein spezielles Sichtfenster auf eine Tabelle: Der Praktikant schaut durch die View und sieht Name und Abteilung aller Mitarbeiter – aber die geheimen Gehalts-Spalten bleiben hinter einer blickdichten Wand komplett verborgen!',
        en: 'And a View? Like a custom window over a table: interns see names and departments cleanly, while secret salary columns stay hidden behind a solid wall!',
      },
    ],
    howItWorksSteps: [
      { de: 'DDL baut Tabellen (CREATE/ALTER/DROP); DML ändert Zeilen (INSERT/UPDATE/DELETE); DQL fragt ab (SELECT).', en: 'DDL builds structure (CREATE/ALTER/DROP); DML edits rows; DQL queries data.' },
      { de: 'Indizes sind das Stichwortverzeichnis für blitzschnelles Suchen (prüfbar mit EXPLAIN!).', en: 'Indexes work like a book index for instant lookups (verify with EXPLAIN!).' },
      { de: 'Views speichern fertige SELECT-Abfragen als sicheres Sichtfenster ohne sensible Spalten.', en: 'Views save reusable queries as safe read windows hiding sensitive columns.' },
      { de: 'CTEs („WITH ... AS“) zerlegen komplizierte Monster-Abfragen in ordentliche, lesbare Zwischenschritte.', en: 'CTEs ("WITH ... AS") break giant queries into neat, readable steps.' },
    ],
    ahaMoment: {
      de: 'Ein Index ist das Stichwortverzeichnis für Turbopower beim Suchen – und eine View ist ein maßgeschneidertes Sicherheits-Fenster auf deine Daten!',
      en: 'An Index is a turbo-fast book index for searches, and a View is a custom security window over your tables!',
    },
  },
};
