import type { LexikonEntry } from './lexikonTypes';

/**
 * Mega-Lexikon Teil 4:
 * Erweiterter A–Z Fachkatalog (40 vertiefende IHK-Oldenburg-Einträge zu
 * Netzwerk, Protokollen, IT-Sicherheit, DevOps, Storage, Hardware, BWL, VWL & Recht)
 */
export const LEXIKON_PART4_EXTENDED: LexikonEntry[] = [
  {
    id: 'lex_adressierungsarten',
    term: 'Adressierungsarten: Unicast, Broadcast, Multicast & Anycast',
    aliases: ['1:1', '1:alle', '1:n', 'FF:FF:FF:FF:FF:FF', 'ff02::1'],
    letter: 'A',
    category: 'net_protocols',
    examParts: ['AP1', 'AP2-T1'],
    lernfelder: ['LF 3', 'LF 9'],
    shortDef: 'Die vier Versandarten für Netzwerkpakete — von gezielter 1:1-Kommunikation bis zum nächstgelegenen Server per Anycast.',
    deepDive:
      'Unicast sendet 1:1 an genau einen Empfänger (z. B. HTTPS). Broadcast sendet 1:alle innerhalb der eigenen Broadcast-Domäne (IPv4 z. B. 255.255.255.255 oder Subnetz-Broadcast; Ethernet FF:FF:FF:FF:FF:FF — wird an Routern gestoppt! Bei IPv6 abgeschafft!). Multicast sendet 1:Gruppe nur an interessierte Empfänger (IPv4 224.0.0.0/4, IPv6 ff00::/8, z. B. IPTV, OSPF, NDP). Anycast (1:nächstgelegener aus einer Gruppe) weist mehreren geografisch verteilten Servern dieselbe IP zu — das Routing (BGP) leitet Anfragen automatisch zum topologisch nächsten Standort (z. B. DNS-Root-Server 8.8.8.8 / 1.1.1.1 und CDNs).',
    formulaOrSyntax:
      'Unicast = 1:1 | Broadcast = 1:alle (nur IPv4/L2) | Multicast = 1:Gruppe | Anycast = 1:nächster',
    examTrap:
      'IPv6 kennt KEINEN Broadcast mehr — alle Gruppenfunktionen (Router-Suche, Nachbarerkennung) laufen über Multicast!',
    relatedIds: ['lex_ipv4_cidr', 'lex_ipv6_adressen', 'lex_vlan_8021q'],
  },
  {
    id: 'lex_cicd_devops_iac',
    term: 'DevOps, Git, CI/CD-Pipelines & Infrastructure as Code (IaC)',
    aliases: ['Ansible', 'Terraform', 'Continuous Integration', 'Continuous Deployment', 'Versionierung'],
    letter: 'D',
    category: 'server_cloud',
    examParts: ['AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 5', 'LF 10'],
    shortDef: 'Automatisierte Software- und Infrastruktur-Bereitstellung durch Versionskontrolle (Git), automatisierte Build-/Test-Pipelines (CI/CD) und deklarativen Code (IaC).',
    deepDive:
      'Git verwaltet Quellcode und Konfigurationsdateien nachvollziehbar über Commits, Branches und Merge/Pull Requests. CI (Continuous Integration) baut und testet jede Code-Änderung automatisch (Unit-Tests, Linter, Security-Scan). CD (Continuous Delivery / Deployment) rollt getestete Artefakte automatisiert in Staging/Produktion aus. Infrastructure as Code (IaC) beschreibt Server, Netzwerke und Firewall-Regeln als versionierbaren Text-Code statt manueller Klick-Konfiguration: Terraform (deklaratives Provisioning von Cloud/VM-Ressourcen) und Ansible (agentenloses Konfigurationsmanagement via SSH/WinRM in YAML-Playbooks — idempotent!).',
    formulaOrSyntax:
      'Git-Workflow: git pull → git checkout -b feature → git add . → git commit -m "..." → git push\nIdempotenz (Ansible): Mehrfaches Ausführen eines Playbooks erzeugt exakt denselben Soll-Zustand!',
    examTrap:
      'Ansible benötigt KEINEN Agenten auf den Zielservern (arbeitet über SSH / WinRM) — ein häufig gefragter Vorteil in AP2!',
    relatedIds: ['lex_docker_kubernetes', 'lex_softwaretests'],
  },
  {
    id: 'lex_cluster_ha_splitbrain',
    term: 'Hochverfügbarkeits-Cluster (Active-Active, Active-Passive & Split-Brain)',
    aliases: ['Failover', 'Heartbeat', 'Quorum', 'Witness', 'SPOF', 'Fencing'],
    letter: 'H',
    category: 'server_cloud',
    examParts: ['AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 10'],
    shortDef: 'Zusammenschluss mehrerer Server-Knoten zur Eliminierung von Single Points of Failure (SPOF) inkl. Schutz vor Split-Brain-Zuständen.',
    deepDive:
      'In einem Active-Passive-Cluster (Failover-Cluster) übernimmt der Standby-Knoten erst bei Ausfall des aktiven Knotens (erkannt über redundante Heartbeat-Verbindungen). In einem Active-Active-Cluster verarbeiten alle Knoten gleichzeitig Last (Skalierung + Ausfallsicherheit). Gefürchtet ist der Split-Brain-Zustand: Bricht nur die Heartbeat-Leitung zwischen zwei gesunden Knoten ab, hält jeder sich für allein aktiv und schreibt gleichzeitig auf denselben Shared Storage → sofortige Datenkorruption! Lösung: Ungerade Knotenanzahl (z. B. 3 Nodes) oder ein dritter Quorum-Zeuge (Witness) + STONITH/Fencing (gezieltes Abschalten des isolierten Knotens über IPMI/iLO/iDRAC).',
    formulaOrSyntax:
      'Quorum-Mehrheit = floor(N / 2) + 1  (bei 3 Knoten: mind. 2 nötig)\nSPOF = Single Point of Failure (einzelne Komponente, deren Ausfall das Gesamtsystem lahmlegt)',
    examTrap:
      'Ein 2-Node-Cluster OHNE Witness/Quorum-Device ist anfällig für Split-Brain — immer 3 Nodes oder 2 Nodes + externen Witness planen!',
    relatedIds: ['lex_hochverfuegbarkeit_sla', 'lex_virtualisierung_hypervisor', 'lex_storage_das_nas_san'],
  },
  {
    id: 'lex_ddos_social_engineering',
    term: 'Angriffsarten: DDoS, Phishing, Social Engineering, MitM & Zero-Day',
    aliases: ['Ransomware', 'Trojaner', 'Wurm', 'Brute Force', 'Credential Stuffing', 'Supply Chain'],
    letter: 'A',
    category: 'security_dsgvo',
    examParts: ['AP1', 'AP2-T2'],
    lernfelder: ['LF 4', 'LF 11'],
    shortDef: 'Systematische Übersicht typischer Cyberangriffe gegen Menschen, Netzwerke und Software sowie wirksamer Gegenmaßnahmen.',
    deepDive:
      'Malware-Abgrenzung: Virus braucht eine Wirtsdatei und Nutzeraktion; Wurm verbreitet sich VOLLAUTOMATISCH über Netzwerk-Schwachstellen; Trojaner tarnt sich als nützliches Programm; Ransomware verschlüsselt Dateien zur Erpressung. Netzwerkangriffe: DoS/DDoS überlastet Bandbreite oder Dienste (Botnetz, SYN-Flood, DNS-Amplification → Abwehr: Rate Limiting, CDN/Scrubbing, Anycast); Man-in-the-Middle (MitM) schaltet sich unbemerkt dazwischen (ARP-Spoofing, Rogue AP → Abwehr: TLS/HSTS, 802.1X, DAI). Social Engineering (Phishing, Spear-Phishing, CEO-Fraud, Baiting, Tailgating) greift den Faktor Mensch an → Abwehr: Awareness-Schulungen, Vier-Augen-Prinzip, MFA (phishing-resistent: FIDO2!). Zero-Day bezeichnet eine noch unbekannte Sicherheitslücke ohne Hersteller-Patch.',
    formulaOrSyntax:
      'Virus (Wirtsdatei) vs. Wurm (selbstständig im Netz) vs. Trojaner (Tarnung)\nZero-Day = Sicherheitslücke ohne verfügbaren Patch (Tag 0)\nGegenmaßnahme Mensch: Security Awareness + MFA (FIDO2) + Least Privilege',
    examTrap:
      'Ein Antivirenprogramm allein erkennt Zero-Day-Angriffe über reine Signaturen NICHT — dafür braucht es Heuristik/Verhaltenserkennung (EDR), Netzwerksegmentierung und Least Privilege!',
    relatedIds: ['lex_schutzziele_cia', 'lex_mfa_authentifizierung', 'lex_patch_cve_cvss'],
  },
  {
    id: 'lex_dnssec_dot_doh',
    term: 'DNSSEC, DoT & DoH (Sicheres DNS)',
    aliases: ['DNS over TLS', 'DNS over HTTPS', 'Cache Poisoning', 'DNS-Spoofing'],
    letter: 'D',
    category: 'security_dsgvo',
    examParts: ['AP2-T2'],
    lernfelder: ['LF 9', 'LF 11'],
    shortDef: 'Sicherheits-Erweiterungen für DNS zum Schutz vor Manipulation (DNSSEC) und vor dem Mitlesen von Abfragen (DoT / DoH).',
    deepDive:
      'Klassisches DNS (UDP 53) ist unverschlüsselt und unsigniert — Angreifer können Antworten fälschen (DNS-Spoofing / Cache Poisoning) oder besuchte Domains mitlesen. DNSSEC signiert DNS-Einträge kryptografisch (RRSIG/DNSKEY) bis zur Root-Zone → sichert INTEGRITÄT & Authentizität, verschlüsselt aber NICHT! Für Vertraulichkeit der Abfrage sorgen DoT (DNS over TLS, eigener TCP-Port 853 — gut in Firewalls steuerbar) und DoH (DNS over HTTPS, Port 443 — tarnt sich als normaler Webtraffic, was in Firmennetzen die interne DNS-Filterung umgehen kann!).',
    formulaOrSyntax:
      'DNSSEC: Kryptografische Signatur (Integrität — KEINE Verschlüsselung!)\nDoT:    TCP Port 853 (DNS im TLS-Tunnel — für Admins gut filterbar)\nDoH:    TCP Port 443 (DNS in HTTPS — schwer von normalem Webtraffic trennbar)',
    examTrap:
      'Prüfungs-Klassiker: DNSSEC verschlüsselt DNS-Anfragen NICHT! Es prüft nur die Echtheit/Unverfälschtheit der Antwort.',
    relatedIds: ['lex_dns_records', 'lex_pki_zertifikate'],
  },
  {
    id: 'lex_erp_crm_dms_gobd',
    term: 'ERP, CRM, DMS & GoBD (Revisionssichere Archivierung)',
    aliases: ['Aufbewahrungsfristen', 'HGB', 'AO', 'WORM', 'Geschäftsprozesse'],
    letter: 'E',
    category: 'bwl_wiso_law',
    examParts: ['AP1', 'WiSo'],
    lernfelder: ['LF 1', 'LF 5'],
    shortDef: 'Zentrale betriebliche Anwendungssysteme sowie gesetzliche Pflichten zur unveränderbaren Archivierung steuerrelevanter digitaler Dokumente.',
    deepDive:
      'ERP (Enterprise Resource Planning, z. B. SAP, Odoo) steuert zentrale Unternehmensressourcen (Warenwirtschaft, Einkauf, Produktion, Finanzen, Personal). CRM (Customer Relationship Management) verwaltet Kundenbeziehungen, Vertriebs-Pipelines und Support-Historien. Ein DMS (Dokumentenmanagementsystem) digitalisiert, indexiert und archiviert Belege gemäß GoBD (Grundsätze zur ordnungsmäßigen Führung und Aufbewahrung von Büchern in elektronischer Form): Nachvollziehbarkeit, Vollständigkeit, Richtigkeit, Zeitgerechtigkeit, Ordnung und UNVERÄNDERBARKEIT (WORM / Protokollierung). Gesetzliche Aufbewahrungsfristen (§ 147 AO / § 257 HGB): Handels-/Geschäftsbriefe = 6 Jahre; Buchungsbelege, Rechnungen, Jahresabschlüsse = 8–10 Jahre (Hinweis: Rechnungen/Buchungsbelege durch BEG IV ab 2025 von 10 auf 8 Jahre verkürzt; Jahresabschlüsse/Bücher bleiben 10 Jahre!).',
    formulaOrSyntax:
      'ERP = Interne Ressourcen (Waren, Finanzen, HR)\nCRM = Kundenbeziehungen (Vertrieb, Marketing, Service)\nGoBD-Archiv: Unveränderbar (WORM), vollständig, maschinell auswertbar, Verfahrensdokumentation',
    examTrap:
      'Ein normales Windows-Netzlaufwerk mit PDF-Dateien ist NICHT GoBD-konform, weil Dateien dort unbemerkt geändert oder gelöscht werden können!',
    relatedIds: ['lex_backup_32110', 'lex_dsgvo_grundlagen'],
  },
  {
    id: 'lex_icmp_mtu_fragmentierung',
    term: 'ICMP, Ping, Traceroute, TTL & MTU-Fragmentierung',
    aliases: ['Echo Request', 'Time Exceeded', 'Path MTU Discovery', 'Jumbo Frames', '1500 Byte'],
    letter: 'I',
    category: 'net_protocols',
    examParts: ['AP1', 'AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 3', 'LF 9'],
    shortDef: 'Steuer- und Diagnoseprotokoll auf Layer 3 (ICMP) sowie maximale Nutzdatengröße je Ethernet-Frame (MTU = 1500 Byte).',
    deepDive:
      'ICMP (IPv4) bzw. ICMPv6 überträgt Fehler- und Diagnosemeldungen auf Layer 3 (kein Port — eigenes IP-Protokoll 1 bzw. 58!). `ping` sendet Echo Request und misst die Round-Trip-Time (RTT) bis zum Echo Reply. `tracert`/`traceroute` sendet Pakete mit schrittweise steigender TTL (1, 2, 3…): Jeder Router dekrementiert die TTL um 1 und sendet bei TTL = 0 ein „ICMP Time Exceeded“ zurück → macht jeden Hop sichtbar! Die Standard-Ethernet-MTU (Maximum Transmission Unit) beträgt 1.500 Byte Nutzlast (abzüglich 20 Byte IPv4 + 20 Byte TCP = 1.460 Byte MSS). Bei VPN-Tunneln oder PPPoE (1492 Byte) verkleinert der zusätzliche Tunnel-Header die verfügbare MTU → ohne Path MTU Discovery (PMTUD) drohen hängende Verbindungen!',
    formulaOrSyntax:
      'Standard-Ethernet MTU = 1.500 Byte | Jumbo Frames (SAN/iSCSI) = 9.000 Byte\nPPPoE (DSL) MTU = 1.492 Byte (8 Byte PPPoE-Header)\nIPv4 MSS = MTU − 20 (IP) − 20 (TCP) = 1.460 Byte',
    examTrap:
      'Komplettes Blockieren von ICMPv6 an einer Firewall bricht IPv6 komplett (NDP, SLAAC und Path MTU Discovery brauchen ICMPv6 zwingend)!',
    relatedIds: ['lex_ipv6_adressen', 'lex_osi_modell', 'lex_vpn_ipsec_wireguard'],
  },
  {
    id: 'lex_iso27001_nis2_kritis',
    term: 'ISMS, ISO/IEC 27001, NIS2 & KRITIS',
    aliases: ['PDCA-Zyklus', 'Deming-Kreis', 'Informationssicherheitsmanagementsystem', 'Meldepflicht'],
    letter: 'I',
    category: 'security_dsgvo',
    examParts: ['AP2-T2'],
    lernfelder: ['LF 4', 'LF 11'],
    shortDef: 'Internationale Norm (ISO 27001) und EU-Regulierung (NIS2 / KRITIS) für kontinuierliches Informationssicherheitsmanagement nach dem PDCA-Zyklus.',
    deepDive:
      'Ein ISMS (Information Security Management System) verankert IT-Sicherheit dauerhaft als Managementprozess nach dem PDCA-Zyklus (Plan → Do → Check → Act). ISO/IEC 27001 ist der weltweit anerkannte Zertifizierungsstandard; der BSI IT-Grundschutz ist in Deutschland vollständig kompatibel zur ISO 27001 und liefert zusätzlich konkrete technische Bausteine. KRITIS (Kritische Infrastrukturen: Energie, Wasser, Gesundheit, Finanzen, TK/IT) und die EU-Richtlinie NIS2 verpflichten besonders wichtige Unternehmen zu strengem Risikomanagement, Lieferkettensicherheit, Geschäftsleitungshaftung und gestuften Sicherheitsvorfall-Meldungen ans BSI (Frühwarnung binnen 24 Std., Bewertung binnen 72 Std.).',
    formulaOrSyntax:
      'PDCA-Zyklus: Plan (Konzept/Ziele) → Do (Umsetzen) → Check (Audit/Überprüfen) → Act (Verbessern)\nNIS2 Meldekette: 24 h Frühwarnung → 72 h Vorfallbewertung → 1 Monat Abschlussbericht',
    examTrap:
      'IT-Sicherheit ist niemals ein einmaliges Projekt, sondern ein kontinuierlicher Verbesserungsprozess (PDCA)!',
    relatedIds: ['lex_bsi_grundschutz', 'lex_dsgvo_grundlagen', 'lex_rpo_rto'],
  },
  {
    id: 'lex_jarbschg_jugendschutz',
    term: 'JArbSchG (Jugendarbeitsschutzgesetz)',
    aliases: ['Jugendliche', 'Unter 18', 'Pausen', 'Nachtruhe', 'Berufsschulanrechnung', 'Prüfungsfreistellung'],
    letter: 'J',
    category: 'bwl_wiso_law',
    examParts: ['WiSo'],
    lernfelder: ['LF 1'],
    shortDef: 'Besondere Schutzregeln für jugendliche Auszubildende unter 18 Jahren (Arbeitszeit, Pausen, Urlaub, Nachtruhe und Berufsschule).',
    deepDive:
      'Für Jugendliche (15 bis unter 18 Jahre) gelten deutlich strengere Regeln als im allgemeinen ArbZG: Max. 8 Stunden/Tag und 40 Stunden/Woche an max. 5 Tagen/Woche (Sa/So grundsätzlich frei). Ruhepausen: ab > 4,5 bis 6 Std. = 30 Min., ab > 6 Std. = 60 Min. (erste Pause spätestens nach 4,5 Std.!). Ununterbrochene Freizeit zwischen zwei Schichten: mind. 12 Stunden (Nachtruhe: 20:00 bis 06:00 Uhr grundsätzlich keine Arbeit). Mindesturlaub nach Alter zu Jahresbeginn: unter 16 = 30 Werktage, unter 17 = 27 Werktage, unter 18 = 25 Werktage. WICHTIG für ALLE Azubis (auch Volljährige seit BBiG-Reform 2020!): Freistellung am Arbeitstag unmittelbar VOR der schriftlichen Abschlussprüfung (AP1 & AP2)!',
    formulaOrSyntax:
      'JArbSchG (< 18 J.): max. 8 h/Tag · 40 h/Woche · 5 Tage · 12 h Ruhezeit · Nachtruhe 20–06 Uhr\nPausen (< 18 J.): > 4,5 h = 30 Min. | > 6 h = 60 Min.\n§ 15 BBiG (alle Azubis!): Freistellung am Tag vor der schriftlichen AP1 & AP2!',
    examTrap:
      'Volljährige Azubis (≥ 18) fallen NICHT mehr unter das JArbSchG (sondern unter ArbZG + BUrlG), behalten aber die Berufsschul- und Prüfungsfreistellung über § 15 BBiG!',
    relatedIds: ['lex_bbig_ausbildung', 'lex_arbeitsrecht_bgb_kschg'],
  },
  {
    id: 'lex_ki_eu_ai_act',
    term: 'Künstliche Intelligenz, LLM & EU AI Act (Risikoklassen)',
    aliases: ['Machine Learning', 'Halluzination', 'Prompt Injection', 'Schatten-KI', 'DSGVO & KI'],
    letter: 'K',
    category: 'security_dsgvo',
    examParts: ['AP1', 'AP2-T2'],
    lernfelder: ['LF 4', 'LF 11'],
    shortDef: 'Grundlagen generativer KI im IT-Betrieb, Sicherheitsrisiken (Datenabfluss, Prompt Injection) und die 4 Risikostufen des EU AI Act.',
    deepDive:
      'Der Einsatz von KI-Assistenten in Unternehmen berührt IT-Sicherheit und Datenschutz direkt: Werden personenbezogene Kundendaten oder Quellcode unkontrolliert in öffentliche KI-Chats kopiert („Schatten-KI“), drohen DSGVO-Verstöße und Abfluss von Geschäftsgeheimnissen! Gegenmaßnahmen: klare KI-Nutzungsrichtlinie, Enterprise-Instanzen mit AV-Vertrag ohne Training auf Kundendaten (oder lokale Open-Weights-Modelle On-Premises) und Prüfung von Ausgaben gegen Halluzinationen. Der EU AI Act teilt KI-Systeme in 4 Risikostufen ein: 1) Unannehmbares Risiko (verboten, z. B. Social Scoring), 2) Hohes Risiko (strenge Auflagen, z. B. Bewerber-Screening, Biometrie, KRITIS), 3) Begrenztes Risiko (Transparenzpflicht: Kennzeichnung als KI/Chatbot), 4) Minimales Risiko (z. B. Spam-Filter).',
    formulaOrSyntax:
      'EU AI Act Risikopyramide: Verboten → Hochrisiko (Auflagen) → Begrenzt (Transparenz) → Minimal\nPraxis-Schutz: Keine personenbezogenen/geheimen Daten in öffentliche KI-Dienste ohne AVV!',
    examTrap:
      'KI-Modelle geben statistisch wahrscheinliche Antworten, keine geprüften Fakten — bei kritischer Software/Recht ist immer menschliche Verifikation (Human-in-the-Loop) Pflicht!',
    relatedIds: ['lex_dsgvo_grundlagen', 'lex_cloud_service_modelle'],
  },
  {
    id: 'lex_softwarelizenzen',
    term: 'Softwarelizenzen: Open Source (GPL, MIT, Apache) vs. Proprietär & CALs',
    aliases: ['Copyleft', 'Freeware', 'Shareware', 'OEM', 'Volumenlizenz', 'Subscription', 'Urheberrecht'],
    letter: 'L',
    category: 'bwl_wiso_law',
    examParts: ['AP1', 'WiSo'],
    lernfelder: ['LF 2', 'LF 5'],
    shortDef: 'Nutzungsrechte für Software von proprietären Kauf-/Abo-/CAL-Modellen bis zu permissiven und Copyleft-Open-Source-Lizenzen.',
    deepDive:
      'Software ist nach dem Urheberrechtsgesetz (UrhG) automatisch geschützt — man kauft nicht die Software selbst, sondern ein Nutzungsrecht (Lizenz). Proprietäre Modelle: Retail/FPP (übertragbar), OEM/SB (günstiger, meist Hardware-gebunden), Volumenlizenzen / CALs (Client Access Licenses bei Windows Server: User-CAL pro Person vs. Device-CAL pro Gerät — bei Schichtbetrieb mit geteilten PCs ist Device-CAL günstiger; bei 1 Mitarbeiter mit PC+Laptop+Handy ist User-CAL günstiger!) und Subscription/SaaS (Mietmodell). Open-Source-Lizenzen legen den Quellcode offen: Permissive Lizenzen (MIT, BSD, Apache 2.0) erlauben die Einbindung auch in geschlossene kommerzielle Software. Strenges Copyleft (GNU GPL) verpflichtet hingegen dazu, abgeleitete/veröffentlichte Werke ebenfalls wieder unter GPL freizugeben!',
    formulaOrSyntax:
      'User-CAL:   günstiger bei 1 Mitarbeiter mit mehreren Geräten\nDevice-CAL: günstiger bei Schichtbetrieb (mehrere Mitarbeiter teilen sich 1 PC)\nPermissiv (MIT/Apache 2.0): kein Copyleft | Strenges Copyleft (GPL): Derivat muss wieder GPL sein!',
    examTrap:
      '„Open Source“ bedeutet NICHT automatisch „kostenlos ohne Pflichten“ und „Freeware“ ist NICHT Open Source (bei Freeware bleibt der Quellcode geschlossen)!',
    relatedIds: ['lex_vertragsrecht_bgb', 'lex_cloud_service_modelle'],
  },
  {
    id: 'lex_mac_switch_learning',
    term: 'MAC-Adresse (48 Bit) & Switch-Adresslernen (CAM-Tabelle)',
    aliases: ['OUI', 'Burned-In Address', 'Broadcast-MAC', 'Unicast', 'Flooding', 'Kollisionsdomäne'],
    letter: 'M',
    category: 'net_protocols',
    examParts: ['AP1', 'AP2-T1'],
    lernfelder: ['LF 3', 'LF 9'],
    shortDef: 'Weltweit eindeutige 48-Bit-Hardwareadresse auf OSI Layer 2 und die Funktionsweise eines Switches beim gezielten Weiterleiten von Frames.',
    deepDive:
      'Eine MAC-Adresse besteht aus 48 Bit (6 Byte = 12 Hex-Zeichen, z. B. `00:1A:2B:3C:4D:5E`): Die ersten 24 Bit sind die Herstellerkennung (OUI), die letzten 24 Bit die gerätespezifische Nummer. Ein Layer-2-Switch trennt Kollisionsdomänen (jeder Port ist eine eigene Kollisionsdomäne → Vollduplex ohne CSMA/CD!). Beim Empfang eines Frames lernt der Switch die QUELL-MAC zusammen mit dem Eingangsport in seiner MAC-Adresstabelle (CAM-Table). Kennt er die ZIEL-MAC, leitet er den Frame gezielt nur an diesen Port weiter (Forwarding); kennt er sie noch nicht (oder bei Broadcast FF:FF:FF:FF:FF:FF), flutet er ihn an alle anderen Ports desselben VLANs (Flooding).',
    formulaOrSyntax:
      'MAC = 48 Bit = 6 Byte (24 Bit OUI Hersteller + 24 Bit Geräte-ID)\nBroadcast-MAC = FF:FF:FF:FF:FF:FF\nSwitch trennt Kollisionsdomänen | Router/VLAN trennt Broadcast-Domänen!',
    examTrap:
      'Ein Switch lernt IMMER die QUELL-MAC-Adresse eines eingehenden Frames (nicht die Ziel-MAC)!',
    relatedIds: ['lex_osi_modell', 'lex_vlan_8021q', 'lex_arp_ndp'],
  },
  {
    id: 'lex_mfa_authentifizierung',
    term: 'Authentifizierung, MFA / 2FA, FIDO2 & Zero Trust',
    aliases: ['Wissen', 'Besitz', 'Inhärenz', 'Biometrie', 'TOTP', 'Passkey', 'Least Privilege'],
    letter: 'M',
    category: 'security_dsgvo',
    examParts: ['AP1', 'AP2-T2'],
    lernfelder: ['LF 4', 'LF 11'],
    shortDef: 'Sichere Identitätsprüfung durch Kombination mindestens zweier unabhängiger Faktoren sowie das moderne Zero-Trust-Sicherheitsmodell.',
    deepDive:
      'Echte Multi-Faktor-Authentifizierung (MFA) kombiniert mindestens ZWEI Faktoren aus UNTERSCHIEDLICHEN Kategorien: 1) Wissen (Passwort, PIN), 2) Besitz (Hardware-Token/YubiKey, Smartphone-Authenticator-App TOTP, Smartcard), 3) Inhärenz/Sein (Fingerabdruck, Gesichtserkennung). Zwei Passwörter hintereinander sind KEIN 2FA! Besonders stark gegen Phishing ist FIDO2/WebAuthn (Passkeys), weil der Token die exakte Domain kryptografisch prüft. Zero Trust („Never Trust, Always Verify“) verabschiedet sich vom alten „innen sicher, außen böse“-Denken: Jeder Zugriff — auch aus dem internen LAN — wird kontinuierlich authentifiziert, autorisiert (Least Privilege), verschlüsselt und per Mikrosegmentierung begrenzt.',
    formulaOrSyntax:
      '3 Faktoren: Wissen (Passwort) + Besitz (Token/App) + Inhärenz (Biometrie)\nAuthentifizierung = Wer bist du? (Login) | Autorisierung = Was darfst du? (Rechte)\nZero Trust: Explizit verifizieren · Least Privilege · Assume Breach',
    examTrap:
      'SMS-TAN gilt wegen SIM-Swapping und fehlender Transportverschlüsselung heute als schwacher zweiter Faktor — besser TOTP-App oder FIDO2-Hardware-Key empfehlen!',
    relatedIds: ['lex_8021x_nac', 'lex_oauth_oidc_sso', 'lex_ddos_social_engineering'],
  },
  {
    id: 'lex_nosql_cap',
    term: 'NoSQL-Datenbanken & CAP-Theorem',
    aliases: ['Document Store', 'Key-Value', 'Graphdatenbank', 'MongoDB', 'Redis', 'SQL vs NoSQL'],
    letter: 'N',
    category: 'db_dev_uml',
    examParts: ['AP2-T2'],
    lernfelder: ['LF 8'],
    shortDef: 'Nicht-relationale Datenbanksysteme für flexible Schemata und horizontale Skalierung sowie der fundamentale Zielkonflikt im CAP-Theorem.',
    deepDive:
      'Während relationale SQL-Datenbanken (PostgreSQL, MySQL, MSSQL) auf starre Tabellen, JOINs und strenge ACID-Konsistenz setzen (ideal für Buchhaltung, ERP, Aufträge), bieten NoSQL-Datenbanken flexible Schemata und extrem einfache horizontale Skalierung (Sharding). 4 Haupttypen: 1) Key-Value (Redis: ultraschnelles Caching/Sessions), 2) Dokumentenorientiert (MongoDB: JSON/BSON-Dokumente, ideal für Produktkataloge/CMS), 3) Spaltenorientiert (Cassandra: riesige Zeitreihen/IoT-Logs), 4) Graphdatenbanken (Neo4j: komplexe Netzwerke, Sozialgraphen, Routen). Das CAP-Theorem besagt, dass ein verteiltes System bei Netzwerkpartitionierung (P) nur entweder strikte Konsistenz (C) ODER volle Verfügbarkeit (A) garantieren kann.',
    formulaOrSyntax:
      'CAP-Theorem: Consistency (C) · Availability (A) · Partition Tolerance (P) → im Fehlerfall nur 2 von 3!\nSQL (RDBMS): festes Schema, JOINs, ACID | NoSQL: flexibles Schema, horizontale Skalierung, BASE',
    examTrap:
      'NoSQL bedeutet „Not only SQL“ — es ersetzt relationale Datenbanken nicht pauschal, sondern ergänzt sie für spezielle Workloads (Caching, unstrukturierte IoT-Daten)!',
    relatedIds: ['lex_acid_indizes', 'lex_sql_komplett'],
  },
  {
    id: 'lex_oauth_oidc_sso',
    term: 'OAuth 2.0, OpenID Connect (OIDC), JWT & Single Sign-On',
    aliases: ['Access Token', 'Identity Provider', 'SAML', 'Entra ID', 'Keycloak', 'Bearer Token'],
    letter: 'O',
    category: 'security_dsgvo',
    examParts: ['AP2-T2'],
    lernfelder: ['LF 8', 'LF 11'],
    shortDef: 'Moderne Web-Standards für delegierte Zugriffsberechtigungen (OAuth 2.0), Identitätsprüfung (OIDC) und unternehmensweites Single Sign-On.',
    deepDive:
      'OAuth 2.0 ist ein AUTORISIERUNGS-Protokoll: Eine App erhält über einen zentralen Authorization Server zeitlich begrenzte Access Tokens (oft als digital signierte JWTs: Header.Payload.Signature), ohne jemals das Passwort des Nutzers zu kennen. OpenID Connect (OIDC) setzt direkt auf OAuth 2.0 auf und ergänzt ein ID-Token für die AUTHENTIFIZIERUNG („Anmelden mit Firmenkonto / Entra ID / Keycloak“). SAML 2.0 ist das ältere, XML-basierte Enterprise-SSO-Pendant. Vorteil von zentralem SSO + MFA: Ein zentraler Identitätsanbieter (IdP) verwaltet Login-Regeln, und beim Ausscheiden eines Mitarbeiters sperrt ein Klick sofort den Zugang zu allen angebundenen SaaS- und internen Apps!',
    formulaOrSyntax:
      'OAuth 2.0 = Autorisierung (Access Token → Was darf die App?)\nOIDC      = Authentifizierung auf OAuth 2.0 (ID Token → Wer ist der User?)\nJWT       = Base64(Header) . Base64(Payload) . Signatur (Signiert, NICHT verschlüsselt!)',
    examTrap:
      'Ein Standard-JWT ist Base64-kodiert und signiert, aber NICHT verschlüsselt — niemals Passwörter oder Geheimnisse in die JWT-Payload schreiben!',
    relatedIds: ['lex_mfa_authentifizierung', 'lex_http_rest_api', 'lex_kerberos_auth'],
  },
  {
    id: 'lex_patch_cve_cvss',
    term: 'Schwachstellen- & Patch-Management (CVE, CVSS & Pentest)',
    aliases: ['Common Vulnerabilities and Exposures', 'CVSS Score', 'Blackbox', 'Whitebox', 'Staging'],
    letter: 'P',
    category: 'security_dsgvo',
    examParts: ['AP2-T2'],
    lernfelder: ['LF 11'],
    shortDef: 'Strukturierte Bewertung von Sicherheitslücken (CVE/CVSS), getestetes Einspielen von Updates und aktive Sicherheitsprüfungen (Pentesting).',
    deepDive:
      'Jede öffentlich bekannte Sicherheitslücke erhält eine weltweite ID (CVE, z. B. CVE-2024-3094) und eine Schweregrad-Bewertung nach CVSS (0,0 bis 10,0: 9,0–10,0 = Kritisch). Ein professionelles Patch-Management installiert Updates nicht blind auf Produktivservern, sondern in Stufen: 1) Inventar & Monitoring (CERT/BSI-Warnungen), 2) Priorisierung nach CVSS & Erreichbarkeit (DMZ zuerst!), 3) Test in Test-/Staging-Umgebung + aktuelles Backup/Snapshot, 4) Rollout im Wartungsfenster mit Rollback-Plan. Beim Penetration Testing unterscheidet man Black-Box (kein Vorwissen — realistischer externer Angreifer), Grey-Box (begrenzte Infos/Standard-User) und White-Box (voller Einblick in Architektur & Code — tiefste Analyse).',
    formulaOrSyntax:
      'CVSS-Skala: 0,1–3,9 Niedrig · 4,0–6,9 Mittel · 7,0–8,9 Hoch · 9,0–10,0 Kritisch\nPatch-Prozess: Erkennen → Bewerten → Backup + Testsystem → Produktiv-Rollout → Verifizieren',
    examTrap:
      'Ein Penetration Test ohne schriftliche Genehmigung des Auftraggebers (Scope & Notfallkontakt) ist strafbar (§ 202a/b/c StGB)!',
    relatedIds: ['lex_ddos_social_engineering', 'lex_bsi_grundschutz', 'lex_itil_service_mgmt'],
  },
  {
    id: 'lex_qos_voip_sip',
    term: 'VoIP (SIP / RTP), Jitter & Quality of Service (QoS)',
    aliases: ['Port 5060', 'SIPS', 'SRTP', 'DSCP', 'Latenz', 'Voice-VLAN'],
    letter: 'V',
    category: 'net_protocols',
    examParts: ['AP2-T1'],
    lernfelder: ['LF 9'],
    shortDef: 'IP-Telefonie mit Trennung von Signalisierung (SIP) und Sprachdaten (RTP) sowie Priorisierung gegen Verzögerungen und Aussetzer per QoS.',
    deepDive:
      'Bei VoIP (Voice over IP) übernimmt SIP (Session Initiation Protocol, Port 5060 unverschlüsselt / SIPS 5061 TLS) ausschließlich den Verbindungsaufbau, das Klingeln und Auflegen. Die eigentlichen Sprachpakete fließen danach in Echtzeit über RTP (Real-time Transport Protocol, UDP — verschlüsselt SRTP!). Weil Sprache empfindlich auf Latenz (> 150 ms), Jitter (Laufzeitschwankungen > 30 ms) und Paketverlust (> 1 %) reagiert, richtet man ein eigenes Voice-VLAN ein und priorisiert Sprachpakete auf Switches und Routern per QoS (DiffServ / DSCP EF = Expedited Forwarding), damit ein großer Datei-Download kein laufendes Telefonat zerhackt.',
    formulaOrSyntax:
      'Signalisierung: SIP (TCP/UDP 5060) bzw. SIPS (TLS 5061)\nSprachstrom:    RTP (UDP dynamische Ports) bzw. SRTP (verschlüsselt)\nQoS-Zielwerte VoIP: Latenz < 150 ms · Jitter < 30 ms · Paketverlust < 1 %',
    examTrap:
      'VoIP nutzt für Sprache bewusst UDP (RTP) statt TCP — ein nachgesendetes, verspätetes Sprachpaket bringt bei einem Live-Gespräch nichts mehr und erzeugt nur Hall/Stottern!',
    relatedIds: ['lex_tcp_udp', 'lex_vlan_8021q', 'lex_poe_standards'],
  },
  {
    id: 'lex_softwaretests',
    term: 'Softwaretests & Qualitätssicherung (Unit, Integration, System, Abnahme)',
    aliases: ['Testpyramide', 'Black-Box-Test', 'White-Box-Test', 'Äquivalenzklassen', 'Grenzwertanalyse', 'Regressionstest'],
    letter: 'S',
    category: 'db_dev_uml',
    examParts: ['AP1', 'AP2-T2', 'Projekt'],
    lernfelder: ['LF 5', 'LF 12'],
    shortDef: 'Systematische Teststufen und Testverfahren zur Fehlererkennung vor der Produktivnahme — auch Pflichtkapitel jeder IHK-Projektdokumentation.',
    deepDive:
      'Teststufen (von klein nach groß): 1) Unit-/Modultest (einzelne Funktion/Klasse), 2) Integrationstest (Zusammenspiel mehrerer Module/APIs/DB), 3) Systemtest (gesamte Anwendung/Infrastruktur gegen Pflichtenheft inkl. Last- & Sicherheitstest), 4) Abnahmetest (UAT mit dem Kunden gegen Lastenheft → formale Abnahme). Regressionstests sichern nach Änderungen ab, dass alte Funktionen nicht kaputtgingen. Testverfahren: Black-Box (testet Ein-/Ausgabe ohne Code-Kenntnis mithilfe von Äquivalenzklassen und Grenzwertanalyse, z. B. bei „Alter 18–65“ exakt 17, 18, 65, 66 prüfen!) vs. White-Box (testet interne Code-Pfade/Zweige: Anweisungs- & Zweigüberdeckung).',
    formulaOrSyntax:
      'Grenzwertanalyse bei Bereich [18..65]: Testwerte = 17 (ungültig), 18 (gültig), 65 (gültig), 66 (ungültig)\nBlack-Box = Spezifikation (ohne Code) | White-Box = Struktur/Code-Abdeckung',
    examTrap:
      'Jede IHK-Oldenburg-Projektdoku braucht ein echtes, konkretes Testprotokoll (Testfall, Erwartung, Ist-Ergebnis, Bestanden/Behoben) — „Alles getestet, lief“ kostet massiv Punkte!',
    relatedIds: ['lex_ihk_projektarbeit', 'lex_cicd_devops_iac', 'lex_pap_struktogramm'],
  },
  {
    id: 'lex_ssh_bastion',
    term: 'SSH (Port 22), Public-Key-Auth & Jump-Host (Bastion)',
    aliases: ['OpenSSH', 'Ed25519', 'authorized_keys', 'SFTP', 'SCP', 'Port Forwarding'],
    letter: 'S',
    category: 'server_cloud',
    examParts: ['AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 9', 'LF 11'],
    shortDef: 'Verschlüsselte Fernwartung von Linux-Servern und Netzwerkgeräten (TCP Port 22) mit asymmetrischen Schlüsseln statt Passwörtern.',
    deepDive:
      'SSH ersetzt unsicheres Klartext-Telnet (Port 23) und bietet zusätzlich verschlüsselten Dateitransfer (SFTP/SCP) sowie Tunneling. Hardening-Best-Practices für Produktivserver (`/etc/ssh/sshd_config`): `PermitRootLogin no`, `PasswordAuthentication no` (ausschließlich Public-Key-Authentifizierung mit Ed25519-Schlüsselpaar: Public Key liegt auf dem Server in `~/.ssh/authorized_keys`, Private Key bleibt passwortgeschützt auf dem Admin-Client!), Brute-Force-Schutz (`fail2ban`) und Zugriff nur über ein isoliertes Management-VLAN oder einen gehärteten Jump-/Bastion-Host.',
    formulaOrSyntax:
      'Schlüssel erzeugen: ssh-keygen -t ed25519\nPublic Key kopieren: ssh-copy-id admin@10.0.99.10\nHärtung (/etc/ssh/sshd_config): PermitRootLogin no | PasswordAuthentication no',
    examTrap:
      'Die Berechtigungen von `~/.ssh` (700) und `~/.ssh/authorized_keys` (600) müssen strikt sein — sonst lehnt OpenSSH die Schlüsselanmeldung aus Sicherheitsgründen ab!',
    relatedIds: ['lex_kryptografie_verfahren', 'lex_linux_systemd_lvm', 'lex_firewall_dmz'],
  },
  {
    id: 'lex_vwl_markt_konjunktur',
    term: 'VWL & Wirtschaft: Ökonomisches Prinzip, Marktformen & Konjunktur',
    aliases: ['Minimalprinzip', 'Maximalprinzip', 'Monopol', 'Oligopol', 'Polypol', 'BIP', 'Magisches Viereck', 'Inflation'],
    letter: 'W',
    category: 'bwl_wiso_law',
    examParts: ['WiSo'],
    lernfelder: ['LF 1'],
    shortDef: 'Volks- und betriebswirtschaftliche Grundprinzipien für den WiSo-Teil: Haushaltsprinzipien, Preisbildung am Markt, Konjunkturphasen und Stabilitätsziele.',
    deepDive:
      'Ökonomisches Prinzip (Wirtschaftlichkeitsprinzip): 1) Minimalprinzip = ein FESTES Ziel mit MINIMALEM Mitteleinsatz erreichen (z. B. festgelegtes Server-Setup so günstig wie möglich einkaufen). 2) Maximalprinzip = mit FESTEN Mitteln den MAXIMALEN Ertrag erzielen (z. B. mit 10.000 € Budget die schnellstmögliche Hardware kaufen). Marktformen: Monopol (1 Anbieter, viele Nachfrager), Oligopol (wenige große Anbieter, z. B. Cloud-Hyperscaler/Mobilfunk), Polypol (viele Anbieter & viele Nachfrager → starker Wettbewerb). Konjunkturzyklus (gemessen am realen BIP): Aufschwung → Boom (Hochkonjunktur) → Abschwung (Rezession: 2 Quartale BIP-Rückgang) → Depression (Tiefpunkt). Magisches Viereck (StabG): Preisniveaustabilität, hoher Beschäftigungsstand, stetiges Wirtschaftswachstum, außenwirtschaftliches Gleichgewicht (Zielkonflikte → „magisch“!).',
    formulaOrSyntax:
      'Minimalprinzip: Ziel FIX  → Einsatz MINIMIEREN\nMaximalprinzip: Einsatz FIX → Ertrag MAXIMIEREN\nMarktformen: Monopol (1) · Oligopol (wenige) · Polypol (viele)\nKonjunktur: Aufschwung → Boom → Rezession → Depression',
    examTrap:
      'Es gibt KEIN „Optimalprinzip“ als drittes eigenständiges Prinzip, das gleichzeitig minimalen Einsatz UND maximalen Ertrag verspricht (logisch unmöglich) — in WiSo immer sauber zwischen Minimal- und Maximalprinzip unterscheiden!',
    relatedIds: ['lex_rechtsformen', 'lex_sozialversicherung', 'lex_break_even_deckungsbeitrag'],
  },
  {
    id: 'lex_xml_json_yaml',
    term: 'Datenaustauschformate: JSON, XML (XSD), YAML & CSV',
    aliases: ['Serialisierung', 'UTF-8', 'Schema-Validierung', 'Konfigurationsdateien'],
    letter: 'X',
    category: 'db_dev_uml',
    examParts: ['AP1', 'AP2-T1', 'AP2-T2'],
    lernfelder: ['LF 5', 'LF 8'],
    shortDef: 'Vergleich der vier wichtigsten textbasierten Daten- und Konfigurationsformate für APIs, Exporte, Docker/Kubernetes und ERP-Schnittstellen.',
    deepDive:
      'CSV (Comma-Separated Values) eignet sich nur für flache Tabellen (Export aus Excel/DB — Vorsicht bei Trennzeichen `,` vs. `;` und Zeichenkodierung UTF-8 vs. ISO-8859-1!). JSON (JavaScript Object Notation) ist kompakt, leicht lesbar und der Standard für moderne REST-APIs (unterstützt Objekte `{}`, Arrays `[]`, Strings, Zahlen, Booleans, `null` — keine Kommentare!). XML (Extensible Markup Language) ist ausführlicher (Start-/End-Tags `<tag>...</tag>`), bietet aber formale Struktur- und Datentypprüfung per XSD-Schema (Standard bei E-Rechnung XRechnung/ZUGFeRD, SOAP, SAML). YAML basiert auf sauberer Einrückung mit Leerzeichen (KEINE Tabs!) und ist der Standard für DevOps-Konfigurationen (Docker Compose, Kubernetes, Ansible, GitLab CI).',
    formulaOrSyntax:
      'CSV:  flache Tabellen | JSON: REST-APIs ({ "port": 443 })\nXML:  strenge Schemas via XSD (<port>443</port>) | YAML: DevOps (Einrückung mit Spaces!)',
    examTrap:
      'In YAML führen Tabulatorzeichen (Tab) zu Syntaxfehlern — immer Leerzeichen zur Einrückung nutzen! Und in JSON müssen Schlüssel und Strings zwingend in doppelten Anführungszeichen (`"..."`) stehen.',
    relatedIds: ['lex_http_rest_api', 'lex_cicd_devops_iac'],
  },
];
