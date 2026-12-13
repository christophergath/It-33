import { Sliders } from 'lucide-react';
import type { InteractiveLabType } from '../../../types/classroom';
import type { LocalizedText } from '../../../types/core';
import { useTranslation } from '../../../i18n/useTranslation';
import {
  BinaryUnitsLab,
  CidrSubnetSliderLab,
  Ipv6CompressionLab,
  OsiEncapsulationLab,
} from './NetworkMathLabs';
import {
  ElectroCircuitLab,
  HardwareMainboardLab,
  RaidFailureLab,
} from './HardwareElectroStorageLabs';
import {
  DbNormAlgoLab,
  ExcelFormulaLab,
  LinuxChmodFhsLab,
  OfficeInspectorLab,
  WindowsNtfsGpoLab,
} from './OfficeOsCodeLabs';
import { BizPsychCoachLab, CryptoFirewallLab } from './SecurityBizPsychLabs';
import {
  PacketAnimatorLab,
  VlanRoutingTopologyLab,
  WiresharkInspectorLab,
} from './NetworkVisualSimLabs';
import {
  AttackDefenseLab,
  CodeUmlStepperLab,
} from './CodeSecurityVisualSimLabs';

interface InteractiveLabHostProps {
  labType: InteractiveLabType;
  preset?: string;
  prompt: LocalizedText;
}

export function InteractiveLabHost({ labType, preset, prompt }: InteractiveLabHostProps) {
  const { l, language } = useTranslation();

  const renderLab = () => {
    switch (labType) {
      case 'cidr_slider':
        return <CidrSubnetSliderLab preset={preset} />;
      case 'electro_circuit':
        return <ElectroCircuitLab preset={preset} />;
      case 'binary_units':
        return <BinaryUnitsLab preset={preset} />;
      case 'excel_sandbox':
        return <ExcelFormulaLab preset={preset} />;
      case 'office_inspector':
        return <OfficeInspectorLab preset={preset} />;
      case 'hardware_mainboard':
        return <HardwareMainboardLab />;
      case 'osi_encapsulation':
        return <OsiEncapsulationLab />;
      case 'ipv6_compressor':
        return <Ipv6CompressionLab />;
      case 'linux_chmod_fhs':
        return <LinuxChmodFhsLab preset={preset} />;
      case 'windows_ntfs_gpo':
        return <WindowsNtfsGpoLab />;
      case 'raid_failure_sim':
        return <RaidFailureLab />;
      case 'crypto_firewall':
        return <CryptoFirewallLab />;
      case 'db_norm_algo':
        return <DbNormAlgoLab preset={preset} />;
      case 'biz_psych_coach':
        return <BizPsychCoachLab preset={preset} />;
      case 'packet_animator':
        return <PacketAnimatorLab preset={preset} />;
      case 'vlan_routing_sim':
        return <VlanRoutingTopologyLab preset={preset} />;
      case 'code_uml_stepper':
        return <CodeUmlStepperLab preset={preset} />;
      case 'wireshark_inspector':
        return <WiresharkInspectorLab preset={preset} />;
      case 'attack_defense_sim':
        return <AttackDefenseLab preset={preset} />;
    }
  };

  return (
    <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="space-y-1.5 border-b border-slate-200/80 dark:border-white/[0.07] pb-4">
        <div
          className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider"
          style={{ color: 'var(--accent-primary)' }}
        >
          <Sliders className="w-4 h-4" />
          <span>{language === 'de' ? 'Interaktives Offline-Mitmach-Labor' : 'Interactive Offline Hands-On Lab'}</span>
        </div>
        <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">{l(prompt)}</p>
      </div>

      {renderLab()}
    </section>
  );
}
