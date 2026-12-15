import type { LocalizedText, OsiClickerSaveState } from '../types/core';

// ============================================================================
// OSI COOKIE CLICKER 3.0 — 7 GENERATORS, 40 POWER-UPS, 18 ACHIEVEMENTS,
// 8 PRESTIGE SKILL NODES, 3 ACTIVE SKILLS, 4 SPECIAL COMETS, 52 OSI CARDS
// ============================================================================

export type OsiLayerNum = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type OsiBuyMode = '1' | '10' | '25' | 'max';
export type OsiUpgradeCategory = 'click' | 'layer' | 'synergy' | 'skill';
export type OsiSpecialCometKind = 'golden' | 'clickstorm' | 'jackpot' | 'glitch';
export type OsiSkillId = 'packet_burst' | 'syn_storm' | 'emergency_hotfix';
export type OsiPrestigeBranch = 'headstart' | 'power' | 'automation';

export interface OsiGeneratorDef {
  layer: OsiLayerNum;
  layerName: LocalizedText;
  name: LocalizedText;
  flavor: LocalizedText;
  baseCost: number;
  baseBps: number;
  unlockRequirementBytes: number;
  color: string;
}

export const OSI_GENERATORS: OsiGeneratorDef[] = [
  {
    layer: 1,
    layerName: { de: 'L1 · Bitübertragung', en: 'L1 · Physical' },
    name: { de: 'Cat.7 Kupfer-Repeater', en: 'Cat.7 Copper Repeater' },
    flavor: {
      de: 'Schiebt rohe Bits durch Patchkabel, Stecker & Glasfaser',
      en: 'Pushes raw bits across patch cables, plugs & fiber',
    },
    baseCost: 15,
    baseBps: 1,
    unlockRequirementBytes: 0,
    color: '#64748B',
  },
  {
    layer: 2,
    layerName: { de: 'L2 · Sicherung', en: 'L2 · Data Link' },
    name: { de: 'Managed Switch-Farm', en: 'Managed Switch Farm' },
    flavor: {
      de: 'Leitet Ethernet-Frames per MAC-Tabelle & 802.1Q-VLANs',
      en: 'Forwards Ethernet frames via MAC table & 802.1Q VLANs',
    },
    baseCost: 115,
    baseBps: 6,
    unlockRequirementBytes: 40,
    color: '#0EA5E9',
  },
  {
    layer: 3,
    layerName: { de: 'L3 · Vermittlung', en: 'L3 · Network' },
    name: { de: 'Core-Router-Cluster', en: 'Core Router Cluster' },
    flavor: {
      de: 'Routet IPv4/IPv6-Pakete per OSPF, BGP & Subnetting',
      en: 'Routes IPv4/IPv6 packets via OSPF, BGP & subnetting',
    },
    baseCost: 780,
    baseBps: 34,
    unlockRequirementBytes: 350,
    color: '#10B981',
  },
  {
    layer: 4,
    layerName: { de: 'L4 · Transport', en: 'L4 · Transport' },
    name: { de: 'TCP/UDP Turbo-Muxer', en: 'TCP/UDP Turbo Muxer' },
    flavor: {
      de: 'Multiplext Ports mit 3-Way-Handshake & Flow-Control',
      en: 'Multiplexes ports with 3-way handshake & flow control',
    },
    baseCost: 4400,
    baseBps: 175,
    unlockRequirementBytes: 2200,
    color: '#F59E0B',
  },
  {
    layer: 5,
    layerName: { de: 'L5 · Sitzung', en: 'L5 · Session' },
    name: { de: 'Session-Sync-Broker', en: 'Session Sync Broker' },
    flavor: {
      de: 'Hält RPC-Dialoge & Checkpoints ausfallsicher synchron',
      en: 'Keeps RPC dialogues & checkpoints resiliently synced',
    },
    baseCost: 24000,
    baseBps: 840,
    unlockRequirementBytes: 12000,
    color: '#F97316',
  },
  {
    layer: 6,
    layerName: { de: 'L6 · Darstellung', en: 'L6 · Presentation' },
    name: { de: 'TLS 1.3 Krypto-Engine', en: 'TLS 1.3 Crypto Engine' },
    flavor: {
      de: 'Kodiert UTF-8/JSON & verschlüsselt in Hardware',
      en: 'Encodes UTF-8/JSON & encrypts at wire speed',
    },
    baseCost: 125000,
    baseBps: 3900,
    unlockRequirementBytes: 65000,
    color: '#EC4899',
  },
  {
    layer: 7,
    layerName: { de: 'L7 · Anwendung', en: 'L7 · Application' },
    name: { de: 'Hyperscale Cloud-Node', en: 'Hyperscale Cloud Node' },
    flavor: {
      de: 'Liefert HTTPS, DNS, REST & Mail weltweit aus',
      en: 'Serves HTTPS, DNS, REST & mail worldwide',
    },
    baseCost: 620000,
    baseBps: 19500,
    unlockRequirementBytes: 320000,
    color: '#8B5CF6',
  },
];

// ============================================================================
// 28 PURCHASABLE IT POWER-UPS & UPGRADES (CLICK, LAYER, SYNERGY)
// ============================================================================

export interface OsiUpgradeDef {
  id: string;
  category: OsiUpgradeCategory;
  name: LocalizedText;
  effectText: LocalizedText;
  joke: LocalizedText;
  cost: number;
  layerTarget?: OsiLayerNum;
  minLayerOwned?: number;
  minTotalBytes?: number;
  minTotalClicks?: number;
  accent: string;
}

