import type { TextbookExpansion } from './textbookTypes';

export const TEXTBOOK_STAGE_2_PART_A: Record<string, TextbookExpansion> = {
  les_m1_vlsm_ipv6: {
    extraReadingSections: [
      {
        heading: {
          de: 'VLSM-Algorithmus (Größtes Subnetz zuerst) & Supernetting / Route Summarization',
          en: 'VLSM Algorithm (Largest First) & Supernetting / Route Summarization',
        },
        paragraphs: [
          {
            de: 'Variable Length Subnet Masking (VLSM, RFC 1878 / CIDR RFC 4632) verhindert Adressverschwendung, indem jedes Teilnetz exakt die Präfixlänge erhält, die es benötigt. Die eiserne goldene Regel bei jeder IHK-VLSM-Aufgabe lautet: Sortiere ALLE benötigten Subnetze strikt ABSTEIGEND nach Host-Anzahl (das größte Subnetz zuerst!) und weise sie lückenlos an Zweierpotenz-Grenzen zu. Würdest du erst ein /30-Transfernetz (4 Adressen) vergeben und danach ein /26-Netz (64 Adressen), müsste das /26-Netz entweder überlappen (illegal!) oder ein 60-IP-Loch bis zur nächsten 64er-Grenze lassen.',
            en: 'VLSM (RFC 4632) prevents IP waste by sizing each subnet individually. The golden rule: always sort required subnets strictly DESCENDING by host count and allocate sequentially on power-of-two boundaries to avoid overlaps or fragmentation.',
          },
          {
            de: 'Das Gegenteil von Subnetting ist Supernetting (Route Summarization / Aggregation): Mehrere aufeinanderfolgende Subnetze (z. B. 10.10.0.0/24, 10.10.1.0/24, 10.10.2.0/24 und 10.10.3.0/24) werden zu einer einzigen kompakten Route (10.10.0.0/22) zusammengefasst. Voraussetzung: Die Anzahl der Netze ist eine Zweierpotenz und die Startadresse ist glatt durch die Gesamt-Blockgröße teilbar. Supernetting hält BGP- und OSPF-Routingtabellen weltweit klein und stabil.',
            en: 'Route Summarization (Supernetting) aggregates contiguous subnets (e.g. four /24 blocks 10.10.0.0–10.10.3.0 into 10.10.0.0/22) when count is a power of two and aligned on the block boundary, keeping router tables compact.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'CIDR-Spickzettel (/24 bis /30) — Pflichtwissen für jede AP2-Prüfung',
            en: 'CIDR Quick Reference (/24 to /30)',
          },
          headers: [
            { de: 'Präfix', en: 'Prefix' },
            { de: 'Subnetzmaske', en: 'Subnet Mask' },
            { de: 'Blockgröße', en: 'Block Size' },
            { de: 'Nutzbare Hosts (2ʰ − 2)', en: 'Usable Hosts' },
          ],
          rows: [
            [{ de: '/24', en: '/24' }, { de: '255.255.255.0', en: '255.255.255.0' }, { de: '256', en: '256' }, { de: '254', en: '254' }],
            [{ de: '/25', en: '/25' }, { de: '255.255.255.128', en: '255.255.255.128' }, { de: '128', en: '128' }, { de: '126', en: '126' }],
            [{ de: '/26', en: '/26' }, { de: '255.255.255.192', en: '255.255.255.192' }, { de: '64', en: '64' }, { de: '62', en: '62' }],
            [{ de: '/27', en: '/27' }, { de: '255.255.255.224', en: '255.255.255.224' }, { de: '32', en: '32' }, { de: '30', en: '30' }],
            [{ de: '/28', en: '/28' }, { de: '255.255.255.240', en: '255.255.255.240' }, { de: '16', en: '16' }, { de: '14', en: '14' }],
            [{ de: '/29', en: '/29' }, { de: '255.255.255.248', en: '255.255.255.248' }, { de: '8', en: '8' }, { de: '6', en: '6' }],
            [{ de: '/30', en: '/30' }, { de: '255.255.255.252', en: '255.255.255.252' }, { de: '4', en: '4' }, { de: '2 (P2P-Link)', en: '2 (P2P Link)' }],
          ],
        },
      },
      {
        heading: {
          de: 'Sonderfälle in der Praxis: /31-Punkt-zu-Punkt-Links (RFC 3021) & /32-Host-Routen',
          en: 'Production Edge Cases: /31 Point-to-Point Links (RFC 3021) & /32 Host Routes',
        },
        paragraphs: [
          {
            de: 'Für klassische Punkt-zu-Punkt-Verbindungen zwischen zwei Routern nutzt man in Prüfungen meist /30 (2 nutzbare IPs + Netz-ID + Broadcast = 50 % Verschnitt). Auf modernen Backbone-Routern erlaubt RFC 3021 jedoch /31-Netze ohne Broadcast-Adresse — beide IPs werden als Router-Interfaces genutzt (100 % Ausnutzung). Ein /32-Präfix bezeichnet eine einzelne exakte Host-Adresse (z. B. Loopback-Interface für OSPF-Router-ID oder Firewall-Einzelregel).',
            en: 'While exams typically use /30 for router-to-router links (2 usable IPs), modern backbones use RFC 3021 /31 subnets without broadcast overhead. A /32 mask pinpoints a single host (loopback interfaces or exact firewall rules).',
          },
        ],
        formulaOrCommand:
          'Schnelltest Magic Number (interessantes Oktett):\n  Blockgröße = 256 − Maskenoktett\n  Beispiel /27 (255.255.255.224) → 256 − 224 = 32 → Netze: .0, .32, .64, .96, .128, .160, .192, .224\n  Für IP .110 → liegt zwischen .96 und .128 → Netz-ID .96, Broadcast .127, Hosts .97–.126',
      },
    ],
    references: [
      {
        title: { de: 'Classless Inter-Domain Routing (CIDR, RFC 4632)', en: 'CIDR Specification (RFC 4632)' },
        url: 'https://datatracker.ietf.org/doc/html/rfc4632',
        source: 'IETF RFC 4632',
      },
      {
        title: { de: 'Netzmaske & Subnetzbildung (VLSM)', en: 'Subnetting & VLSM' },
        url: 'https://de.wikipedia.org/wiki/Netzmaske',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_s2_ipv6_mastery: {
    extraReadingSections: [
      {
        heading: {
          de: 'NDP (Neighbor Discovery Protocol), SLAAC, Privacy Extensions & DHCPv6',
          en: 'NDP (Neighbor Discovery Protocol), SLAAC, Privacy Extensions & DHCPv6',
        },
        paragraphs: [
          {
            de: 'IPv6 schafft Broadcasts komplett ab und ersetzt ARP durch das ICMPv6-basierte Neighbor Discovery Protocol (NDP, RFC 4861). Wenn ein Host startet, erzeugt er sich zuerst selbstständig eine Link-Local-Adresse aus fe80::/10, prüft per Duplicate Address Detection (DAD) deren Einmaligkeit und sendet eine Router Solicitation (RS) an die Multicast-Gruppe ff02::2 (alle Router). Der Router antwortet mit einer Router Advertisement (RA) inklusive /64-Netzpräfix und Gateway — per SLAAC (Stateless Address Autoconfiguration) bildet der Client damit vollautomatisch seine globale Adresse.',
            en: 'IPv6 eliminates broadcasts and replaces ARP with ICMPv6 Neighbor Discovery (NDP, RFC 4861). Hosts self-configure a fe80::/10 link-local address, verify uniqueness via DAD, send Router Solicitations to ff02::2, and build global addresses automatically from Router Advertisements via SLAAC.',
          },
          {
            de: 'Aus Datenschutzgründen (DSGVO!) nutzen moderne Betriebssysteme nicht mehr die statische MAC-basierte EUI-64-Interface-ID (die weltweit trackbar wäre), sondern temporäre Zufalls-IDs nach RFC 8981 (Privacy Extensions). Zwei Flags in der Router Advertisement steuern die Zusammenarbeit mit DHCPv6: M-Flag = 1 (Managed) erzwingt Stateful DHCPv6 (vollständige Adressvergabe + Protokollierung im Unternehmen), O-Flag = 1 (Other) kombiniert SLAAC für die IP mit Stateless DHCPv6 für DNS/NTP-Optionen.',
            en: 'For privacy, modern OSes use RFC 8981 randomized temporary interface IDs instead of MAC-derived EUI-64. Router Advertisement flags control DHCPv6: M=1 enables Stateful DHCPv6, while O=1 pairs SLAAC with Stateless DHCPv6 for DNS options.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'IPv6-Adresstypen & kanonische Kürzungsregeln (RFC 5952)',
            en: 'IPv6 Address Scopes & Canonical Compression (RFC 5952)',
          },
          headers: [
            { de: 'Präfix', en: 'Prefix' },
            { de: 'Adresstyp', en: 'Address Type' },
            { de: 'IPv4-Entsprechung & Einsatz', en: 'IPv4 Analogy & Role' },
          ],
          rows: [
            [{ de: '2000::/3', en: '2000::/3' }, { de: 'Global Unicast (GUA)', en: 'Global Unicast' }, { de: 'Öffentliche IPv4 — weltweit im Internet routbar', en: 'Public IPv4 — globally routable' }],
            [{ de: 'fc00::/7 (fd00::/8)', en: 'fc00::/7 (fd00::/8)' }, { de: 'Unique Local Address (ULA)', en: 'Unique Local (ULA)' }, { de: 'RFC 1918 privat — nur intern, mit 40-Bit-Random-Global-ID', en: 'RFC 1918 private — internal routing only' }],
            [{ de: 'fe80::/10', en: 'fe80::/10' }, { de: 'Link-Local (LLA)', en: 'Link-Local' }, { de: 'Auf JEDEM Interface Pflicht (NDP, Routing-Next-Hop!)', en: 'Mandatory on every interface (NDP, next-hop)' }],
            [{ de: 'ff00::/8', en: 'ff00::/8' }, { de: 'Multicast', en: 'Multicast' }, { de: 'ff02::1 (alle Nodes), ff02::2 (alle Router) — ersetzt Broadcast', en: 'ff02::1 (all nodes), ff02::2 (all routers)' }],
            [{ de: '::1/128  |  ::/0', en: '::1/128 | ::/0' }, { de: 'Loopback | Default Route', en: 'Loopback | Default Route' }, { de: '127.0.0.1  |  0.0.0.0/0', en: '127.0.0.1 | 0.0.0.0/0' }],
          ],
        },
      },
      {
        heading: {
          de: 'IPv6-Subnetting am Nibble-Raster (/48 → /56 → /64) & Übergangstechniken',
          en: 'Nibble-Boundary IPv6 Subnetting (/48 → /56 → /64) & Transition Tech',
        },
        paragraphs: [
          {
            de: 'Unternehmen erhalten vom Provider typischerweise ein /48-Präfix (Privathaushalte ein /56). Da Endgeräte-Subnetze nach RFC 4291 IMMER exakt /64 groß bleiben müssen (damit SLAAC funktioniert), stehen zwischen /48 und /64 genau 16 Bit (= 4 Hex-Ziffern = 65.536 vollwertige Subnetze!) für eine logische Strukturierung zur Verfügung — z. B. 1. Hex-Ziffer Standort, 2. Ziffer Gebäude, 3.+4. Ziffer VLAN-ID! Im Parallelbetrieb dominiert Dual-Stack (IPv4 + IPv6 gleichzeitig) sowie DS-Lite / NAT64+DNS64 bei Providern.',
            en: 'Enterprises typically receive a /48 prefix (homes /56). Because host LANs stay /64 for SLAAC, 16 bits (4 hex digits = 65,536 subnets) lie cleanly on nibble boundaries for site/building/VLAN encoding. Dual-Stack and DS-Lite/NAT64 bridge the IPv4 transition.',
          },
        ],
        formulaOrCommand:
          'Kanonische Kürzung nach RFC 5952:\n  2001:0db8:0000:0000:0000:00ff:0000:0042  →  2001:db8::ff:0:42\n  Regeln: (1) Kleinschreibung, (2) führende Nullen je Block weg, (3) "::" nur 1× für längste Nullblockfolge (ab ≥2 Blöcken, bei Gleichstand links).',
      },
    ],
    references: [
      {
        title: { de: 'IPv6 — Adressaufbau, SLAAC, NDP & Headerformat', en: 'IPv6 Overview' },
        url: 'https://de.wikipedia.org/wiki/IPv6',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'RFC 5952: Empfehlung für IPv6-Textdarstellung', en: 'RFC 5952: IPv6 Text Representation' },
        url: 'https://datatracker.ietf.org/doc/html/rfc5952',
        source: 'IETF RFC 5952',
      },
      {
        title: { de: 'RFC 4861: Neighbor Discovery for IP version 6', en: 'RFC 4861: IPv6 NDP' },
        url: 'https://datatracker.ietf.org/doc/html/rfc4861',
        source: 'IETF RFC 4861',
      },
    ],
  },

  les_s2_vlan_routing_wlan: {
    extraReadingSections: [
      {
        heading: {
          de: 'IEEE 802.1Q VLAN-Tagging, Inter-VLAN-Routing & Spanning Tree (RSTP 802.1w)',
          en: 'IEEE 802.1Q VLAN Tagging, Inter-VLAN Routing & RSTP (802.1w)',
        },
        paragraphs: [
          {
            de: 'Ein Switch trennt standardmäßig Kollisionsdomänen pro Port, belässt aber alle Ports in einer einzigen Broadcast-Domäne. Virtuelle LANs (VLANs nach IEEE 802.1Q) zerteilen physische Switches logisch in getrennte Broadcast-Domänen (z. B. VLAN 10 Büro, VLAN 20 VoIP, VLAN 99 Management, VLAN 100 Gast). Auf Access-Ports (Endgeräte) laufen Frames ungetaggt; auf Trunk-Ports zwischen Switches oder zu Routern fügt 802.1Q ein 4-Byte-Tag (TPID 0x8100 + 12-Bit VLAN-ID 1–4094 + 3-Bit PCP-Priorität für QoS) direkt hinter der Quell-MAC in den Ethernet-Frame ein.',
            en: 'IEEE 802.1Q VLANs partition physical switches into isolated Layer-2 broadcast domains. Access ports carry untagged frames for endpoints, while Trunk ports insert a 4-byte 802.1Q tag (TPID 0x8100 + 12-bit VID + 3-bit CoS priority) between source MAC and EtherType.',
          },
          {
            de: 'Kommunikation ZWISCHEN verschiedenen VLANs erfordert zwingend Layer-3-Routing — entweder als „Router-on-a-Stick“ (ein physischer Trunk mit logischen Subinterfaces wie Gi0/0.10, Gi0/0.20) oder deutlich performanter über SVIs (Switched Virtual Interfaces) auf einem Layer-3-Core-Switch. Redundante Switch-Verbindungen erzeugen ohne Schutz sofort verheerende Broadcast-Stürme: Rapid Spanning Tree Protocol (RSTP, IEEE 802.1w) wählt per Bridge-ID (Priorität + MAC) eine Root-Bridge, berechnet die kürzesten Pfadkosten und blockiert redundante Schleifen-Ports (Blocking/Discarding), schaltet bei Kabelbruch aber binnen ~1 Sekunde um.',
            en: 'Cross-VLAN traffic requires Layer-3 routing via Router-on-a-Stick subinterfaces or wire-speed Layer-3 switch SVIs. To prevent broadcast storms on redundant links, RSTP (IEEE 802.1w) elects a Root Bridge and blocks redundant paths with ~1 s failover.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Enterprise-WLAN-Sicherheit & Standards (Wi-Fi 5 / 6 / 6E / 7)',
            en: 'Enterprise Wi-Fi Security & Standards',
          },
          headers: [
            { de: 'Standard / Verfahren', en: 'Standard / Method' },
            { de: 'Frequenz / Technik', en: 'Band / Tech' },
            { de: 'Einsatz & Sicherheitsniveau', en: 'Role & Security' },
          ],
          rows: [
            [{ de: 'WPA2-Personal (PSK)', en: 'WPA2-Personal' }, { de: 'AES-CCMP + 4-Way-Handshake', en: 'AES-CCMP + PSK' }, { de: 'Nur noch Privat/IoT — anfällig für Offline-Wörterbuchangriffe', en: 'SOHO/IoT only — vulnerable to offline cracking' }],
            [{ de: 'WPA3-Personal (SAE)', en: 'WPA3-Personal (SAE)' }, { de: 'Dragonfly-Handshake (PFS!)', en: 'Simultaneous Auth of Equals' }, { de: 'Schutz vor Offline-Bruteforce + Pflicht-PMF (802.11w)', en: 'Blocks offline brute force + mandatory PMF' }],
            [{ de: 'WPA3-Enterprise (802.1X)', en: 'WPA3-Enterprise' }, { de: 'RADIUS + EAP-TLS (Zertifikate)', en: 'RADIUS + EAP-TLS certs' }, { de: 'Unternehmens-Standard: individueller Sitzungsschlüssel je User/Gerät', en: 'Enterprise standard: unique per-user/device keys' }],
            [{ de: 'Wi-Fi 6 / 6E (802.11ax)', en: 'Wi-Fi 6 / 6E' }, { de: '2,4 + 5 (+ 6 GHz) · OFDMA, MU-MIMO', en: '2.4/5/6 GHz · OFDMA' }, { de: 'Hohe Client-Dichte (Hörsaal, Großraumbüro)', en: 'High-density campuses & offices' }],
            [{ de: 'Wi-Fi 7 (802.11be)', en: 'Wi-Fi 7' }, { de: 'Multi-Link Operation (MLO), 320 MHz', en: 'MLO, 320 MHz, 4K-QAM' }, { de: 'Parallele Band-Bündelung für niedrigste Latenz', en: 'Simultaneous multi-band links & lowest latency' }],
          ],
        },
      },
      {
        heading: {
          de: 'WLAN-Kanalplanung (2,4 GHz vs. 5/6 GHz), Roaming & Link Aggregation (LACP)',
          en: 'Wi-Fi Channel Planning (2.4 vs. 5/6 GHz), Roaming & LACP (802.3ad)',
        },
        paragraphs: [
          {
            de: 'Im überfüllten 2,4-GHz-Band stehen in Europa nur drei überlappungsfreie 20-MHz-Kanäle zur Verfügung: Kanal 1, 6 und 11 (bzw. 1, 5, 9, 13 bei reinem OFDM ohne 802.11b). Im 5-GHz-Band gibt es bis zu 19 überlappungsfreie Kanäle (beachte DFS-Radar-Erkennung ab Kanal 52!). Für nahtloses Roaming beim Gehen durch Gebäude (z. B. VoIP-Telefonate) nutzen Enterprise-Access-Points 802.11r (Fast BSS Transition), 802.11k (Neighbor Reports) und 802.11v. Zwischen Switches bündelt man mehrere physische Links per LACP (IEEE 802.3ad / 802.1AX) zu einem logischen Trunk (höhere Gesamtbandbreite + Ausfallsicherheit ohne STP-Blockade!).',
            en: 'In 2.4 GHz only channels 1, 6, and 11 are non-overlapping; 5 GHz offers many non-overlapping channels (with DFS radar checks above ch. 52). Enterprise roaming relies on 802.11r/k/v. Between switches, LACP (IEEE 802.1AX) bonds multiple links for aggregate bandwidth and active-active failover without STP blocking.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Virtual Local Area Network (IEEE 802.1Q)', en: 'IEEE 802.1Q VLAN' },
        url: 'https://de.wikipedia.org/wiki/Virtual_Local_Area_Network',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Spanning Tree Protocol (STP / RSTP 802.1w)', en: 'Spanning Tree Protocol' },
        url: 'https://de.wikipedia.org/wiki/Spanning_Tree_Protocol',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'IEEE 802.1X & WPA3 Enterprise WLAN', en: 'IEEE 802.1X & WPA3' },
        url: 'https://de.wikipedia.org/wiki/WPA3',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_s2_windows_server_ad: {
    extraReadingSections: [
      {
        heading: {
          de: 'Active Directory Architektur: Forest, Domain, OU, LDAP & Global Catalog',
          en: 'Active Directory Hierarchy: Forest, Domain, OU, LDAP & Global Catalog',
        },
        paragraphs: [
          {
            de: 'Active Directory Domain Services (AD DS) ist der Verzeichnisdienst auf Basis von LDAP v3 und Kerberos v5 für zentrale Identitäts- und Ressourcenverwaltung in Windows-Unternehmensnetzen. Die höchste Sicherheitsgrenze ist die Gesamtstruktur (Forest), die ein gemeinsames Schema und eine gemeinsame Konfiguration teilt. Darunter liegen Domänen (Domains — Verwaltungsgrenze für Replikation und Passwortrichtlinien) und innerhalb einer Domäne Organisationseinheiten (OUs), um Benutzer, Computer und Server logisch zu gliedern, Gruppenrichtlinien (GPOs) anzuwenden und Verwaltungsrechte zu delegieren.',
            en: 'Active Directory Domain Services (AD DS) unifies LDAP v3 directory storage and Kerberos v5 authentication. The Forest is the top security boundary sharing one schema, Domains bound replication, and Organizational Units (OUs) organize accounts/computers for GPO linking and administrative delegation.',
          },
          {
            de: 'AD DS funktioniert untrennbar mit DNS (SRV-Einträge wie _ldap._tcp und _kerberos._tcp finden den nächsten Domain Controller!). Jeder Domain Controller repliziert Multi-Master-fähig die Datenbank (NTDS.dit); für bestimmte kritische Aufgaben existieren jedoch die 5 FSMO-Rollen (Schema Master, Domain Naming Master im Forest; PDC Emulator, RID Master, Infrastructure Master pro Domäne).',
            en: 'AD DS depends strictly on DNS SRV records (_ldap._tcp, _kerberos._tcp) for DC discovery. While DCs replicate multi-master via NTDS.dit, five single-master FSMO roles coordinate critical changes (Schema, Domain Naming, PDC Emulator, RID, Infrastructure).',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'AGDLP-Berechtigungsmodell & Kerberos-v5-Authentifizierung',
            en: 'AGDLP Permission Model & Kerberos v5 Ticket Flow',
          },
          headers: [
            { de: 'Stufe / Ticket', en: 'Stage / Ticket' },
            { de: 'Bedeutung', en: 'Meaning' },
            { de: 'Praxisbeispiel (Dateiserver)', en: 'File Server Example' },
          ],
          rows: [
            [{ de: 'A (Account)', en: 'Account' }, { de: 'Benutzerkonto', en: 'User account' }, { de: 'anna.meier@firma.local', en: 'anna.meier@corp.local' }],
            [{ de: 'G (Global Group)', en: 'Global Group' }, { de: 'Abteilung / Rolle bündeln', en: 'Role / department grouping' }, { de: 'GG_Buchhaltung', en: 'GG_Accounting' }],
            [{ de: 'DL (Domain Local Group)', en: 'Domain Local Group' }, { de: 'Konkrete Ressource + Zugriffsart', en: 'Specific resource + access level' }, { de: 'DL_FS01_Rechnungen_RW', en: 'DL_FS01_Invoices_RW' }],
            [{ de: 'P (Permission)', en: 'Permission' }, { de: 'NTFS-ACL auf Ordner', en: 'NTFS ACL on folder' }, { de: 'Ändern (Modify) für DL_FS01_Rechnungen_RW', en: 'Modify granted to DL_FS01_Invoices_RW' }],
            [{ de: 'Kerberos TGT → TGS', en: 'Kerberos TGT → TGS' }, { de: 'AS stellt TGT aus → TGS stellt Dienstticket aus', en: 'AS issues TGT → TGS issues Service Ticket' }, { de: 'Single Sign-On ohne Klartextpasswort im Netz (NTP < 5 Min.!)', en: 'SSO without sending passwords over wire (clock skew < 5 min!)' }],
          ],
        },
      },
      {
        heading: {
          de: 'Kerberos-Authentifizierung im Detail & Zeitsynchronisation (NTP)',
          en: 'Kerberos v5 Authentication Flow & Strict NTP Clock Sync',
        },
        paragraphs: [
          {
            de: 'Kerberos (TCP/UDP 88) verhindert, dass Passwörter oder wiederverwendbare Hashes (NTLM!) übers Netz wandern: (1) Bei der Anmeldung schickt der Client einen mit dem eigenen Passwort-Hash verschlüsselten Zeitstempel an den Authentication Service (AS) des Key Distribution Center (KDC auf dem DC) und erhält ein Ticket Granting Ticket (TGT). (2) Greift der Benutzer später auf den Dateiserver zu, zeigt der Client dem Ticket Granting Service (TGS) sein TGT und erhält ein spezifisches Service Ticket (ST), das mit dem Schlüssel des Dateiservers verschlüsselt ist. Wichtigste Fehlerquelle: Weicht die Systemuhr zwischen Client und DC mehr als 5 Minuten ab (Standard-Skew), schlägt jeder Kerberos-Login wegen Replay-Schutz fehl!',
            en: 'Kerberos (port 88) avoids transmitting passwords: AS verifies a hashed timestamp and issues a TGT; TGS exchanges the TGT for resource-specific Service Tickets. Because timestamps block replay attacks, clock skew exceeding 5 minutes breaks Kerberos logins — making NTP via the PDC Emulator essential.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Active Directory — Architektur, LDAP, OUs & FSMO', en: 'Active Directory Overview' },
        url: 'https://de.wikipedia.org/wiki/Active_Directory',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Kerberos (Informatik) — KDC, TGT & Service Tickets', en: 'Kerberos Protocol' },
        url: 'https://de.wikipedia.org/wiki/Kerberos_(Informatik)',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Microsoft Learn: Active Directory Domain Services Übersicht', en: 'Microsoft Learn: AD DS Overview' },
        url: 'https://learn.microsoft.com/de-de/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview',
        source: 'Microsoft Learn',
      },
    ],
  },

  les_s2_gpo_ntfs_dfs: {
    extraReadingSections: [
      {
        heading: {
          de: 'GPO-Verarbeitungsreihenfolge (LSDOU), Sicherheitsfilterung & WMI-Filter',
          en: 'GPO Processing Order (LSDOU), Security Filtering & WMI Filters',
        },
        paragraphs: [
          {
            de: 'Gruppenrichtlinien (GPOs) steuern zentral Sicherheitseinstellungen, Netzlaufwerke, Firewall-Profile und Softwareverteilung. Bei Konflikten zwischen mehreren Richtlinien gewinnt standardmäßig die ZULETZT angewendete Richtlinie nach der Merksilbe LSDOU: Lokal → Site (Standort) → Domain → OU → Unter-OU. Nur zwei Ausnahmen durchbrechen diese Regel: „Vererbung deaktivieren“ auf einer OU (stoppt übergeordnete GPOs) und „Erzwungen / Enforced“ auf einer übergeordneten GPO (überstimmt sogar blockierte Vererbung — „Enforced schlägt Block Inheritance“!).',
            en: 'Group Policy Objects (GPOs) apply in strict LSDOU order (Local → Site → Domain → OU → Child OU), where last writer wins. "Block Inheritance" stops parent GPOs on an OU, unless a parent link is marked "Enforced" (Enforced always wins!).',
          },
          {
            de: 'Jede GPO besteht aus zwei Hälften: Computerkonfiguration (wirkt beim Systemstart auf Computerkonten in der OU) und Benutzerkonfiguration (wirkt bei der Anmeldung auf Benutzerkonten in der OU). Sollen Benutzer-Einstellungen stattdessen vom verwendeten Computer abhängen (z. B. Kiosk-PC oder Terminalserver), aktiviert man den Loopback-Verarbeitungsmodus (Ersetzen oder Zusammenführen).',
            en: 'Every GPO splits into Computer Configuration (startup) and User Configuration (logon). Loopback Processing (Replace or Merge) lets user settings follow the computer’s OU — essential for Citrix/RDS terminal servers and kiosk machines.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'NTFS-Berechtigungen vs. SMB-Freigabeberechtigungen (Effektive Rechte!)',
            en: 'NTFS Permissions vs. SMB Share Permissions',
          },
          headers: [
            { de: 'Eigenschaft', en: 'Property' },
            { de: 'NTFS-Berechtigungen (ACL)', en: 'NTFS Permissions' },
            { de: 'SMB-Freigabeberechtigungen', en: 'SMB Share Permissions' },
          ],
          rows: [
            [{ de: 'Wirkungsbereich', en: 'Scope' }, { de: 'Lokal UND über Netzwerk, ordner- & dateigenau', en: 'Both local AND network, file/folder granular' }, { de: 'Ausschließlich über Netzwerkzugriff (\\\\Server\\Share)', en: 'Network share access only' }],
            [{ de: 'Kombinationsregel (mehrere Gruppen)', en: 'Multi-Group Rule' }, { de: 'Kumulativ (alle „Zulassen“ addieren sich), „Verweigern“ schlägt immer „Zulassen“', en: 'Cumulative Allow; explicit Deny overrides Allow' }, { de: 'Kumulativ, explizites Deny schlägt Allow', en: 'Cumulative Allow; explicit Deny overrides Allow' }],
            [{ de: 'Kombination NTFS + Freigabe', en: 'Combining Both' }, { de: 'Es gilt IMMER die RESTRIKTIVERE Schnittmenge!', en: 'Most RESTRICTIVE intersection always wins!' }, { de: 'Best Practice: Share = Authentifizierte Benutzer „Ändern“, Feinsteuerung per NTFS!', en: 'Best Practice: Share = Auth Users Change; fine control via NTFS!' }],
            [{ de: 'Verschieben vs. Kopieren', en: 'Move vs. Copy' }, { de: 'Verschieben auf gleicher Partition behält ACL; Kopieren oder andere Partition erbt Ziel-ACL', en: 'Same-volume move keeps ACL; copy/cross-volume inherits target ACL' }, { de: 'Unabhängig von Dateioperationen', en: 'Independent of file moves' }],
          ],
        },
      },
      {
        heading: {
          de: 'DFS-Namespaces (DFS-N), DFS-Replikation (DFS-R) & Access-Based Enumeration',
          en: 'DFS Namespaces (DFS-N), DFS Replication (DFS-R) & Access-Based Enumeration',
        },
        paragraphs: [
          {
            de: 'Distributed File System (DFS) entkoppelt Benutzernamen von physischen Servernamen: Statt kryptischer Pfade wie „\\\\FS-BER-02\\Daten_Alt“ greifen Mitarbeiter auf den einheitlichen Domänen-Namespace „\\\\firma.local\\Daten\\Projekte“ zu. Zieht der Dateiserver auf neue Hardware um, passt der Admin nur das DFS-Ordnerziel an — ohne dass ein einziges Skript oder Netzlaufwerk kaputtgeht! DFS-R repliziert Ordnerinhalte blockbasiert (RDC) zwischen Standorten; Access-Based Enumeration (ABE) blendet Ordner für Benutzer automatisch komplett aus, auf die sie keine Leserechte haben.',
            en: 'DFS Namespaces abstract physical servers behind logical paths (\\\\corp.local\\Data\\Projects) so server migrations stay transparent to users. DFS-R replicates folders across sites using differential compression, and Access-Based Enumeration (ABE) hides folders users lack permission to read.',
          },
        ],
        formulaOrCommand:
          'gpupdate /force                 # Richtlinien sofort neu laden\ngpresult /h C:\\Temp\\gpo.html    # Vollständiger Richtlinienergebnissatz (RSoP) als HTML\nicacls D:\\Shares\\HR             # NTFS-ACLs per CLI anzeigen/sichern',
      },
    ],
    references: [
      {
        title: { de: 'Gruppenrichtlinie (GPO) — LSDOU & Vererbung', en: 'Group Policy (Windows)' },
        url: 'https://de.wikipedia.org/wiki/Gruppenrichtlinie',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Distributed File System (Microsoft DFS-N / DFS-R)', en: 'Microsoft DFS' },
        url: 'https://de.wikipedia.org/wiki/Distributed_File_System_(Microsoft)',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Microsoft Learn: DFS-Namespaces Übersicht', en: 'Microsoft Learn: DFS Namespaces' },
        url: 'https://learn.microsoft.com/de-de/windows-server/storage/dfs-namespaces/dfs-overview',
        source: 'Microsoft Learn',
      },
    ],
  },

  les_s2_linux_server_admin: {
    extraReadingSections: [
      {
        heading: {
          de: 'systemd-Architektur, eigene Unit-Files, journald & Cron/systemd-Timer',
          en: 'systemd Architecture, Custom Unit Files, journald & Cron/Timers',
        },
        paragraphs: [
          {
            de: 'systemd läuft als PID 1 und steuert den parallelen Bootvorgang, Abhängigkeiten, Dienste (Services), Mounts und Sockets auf nahezu allen modernen Enterprise-Linux-Distributionen (Debian, Ubuntu, RHEL, SUSE). Mit „systemctl enable --now nginx“ aktivierst du den Autostart UND startest den Dienst sofort; „systemctl status“ und „journalctl -u nginx --since "1 hour ago"“ liefern präzise Fehlerdiagnosen aus dem binären System-Journal.',
            en: 'systemd (PID 1) manages parallel booting, dependencies, services, sockets, and mounts across modern Linux distros. Enable and start services with "systemctl enable --now <unit>" and inspect structured logs via "journalctl -u <unit>".',
          },
          {
            de: 'Für wiederkehrende Wartungsaufgaben (Backups, Log-Rotation, Zertifikatserneuerung) nutzt Linux klassisch Cron-Tabellen („crontab -e“ mit den 5 Feldern: Minute Stunde Tag Monat Wochentag) oder moderne systemd-Timer, die verpasste Läufe (Persistent=true) nachholen und direkt in journald protokollieren.',
            en: 'Scheduled automation relies on classic cron (5 fields: minute hour day month weekday) or systemd timers offering persistent catch-up after downtime and native journald logging.',
          },
        ],
        formulaOrCommand:
          '# SSH-Härtung (/etc/ssh/sshd_config.d/99-hardening.conf):\nPermitRootLogin no\nPasswordAuthentication no\nPubkeyAuthentication yes\nAllowUsers adminuser\n\n# Cron-Format: Min Std Tag Mon WoTag Befehl\n30 2 * * 1-5 /usr/local/bin/backup.sh >> /var/log/backup.log 2>&1',
        comparisonTable: {
          caption: {
            de: 'LVM-Speicherarchitektur & Host-Firewall (ufw / nftables)',
            en: 'LVM Storage Layers & Linux Host Firewalls',
          },
          headers: [
            { de: 'Komponente', en: 'Component' },
            { de: 'Befehle', en: 'Commands' },
            { de: 'Nutzen im Serverbetrieb', en: 'Server Operations Benefit' },
          ],
          rows: [
            [{ de: 'Physical Volume (PV)', en: 'Physical Volume (PV)' }, { de: 'pvcreate /dev/sdb', en: 'pvcreate /dev/sdb' }, { de: 'Initialisiert Festplatte/Partition für LVM', en: 'Prepares disk/partition for LVM' }],
            [{ de: 'Volume Group (VG)', en: 'Volume Group (VG)' }, { de: 'vgcreate vg_data /dev/sdb', en: 'vgcreate vg_data /dev/sdb' }, { de: 'Fasst mehrere PVs zu einem gemeinsamen Speicherpool zusammen', en: 'Pools multiple PVs into one capacity pool' }],
            [{ de: 'Logical Volume (LV)', en: 'Logical Volume (LV)' }, { de: 'lvextend -r -L +20G /dev/vg_data/lv_var', en: 'lvextend -r -L +20G ...' }, { de: 'Online-Vergrößerung + Live-Snapshots ohne Ausfallzeit!', en: 'Online resizing (-r resizes filesystem!) & snapshots' }],
            [{ de: 'nftables / ufw / firewalld', en: 'nftables / ufw / firewalld' }, { de: 'ufw default deny incoming && ufw allow 22/tcp', en: 'ufw default deny && allow 22/tcp' }, { de: 'Stateful Paketfilter direkt im Linux-Kernel (Netfilter)', en: 'Kernel-level stateful packet filtering' }],
          ],
        },
      },
      {
        heading: {
          de: 'SSH Public-Key-Authentifizierung & SSH-Härtung im Produktivbetrieb',
          en: 'SSH Public-Key Authentication & Production Hardening',
        },
        paragraphs: [
          {
            de: 'Ein Linux-Server im Internet erlebt binnen Minuten tausende automatisierte SSH-Bruteforce-Versuche. Der Industriestandard zur Absicherung kombiniert vier Schritte: (1) Schlüsselpaar mit modernem Ed25519-Algorithmus erzeugen („ssh-keygen -t ed25519“) und öffentlichen Schlüssel per „ssh-copy-id“ in ~/.ssh/authorized_keys (Rechte 600, Ordner ~/.ssh Rechte 700!) hinterlegen, (2) Passwort-Login und direkten Root-Login in sshd_config abschalten (erst nach erfolgreichem Test in einer zweiten Sitzung!), (3) fail2ban oder Firewall-Rate-Limiting aktivieren und (4) automatische Sicherheitsupdates (unattended-upgrades) einrichten.',
            en: 'Production SSH hardening combines Ed25519 keypairs (ssh-keygen -t ed25519; strict 700/600 permissions), disabling PermitRootLogin and PasswordAuthentication (always test in a second session first!), fail2ban/firewall rate limiting, and unattended security upgrades.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'systemd — Init-System & Diensteverwaltung', en: 'systemd Overview' },
        url: 'https://de.wikipedia.org/wiki/Systemd',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Logical Volume Manager (LVM) unter Linux', en: 'Linux LVM' },
        url: 'https://de.wikipedia.org/wiki/Logical_Volume_Manager',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Secure Shell (SSH) & Public-Key-Verfahren', en: 'Secure Shell (SSH)' },
        url: 'https://de.wikipedia.org/wiki/Secure_Shell',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_m4_virtualization_containers: {
    extraReadingSections: [
      {
        heading: {
          de: 'Typ-1 vs. Typ-2 Hypervisor, Live-Migration, HA-Cluster & Snapshots',
          en: 'Type-1 vs. Type-2 Hypervisors, Live Migration, HA Clusters & Snapshots',
        },
        paragraphs: [
          {
            de: 'Ein Typ-1-Hypervisor (Bare-Metal: Proxmox VE/KVM, VMware ESXi, Microsoft Hyper-V) läuft direkt auf der physischen Server-Hardware ohne schweres Host-Betriebssystem dazwischen und nutzt Hardware-Virtualisierungserweiterungen der CPU (Intel VT-x / AMD-V sowie IOMMU/VT-d für PCIe-Passthrough). Ein Typ-2-Hypervisor (VirtualBox, VMware Workstation) läuft dagegen als normale Anwendung auf Windows/Linux/macOS — perfekt für Testlabore, aber nicht für produktive Rechenzentren.',
            en: 'Type-1 (Bare-Metal) hypervisors (Proxmox/KVM, ESXi, Hyper-V) run directly on hardware using VT-x/AMD-V for production servers, whereas Type-2 hypervisors (VirtualBox, Workstation) run atop a host OS for desktop labs.',
          },
          {
            de: 'Hochverfügbarkeit (HA) entsteht erst durch einen Cluster aus mindestens 3 Knoten (ungerade Zahl wegen Quorum gegen Split-Brain!) plus gemeinsamem Shared Storage (SAN/Ceph/NFS): Fällt Host A aus, startet der Cluster die VMs automatisch auf Host B neu; für geplante Wartung verschiebt Live-Migration (vMotion) laufende VMs samt RAM-Inhalt ohne spürbare Unterbrechung. Wichtige Praxisfalle: Ein VM-Snapshot ist KEIN Backup (er liegt auf demselben Storage und wächst als Delta-Datei — zu alte Snapshots bremsen I/O massiv aus!).',
            en: 'High Availability requires an odd-numbered cluster (≥ 3 nodes for Quorum to prevent Split-Brain) plus Shared Storage (SAN/Ceph/NFS), enabling Live Migration during maintenance and automatic restart on failure. Never confuse VM Snapshots with Backups!',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Virtuelle Maschinen (VMs) vs. Linux-Container (Docker / Podman)',
            en: 'Virtual Machines vs. Linux Containers',
          },
          headers: [
            { de: 'Kriterium', en: 'Criterion' },
            { de: 'Virtuelle Maschine (VM)', en: 'Virtual Machine (VM)' },
            { de: 'Container (Docker / OCI)', en: 'Container (Docker / OCI)' },
          ],
          rows: [
            [{ de: 'Kernel & Isolation', en: 'Kernel & Isolation' }, { de: 'Eigener Gast-Kernel (Windows auf Linux möglich!), starke Hardware-Isolation', en: 'Own guest OS kernel (mixed OSes), strong isolation' }, { de: 'Teilt Host-Linux-Kernel über Namespaces & cgroups', en: 'Shares host Linux kernel via namespaces & cgroups' }],
            [{ de: 'Ressourcen & Startzeit', en: 'Overhead & Boot' }, { de: 'GB-Images, Start in ~15–60 Sekunden', en: 'GB images, boots in 15–60 s' }, { de: 'MB-Images (Layer-Caching), Start in Millisekunden', en: 'MB layered images, starts in milliseconds' }],
            [{ de: 'Persistente Daten', en: 'Persistent Data' }, { de: 'Virtuelle Disk (qcow2 / VMDK)', en: 'Virtual disk (qcow2 / VMDK)' }, { de: 'Container ist flüchtig → Daten zwingend in Volumes!', en: 'Ephemeral FS → persist data in mounted Volumes!' }],
            [{ de: 'Orchestrierung', en: 'Orchestration' }, { de: 'Proxmox Cluster, vCenter, SCVMM', en: 'Proxmox Cluster, vCenter' }, { de: 'Docker Compose (Single Host) / Kubernetes (Cluster)', en: 'Docker Compose / Kubernetes (K8s)' }],
          ],
        },
      },
      {
        heading: {
          de: 'Container-Technik unter der Haube: Namespaces, cgroups, Images & Kubernetes',
          en: 'Under the Hood of Containers: Namespaces, cgroups, Images & Kubernetes',
        },
        paragraphs: [
          {
            de: 'Docker ist keine „Mini-VM“, sondern nutzt zwei eingebaute Linux-Kernel-Mechanismen: Namespaces isolieren Sichtbarkeit (PID-Baum, Netzwerk-Interface, Dateisystem-Mount, Hostname), während cgroups (Control Groups) Hardware-Limits wie maximale CPU-Kerne und RAM pro Container erzwingen. Ein Container-Image wird aus einem reproduzierbaren Dockerfile in schreibgeschützten Layern gebaut; zur Laufzeit legt der Container eine dünne Schreibschicht darüber. Kubernetes (K8s) orchestriert hunderte Container als Pods über Cluster-Knoten mit Self-Healing, Rolling Updates und Load-Balancing.',
            en: 'Linux containers combine Kernel Namespaces (process/network/FS isolation) with cgroups (CPU/RAM limits). Immutable layered Images are built from Dockerfiles, while Kubernetes orchestrates Pods across nodes with self-healing and rolling updates.',
          },
        ],
        formulaOrCommand:
          'docker run -d --name webapp --restart unless-stopped -p 8080:80 -v webdata:/var/www/html nginx:alpine',
      },
    ],
    references: [
      {
        title: { de: 'Hypervisor (Typ 1 vs. Typ 2) & Hardware-Virtualisierung', en: 'Hypervisor & Virtualization' },
        url: 'https://de.wikipedia.org/wiki/Hypervisor',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Containervirtualisierung (Docker, Namespaces, cgroups)', en: 'OS-Level Virtualization' },
        url: 'https://de.wikipedia.org/wiki/Containervirtualisierung',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Kubernetes — Container-Orchestrierung', en: 'Kubernetes' },
        url: 'https://de.wikipedia.org/wiki/Kubernetes',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_s2_cloud_iac_rest: {
    extraReadingSections: [
      {
        heading: {
          de: 'Cloud-Servicemodelle (IaaS, PaaS, SaaS), Shared Responsibility & Cloud-Typen',
          en: 'Cloud Service Models (IaaS, PaaS, SaaS), Shared Responsibility & Deployment Models',
        },
        paragraphs: [
          {
            de: 'Cloud Computing nach NIST-Definition (SP 800-145) zeichnet sich durch fünf Merkmale aus: On-Demand Self-Service, Broad Network Access, Resource Pooling, Rapid Elasticity (automatisches Hoch-/Herunterskalieren) und Measured Service (nutzungsabhängige Abrechnung Pay-per-Use, Wechsel von CapEx zu OpEx). Das „Shared Responsibility Model“ klärt, wer für Sicherheit haftet: Der Cloud-Anbieter sichert die Infrastruktur („Security OF the Cloud“), der Kunde bleibt jedoch IMMER verantwortlich für seine Daten, Identitäten/IAM-Rechte, DSGVO-Konformität (AVV + EU-Rechenzentrum!) und Konfiguration („Security IN the Cloud“).',
            en: 'NIST defines cloud computing by on-demand self-service, pooling, rapid elasticity, and metered Pay-per-Use (OpEx vs. CapEx). Under Shared Responsibility, the provider secures the underlying cloud, while the customer always owns data security, IAM access control, and GDPR compliance.',
          },
          {
            de: 'Bei den Bereitstellungsmodellen unterscheidet man Public Cloud (mandantenfähige Infrastruktur wie AWS, Azure, GCP, IONOS), Private Cloud (exklusiv für ein Unternehmen — on-premise oder gehostet), Hybrid Cloud (Kopplung von lokalem RZ + Public Cloud z. B. für Backup oder Lastspitzen) und Multi-Cloud (Verteilung auf mehrere Anbieter zur Vermeidung von Vendor Lock-in).',
            en: 'Deployment models include Public Cloud (multi-tenant AWS/Azure/GCP), Private Cloud (dedicated infrastructure), Hybrid Cloud (on-prem + cloud), and Multi-Cloud (mitigating vendor lock-in).',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Verantwortungsabgrenzung: On-Premises vs. IaaS vs. PaaS vs. SaaS',
            en: 'Responsibility Matrix: On-Premises vs. IaaS vs. PaaS vs. SaaS',
          },
          headers: [
            { de: 'Ebene', en: 'Layer' },
            { de: 'On-Premises', en: 'On-Prem' },
            { de: 'IaaS (z. B. EC2/VM)', en: 'IaaS' },
            { de: 'PaaS (z. B. App Service)', en: 'PaaS' },
            { de: 'SaaS (z. B. M365)', en: 'SaaS' },
          ],
          rows: [
            [{ de: 'Daten & Identitäten (IAM)', en: 'Data & IAM' }, { de: 'Kunde', en: 'Customer' }, { de: 'Kunde', en: 'Customer' }, { de: 'Kunde', en: 'Customer' }, { de: 'Kunde', en: 'Customer' }],
            [{ de: 'Anwendung & Code', en: 'Application' }, { de: 'Kunde', en: 'Customer' }, { de: 'Kunde', en: 'Customer' }, { de: 'Kunde', en: 'Customer' }, { de: 'Anbieter', en: 'Provider' }],
            [{ de: 'OS, Patches & Runtime', en: 'OS & Runtime' }, { de: 'Kunde', en: 'Customer' }, { de: 'Kunde', en: 'Customer' }, { de: 'Anbieter', en: 'Provider' }, { de: 'Anbieter', en: 'Provider' }],
            [{ de: 'Hypervisor, Server, Netz, RZ', en: 'Hardware & DC' }, { de: 'Kunde', en: 'Customer' }, { de: 'Anbieter', en: 'Provider' }, { de: 'Anbieter', en: 'Provider' }, { de: 'Anbieter', en: 'Provider' }],
          ],
        },
      },
      {
        heading: {
          de: 'Infrastructure as Code (Terraform / Ansible), Idempotenz & REST-APIs (HTTP/JSON)',
          en: 'Infrastructure as Code (Terraform / Ansible), Idempotency & REST APIs',
        },
        paragraphs: [
          {
            de: 'Infrastructure as Code (IaC) ersetzt fehleranfällige Handklicks durch versionierten, wiederholbaren Code im Git-Repository. Terraform / OpenTofu provisioniert deklarativ ganze Cloud-Netze und Server; Ansible konfiguriert agentenlos per SSH Betriebssysteme und Dienste über YAML-Playbooks. Schlüsselprinzip ist Idempotenz: Läuft ein Ansible-Playbook zehnmal hintereinander, ist das System zehnmal exakt im identischen Soll-Zustand, ohne beim zweiten Lauf Fehler zu werfen oder Zeilen doppelt einzufügen.',
            en: 'IaC manages infrastructure via Git-versioned code: Terraform provisions cloud resources declaratively, while agentless Ansible configures OSes over SSH via YAML playbooks. Idempotency guarantees re-running a playbook always converges to the exact desired state safely.',
          },
          {
            de: 'RESTful APIs (Representational State Transfer) sind die universelle Schnittstelle zwischen Cloud, Monitoring und Skripten: Sie sind zustandslos (stateless — jeder Request enthält sein Bearer-Token/API-Key), adressieren Ressourcen als Substantive (/api/v1/servers/42) und bilden CRUD-Operationen auf HTTP-Methoden ab: GET (Lesen, 200 OK), POST (Erzeugen, 201 Created), PUT/PATCH (Ändern), DELETE (Löschen, 204 No Content). Wichtige Fehlercodes: 400 Bad Request, 401 Unauthorized (nicht authentifiziert), 403 Forbidden (keine Berechtigung), 404 Not Found, 429 Too Many Requests, 500/503 Serverfehler.',
            en: 'REST APIs are stateless, model resources as URI nouns (/api/v1/servers/42), and map CRUD to HTTP verbs (GET 200, POST 201, PUT/PATCH, DELETE 204). Know status codes: 401 Unauthorized vs. 403 Forbidden vs. 404 Not Found vs. 500/503.',
          },
        ],
        formulaOrCommand:
          'curl -s -X POST https://api.example.internal/v1/hosts \\\n  -H "Authorization: Bearer $API_TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d \'{"hostname":"web-03","vlan":20}\'',
      },
    ],
    references: [
      {
        title: { de: 'Cloud Computing — IaaS, PaaS, SaaS & Bereitstellungsmodelle', en: 'Cloud Computing' },
        url: 'https://de.wikipedia.org/wiki/Cloud_Computing',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Infrastructure as Code (IaC) & Ansible', en: 'Infrastructure as Code' },
        url: 'https://de.wikipedia.org/wiki/Infrastructure_as_Code',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Representational State Transfer (REST) & HTTP-Statuscodes (RFC 9110)', en: 'REST & HTTP Semantics' },
        url: 'https://de.wikipedia.org/wiki/Representational_State_Transfer',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_m5_raid_backup: {
    extraReadingSections: [
      {
        heading: {
          de: 'RAID-Level mathematisch: Nutzkapazität, Parität, Ausfalltoleranz & Write Penalty',
          en: 'RAID Math: Usable Capacity, Parity, Fault Tolerance & Write Penalty',
        },
        paragraphs: [
          {
            de: 'RAID (Redundant Array of Independent Disks) kombiniert mehrere physische Laufwerke zu einem logischen Verbund für höhere Performance und/oder Ausfallsicherheit (Verfügbarkeit). Die wichtigste IHK-Regel vorab: RAID ersetzt NIEMALS ein Backup! Löscht ein Nutzer eine Datei versehentlich oder verschlüsselt Ransomware den Dateiserver, spiegelt RAID diesen Schaden binnen Millisekunden auf alle Platten.',
            en: 'RAID combines disks for throughput and hardware availability — but NEVER replaces backups: accidental deletion or ransomware replicates across every RAID disk in milliseconds.',
          },
          {
            de: 'Bei RAID 5 wird Parität über bitweises XOR rotierend auf alle n Platten verteilt (Nutzkapazität = (n − 1) · kleinste Platte, 1 Platte darf ausfallen). Bei großen Festplatten (> 8–12 TB) dauert der RAID-5-Rebuild nach einem Ausfall oft 24+ Stunden unter Volllast — das Risiko eines zweiten Plattenausfalls oder unkorrigierbaren Lesefehlers (URE) während des Rebuilds ist enorm! Deshalb setzen moderne Rechenzentren bei großen HDDs zwingend auf RAID 6 (doppelte Parität, 2 Platten Ausfalltoleranz) oder RAID 10 (gespiegelte Stripes, sehr schnelle Schreib-IOPS ohne Paritäts-Write-Penalty).',
            en: 'RAID 5 stripes single XOR parity across n disks ((n−1)×size, 1 disk failure). With huge >8 TB drives, long rebuild windows raise the risk of a second failure or URE — so enterprises prefer RAID 6 (dual parity, 2 failures) or RAID 10 (fast random writes without parity write penalty).',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'RAID-Level im exakten Vergleich (n = Anzahl identischer Platten der Größe C)',
            en: 'RAID Levels Compared (n disks of capacity C)',
          },
          headers: [
            { de: 'RAID', en: 'RAID' },
            { de: 'Min. n', en: 'Min n' },
            { de: 'Nutzkapazität', en: 'Usable Capacity' },
            { de: 'Ausfalltoleranz', en: 'Fault Tolerance' },
            { de: 'Typischer Einsatz', en: 'Typical Use' },
          ],
          rows: [
            [{ de: 'RAID 0 (Striping)', en: 'RAID 0' }, { de: '2', en: '2' }, { de: 'n · C (100 %)', en: 'n · C (100%)' }, { de: '0 (keine Redundanz!)', en: '0 (none!)' }, { de: 'Temporärer Cache / Video-Scratch', en: 'Scratch / temp cache only' }],
            [{ de: 'RAID 1 (Mirroring)', en: 'RAID 1' }, { de: '2', en: '2' }, { de: '1 · C (50 %)', en: '1 · C (50%)' }, { de: 'n − 1 Platten', en: 'n − 1 disks' }, { de: 'OS-Boot-Partitionen, kleine Server', en: 'OS boot disks, small servers' }],
            [{ de: 'RAID 5 (Striping + 1× Parität)', en: 'RAID 5' }, { de: '3', en: '3' }, { de: '(n − 1) · C', en: '(n − 1) · C' }, { de: '1 Platte', en: '1 disk' }, { de: 'Leselastige Dateiserver / SSD-Arrays', en: 'Read-heavy file/SSD arrays' }],
            [{ de: 'RAID 6 (Striping + 2× Parität)', en: 'RAID 6' }, { de: '4', en: '4' }, { de: '(n − 2) · C', en: '(n − 2) · C' }, { de: '2 beliebige Platten', en: 'Any 2 disks' }, { de: 'Große HDD-Storage-Arrays & Archive', en: 'Large-capacity HDD arrays' }],
            [{ de: 'RAID 10 (1+0)', en: 'RAID 10' }, { de: '4 (gerade)', en: '4 (even)' }, { de: '(n / 2) · C (50 %)', en: '(n / 2) · C (50%)' }, { de: '1 je Spiegelpaar', en: '1 per mirror pair' }, { de: 'Datenbanken (SQL), VM-Storage (hohe IOPS)', en: 'Databases, high-IOPS VM storage' }],
          ],
        },
      },
      {
        heading: {
          de: 'Backup-Strategien (Voll, Inkrementell, Differenziell), 3-2-1-1-0 & RPO/RTO',
          en: 'Backup Types (Full, Incremental, Differential), 3-2-1-1-0 & RPO/RTO',
        },
        paragraphs: [
          {
            de: 'Die drei klassischen Sicherungsarten unterscheiden sich über das Archiv-Bit / Änderungs-Tracking: Eine Vollsicherung sichert alles (langsam, viel Platz, schnellster Restore: 1 Satz). Eine inkrementelle Sicherung sichert nur Änderungen seit dem LETZTEN Backup (sehr schnell & sparsam, aber Restore benötigt die Vollsicherung + ALLE Inkremente lückenlos — fehlt ein Glied, bricht die Kette!). Eine differenzielle Sicherung sichert alle Änderungen seit der letzten VOLLSICHERUNG (wächst täglich, aber Restore braucht immer genau 2 Sätze: letzte Voll + letzte Diff!).',
            en: 'Full backups copy everything (1-step restore). Incremental backups save changes since the LAST backup (fast/compact, but restoring needs Full + every single increment). Differential backups save changes since the last FULL backup (grows daily, restores in just 2 steps: Full + latest Diff).',
          },
          {
            de: 'Gegen moderne Ransomware erweitert das BSI die klassische 3-2-1-Regel zur 3-2-1-1-0-Regel: 3 Datenkopien auf 2 Medientypen, 1 Kopie außer Haus (Offsite), 1 Kopie unveränderlich (Immutable / Air-Gapped / Offline-Tape) und 0 Fehler durch regelmäßige, dokumentierte Restore-Tests! Zwei Business-Continuity-Kennzahlen steuern das Design: RPO (Recovery Point Objective = maximal tolerierbarer Datenverlust in Zeit, z. B. 15 Min. → Taktung der Backups) und RTO (Recovery Time Objective = maximal tolerierbare Ausfallzeit bis Wiederanlauf).',
            en: 'To survive ransomware, the modern 3-2-1-1-0 rule mandates 3 copies, 2 media types, 1 offsite, 1 offline/immutable, and 0 errors verified by periodic restore drills. RPO defines max acceptable data loss (backup frequency); RTO defines max acceptable downtime.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'RAID (Redundant Array of Independent Disks)', en: 'RAID Overview' },
        url: 'https://de.wikipedia.org/wiki/RAID',
        source: 'Wikipedia (DE)',
        summary: { de: 'Alle RAID-Level, Paritätsberechnung, Hot-Spare und Vergleichstabellen.', en: 'All RAID levels, parity math, hot spares, and comparisons.' },
      },
      {
        title: { de: 'Datensicherung — Voll, Inkrementell, Differenziell & GFS-Prinzip', en: 'Backup Strategies' },
        url: 'https://de.wikipedia.org/wiki/Datensicherung',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'BSI: Datensicherung & Schutz vor Ransomware', en: 'BSI Backup Recommendations' },
        url: 'https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Informationen-und-Empfehlungen/Ransomware/ransomware_node.html',
        source: 'BSI',
      },
    ],
  },

  les_m6_firewall_dmz: {
    extraReadingSections: [
      {
        heading: {
          de: 'Firewall-Generationen, Regelauswertung (First-Match) & zweistufige DMZ',
          en: 'Firewall Generations, First-Match Evaluation & Dual-Firewall DMZ',
        },
        paragraphs: [
          {
            de: 'Firewalls entwickelten sich über drei Generationen: (1) Stateless Paketfilter prüfen jedes Paket isoliert anhand von IP/Port (OSI L3/4) — schnell, aber blind für Sitzungen. (2) Stateful Inspection Firewalls führen eine State-Table aller aufgebauten Verbindungen, sodass Antwortpakete zu erlaubten ausgehenden Anfragen automatisch passieren dürfen. (3) Next-Generation Firewalls (NGFW) & Application-Level-Gateways (Proxy/WAF) inspizieren tief bis Schicht 7 (DPI, TLS-Inspection, IPS/IDS-Signaturen, Benutzer-Identität).',
            en: 'Firewalls evolved from Stateless packet filters (L3/4 only) to Stateful Inspection (connection state table) to Next-Generation Firewalls (NGFW / Proxy / WAF with Layer-7 Deep Packet Inspection and IPS).',
          },
          {
            de: 'Bei der Regelauswertung gilt stets „Top-Down / First-Match“ (die erste passende Regel gewinnt!) kombiniert mit „Implicit Deny Any“ (Whitelisting: Alles, was nicht explizit erlaubt ist, wird am Ende verworfen). Die hochverfügbare zweistufige DMZ (BSI-Empfehlung: äußere + innere Firewall, idealerweise von zwei verschiedenen Herstellern!) isoliert öffentlich erreichbare Server (Webserver, Reverse Proxy, Mail-Relay): Internet → DMZ ist nur auf Port 443/25 erlaubt; direkte Verbindungen Internet → LAN und DMZ → LAN sind verboten (Datenbankzugriffe ggf. nur über strikt gehärtete einzelne Ports).',
            en: 'Firewall rules evaluate Top-Down (First-Match) ending with Implicit Deny Any (default-deny whitelist). A dual-firewall DMZ (outer + inner firewall, ideally multi-vendor per BSI) isolates public-facing servers so a compromised DMZ host cannot directly reach the internal LAN.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'VPN-Protokolle im Technikvergleich: IPsec vs. WireGuard vs. OpenVPN',
            en: 'VPN Protocol Comparison: IPsec vs. WireGuard vs. OpenVPN',
          },
          headers: [
            { de: 'Protokoll', en: 'Protocol' },
            { de: 'OSI-Schicht & Ports', en: 'Layer & Ports' },
            { de: 'Stärken & typischer Einsatz', en: 'Strengths & Typical Use' },
          ],
          rows: [
            [{ de: 'IPsec (IKEv2 + ESP)', en: 'IPsec (IKEv2/ESP)' }, { de: 'L3 · UDP 500/4500, Proto 50', en: 'L3 · UDP 500/4500, ESP' }, { de: 'Industriestandard für Site-to-Site-Standortkopplung (Tunnel- vs. Transportmodus)', en: 'Enterprise Site-to-Site standard (Tunnel vs. Transport mode)' }],
            [{ de: 'WireGuard', en: 'WireGuard' }, { de: 'L3 · UDP (z. B. 51820)', en: 'L3 · UDP 51820' }, { de: 'Minimaler Kernel-Code, moderne Krypto (ChaCha20, Curve25519), blitzschnell & Roaming-stark', en: 'Tiny kernel codebase, modern crypto, ultra-fast roaming' }],
            [{ de: 'SSL/TLS-VPN (OpenVPN)', en: 'SSL/TLS VPN' }, { de: 'L4/L7 · TCP/UDP 443/1194', en: 'L4/7 · TCP/UDP 443/1194' }, { de: 'Roadwarrior-Client-Zugang (funktioniert über TCP 443 auch hinter Hotel-Firewalls)', en: 'Remote access (traverses restrictive firewalls on TCP 443)' }],
          ],
        },
      },
      {
        heading: {
          de: 'Zero Trust Architecture (NIST SP 800-207) & Mikrosegmentierung',
          en: 'Zero Trust Architecture (NIST SP 800-207) & Micro-Segmentation',
        },
        paragraphs: [
          {
            de: 'Das klassische „Burg-und-Burggraben“-Modell (außen böse, innen im LAN alles vertrauenswürdig) scheitert an Cloud-Apps, Homeoffice und Phishing (Lateral Movement im Innennetz). Zero Trust folgt dem Leitprinzip „Never trust, always verify“: Jeder Zugriff wird unabhängig vom Standort jedes Mal neu anhand von starker Identität (MFA), Gerätezustand (Compliance/Patch-Level) und minimalen Rechten (Least Privilege) geprüft; interne Servernetze werden per Mikrosegmentierung (VLANs + Ost-West-Firewalls) gegeneinander abgeschottet.',
            en: 'Zero Trust replaces perimeter trust with "Never trust, always verify": every request is continuously authenticated and authorized by identity (MFA), device health, and least privilege, while east-west micro-segmentation blocks lateral movement.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Demilitarisierte Zone (DMZ) & Firewall-Architekturen', en: 'DMZ & Firewall Architecture' },
        url: 'https://de.wikipedia.org/wiki/Demilitarisierte_Zone_(Informatik)',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'IPsec — AH, ESP, Tunnel- und Transportmodus', en: 'IPsec Overview' },
        url: 'https://de.wikipedia.org/wiki/IPsec',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Zero-Trust-Sicherheitsmodell', en: 'Zero Trust Architecture' },
        url: 'https://de.wikipedia.org/wiki/Zero-Trust-Sicherheitsmodell',
        source: 'Wikipedia (DE)',
      },
    ],
  },

  les_m6_crypto_pki: {
    extraReadingSections: [
      {
        heading: {
          de: 'Symmetrisch, Asymmetrisch, Hybrid & Kryptografische Hashfunktionen',
          en: 'Symmetric, Asymmetric, Hybrid Encryption & Cryptographic Hashes',
        },
        paragraphs: [
          {
            de: 'Moderne Kryptografie kombiniert drei mathematische Werkzeugkästen, weil jeder eine andere Stärke hat: Symmetrische Verfahren (AES-256-GCM, ChaCha20-Poly1305) nutzen denselben geheimen Schlüssel zum Ver- und Entschlüsseln und erreichen per CPU-Hardwarebeschleunigung (AES-NI) mehrere GB/s — haben aber das Schlüsselaustauschproblem. Asymmetrische Verfahren (RSA ≥ 3072 Bit, Elliptic Curve ECC / Curve25519) nutzen ein mathematisch verknüpftes Schlüsselpaar (Public Key & Private Key), lösen das Austauschproblem und ermöglichen digitale Signaturen, sind aber tausendfach langsamer.',
            en: 'Modern cryptography unites three primitives: Symmetric ciphers (AES-256-GCM, ChaCha20) encrypt bulk traffic at multi-GB/s speeds; Asymmetric algorithms (RSA ≥ 3072-bit, ECC/Curve25519) solve key exchange and digital signatures; Hybrid protocols (TLS, SSH, PGP) combine both.',
          },
          {
            de: 'Deshalb arbeiten TLS, SSH, S/MIME und PGP ausnahmslos HYBRID: Asymmetrische Kryptografie (bzw. Ephemeral Diffie-Hellman ECDHE für Perfect Forward Secrecy) handelt blitzschnell einen einmaligen symmetrischen Sitzungsschlüssel aus, mit dem anschließend alle Nutzdaten per AES-GCM verschlüsselt werden. Kryptografische Einweg-Hashfunktionen (SHA-256, SHA-3 — niemals mehr MD5 oder SHA-1!) erzeugen einen eindeutigen Fingerabdruck fester Länge für Integritätsprüfung und digitale Signaturen. Merksatz für die IHK-Prüfung: Verschlüsseln = mit PUBLIC KEY des Empfängers (nur er kann mit seinem Private Key lesen); Signieren = Hash mit PRIVATE KEY des Absenders (jeder kann mit dessen Public Key Echtheit & Integrität prüfen)!',
            en: 'Exam golden rule: Encrypt with the RECIPIENT’S Public Key (confidentiality); Sign a SHA-256 hash with the SENDER’S Private Key (authenticity, integrity, non-repudiation). Never use broken MD5 or SHA-1.',
          },
        ],
        comparisonTable: {
          caption: {
            de: 'Kryptografische Verfahren & aktuelle BSI-Empfehlungen (TR-02102)',
            en: 'Cryptographic Primitives & Current Standards',
          },
          headers: [
            { de: 'Klasse', en: 'Category' },
            { de: 'Empfohlene Algorithmen', en: 'Recommended Algorithms' },
            { de: 'Veraltet / Unsicher (Verboten!)', en: 'Deprecated / Broken' },
          ],
          rows: [
            [{ de: 'Symmetrisch', en: 'Symmetric' }, { de: 'AES-128 / AES-256 (GCM, XTS), ChaCha20', en: 'AES-128/256-GCM, ChaCha20' }, { de: 'DES, 3DES, RC4, ECB-Modus', en: 'DES, 3DES, RC4, ECB mode' }],
            [{ de: 'Asymmetrisch & KEX', en: 'Asymmetric / KEX' }, { de: 'ECDSA / Ed25519, ECDHE (X25519), RSA ≥ 3072 Bit', en: 'Ed25519, ECDHE, RSA ≥ 3072' }, { de: 'RSA 1024 Bit, statisches DH', en: 'RSA 1024-bit, weak DH' }],
            [{ de: 'Hashfunktionen', en: 'Hash Functions' }, { de: 'SHA-256, SHA-384, SHA-512, SHA-3', en: 'SHA-256/384/512, SHA-3' }, { de: 'MD5, SHA-1 (Kollisionen!)', en: 'MD5, SHA-1 (collisions!)' }],
            [{ de: 'Passwort-Hashing (KDF)', en: 'Password KDF' }, { de: 'Argon2id, scrypt, bcrypt (+ eindeutiger Salt!)', en: 'Argon2id, scrypt, bcrypt (+ Salt)' }, { de: 'Klartext, ungesalzener SHA-256/MD5', en: 'Plaintext, unsalted fast hashes' }],
          ],
        },
      },
      {
        heading: {
          de: 'Public Key Infrastructure (PKI), X.509-Zertifikatskette & Sperrprüfung (OCSP)',
          en: 'Public Key Infrastructure (PKI), X.509 Chains & Revocation (CRL/OCSP)',
        },
        paragraphs: [
          {
            de: 'Woher weiß dein Browser, dass der Public Key von „bank.de“ wirklich der Bank gehört und nicht einem Man-in-the-Middle-Angreifer? Diese Vertrauensfrage löst eine PKI mittels digitaler X.509-Zertifikate: Eine vertrauenswürdige Zertifizierungsstelle (Certificate Authority, CA) prüft die Identität des Domaininhabers (DV, OV oder EV) und signiert dessen Public Key mit ihrem eigenen Private Key. Der Browser verifiziert die Vertrauenskette (Chain of Trust): End-Zertifikat → Intermediate CA → Root CA (vorinstalliert im OS/Browser-Trust-Store). Kompromittierte Zertifikate werden vor Ablauf über Sperrlisten (CRL) oder OCSP / OCSP Stapling ungültig gemacht.',
            en: 'A PKI binds identities to public keys via X.509 certificates signed by trusted Certificate Authorities (CAs). Browsers validate the Chain of Trust (Leaf → Intermediate CA → Root CA) and check revocation status via CRLs or OCSP Stapling.',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Public-Key-Infrastruktur (PKI) & X.509-Zertifikate', en: 'Public Key Infrastructure (PKI)' },
        url: 'https://de.wikipedia.org/wiki/Public-Key-Infrastruktur',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'Hybride Verschlüsselung & Digitale Signatur', en: 'Hybrid Cryptosystem' },
        url: 'https://de.wikipedia.org/wiki/Hybride_Verschl%C3%BCsselung',
        source: 'Wikipedia (DE)',
      },
      {
        title: { de: 'BSI Technische Richtlinie TR-02102 (Kryptografische Verfahren)', en: 'BSI TR-02102 Crypto Guidelines' },
        url: 'https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/Technische-Richtlinien/TR-nach-Thema-sortiert/tr02102/tr02102_node.html',
        source: 'BSI',
      },
    ],
  },

  les_m7_sql_normalization: {
    extraReadingSections: [
      {
        heading: {
          de: 'Vom ER-Modell (Chen & Krähenfuß) zum relationalen Tabellenmodell',
          en: 'From ER Modeling (Chen & Crow’s Foot) to Relational Tables',
        },
        paragraphs: [
          {
            de: 'Vor dem ersten CREATE TABLE entwirft man ein konzeptionelles Entity-Relationship-Modell (ERM): Entitätstypen (Rechtecke, z. B. Kunde, Bestellung, Artikel) besitzen Attribute (Ovale, Primärschlüssel unterstrichen) und stehen über Beziehungstypen (Rauten) in Kardinalitäten zueinander (1:1, 1:n, m:n). Bei der Überführung ins relationale Modell gelten drei mechanische Regeln, die in jeder AP2-Prüfung Punkte bringen:',
            en: 'Before writing DDL, design an Entity-Relationship Model defining entities, attributes, and cardinalities (1:1, 1:n, m:n). Translating an ERM to relational tables obeys three exact rules:',
          },
        ],
        bulletPoints: [
          { de: '1:n-Beziehung (z. B. 1 Kunde hat n Bestellungen): Der Primärschlüssel (PK) der „1“-Seite wandert als Fremdschlüssel (FK) in die Tabelle der „n“-Seite (Bestellung erhält FK kunden_id).', en: '1:n relationship: Place the "1"-side Primary Key as a Foreign Key in the "n"-side table.' },
          { de: 'm:n-Beziehung (z. B. n Bestellungen enthalten m Artikel): Muss zwingend in eine eigene Zwischentabelle (Assoziationstabelle, z. B. Bestellposition) aufgelöst werden, die beide Primärschlüssel als Fremdschlüssel aufnimmt — plus eventuelle Beziehungsattribute wie „menge“ oder „einzelpreis“!', en: 'm:n relationship: Always resolve via a junction table holding both foreign keys plus relationship attributes (e.g., quantity, unit_price).' },
          { de: 'Referenzielle Integrität: Ein Fremdschlüssel darf nur auf einen tatsächlich existierenden Primärschlüssel verweisen (oder NULL sein); ON DELETE RESTRICT/CASCADE steuert das Löschverhalten.', en: 'Referential Integrity ensures every Foreign Key points to an existing Primary Key (governed by ON DELETE RESTRICT/CASCADE).' },
        ],
        comparisonTable: {
          caption: {
            de: 'Die 3 Normalformen (1NF → 2NF → 3NF) & beseitigte Anomalien',
            en: 'The Three Normal Forms (1NF → 2NF → 3NF) & Anomalies Prevented',
          },
          headers: [
            { de: 'Stufe', en: 'Normal Form' },
            { de: 'Bedingung', en: 'Rule' },
            { de: 'Typischer Verstoß & Lösung', en: 'Typical Violation & Fix' },
          ],
          rows: [
            [{ de: '1. NF (1NF)', en: '1NF' }, { de: 'Alle Attributwerte sind atomar (nicht weiter sinnvoll zerlegbar), keine Wiederholungsgruppen', en: 'Atomic values only, no repeating lists' }, { de: '„10115 Berlin“ oder „Tel1, Tel2“ → aufteilen in PLZ + Ort bzw. eigene Telefon-Tabelle', en: 'Split "ZIP City" into separate atomic columns' }],
            [{ de: '2. NF (2NF)', en: '2NF' }, { de: '1NF + jedes Nichtschlüsselattribut ist VOLL funktional abhängig vom gesamten zusammengesetzten PK', en: '1NF + no partial dependency on composite PK' }, { de: 'In (Bestell_ID, Artikel_ID) hängt Artikelname nur an Artikel_ID → auslagern in Artikel-Tabelle!', en: 'Move item_name depending only on item_id into Items table' }],
            [{ de: '3. NF (3NF)', en: '3NF' }, { de: '2NF + keine transitiven Abhängigkeiten (Nichtschlüsselattribut → Nichtschlüsselattribut)', en: '2NF + no transitive non-key dependencies' }, { de: 'Kunden_ID → PLZ → Ort → eigene PLZ-Ort-Tabelle auslagern!', en: 'Extract ZIP → City into its own lookup table' }],
          ],
        },
      },
      {
        heading: {
          de: 'Datenbankanomalien (Einfüge-, Änderungs-, Löschanomalie) & bewusste Denormalisierung',
          en: 'Database Anomalies (Insert, Update, Delete) & Controlled Denormalization',
        },
        paragraphs: [
          {
            de: 'Ohne Normalisierung entstehen drei gefürchtete Anomalien: (1) Änderungsanomalie (Änderst du den Namen einer Abteilung nicht in allen 500 Mitarbeiterzeilen, entstehen widersprüchliche Daten), (2) Einfügeanomalie (eine neue Abteilung ohne Mitarbeiter kann nicht gespeichert werden) und (3) Löschanomalie (kündigt der letzte Mitarbeiter einer Abteilung, gehen die Abteilungsdaten mit verloren). In analytischen Data-Warehouses (OLAP) oder beim historischen Rechnungspreis (der Preis auf einer alten Rechnung darf sich nicht ändern, wenn der Artikel heute teurer wird!) wird dagegen bewusst kontrolliert denormalisiert.',
            en: 'Unnormalized tables suffer Update, Insertion, and Deletion anomalies. Yet controlled denormalization is intentional in OLAP reporting or historical invoices (storing frozen unit_price at purchase time so later catalog price changes never alter past invoices).',
          },
        ],
      },
    ],
    references: [
      {
        title: { de: 'Normalisierung (Datenbank) — 1NF, 2NF, 3NF & BCNF', en: 'Database Normalization' },
        url: 'https://de.wikipedia.org/wiki/Normalisierung_(Datenbank)',
        source: 'Wikipedia (DE)',
        summary: { de: 'Formale Definitionen mit durchgehenden Beispieltabellen von 0NF bis BCNF.', en: 'Formal rules and worked table transformations from 0NF to BCNF.' },
      },
      {
        title: { de: 'Entity-Relationship-Modell (ERM)', en: 'Entity-Relationship Model' },
        url: 'https://de.wikipedia.org/wiki/Entity-Relationship-Modell',
        source: 'Wikipedia (DE)',
      },
    ],
  },
};
