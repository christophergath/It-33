import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  AppWindow,
  ArrowLeftRight,
  Award,
  BatteryCharging,
  Binary,
  Blocks,
  Boxes,
  Braces,
  Brain,
  Building2,
  Cable,
  Cloud,
  Code,
  Code2,
  Command,
  Copyright,
  Cpu,
  Database,
  DatabaseZap,
  FileJson,
  FileSignature,
  FileText,
  Flame,
  FolderLock,
  GanttChart,
  Gauge,
  GitBranch,
  Globe,
  HardDrive,
  HeartHandshake,
  Keyboard,
  KeyRound,
  Landmark,
  Layers,
  LayoutTemplate,
  Leaf,
  Lock,
  MailCheck,
  Mic,
  Network,
  PhoneCall,
  PlugZap,
  Presentation,
  Radar,
  Router,
  Scale,
  ScrollText,
  ServerCog,
  Sheet,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  Split,
  SquareTerminal,
  Table2,
  TableProperties,
  Terminal,
  TrendingUp,
  Users,
  Waypoints,
  Webhook,
  Wifi,
  Workflow,
  Zap,
} from 'lucide-react';
import type { ClassroomLesson, ClassroomSubjectId } from '../../types/classroom';

export interface TopicIconMeta {
  icon: LucideIcon;
  badgeClass: string;
  iconColorClass: string;
}

const SUBJECT_ICON_MAP: Record<ClassroomSubjectId, TopicIconMeta> = {
  elektrotechnik: {
    icon: Zap,
    badgeClass:
      'bg-amber-500/12 text-amber-600 dark:text-amber-400 border-amber-500/25',
    iconColorClass: 'text-amber-600 dark:text-amber-400',
  },
  it_mathe: {
    icon: Binary,
    badgeClass:
      'bg-indigo-500/12 text-indigo-600 dark:text-indigo-400 border-indigo-500/25',
    iconColorClass: 'text-indigo-600 dark:text-indigo-400',
  },
  word: {
    icon: FileText,
    badgeClass:
      'bg-blue-500/12 text-blue-600 dark:text-blue-400 border-blue-500/25',
    iconColorClass: 'text-blue-600 dark:text-blue-400',
  },
  excel: {
    icon: Table2,
    badgeClass:
      'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
    iconColorClass: 'text-emerald-600 dark:text-emerald-400',
  },
  powerpoint: {
    icon: Presentation,
    badgeClass:
      'bg-orange-500/12 text-orange-600 dark:text-orange-400 border-orange-500/25',
    iconColorClass: 'text-orange-600 dark:text-orange-400',
  },
  windows: {
    icon: AppWindow,
    badgeClass:
      'bg-sky-500/12 text-sky-600 dark:text-sky-400 border-sky-500/25',
    iconColorClass: 'text-sky-600 dark:text-sky-400',
  },
  linux: {
    icon: Terminal,
    badgeClass:
      'bg-teal-500/12 text-teal-700 dark:text-teal-400 border-teal-500/25',
    iconColorClass: 'text-teal-700 dark:text-teal-400',
  },
  hardware: {
    icon: Cpu,
    badgeClass:
      'bg-violet-500/12 text-violet-600 dark:text-violet-400 border-violet-500/25',
    iconColorClass: 'text-violet-600 dark:text-violet-400',
  },
  netzwerk: {
    icon: Network,
    badgeClass:
      'bg-cyan-500/12 text-cyan-700 dark:text-cyan-400 border-cyan-500/25',
    iconColorClass: 'text-cyan-700 dark:text-cyan-400',
  },
  sicherheit: {
    icon: ShieldCheck,
    badgeClass:
      'bg-rose-500/12 text-rose-600 dark:text-rose-400 border-rose-500/25',
    iconColorClass: 'text-rose-600 dark:text-rose-400',
  },
  datenbanken: {
    icon: Database,
    badgeClass:
      'bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 border-emerald-500/25',
    iconColorClass: 'text-emerald-700 dark:text-emerald-400',
  },
  programmierung: {
    icon: Code2,
    badgeClass:
      'bg-purple-500/12 text-purple-600 dark:text-purple-400 border-purple-500/25',
    iconColorClass: 'text-purple-600 dark:text-purple-400',
  },
  bwl_wiso: {
    icon: Scale,
    badgeClass:
      'bg-amber-600/12 text-amber-700 dark:text-amber-300 border-amber-600/25',
    iconColorClass: 'text-amber-700 dark:text-amber-300',
  },
  lernpsychologie: {
    icon: Brain,
    badgeClass:
      'bg-pink-500/12 text-pink-600 dark:text-pink-400 border-pink-500/25',
    iconColorClass: 'text-pink-600 dark:text-pink-400',
  },
};

