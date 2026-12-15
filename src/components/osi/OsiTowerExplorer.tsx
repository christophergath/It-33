import { useMemo, useState } from 'react';
import {
  ArrowDown,
  Cpu,
  Info,
  Layers,
  Lock,
  LockOpen,
  Network,
  Package,
  Shield,
  Sparkles,
} from 'lucide-react';
import { OSI_LAYERS, OSI_PORT_MATRIX } from '../../data/osiPortMatrix';
import { getTransportShortLabel } from '../../engine/osiPortEngine';
import { useTranslation } from '../../i18n/useTranslation';
import { getLayerTheme } from './OsiLayerVisuals';
import type { OsiPortEntry } from '../../types/games';

interface OsiTowerExplorerProps {
  onJumpToExplorer?: (layer: number) => void;
}

export function OsiTowerExplorer({ onJumpToExplorer }: OsiTowerExplorerProps) {
  const { l, language } = useTranslation();
  const [selectedLayer, setSelectedLayer] = useState<number>(7);
  const [expandedProtoId, setExpandedProtoId] = useState<string | null>(null);

  const activeProfile = useMemo(
    () => OSI_LAYERS.find((layer) => layer.layer === selectedLayer) ?? OSI_LAYERS[0],
    [selectedLayer]
  );

  const layerProtocols = useMemo(
    () => OSI_PORT_MATRIX.filter((entry) => entry.osiLayer === selectedLayer),
    [selectedLayer]
  );

  const entryMap = useMemo(
    () => new Map<string, OsiPortEntry>(OSI_PORT_MATRIX.map((e) => [e.id, e])),
    []
  );

  const activeTheme = getLayerTheme(activeProfile.layer);

  // Encapsulation visual segments from outer (L2) to inner (L7)
  const encapsulationBlocks = [
    { layer: 2, label: 'L2 MAC', active: selectedLayer <= 2 },
    { layer: 3, label: 'L3 IP', active: selectedLayer <= 3 },
    { layer: 4, label: 'L4 Port', active: selectedLayer <= 4 },
    { layer: 6, label: 'L5–L6 TLS', active: selectedLayer <= 6 },
    { layer: 7, label: language === 'de' ? 'L7 Nutzdaten' : 'L7 Payload', active: true },
    { layer: 2, label: 'FCS', active: selectedLayer <= 2 },
  ];

  return (
    <div className="space-y-6">
      {/* Mnemonic Strip */}
      <div className="surface-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {language === 'de'
              ? 'Eselsbrücke (L7 → L1 von oben nach unten)'
              : 'Mnemonic (L1 → L7 bottom to top)'}
          </div>
          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
            {language === 'de'
              ? 'Alle Deutschen Studenten Trinken Verschiedene Sorten Bier'
              : 'Please Do Not Throw Sausage Pizza Away'}
          </p>
        </div>
        <div className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
          {language === 'de' ? '7 Schichten · 46 IHK-Einträge' : '7 Layers · 46 IHK Entries'}
        </div>
      </div>

      {/* Main Split: 7-Layer Interactive Tower (Left) + Detailed Layer Inspector (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive 7-Layer Visual Stack */}
        <div className="lg:col-span-5 space-y-2">
          <div className="flex items-center justify-between px-1 pb-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>{language === 'de' ? 'Schicht wählen (L7 → L1)' : 'Select layer (L7 → L1)'}</span>
            <span className="font-mono">{language === 'de' ? 'Kapselung ↓' : 'Encapsulation ↓'}</span>
          </div>

          {OSI_LAYERS.map((layer) => {
            const theme = getLayerTheme(layer.layer);
            const isSelected = layer.layer === selectedLayer;
            const protoCount = OSI_PORT_MATRIX.filter((p) => p.osiLayer === layer.layer).length;
            const groupDivider = layer.layer === 4;

            return (
              <div key={layer.layer} className="space-y-2">
                {groupDivider && (
                  <div className="flex items-center gap-2 py-1 px-1 text-[11px] font-mono text-slate-400 dark:text-slate-500">
                    <span className="h-px flex-1 bg-slate-200 dark:bg-white/[0.08]" />
                    <span>
                      {language === 'de'
                        ? '↑ Anwendungsorientiert · ↓ Transportorientiert'
                        : '↑ Host Layers · ↓ Media Layers'}
                    </span>
                    <span className="h-px flex-1 bg-slate-200 dark:bg-white/[0.08]" />
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setSelectedLayer(layer.layer);
                    setExpandedProtoId(null);
                  }}
                  className={`w-full text-left rounded-2xl border p-3.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/60 ${
                    isSelected
                      ? `${theme.surfaceTint} ${theme.activeBorder} ring-2 ${theme.ringClass}`
                      : 'surface-card hover:border-slate-300 dark:hover:border-white/[0.18]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-9 h-9 rounded-xl font-mono text-xs font-bold flex items-center justify-center shrink-0 ${theme.badgeBg} ${theme.badgeText}`}
                      >
                        {layer.shortCode}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-50 truncate">
                            {l(layer.name)}
                          </span>
                          <span className="text-[11px] text-slate-400 dark:text-slate-500 hidden sm:inline truncate">
                            {layer.englishTechName.replace(' Layer', '')}
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          PDU: <span className="font-mono">{l(layer.pdu).split(' (')[0]}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="font-mono text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-300">
                        {protoCount} {language === 'de' ? 'Eintr.' : 'items'}
                      </div>
                      <div className="text-[11px] text-slate-400 dark:text-slate-500">
                        {l(layer.mnemonicWord)}
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Right: Detailed Layer Inspector */}
        <div className="lg:col-span-7 space-y-5">
          <div className="surface-card rounded-3xl p-5 sm:p-6 space-y-5">
            {/* Inspector Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-white/[0.07]">
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-12 h-12 rounded-2xl font-mono text-base font-extrabold flex items-center justify-center shrink-0 ${activeTheme.badgeBg} ${activeTheme.badgeText}`}
                >
                  {activeProfile.shortCode}
                </div>
                <div>
                  <div className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
                    OSI {language === 'de' ? 'Schicht' : 'Layer'} {activeProfile.layer} · {activeProfile.englishTechName}
                  </div>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50 mt-0.5">
                    {l(activeProfile.name)}
                  </h2>
                </div>
              </div>

              {onJumpToExplorer && (
                <button
                  type="button"
                  onClick={() => onJumpToExplorer(activeProfile.layer)}
                  className="btn-secondary px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>
                    {language === 'de' ? 'Im Port-Explorer öffnen' : 'Open in Explorer'}
                  </span>
                </button>
              )}
            </div>

            {/* Everyday Analogy + Technical Summary */}
            <div className="space-y-3">
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {l(activeProfile.summary)}
              </p>
              <div className={`rounded-2xl p-3.5 border ${activeTheme.surfaceTint} ${activeTheme.activeBorder}`}>
                <div className="flex items-start gap-2.5">
                  <Sparkles className={`w-4 h-4 shrink-0 mt-0.5 ${activeTheme.badgeText}`} />
                  <div className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed">
                    <span className="font-semibold">
                      {language === 'de' ? 'Einfach erklärt: ' : 'Plain analogy: '}
                    </span>
                    {l(activeProfile.simpleAnalogy)}
                  </div>
                </div>
              </div>
            </div>

            {/* Structured Key Facts Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="surface-inset rounded-2xl p-3.5 space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  <Package className="w-3.5 h-3.5" />
                  <span>{language === 'de' ? 'Daten-Einheit (PDU)' : 'Data Unit (PDU)'}</span>
                </div>
                <div className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                  {l(activeProfile.pdu)}
                </div>
              </div>

              <div className="surface-inset rounded-2xl p-3.5 space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  <Network className="w-3.5 h-3.5" />
                  <span>{language === 'de' ? 'Adressierung' : 'Addressing'}</span>
                </div>
                <div className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                  {l(activeProfile.addressing)}
                </div>
              </div>
            </div>

            {/* Typical Hardware Devices */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Cpu className="w-3.5 h-3.5" />
                <span>{language === 'de' ? 'Typische Geräte & Komponenten' : 'Typical Devices & Hardware'}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeProfile.devices.map((dev, idx) => (
                  <span
                    key={idx}
                    className="surface-inset px-3 py-1.5 rounded-xl text-xs font-medium text-slate-800 dark:text-slate-200"
                  >
                    {l(dev)}
                  </span>
                ))}
              </div>
            </div>

            {/* Visual Encapsulation Packet Bar */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <ArrowDown className="w-3.5 h-3.5" />
                  {language === 'de' ? 'Kapselung auf dieser Ebene' : 'Packet Encapsulation View'}
                </span>
                <span className="font-mono text-[11px]">
                  {selectedLayer === 1
                    ? '01011001 11001010 ...'
                    : l(activeProfile.encapsulationTag)}
                </span>
              </div>

              {selectedLayer === 1 ? (
                <div className="rounded-xl bg-slate-900 dark:bg-black/50 text-emerald-400 font-mono text-xs px-4 py-3 overflow-x-auto whitespace-nowrap tracking-wider">
                  01010101 10101011 · 00110110 11100101 · 10010110 01101001 · [Elektrisches / Optisches Signal]
                </div>
              ) : (
                <div className="flex items-stretch gap-1 overflow-x-auto pb-1">
                  {encapsulationBlocks.map((block, idx) => {
                    const blockTheme = getLayerTheme(block.layer);
                    const isCurrent =
                      block.layer === selectedLayer ||
                      (selectedLayer === 5 && block.layer === 6);
                    return (
                      <div
                        key={idx}
                        className={`px-2.5 py-2 rounded-lg font-mono text-[11px] font-semibold whitespace-nowrap border transition-all ${
                          isCurrent
                            ? `${blockTheme.surfaceTint} ${blockTheme.activeBorder} ${blockTheme.badgeText} ring-1 ${blockTheme.ringClass}`
                            : block.active
                              ? 'surface-inset text-slate-700 dark:text-slate-300'
                              : 'border-dashed border-slate-200 dark:border-white/[0.08] text-slate-400 dark:text-slate-600 opacity-50'
                        }`}
                      >
                        {block.label}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* IHK Exam Focus */}
            <div className="surface-inset rounded-2xl p-3.5 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {l(activeProfile.ihkFocus)}
              </p>
            </div>
          </div>

          {/* Protocols living on this layer */}
          <div className="surface-card rounded-3xl p-5 sm:p-6 space-y-3.5">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
                {language === 'de'
                  ? `IHK-Protokolle auf ${activeProfile.shortCode} (${l(activeProfile.name)})`
                  : `IHK Protocols on ${activeProfile.shortCode} (${l(activeProfile.name)})`}
              </h3>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {layerProtocols.length}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {layerProtocols.map((entry) => {
                const isExpanded = expandedProtoId === entry.id;
                const partner = entry.pairedProtocolId
                  ? entryMap.get(entry.pairedProtocolId)
                  : undefined;

                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setExpandedProtoId(isExpanded ? null : entry.id)}
                    className={`text-left rounded-2xl border p-3.5 transition-colors cursor-pointer ${
                      isExpanded
                        ? `${activeTheme.surfaceTint} ${activeTheme.activeBorder}`
                        : 'surface-inset hover:border-slate-300 dark:hover:border-white/[0.18]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-bold text-slate-900 dark:text-slate-50 truncate">
                        {entry.protocol}
                      </span>
                      <span className="font-mono text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-300 shrink-0">
                        {entry.portNumber === 'Kein Port'
                          ? language === 'de'
                            ? 'Kein Port'
                            : 'No Port'
                          : entry.portNumber}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="font-mono">{l(getTransportShortLabel(entry.transport))}</span>
                      <span className="inline-flex items-center gap-1">
                        {entry.security === 'encrypted' ? (
                          <>
                            <Lock className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                            <span className="text-emerald-700 dark:text-emerald-300">
                              {language === 'de' ? 'Verschlüsselt' : 'Encrypted'}
                            </span>
                          </>
                        ) : entry.security === 'cleartext' ? (
                          <>
                            <LockOpen className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                            <span className="text-amber-700 dark:text-amber-300">
                              {language === 'de' ? 'Klartext' : 'Cleartext'}
                            </span>
                          </>
                        ) : (
                          <>
                            <Shield className="w-3 h-3 text-slate-400" />
                            <span>{language === 'de' ? 'Infrastruktur' : 'Infra'}</span>
                          </>
                        )}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-2">
                      {l(entry.description)}
                    </p>

                    {isExpanded && (
                      <div className="mt-2.5 pt-2.5 border-t border-slate-200/80 dark:border-white/[0.08] space-y-1.5 text-xs">
                        <div className="text-slate-700 dark:text-slate-200 leading-relaxed">
                          <span className="font-semibold text-sky-700 dark:text-sky-300">
                            {language === 'de' ? 'IHK-Tipp: ' : 'Exam tip: '}
                          </span>
                          {l(entry.ihkTip)}
                        </div>
                        {partner && (
                          <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {entry.security === 'cleartext'
                              ? language === 'de'
                                ? `Sichere Alternative: ${partner.protocol} (${partner.port})`
                                : `Secure alternative: ${partner.protocol} (${partner.port})`
                              : language === 'de'
                                ? `Ersetzt Klartext: ${partner.protocol} (${partner.port})`
                                : `Replaces cleartext: ${partner.protocol} (${partner.port})`}
                          </div>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