export const OSI_UPGRADES: OsiUpgradeDef[] = [
  // --- CLICK & CRIT ARSENAL (7) ---
  {
    id: 'up_cherry_mx',
    category: 'click',
    name: { de: 'Cherry-MX-Blue-Tastatur', en: 'Cherry MX Blue Keyboard' },
    effectText: { de: '×2 Klickkraft', en: '×2 Click Power' },
    joke: {
      de: 'Die Nachbarn hören jedes einzelne Byte beim Tippen.',
      en: 'Neighbors can hear every single byte being typed.',
    },
    cost: 65,
    minTotalClicks: 8,
    accent: '#38BDF8',
  },
  {
    id: 'up_espresso_iv',
    category: 'click',
    name: { de: 'Kaffee-Infusion (IV-Tropf)', en: 'Espresso IV Drip' },
    effectText: { de: '+10 % Crit-Chance (×5)', en: '+10% Crit Chance (×5)' },
    joke: {
      de: 'Blutgruppe: Doppelter Ristretto, leicht übertaktet.',
      en: 'Blood type: Double Ristretto, lightly overclocked.',
    },
    cost: 280,
    minTotalClicks: 20,
    accent: '#F59E0B',
  },
  {
    id: 'up_rgb_patch',
    category: 'click',
    name: { de: 'RGB-Gaming-Patchkabel', en: 'RGB Gaming Patch Cable' },
    effectText: { de: '×2,5 Klickkraft', en: '×2.5 Click Power' },
    joke: {
      de: 'RGB macht Lichtimpulse nachweislich 20 % schneller.',
      en: 'RGB scientifically makes light pulses 20% faster.',
    },
    cost: 1450,
    minTotalBytes: 600,
    accent: '#EC4899',
  },
  {
    id: 'up_rubber_duck',
    category: 'click',
    name: { de: 'Senior-Admin-Badeente', en: 'Senior Admin Rubber Duck' },
    effectText: { de: 'Crit-Multiplikator ×5 → ×9', en: 'Crit Multiplier ×5 → ×9' },
    joke: {
      de: 'Löst 80 % aller Netzwerkprobleme durch bloßes Anstarren.',
      en: 'Solves 80% of network issues by staring silently.',
    },
    cost: 6200,
    minTotalBytes: 2500,
    accent: '#EAB308',
  },
  {
    id: 'up_liquid_metal',
    category: 'click',
    name: { de: 'Flüssigmetall-Wärmeleitpaste', en: 'Liquid Metal Thermal Paste' },
    effectText: { de: '+6 % Mega-Crit (×18) + 6 % Crit', en: '+6% Mega-Crit (×18) + 6% Crit' },
    joke: {
      de: 'Bitte nicht aufs Mainboard tropfen. Zu spät.',
      en: 'Please do not drip on the motherboard. Too late.',
    },
    cost: 28000,
    minTotalBytes: 12000,
    accent: '#A855F7',
  },
  {
    id: 'up_foot_pedal',
    category: 'click',
    name: { de: 'Makro-Fußpedal vom Praktikanten', en: 'Intern Macro Foot Pedal' },
    effectText: { de: '+6 % deiner Bytes/s je Klick', en: '+6% of your Bytes/s per click' },
    joke: {
      de: 'Klickt im Takt von 140-BPM-Techno unter dem Schreibtisch.',
      en: 'Tapping at 140 BPM techno speed under the desk.',
    },
    cost: 95000,
    minTotalBytes: 42000,
    accent: '#0EA5E9',
  },
  {
    id: 'up_caffeine_fever',
    category: 'click',
    name: { de: 'Layer-8-Koffein-Overdose', en: 'Layer 8 Caffeine Overdose' },
    effectText: { de: 'Fever lädt 2× schneller & hält länger', en: 'Fever builds 2× faster & lasts longer' },
    joke: {
      de: 'Du siehst jetzt TCP-Handshakes in Echtzeit in der Luft.',
      en: 'You now see TCP handshakes floating in mid-air.',
    },
    cost: 340000,
    minTotalBytes: 140000,
    accent: '#F97316',
  },

  // --- LAYER-SPECIFIC POWER-UPS (14 — 2 PER LAYER L1..L7) ---
  {
    id: 'up_l1_zipties',
    category: 'layer',
    layerTarget: 1,
    minLayerOwned: 5,
    name: { de: 'Kabelbinder-Kunstwerk', en: 'Zip-Tie Cable Artistry' },
    effectText: { de: 'L1 Kupfer-Repeater ×2', en: 'L1 Copper Repeaters ×2' },
    joke: {
      de: 'Endlich kein Patchfeld-Spaghetti-Monster mehr im Rack.',
      en: 'Finally no more spaghetti monster in the patch rack.',
    },
    cost: 160,
    accent: '#64748B',
  },
  {
    id: 'up_l1_fiber',
    category: 'layer',
    layerTarget: 1,
    minLayerOwned: 15,
    name: { de: 'Glasfaser statt Klingeldraht', en: 'Single-Mode Fiber Upgrade' },
    effectText: { de: 'L1 Kupfer-Repeater ×3', en: 'L1 Copper Repeaters ×3' },
    joke: {
      de: 'Nicht direkt in den Laser gucken — außer du willst Röntgenblick.',
      en: 'Do not stare into the fiber laser with remaining eye.',
    },
    cost: 2400,
    accent: '#64748B',
  },
  {
    id: 'up_l2_stp',
    category: 'layer',
    layerTarget: 2,
    minLayerOwned: 5,
    name: { de: 'STP-Schleifen-Exorzist', en: 'STP Loop Exorcist' },
    effectText: { de: 'L2 Switch-Farm ×2', en: 'L2 Switch Farm ×2' },
    joke: {
      de: 'Vertreibt Broadcast-Stürme schneller als ein Neustart.',
      en: 'Banishes broadcast storms faster than pulling the plug.',
    },
    cost: 950,
    accent: '#0EA5E9',
  },
  {
    id: 'up_l2_jumbo',
    category: 'layer',
    layerTarget: 2,
    minLayerOwned: 15,
    name: { de: 'Jumbo-Frames (9000 MTU)', en: 'Jumbo Frames (9000 MTU)' },
    effectText: { de: 'L2 Switch-Farm ×3', en: 'L2 Switch Farm ×3' },
    joke: {
      de: 'Dicke Frames mit XXL-Nutzlast — ein Traum fürs SAN.',
      en: 'Chunky frames with XXL payload — storage admins weep tears of joy.',
    },
    cost: 14500,
    accent: '#0EA5E9',
  },
  {
    id: 'up_l3_ospf',
    category: 'layer',
    layerTarget: 3,
    minLayerOwned: 5,
    name: { de: 'OSPF-Abkürzungs-Turbo', en: 'OSPF Shortest-Path Turbo' },
    effectText: { de: 'L3 Core-Router ×2', en: 'L3 Core Routers ×2' },
    joke: {
      de: 'Findet den kürzesten Weg — selbst um den Chef herum.',
      en: 'Finds the shortest path — even around management.',
    },
    cost: 6800,
    accent: '#10B981',
  },
  {
    id: 'up_l3_ipv6',
    category: 'layer',
    layerTarget: 3,
    minLayerOwned: 15,
    name: { de: 'IPv6-Endlos-Vorrat (/48)', en: 'IPv6 Endless Pool (/48)' },
    effectText: { de: 'L3 Core-Router ×3', en: 'L3 Core Routers ×3' },
    joke: {
      de: 'Genug Adressen, damit selbst jeder Kaffeekrümel eine bekommt.',
      en: 'Enough addresses to give every coffee crumb its own IP.',
    },
    cost: 88000,
    accent: '#10B981',
  },
  {
    id: 'up_l4_synack',
    category: 'layer',
    layerTarget: 4,
    minLayerOwned: 5,
    name: { de: 'SYN-ACK-Rakete', en: 'SYN-ACK Rocket' },
    effectText: { de: 'L4 Turbo-Muxer ×2', en: 'L4 Turbo Muxers ×2' },
    joke: {
      de: 'Ich erzähl dir einen UDP-Witz — egal ob er ankommt.',
      en: 'I would tell you a UDP joke, but you might not get it.',
    },
    cost: 36000,
    accent: '#F59E0B',
  },
  {
    id: 'up_l4_quic',
    category: 'layer',
    layerTarget: 4,
    minLayerOwned: 15,
    name: { de: 'QUIC-0-RTT-Tunnel', en: 'QUIC 0-RTT Tunnel' },
    effectText: { de: 'L4 Turbo-Muxer ×3', en: 'L4 Turbo Muxers ×3' },
    joke: {
      de: 'Kein langes Händeschütteln — Pakete fliegen sofort los.',
      en: 'No awkward handshake — packets launch immediately.',
    },
    cost: 420000,
    accent: '#F59E0B',
  },
  {
    id: 'up_l5_checkpoint',
    category: 'layer',
    layerTarget: 5,
    minLayerOwned: 5,
    name: { de: 'Kaffeepausen-Checkpoint', en: 'Coffee-Break Checkpoint' },
    effectText: { de: 'L5 Session-Broker ×2', en: 'L5 Session Brokers ×2' },
    joke: {
      de: 'Speichert jede Sitzung exakt vor dem Stromausfall.',
      en: 'Saves every session right before someone trips the breaker.',
    },
    cost: 195000,
    accent: '#F97316',
  },
  {
    id: 'up_l5_rpc_immortal',
    category: 'layer',
    layerTarget: 5,
    minLayerOwned: 15,
    name: { de: 'Unsterbliche RPC-Session', en: 'Immortal RPC Session' },
    effectText: { de: 'L5 Session-Broker ×3', en: 'L5 Session Brokers ×3' },
    joke: {
      de: 'Läuft seit 2014 durch. Niemand traut sich, sie zu beenden.',
      en: 'Running since 2014. Nobody dares to restart it.',
    },
    cost: 1900000,
    accent: '#F97316',
  },
  {
    id: 'up_l6_aes_ni',
    category: 'layer',
    layerTarget: 6,
    minLayerOwned: 5,
    name: { de: 'Hardware-AES-Schredder', en: 'Hardware AES Shredder' },
    effectText: { de: 'L6 Krypto-Engine ×2', en: 'L6 Crypto Engines ×2' },
    joke: {
      de: 'Verschlüsselt so hart, dass selbst der Chef sein Passwort vergisst.',
      en: 'Encrypts so hard even management forgets their sticky-note password.',
    },
    cost: 960000,
    accent: '#EC4899',
  },
  {
    id: 'up_l6_brotli',
    category: 'layer',
    layerTarget: 6,
    minLayerOwned: 15,
    name: { de: 'Brotli-Superkompressor', en: 'Brotli Super-Compressor' },
    effectText: { de: 'L6 Krypto-Engine ×3', en: 'L6 Crypto Engines ×3' },
    joke: {
      de: 'Quetscht ein 10-GB-Logfile in eine SMS.',
      en: 'Squeezes a 10 GB log file into a single text message.',
    },
    cost: 9200000,
    accent: '#EC4899',
  },
  {
    id: 'up_l7_dns_speed',
    category: 'layer',
    layerTarget: 7,
    minLayerOwned: 5,
    name: { de: 'DNS-Cache auf Speed', en: 'Hypercharged DNS Cache' },
    effectText: { de: 'L7 Cloud-Nodes ×2', en: 'L7 Cloud Nodes ×2' },
    joke: {
      de: 'Zum ersten Mal in der Geschichte war es NICHT DNS.',
      en: 'For the first time in history, it was NOT DNS.',
    },
    cost: 4800000,
    accent: '#8B5CF6',
  },
  {
    id: 'up_l7_k8s',
    category: 'layer',
    layerTarget: 7,
    minLayerOwned: 15,
    name: { de: 'Container-in-Containern', en: 'Kubernetes-in-Kubernetes' },
    effectText: { de: 'L7 Cloud-Nodes ×3', en: 'L7 Cloud Nodes ×3' },
    joke: {
      de: '12 YAML-Dateien, um „Hello World“ hochverfügbar zu hosten.',
      en: '12 YAML manifests just to host "Hello World" in HA mode.',
    },
    cost: 42000000,
    accent: '#8B5CF6',
  },

  // --- AUTOMATION, SYNERGIES & LUCK GADGETS (7) ---
  {
    id: 'up_fips_drone_1',
    category: 'synergy',
    name: { de: 'Fips-Autoklicker-Drohne Mk.I', en: 'Fips Auto-Click Drone Mk.I' },
    effectText: { de: '2 Auto-Klicks/s mit Canvas-Laser', en: '2 Auto-Clicks/s with Canvas laser' },
    joke: {
      de: 'Ein kleiner Fuchs-Satellit ballert im Takt auf den Kern.',
      en: 'A tiny fox satellite zaps the core on beat.',
    },
    cost: 480,
    minTotalBytes: 220,
    accent: '#F97316',
  },
  {
    id: 'up_golden_radar',
    category: 'synergy',
    name: { de: 'Goldenes-Paket-Radar', en: 'Golden Packet Radar' },
    effectText: { de: 'Goldene Pakete 35 % häufiger & langsamer', en: 'Golden Packets 35% more frequent & easier to catch' },
    joke: {
      de: 'Wireshark-Filter auf „show_me_the_money == true“.',
      en: 'Wireshark filter set to "show_me_the_money == true".',
    },
    cost: 2100,
    minTotalBytes: 900,
    accent: '#F59E0B',
  },
  {
    id: 'up_dual_wan',
    category: 'synergy',
    name: { de: 'Dual-WAN-Bündelung', en: 'Dual-WAN Link Bonding' },
    effectText: { de: '+10 % Gesamt-Bytes/s je freiem Layer', en: '+10% Global Bytes/s per unlocked layer' },
    joke: {
      de: 'Wenn ein Bagger Leitung A frisst, übernimmt Leitung B.',
      en: 'When a backhoe eats line A, line B keeps humming.',
    },
    cost: 8500,
    minTotalBytes: 3800,
    accent: '#10B981',
  },
  {
    id: 'up_admin_mate',
    category: 'synergy',
    name: { de: 'Admin-Notfall-Mate (Kasten)', en: 'Emergency Admin Mate Crate' },
    effectText: { de: 'Overdrive dauert 30s statt 20s', en: 'Overdrive lasts 30s instead of 20s' },
    joke: {
      de: 'Offizielles Kühlmittel aller deutschen Systemhäuser.',
      en: 'Official coolant of every German IT datacenter.',
    },
    cost: 22000,
    minTotalBytes: 10000,
    accent: '#EAB308',
  },
  {
    id: 'up_fips_drone_2',
    category: 'synergy',
    name: { de: 'Fips-Drohnenschwarm Mk.II', en: 'Fips Drone Swarm Mk.II' },
    effectText: { de: '5 Auto-Klicks/s — Drohnen können critten!', en: '5 Auto-Clicks/s — drones can land Crits!' },
    joke: {
      de: 'Drei Füchse im Orbit. Der Switch-Lüfter klingt wie ein Jet.',
      en: 'Three foxes in orbit. The switch fan sounds like a jet engine.',
    },
    cost: 75000,
    minTotalBytes: 32000,
    accent: '#F97316',
  },
  {
    id: 'up_zero_downtime',
    category: 'synergy',
    name: { de: 'Zero-Downtime-Patchday', en: 'Zero-Downtime Patch Day' },
    effectText: { de: '+50 % Bytes bei Pannen-Events & Quizzen', en: '+50% Bytes from Incidents & Quizzes' },
    joke: {
      de: 'Live-Patch am Freitag um 16:59 Uhr — und es funktioniert!',
      en: 'Live production patch Friday at 4:59 PM — and it works!',
    },
    cost: 210000,
    minTotalBytes: 90000,
    accent: '#38BDF8',
  },
  {
    id: 'up_layer8_shield',
    category: 'synergy',
    name: { de: 'Layer-8-Schutzschild', en: 'Layer 8 Force Field' },
    effectText: { de: '+30 % globale Bytes/s & Klickkraft', en: '+30% Global Bytes/s & Click Power' },
    joke: {
      de: 'Filtert „Ich hab gar nichts gedrückt!“-Tickets automatisch aus.',
      en: 'Auto-filters "I literally didn’t touch anything!" tickets.',
    },
    cost: 850000,
    minTotalBytes: 350000,
    accent: '#8B5CF6',
  },

  // --- TIER-3 LAYER EVOLUTION POWER-UPS (7 — L1..L7 @ 30 OWNED) ---
  {
    id: 'up_l1_laser_backbone',
    category: 'layer',
    layerTarget: 1,
    minLayerOwned: 30,
    name: { de: 'Terabit-Laser-Backbone', en: 'Terabit Laser Backbone' },
    effectText: { de: 'L1 Kupfer-Repeater ×4', en: 'L1 Copper Repeaters ×4' },
    joke: {
      de: 'Schießt DWDM-Lichtpulse mit 400G direkt durch den Serverschrank.',
      en: 'Blasts 400G DWDM light beams straight across the rack.',
    },
    cost: 48000,
    accent: '#64748B',
  },
  {
    id: 'up_l2_mlag_fabric',
    category: 'layer',
    layerTarget: 2,
    minLayerOwned: 30,
    name: { de: 'Spine-Leaf MLAG-Fabric', en: 'Spine-Leaf MLAG Fabric' },
    effectText: { de: 'L2 Switch-Farm ×4', en: 'L2 Switch Farm ×4' },
    joke: {
      de: 'Jeder Switch kennt jetzt die MAC-Adresse des Nachbarn im Schlaf.',
      en: 'Every switch now memorizes every neighbor MAC in its sleep.',
    },
    cost: 280000,
    accent: '#0EA5E9',
  },
  {
    id: 'up_l3_anycast_grid',
    category: 'layer',
    layerTarget: 3,
    minLayerOwned: 30,
    name: { de: 'Globales Anycast-Mesh', en: 'Global Anycast Mesh' },
    effectText: { de: 'L3 Core-Router ×4', en: 'L3 Core Routers ×4' },
    joke: {
      de: 'Antwortet dem Paket, bevor es überhaupt losgeschickt wurde.',
      en: 'Replies to the packet before it even left the NIC.',
    },
    cost: 1650000,
    accent: '#10B981',
  },
  {
    id: 'up_l4_mptcp_turbo',
    category: 'layer',
    layerTarget: 4,
    minLayerOwned: 30,
    name: { de: 'Multipath-TCP Autobahn', en: 'Multipath-TCP Autobahn' },
    effectText: { de: 'L4 Turbo-Muxer ×4', en: 'L4 Turbo Muxers ×4' },
    joke: {
      de: 'Alle 65.535 Ports gleichzeitig auf der linken Spur.',
      en: 'All 65,535 ports cruising flat-out in the fast lane.',
    },
    cost: 7800000,
    accent: '#F59E0B',
  },
  {
    id: 'up_l5_zero_drop_mesh',
    category: 'layer',
    layerTarget: 5,
    minLayerOwned: 30,
    name: { de: 'Zero-Drop-Session-Cluster', en: 'Zero-Drop Session Cluster' },
    effectText: { de: 'L5 Session-Broker ×4', en: 'L5 Session Brokers ×4' },
    joke: {
      de: 'Überlebt selbst den berüchtigten Bagger vor dem Rechenzentrum.',
      en: 'Survives even the legendary datacenter parking-lot backhoe.',
    },
    cost: 34000000,
    accent: '#F97316',
  },
  {
    id: 'up_l6_quantum_pqc',
    category: 'layer',
    layerTarget: 6,
    minLayerOwned: 30,
    name: { de: 'Post-Quanten-Krypto-Kern', en: 'Post-Quantum Crypto Core' },
    effectText: { de: 'L6 Krypto-Engine ×4', en: 'L6 Crypto Engines ×4' },
    joke: {
      de: 'Gitter-Kryptografie so sicher, dass selbst Quantencomputer weinen.',
      en: 'Lattice cryptography so tight even quantum computers shed a tear.',
    },
    cost: 155000000,
    accent: '#EC4899',
  },
  {
    id: 'up_l7_edge_singularity',
    category: 'layer',
    layerTarget: 7,
    minLayerOwned: 30,
    name: { de: 'Hyperscale Edge-Singularität', en: 'Hyperscale Edge Singularity' },
    effectText: { de: 'L7 Cloud-Nodes ×4', en: 'L7 Cloud Nodes ×4' },
    joke: {
      de: 'Deine Cloud hostet jetzt offiziell die Clouds anderer Clouds.',
      en: 'Your cloud now officially hosts other clouds’ clouds.',
    },
    cost: 680000000,
    accent: '#8B5CF6',
  },

  // --- ACTIVE SKILL & ENDGAME SYNERGY POWER-UPS (5) ---
  {
    id: 'up_skill_burst_overvolt',
    category: 'skill',
    name: { de: 'Burst-Kondensator (Skill 1)', en: 'Burst Capacitor (Skill 1)' },
    effectText: { de: 'Packet Burst ×3 → ×5 & +4s Dauer', en: 'Packet Burst ×3 → ×5 & +4s duration' },
    joke: {
      de: 'Schaltet den Kern kurzfristig auf „Prüfungstag-Adrenalin“.',
      en: 'Switches the core briefly into exam-day adrenaline mode.',
    },
    cost: 3600,
    minTotalBytes: 1800,
    accent: '#38BDF8',
  },
  {
    id: 'up_skill_storm_barrage',
    category: 'skill',
    name: { de: 'SYN-Salven-Verstärker (Skill 2)', en: 'SYN Barrage Amplifier (Skill 2)' },
    effectText: { de: 'SYN-Storm feuert 20 Crit-Blitze statt 12', en: 'SYN Storm fires 20 Crit bolts instead of 12' },
    joke: {
      de: 'Das IDS gibt auf und applaudiert dem Durchsatz.',
      en: 'The IDS gives up and starts applauding the throughput.',
    },
    cost: 32000,
    minTotalBytes: 16000,
    accent: '#E879F9',
  },
  {
    id: 'up_rack_liquid_cool',
    category: 'synergy',
    name: { de: 'Kryo-Kühlmittel-Kreislauf', en: 'Cryo Coolant Loop' },
    effectText: { de: '+35 % Kühlmittel-Bonus & Rack-Hotspots ×2', en: '+35% Coolant Bonus & Rack Hotspots ×2' },
    joke: {
      de: 'Pumpt leuchtende Kühlflüssigkeit direkt durch alle 7 OSI-Bays.',
      en: 'Pumps glowing cryo-coolant straight through all 7 OSI bays.',
    },
    cost: 44000,
    minTotalBytes: 18000,
    accent: '#06B6D4',
  },
  {
    id: 'up_skill_hotfix_turbo',
    category: 'skill',
    name: { de: 'DevOps-Automatik (Skill 3)', en: 'DevOps Auto-Pipeline (Skill 3)' },
    effectText: { de: 'Hotfix zündet 15s Boost & -20 % Skill-CD', en: 'Hotfix triggers 15s boost & -20% skill CD' },
    joke: {
      de: 'Deployt den Fix, bevor der Anrufer die Hotline-Nummer wählt.',
      en: 'Deploys the patch before the caller even dials the hotline.',
    },
    cost: 135000,
    minTotalBytes: 65000,
    accent: '#10B981',
  },
  {
    id: 'up_plasma_capacitor',
    category: 'click',
    name: { de: 'Plasma-Klick-Kondensator', en: 'Plasma Click Capacitor' },
    effectText: { de: '+5 % Mega-Crit (×24) & +12 % BPS/Klick', en: '+5% Mega-Crit (×24) & +12% BPS/Click' },
    joke: {
      de: 'Jeder Mausklick erzeugt ein messbares Magnetfeld im Büro.',
      en: 'Every mouse click now generates a measurable magnetic field.',
    },
    cost: 520000,
    minTotalBytes: 240000,
    accent: '#A855F7',
  },
];