const LESSON_ICON_OVERRIDES: Record<string, LucideIcon> = {
  les_s0_electro_ohm: Zap,
  les_s0_electro_power_safety: PlugZap,
  les_s0_binary_hex: Binary,
  les_m2_bandwidth_units: Gauge,
  les_s0_office_word: FileText,
  les_s0_office_excel_basics: Table2,
  les_s0_office_excel_data: Sheet,
  les_s0_office_powerpoint: Presentation,
  les_s0_windows11: AppWindow,
  les_s0_hardware_pc: Cpu,
  les_s0_ergonomics_greenit: Leaf,
  les_m1_osi_tcp: Layers,
  les_s1_cabling_en50173: Cable,
  les_s1_ipv4_dhcp_dns: Globe,
  les_s1_linux_basics: Terminal,
  les_m3_linux_permissions: KeyRound,
  les_s1_powershell: Code,
  les_s1_algorithms_struktogramm: Workflow,
  les_s1_python_json: FileJson,
  les_s1_bwl_procurement: ShoppingCart,
  les_s1_contracts_specs: FileSignature,
  les_s1_dsgvo_cia: ShieldCheck,
  les_m1_vlsm_ipv6: Split,
  les_s2_ipv6_mastery: Waypoints,
  les_s2_vlan_routing_wlan: Wifi,
  les_s2_windows_server_ad: Users,
  les_s2_gpo_ntfs_dfs: FolderLock,
  les_s2_linux_server_admin: ServerCog,
  les_m4_virtualization_containers: Boxes,
  les_s2_cloud_iac_rest: Cloud,
  les_m5_raid_backup: HardDrive,
  les_m6_firewall_dmz: Flame,
  les_m6_crypto_pki: Lock,
  les_m7_sql_normalization: Database,
  les_s2_sql_practice: DatabaseZap,
  les_m8_cpm_wiso: GanttChart,
  les_s3_itil_monitoring: Activity,
  les_s3_labor_law_bbig: Scale,
  les_s3_social_insurance_legal: Landmark,
  les_s3_capstone_project: Award,
  les_s3_learning_psychology: Brain,
  les_s3_exam_anxiety_blackout: HeartHandshake,
  les_m6_dns_email_security: MailCheck,
  les_exp_protocols_flow: ArrowLeftRight,
  les_exp_routing_nat_arp: Router,
  les_exp_wireshark_analysis: Radar,
  les_exp_voip_sip_poe: PhoneCall,
  les_exp_san_ups_datacenter: BatteryCharging,
  les_exp_bash_scripting: ScrollText,
  les_exp_windows_enterprise: Building2,
  les_exp_uml_diagrams: GitBranch,
  les_exp_attacks_defense: ShieldAlert,
  les_exp_licenses_it_law: Copyright,
  les_exp_it_economics_kpi: TrendingUp,
  les_exp_umschulung_rhetoric: Mic,
  les_web_html_css: LayoutTemplate,
  les_web_javascript: Braces,
  les_web_php_backend: Webhook,
  les_prog_java_oop: Blocks,
  les_db_sql_advanced: TableProperties,
  les_win11_admin_shortcuts: Keyboard,
  les_win11_terminal_cli: SquareTerminal,
  les_linux_terminal_mastery: Command,
};

export function getSubjectIcon(subject: ClassroomSubjectId): TopicIconMeta {
  return SUBJECT_ICON_MAP[subject];
}

export function getLessonTopicIcon(
  lesson: Pick<ClassroomLesson, 'id' | 'subject'>
): TopicIconMeta {
  const base = SUBJECT_ICON_MAP[lesson.subject];
  const customIcon = LESSON_ICON_OVERRIDES[lesson.id];
  if (!customIcon) return base;
  return { ...base, icon: customIcon };
}
