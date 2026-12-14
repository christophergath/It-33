import type { SimpleExplanationPack } from './simpleExplainTypes';

export const SIMPLE_EXPLAIN_STAGE_2_PART_A: Record<string, SimpleExplanationPack> = {
  les_m1_vlsm_ipv6: {
    simpleStory: [
      {
        de: 'Stell dir eine riesige runde Pizza mit genau 256 Stückchen vor! Jetzt kommen drei verschiedene Gruppen vorbei: Die große Fußballmannschaft braucht 100 Stückchen, die kleine Tanzgruppe braucht 25 Stückchen, und zwei beste Freunde brauchen nur 2 Stückchen. Wenn du die Pizza stur in vier gleich große Viertel schneidest, verschwendest du bei den zwei Freunden 62 Stückchen!',
        en: 'Picture a giant 256-slice pizza! Three groups arrive: a big soccer team needing 100 slices, a dance club needing 25 slices, and two friends needing just 2 slices. Cutting four equal quarters would waste 62 slices on the two friends!',
      },
      {
        de: 'Genau deshalb gibt es Subnetting und VLSM: Du schneidest eine große Netz-Pizza schlau in genau passende Stücke (immer in Zweier-Schritten: 128, 64, 32, 16, 8, 4)! Und die goldene Pizza-Regel lautet: Schneide IMMER zuerst das größte Stück für die größte Gruppe ab – dann passen alle kleineren Stücke lückenlos daneben!',
        en: 'That is Subnetting & VLSM! You slice your IP pizza cleanly in power-of-two sizes (128, 64, 32, 16, 8, 4)—always cutting the BIGGEST slice first so smaller pieces fit neatly beside it with zero gaps!',
      },
      {
        de: 'Und warum darfst du aus jedem Pizza-Stück immer 2 Adressen NICHT an Computer vergeben? Weil die allererste Nummer das Namensschild auf dem Karton ist (Netz-ID) und die allerletzte Nummer das Megafon für „Hallo an ALLE in diesem Karton!“ (Broadcast)!',
        en: 'Why can you never give 2 addresses in each slice to PCs? Because the very first number is the box label (Network ID) and the very last is the megaphone to shout to EVERYONE in that box (Broadcast)!',
      },
    ],
    howItWorksSteps: [
      { de: 'Sortiere alle benötigten Netze zuerst von GROSS nach KLEIN (größte Gruppe zuerst!).', en: 'Always sort needed subnets from LARGEST to SMALLEST first.' },
      { de: 'Suche die kleinste Zweierpotenz (4, 8, 16, 32, 64, 128), die mindestens „Hosts + 2“ Platz hat.', en: 'Pick the smallest power of two (4, 8, 16, 32, 64, 128) holding at least Hosts + 2.' },
      { de: 'Erste Adresse = Netz-ID (Name des Netzes), letzte Adresse = Broadcast (Rundruf), alles dazwischen = echte PCs!', en: 'First address = Network ID, last = Broadcast, everything in between = usable hosts!' },
      { de: 'Das nächste Subnetz startet direkt eins nach dem alten Broadcast – ganz ohne Lücken!', en: 'The next subnet starts immediately after the previous Broadcast with no overlap!' },
    ],
    ahaMoment: {
      de: 'VLSM ist faires Pizza-Schneiden in Zweiergrößen (128, 64, 32 …): Immer das größte Stück zuerst, minus 2 für Karton-Schild und Megafon!',
      en: 'VLSM is smart pizza-slicing in powers of two (128, 64, 32…): biggest slice first, minus 2 for box label and megaphone!',
    },
  },

  les_s2_ipv6_mastery: {
    simpleStory: [
      {
        de: 'Früher gab es nur IPv4-Adressen – ungefähr 4 Milliarden Stück. Klingt riesig, oder? Aber heute leben über 8 Milliarden Menschen auf der Erde, und jeder hat Handy, Laptop, Spielkonsole, Fernseher und smarte Lampen! Die alten IPv4-Hausnummern sind schlicht und einfach ausgegangen – wie ein Telefonbuch ohne freie Seiten!',
        en: 'Old IPv4 only had ~4 billion addresses. With 8 billion people owning phones, laptops, TVs, and smart bulbs, we simply ran out of house numbers!',
      },
      {
        de: 'Also haben die Internet-Erfinder IPv6 gebaut: Hausnummern, die so gigantisch groß sind (128 Bit lang mit Buchstaben 0–9 und a–f), dass man jedem einzelnen Sandkorn an allen Stränden der ganzen Erde Milliarden eigene Adressen geben könnte! Nie wieder Adress-Mangel!',
        en: 'So engineers invented IPv6 (128-bit hex addresses)—so huge that every single grain of sand on Earth could have billions of its own addresses!',
      },
      {
        de: 'Weil so lange Adressen wie „2001:0db8:0000:0000:0000:0000:0000:0001“ furchtbar lang zu tippen sind, gibt es zwei lustige Abkürzungs-Tricks: (1) Führende Nullen vorne in jedem Block darfst du wegradieren („0001“ → „1“), und (2) die längste Reihe aus lauter Null-Blöcken darfst du EINMAL durch einen doppelten Doppelpunkt „::“ ersetzen → „2001:db8::1“! Und das Beste: Über SLAAC denkt sich jedes Gerät seine eigene Adresse im Netz sogar fast ganz allein aus!',
        en: 'Since full IPv6 addresses are long, two neat shortcuts apply: erase leading zeros in any block ("0001" → "1"), and squeeze the longest run of zero-blocks ONCE into "::" ("2001:db8::1")! Plus via SLAAC, devices can even configure themselves automatically!',
      },
    ],
    howItWorksSteps: [
      { de: 'IPv6 besteht aus 8 Blöcken à 4 Hex-Zeichen (= 128 Bit) – immer kleingeschrieben.', en: 'IPv6 has 8 blocks of 4 hex digits (= 128 bits), written in lowercase.' },
      { de: 'Kürzungsregel 1: Führende Nullen je Block streichen (0db8 → db8, 0000 → 0).', en: 'Rule 1: Drop leading zeros inside each block (0db8 → db8, 0000 → 0).' },
      { de: 'Kürzungsregel 2: Die längste Nullblock-Kette genau EINMAL zu „::“ zusammenziehen (niemals zweimal „::“!).', en: 'Rule 2: Collapse the longest chain of zero-blocks ONCE to "::" (never twice!).' },
      { de: 'Wichtige Anfänge merken: 2000::/3 = Internet, fd00::/8 = privat, fe80::/10 = lokal am Kabel, ::1 = Ich selbst!', en: 'Key prefixes: 2000::/3 = Internet, fd00::/8 = private, fe80::/10 = link-local, ::1 = localhost!' },
    ],
    ahaMoment: {
      de: 'IPv6 ist das unendlich große neue Adressbuch der Erde – und mit „Nullen weg + einmal ::“ wird selbst ein Monster-Code winzig kurz!',
      en: 'IPv6 is Earth’s endless new address book—drop leading zeros and use "::" once to make any address super short!',
    },
  },

  les_s2_vlan_routing_wlan: {
    simpleStory: [
      {
        de: 'Stell dir eine große Sporthalle (einen Switch) vor, in der gleichzeitig drei Gruppen spielen: die Buchhaltung, die Gäste und die Telefone. Wenn alle einfach durcheinander rufen, hören die Gäste die geheimen Zahlen der Buchhaltung mit! Aber drei verschiedene Sporthallen zu bauen wäre viel zu teuer.',
        en: 'Imagine one big gym (a Switch) where Accounting, Guests, and VoIP Phones all sit together. Without walls, Guests overhear Accounting’s secrets—yet buying three separate buildings is too expensive!',
      },
      {
        de: 'Die geniale Lösung heißt VLAN! Du ziehst unsichtbare, schalldichte Glaswände mitten durch den Switch: Port 1–8 bekommen ein rotes Bändchen (VLAN 10 Büro), Port 9–16 ein grünes Bändchen (VLAN 20 Gast). Wenn Daten über ein einziges Kabel zum nächsten Switch laufen (Trunk), klebt der Switch kurz ein kleines farbiges Etikett (802.1Q-Tag) auf jedes Paket, damit drüben jeder sofort weiß, in welches Zimmer es gehört!',
        en: 'VLANs draw invisible soundproof walls right inside the switch! Ports get colored wristbands (VLAN 10 Office, VLAN 20 Guest). When crossing a shared Trunk cable between switches, each packet gets a tiny colored sticker (802.1Q tag) so the other switch knows which room it belongs to!',
      },
      {
        de: 'Und was passiert, wenn jemand zwei Switches aus Versehen im Kreis doppelt verkabelt? Dann kreisen Pakete für immer wie in einem endlosen Kreisverkehr, bis das ganze Netz explodiert! Deshalb passt der Verkehrspolizist STP (Spanning Tree) auf: Er sperrt eine Straße im Kreis als Notfall-Ersatz – und öffnet sie erst, wenn die Hauptstraße kaputtgeht!',
        en: 'If two switches are wired in a circle, packets spin forever in an endless traffic jam! Traffic cop STP (Spanning Tree) blocks one loop road as a spare—and instantly opens it if the main cable breaks!',
      },
    ],
    howItWorksSteps: [
      { de: 'VLANs teilen einen physischen Switch logisch in getrennte, sichere Räume (z. B. Büro, Gast, VoIP).', en: 'VLANs logically split one physical switch into separate secure rooms (Office, Guest, VoIP).' },
      { de: 'Access-Port = ein einzelnes Endgerät ohne Etikett; Trunk-Port = transportiert viele VLANs mit bunten 802.1Q-Tags.', en: 'Access port = one untagged device; Trunk port = carries multiple VLANs using 802.1Q tags.' },
      { de: 'Zwischen zwei verschiedenen VLANs darf nur ein Router (Layer 3) mit klaren Firewall-Regeln vermitteln.', en: 'Only a Layer-3 Router (with rules) can pass traffic between different VLANs.' },
      { de: 'Spanning Tree (RSTP) verhindert Endlos-Schleifen; Enterprise-WLAN (WPA3-Enterprise) prüft jeden Nutzer einzeln!', en: 'RSTP blocks switch loops; Enterprise Wi-Fi (WPA3-Enterprise) checks every user individually!' },
    ],
    ahaMoment: {
      de: 'VLANs ziehen unsichtbare Sicherheitswände durch einen Switch, Trunks kleben bunte Etiketten auf Pakete, und STP stoppt endlose Kabel-Kreisverkehre!',
      en: 'VLANs put invisible security walls inside switches, Trunks stick color tags on frames, and STP stops endless cable loops!',
    },
  },

  les_s2_windows_server_ad: {
    simpleStory: [
      {
        de: 'Stell dir eine riesige Schule mit 1.000 Schülern und 300 Computern vor. Stell dir das Chaos vor, wenn der Hausmeister auf JEDEM der 300 Computer einzeln 1.000 Benutzernamen und Passwörter anlegen müsste – und jedes Mal, wenn jemand sein Passwort vergisst, durch 300 Räume rennen müsste!',
        en: 'Picture a huge school with 1,000 students and 300 PCs. Imagine typing 1,000 logins onto every single computer by hand!',
      },
      {
        de: 'Genau deshalb gibt es Active Directory (AD) auf dem Windows Server! Es ist das EINE große, zentrale Sekretariat der ganzen Firma (Domain Controller). Jeder Schüler steht nur EINMAL dort im großen Buch, ordentlich sortiert in Schubladen nach Klassen (Organisationseinheiten / OUs). Egal an welchen Computer in der Schule du dich setzt – der PC fragt kurz im Sekretariat nach, und schon bist du drin!',
        en: 'Active Directory (AD) is the ONE central front office (Domain Controller) for the entire company! Every user is stored once, neatly sorted into class drawers (OUs), so you can sign in on ANY PC!',
      },
      {
        de: 'Und damit dein geheimes Passwort beim Anmelden niemals quer durchs Kabel fliegt, gibt es den Türsteher „Kerberos“: Du zeigst dich einmal am Eingang aus und bekommst ein fälschungssicheres Festival-Armbändchen (TGT-Ticket). Mit diesem Bändchen darfst du den ganzen Tag zu Druckern und Dateiservern gehen, ohne dein Passwort noch einmal zu verraten!',
        en: 'To avoid sending your secret password across the wire repeatedly, bouncer "Kerberos" checks you once at the gate and gives you a tamper-proof festival wristband (TGT ticket) that unlocks printers and file servers all day!',
      },
    ],
    howItWorksSteps: [
      { de: 'Domain Controller (DC) = das zentrale Sekretariat mit allen Konten, Gruppen und Computern.', en: 'Domain Controller = central directory holding all accounts, groups, and computers.' },
      { de: 'OUs (Organisationseinheiten) = ordentliche Schubladen (z. B. Buchhaltung, IT, Verkauf) für Übersicht & Regeln.', en: 'OUs = tidy drawers organizing departments for policies and delegation.' },
      { de: 'AGDLP = saubere Ordnung: Mensch (A) → Abteilungs-Gruppe (G) → Ordner-Gruppe (DL) → Recht am Ordner (P).', en: 'AGDLP = neat nesting: Account → Global Group → Domain Local Group → Permission.' },
      { de: 'Kerberos gibt dir beim Login ein zeitbegrenztes Ticket (deshalb müssen alle Uhren im Netz synchron gehen!).', en: 'Kerberos issues time-stamped tickets at login (which is why all clocks must stay synced!).' },
    ],
    ahaMoment: {
      de: 'Active Directory ist das zentrale Sekretariat für tausend PCs – und Kerberos gibt dir ein sicheres Festival-Bändchen statt dein Passwort herumzuschreien!',
      en: 'Active Directory is one central directory for a thousand PCs, and Kerberos hands you a secure wristband instead of shouting your password!',
    },
  },

  les_s2_gpo_ntfs_dfs: {
    simpleStory: [
      {
        de: 'Stell dir vor, der Schulleiter möchte, dass ab heute auf allen 500 Schulcomputern dasselbe Hintergrundbild erscheint, USB-Sticks gesperrt sind und der Bildschirm nach 5 Minuten automatisch ausgeht. Mit Gruppenrichtlinien (GPOs) schreibt er diese Hausregeln EINMAL auf einen Zettel und hängt ihn an die passende Schublade (OU) – schwupps, alle 500 Computer halten sich automatisch daran!',
        en: 'Imagine setting the wallpaper, blocking USB sticks, and locking screens after 5 minutes on 500 PCs at once! With Group Policy (GPO), you write house rules ONCE on a drawer (OU) and every PC obeys automatically!',
      },
      {
        de: 'Wenn zwei Hausregeln sich widersprechen (z. B. die ganze Schule erlaubt Spiele, aber dein Klassenlehrer verbietet sie in deiner Klasse), gewinnt die Regel, die näher an dir dran ist (LSDOU: Lokal → Standort → Domäne → OU). Nur wenn der Schulleiter den roten Stempel „ERZWUNGEN“ draufdrückt, schlägt seine Regel alles!',
        en: 'If two rules conflict, the closer rule wins (Local → Site → Domain → OU)—unless the principal stamps a parent rule "ENFORCED"!',
      },
      {
        de: 'Und bei gemeinsamen Ordnern im Netzwerk gibt es zwei Türen hintereinander: Zuerst das große Gartentor (Freigaberecht) und dahinter die echte Zimmertür (NTFS-Recht). Wenn das Gartentor nur „Reinschauen“ erlaubt, kommst du nicht zum Schreiben durch – es gewinnt IMMER die strengere Tür! Und mit DFS bekommt jeder Ordner eine schöne, dauerhafte Adresse (\\\\firma\\Daten), selbst wenn der Server dahinter mal ausgetauscht wird!',
        en: 'Shared network folders have TWO doors in a row: the garden gate (Share permission) and the bedroom door (NTFS permission)—the STRICTER door always wins! And DFS gives shares one friendly permanent path even if servers move!',
      },
    ],
    howItWorksSteps: [
      { de: 'GPOs verteilen Hausregeln automatisch in der Reihenfolge L → S → D → OU (näher gewinnt; „Erzwungen“ schlägt alles!).', en: 'GPOs apply in L → S → D → OU order (closest wins; Enforced overrides everything).' },
      { de: 'NTFS + Freigabe = zwei Schlösser hintereinander → es gilt immer das strengere der beiden Rechte!', en: 'NTFS + Share = two locks in series → the more restrictive one always wins!' },
      { de: 'Profi-Trick: Gartentor (Freigabe) auf „Ändern“ lassen und die echte Feinsteuerung sauber über NTFS regeln.', en: 'Pro tip: set Share to Change for authenticated users and control fine details via NTFS.' },
      { de: 'DFS zeigt Nutzern ein ordentliches virtuelles Verzeichnis statt komplizierter Servernamen.', en: 'DFS presents one clean virtual path hiding physical server names.' },
    ],
    ahaMoment: {
      de: 'GPOs sind zentrale Hausregeln (LSDOU), bei Freigabe + NTFS gewinnt immer die strengere Tür, und DFS versteckt Server-Umzüge hinter einem schönen Namen!',
      en: 'GPOs push central house rules (LSDOU), Share + NTFS always enforces the stricter lock, and DFS keeps folder paths stable!',
    },
  },

  les_s2_linux_server_admin: {
    simpleStory: [
      {
        de: 'Ein Linux-Server steht meistens weit weg im Rechenzentrum ohne Monitor und Maus. Wie steuerst du ihn sicher aus der Ferne? Durch einen geheimen, gepanzerten Tunnel namens SSH! Und statt einem langweiligen Passwort, das Diebe erraten könnten, nutzt du einen echten digitalen Hausschlüssel (SSH-Key): Das Schloss (Public Key) klebt auf dem Server, der echte Schlüssel (Private Key) bleibt sicher nur auf deinem Laptop!',
        en: 'A Linux server sits far away in a data center with no monitor. You connect through an armored tunnel called SSH—using a real digital key instead of a guessable password: the lock (Public Key) sits on the server while your Private Key stays safely on your laptop!',
      },
      {
        de: 'Auf dem Server selbst sorgt der Ober-Dirigent „systemd“ dafür, dass Webseite, Datenbank und Backup beim Einschalten in der richtigen Reihenfolge starten – und neu anlaufen, falls mal was abstürzt. Und dein treuer Wecker „Cron“ führt jede Nacht um 02:00 Uhr ganz von selbst deine Datensicherung aus, während du schläfst!',
        en: 'Inside the server, conductor "systemd" starts web, database, and background services in order and restarts them if they crash—while alarm clock "Cron" runs your backups every night at 2 AM while you sleep!',
      },
      {
        de: 'Und was, wenn deine Festplatte plötzlich voll wird? Mit LVM (wie elastischen Gummi-Kisten für Speicherplatz) steckst du einfach eine neue Platte dazu und machst den Ordner im laufenden Betrieb größer – ganz ohne den Server auszuschalten!',
        en: 'Running out of disk space? LVM works like stretchy storage bins—add a new drive and grow your partition live without even rebooting!',
      },
    ],
    howItWorksSteps: [
      { de: 'SSH mit Schlüsselpaar (Ed25519) ersetzt unsichere Passwörter und schließt direkten Root-Login ab.', en: 'SSH Ed25519 keys replace guessable passwords and disable direct root login.' },
      { de: 'systemd (systemctl / journalctl) startet, stoppt, prüft und protokolliert alle Server-Dienste.', en: 'systemd (systemctl / journalctl) starts, restarts, and logs every service.' },
      { de: 'Cron (crontab -e) startet Wartung und Backups vollautomatisch nach Uhrzeit & Wochentag.', en: 'Cron runs scheduled maintenance and backups automatically on the clock.' },
      { de: 'LVM macht Festplatten flexibel erweiterbar, und die Firewall (ufw/nftables) lässt nur nötige Ports rein.', en: 'LVM makes storage expandable online, and ufw/nftables locks down unused ports.' },
    ],
    ahaMoment: {
      de: 'SSH ist dein sicherer Fernwartungs-Schlüssel, systemd der Dirigent, Cron der Nacht-Wecker und LVM der dehnbare Speicher-Koffer!',
      en: 'SSH is your armored key, systemd is the conductor, Cron is the night alarm clock, and LVM is stretchy storage!',
    },
  },

  les_m4_virtualization_containers: {
    simpleStory: [
      {
        de: 'Stell dir vor, eine Firma kauft 10 riesige, teure Häuser (physische Server), aber in jedem Haus wohnt nur eine einzige winzige Aufgabe – in einem der Druckdienst, im nächsten die Zeiterfassung. Alle 10 Häuser verbrauchen riesig Strom, obwohl sie zu 90 % leer stehen! Wie verschwenderisch!',
        en: 'Imagine buying 10 huge houses (physical servers) just to put one tiny task in each—90% empty and wasting mountains of electricity!',
      },
      {
        de: 'Mit Virtualisierung baust du stattdessen EIN großes, starkes Apartmenthaus (einen Server mit Typ-1-Hypervisor wie Proxmox oder VMware) und richtest darin 10 komplette, getrennte Wohnungen ein – die Virtuellen Maschinen (VMs)! Jede VM denkt, sie wäre ein eigener Computer mit eigenem Betriebssystem (sogar Windows und Linux friedlich nebeneinander!).',
        en: 'Virtualization builds ONE strong apartment building (a bare-metal Hypervisor) holding 10 independent Virtual Machines—each thinking it has its own hardware and OS!',
      },
      {
        de: 'Und was sind dann Docker-Container? Stell dir vor, du brauchst gar keine ganze Wohnung mit eigener Küche und eigenem Bad – sondern nur blitzschnelle, vorgepackte Lunchboxen, die sich dieselbe große Hausküche (den Linux-Kernel) teilen! Eine VM startet in 30 Sekunden wie ein ganzer PC; ein Container ploppt in einer halben Sekunde auf, läuft überall gleich – und Kubernetes ist der Ober-Kapitän, der hunderte Container-Boxen auf einem ganzen Schiff steuert!',
        en: 'And Docker Containers? Instead of building a whole kitchen and bathroom per app, containers are lightweight lunchboxes sharing the host’s Linux kitchen! VMs boot in 30 seconds; containers pop open in half a second—and Kubernetes captains hundreds of them!',
      },
    ],
    howItWorksSteps: [
      { de: 'Hypervisor (Typ 1 direkt auf Blech) teilt CPU, RAM und Speicher sicher auf viele Virtuelle Maschinen (VMs) auf.', en: 'Type-1 Hypervisors divide physical CPU, RAM, and disk cleanly among many VMs.' },
      { de: 'HA-Cluster (mind. 3 Hosts): Fällt ein Server aus, starten die VMs automatisch auf dem Nachbar-Server weiter!', en: 'HA Cluster (≥ 3 hosts): if one server dies, VMs automatically restart on a healthy neighbor!' },
      { de: 'Container (Docker) teilen sich den Host-Kernel → winzig, blitzschnell, perfekt für moderne Apps (Daten in Volumes!).', en: 'Containers share the host Linux kernel—tiny, instant, portable (always store persistent data in Volumes!).' },
      { de: 'Kubernetes (K8s) startet abgestürzte Container selbstständig neu und verteilt Last automatisch.', en: 'Kubernetes auto-heals crashed containers and scales traffic automatically.' },
    ],
    ahaMoment: {
      de: 'VMs sind getrennte Komplett-Wohnungen in einem großen Server-Haus – Container sind blitzschnelle Lunchboxen, die sich dieselbe Küche teilen!',
      en: 'VMs are full separate apartments in one server building; Containers are lightning-fast lunchboxes sharing the same kitchen!',
    },
  },

  les_s2_cloud_iac_rest: {
    simpleStory: [
      {
        de: 'Stell dir vor, du willst heute Abend Pizza essen. Du hast vier Möglichkeiten: (1) On-Premises = du baust dir einen eigenen Steinofen im Garten, kaufst Mehl und backst alles selbst. (2) IaaS (Cloud-Server) = du mietest eine fertige Küche mit Ofen, bringst aber Teig & Belag selbst mit. (3) PaaS = der Pizzateig und Ofen sind fertig vorbereitet, du legst nur noch deinen Lieblingsbelag (deinen Code) drauf. (4) SaaS (z. B. Microsoft 365 / Gmail) = du gehst ins Restaurant, setzt dich hin und isst sofort los!',
        en: 'Want pizza tonight? On-Premises = build your own brick oven and make dough from scratch. IaaS = rent a kitchen and bring your ingredients. PaaS = dough and oven are ready, just add your toppings (code). SaaS = walk into a restaurant and eat right away!',
      },
      {
        de: 'Genau so funktioniert Cloud Computing: Statt teure Server jahrelang im Keller zu pflegen, mietest du Rechenkraft genau so viel, wie du heute brauchst – wie Strom aus der Steckdose! Aber Achtung: Für DEINE Daten, Passwörter und den Datenschutz bleibst immer DU verantwortlich!',
        en: 'Cloud Computing lets you rent computing like electricity from a wall outlet—scaling up or down anytime! Just remember: YOU always stay responsible for your own data, accounts, and privacy!',
      },
      {
        de: 'Und wie bauen Profis 50 Cloud-Server ohne Klick-Marathon? Mit „Infrastructure as Code“ (Terraform / Ansible): Du schreibst den Bauplan einfach als Textdatei auf – ein Knopfdruck baut alles exakt identisch auf! Und über REST-APIs reden Programme per einfachem HTTP (GET = holen, POST = neu anlegen, DELETE = löschen) blitzschnell miteinander.',
        en: 'Pros skip manual clicking using Infrastructure as Code (Terraform/Ansible text blueprints), and apps talk to each other smoothly through REST APIs (GET = read, POST = create, DELETE = remove)!',
      },
    ],
    howItWorksSteps: [
      { de: 'IaaS = virtuelle Hardware mieten; PaaS = fertige Plattform für Apps; SaaS = fertiges Programm direkt im Browser.', en: 'IaaS = rent virtual hardware; PaaS = rent app platform; SaaS = use ready-made software.' },
      { de: 'Shared Responsibility: Der Cloud-Anbieter schützt das Rechenzentrum, DU schützt deine Daten & Zugänge!', en: 'Shared Responsibility: provider secures the building, YOU secure your data and logins!' },
      { de: 'IaC (Ansible/Terraform) baut Server per Text-Bauplan beliebig oft fehlerfrei und identisch (idempotent) auf.', en: 'IaC builds repeatable, identical servers from versioned text blueprints.' },
      { de: 'REST-APIs tauschen JSON über HTTP aus: GET (lesen), POST (erstellen), PUT/PATCH (ändern), DELETE (löschen).', en: 'REST APIs exchange JSON over HTTP verbs: GET, POST, PUT/PATCH, DELETE.' },
    ],
    ahaMoment: {
      de: 'Cloud ist wie Pizza-Essen (selbst backen vs. Restaurant: IaaS/PaaS/SaaS) – und mit IaC baut sich dein ganzes Rechenzentrum auf Knopfdruck aus einem Rezept!',
      en: 'Cloud is pizza choices (IaaS/PaaS/SaaS), and IaC builds your whole data center automatically from one recipe!',
    },
  },

  les_m5_raid_backup: {
    simpleStory: [
      {
        de: 'Stell dir vor, du hast ein super wichtiges Schulheft. Wenn du nur EIN Exemplar hast und dein Hund darauf kaut, ist alles verloren! Also schreibst du beim Schreiben mit zwei Stiften gleichzeitig in ZWEI Hefte (RAID 1 / Spiegelung): Geht ein Heft kaputt, hast du sofort noch das zweite und kannst ohne Pause weiterarbeiten!',
        en: 'Imagine writing in TWO notebooks at once with twin pens (RAID 1 Mirroring): if your dog chews one notebook, you keep working instantly with the second!',
      },
      {
        de: 'Noch cleverer ist der Mathe-Zaubertrick RAID 5 (ab 3 Platten): Stell dir 3 Freunde vor, die Zahlen halten – Freund A hat die 4, Freund B hat die 6, und Freund C merkt sich einfach die Summe 10 (Parität). Fällt Freund B plötzlich krank aus, rechnen A und C sofort „10 minus 4 = 6!“ und wissen die fehlende Zahl exakt wieder! Bei RAID 6 gibt es sogar zwei Sicherheits-Freunde (2 Platten dürfen gleichzeitig ausfallen!).',
        en: 'Even cleverer is RAID 5 math: Friend A holds 4, Friend B holds 6, and Friend C holds the sum 10 (Parity). If Friend B gets sick, A and C subtract 10 − 4 = 6 and rebuild the missing data! RAID 6 survives TWO failed disks at once!',
      },
      {
        de: 'ABER RIESEN-ACHTUNG: RAID ersetzt NIEMALS ein Backup! Wenn du aus Versehen eine Seite ausradierst oder ein böser Erpresser-Virus (Ransomware) dein Heft zuklebt, radiert RAID das sofort in BEIDEN Heften gleichzeitig aus! Ein echtes Backup liegt nach der 3-2-1-Regel sicher getrennt an einem anderen Ort (und mindestens eine Kopie offline/unveränderbar)!',
        en: 'HUGE WARNING: RAID is NEVER a backup! If you accidentally erase a page or ransomware locks your files, RAID copies that disaster to every disk instantly! Real backups follow the 3-2-1 rule with an offline copy stored safely elsewhere!',
      },
    ],
    howItWorksSteps: [
      { de: 'RAID 0 = super schnell, aber 0 Schutz (1 Platte tot = alles weg!).', en: 'RAID 0 = fast striping, zero protection (1 dead disk = total loss!).' },
      { de: 'RAID 1 = 1:1 Spiegelung (50 % Platz); RAID 5 = 1 Platte Ausfallschutz; RAID 6 = 2 Platten Ausfallschutz; RAID 10 = schnell + sicher.', en: 'RAID 1 = mirror; RAID 5 = 1-disk tolerance; RAID 6 = 2-disk tolerance; RAID 10 = fast + mirrored.' },
      { de: 'Backup-Arten: Voll (alles), Inkrementell (nur seit gestern – schnell, aber lange Kette), Differenziell (seit letzter Voll – immer nur 2 Teile!).', en: 'Backups: Full (everything), Incremental (since last backup), Differential (since last Full—only 2 sets to restore!).' },
      { de: '3-2-1-1-0-Regel: 3 Kopien, 2 Medien, 1 außer Haus, 1 offline/unveränderlich, 0 Fehler beim Restore-Test!', en: '3-2-1-1-0 rule: 3 copies, 2 media, 1 offsite, 1 offline/immutable, 0 errors when tested!' },
    ],
    ahaMoment: {
      de: 'RAID sorgt dafür, dass der Server bei kaputter Festplatte weiterläuft – aber NUR ein getrenntes Offline-Backup rettet dich vor Löschen und Ransomware!',
      en: 'RAID keeps servers running when hardware breaks, but ONLY an offline backup saves you from deletion and ransomware!',
    },
  },

  les_m6_firewall_dmz: {
    simpleStory: [
      {
        de: 'Stell dir ein mittelalterliches Schloss mit Schatzkammer vor! Draußen vor der Mauer liegt die weite, unsichere Welt (das Internet). Am Burgtor steht ein sehr strenger Ritter mit einer Gästeliste – das ist die Firewall! Er prüft seine Liste immer von oben nach unten (erste passende Regel gewinnt!). Wer NICHT ausdrücklich auf der Liste steht, bleibt draußen („Alles verboten, außer ausdrücklich erlaubt!“).',
        en: 'Picture a castle with a treasure vault! Outside is the wild internet. At the gate stands a strict knight with a guest list—the Firewall! He checks top to bottom (first match wins), and anyone NOT explicitly invited stays out!',
      },
      {
        de: 'Jetzt möchtest du aber auch fremden Besuchern einen kleinen Souvenir-Laden zeigen (deinen öffentlichen Webserver). Lässt du fremde Touristen dafür mitten in deine geheime Schatzkammer (dein Firmen-LAN)? Auf keinen Fall! Du baust einen eigenen, doppelt abgesicherten Vorhof zwischen äußerem und innerem Burgtor – die DMZ (Demilitarisierte Zone)! Selbst wenn im Souvenir-Laden ein Einbrecher auftaucht, kommt er nicht durch das innere Tor zur Schatzkammer!',
        en: 'If visitors need to see your public shop (web server), you never let strangers inside the treasure vault (internal LAN)! You put the shop in a walled courtyard between outer and inner gates—the DMZ! Even if a burglar breaks into the shop, the inner gate keeps the vault safe!',
      },
      {
        de: 'Und wie kommen Mitarbeiter aus dem Homeoffice sicher ins Schloss? Durch einen unsichtbaren, verschlüsselten Geheimgang unter der Erde – das VPN (IPsec oder WireGuard)! Und Zero Trust bedeutet: Selbst drinnen im Schloss zeigt jeder vor jeder einzelnen Tür noch einmal kurz seinen Ausweis!',
        en: 'Remote workers enter through an invisible encrypted underground tunnel called a VPN—and Zero Trust means checking badges at every room door even inside the castle!',
      },
    ],
    howItWorksSteps: [
      { de: 'Firewall-Regeln laufen von oben nach unten (First-Match); ganz unten steht unsichtbar „DENY ALL“.', en: 'Firewall rules run top-to-bottom (First-Match) ending with hidden "DENY ALL".' },
      { de: 'Zweistufige DMZ trennt Internet ↔ DMZ (Web/Mail) ↔ internes LAN mit zwei Firewalls sauber ab.', en: 'A dual-firewall DMZ isolates public servers cleanly between Internet and internal LAN.' },
      { de: 'VPN (WireGuard / IPsec) baut einen verschlüsselten Tunnel durch das unsichere Internet.', en: 'VPN (WireGuard/IPsec) builds an encrypted tunnel across untrusted networks.' },
      { de: 'Zero Trust vertraut niemandem blind – jeder Zugriff wird per Identität, MFA und Gerätezustand geprüft.', en: 'Zero Trust never trusts blindly—every request verifies identity, MFA, and device health.' },
    ],
    ahaMoment: {
      de: 'Firewall = strenger Ritter am Tor, DMZ = gesicherter Vorhof für öffentliche Server, VPN = geheimer Tunnel, Zero Trust = Ausweis an jeder Tür!',
      en: 'Firewall = strict gatekeeper, DMZ = walled courtyard for public servers, VPN = secret tunnel, Zero Trust = check ID at every door!',
    },
  },

  les_m6_crypto_pki: {
    simpleStory: [
      {
        de: 'Stell dir vor, du willst deiner Freundin eine geheime Nachricht quer durchs Klassenzimmer schicken, ohne dass der neugierige Sitznachbar sie lesen kann. Bei der „symmetrischen Verschlüsselung“ (wie AES) habt ihr beide genau denselben Schlüssel für eine Schatztruhe – das geht blitzschnell, aber wie bekommst du den Schlüssel zu ihr, ohne dass der Nachbar ihn abkopiert?',
        en: 'To pass a secret note across class safely, Symmetric encryption (AES) uses one shared treasure-chest key—blazing fast, but how do you share that key without spies copying it?',
      },
      {
        de: 'Hier kommt der genialste Zaubertrick der Informatik: „Asymmetrische Verschlüsselung“ mit ZWEI verschiedenen Schlüsseln! Stell dir ein besonderes Vorhängeschloss (Public Key) vor, das du offen an alle verschenkst: JEDER kann eine Kiste damit zuschnappen lassen – aber NUR DU hast den winzigen geheimen Schlüssel (Private Key), um es wieder aufzuschließen!',
        en: 'Asymmetric cryptography solves this with TWO keys: you give everyone an open padlock (Public Key) so anyone can snap a box shut for you—but ONLY your secret Private Key can unlock it!',
      },
      {
        de: 'Im echten Internet (HTTPS/TLS) kombiniert man beide Tricks (hybrid): Mit dem schlauen Schloss tauscht man blitzschnell ein geheimes Einmal-Passwort aus, und danach rauschen alle Daten turboschnell mit AES durch die Leitung! Und eine PKI (Zertifikat) ist wie der offizielle Reisepass-Stempel vom Bürgeramt, der bestätigt: „Dieses Schloss gehört wirklich deiner Bank und keinem Betrüger!“',
        en: 'HTTPS combines both (Hybrid): asymmetric locks agree on a one-time secret key, then fast AES encrypts all traffic—while a PKI Certificate acts like an official passport proving the padlock truly belongs to your bank!',
      },
    ],
    howItWorksSteps: [
      { de: 'Symmetrisch (AES) = 1 gleicher Schlüssel für beide Seiten → extrem schnell für große Daten.', en: 'Symmetric (AES) = 1 shared key → ultra-fast for bulk data.' },
      { de: 'Asymmetrisch (RSA / ECC) = Public Key (für alle) + Private Key (streng geheim!).', en: 'Asymmetric (RSA/ECC) = Public Key (shared) + Private Key (kept strictly secret!).' },
      { de: 'Merke: Verschlüsseln = Public Key des EMPFÄNGERS; Unterschreiben (Signatur) = eigener PRIVATE KEY!', en: 'Encrypt with RECIPIENT’S Public Key; Sign with YOUR OWN Private Key!' },
      { de: 'Hash (SHA-256) = unveränderbarer Fingerabdruck einer Datei; PKI-Zertifikate bestätigen echte Identitäten.', en: 'Hash (SHA-256) = unique file fingerprint; PKI certificates vouch for real identities.' },
    ],
    ahaMoment: {
      de: 'Public Key = offenes Vorhängeschloss für alle, Private Key = dein geheimer Öffner – und ein Zertifikat ist der echte Ausweis dafür!',
      en: 'Public Key = open padlock anyone can snap shut, Private Key = your secret key—and a Certificate is its official passport!',
    },
  },

  les_m7_sql_normalization: {
    simpleStory: [
      {
        de: 'Stell dir vor, du führst eine riesige Liste für eine Pizzeria in EINER einzigen Tabelle: In jeder Bestellzeile schreibst du wieder den vollen Namen, die Adresse, die Telefonnummer des Kunden UND alle bestellten Pizzen mit Preis hinein. Wenn Kunde „Max“ 50-mal bestellt und dann umzieht, musst du seine Adresse 50-mal ändern – vergisst du eine Zeile, herrscht totales Chaos!',
        en: 'Imagine a pizza shop keeping EVERYTHING in one giant sheet: repeating the customer’s full name, address, and phone on every single order! If Max orders 50 times and moves house, you must edit 50 rows—miss one and chaos begins!',
      },
      {
        de: 'Genau dieses Chaos räumt „Normalisierung“ in 3 ordentlichen Aufräum-Schritten auf! Du trennst sauber in eigene Schubladen (Tabellen): Eine Tabelle nur für Kunden (jeder Kunde steht genau EINMAL drin mit einer Kunden-Nummer!), eine Tabelle für Pizzen und eine Tabelle für Bestellungen, die einfach nur per Nummer auf den Kunden zeigt!',
        en: 'Normalization tidies that mess in 3 clean steps: put Customers once in a Customers drawer (with a unique ID!), Pizzas in a Pizzas drawer, and Orders simply pointing to Customer IDs!',
      },
      {
        de: 'Schritt 1 (1NF): In jedes Kästchen kommt nur EIN einziger Wert (PLZ und Ort trennen!). Schritt 2 (2NF): Nichts doppelt mitschleppen, was nur zu einem Teil der Nummer gehört. Schritt 3 (3NF): Auch versteckte Doppelungen rauswerfen (der Ortsname hängt an der PLZ, nicht am Kunden → eigene PLZ-Liste!). Schon ist deine Datenbank blitzsauber!',
        en: '1NF = one single value per box (split ZIP and City). 2NF = no half-key leftovers. 3NF = remove hidden chains (City depends on ZIP, not Customer → own ZIP lookup!). Clean and error-free!',
      },
    ],
    howItWorksSteps: [
      { de: 'ER-Modell = erst auf Papier zeichnen, welche Dinge es gibt (Kunde, Bestellung, Artikel) und wie sie zusammenhängen.', en: 'ER Model = sketch entities (Customer, Order, Item) and relationships first.' },
      { de: 'Primärschlüssel (PK) = eindeutige Nummer je Zeile; Fremdschlüssel (FK) = Verweis auf eine andere Tabelle.', en: 'Primary Key = unique ID per row; Foreign Key = clean link to another table.' },
      { de: '1NF (atomare Felder) → 2NF (voll vom ganzen Schlüssel abhängig) → 3NF (keine indirekten Ketten).', en: '1NF (atomic cells) → 2NF (full key dependency) → 3NF (no transitive chains).' },
      { de: 'Bei vielen-zu-vielen (m:n, z. B. Bestellungen ↔ Artikel) baust du immer eine eigene Verbindungs-Tabelle dazwischen!', en: 'For many-to-many (m:n), always add a bridge/junction table in between!' },
    ],
    ahaMoment: {
      de: 'Normalisierung heißt „Jede Info gehört an genau EINEN ordentlichen Platz“ – dann musst du bei einem Umzug nur eine einzige Zeile ändern!',
      en: 'Normalization means "every fact lives in ONE clean place"—so a customer moving house takes just one single edit!',
    },
  },
};