export const VALID_OSI_UPGRADE_IDS = new Set(OSI_UPGRADES.map((u) => u.id));

// ============================================================================
// 3 ACTIVE TACTICAL SKILLS (KEYS 1, 2, 3)
// ============================================================================

export interface OsiActiveSkillDef {
  id: OsiSkillId;
  hotkey: '1' | '2' | '3';
  name: LocalizedText;
  shortDesc: LocalizedText;
  baseCooldownSec: number;
  accent: string;
}

export const OSI_ACTIVE_SKILLS: OsiActiveSkillDef[] = [
  {
    id: 'packet_burst',
    hotkey: '1',
    name: { de: 'Packet Burst', en: 'Packet Burst' },
    shortDesc: { de: '10s ×3 Klickkraft & 100 % Crits', en: '10s ×3 Click Power & 100% Crits' },
    baseCooldownSec: 35,
    accent: '#38BDF8',
  },
  {
    id: 'syn_storm',
    hotkey: '2',
    name: { de: 'SYN-Flood Storm', en: 'SYN-Flood Storm' },
    shortDesc: { de: '12 Plasma-Blitze direkt in den Kern', en: '12 Plasma bolts straight into the core' },
    baseCooldownSec: 45,
    accent: '#E879F9',
  },
  {
    id: 'emergency_hotfix',
    hotkey: '3',
    name: { de: 'Emergency Hotfix', en: 'Emergency Hotfix' },
    shortDesc: { de: 'Sofort-Patch oder 8s ×7 Mini-Boost', en: 'Instant patch or 8s ×7 Mini-Boost' },
    baseCooldownSec: 60,
    accent: '#10B981',
  },
];

// ============================================================================
// 8 OVERCLOCK PRESTIGE SKILL-TREE NODES
// ============================================================================

export interface OsiPrestigeNodeDef {
  id: string;
  branch: OsiPrestigeBranch;
  name: LocalizedText;
  effect: LocalizedText;
  costCores: number;
  requires?: string;
  accent: string;
}

export const OSI_PRESTIGE_NODES: OsiPrestigeNodeDef[] = [
  {
    id: 'oc_starter_rack',
    branch: 'headstart',
    name: { de: 'Starter-Rack-Cluster', en: 'Starter Rack Cluster' },
    effect: { de: 'Jeder Run startet mit 5× L1 Repeater & 150 B', en: 'Start every run with 5× L1 Repeaters & 150 B' },
    costCores: 1,
    accent: '#38BDF8',
  },
  {
    id: 'oc_auto_layer2',
    branch: 'headstart',
    name: { de: 'Pre-Patched Switch-Farm', en: 'Pre-Patched Switch Farm' },
    effect: { de: 'Layer 2 ab Run-Start sofort freigeschaltet', en: 'Layer 2 unlocked immediately at run start' },
    costCores: 2,
    requires: 'oc_starter_rack',
    accent: '#0EA5E9',
  },
  {
    id: 'oc_crit_matrix',
    branch: 'power',
    name: { de: 'Quanten-Crit-Matrix', en: 'Quantum Crit Matrix' },
    effect: { de: 'Dauerhaft +8 % Crit-Chance & +3 % Mega-Crit', en: 'Permanent +8% Crit & +3% Mega-Crit chance' },
    costCores: 2,
    accent: '#E879F9',
  },
  {
    id: 'oc_coolant_surge',
    branch: 'power',
    name: { de: 'Plasma-Kühlmittel-Boost', en: 'Plasma Coolant Surge' },
    effect: { de: 'Erfolgs-Kühlmittel-Bonus dauerhaft +50 % stärker', en: 'Achievement Coolant bonus permanently +50% stronger' },
    costCores: 2,
    accent: '#06B6D4',
  },
  {
    id: 'oc_hyper_architect',
    branch: 'power',
    name: { de: 'Hyper-Architekt', en: 'Hyper Architect' },
    effect: { de: '+100 % statt +50 % Basis-Power je Overclock-Stufe', en: '+100% instead of +50% base power per Overclock tier' },
    costCores: 4,
    requires: 'oc_crit_matrix',
    accent: '#F59E0B',
  },
  {
    id: 'oc_skill_overdrive',
    branch: 'automation',
    name: { de: 'Taktik-Übertaktung', en: 'Tactical Overclock' },
    effect: { de: '-30 % Abklingzeit auf alle 3 aktiven Skills', en: '-30% cooldown on all 3 active tactical skills' },
    costCores: 2,
    accent: '#10B981',
  },
  {
    id: 'oc_comet_magnet',
    branch: 'automation',
    name: { de: 'Kometen-Magnet', en: 'Comet Magnet' },
    effect: { de: 'Special-Pakete 35 % häufiger & +40 % Event-Ertrag', en: 'Special packets 35% more frequent & +40% event payout' },
    costCores: 3,
    requires: 'oc_skill_overdrive',
    accent: '#FACC15',
  },
  {
    id: 'oc_ups_8h',
    branch: 'automation',
    name: { de: 'Redundante 8h-USV', en: 'Redundant 8h UPS' },
    effect: { de: 'Offline-Produktion bis 8 Std. bei 75 % Leistung', en: 'Offline production up to 8h at 75% efficiency' },
    costCores: 2,
    accent: '#8B5CF6',
  },
];

export const VALID_OSI_PRESTIGE_NODE_IDS = new Set(OSI_PRESTIGE_NODES.map((n) => n.id));

// ============================================================================
// 18 MILESTONE ACHIEVEMENTS (DRIVE THE VISIBLE COOLANT MULTIPLIER)
// ============================================================================

export interface OsiClickerAchievementDef {
  id: string;
  name: LocalizedText;
  requirement: LocalizedText;
  accent: string;
  check: (s: OsiClickerSaveState) => boolean;
}

function sumOwnedGenerators(s: OsiClickerSaveState): number {
  return Object.values(s.generators ?? {}).reduce((acc, n) => acc + Math.max(0, n || 0), 0);
}

export const OSI_CLICKER_ACHIEVEMENTS: OsiClickerAchievementDef[] = [
  {
    id: 'ach_first_packet',
    name: { de: 'Erster Ping', en: 'First Ping' },
    requirement: { de: '10 Klicks auf den OSI-Reaktor', en: '10 clicks on the OSI Reactor' },
    accent: '#38BDF8',
    check: (s) => s.totalClicks >= 10,
  },
  {
    id: 'ach_click_maniac',
    name: { de: 'Switch-Akrobat', en: 'Switch Acrobat' },
    requirement: { de: '250 Reaktor-Klicks gesamt', en: '250 total reactor clicks' },
    accent: '#38BDF8',
    check: (s) => s.totalClicks >= 250,
  },
  {
    id: 'ach_click_legend',
    name: { de: '100-Gbit-Zeigefinger', en: '100-Gbit Index Finger' },
    requirement: { de: '1.500 Reaktor-Klicks gesamt', en: '1,500 total reactor clicks' },
    accent: '#0EA5E9',
    check: (s) => s.totalClicks >= 1500,
  },
  {
    id: 'ach_kb_club',
    name: { de: 'Kilobyte-Club', en: 'Kilobyte Club' },
    requirement: { de: '1 KB Gesamt-Datenvolumen', en: '1 KB total lifetime bytes' },
    accent: '#10B981',
    check: (s) => s.totalBytes >= 1_000,
  },
  {
    id: 'ach_mb_datacenter',
    name: { de: 'Megabyte-Rechenzentrum', en: 'Megabyte Datacenter' },
    requirement: { de: '1 MB Gesamt-Datenvolumen', en: '1 MB total lifetime bytes' },
    accent: '#10B981',
    check: (s) => s.totalBytes >= 1_000_000,
  },
  {
    id: 'ach_gb_hyperscale',
    name: { de: 'Gigabyte-Hyperscaler', en: 'Gigabyte Hyperscaler' },
    requirement: { de: '1 GB Gesamt-Datenvolumen', en: '1 GB total lifetime bytes' },
    accent: '#F59E0B',
    check: (s) => s.totalBytes >= 1_000_000_000,
  },
  {
    id: 'ach_layer_3',
    name: { de: 'Routing-Meister', en: 'Routing Master' },
    requirement: { de: 'OSI Layer 3 freischalten', en: 'Unlock OSI Layer 3' },
    accent: '#10B981',
    check: (s) => s.unlockedLayers.includes(3),
  },
  {
    id: 'ach_layer_5',
    name: { de: 'Sitzungs-Architekt', en: 'Session Architect' },
    requirement: { de: 'OSI Layer 5 freischalten', en: 'Unlock OSI Layer 5' },
    accent: '#F97316',
    check: (s) => s.unlockedLayers.includes(5),
  },
  {
    id: 'ach_full_stack',
    name: { de: 'Vollständiger OSI-Stack', en: 'Full 7-Layer Stack' },
    requirement: { de: 'Alle 7 OSI-Schichten online', en: 'All 7 OSI layers online' },
    accent: '#8B5CF6',
    check: (s) => s.unlockedLayers.includes(7),
  },
  {
    id: 'ach_rack_builder',
    name: { de: 'Rack-Monteur', en: 'Rack Builder' },
    requirement: { de: '25 Generatoren gleichzeitig im Rack', en: 'Own 25 generators simultaneously' },
    accent: '#06B6D4',
    check: (s) => sumOwnedGenerators(s) >= 25,
  },
  {
    id: 'ach_rack_architect',
    name: { de: 'Rechenzentrums-Chef', en: 'Datacenter Director' },
    requirement: { de: '100 Generatoren gleichzeitig im Rack', en: 'Own 100 generators simultaneously' },
    accent: '#8B5CF6',
    check: (s) => sumOwnedGenerators(s) >= 100,
  },
  {
    id: 'ach_upgrade_collector',
    name: { de: 'Hardware-Nerd', en: 'Hardware Enthusiast' },
    requirement: { de: '10 Power-Ups in einem Run', en: 'Buy 10 power-ups in a run' },
    accent: '#F59E0B',
    check: (s) => (s.purchasedUpgrades?.length ?? 0) >= 10,
  },
  {
    id: 'ach_upgrade_tycoon',
    name: { de: 'Upgrade-Imperium', en: 'Upgrade Empire' },
    requirement: { de: '25 Power-Ups in einem Run', en: 'Buy 25 power-ups in a run' },
    accent: '#EC4899',
    check: (s) => (s.purchasedUpgrades?.length ?? 0) >= 25,
  },
  {
    id: 'ach_combo_fever',
    name: { de: 'Overheat Fever', en: 'Overheat Fever' },
    requirement: { de: 'Combo-Serie von 50 erreichen', en: 'Reach a 50 click combo streak' },
    accent: '#E879F9',
    check: (s) => (s.bestCombo ?? 0) >= 50,
  },
  {
    id: 'ach_crit_master',
    name: { de: 'Volltreffer-Admin', en: 'Critical Strike Admin' },
    requirement: { de: '30 Crit-Treffer landen', en: 'Land 30 critical strikes' },
    accent: '#FACC15',
    check: (s) => (s.totalCrits ?? 0) >= 30,
  },
  {
    id: 'ach_comet_hunter',
    name: { de: 'Kometen-Jäger', en: 'Comet Hunter' },
    requirement: { de: '5 fliegende Special-Pakete fangen', en: 'Catch 5 flying special packets' },
    accent: '#FACC15',
    check: (s) => (s.goldenCaught ?? 0) >= 5,
  },
  {
    id: 'ach_incident_hero',
    name: { de: 'Notdienst-Legende', en: 'On-Call Legend' },
    requirement: { de: '5 Rechenzentrums-Pannen lösen', en: 'Resolve 5 datacenter incidents' },
    accent: '#10B981',
    check: (s) => (s.incidentsResolved ?? 0) >= 5,
  },
  {
    id: 'ach_overclock_ascend',
    name: { de: 'Erster Overclock', en: 'First Overclock' },
    requirement: { de: 'Erstes Prestige-Overclock auslösen', en: 'Trigger your first Overclock prestige' },
    accent: '#F97316',
    check: (s) => s.overclockLevel >= 1,
  },
];

