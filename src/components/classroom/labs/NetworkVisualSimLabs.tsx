import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  Network,
  Pause,
  Play,
  Radio,
  RotateCcw,
  Router,
  Search,
  ShieldAlert,
  WifiOff,
  XCircle,
} from 'lucide-react';
import { useTranslation } from '../../../i18n/useTranslation';
import {
  computeLongestPrefixMatch,
  DEFAULT_TOPOLOGY_CONFIG,
  filterWiresharkPackets,
  getPacketScenario,
  getPacketScenarioSteps,
  PACKET_SCENARIOS,
  ROUTING_TABLE_SAMPLE,
  simulateNetworkTraffic,
  TOPOLOGY_HOSTS,
  WIRESHARK_CAPTURES,
  type PacketScenarioId,
  type TopologyConfig,
  type TopologyHostId,
  type WiresharkCaptureId,
} from '../../../engine/visualSimEngines';

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return reduced;
}

// ============================================================================
// 1. PACKET ANIMATOR LAB (TCP, DHCP DORA, NAT/PAT, TLS 1.3, VoIP SIP/RTP)
// ============================================================================

export function PacketAnimatorLab({ preset }: { preset?: string }) {
  const { l, language } = useTranslation();
  const reducedMotion = usePrefersReducedMotion();

  const initialScenario: PacketScenarioId =
    preset === 'dhcp_dora' || preset === 'nat_pat' || preset === 'tls_13' || preset === 'voip_sip'
      ? preset
      : 'tcp_handshake';

  const [scenarioId, setScenarioId] = useState<PacketScenarioId>(initialScenario);
  const [simulateLoss, setSimulateLoss] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [predictionPick, setPredictionPick] = useState<number | null>(null);

  const scenario = useMemo(() => getPacketScenario(scenarioId), [scenarioId]);
  const steps = useMemo(
    () => getPacketScenarioSteps(scenarioId, simulateLoss),
    [scenarioId, simulateLoss]
  );
  const safeIdx = Math.min(stepIdx, steps.length - 1);
  const currentStep = steps[safeIdx];

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
    setPredictionPick(null);
  }, [scenarioId, simulateLoss]);

  useEffect(() => {
    setPredictionPick(null);
  }, [safeIdx]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, reducedMotion ? 1800 : 2100);
    return () => window.clearInterval(timer);
  }, [playing, steps.length, reducedMotion]);

  const progressPct = Math.round(((safeIdx + 1) / steps.length) * 100);

  return (
    <div className="space-y-4" data-testid="lab-packet-animator">
      {/* Scenario Selector Bar */}
      <div className="segmented-rail flex flex-wrap gap-1.5 p-1.5 rounded-xl">
        {PACKET_SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => setScenarioId(sc.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              scenarioId === sc.id
                ? 'segmented-btn-active'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/70 dark:hover:bg-white/[0.04]'
            }`}
          >
            {l(sc.title)}
          </button>
        ))}
      </div>

      {/* Two-Zone Sandbox: 65% Stage + 35% Control/Inspector Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* VISUAL STAGE (7 cols) */}
        <div className="lg:col-span-7 surface-inset rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-white/[0.07] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-600 dark:text-slate-400">
            <span>
              {language === 'de' ? 'Schritt' : 'Step'}{' '}
              <strong className="text-slate-900 dark:text-slate-100 tabular-nums">
                {safeIdx + 1}/{steps.length}
              </strong>{' '}
              · {currentStep.protocol}
            </span>
            <span className="tabular-nums">{progressPct}%</span>
          </div>

          {/* Interactive SVG Swimlane Stage */}
          <div className="rounded-xl bg-slate-100/90 dark:bg-black/25 border border-slate-200/80 dark:border-white/[0.06] p-4 space-y-4">
            <div className={`grid gap-3 ${scenario.middleNode ? 'grid-cols-3' : 'grid-cols-2'}`}>
              {/* Left Node */}
              <div className="rounded-xl border border-slate-200/80 dark:border-white/[0.08] bg-slate-200/60 dark:bg-white/[0.03] p-3 space-y-1">
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100">{scenario.leftNode.name}</div>
                <div className="font-mono text-[11px] text-slate-600 dark:text-slate-400 tabular-nums">{scenario.leftNode.ip}</div>
                <div className="text-[11px] font-mono font-semibold pt-1" style={{ color: 'var(--accent-primary)' }}>
                  {currentStep.clientState}
                </div>
              </div>

              {/* Optional Middle Node (NAT Router / PBX) */}
              {scenario.middleNode && (
                <div className="rounded-xl border border-slate-200/80 dark:border-white/[0.08] bg-slate-200/60 dark:bg-white/[0.03] p-3 space-y-1 text-center">
                  <div className="text-xs font-bold text-slate-900 dark:text-slate-100">{scenario.middleNode.name}</div>
                  <div className="font-mono text-[11px] text-slate-600 dark:text-slate-400 tabular-nums">{scenario.middleNode.ip}</div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">{l(scenario.middleNode.role)}</div>
                </div>
              )}

              {/* Right Node */}
              <div className="rounded-xl border border-slate-200/80 dark:border-white/[0.08] bg-slate-200/60 dark:bg-white/[0.03] p-3 space-y-1 text-right">
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100">{scenario.rightNode.name}</div>
                <div className="font-mono text-[11px] text-slate-600 dark:text-slate-400 tabular-nums">{scenario.rightNode.ip}</div>
                <div className="text-[11px] font-mono font-semibold pt-1 text-emerald-700 dark:text-emerald-300">
                  {currentStep.serverState}
                </div>
              </div>
            </div>

            {/* Packet Transit Track */}
            <div className="space-y-2 py-2">
              {steps.map((st, idx) => {
                const isCurrent = idx === safeIdx;
                const isPast = idx < safeIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setStepIdx(idx);
                    }}
                    className={`w-full rounded-xl px-3.5 py-2.5 border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isCurrent
                        ? st.dropped
                          ? 'border-rose-400/60 bg-rose-500/15 text-rose-900 dark:text-rose-100'
                          : 'border-slate-200/80 dark:border-white/25 bg-slate-200/60 dark:bg-white/[0.09] text-slate-900 dark:text-slate-100'
                        : isPast
                          ? 'border-slate-200/80 dark:border-white/[0.06] bg-slate-200/60 dark:bg-white/[0.02] text-slate-600 dark:text-slate-400'
                          : 'border-slate-200/80 dark:border-white/[0.04] bg-transparent text-slate-500 hover:bg-slate-200/70 dark:hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono text-[11px] font-bold tabular-nums w-5 shrink-0">
                        {idx + 1}.
                      </span>
                      {st.dropped ? (
                        <WifiOff className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                      ) : st.direction === 'bidirectional' ? (
                        <ArrowLeftRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      ) : (
                        <ArrowRight
                          className={`w-4 h-4 shrink-0 ${
                            st.direction === 'right_to_left' ? 'rotate-180 text-emerald-600 dark:text-emerald-400' : ''
                          }`}
                          style={st.direction === 'left_to_right' ? { color: 'var(--accent-primary)' } : undefined}
                        />
                      )}
                      <span className="font-mono text-xs font-semibold truncate">{st.packetTitle}</span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider shrink-0">
                      {st.fromLabel} → {st.toLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Optional Live NAT Translation Table */}
            {currentStep.natTable && currentStep.natTable.length > 0 && (
              <div className="rounded-xl border border-slate-200/80 dark:border-white/[0.08] bg-slate-200/60 dark:bg-white/[0.03] overflow-hidden">
                <div className="px-3 py-2 text-[11px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 border-b border-slate-200/80 dark:border-white/[0.06]">
                  {language === 'de' ? 'Live NAT/PAT-Übersetzungstabelle im Router' : 'Live Router NAT/PAT Translation Table'}
                </div>
                <div className="divide-y divide-slate-200/80 dark:divide-white/[0.05] text-xs font-mono tabular-nums">
                  {currentStep.natTable.map((row, idx) => (
                    <div key={idx} className="grid grid-cols-3 gap-2 px-3 py-2">
                      <span className="text-slate-700 dark:text-slate-300">{row.internal}</span>
                      <span style={{ color: 'var(--accent-primary)' }}>{row.external}</span>
                      <span className="text-emerald-700 dark:text-emerald-300 text-right">{row.target}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Transport Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safeIdx === 0}
                onClick={() => {
                  setPlaying(false);
                  setStepIdx((p) => Math.max(0, p - 1));
                }}
                className="btn-secondary px-3 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-40"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>{language === 'de' ? 'Zurück' : 'Prev'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (safeIdx >= steps.length - 1) setStepIdx(0);
                  setPlaying((p) => !p);
                }}
                className="btn-accent px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{playing ? (language === 'de' ? 'Pause' : 'Pause') : (language === 'de' ? 'Abspielen' : 'Play')}</span>
              </button>

              <button
                type="button"
                disabled={safeIdx >= steps.length - 1}
                onClick={() => {
                  setPlaying(false);
                  setStepIdx((p) => Math.min(steps.length - 1, p + 1));
                }}
                className="btn-secondary px-3 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-40"
              >
                <span>{language === 'de' ? 'Weiter' : 'Next'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {scenario.supportsLossToggle && (
              <button
                type="button"
                onClick={() => setSimulateLoss((v) => !v)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer border transition-colors ${
                  simulateLoss
                    ? 'border-rose-400/50 bg-rose-500/15 text-rose-800 dark:text-rose-200'
                    : 'btn-secondary'
                }`}
              >
                <WifiOff className="w-3.5 h-3.5" />
                <span>
                  {simulateLoss
                    ? language === 'de'
                      ? 'Paketverlust AKTIV'
                      : 'Packet Loss ON'
                    : language === 'de'
                      ? 'Paketverlust simulieren'
                      : 'Simulate Packet Loss'}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* INSPECTOR & PREDICTION DECK (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="surface-inset rounded-2xl p-4 border border-slate-200/80 dark:border-white/[0.07] space-y-3">
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
              {language === 'de' ? 'Was passiert in diesem Schritt?' : 'What Happens Here'}
            </div>
            <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">{l(currentStep.summary)}</p>

            <div className="pt-2 border-t border-slate-200/80 dark:border-white/[0.06] space-y-1.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400">
                {language === 'de' ? 'Paket-Header-Felder' : 'Packet Header Fields'}
              </div>
              {currentStep.headers.map((h) => (
                <div
                  key={h.field}
                  className="flex items-start justify-between gap-2 text-xs py-1 border-b border-slate-200/80 dark:border-white/[0.04] last:border-b-0"
                >
                  <span className="font-mono text-slate-600 dark:text-slate-400 shrink-0">{h.field}</span>
                  <span className="font-mono text-slate-900 dark:text-slate-100 text-right tabular-nums">{h.value}</span>
                </div>
              ))}
            </div>
          </div>

          {currentStep.prediction && (
            <div className="surface-inset rounded-2xl p-4 border border-amber-400/25 space-y-2.5">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                {language === 'de' ? 'Mitdenk-Frage zum nächsten Schritt' : 'Predict the Next Step'}
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100">
                {l(currentStep.prediction.question)}
              </p>
              <div className="space-y-1.5">
                {currentStep.prediction.options.map((opt, oIdx) => {
                  const picked = predictionPick === oIdx;
                  const isRight = oIdx === currentStep.prediction!.correctIndex;
                  const answered = predictionPick !== null;
                  let cls = 'btn-secondary text-left';
                  if (answered && isRight) {
                    cls = 'border border-emerald-400/50 bg-emerald-500/15 text-emerald-900 dark:text-emerald-100 text-left';
                  } else if (answered && picked && !isRight) {
                    cls = 'border border-rose-400/50 bg-rose-500/15 text-rose-900 dark:text-rose-100 text-left';
                  }
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => setPredictionPick(oIdx)}
                      className={`w-full px-3 py-2 rounded-xl text-xs font-medium cursor-pointer transition-colors ${cls}`}
                    >
                      {l(opt)}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. VLAN, SWITCH & ROUTING TOPOLOGY SIMULATOR
// ============================================================================

export function VlanRoutingTopologyLab({ preset }: { preset?: string }) {
  const { l, language } = useTranslation();
  const [config, setConfig] = useState<TopologyConfig>(DEFAULT_TOPOLOGY_CONFIG);
  const [mode, setMode] = useState<'ping' | 'broadcast' | 'lpm'>(preset === 'lpm' ? 'lpm' : 'ping');
  const [sourceId, setSourceId] = useState<TopologyHostId>('pc_a');
  const [targetId, setTargetId] = useState<TopologyHostId>('pc_c');
  const [lpmIp, setLpmIp] = useState('10.10.20.140');

  const sim = useMemo(() => {
    const safeTarget = targetId === sourceId ? (sourceId === 'pc_a' ? 'pc_b' : 'pc_a') : targetId;
    return simulateNetworkTraffic(
      config,
      sourceId,
      mode === 'broadcast' ? 'broadcast' : 'ping',
      safeTarget
    );
  }, [config, sourceId, targetId, mode]);

  const matchedRoute = useMemo(() => computeLongestPrefixMatch(lpmIp), [lpmIp]);

  const toggleTrunkVlan = (vlan: 10 | 20 | 30) => {
    setConfig((prev) => {
      const has = prev.trunkAllowedVlans.includes(vlan);
      return {
        ...prev,
        trunkAllowedVlans: has
          ? prev.trunkAllowedVlans.filter((v) => v !== vlan)
          : [...prev.trunkAllowedVlans, vlan].sort((a, b) => a - b),
      };
    });
  };

  const cycleHostVlan = (hostId: TopologyHostId) => {
    setConfig((prev) => {
      const cur = prev.hostVlans[hostId];
      const next: 10 | 20 | 30 = cur === 10 ? 20 : cur === 20 ? 30 : 10;
      return { ...prev, hostVlans: { ...prev.hostVlans, [hostId]: next } };
    });
  };

  const vlanBadgeStyle = (vlan: number) =>
    vlan === 10
      ? 'border-sky-400/40 bg-sky-500/15 text-sky-800 dark:text-sky-200'
      : vlan === 20
        ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200'
        : 'border-amber-400/40 bg-amber-500/15 text-amber-800 dark:text-amber-200';

  return (
    <div className="space-y-4" data-testid="lab-vlan-routing-sim">
      {/* Mode Switcher */}
      <div className="segmented-rail inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl">
        <button
          type="button"
          onClick={() => setMode('ping')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5 ${
            mode === 'ping' ? 'segmented-btn-active' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <Network className="w-3.5 h-3.5" />
          <span>{language === 'de' ? 'VLAN & Inter-VLAN Ping' : 'VLAN & Inter-VLAN Ping'}</span>
        </button>
        <button
          type="button"
          onClick={() => setMode('broadcast')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5 ${
            mode === 'broadcast' ? 'segmented-btn-active' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <Radio className="w-3.5 h-3.5" />
          <span>{language === 'de' ? 'Broadcast-Domäne testen' : 'Test Broadcast Domain'}</span>
        </button>
        <button
          type="button"
          onClick={() => setMode('lpm')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5 ${
            mode === 'lpm' ? 'segmented-btn-active' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <Router className="w-3.5 h-3.5" />
          <span>{language === 'de' ? 'Routing-Tabelle (Longest Prefix)' : 'Routing Table (Longest Prefix)'}</span>
        </button>
      </div>

      {mode === 'lpm' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 surface-inset rounded-2xl p-4 border border-slate-200/80 dark:border-white/[0.07] space-y-3">
            <div className="text-xs font-mono font-bold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
              {language === 'de' ? 'Router R1 · Routing-Tabelle (Longest Prefix Match)' : 'Router R1 · Routing Table (Longest Prefix Match)'}
            </div>
            <div className="space-y-2">
              {ROUTING_TABLE_SAMPLE.map((entry) => {
                const isWinner = entry.prefix === matchedRoute.prefix;
                return (
                  <div
                    key={entry.prefix}
                    className={`rounded-xl p-3 border text-xs font-mono flex flex-wrap items-center justify-between gap-2 tabular-nums ${
                      isWinner
                        ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-900 dark:text-emerald-100'
                        : 'border-slate-200/80 dark:border-white/[0.06] bg-slate-200/60 dark:bg-white/[0.02] text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {isWinner && <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />}
                      <span className="font-bold">{entry.prefix}</span>
                    </div>
                    <span>→ {entry.nextHop}</span>
                    <span className="text-[11px] opacity-80">{entry.iface} · {entry.metric}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 surface-inset rounded-2xl p-4 border border-slate-200/80 dark:border-white/[0.07] space-y-3">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              {language === 'de' ? 'Ziel-IP testen' : 'Test Destination IP'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['10.10.20.140', '10.10.20.15', '10.10.99.5', '8.8.8.8'].map((ip) => (
                <button
                  key={ip}
                  type="button"
                  onClick={() => setLpmIp(ip)}
                  className={`px-2.5 py-1.5 rounded-lg font-mono text-xs tabular-nums cursor-pointer ${
                    lpmIp === ip ? 'btn-accent' : 'btn-secondary'
                  }`}
                >
                  {ip}
                </button>
              ))}
            </div>
            <div className="rounded-xl p-3.5 border border-emerald-400/30 bg-emerald-500/10 space-y-1 text-xs">
              <div className="font-mono font-bold text-emerald-700 dark:text-emerald-300">
                {language === 'de' ? 'Gewinner-Route:' : 'Winning Route:'} {matchedRoute.prefix}
              </div>
              <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                {language === 'de'
                  ? `Der Router wählt IMMER das längste passende Präfix (hier /${matchedRoute.prefixLen}) — unabhängig von der Zeilenreihenfolge! Weiterleitung an ${matchedRoute.nextHop}.`
                  : `Routers ALWAYS pick the longest matching prefix (/${matchedRoute.prefixLen}), regardless of table order! Forwarding via ${matchedRoute.nextHop}.`}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* TOPOLOGY STAGE (7 cols) */}
          <div className="lg:col-span-7 surface-inset rounded-2xl p-4 border border-slate-200/80 dark:border-white/[0.07] space-y-4">
            {/* Router R1 Row */}
            <div className="flex justify-center">
              <div
                className={`rounded-xl px-4 py-2.5 border text-center space-y-1 transition-all ${
                  sim.usedRouter
                    ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-900 dark:text-emerald-100'
                    : config.interVlanRoutingEnabled
                      ? 'border-slate-200/80 dark:border-white/15 bg-slate-200/60 dark:bg-white/[0.04] text-slate-800 dark:text-slate-200'
                      : 'border-rose-400/40 bg-rose-500/10 text-rose-800 dark:text-rose-200'
                }`}
              >
                <div className="text-xs font-mono font-bold flex items-center justify-center gap-1.5">
                  <Router className="w-4 h-4" />
                  <span>Router R1 (Router-on-a-Stick)</span>
                </div>
                <div className="text-[11px] font-mono opacity-80">
                  {config.interVlanRoutingEnabled
                    ? 'eth0.10 / .20 / .30 · AKTIV'
                    : language === 'de'
                      ? 'Inter-VLAN AUS'
                      : 'Inter-VLAN OFF'}
                </div>
              </div>
            </div>

            {/* Switches + 802.1Q Trunk Row */}
            <div className="grid grid-cols-3 items-center gap-2">
              <div
                className={`rounded-xl p-3 border text-center ${
                  sim.hops.includes('sw1') ? 'border-slate-200/80 dark:border-white/30 bg-slate-200/60 dark:bg-white/[0.09]' : 'border-slate-200/80 dark:border-white/[0.08] bg-slate-200/60 dark:bg-white/[0.03]'
                }`}
              >
                <div className="text-xs font-mono font-bold text-slate-900 dark:text-slate-100">SW1 (Access)</div>
                <div className="text-[10px] font-mono text-slate-600 dark:text-slate-400">PC-A · PC-C · R1</div>
              </div>

              <div className="text-center space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  802.1Q Trunk
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full transition-all"
                    style={{
                      width: `${(config.trunkAllowedVlans.length / 3) * 100}%`,
                      backgroundColor: 'var(--accent-primary)',
                    }}
                  />
                </div>
                <div className="text-[10px] font-mono text-slate-700 dark:text-slate-300 tabular-nums">
                  {config.trunkAllowedVlans.length > 0
                    ? `VID ${config.trunkAllowedVlans.join(', ')}`
                    : 'BLOCKED'}
                </div>
              </div>

              <div
                className={`rounded-xl p-3 border text-center ${
                  sim.hops.includes('sw2') ? 'border-slate-200/80 dark:border-white/30 bg-slate-200/60 dark:bg-white/[0.09]' : 'border-slate-200/80 dark:border-white/[0.08] bg-slate-200/60 dark:bg-white/[0.03]'
                }`}
              >
                <div className="text-xs font-mono font-bold text-slate-900 dark:text-slate-100">SW2 (Access)</div>
                <div className="text-[10px] font-mono text-slate-600 dark:text-slate-400">PC-B · PC-D</div>
              </div>
            </div>

            {/* 4 Hosts Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {TOPOLOGY_HOSTS.map((host) => {
                const vlan = config.hostVlans[host.id];
                const isSource = host.id === sourceId;
                const isReached = sim.reachedHosts.includes(host.id);
                return (
                  <button
                    key={host.id}
                    type="button"
                    onClick={() => cycleHostVlan(host.id)}
                    title={language === 'de' ? 'Klicken zum VLAN wechseln' : 'Click to cycle VLAN'}
                    className={`rounded-xl p-2.5 border text-left space-y-1.5 cursor-pointer transition-all ${
                      isSource
                        ? 'border-slate-200/80 dark:border-white/40 bg-slate-200/60 dark:bg-white/[0.1]'
                        : isReached
                          ? 'border-emerald-400/50 bg-emerald-500/15'
                          : 'border-slate-200/80 dark:border-white/[0.08] bg-slate-200/60 dark:bg-white/[0.02] hover:bg-slate-200/70 dark:hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-100">{host.id.toUpperCase()}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono border ${vlanBadgeStyle(vlan)}`}>
                        V{vlan}
                      </span>
                    </div>
                    <div className="font-mono text-[10px] text-slate-600 dark:text-slate-400 tabular-nums">{host.ip}</div>
                    <div className="text-[10px] font-mono text-slate-700 dark:text-slate-300">
                      {isSource
                        ? language === 'de'
                          ? '● Sender'
                          : '● Source'
                        : isReached
                          ? language === 'de'
                            ? '✓ Empfangen'
                            : '✓ Received'
                          : host.switchId.toUpperCase()}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Result Banner */}
            <div
              className={`rounded-xl p-3.5 border flex items-start gap-2.5 text-xs sm:text-sm ${
                sim.delivered
                  ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100'
                  : 'border-rose-400/35 bg-rose-500/10 text-rose-900 dark:text-rose-100'
              }`}
            >
              {sim.delivered ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              )}
              <div className="space-y-1">
                <p className="leading-relaxed">{l(sim.explanation)}</p>
                <div className="font-mono text-[11px] opacity-85 tabular-nums">
                  Pfad: {sim.hops.map((h) => h.toUpperCase()).join(' → ')} · TTL: {sim.ttlStart} → {sim.ttlEnd}
                </div>
              </div>
            </div>
          </div>

          {/* CONTROL DECK (5 cols) */}
          <div className="lg:col-span-5 surface-inset rounded-2xl p-4 border border-slate-200/80 dark:border-white/[0.07] space-y-4">
            <div className="space-y-2">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                {language === 'de' ? '1. Quelle & Ziel wählen' : '1. Choose Source & Target'}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <label className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                  <span>{language === 'de' ? 'Sender' : 'Source'}</span>
                  <select
                    value={sourceId}
                    onChange={(e) => setSourceId(e.target.value as TopologyHostId)}
                    className="w-full rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-white/15 px-2.5 py-2 text-xs text-slate-900 dark:text-slate-100"
                  >
                    {TOPOLOGY_HOSTS.map((h) => (
                      <option key={h.id} value={h.id}>
                        {h.label} (V{config.hostVlans[h.id]})
                      </option>
                    ))}
                  </select>
                </label>

                {mode === 'ping' && (
                  <label className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                    <span>{language === 'de' ? 'Ziel' : 'Target'}</span>
                    <select
                      value={targetId}
                      onChange={(e) => setTargetId(e.target.value as TopologyHostId)}
                      className="w-full rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-white/15 px-2.5 py-2 text-xs text-slate-900 dark:text-slate-100"
                    >
                      {TOPOLOGY_HOSTS.filter((h) => h.id !== sourceId).map((h) => (
                        <option key={h.id} value={h.id}>
                          {h.label} (V{config.hostVlans[h.id]})
                        </option>
                      ))}
                    </select>
                  </label>
                )}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-200/80 dark:border-white/[0.06]">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                {language === 'de' ? '2. 802.1Q-Trunk erlaubte VLANs' : '2. 802.1Q Trunk Allowed VLANs'}
              </div>
              <div className="flex flex-wrap gap-2">
                {([10, 20, 30] as const).map((v) => {
                  const allowed = config.trunkAllowedVlans.includes(v);
                  return (
                    <button
                      key={v}
                      type="button"
                      onClick={() => toggleTrunkVlan(v)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold cursor-pointer border ${
                        allowed ? vlanBadgeStyle(v) : 'border-slate-200/80 dark:border-white/10 text-slate-500 line-through'
                      }`}
                    >
                      VLAN {v}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-200/80 dark:border-white/[0.06]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-slate-800 dark:text-slate-200 font-medium">
                  {language === 'de' ? 'Inter-VLAN-Routing (Router R1)' : 'Inter-VLAN Routing (R1)'}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setConfig((p) => ({ ...p, interVlanRoutingEnabled: !p.interVlanRoutingEnabled }))
                  }
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    config.interVlanRoutingEnabled ? 'btn-accent' : 'btn-secondary'
                  }`}
                >
                  {config.interVlanRoutingEnabled ? 'AN' : 'AUS'}
                </button>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                {language === 'de'
                  ? 'Tipp: Klicke direkt auf eine PC-Kachel links, um ihren Switch-Access-Port einem anderen VLAN zuzuweisen!'
                  : 'Tip: Click any PC tile on the left to reassign its switch access port to a different VLAN!'}
              </p>
              <button
                type="button"
                onClick={() => setConfig(DEFAULT_TOPOLOGY_CONFIG)}
                className="btn-secondary px-3 py-1.5 rounded-lg text-xs inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{language === 'de' ? 'Topologie zurücksetzen' : 'Reset Topology'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 3. WIRESHARK PACKET INSPECTOR LAB
// ============================================================================

export function WiresharkInspectorLab({ preset }: { preset?: string }) {
  const { l, language } = useTranslation();
  const initialCapture: WiresharkCaptureId =
    preset === 'arp_gateway_fail' || preset === 'syn_flood' || preset === 'dns_nxdomain'
      ? preset
      : 'web_ok';

  const [captureId, setCaptureId] = useState<WiresharkCaptureId>(initialCapture);
  const [filterExpr, setFilterExpr] = useState('all');
  const [selectedPacketNo, setSelectedPacketNo] = useState<number>(1);
  const [highlightRange, setHighlightRange] = useState<[number, number] | null>(null);
  const [detectiveGuessNo, setDetectiveGuessNo] = useState<number | null>(null);

  const capture = useMemo(
    () => WIRESHARK_CAPTURES.find((c) => c.id === captureId) ?? WIRESHARK_CAPTURES[0],
    [captureId]
  );
  const filteredPackets = useMemo(
    () => filterWiresharkPackets(capture.packets, filterExpr),
    [capture.packets, filterExpr]
  );

  useEffect(() => {
    setFilterExpr('all');
    setSelectedPacketNo(capture.packets[0]?.no ?? 1);
    setHighlightRange(null);
    setDetectiveGuessNo(null);
  }, [captureId, capture.packets]);

  const activePacket =
    capture.packets.find((p) => p.no === selectedPacketNo) ?? filteredPackets[0] ?? capture.packets[0];

  const detectiveSolved = detectiveGuessNo === capture.anomalyPacketNo;

  return (
    <div className="space-y-4" data-testid="lab-wireshark-inspector">
      {/* Capture Selector */}
      <div className="segmented-rail flex flex-wrap gap-1.5 p-1.5 rounded-xl">
        {WIRESHARK_CAPTURES.map((cap) => (
          <button
            key={cap.id}
            type="button"
            onClick={() => setCaptureId(cap.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              captureId === cap.id
                ? 'segmented-btn-active'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/70 dark:hover:bg-white/[0.04]'
            }`}
          >
            {l(cap.title)}
          </button>
        ))}
      </div>

      {/* Detective Brief */}
      <div className="surface-inset rounded-xl p-3.5 border border-slate-200/80 dark:border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="text-xs text-slate-700 dark:text-slate-300">{l(capture.scenarioBrief)}</div>
          <div className="text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
            <Search className="w-3.5 h-3.5 inline mr-1" />
            {l(capture.detectiveTask)}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setDetectiveGuessNo(activePacket.no)}
          className="btn-accent px-3.5 py-2 rounded-xl text-xs font-semibold shrink-0 cursor-pointer"
        >
          {language === 'de'
            ? `Paket #${activePacket.no} als Befund melden`
            : `Report Packet #${activePacket.no}`}
        </button>
      </div>

      {detectiveGuessNo !== null && (
        <div
          className={`rounded-xl p-3.5 border text-xs sm:text-sm flex items-start gap-2.5 ${
            detectiveSolved
              ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100'
              : 'border-amber-400/40 bg-amber-500/10 text-amber-900 dark:text-amber-100'
          }`}
        >
          {detectiveSolved ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          )}
          <span>
            {detectiveSolved
              ? l(capture.diagnosisExplanation)
              : language === 'de'
                ? `Paket #${detectiveGuessNo} ist noch nicht die gesuchte Ursache — lies die Info-Spalte und prüfe verdächtige Antwortcodes oder Flags!`
                : `Packet #${detectiveGuessNo} is not the root cause yet — inspect the Info column and protocol flags carefully!`}
          </span>
        </div>
      )}

      {/* Display Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-slate-400">
          <Filter className="w-3.5 h-3.5" />
          <span>Display Filter:</span>
        </div>
        {['all', 'dns', 'tcp', 'http', 'arp'].map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilterExpr(f)}
            className={`px-2.5 py-1 rounded-lg font-mono text-xs cursor-pointer ${
              filterExpr === f ? 'btn-accent' : 'btn-secondary'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Pane 1: Packet List */}
      <div className="surface-inset rounded-2xl border border-slate-200/80 dark:border-white/[0.07] overflow-x-auto">
        <table className="w-full text-left font-mono text-xs tabular-nums">
          <thead>
            <tr className="border-b border-slate-200/80 dark:border-white/[0.07] text-[11px] text-slate-600 dark:text-slate-400 uppercase">
              <th className="px-3 py-2">No.</th>
              <th className="px-3 py-2">Time</th>
              <th className="px-3 py-2">Source</th>
              <th className="px-3 py-2">Destination</th>
              <th className="px-3 py-2">Proto</th>
              <th className="px-3 py-2">Info</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/80 dark:divide-white/[0.04]">
            {filteredPackets.map((pkt) => {
              const selected = pkt.no === activePacket.no;
              return (
                <tr
                  key={pkt.no}
                  onClick={() => {
                    setSelectedPacketNo(pkt.no);
                    setHighlightRange(null);
                  }}
                  className={`cursor-pointer transition-colors ${
                    selected
                      ? 'bg-slate-200/60 dark:bg-white/[0.12] text-slate-900 dark:text-slate-50'
                      : 'hover:bg-slate-200/70 dark:hover:bg-white/[0.05] text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <td className="px-3 py-2 font-bold">{pkt.no}</td>
                  <td className="px-3 py-2 text-slate-600 dark:text-slate-400">{pkt.time}</td>
                  <td className="px-3 py-2">{pkt.src}</td>
                  <td className="px-3 py-2">{pkt.dst}</td>
                  <td className="px-3 py-2 font-bold" style={{ color: 'var(--accent-primary)' }}>
                    {pkt.protocol}
                  </td>
                  <td className="px-3 py-2 flex items-center gap-1.5">
                    {pkt.isAnomaly && <ShieldAlert className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />}
                    <span>{pkt.info}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pane 2 & 3: Protocol Tree + Synchronized Hex Dump */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 surface-inset rounded-2xl p-4 border border-slate-200/80 dark:border-white/[0.07] space-y-3">
          <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {language === 'de'
              ? `Paket #${activePacket.no} · Protokoll-Details (Feld anklicken → Hex markiert!)`
              : `Packet #${activePacket.no} · Protocol Tree (Click field to highlight hex!)`}
          </div>
          {activePacket.layers.map((layer) => (
            <div key={layer.layerName} className="space-y-1.5">
              <div className="text-xs font-mono font-bold" style={{ color: 'var(--accent-primary)' }}>
                {layer.layerName}
              </div>
              {layer.fields.map((field) => {
                const active =
                  highlightRange !== null &&
                  highlightRange[0] === field.byteStart &&
                  highlightRange[1] === field.byteEnd;
                return (
                  <button
                    key={field.name}
                    type="button"
                    onClick={() => setHighlightRange([field.byteStart, field.byteEnd])}
                    className={`w-full text-left rounded-xl p-2.5 border cursor-pointer transition-colors space-y-1 ${
                      active
                        ? 'border-slate-200/80 dark:border-white/30 bg-slate-200/60 dark:bg-white/[0.1]'
                        : 'border-slate-200/80 dark:border-white/[0.06] bg-slate-200/60 dark:bg-white/[0.02] hover:bg-slate-200/70 dark:hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-slate-700 dark:text-slate-300 font-semibold">{field.name}</span>
                      <span className="text-slate-900 dark:text-slate-100 tabular-nums">{field.value}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">{l(field.explanation)}</p>
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 surface-inset rounded-2xl p-4 border border-slate-200/80 dark:border-white/[0.07] space-y-3">
          <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {language === 'de' ? 'Hex- & ASCII-Rohdaten (32-Byte-Ausschnitt)' : 'Raw Hex & ASCII Bytes'}
          </div>
          <div className="grid grid-cols-8 gap-1.5 font-mono text-xs tabular-nums">
            {activePacket.hexBytes.map((hex, idx) => {
              const highlighted =
                highlightRange !== null && idx >= highlightRange[0] && idx <= highlightRange[1];
              return (
                <span
                  key={idx}
                  className={`px-1.5 py-1 rounded text-center transition-colors ${
                    highlighted
                      ? 'font-bold text-slate-950'
                      : 'bg-slate-200/60 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300'
                  }`}
                  style={highlighted ? { backgroundColor: 'var(--accent-primary)' } : undefined}
                >
                  {hex}
                </span>
              );
            })}
          </div>
          <div className="rounded-lg bg-slate-100/90 dark:bg-black/25 px-3 py-2 font-mono text-xs text-slate-700 dark:text-slate-300 break-all">
            ASCII: {activePacket.asciiPreview}
          </div>
        </div>
      </div>
    </div>
  );
}
