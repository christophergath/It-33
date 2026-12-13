import type { HardwareItem, RackStats } from '../types/datacenter';

export const RACK_TOTAL_UNITS = 24;

export const HARDWARE_CATALOG: HardwareItem[] = [
  // TIER 1: Home Lab
  {
    id: 'hw_patch_panel',
    name: { de: '24-Port Cat6A Patchpanel', en: '24-Port Cat6A Patch Panel' },
    description: {
      de: 'Strukturierte Verkabelung nach EN 50173 für sauberes Kabelmanagement.',
      en: 'Structured EN 50173 cabling panel for tidy rack port patching.',
    },
    category: 'network',
    tier: 1,
    rackUnits: 1,
    cost: 120,
    powerDrawWatts: 0,
    coolingCapacityWatts: 0,
    xpBonusPct: 2,
    creditBonusPct: 3,
    extraSeconds: 0,
    streakFreezeCapacity: 0,
    ledColor: 'emerald',
    portCount: 24,
  },
  {
    id: 'hw_unmanaged_switch',
    name: { de: 'Unmanaged 8-Port GbE Switch', en: 'Unmanaged 8-Port GbE Switch' },
    description: {
      de: 'Layer-2 Plug-and-Play Switch für erste Labor-Verbindungen.',
      en: 'Layer-2 plug-and-play switch for entry lab connectivity.',
    },
    category: 'network',
    tier: 1,
    rackUnits: 1,
    cost: 180,
    powerDrawWatts: 18,
    coolingCapacityWatts: 0,
    xpBonusPct: 3,
    creditBonusPct: 2,
    extraSeconds: 0,
    streakFreezeCapacity: 0,
    ledColor: 'emerald',
    portCount: 8,
  },
  {
    id: 'hw_basic_ups',
    name: { de: 'Line-Interactive USV 1000VA', en: 'Line-Interactive UPS 1000VA' },
    description: {
      de: 'Schützt vor kurzen Stromausfällen und gewährt +1 Streak-Freeze.',
      en: 'Protects against brief power outages and grants +1 Streak Freeze.',
    },
    category: 'power',
    tier: 1,
    rackUnits: 2,
    cost: 260,
    powerDrawWatts: 35,
    coolingCapacityWatts: 0,
    xpBonusPct: 0,
    creditBonusPct: 0,
    extraSeconds: 2,
    streakFreezeCapacity: 1,
    ledColor: 'amber',
  },
  {
    id: 'hw_entry_server',
    name: { de: '1U Entry Lab Server', en: '1U Entry Lab Server' },
    description: {
      de: 'Quad-Core Linux Testknoten für Bash-, DNS- und DHCP-Übungen.',
      en: 'Quad-core Linux test node for Bash, DNS, and DHCP labs.',
    },
    category: 'compute',
    tier: 1,
    rackUnits: 1,
    cost: 300,
    powerDrawWatts: 95,
    coolingCapacityWatts: 0,
    xpBonusPct: 5,
    creditBonusPct: 0,
    extraSeconds: 0,
    streakFreezeCapacity: 0,
    ledColor: 'cyan',
  },
  {
    id: 'hw_fan_tray',
    name: { de: '1U Aktiv-Lüftereinschub', en: '1U Active Fan Tray' },
    description: {
      de: 'Erhöht den Kaltgang-Luftstrom und liefert +4% Credits & +2s Zeitbonus.',
      en: 'Boosts cold-aisle airflow and grants +4% Tech Credits & +2s timer bonus.',
    },
    category: 'cooling',
    tier: 1,
    rackUnits: 1,
    cost: 210,
    powerDrawWatts: 25,
    coolingCapacityWatts: 350,
    xpBonusPct: 0,
    creditBonusPct: 4,
    extraSeconds: 2,
    streakFreezeCapacity: 0,
    ledColor: 'cyan',
  },

  // TIER 2: SMB Rack
  {
    id: 'hw_managed_l2_switch',
    name: { de: 'Managed L2 VLAN Switch (24P)', en: 'Managed L2 VLAN Switch (24P)' },
    description: {
      de: '802.1Q VLAN-Tagging, STP und Port-Security für KMU-Netze.',
      en: '802.1Q VLAN tagging, STP, and port security for SMB networks.',
    },
    category: 'network',
    tier: 2,
    rackUnits: 1,
    cost: 420,
    powerDrawWatts: 48,
    coolingCapacityWatts: 0,
    xpBonusPct: 6,
    creditBonusPct: 5,
    extraSeconds: 0,
    streakFreezeCapacity: 0,
    ledColor: 'cyan',
    portCount: 24,
  },
  {
    id: 'hw_nas_4bay',
    name: { de: 'NAS Storage Array 4-Bay', en: 'NAS Storage Array 4-Bay' },
    description: {
      de: 'RAID-5 Netzwerkspeicher mit SMB/NFS-Freigaben und Snapshots.',
      en: 'RAID-5 network attached storage with SMB/NFS shares and snapshots.',
    },
    category: 'storage',
    tier: 2,
    rackUnits: 2,
    cost: 520,
    powerDrawWatts: 110,
    coolingCapacityWatts: 0,
    xpBonusPct: 7,
    creditBonusPct: 6,
    extraSeconds: 0,
    streakFreezeCapacity: 0,
    ledColor: 'emerald',
  },
  {
    id: 'hw_firewall_appliance',
    name: { de: 'Hardware Firewall Appliance', en: 'Hardware Firewall Appliance' },
    description: {
      de: 'Stateful Packet Inspection, DMZ-Routing & WireGuard VPN (+10% TC, +4s).',
      en: 'Stateful packet inspection, DMZ routing & WireGuard VPN (+10% TC, +4s).',
    },
    category: 'security',
    tier: 2,
    rackUnits: 1,
    cost: 580,
    powerDrawWatts: 55,
    coolingCapacityWatts: 0,
    xpBonusPct: 4,
    creditBonusPct: 10,
    extraSeconds: 4,
    streakFreezeCapacity: 0,
    ledColor: 'amber',
  },
  {
    id: 'hw_smb_compute',
    name: { de: '1U Proxmox Virtualisierungs-Host', en: '1U Proxmox Virtualization Host' },
    description: {
      de: 'KVM-Hypervisor mit 128 GB ECC RAM für produktive VM-Cluster.',
      en: 'KVM hypervisor with 128 GB ECC RAM for production VM clusters.',
    },
    category: 'compute',
    tier: 2,
    rackUnits: 1,
    cost: 640,
    powerDrawWatts: 165,
    coolingCapacityWatts: 0,
    xpBonusPct: 10,
    creditBonusPct: 0,
    extraSeconds: 0,
    streakFreezeCapacity: 0,
    ledColor: 'cyan',
  },
  {
    id: 'hw_pdu_metered',
    name: { de: 'Smart Metered Rack-PDU', en: 'Smart Metered Rack PDU' },
    description: {
      de: 'Überwacht Phasenlast in Echtzeit und optimiert die Energieeffizienz.',
      en: 'Monitors real-time phase load and optimizes rack power efficiency.',
    },
    category: 'power',
    tier: 2,
    rackUnits: 1,
    cost: 390,
    powerDrawWatts: 12,
    coolingCapacityWatts: 100,
    xpBonusPct: 3,
    creditBonusPct: 6,
    extraSeconds: 2,
    streakFreezeCapacity: 0,
    ledColor: 'emerald',
  },

  // TIER 3: Enterprise
  {
    id: 'hw_l3_core_router',
    name: { de: 'L3 Core Router (OSPF/BGP)', en: 'L3 Core Router (OSPF/BGP)' },
    description: {
      de: 'Redundantes Enterprise-Routing mit 10GbE SFP+ Uplinks.',
      en: 'Redundant enterprise routing with 10GbE SFP+ uplinks.',
    },
    category: 'network',
    tier: 3,
    rackUnits: 2,
    cost: 950,
    powerDrawWatts: 190,
    coolingCapacityWatts: 0,
    xpBonusPct: 12,
    creditBonusPct: 8,
    extraSeconds: 3,
    streakFreezeCapacity: 0,
    ledColor: 'cyan',
    portCount: 16,
  },
  {
    id: 'hw_dual_xeon_node',
    name: { de: '2U Dual-Xeon Hypervisor Node', en: '2U Dual-Xeon Hypervisor Node' },
    description: {
      de: 'Hochverfügbarer Dual-Socket Compute-Knoten mit +18% XP-Multiplikator.',
      en: 'High-availability dual-socket compute node granting +18% XP multiplier.',
    },
    category: 'compute',
    tier: 3,
    rackUnits: 2,
    cost: 1250,
    powerDrawWatts: 340,
    coolingCapacityWatts: 0,
    xpBonusPct: 18,
    creditBonusPct: 4,
    extraSeconds: 0,
    streakFreezeCapacity: 0,
    ledColor: 'cyan',
  },
  {
    id: 'hw_online_ups_3u',
    name: { de: 'Redundante Online-USV VFI (3U)', en: 'Redundant Online UPS VFI (3U)' },
    description: {
      de: 'Doppelwandler-USV Klasse 1 ohne Umschaltzeit. Gewährt +2 Streak-Freezes.',
      en: 'Double-conversion Class 1 UPS with zero transfer time. Grants +2 Streak Freezes.',
    },
    category: 'power',
    tier: 3,
    rackUnits: 3,
    cost: 1100,
    powerDrawWatts: 85,
    coolingCapacityWatts: 0,
    xpBonusPct: 5,
    creditBonusPct: 5,
    extraSeconds: 5,
    streakFreezeCapacity: 2,
    ledColor: 'amber',
  },
  {
    id: 'hw_enterprise_siem',
    name: { de: 'IPS / SIEM Security Appliance', en: 'IPS / SIEM Security Appliance' },
    description: {
      de: 'Tiefe Paketanalyse & Log-Korrelation nach BSI-Grundschutz (+12% TC, +5s).',
      en: 'Deep packet inspection & SIEM log correlation (+12% TC, +5s timer bonus).',
    },
    category: 'security',
    tier: 3,
    rackUnits: 1,
    cost: 1050,
    powerDrawWatts: 120,
    coolingCapacityWatts: 0,
    xpBonusPct: 8,
    creditBonusPct: 12,
    extraSeconds: 5,
    streakFreezeCapacity: 0,
    ledColor: 'violet',
  },
  {
    id: 'hw_tape_library',
    name: { de: 'LTO-9 Backup Tape Library (2U)', en: 'LTO-9 Backup Tape Library (2U)' },
    description: {
      de: 'Air-Gapped Offline-Medien zur Erfüllung der 3-2-1-1-0 Backup-Regel.',
      en: 'Air-gapped offline media fulfilling the 3-2-1-1-0 backup standard.',
    },
    category: 'storage',
    tier: 3,
    rackUnits: 2,
    cost: 890,
    powerDrawWatts: 95,
    coolingCapacityWatts: 0,
    xpBonusPct: 9,
    creditBonusPct: 9,
    extraSeconds: 2,
    streakFreezeCapacity: 0,
    ledColor: 'emerald',
  },
  {
    id: 'hw_precision_cooler',
    name: { de: '2U In-Rack Wärmetauscher', en: '2U In-Rack Heat Exchanger' },
    description: {
      de: 'Präzisionskühlung für hohe Packungsdichten (+900W Kühlleistung, +8% TC).',
      en: 'Precision thermal control for dense compute (+900W cooling, +8% TC).',
    },
    category: 'cooling',
    tier: 3,
    rackUnits: 2,
    cost: 920,
    powerDrawWatts: 110,
    coolingCapacityWatts: 900,
    xpBonusPct: 4,
    creditBonusPct: 8,
    extraSeconds: 4,
    streakFreezeCapacity: 0,
    ledColor: 'cyan',
  },

  // TIER 4: Hyperscale
  {
    id: 'hw_100g_spine',
    name: { de: '100GbE Fiber Spine Switch', en: '100GbE Fiber Spine Switch' },
    description: {
      de: 'QSFP28 Leaf-Spine Fabric mit Mikrosekunden-Latenz (+15% XP, +12% TC).',
      en: 'QSFP28 Leaf-Spine fabric with microsecond latency (+15% XP, +12% TC).',
    },
    category: 'network',
    tier: 4,
    rackUnits: 1,
    cost: 1850,
    powerDrawWatts: 280,
    coolingCapacityWatts: 0,
    xpBonusPct: 15,
    creditBonusPct: 12,
    extraSeconds: 4,
    streakFreezeCapacity: 0,
    ledColor: 'violet',
    portCount: 32,
  },
  {
    id: 'hw_nvme_san_cluster',
    name: { de: 'NVMe SAN Storage Cluster (4U)', en: 'NVMe SAN Storage Cluster (4U)' },
    description: {
      de: 'All-Flash Fibre-Channel SAN mit Millionen IOPS und RAID-10/6 Redundanz.',
      en: 'All-flash Fibre Channel SAN delivering millions of IOPS with RAID-10/6.',
    },
    category: 'storage',
    tier: 4,
    rackUnits: 4,
    cost: 2400,
    powerDrawWatts: 480,
    coolingCapacityWatts: 0,
    xpBonusPct: 22,
    creditBonusPct: 15,
    extraSeconds: 0,
    streakFreezeCapacity: 0,
    ledColor: 'emerald',
  },
  {
    id: 'hw_liquid_cooling',
    name: { de: 'Direct Liquid Cooling Manifold (2U)', en: 'Direct Liquid Cooling Manifold (2U)' },
    description: {
      de: 'Direkte Wasserkühlung (+1800W Kühlleistung, +14% TC, +6s Zeitbonus).',
      en: 'Direct-to-chip liquid cooling (+1800W cooling, +14% TC, +6s timer bonus).',
    },
    category: 'cooling',
    tier: 4,
    rackUnits: 2,
    cost: 2100,
    powerDrawWatts: 150,
    coolingCapacityWatts: 1800,
    xpBonusPct: 8,
    creditBonusPct: 14,
    extraSeconds: 6,
    streakFreezeCapacity: 0,
    ledColor: 'cyan',
  },
  {
    id: 'hw_epyc_blade_chassis',
    name: { de: '3U EPYC Hyperscale Blade Chassis', en: '3U EPYC Hyperscale Blade Chassis' },
    description: {
      de: '256 Kerne Enterprise-Compute-Cluster für maximalen +25% XP-Boost.',
      en: '256-core enterprise compute cluster providing the peak +25% XP boost.',
    },
    category: 'compute',
    tier: 4,
    rackUnits: 3,
    cost: 2800,
    powerDrawWatts: 560,
    coolingCapacityWatts: 0,
    xpBonusPct: 25,
    creditBonusPct: 10,
    extraSeconds: 0,
    streakFreezeCapacity: 0,
    ledColor: 'violet',
  },
  {
    id: 'hw_hsm_vault',
    name: { de: '1U PKI Hardware Security Module', en: '1U PKI Hardware Security Module' },
    description: {
      de: 'FIPS 140-3 Root-CA SchlüsselTresor für höchste Kryptografie-Sicherheit.',
      en: 'FIPS 140-3 Root-CA cryptographic key vault for zero-trust PKI.',
    },
    category: 'security',
    tier: 4,
    rackUnits: 1,
    cost: 1950,
    powerDrawWatts: 70,
    coolingCapacityWatts: 0,
    xpBonusPct: 14,
    creditBonusPct: 16,
    extraSeconds: 5,
    streakFreezeCapacity: 1,
    ledColor: 'amber',
  },
];