export const VALID_OSI_ACHIEVEMENT_IDS = new Set(OSI_CLICKER_ACHIEVEMENTS.map((a) => a.id));

// ============================================================================
// 52 IHK-GRADE OSI SORTING CHALLENGES (ALL 7 LAYERS BALANCED)
// ============================================================================

export interface OsiSortItem {
  id: string;
  label: string;
  kind: LocalizedText;
  layer: OsiLayerNum;
  hint: LocalizedText;
}

export const OSI_SORT_CHALLENGES: OsiSortItem[] = [
  // L1 — Physical (8)
  { id: 'osi_1', label: 'Repeater / Hub', kind: { de: 'Netzwerkgerät', en: 'Network Device' }, layer: 1, hint: { de: 'Verstärkt reine elektrische/optische Signale ohne Adressprüfung (L1).', en: 'Amplifies raw electrical/optical signals without addressing (L1).' } },
  { id: 'osi_2', label: 'RJ45 / Glasfaser (LWL)', kind: { de: 'Übertragungsmedium', en: 'Physical Medium' }, layer: 1, hint: { de: 'Stecker, Kabel und Lichtimpulse gehören immer zu Schicht 1.', en: 'Connectors, cables, and light pulses belong to Layer 1.' } },
  { id: 'osi_3', label: 'Bitstrom (0 & 1)', kind: { de: 'PDU / Datenform', en: 'PDU / Data Unit' }, layer: 1, hint: { de: 'Schicht 1 überträgt einzelne Bits über das physische Medium.', en: 'Layer 1 transmits individual bits over the physical medium.' } },
  { id: 'osi_4', label: 'WLAN-Funksignal (PHY)', kind: { de: 'Physik', en: 'Physical' }, layer: 1, hint: { de: 'Modulation und Funkwellen liegen auf der Bitübertragungsschicht.', en: 'Modulation and radio waves operate at the Physical layer.' } },
  { id: 'osi_33', label: 'Patchpanel & Cat.7-Kabel', kind: { de: 'Verkabelung', en: 'Cabling' }, layer: 1, hint: { de: 'Passive Verkabelungskomponenten arbeiten rein physisch auf L1.', en: 'Passive structured cabling operates strictly on Layer 1.' } },
  { id: 'osi_34', label: 'Medienkonverter (Kupfer ↔ LWL)', kind: { de: 'Signalwandler', en: 'Media Converter' }, layer: 1, hint: { de: 'Wandelt elektrische Signale in Lichtimpulse um (L1).', en: 'Converts electrical pulses into optical signals on L1.' } },
  { id: 'osi_35', label: 'SFP+ Transceiver', kind: { de: 'Hardware-Modul', en: 'Hardware Module' }, layer: 1, hint: { de: 'Steckbares Optik-Modul für die Bitübertragung auf Schicht 1.', en: 'Pluggable optical transceiver for Layer 1 transmission.' } },
  { id: 'osi_36', label: 'Power over Ethernet (PoE)', kind: { de: 'Strom & Signal', en: 'Power & Signal' }, layer: 1, hint: { de: 'Energieversorgung über Adernpaare gehört zur Physik (L1).', en: 'Delivering electrical power over twisted pairs is Layer 1.' } },

  // L2 — Data Link (8)
  { id: 'osi_5', label: 'Switch (Managed L2)', kind: { de: 'Netzwerkgerät', en: 'Network Device' }, layer: 2, hint: { de: 'Ein klassischer Switch schaltet Ethernet-Frames anhand von MAC-Adressen (L2).', en: 'A classic switch forwards Ethernet frames using MAC addresses (L2).' } },
  { id: 'osi_6', label: 'MAC-Adresse (48 Bit)', kind: { de: 'Adressierung', en: 'Addressing' }, layer: 2, hint: { de: 'Die 48-Bit-Hardwareadresse arbeitet auf der Sicherungsschicht (L2).', en: 'The 48-bit hardware address operates at the Data Link layer (L2).' } },
  { id: 'osi_7', label: 'Ethernet-Frame & CRC', kind: { de: 'PDU / Prüfsumme', en: 'PDU / Checksum' }, layer: 2, hint: { de: 'Frames inkl. CRC-Fehlererkennung sind die Datenform auf Schicht 2.', en: 'Frames with CRC error detection are the Layer 2 PDU.' } },
  { id: 'osi_8', label: 'VLAN (IEEE 802.1Q)', kind: { de: 'Segmentierung', en: 'Segmentation' }, layer: 2, hint: { de: '802.1Q fügt ein 4-Byte-Tag direkt in den Ethernet-Frame ein (L2).', en: '802.1Q inserts a 4-byte tag directly into the Ethernet frame (L2).' } },
  { id: 'osi_9', label: 'ARP (Address Resolution)', kind: { de: 'Protokoll', en: 'Protocol' }, layer: 2, hint: { de: 'ARP löst IPv4 zu MAC im lokalen LAN auf — IHK ordnet es L2 zu.', en: 'ARP resolves IPv4 to MAC on the local LAN (Layer 2).' } },
  { id: 'osi_10', label: 'Spanning Tree (STP)', kind: { de: 'Protokoll', en: 'Protocol' }, layer: 2, hint: { de: 'STP verhindert Switching-Schleifen zwischen Switches auf L2.', en: 'STP prevents switching loops between switches on Layer 2.' } },
  { id: 'osi_37', label: 'Bridge & WLAN Access Point', kind: { de: 'Netzwerkgerät', en: 'Network Device' }, layer: 2, hint: { de: 'Bridges und reine Access Points verbinden Frames über MAC-Adressen (L2).', en: 'Bridges and pure Access Points forward frames via MAC addresses (L2).' } },
  { id: 'osi_38', label: 'CSMA/CD & CSMA/CA', kind: { de: 'Zugriffsverfahren', en: 'Media Access' }, layer: 2, hint: { de: 'Zugriffssteuerung auf das Medium liegt in der MAC-Teilschicht (L2).', en: 'Media access control lives in the MAC sublayer (L2).' } },

  // L3 — Network (8)
  { id: 'osi_11', label: 'Router (Core / Edge)', kind: { de: 'Netzwerkgerät', en: 'Network Device' }, layer: 3, hint: { de: 'Router verbinden Netze anhand logischer IP-Adressen (L3).', en: 'Routers connect networks using logical IP addresses (L3).' } },
  { id: 'osi_12', label: 'IPv4 / IPv6', kind: { de: 'Protokoll', en: 'Protocol' }, layer: 3, hint: { de: 'IP sorgt für logische Adressierung und Wegfindung auf Schicht 3.', en: 'IP provides logical addressing and routing on Layer 3.' } },
  { id: 'osi_13', label: 'ICMP (ping / traceroute)', kind: { de: 'Diagnose-Protokoll', en: 'Diagnostic Protocol' }, layer: 3, hint: { de: 'ICMP meldet Diagnose- und Fehlermeldungen auf Vermittlungsschicht L3.', en: 'ICMP reports diagnostics and errors on Network Layer 3.' } },
  { id: 'osi_14', label: 'OSPF / BGP', kind: { de: 'Routing-Protokoll', en: 'Routing Protocol' }, layer: 3, hint: { de: 'Dynamische Routing-Protokolle berechnen Pfade auf Schicht 3.', en: 'Dynamic routing protocols calculate network paths on Layer 3.' } },
  { id: 'osi_15', label: 'Datenpaket (Packet)', kind: { de: 'PDU / Datenform', en: 'PDU / Data Unit' }, layer: 3, hint: { de: 'Die PDU der Vermittlungsschicht (L3) heißt Paket.', en: 'The Network layer (L3) PDU is called a Packet.' } },
  { id: 'osi_16', label: 'IPsec (Tunnel-Modus)', kind: { de: 'VPN-Protokoll', en: 'VPN Protocol' }, layer: 3, hint: { de: 'IPsec verschlüsselt und authentifiziert IP-Pakete direkt auf L3.', en: 'IPsec encrypts and authenticates IP packets directly on Layer 3.' } },
  { id: 'osi_39', label: 'Subnetzmaske & CIDR (/24)', kind: { de: 'Adressierung', en: 'Addressing' }, layer: 3, hint: { de: 'Netz- und Hostanteil trennen logische IP-Netze auf Schicht 3.', en: 'Subnet masks partition logical IP networks on Layer 3.' } },
  { id: 'osi_40', label: 'TTL (Time to Live)', kind: { de: 'Header-Feld', en: 'Header Field' }, layer: 3, hint: { de: 'Verhindert endlose Routing-Schleifen im IP-Header (L3).', en: 'Prevents infinite routing loops in the IP header (L3).' } },

  // L4 — Transport (7)
  { id: 'osi_17', label: 'TCP (3-Way-Handshake)', kind: { de: 'Protokoll', en: 'Protocol' }, layer: 4, hint: { de: 'TCP sichert verbindungsorientierten Ende-zu-Ende-Transport (L4).', en: 'TCP ensures reliable connection-oriented transport (L4).' } },
  { id: 'osi_18', label: 'UDP (Verbindungslos)', kind: { de: 'Protokoll', en: 'Protocol' }, layer: 4, hint: { de: 'UDP transportiert Datagramme schnell ohne Handshake auf L4.', en: 'UDP transports datagrams rapidly without handshakes on L4.' } },
  { id: 'osi_19', label: 'Port-Nummern (0–65535)', kind: { de: 'Adressierung', en: 'Addressing' }, layer: 4, hint: { de: 'Ports ordnen Datenströme konkreten Diensten auf Schicht 4 zu.', en: 'Ports multiplex data streams to specific services on Layer 4.' } },
  { id: 'osi_20', label: 'Segment / Datagramm', kind: { de: 'PDU / Datenform', en: 'PDU / Data Unit' }, layer: 4, hint: { de: 'TCP nutzt Segmente, UDP Datagramme — beide gehören zu L4.', en: 'TCP uses segments, UDP uses datagrams — both on Layer 4.' } },
  { id: 'osi_41', label: 'Sliding Window & Flow-Control', kind: { de: 'Flusssteuerung', en: 'Flow Control' }, layer: 4, hint: { de: 'TCP steuert die Sendegeschwindigkeit Ende-zu-Ende auf L4.', en: 'TCP regulates end-to-end transmission speed on Layer 4.' } },
  { id: 'osi_42', label: 'TCP SYN / ACK / FIN Flags', kind: { de: 'Steuerbits', en: 'Control Flags' }, layer: 4, hint: { de: 'Verbindungsauf- und -abbau im TCP-Header sind klassisch L4.', en: 'Connection setup and teardown flags live in the L4 TCP header.' } },
  { id: 'osi_43', label: 'QUIC (UDP-basiert)', kind: { de: 'Transport-Protokoll', en: 'Transport Protocol' }, layer: 4, hint: { de: 'Modernes Multiplex-Transportprotokoll (Basis für HTTP/3) auf L4.', en: 'Modern multiplexed transport protocol behind HTTP/3 on L4.' } },

  // L5 — Session (6)
  { id: 'osi_21', label: 'RPC (Remote Procedure Call)', kind: { de: 'Sitzungs-Steuerung', en: 'Session Control' }, layer: 5, hint: { de: 'RPC verwaltet Aufruf-Dialoge auf der Sitzungsschicht (L5).', en: 'RPC manages call dialogues on the Session layer (L5).' } },
  { id: 'osi_22', label: 'NetBIOS Session', kind: { de: 'Protokoll', en: 'Protocol' }, layer: 5, hint: { de: 'NetBIOS baut Sitzungen auf, steuert Dialoge und beendet sie (L5).', en: 'NetBIOS establishes, manages, and tears down sessions (L5).' } },
  { id: 'osi_23', label: 'Sitzungs-Checkpoints', kind: { de: 'Wiederaufsetzen', en: 'Synchronization' }, layer: 5, hint: { de: 'Synchronisationspunkte bei Abbrüchen sind Kernaufgabe von L5.', en: 'Sync checkpoints for resuming interrupted dialogs live on L5.' } },
  { id: 'osi_44', label: 'PPTP / L2TP Sitzungsaufbau', kind: { de: 'Tunnel-Dialog', en: 'Tunnel Session' }, layer: 5, hint: { de: 'Verwaltung und Steuerung logischer Sitzungen gehören zu L5.', en: 'Managing and controlling logical tunnel sessions belongs to L5.' } },
  { id: 'osi_45', label: 'Dialogsteuerung (Halb-/Vollduplex)', kind: { de: 'Kommunikation', en: 'Dialog Control' }, layer: 5, hint: { de: 'Regelt, wer wann im Gespräch zwischen Prozessen sendet (L5).', en: 'Coordinates turn-taking between communicating processes on L5.' } },
  { id: 'osi_46', label: 'SIP (Sitzungsinitiierung)', kind: { de: 'VoIP-Steuerung', en: 'VoIP Control' }, layer: 5, hint: { de: 'Initiiert, modifiziert und beendet Multimedia-Sitzungen (L5).', en: 'Initiates, manages, and terminates multimedia sessions (L5).' } },

  // L6 — Presentation (7)
  { id: 'osi_24', label: 'TLS / SSL Verschlüsselung', kind: { de: 'Sicherheit', en: 'Encryption' }, layer: 6, hint: { de: 'Verschlüsselung und Entschlüsselung der Nutzdaten liegt klassisch auf L6.', en: 'Payload encryption and decryption are classic Layer 6 tasks.' } },
  { id: 'osi_25', label: 'UTF-8 / ASCII / JSON', kind: { de: 'Zeichensatz & Format', en: 'Encoding & Format' }, layer: 6, hint: { de: 'Zeichenkodierung und Datenformate übersetzt die Darstellungsschicht (L6).', en: 'Character encoding and data serialization live on Presentation (L6).' } },
  { id: 'osi_26', label: 'GZIP-Kompression / JPEG', kind: { de: 'Kompression', en: 'Compression' }, layer: 6, hint: { de: 'Komprimierung und Medienformate gehören zur Schicht 6.', en: 'Compression and media representations belong to Layer 6.' } },
  { id: 'osi_47', label: 'MIME & Base64-Kodierung', kind: { de: 'Datenformat', en: 'Data Format' }, layer: 6, hint: { de: 'Wandelt Binärdaten in standardisierte Textformate um (L6).', en: 'Transforms binary payloads into standardized text formats (L6).' } },
  { id: 'osi_48', label: 'XML / ASN.1 Serialisierung', kind: { de: 'Syntax-Übersetzung', en: 'Syntax Translation' }, layer: 6, hint: { de: 'Plattformunabhängige Datendarstellung ist Kernaufgabe von L6.', en: 'Platform-independent data representation is Layer 6.' } },
  { id: 'osi_49', label: 'X.509 Zertifikatsformat', kind: { de: 'Krypto-Struktur', en: 'Crypto Format' }, layer: 6, hint: { de: 'Standardisierte Kodierung kryptografischer Zertifikate (L6).', en: 'Standardized encoding of cryptographic certificates (L6).' } },
  { id: 'osi_50', label: 'End-to-End Payload-Kompression', kind: { de: 'Datenreduktion', en: 'Data Reduction' }, layer: 6, hint: { de: 'Reduziert die Datenmenge vor dem Versand auf Darstellungsschicht L6.', en: 'Reduces payload size before transport on Presentation Layer 6.' } },

  // L7 — Application (8)
  { id: 'osi_27', label: 'HTTP / HTTPS', kind: { de: 'Web-Protokoll', en: 'Web Protocol' }, layer: 7, hint: { de: 'Web-Abfragen zwischen Browser und Server laufen auf Schicht 7.', en: 'Web requests between browser and server run on Layer 7.' } },
  { id: 'osi_28', label: 'DNS (Namensauflösung)', kind: { de: 'Protokoll', en: 'Protocol' }, layer: 7, hint: { de: 'DNS ist ein Anwendungsprotokoll der Schicht 7 (nutzt UDP/TCP 53).', en: 'DNS is a Layer 7 application protocol (running over UDP/TCP 53).' } },
  { id: 'osi_29', label: 'SSH (Secure Shell)', kind: { de: 'Fernwartung', en: 'Remote Shell' }, layer: 7, hint: { de: 'SSH stellt die verschlüsselte Terminal-Anwendung auf L7 bereit.', en: 'SSH provides the encrypted remote terminal application on L7.' } },
  { id: 'osi_30', label: 'SMTP / IMAP', kind: { de: 'E-Mail-Protokoll', en: 'Mail Protocol' }, layer: 7, hint: { de: 'E-Mail-Versand und -Abruf gehören zur Anwendungsschicht (L7).', en: 'Email delivery and retrieval belong to the Application layer (L7).' } },
  { id: 'osi_31', label: 'DHCP (IP-Vergabe)', kind: { de: 'Protokoll', en: 'Protocol' }, layer: 7, hint: { de: 'DHCP arbeitet als Anwendungsdienst auf Schicht 7 (UDP 67/68).', en: 'DHCP runs as a Layer 7 application service (UDP 67/68).' } },
  { id: 'osi_32', label: 'SMB / FTP', kind: { de: 'Dateidienst', en: 'File Service' }, layer: 7, hint: { de: 'Dateifreigaben und Dateiübertragung sind Dienste auf Schicht 7.', en: 'File sharing and transfer services operate on Layer 7.' } },
  { id: 'osi_51', label: 'SNMP & Syslog', kind: { de: 'Monitoring', en: 'Monitoring' }, layer: 7, hint: { de: 'Netzwerk-Monitoring und Log-Übertragung laufen als Dienste auf L7.', en: 'Network monitoring and centralized logging run on Layer 7.' } },
  { id: 'osi_52', label: 'Web Application Firewall (WAF)', kind: { de: 'L7-Security', en: 'L7 Security' }, layer: 7, hint: { de: 'Analysiert HTTP-Requests, Cookies & SQLi direkt auf Anwendungsschicht L7.', en: 'Inspects HTTP payloads, cookies & SQLi directly on Layer 7.' } },
];

// ============================================================================
// 48 PROGRESSIVE IT-ADMIN COMEDY NEWS TICKER HEADLINES
// ============================================================================

export interface OsiTickerItem {
  minLayer: number;
  text: LocalizedText;
}

export const OSI_COMEDY_TICKER: OsiTickerItem[] = [
  // Early Game (L1–L2)
  { minLayer: 1, text: { de: 'EILMELDUNG: Azubi sucht im Lager seit 45 Minuten nach einem 10-Meter-WLAN-Kabel.', en: 'BREAKING: Intern has been looking for a 10-meter Wi-Fi cable in storage for 45 minutes.' } },
  { minLayer: 1, text: { de: 'Layer-8-Diagnose: Das Problem sitzt exakt 40 cm vor dem Monitor.', en: 'Layer 8 diagnosis: The root cause sits exactly 40 cm in front of the monitor.' } },
  { minLayer: 1, text: { de: 'Patchkabel-Knoten offiziell als nationales Kulturerbe im Serverschrank anerkannt.', en: 'Rack cable knot officially declared a UNESCO heritage monument.' } },
  { minLayer: 1, text: { de: 'Helpdesk-Weisheit #1: „Haben Sie das Gerät schon aus- und wieder eingeschaltet?“', en: 'Helpdesk Wisdom #1: "Have you tried turning it off and on again?"' } },
  { minLayer: 1, text: { de: 'Dokumentation auf dem neuesten Stand: Drei neue Post-its kleben am Switch.', en: 'Documentation updated: Three fresh sticky notes attached to the switch.' } },
  { minLayer: 1, text: { de: 'Stromausfall im Büro: Nur dein Laptop und die Kaffeemaschine laufen an der USV.', en: 'Office power outage: Only your laptop and the espresso machine survive on the UPS.' } },
  { minLayer: 1, text: { de: 'Neuer Rekord: 120 Klicks pro Minute — der Betriebsrat prüft deine Maus.', en: 'New record: 120 clicks/min — ergonomics department is investigating your mouse.' } },
  { minLayer: 1, text: { de: 'Merksatz des Tages: „Bitte nicht anfassen!“ ist ein gültiges Sicherheitskonzept.', en: 'Rule of the day: "Do not touch!" is a valid physical security control.' } },
  { minLayer: 1, text: { de: 'Kollege fragt, ob man gelöschte Bytes einfach wieder aus dem Papierkorb holen kann.', en: 'Coworker asks if dropped packets can be recovered from the Recycle Bin.' } },
  { minLayer: 1, text: { de: 'Erster Repeater läuft: Die Bits kommen jetzt deutlich motivierter an.', en: 'First repeater online: Bits now arrive with noticeably higher morale.' } },
  { minLayer: 2, text: { de: 'Switch-LEDs blinken wie eine 90er-Jahre-Disco — jemand hat wieder einen Loop gesteckt.', en: 'Switch LEDs blinking like a 90s rave — someone plugged a cable into both ends again.' } },
  { minLayer: 2, text: { de: 'MAC-Adresse in Stein gemeißelt. Zumindest bis jemand `macchanger` entdeckt.', en: 'MAC address burned into silicon. Until someone discovers spoofing.' } },
  { minLayer: 2, text: { de: 'VLAN 999 „Gäste & Drucker“ erfolgreich vom Buchhaltungsnetz isoliert.', en: 'VLAN 999 "Guests & Cursed Printers" successfully quarantined from Finance.' } },
  { minLayer: 2, text: { de: 'ARP ruft verzweifelt in den Raum: „WER HAT DIE 192.168.1.42?!“', en: 'ARP yelling across the LAN: "WHO HAS 192.168.1.42?!"' } },
  { minLayer: 2, text: { de: 'Spanning Tree hat gerade deine Karriere vor einem Broadcast-Sturm gerettet.', en: 'Spanning Tree just saved your career from a broadcast storm.' } },
  { minLayer: 2, text: { de: 'Chef fragt, warum der neue Switch keinen HDMI-Anschluss für PowerPoint hat.', en: 'Boss asks why the new enterprise switch has no HDMI port for PowerPoint.' } },

  // Mid Game (L3–L5)
  { minLayer: 3, text: { de: 'Es ist kein DNS. Es kann kein DNS sein. Spoiler: Es war DNS.', en: 'It’s not DNS. There’s no way it’s DNS. Spoiler: It was DNS.' } },
  { minLayer: 3, text: { de: 'BGP-Tippfehler: Der halbe europäische Internetverkehr läuft kurz über deinen Raspberry Pi.', en: 'BGP typo: Half of European internet traffic briefly routed through your Raspberry Pi.' } },
  { minLayer: 3, text: { de: 'Ping 127.0.0.1: „Es gibt keinen Ort wie Zuhause.“', en: 'Ping 127.0.0.1: "There is no place like home."' } },
  { minLayer: 3, text: { de: 'Subnetz /30 berechnet — und plötzlich bleibt noch eine IP für die Kaffeemaschine frei.', en: 'Calculated a /30 subnet — somehow still squeezed in an IP for the coffee machine.' } },
  { minLayer: 3, text: { de: 'Traceroute nach Bielefeld: 30 Hops, nur Sternchen (* * *).', en: 'Traceroute to Bielefeld: 30 hops, nothing but asterisks (* * *).' } },
  { minLayer: 3, text: { de: 'Kollege vergibt 192.168.1.255 als Server-IP. Das gesamte Büro applaudiert sarkastisch.', en: 'Coworker assigns 192.168.1.255 as a server IP. Entire office claps sarcastically.' } },
  { minLayer: 3, text: { de: 'IPv4-Adressen sind ausverkauft — aber wir haben noch 340 Sextillionen IPv6-Adressen im Keller.', en: 'IPv4 sold out — luckily we still have 340 undecillion IPv6 addresses in the basement.' } },
  { minLayer: 4, text: { de: 'TCP geht in eine Bar und sagt: „Hallo, ich möchte ein Bier.“ — „Sie möchten ein Bier?“ — „Ja, ein Bier!“', en: 'TCP walks into a bar: "Hi, I want a beer." — "You want a beer?" — "Yes, one beer!"' } },
  { minLayer: 4, text: { de: 'Ich würde dir einen UDP-Witz erzählen, aber mir egal, ob er ankommt.', en: 'I’d tell you a UDP joke, but I don’t care if you get it.' } },
  { minLayer: 4, text: { de: 'Firewall-Regel „ALLOW ANY ANY (temporär zum Testen)“ feiert heute 6-jähriges Jubiläum.', en: 'Firewall rule "ALLOW ANY ANY (temp test)" celebrates its 6th birthday today.' } },
  { minLayer: 4, text: { de: 'Port 23 (Telnet) gesichtet! Alle FISIs im Umkreis von 500 Metern zucken zusammen.', en: 'Port 23 (Telnet) spotted! Every sysadmin within 500 meters flinches simultaneously.' } },
  { minLayer: 4, text: { de: 'Port 443 trägt das halbe Internet auf seinen Schultern und beschwert sich nie.', en: 'Port 443 carrying half the modern internet on its shoulders without complaining.' } },
  { minLayer: 5, text: { de: 'Session-Timeout nach 14 Minuten Inaktivität — genau als die 3-seitige Doku fast fertig war.', en: 'Session timed out after 14 minutes — right before you hit Save on the 3-page report.' } },
  { minLayer: 5, text: { de: 'NetBIOS ruft aus dem Jahr 1998 an und möchte seine Namensauflösung zurück.', en: 'NetBIOS called from 1998 and wants its name resolution back.' } },
  { minLayer: 5, text: { de: 'RPC-Checkpoint gesetzt: Selbst ein Windows-Zwangsupdate kann dich jetzt nicht stoppen.', en: 'RPC checkpoint saved: Not even a surprise Windows reboot can stop you now.' } },
  { minLayer: 5, text: { de: 'Kein Backup, kein Mitleid — aber dein Session-Broker hält eisern durch.', en: 'No backup, no mercy — yet your Session Broker holds the line.' } },

  // Late Game (L6–L7 & Overclock)
  { minLayer: 6, text: { de: 'TLS-Zertifikat läuft am Sonntag um 03:17 Uhr ab. Klassiker.', en: 'TLS certificate expires Sunday at 03:17 AM. Absolute classic.' } },
  { minLayer: 6, text: { de: 'Zeichensatz-Salat auf L6: „GrÃ¼ÃŸe aus der PrÃ¼fung!“ — bitte auf UTF-8 stellen.', en: 'Encoding soup on L6: "GrÃ¼ÃŸe!" — somebody forgot UTF-8 again.' } },
  { minLayer: 6, text: { de: 'Passwort „Sommer2026!“ wurde von der TLS-Engine vor Scham selbst gelöscht.', en: 'Password "Summer2026!" deleted itself out of pure embarrassment.' } },
  { minLayer: 6, text: { de: 'GZIP-Kompression aktiviert: Dein 40-Seiten-Projektbericht passt jetzt auf eine Diskette.', en: 'GZIP enabled: Your 40-page IHK project report now fits on a floppy disk.' } },
  { minLayer: 6, text: { de: 'Symmetrisch oder asymmetrisch? Im Hybrid-Handshake einfach beides nehmen — genial!', en: 'Symmetric or asymmetric? Hybrid TLS takes both — absolute big-brain move.' } },
  { minLayer: 7, text: { de: 'Freitag 16:59 Uhr: „Ich schieb nur noch schnell einen kleinen Fix in Produktion…“', en: 'Friday 4:59 PM: "Just pushing a tiny one-line hotfix to production…"' } },
  { minLayer: 7, text: { de: 'Chef fragt: „Können wir die Cloud auch einmal ausdrucken und in den Ordner heften?“', en: 'Boss asks: "Can we print out the Cloud and file it in a binder?"' } },
  { minLayer: 7, text: { de: 'HTTP 418: I’m a teapot — aber ein verdammt hochverfügbarer Teekessel.', en: 'HTTP 418: I’m a teapot — but a remarkably high-availability teapot.' } },
  { minLayer: 7, text: { de: 'DHCP-Lease abgelaufen: Der Bürodrucker hat jetzt die IP vom Domain Controller.', en: 'DHCP lease expired: The office printer just stole the Domain Controller’s IP.' } },
  { minLayer: 7, text: { de: 'Wireshark zeigt 99 % Katzenvideos und 1 % wichtige Geschäfts-E-Mails.', en: 'Wireshark reports 99% cat videos and 1% mission-critical spreadsheets.' } },
  { minLayer: 7, text: { de: 'Dein Hyperscale-Cluster braucht jetzt eine eigene Windkraftanlage auf dem Dach.', en: 'Your hyperscale cluster now requires its own rooftop wind turbine.' } },
  { minLayer: 7, text: { de: 'Monitoring meldet: Alle 7 OSI-Schichten grün. Verdächtig. Sehr verdächtig.', en: 'Monitoring reports all 7 OSI layers green. Suspicious. Very suspicious.' } },
  { minLayer: 7, text: { de: 'IHK-Prüfungsausschuss nickt anerkennend beim Anblick deiner OSI-Statistik.', en: 'Exam board nods in quiet respect at your OSI mastery stats.' } },
  { minLayer: 7, text: { de: 'Rechenzentrum jetzt so heiß, dass das Kühlwasser offiziell als Fernwärme verkauft wird.', en: 'Datacenter running so hot the coolant now heats three neighboring blocks.' } },
  { minLayer: 7, text: { de: '„Funktioniert auf meinem Rechner“ — dann liefern wir eben deinen Rechner aus!', en: '"Works on my machine" — fine, we’re shipping your machine in a container!' } },
  { minLayer: 7, text: { de: '99,999 % Uptime erreicht: Fips genehmigt sich eine feierliche Tasse Kakao.', en: '99.999% uptime achieved: Fips celebrates with a well-earned mug of cocoa.' } },
];