export function getHardwareById(id: string): HardwareItem | undefined {
  return HARDWARE_CATALOG.find((item) => item.id === id);
}

export function computeRackStats(installedSlots: Record<number, string>): RackStats {
  let usedUnits = 0;
  let totalPowerWatts = 0;
  let totalCoolingWatts = 450; // Base ambient rack airflow
  let xpBonusPct = 0;
  let creditBonusPct = 0;
  let extraSeconds = 0;
  let streakFreezeCapacity = 0;
  let installedCount = 0;

  for (const itemId of Object.values(installedSlots)) {
    const item = getHardwareById(itemId);
    if (!item) continue;
    usedUnits += item.rackUnits;
    totalPowerWatts += item.powerDrawWatts;
    totalCoolingWatts += item.coolingCapacityWatts;
    xpBonusPct += item.xpBonusPct;
    creditBonusPct += item.creditBonusPct;
    extraSeconds += item.extraSeconds;
    streakFreezeCapacity += item.streakFreezeCapacity;
    installedCount += 1;
  }

  return {
    usedUnits,
    totalUnits: RACK_TOTAL_UNITS,
    totalPowerWatts,
    totalCoolingWatts,
    xpMultiplier: Number((1 + xpBonusPct / 100).toFixed(2)),
    creditMultiplier: Number((1 + creditBonusPct / 100).toFixed(2)),
    extraSeconds,
    streakFreezeCapacity,
    installedCount,
  };
}

export function findAvailableRackSlot(
  installedSlots: Record<number, string>,
  rackUnits: number
): number | null {
  const occupied = new Set<number>();
  for (const [uStr, itemId] of Object.entries(installedSlots)) {
    const u = Number(uStr);
    const item = getHardwareById(itemId);
    if (!item) continue;
    for (let offset = 0; offset < item.rackUnits; offset++) {
      occupied.add(u + offset);
    }
  }

  for (let topU = RACK_TOTAL_UNITS; topU >= rackUnits; topU--) {
    const startU = topU - rackUnits + 1;
    let fits = true;
    for (let offset = 0; offset < rackUnits; offset++) {
      if (occupied.has(startU + offset)) {
        fits = false;
        break;
      }
    }
    if (fits) return startU;
  }
  return null;
}