// ============================================================================
// 14 LIVE COMEDY DATACENTER INCIDENTS (OSI QUIZ TO PATCH FOR BIG JACKPOT)
// ============================================================================

export interface OsiIncidentDef {
  id: string;
  headline: LocalizedText;
  detail: LocalizedText;
  layer: OsiLayerNum;
  hint: LocalizedText;
  successQuip: LocalizedText;
  missQuip: LocalizedText;
}

export const OSI_INCIDENTS: OsiIncidentDef[] = [
  {
    id: 'inc_vacuum',
    headline: { de: 'ALARM: Chef zieht Patchkabel für den Staubsauger!', en: 'ALERT: Boss unplugged the patch cable for a vacuum!' },
    detail: { de: 'Link-LED ist tot — auf welcher OSI-Schicht steckst du das RJ45-Kabel wieder rein?', en: 'Link LED is dead — which OSI layer do you fix when plugging RJ45 back in?' },
    layer: 1,
    hint: { de: 'Kabel, Stecker und Strom/Signale liegen immer auf L1 Bitübertragung.', en: 'Cables, plugs, and physical signals always live on L1 Physical.' },
    successQuip: { de: 'Kabel gesichert & mit Gaffa-Tape fixiert!', en: 'Cable re-plugged and reinforced with duct tape!' },
    missQuip: { de: 'Staubsauger hat gewonnen. Ticket auf Montag verschoben.', en: 'Vacuum won. Ticket moved to Monday morning.' },
  },
  {
    id: 'inc_fiber_bend',
    headline: { de: 'ALARM: Glasfaserkabel im 90°-Winkel geknickt!', en: 'ALERT: Fiber cable bent at a 90° angle!' },
    detail: { de: 'Das Licht fällt quasi aus dem Kabel — welche Schicht ist betroffen?', en: 'Light pulses are literally spilling out — which layer is affected?' },
    layer: 1,
    hint: { de: 'Lichtwellenleiter und optische Übertragung gehören zu L1.', en: 'Fiber optics and light signals belong to L1.' },
    successQuip: { de: 'Biegeradius gerettet — Lichtgeschwindigkeit wieder da!', en: 'Bend radius restored — speed of light is back!' },
    missQuip: { de: 'Praktikant holt neue Glasfaser aus dem Keller…', en: 'Intern sent to fetch fresh fiber from storage…' },
  },
  {
    id: 'inc_broadcast_storm',
    headline: { de: 'ALARM: Switch-Schleife! Broadcast-Sturm im 2. OG!', en: 'ALERT: Switch Loop! Broadcast storm on Floor 2!' },
    detail: { de: 'Frames kreisen endlos zwischen Ports — welche Schicht rettest du mit STP?', en: 'Ethernet frames are looping forever — which layer does STP save?' },
    layer: 2,
    hint: { de: 'Switches, Frames und Spanning Tree (STP) arbeiten auf L2 Sicherung.', en: 'Switches, frames, and STP operate on L2 Data Link.' },
    successQuip: { de: 'STP aktiv! Der Switch hört endlich auf zu glühen.', en: 'STP engaged! The switch finally stops glowing red.' },
    missQuip: { de: 'Jemand hat einfach die Sicherung rausgedreht. Auch eine Lösung.', en: 'Someone flipped the breaker. Technically stopped the loop.' },
  },
  {
    id: 'inc_vlan_oops',
    headline: { de: 'ALARM: Kaffeemaschine im Management-VLAN!', en: 'ALERT: Coffee machine joined the Management VLAN!' },
    detail: { de: 'Du korrigierst das 802.1Q-Tag am Switch-Port — welche OSI-Schicht?', en: 'You fix the 802.1Q tag on the switch port — which OSI layer?' },
    layer: 2,
    hint: { de: 'VLAN-Tagging (IEEE 802.1Q) steckt direkt im Ethernet-Frame (L2).', en: '802.1Q VLAN tagging lives inside the Ethernet frame (L2).' },
    successQuip: { de: 'Kaffeemaschine sicher im IoT-VLAN isoliert!', en: 'Coffee machine safely exiled to the IoT VLAN!' },
    missQuip: { de: 'Die Kaffeemaschine hat jetzt Domain-Admin-Rechte…', en: 'The coffee machine now has Domain Admin privileges…' },
  },
  {
    id: 'inc_bgp_typo',
    headline: { de: 'ALARM: BGP-Tippfehler routet Europa über deinen Laptop!', en: 'ALERT: BGP typo routes Europe through your laptop!' },
    detail: { de: 'IP-Routing-Tabellen spielen verrückt — auf welcher Schicht greifst du ein?', en: 'IP routing tables are going wild — which layer do you patch?' },
    layer: 3,
    hint: { de: 'IP-Adressierung, Router und BGP/OSPF gehören zu L3 Vermittlung.', en: 'IP addressing, routers, and BGP/OSPF belong to L3 Network.' },
    successQuip: { de: 'BGP-Route zurückgezogen — dein Lüfter atmet auf!', en: 'BGP prefix withdrawn — your laptop fan survives!' },
    missQuip: { de: 'Du bist jetzt offiziell ein Tier-1-Internetprovider.', en: 'Congratulations, you are now a Tier-1 ISP.' },
  },
  {
    id: 'inc_icmp_ping',
    headline: { de: 'ALARM: „Das Internet ist kaputt!“ — Ping sagt Destination Unreachable', en: 'ALERT: "The internet is broken!" — Ping says Destination Unreachable' },
    detail: { de: 'Du prüfst ICMP und Default-Gateway — welche OSI-Schicht?', en: 'You inspect ICMP and the default gateway — which OSI layer?' },
    layer: 3,
    hint: { de: 'ICMP und IP-Gateway-Routing arbeiten auf Schicht 3.', en: 'ICMP and IP gateway routing work on Layer 3.' },
    successQuip: { de: 'Default-Gateway ergänzt — das Internet lebt wieder!', en: 'Default gateway restored — the internet is alive!' },
    missQuip: { de: 'Nutzer startet trotzdem dreimal den Monitor neu.', en: 'User still reboots their monitor three times.' },
  },
  {
    id: 'inc_syn_flood',
    headline: { de: 'ALARM: Smart-Kühlschrank fährt eine SYN-Flood!', en: 'ALERT: Smart fridge launched a SYN Flood!' },
    detail: { de: 'Halboffene TCP-Verbindungen auf Port 443 verstopfen alles — welche Schicht?', en: 'Half-open TCP connections on port 443 are flooding us — which layer?' },
    layer: 4,
    hint: { de: 'TCP, SYN-Handshakes und Ports liegen auf L4 Transport.', en: 'TCP, SYN handshakes, and ports live on L4 Transport.' },
    successQuip: { de: 'SYN-Cookies aktiviert! Kühlschrank kaltgestellt.', en: 'SYN cookies enabled! Fridge put on ice.' },
    missQuip: { de: 'Der Kühlschrank hat 400 Liter Milch nachbestellt.', en: 'The fridge ordered 400 liters of milk.' },
  },
  {
    id: 'inc_udp_voip',
    headline: { de: 'ALARM: Chef klingt im Call wie ein Roboter aus 1984!', en: 'ALERT: Boss sounds like a 1984 robot on the call!' },
    detail: { de: 'UDP-Datagramme auf VoIP-Ports gehen verloren — welche OSI-Schicht?', en: 'UDP datagrams on VoIP ports are dropping — which OSI layer?' },
    layer: 4,
    hint: { de: 'UDP-Datagramme und Port-Multiplexing gehören zu L4 Transport.', en: 'UDP datagrams and port multiplexing belong to L4 Transport.' },
    successQuip: { de: 'QoS für UDP aktiv — leider versteht man die Extra-Aufgaben jetzt klar.', en: 'UDP QoS fixed — unfortunately you can now hear the extra tasks clearly.' },
    missQuip: { de: '„Hört ihr mich?!“ — „Knister… bzzzt…“', en: '"Can you hear me?!" — "Crackle… bzzzt…"' },
  },
  {
    id: 'inc_rpc_drop',
    headline: { de: 'ALARM: RPC-Sitzung bei 99 % Upload eingefroren!', en: 'ALERT: RPC session froze at 99% upload!' },
    detail: { de: 'Du nutzt Sitzungs-Checkpoints zum Wiederaufsetzen — welche Schicht?', en: 'You trigger session checkpoints to resume — which layer?' },
    layer: 5,
    hint: { de: 'RPC-Dialogsteuerung und Checkpoints sind Kernaufgabe von L5 Sitzung.', en: 'RPC dialogs and checkpoints are Layer 5 Session.' },
    successQuip: { de: 'Checkpoint gerettet — Upload bei 100 %!', en: 'Checkpoint resumed — upload hit 100%!' },
    missQuip: { de: 'Nochmal von 0 % starten. Zeit für noch einen Kaffee.', en: 'Restarting from 0%. Time for another coffee.' },
  },
  {
    id: 'inc_netbios_ghost',
    headline: { de: 'ALARM: Uralter Buchhaltungs-Server weckt NetBIOS-Sitzungen!', en: 'ALERT: Ancient accounting server spawning NetBIOS sessions!' },
    detail: { de: 'Sitzungsauf- und -abbau im Altnetz hängt — welche OSI-Schicht?', en: 'Legacy session setup & teardown is stuck — which OSI layer?' },
    layer: 5,
    hint: { de: 'NetBIOS-Sitzungssteuerung gehört zur Sitzungsschicht L5.', en: 'NetBIOS session management belongs to Layer 5.' },
    successQuip: { de: 'Alt-Session sauber beendet — Server schnurrt wieder!', en: 'Legacy session closed cleanly — server purrs again!' },
    missQuip: { de: 'Server summt weiter. Niemand weiß, wo er physisch steht.', en: 'Server keeps humming. Nobody knows which room it is in.' },
  },
  {
    id: 'inc_tls_expired',
    headline: { de: 'ALARM: TLS-Zertifikat aus 2019 gerade abgelaufen!', en: 'ALERT: TLS certificate from 2019 just expired!' },
    detail: { de: 'Verschlüsselung & X.509-Darstellung schlagen fehl — welche OSI-Schicht?', en: 'Payload encryption & X.509 formatting failed — which OSI layer?' },
    layer: 6,
    hint: { de: 'Verschlüsselung (TLS/SSL) und Datenkodierung liegen im OSI-Modell auf L6.', en: 'Encryption (TLS/SSL) and encoding live on OSI Layer 6.' },
    successQuip: { de: 'Let’s-Encrypt-Auto-Renew eingerichtet — grünes Schloss gerettet!', en: 'Auto-renew enabled — green padlock restored!' },
    missQuip: { de: 'Kunde klickt mutig auf „Risiko akzeptieren und fortfahren“.', en: 'Client bravely clicks "Proceed anyway (unsafe)".' },
  },
  {
    id: 'inc_utf8_mojibake',
    headline: { de: 'ALARM: Rechnungen zeigen „KÃ¤sebrÃ¶tchen“ statt „Käsebrötchen“!', en: 'ALERT: Invoices print "KÃ¤sebrÃ¶tchen" instead of UTF-8!' },
    detail: { de: 'Zeichensatz-Übersetzung zwischen ASCII & UTF-8 klemmt — welche Schicht?', en: 'Character encoding translation broke — which OSI layer?' },
    layer: 6,
    hint: { de: 'Zeichensätze (UTF-8/ASCII), JSON & Kompression gehören zu L6 Darstellung.', en: 'Character sets (UTF-8/ASCII), JSON & compression are L6 Presentation.' },
    successQuip: { de: 'UTF-8 erzwungen — alle Umlaute gerettet!', en: 'UTF-8 enforced — umlauts saved!' },
    missQuip: { de: 'Buchhaltung verkauft jetzt offiziell „KÃ¤se“.', en: 'Accounting now officially sells "KÃ¤se".' },
  },
  {
    id: 'inc_always_dns',
    headline: { de: 'ALARM: Niemand erreicht das Intranet — es ist mal wieder DNS!', en: 'ALERT: Nobody can reach the intranet — it is DNS again!' },
    detail: { de: 'Namensauflösung streikt — auf welcher OSI-Schicht läuft DNS?', en: 'Name resolution failed — which OSI layer does DNS run on?' },
    layer: 7,
    hint: { de: 'DNS ist ein Anwendungsprotokoll der Schicht 7.', en: 'DNS is a Layer 7 Application protocol.' },
    successQuip: { de: 'DNS-Zone gefixt! Es war wirklich mal wieder DNS.', en: 'DNS zone fixed! It really was DNS again.' },
    missQuip: { de: 'Alle tippen ab sofort 10.42.8.15 auswendig in den Browser.', en: 'Everyone now types 10.42.8.15 into their browser by hand.' },
  },
  {
    id: 'inc_friday_http',
    headline: { de: 'ALARM: Freitag 16:59 Uhr — Webshop wirft HTTP 500!', en: 'ALERT: Friday 4:59 PM — Webshop throwing HTTP 500!' },
    detail: { de: 'Du debuggst HTTP-Header & WAF-Regeln — welche OSI-Schicht?', en: 'You debug HTTP headers & WAF rules — which OSI layer?' },
    layer: 7,
    hint: { de: 'HTTP/HTTPS und Web Application Firewalls arbeiten auf L7 Anwendung.', en: 'HTTP/HTTPS and WAFs operate on Layer 7 Application.' },
    successQuip: { de: 'Hotfix live! Du schaffst es pünktlich ins Wochenende!', en: 'Hotfix live! You made it to the weekend on time!' },
    missQuip: { de: 'Wochenend-Bereitschaft aktiviert. Pizza ist unterwegs.', en: 'Weekend on-call triggered. Emergency pizza dispatched.' },
  },
];

// ============================================================================
// DETERMINISTIC MATH ENGINE (GENERATORS, UPGRADES, CRITS, BULK BUY, OFFLINE)
// ============================================================================

export function getOsiGeneratorCost(layer: number, ownedCount: number): number {
  const def = OSI_GENERATORS.find((g) => g.layer === layer) ?? OSI_GENERATORS[0];
  return Math.round(def.baseCost * Math.pow(1.16, Math.max(0, ownedCount)));
}

export interface BulkPurchaseQuote {
  count: number;
  totalCost: number;
}

export function computeBulkGeneratorPurchase(
  layer: number,
  ownedCount: number,
  availableBytes: number,
  mode: OsiBuyMode
): BulkPurchaseQuote {
  const safeOwned = Math.max(0, Math.floor(ownedCount));
  const safeBytes = Math.max(0, availableBytes);

  if (mode === '1') {
    return { count: 1, totalCost: getOsiGeneratorCost(layer, safeOwned) };
  }

  if (mode === '10' || mode === '25') {
    const qty = mode === '25' ? 25 : 10;
    let totalCost = 0;
    for (let i = 0; i < qty; i++) {
      totalCost += getOsiGeneratorCost(layer, safeOwned + i);
    }
    return { count: qty, totalCost };
  }

  // mode === 'max': buy as many as affordable (at least quote 1 if unaffordable)
  const firstCost = getOsiGeneratorCost(layer, safeOwned);
  if (safeBytes < firstCost) {
    return { count: 1, totalCost: firstCost };
  }
  let count = 0;
  let totalCost = 0;
  while (count < 250) {
    const nextCost = getOsiGeneratorCost(layer, safeOwned + count);
    if (totalCost + nextCost > safeBytes) break;
    totalCost += nextCost;
    count++;
  }
  return { count: Math.max(1, count), totalCost };
}

export function hasOsiUpgrade(state: OsiClickerSaveState, upgradeId: string): boolean {
  return Array.isArray(state.purchasedUpgrades) && state.purchasedUpgrades.includes(upgradeId);
}

export function hasPrestigeNode(state: OsiClickerSaveState, nodeId: string): boolean {
  return Array.isArray(state.prestigeNodes) && state.prestigeNodes.includes(nodeId);
}

/**
 * Effective run bytes: before the first Overclock, legacy saves or test snapshots that only
 * set `totalBytes` still work seamlessly. Once overclocked (`overclockLevel >= 1`), `runBytes`
 * strictly tracks the current prestige run so L2–L7 and upgrades are earned cleanly again.
 */
export function getEffectiveRunBytes(state: OsiClickerSaveState): number {
  const rb = typeof state.runBytes === 'number' && Number.isFinite(state.runBytes) ? state.runBytes : undefined;
  if (state.overclockLevel > 0) {
    return Math.max(0, rb ?? 0);
  }
  return Math.max(0, rb ?? 0, state.totalBytes ?? 0);
}

export function evaluateOsiAchievements(state: OsiClickerSaveState): string[] {
  const existing = new Set(state.unlockedAchievements ?? []);
  const newlyUnlocked: string[] = [];
  for (const ach of OSI_CLICKER_ACHIEVEMENTS) {
    if (!existing.has(ach.id) && ach.check(state)) {
      newlyUnlocked.push(ach.id);
    }
  }
  return newlyUnlocked;
}

export function getCoolantMultiplier(state: OsiClickerSaveState): number {
  const count = state.unlockedAchievements?.length ?? 0;
  if (count <= 0) return 1;
  const perAch = hasPrestigeNode(state, 'oc_coolant_surge') ? 0.045 : 0.03;
  const cryoMult = hasOsiUpgrade(state, 'up_rack_liquid_cool') ? 1.35 : 1;
  return 1 + count * perAch * cryoMult;
}

export function getLayerUpgradeMultiplier(state: OsiClickerSaveState, layer: number): number {
  let mult = 1;
  if (layer === 1) {
    if (hasOsiUpgrade(state, 'up_l1_zipties')) mult *= 2;
    if (hasOsiUpgrade(state, 'up_l1_fiber')) mult *= 3;
    if (hasOsiUpgrade(state, 'up_l1_laser_backbone')) mult *= 4;
  } else if (layer === 2) {
    if (hasOsiUpgrade(state, 'up_l2_stp')) mult *= 2;
    if (hasOsiUpgrade(state, 'up_l2_jumbo')) mult *= 3;
    if (hasOsiUpgrade(state, 'up_l2_mlag_fabric')) mult *= 4;
  } else if (layer === 3) {
    if (hasOsiUpgrade(state, 'up_l3_ospf')) mult *= 2;
    if (hasOsiUpgrade(state, 'up_l3_ipv6')) mult *= 3;
    if (hasOsiUpgrade(state, 'up_l3_anycast_grid')) mult *= 4;
  } else if (layer === 4) {
    if (hasOsiUpgrade(state, 'up_l4_synack')) mult *= 2;
    if (hasOsiUpgrade(state, 'up_l4_quic')) mult *= 3;
    if (hasOsiUpgrade(state, 'up_l4_mptcp_turbo')) mult *= 4;
  } else if (layer === 5) {
    if (hasOsiUpgrade(state, 'up_l5_checkpoint')) mult *= 2;
    if (hasOsiUpgrade(state, 'up_l5_rpc_immortal')) mult *= 3;
    if (hasOsiUpgrade(state, 'up_l5_zero_drop_mesh')) mult *= 4;
  } else if (layer === 6) {
    if (hasOsiUpgrade(state, 'up_l6_aes_ni')) mult *= 2;
    if (hasOsiUpgrade(state, 'up_l6_brotli')) mult *= 3;
    if (hasOsiUpgrade(state, 'up_l6_quantum_pqc')) mult *= 4;
  } else if (layer === 7) {
    if (hasOsiUpgrade(state, 'up_l7_dns_speed')) mult *= 2;
    if (hasOsiUpgrade(state, 'up_l7_k8s')) mult *= 3;
    if (hasOsiUpgrade(state, 'up_l7_edge_singularity')) mult *= 4;
  }
  return mult;
}

export function getGlobalBpsMultiplier(state: OsiClickerSaveState): number {
  const ocStep = hasPrestigeNode(state, 'oc_hyper_architect') ? 1.0 : 0.5;
  const overclockMult = 1 + state.overclockLevel * ocStep;
  const challengeBonus = 1 + Math.min(2.5, state.solvedChallenges * 0.05);
  const dualWanMult = hasOsiUpgrade(state, 'up_dual_wan')
    ? 1 + (state.unlockedLayers?.length ?? 1) * 0.1
    : 1;
  const shieldMult = hasOsiUpgrade(state, 'up_layer8_shield') ? 1.3 : 1;
  const coolantMult = getCoolantMultiplier(state);
  return overclockMult * challengeBonus * dualWanMult * shieldMult * coolantMult;
}

export function computeOsiLayerBps(state: OsiClickerSaveState, layer: number): number {
  const gen = OSI_GENERATORS.find((g) => g.layer === layer);
  if (!gen) return 0;
  const count = state.generators[layer] ?? 0;
  if (count <= 0) return 0;
  const raw = count * gen.baseBps * getLayerUpgradeMultiplier(state, layer);
  return Math.round(raw * getGlobalBpsMultiplier(state) * 10) / 10;
}

export function computeOsiBaseBps(state: OsiClickerSaveState): number {
  let raw = 0;
  for (const gen of OSI_GENERATORS) {
    const count = state.generators[gen.layer] ?? 0;
    if (count > 0) {
      raw += count * gen.baseBps * getLayerUpgradeMultiplier(state, gen.layer);
    }
  }
  return Math.round(raw * getGlobalBpsMultiplier(state) * 10) / 10;
}

export interface OsiComputedStats {
  baseBps: number;
  clickPower: number;
  critChance: number;
  critMultiplier: number;
  megaCritChance: number;
  megaCritMultiplier: number;
  autoClicksPerSec: number;
  autoCanCrit: boolean;
  overdriveDurationSec: number;
  goldenIntervalScale: number;
  eventRewardMult: number;
  feverGainMult: number;
  comboGraceMs: number;
  coolantMult: number;
  coolantFillPct: number;
  skillCooldownScale: number;
  burstMultiplier: number;
  burstDurationSec: number;
  stormBoltCount: number;
  stormAllCrit: boolean;
  hotfixBoostSec: number;
  hotspotRewardMult: number;
}

export function computeOsiClickPower(state: OsiClickerSaveState): number {
  const bps = computeOsiBaseBps(state);
  const ocStep = hasPrestigeNode(state, 'oc_hyper_architect') ? 1.0 : 0.5;
  const overclockMult = 1 + state.overclockLevel * ocStep;
  const challengeBonus = 1 + Math.min(2.5, state.solvedChallenges * 0.08);
  const coolantMult = getCoolantMultiplier(state);

  let bpsShare = 0.04;
  if (hasOsiUpgrade(state, 'up_foot_pedal')) bpsShare += 0.06;
  if (hasOsiUpgrade(state, 'up_plasma_capacitor')) bpsShare += 0.12;

  let clickUpgradeMult = 1;
  if (hasOsiUpgrade(state, 'up_cherry_mx')) clickUpgradeMult *= 2;
  if (hasOsiUpgrade(state, 'up_rgb_patch')) clickUpgradeMult *= 2.5;
  if (hasOsiUpgrade(state, 'up_layer8_shield')) clickUpgradeMult *= 1.3;

  return Math.max(
    1,
    Math.round((1 + bps * bpsShare) * overclockMult * challengeBonus * clickUpgradeMult * coolantMult)
  );
}

export function computeOsiStats(state: OsiClickerSaveState): OsiComputedStats {
  const baseBps = computeOsiBaseBps(state);
  const clickPower = computeOsiClickPower(state);

  let critChance = 0.04;
  if (hasOsiUpgrade(state, 'up_espresso_iv')) critChance += 0.1;
  if (hasOsiUpgrade(state, 'up_liquid_metal')) critChance += 0.06;
  if (hasPrestigeNode(state, 'oc_crit_matrix')) critChance += 0.08;

  const critMultiplier = hasOsiUpgrade(state, 'up_rubber_duck') ? 9 : 5;
  let megaCritChance = 0;
  if (hasOsiUpgrade(state, 'up_liquid_metal')) megaCritChance += 0.06;
  if (hasOsiUpgrade(state, 'up_plasma_capacitor')) megaCritChance += 0.05;
  if (hasPrestigeNode(state, 'oc_crit_matrix')) megaCritChance += 0.03;

  const megaCritMultiplier = hasOsiUpgrade(state, 'up_plasma_capacitor') ? 24 : 18;

  let autoClicksPerSec = 0;
  if (hasOsiUpgrade(state, 'up_fips_drone_2')) {
    autoClicksPerSec = 5;
  } else if (hasOsiUpgrade(state, 'up_fips_drone_1')) {
    autoClicksPerSec = 2;
  }

  let goldenIntervalScale = 1;
  if (hasOsiUpgrade(state, 'up_golden_radar')) goldenIntervalScale *= 0.65;
  if (hasPrestigeNode(state, 'oc_comet_magnet')) goldenIntervalScale *= 0.65;

  let eventRewardMult = 1;
  if (hasOsiUpgrade(state, 'up_zero_downtime')) eventRewardMult *= 1.5;
  if (hasPrestigeNode(state, 'oc_comet_magnet')) eventRewardMult *= 1.4;

  let skillCooldownScale = 1;
  if (hasOsiUpgrade(state, 'up_skill_hotfix_turbo')) skillCooldownScale *= 0.8;
  if (hasPrestigeNode(state, 'oc_skill_overdrive')) skillCooldownScale *= 0.7;

  const coolantMult = getCoolantMultiplier(state);
  const achCount = state.unlockedAchievements?.length ?? 0;

  return {
    baseBps,
    clickPower,
    critChance: Math.min(0.85, critChance),
    critMultiplier,
    megaCritChance: Math.min(0.45, megaCritChance),
    megaCritMultiplier,
    autoClicksPerSec,
    autoCanCrit: hasOsiUpgrade(state, 'up_fips_drone_2'),
    overdriveDurationSec: hasOsiUpgrade(state, 'up_admin_mate') ? 30 : 20,
    goldenIntervalScale,
    eventRewardMult,
    feverGainMult: hasOsiUpgrade(state, 'up_caffeine_fever') ? 2 : 1,
    comboGraceMs: hasOsiUpgrade(state, 'up_caffeine_fever') ? 2600 : 1600,
    coolantMult,
    coolantFillPct: Math.min(100, Math.round((achCount / OSI_CLICKER_ACHIEVEMENTS.length) * 100)),
    skillCooldownScale,
    burstMultiplier: hasOsiUpgrade(state, 'up_skill_burst_overvolt') ? 5 : 3,
    burstDurationSec: hasOsiUpgrade(state, 'up_skill_burst_overvolt') ? 14 : 10,
    stormBoltCount: hasOsiUpgrade(state, 'up_skill_storm_barrage') ? 20 : 12,
    stormAllCrit: hasOsiUpgrade(state, 'up_skill_storm_barrage'),
    hotfixBoostSec: hasOsiUpgrade(state, 'up_skill_hotfix_turbo') ? 15 : 8,
    hotspotRewardMult: hasOsiUpgrade(state, 'up_rack_liquid_cool') ? 2 : 1,
  };
}

export function isOsiUpgradeRevealed(state: OsiClickerSaveState, up: OsiUpgradeDef): boolean {
  if (hasOsiUpgrade(state, up.id)) return false;
  const runBytes = getEffectiveRunBytes(state);
  if (up.layerTarget !== undefined) {
    if (!state.unlockedLayers.includes(up.layerTarget)) return false;
    if (up.minLayerOwned && (state.generators[up.layerTarget] ?? 0) < Math.max(1, up.minLayerOwned - 3)) {
      return false;
    }
  }
  if (up.minTotalBytes && runBytes < up.minTotalBytes * 0.45 && state.bytes < up.cost * 0.5) {
    return false;
  }
  if (up.minTotalClicks && state.totalClicks < Math.floor(up.minTotalClicks * 0.5)) {
    return false;
  }
  return true;
}

export function isOsiUpgradeUnlockable(state: OsiClickerSaveState, up: OsiUpgradeDef): boolean {
  if (hasOsiUpgrade(state, up.id)) return false;
  const runBytes = getEffectiveRunBytes(state);
  if (up.layerTarget !== undefined) {
    if (!state.unlockedLayers.includes(up.layerTarget)) return false;
    if (up.minLayerOwned && (state.generators[up.layerTarget] ?? 0) < up.minLayerOwned) {
      return false;
    }
  }
  if (up.minTotalBytes && runBytes < up.minTotalBytes && state.bytes < up.cost) {
    return false;
  }
  if (up.minTotalClicks && state.totalClicks < up.minTotalClicks) {
    return false;
  }
  return true;
}

/**
 * Fixes both the Layer-7-at-0-Bytes exploit and the Prestige instant-unlock bug:
 * enforces sequential layer progression and current-run byte milestone (`runBytes`).
 */
export function canUnlockOsiLayer(state: OsiClickerSaveState, layer: number): boolean {
  if (layer <= 1 || state.unlockedLayers.includes(layer)) return false;
  const def = OSI_GENERATORS.find((g) => g.layer === layer);
  if (!def) return false;
  const prevUnlocked = state.unlockedLayers.includes(layer - 1);
  return prevUnlocked && getEffectiveRunBytes(state) >= def.unlockRequirementBytes;
}

export function canTriggerOverclock(state: OsiClickerSaveState): boolean {
  return state.unlockedLayers.includes(7) || getEffectiveRunBytes(state) >= 400_000;
}

export function computePendingOverclockCores(state: OsiClickerSaveState): number {
  if (!canTriggerOverclock(state)) return 0;
  const runBytes = getEffectiveRunBytes(state);
  const fromBytes = Math.floor(Math.sqrt(runBytes / 180_000));
  const layerBonus = state.unlockedLayers.includes(7) ? 2 : 0;
  return Math.max(1, fromBytes + layerBonus);
}

export function canPurchasePrestigeNode(state: OsiClickerSaveState, nodeId: string): boolean {
  const node = OSI_PRESTIGE_NODES.find((n) => n.id === nodeId);
  if (!node) return false;
  if (hasPrestigeNode(state, nodeId)) return false;
  if (node.requires && !hasPrestigeNode(state, node.requires)) return false;
  return (state.overclockCores ?? 0) >= node.costCores;
}

export function buildOverclockResetState(
  state: OsiClickerSaveState,
  nowMs: number = Date.now()
): { nextState: OsiClickerSaveState; earnedCores: number } {
  const earnedCores = computePendingOverclockCores(state);
  const hasStarter = hasPrestigeNode(state, 'oc_starter_rack');
  const hasAutoL2 = hasPrestigeNode(state, 'oc_auto_layer2');

  const baseNext: OsiClickerSaveState = {
    bytes: hasStarter ? 150 : 0,
    totalBytes: state.totalBytes,
    runBytes: hasStarter ? 150 : 0,
    totalClicks: state.totalClicks,
    generators: { 1: hasStarter ? 5 : 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 },
    unlockedLayers: hasAutoL2 ? [1, 2] : [1],
    solvedChallenges: state.solvedChallenges,
    overclockLevel: state.overclockLevel + 1,
    overclockCores: (state.overclockCores ?? 0) + earnedCores,
    prestigeNodes: [...(state.prestigeNodes ?? [])],
    purchasedUpgrades: [],
    unlockedAchievements: [...(state.unlockedAchievements ?? [])],
    incidentsResolved: state.incidentsResolved ?? 0,
    bestCombo: state.bestCombo ?? 0,
    totalCrits: state.totalCrits ?? 0,
    goldenCaught: state.goldenCaught ?? 0,
    skillsUsed: state.skillsUsed ?? 0,
    lastSavedAt: nowMs,
  };

  const newly = evaluateOsiAchievements(baseNext);
  if (newly.length > 0) {
    baseNext.unlockedAchievements = [...(baseNext.unlockedAchievements ?? []), ...newly];
  }

  return { nextState: baseNext, earnedCores };
}

export function rollSpecialCometKind(rng: () => number = Math.random): OsiSpecialCometKind {
  const r = rng();
  if (r < 0.4) return 'golden';
  if (r < 0.68) return 'clickstorm';
  if (r < 0.88) return 'jackpot';
  return 'glitch';
}

export interface ComboTierInfo {
  multiplier: number;
  label: LocalizedText;
  isFever: boolean;
  tierIndex: 0 | 1 | 2 | 3;
}

export function getComboTier(combo: number): ComboTierInfo {
  if (combo >= 50) {
    return {
      multiplier: 3,
      label: { de: 'OVERHEAT FEVER ×3', en: 'OVERHEAT FEVER ×3' },
      isFever: true,
      tierIndex: 3,
    };
  }
  if (combo >= 25) {
    return {
      multiplier: 2,
      label: { de: 'TURBO-DURCHSATZ ×2', en: 'TURBO THROUGHPUT ×2' },
      isFever: false,
      tierIndex: 2,
    };
  }
  if (combo >= 10) {
    return {
      multiplier: 1.5,
      label: { de: 'WARMGELAUFEN ×1.5', en: 'WARMED UP ×1.5' },
      isFever: false,
      tierIndex: 1,
    };
  }
  return {
    multiplier: 1,
    label: { de: 'NORMAL ×1', en: 'NORMAL ×1' },
    isFever: false,
    tierIndex: 0,
  };
}

export interface OfflineEarningsResult {
  elapsedSeconds: number;
  earnedBytes: number;
}

/**
 * Capped offline earnings: requires >= 120s away.
 * Default: capped at 4h (14400s) at 50% passive yield.
 * With `oc_ups_8h` prestige node: capped at 8h (28800s) at 75% passive yield.
 */
export function computeOfflineEarnings(
  state: OsiClickerSaveState,
  nowMs: number
): OfflineEarningsResult {
  if (!state.lastSavedAt || state.lastSavedAt <= 0 || nowMs <= state.lastSavedAt) {
    return { elapsedSeconds: 0, earnedBytes: 0 };
  }
  const rawSec = Math.floor((nowMs - state.lastSavedAt) / 1000);
  if (rawSec < 120) {
    return { elapsedSeconds: rawSec, earnedBytes: 0 };
  }
  const hasUps8h = hasPrestigeNode(state, 'oc_ups_8h');
  const capSec = hasUps8h ? 28800 : 14400;
  const yieldRate = hasUps8h ? 0.75 : 0.5;
  const cappedSec = Math.min(capSec, rawSec);
  const bps = computeOsiBaseBps(state);
  const earnedBytes = Math.floor(bps * cappedSec * yieldRate);
  return { elapsedSeconds: cappedSec, earnedBytes };
}
