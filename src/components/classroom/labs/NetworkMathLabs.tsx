import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown,
  Binary,
  CheckCircle2,
  Download,
  Layers,
  Network,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
} from 'lucide-react';
import {
  computeCidrLabState,
  computeDownloadAndUnits,
} from '../../../engine/classroomLabEngines';
import { compressIpv6, expandIpv6 } from '../../../engine/caseStudyEngines';
import { audioEngine } from '../../../engine/audioEngine';
import { useTranslation } from '../../../i18n/useTranslation';

/* ============================================================================
 * LAB 1: CIDR & SUBNETTING 32-BIT INTERACTIVE SLIDER LAB
 * ============================================================================ */

const IP_PRESETS = ['192.168.10.42', '10.20.30.100', '172.16.5.200'];

export function CidrSubnetSliderLab({ preset }: { preset?: string }) {
  const { language } = useTranslation();
  const [selectedIp, setSelectedIp] = useState(IP_PRESETS[0]);
  const [prefix, setPrefix] = useState(preset === 'ipv4_basic' ? 24 : 26);

  const res = useMemo(() => computeCidrLabState(selectedIp, prefix), [selectedIp, prefix]);

  return (
    <div className="space-y-5" data-testid="lab-cidr-slider">
      {/* Top Controls: IP Presets + Big Prefix Slider */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-5 space-y-2">
          <div className="text-xs font-mono text-slate-600 dark:text-slate-400">
            {language === 'de' ? 'Beispiel-IP wählen' : 'Choose Example IP'}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {IP_PRESETS.map((ip) => (
              <button
                key={ip}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setSelectedIp(ip);
                }}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs border transition-all cursor-pointer ${
                  selectedIp === ip
                    ? 'btn-accent border-transparent'
                    : 'surface-inset text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/[0.18]'
                }`}
              >
                {ip}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 surface-inset rounded-xl p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <Network className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
              {language === 'de' ? 'CIDR-Präfix verschieben' : 'Drag CIDR Prefix'}
            </span>
            <span
              className="font-mono text-lg font-bold tabular-nums"
              style={{ color: 'var(--accent-primary)' }}
            >
              /{res.prefix} · {res.hostBits} {language === 'de' ? 'Host-Bits' : 'Host Bits'}
            </span>
          </div>
          <input
            type="range"
            min={8}
            max={30}
            value={prefix}
            aria-label="CIDR Prefix"
            data-testid="cidr-prefix-range"
            onChange={(e) => setPrefix(Number(e.target.value))}
            className="w-full accent-[var(--accent-primary)] cursor-pointer"
          />
          <div className="flex justify-between text-[11px] font-mono text-slate-500 tabular-nums">
            <span>/8 (Class A)</span>
            <span>/16</span>
            <span>/24 (254 Hosts)</span>
            <span>/26 (62)</span>
            <span>/30 (2)</span>
          </div>
        </div>
      </div>

      {/* 32-Bit Live Binary Ribbon (4 Octets) */}
      <div className="surface-inset rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-slate-800 dark:text-slate-200">
            {language === 'de'
              ? 'Live 32-Bit-Binäransicht (Netzteil vs. Hostteil)'
              : 'Live 32-Bit Binary Ribbon (Network vs. Host Portion)'}
          </span>
          <div className="flex items-center gap-4 text-[11px] font-mono">
            <span style={{ color: 'var(--accent-primary)' }}>
              ■ {res.prefix} {language === 'de' ? 'Netz-Bits' : 'Net Bits'}
            </span>
            <span className="text-emerald-600 dark:text-emerald-400">
              ■ {res.hostBits} {language === 'de' ? 'Host-Bits' : 'Host Bits'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          {[0, 1, 2, 3].map((octetIdx) => {
            const octBits = res.ipBits.slice(octetIdx * 8, octetIdx * 8 + 8);
            const decVal = Number(res.ip.split('.')[octetIdx]);
            const maskDecVal = Number(res.subnetMask.split('.')[octetIdx]);
            return (
              <div key={octetIdx} className="rounded-lg bg-slate-100/90 dark:bg-black/25 border border-slate-200/80 dark:border-white/[0.06] p-2.5 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-600 dark:text-slate-400 tabular-nums">
                  <span>Oktett {octetIdx + 1}</span>
                  <span className="text-slate-900 dark:text-slate-100 font-bold">{decVal}</span>
                </div>
                <div className="grid grid-cols-8 gap-0.5">
                  {octBits.map((b, i) => (
                    <motion.div
                      key={i}
                      layout
                      className={`h-6 rounded text-[11px] font-mono font-bold flex items-center justify-center transition-colors ${
                        b.isNetwork
                          ? 'text-slate-950'
                          : 'bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 border border-emerald-500/35'
                      }`}
                      style={
                        b.isNetwork
                          ? { backgroundColor: 'var(--accent-primary)' }
                          : undefined
                      }
                    >
                      {b.bit}
                    </motion.div>
                  ))}
                </div>
                <div className="text-[10px] font-mono text-slate-500 text-right tabular-nums">
                  Mask: {maskDecVal}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 6 Key Calculated Values */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {[
          { label: language === 'de' ? 'Subnetzmaske' : 'Subnet Mask', val: res.subnetMask },
          { label: language === 'de' ? 'Netz-ID (erstes Paket)' : 'Network ID', val: `${res.networkId}/${res.prefix}` },
          { label: 'Broadcast', val: res.broadcast },
          { label: language === 'de' ? 'Erster nutzbarer Host' : 'First Usable Host', val: res.firstHost },
          { label: language === 'de' ? 'Letzter nutzbarer Host' : 'Last Usable Host', val: res.lastHost },
          {
            label: language === 'de' ? 'Nutzbare Hosts (2^h − 2)' : 'Usable Hosts (2^h − 2)',
            val: res.usableHosts.toLocaleString(language === 'de' ? 'de-DE' : 'en-US'),
            highlight: true,
          },
        ].map((item) => (
          <div key={item.label} className="surface-inset rounded-xl p-3">
            <div className="text-[11px] text-slate-600 dark:text-slate-400">{item.label}</div>
            <div
              className="font-mono text-sm font-bold tabular-nums mt-1"
              style={{ color: item.highlight ? 'var(--accent-primary)' : undefined }}
            >
              {item.val}
            </div>
          </div>
        ))}
      </div>

      {/* Visual /24 Block Partition Map (for /24 .. /29) */}
      {res.parent24Tiles.length > 0 && (
        <div className="surface-inset rounded-xl p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {language === 'de'
                ? `Aufteilung des /24-Adressraums in ${res.parent24Tiles.length} gleich große /${res.prefix}-Subnetze`
                : `Subdividing /24 into ${res.parent24Tiles.length} equal /${res.prefix} subnets`}
            </span>
            <span className="font-mono text-[11px] text-slate-600 dark:text-slate-400 tabular-nums">
              {language === 'de' ? 'Blockgröße:' : 'Block size:'} {res.totalAddresses}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {res.parent24Tiles.slice(0, 16).map((tile) => (
              <div
                key={tile.index}
                className={`p-2.5 rounded-lg border font-mono text-[11px] tabular-nums transition-all ${
                  tile.containsSelectedIp
                    ? 'bg-slate-200/60 dark:bg-white/[0.08] text-slate-900 dark:text-slate-50'
                    : 'bg-slate-100/80 dark:bg-black/20 border-slate-200/80 dark:border-white/[0.06] text-slate-600 dark:text-slate-400'
                }`}
                style={
                  tile.containsSelectedIp
                    ? { borderColor: 'var(--accent-primary)' }
                    : undefined
                }
              >
                <div className="font-bold">
                  #{tile.index + 1} · .{tile.networkId.split('.')[3]}–.{tile.broadcast.split('.')[3]}
                </div>
                <div className="text-[10px] opacity-80 mt-0.5">
                  {tile.containsSelectedIp
                    ? language === 'de'
                      ? '← Deine IP liegt hier!'
                      : '← Selected IP here!'
                    : `${res.usableHosts} Hosts`}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * LAB 2: IPv6 RFC-5952 INTERACTIVE COMPRESSOR & SCOPE DETECTOR
 * ============================================================================ */

const IPV6_PRESETS = [
  { label: 'Global Unicast', val: '2001:0db8:0000:0000:0000:ff00:0042:8329' },
  { label: 'Link-Local', val: 'fe80:0000:0000:0000:020c:29ff:fe68:110a' },
  { label: 'Tie-Break Test', val: '2001:0db8:0000:0000:0001:0000:0000:0001' },
  { label: 'ULA (Privat)', val: 'fd12:3456:0000:0001:0000:0000:0000:00ab' },
];

export function Ipv6CompressionLab() {
  const { language } = useTranslation();
  const [inputAddr, setInputAddr] = useState(IPV6_PRESETS[0].val);

  const expanded = useMemo(() => expandIpv6(inputAddr), [inputAddr]);
  const compressed = useMemo(() => compressIpv6(inputAddr), [inputAddr]);

  const scopeInfo = useMemo(() => {
    if (!expanded) return null;
    if (expanded.startsWith('fe80:')) {
      return {
        label: 'Link-Local (fe80::/10)',
        desc:
          language === 'de'
            ? 'Nur im lokalen Subnetz gültig, nicht geroutet — automatisch auf jedem Interface vorhanden.'
            : 'Valid only on the local link, never routed — auto-assigned on every IPv6 interface.',
      };
    }
    if (expanded.startsWith('fc') || expanded.startsWith('fd')) {
      return {
        label: 'Unique Local Address — ULA (fc00::/7)',
        desc:
          language === 'de'
            ? 'Das IPv6-Gegenstück zu privaten IPv4-Adressen (RFC 1918) fürs Firmennetz.'
            : 'The IPv6 counterpart to private IPv4 RFC 1918 addresses for internal networks.',
      };
    }
    if (expanded === '0000:0000:0000:0000:0000:0000:0000:0001') {
      return {
        label: 'Loopback (::1)',
        desc: language === 'de' ? 'Entspricht 127.0.0.1 bei IPv4.' : 'Equivalent to IPv4 127.0.0.1.',
      };
    }
    return {
      label: 'Global Unicast (2000::/3)',
      desc:
        language === 'de'
          ? 'Weltweit eindeutig routbare öffentliche IPv6-Adresse (64 Bit Präfix + 64 Bit Interface-ID).'
          : 'Globally routable public IPv6 address (64-bit prefix + 64-bit interface ID).',
    };
  }, [expanded, language]);

  return (
    <div className="space-y-4" data-testid="lab-ipv6">
      <div className="flex flex-wrap gap-2">
        {IPV6_PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setInputAddr(p.val);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              inputAddr === p.val
                ? 'btn-accent border-transparent'
                : 'surface-inset text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/[0.16]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-mono text-slate-600 dark:text-slate-400">
          {language === 'de' ? 'IPv6-Adresse eingeben oder bearbeiten:' : 'Enter or edit IPv6 address:'}
        </label>
        <input
          type="text"
          value={inputAddr}
          onChange={(e) => setInputAddr(e.target.value)}
          className="w-full surface-inset rounded-xl px-4 py-3 font-mono text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[var(--accent-primary)]"
        />
      </div>

      {expanded && compressed ? (
        <div className="space-y-3">
          {/* 8 Hextett Visual Breakdown */}
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
            {expanded.split(':').map((hex, idx) => {
              const isAllZero = hex === '0000';
              const stripped = hex.replace(/^0+/, '') || '0';
              return (
                <div
                  key={idx}
                  className={`rounded-lg p-2 text-center font-mono border ${
                    isAllZero
                      ? 'bg-amber-500/10 border-amber-500/35 text-amber-700 dark:text-amber-300'
                      : 'surface-inset text-slate-900 dark:text-slate-100'
                  }`}
                >
                  <div className="text-[10px] text-slate-500">H{idx + 1}</div>
                  <div className="text-xs font-bold">{hex}</div>
                  <div className="text-[11px] mt-0.5" style={{ color: 'var(--accent-primary)' }}>
                    → {stripped}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="surface-inset rounded-xl p-4">
              <div className="text-xs text-slate-600 dark:text-slate-400">
                {language === 'de' ? 'Vollständige 128-Bit-Schreibweise' : 'Full 128-Bit Expanded Form'}
              </div>
              <div className="font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200 mt-1 break-all">{expanded}</div>
            </div>
            <div className="surface-inset rounded-xl p-4 border" style={{ borderColor: 'var(--accent-primary)' }}>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                {language === 'de' ? 'Offizielle RFC-5952-Kurzform' : 'Canonical RFC 5952 Short Form'}
              </div>
              <div
                className="font-mono text-base font-bold mt-1 break-all"
                style={{ color: 'var(--accent-primary)' }}
              >
                {compressed}
              </div>
            </div>
          </div>

          {scopeInfo && (
            <div className="surface-inset rounded-xl p-3.5 flex items-start gap-2.5 text-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-900 dark:text-slate-100">{scopeInfo.label}: </span>
                <span className="text-slate-700 dark:text-slate-300">{scopeInfo.desc}</span>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/35 text-xs text-rose-700 dark:text-rose-300">
          {language === 'de'
            ? 'Ungültige IPv6-Syntax. Nutze 8 Hextette (0–9, a–f) oder maximal einmal "::".'
            : 'Invalid IPv6 syntax. Use 8 hex groups (0–9, a–f) or at most one "::".'}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * LAB 3: OSI 7-LAYER PACKET ENCAPSULATION ANIMATOR
 * ============================================================================ */

const OSI_STEPS = [
  {
    layer: 'L7–L5',
    nameDe: 'Anwendung (HTTP / HTTPS)',
    nameEn: 'Application (HTTP / HTTPS)',
    pdu: 'Daten / Payload',
    header: 'GET /shop HTTP/1.1',
    device: 'Browser / Webserver',
    descDe: 'Dein Browser formuliert die eigentliche Anfrage: „Gib mir die Startseite!" — wie der Briefinhalt selbst.',
    descEn: 'Your browser writes the request payload — just like the letter inside an envelope.',
  },
  {
    layer: 'L4',
    nameDe: 'Transport (TCP / UDP)',
    nameEn: 'Transport (TCP / UDP)',
    pdu: 'Segment',
    header: 'TCP Src:51422 → Dst:443',
    device: 'Firewall / Port-Ebene',
    descDe: 'Der TCP-Header klebt Quell- und Zielport (443 = HTTPS) sowie Sequenznummern für zuverlässige Zustellung dazu.',
    descEn: 'TCP attaches source & destination ports (443 = HTTPS) plus sequence numbers for reliable delivery.',
  },
  {
    layer: 'L3',
    nameDe: 'Vermittlung (IPv4 / IPv6)',
    nameEn: 'Network (IPv4 / IPv6)',
    pdu: 'Paket',
    header: 'IP 192.168.10.42 → 93.184.216.34',
    device: 'Router',
    descDe: 'Das IP-Paket bekommt Absender- und Ziel-IP — damit finden Router weltweit den richtigen Weg durchs Internet.',
    descEn: 'IP adds logical source & destination IP addresses so routers can forward the packet worldwide.',
  },
  {
    layer: 'L2',
    nameDe: 'Sicherung (Ethernet / WLAN)',
    nameEn: 'Data Link (Ethernet / Wi-Fi)',
    pdu: 'Frame',
    header: 'MAC AA:11 → BB:22 | FCS',
    device: 'Switch / Access Point',
    descDe: 'Für den nächsten Hop im lokalen Netz wird der Ethernet-Frame mit MAC-Adressen und Prüfsumme (FCS) versehen.',
    descEn: 'Ethernet wraps the packet in local MAC addresses plus a Frame Check Sequence (FCS) checksum.',
  },
  {
    layer: 'L1',
    nameDe: 'Bitübertragung (Kabel / Funk)',
    nameEn: 'Physical (Cable / Fiber / Radio)',
    pdu: 'Bits',
    header: '01001000 01010100 01010100 01010000',
    device: 'Cat6A / Glasfaser / Hub',
    descDe: 'Ganz unten werden aus dem Frame echte elektrische Spannungsimpulse, Lichtblitze (Glasfaser) oder Funkwellen!',
    descEn: 'At Layer 1, the frame becomes raw electrical voltage pulses, fiber-optic light pulses, or radio waves.',
  },
];

export function OsiEncapsulationLab() {
  const { language } = useTranslation();
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const cur = OSI_STEPS[stepIdx];

  const handleNext = () => {
    audioEngine.playClick();
    setStepIdx((i) => (i + 1) % OSI_STEPS.length);
  };

  const togglePlay = () => {
    audioEngine.playClick();
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    setIsPlaying(true);
    let current = stepIdx;
    const timer = window.setInterval(() => {
      current += 1;
      if (current >= OSI_STEPS.length) {
        window.clearInterval(timer);
        setIsPlaying(false);
      } else {
        setStepIdx(current);
      }
    }, 1100);
  };

  return (
    <div className="space-y-4" data-testid="lab-osi-encap">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            className="btn-accent px-3.5 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : language === 'de' ? 'Kapselung abspielen' : 'Play Encapsulation'}</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="btn-secondary px-3 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer"
          >
            <SkipForward className="w-3.5 h-3.5" />
            <span>{language === 'de' ? 'Nächste Schicht' : 'Next Layer'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setIsPlaying(false);
              setStepIdx(0);
            }}
            className="btn-secondary px-3 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
          PDU: <strong style={{ color: 'var(--accent-primary)' }}>{cur.pdu}</strong> · {cur.device}
        </span>
      </div>

      {/* Interactive Layer Stack + Nested Packet View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-5 space-y-1.5">
          {OSI_STEPS.map((st, idx) => {
            const active = idx === stepIdx;
            const reached = idx <= stepIdx;
            return (
              <button
                key={st.layer}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setStepIdx(idx);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                  active
                    ? 'bg-slate-200/60 dark:bg-white/[0.08] text-slate-900 dark:text-slate-50'
                    : reached
                    ? 'surface-inset text-slate-700 dark:text-slate-300'
                    : 'bg-slate-100/70 dark:bg-black/15 border-slate-200/80 dark:border-white/[0.05] text-slate-500'
                }`}
                style={active ? { borderColor: 'var(--accent-primary)' } : undefined}
              >
                <span className="font-mono font-bold" style={active ? { color: 'var(--accent-primary)' } : undefined}>
                  {st.layer}
                </span>
                <span className="flex-1 mx-2.5 truncate font-medium">
                  {language === 'de' ? st.nameDe : st.nameEn}
                </span>
                <span className="font-mono text-[10px] opacity-75">{st.pdu}</span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 surface-inset rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-400">
            <Layers className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
            <span>
              {language === 'de' ? 'Aktuelle Kapselung (Umschlag-Prinzip)' : 'Live Nested Encapsulation'}
            </span>
          </div>

          {/* Nested visual boxes */}
          <div className="space-y-2">
            {OSI_STEPS.slice(0, stepIdx + 1).map((st, idx) => (
              <motion.div
                key={st.layer}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg p-3 border font-mono text-xs flex flex-wrap items-center justify-between gap-2"
                style={{
                  borderColor: idx === stepIdx ? 'var(--accent-primary)' : 'var(--border-hairline)',
                  backgroundColor: idx === stepIdx ? 'var(--accent-soft)' : 'var(--bg-inset)',
                }}
              >
                <span
                  className="font-bold"
                  style={{ color: idx === stepIdx ? 'var(--accent-primary)' : 'var(--text-muted)' }}
                >
                  [{st.layer} · {st.pdu}]
                </span>
                <span className="text-slate-900 dark:text-slate-100">{st.header}</span>
              </motion.div>
            ))}
          </div>

          <div className="flex items-start gap-2.5 text-sm text-slate-800 dark:text-slate-200 leading-relaxed pt-1 border-t border-slate-200/80 dark:border-white/[0.06]">
            <ArrowDown className="w-4 h-4 shrink-0 mt-1" style={{ color: 'var(--accent-primary)' }} />
            <p>{language === 'de' ? cur.descDe : cur.descEn}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * LAB 4: 8-BIT BINARY/HEX FLIP-SWITCHES + KB/KiB DOWNLOAD SLIDER
 * ============================================================================ */

const BIT_WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];

export function BinaryUnitsLab({ preset }: { preset?: string }) {
  const { language } = useTranslation();
  const [tab, setTab] = useState<'bits' | 'units'>(preset === 'units' ? 'units' : 'bits');
  const [bits, setBits] = useState<number[]>([0, 1, 0, 0, 0, 0, 0, 1]); // 65 = 'A'
  const [sizeGiB, setSizeGiB] = useState(4);
  const [bandwidthMbps, setBandwidthMbps] = useState(100);

  const decimalVal = bits.reduce((sum, b, idx) => sum + b * BIT_WEIGHTS[idx], 0);
  const hexVal = decimalVal.toString(16).toUpperCase().padStart(2, '0');
  const asciiChar = decimalVal >= 32 && decimalVal <= 126 ? String.fromCharCode(decimalVal) : '–';
  const dl = useMemo(() => computeDownloadAndUnits(sizeGiB, bandwidthMbps), [sizeGiB, bandwidthMbps]);

  const toggleBit = (idx: number) => {
    audioEngine.playClick();
    setBits((prev) => prev.map((v, i) => (i === idx ? (v ? 0 : 1) : v)));
  };

  return (
    <div className="space-y-4" data-testid="lab-binary-units">
      <div className="segmented-rail p-1 rounded-xl inline-flex gap-1">
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            setTab('bits');
          }}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
            tab === 'bits' ? 'segmented-btn-active' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <Binary className="w-3.5 h-3.5" />
          <span>{language === 'de' ? '8-Bit Schalter (Binär & Hex)' : '8-Bit Switches (Bin & Hex)'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            setTab('units');
          }}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
            tab === 'units' ? 'segmented-btn-active' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <Download className="w-3.5 h-3.5" />
          <span>{language === 'de' ? 'GiB vs. GB & Downloadzeit' : 'GiB vs. GB & Download Time'}</span>
        </button>
      </div>

      {tab === 'bits' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
            {BIT_WEIGHTS.map((weight, idx) => {
              const on = bits[idx] === 1;
              return (
                <button
                  key={weight}
                  type="button"
                  onClick={() => toggleBit(idx)}
                  className={`rounded-xl p-3 border text-center transition-all cursor-pointer ${
                    on
                      ? 'text-slate-950 font-bold shadow-sm'
                      : 'surface-inset text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/[0.16]'
                  }`}
                  style={on ? { backgroundColor: 'var(--accent-primary)', borderColor: 'transparent' } : undefined}
                >
                  <div className="text-[10px] font-mono opacity-80">2^{7 - idx}</div>
                  <div className="text-xl font-mono font-bold my-0.5">{bits[idx]}</div>
                  <div className="text-[11px] font-mono tabular-nums">{weight}</div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="surface-inset rounded-xl p-3.5">
              <div className="text-[11px] text-slate-600 dark:text-slate-400">{language === 'de' ? 'Dezimal (Basis 10)' : 'Decimal (Base 10)'}</div>
              <div className="font-mono text-2xl font-bold tabular-nums mt-0.5" style={{ color: 'var(--accent-primary)' }}>
                {decimalVal}
              </div>
            </div>
            <div className="surface-inset rounded-xl p-3.5">
              <div className="text-[11px] text-slate-600 dark:text-slate-400">{language === 'de' ? 'Hexadezimal (Basis 16)' : 'Hexadecimal (Base 16)'}</div>
              <div className="font-mono text-2xl font-bold text-amber-700 dark:text-amber-300 tabular-nums mt-0.5">0x{hexVal}</div>
            </div>
            <div className="surface-inset rounded-xl p-3.5">
              <div className="text-[11px] text-slate-600 dark:text-slate-400">{language === 'de' ? 'Binär (1 Byte)' : 'Binary (1 Byte)'}</div>
              <div className="font-mono text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-1.5">
                {bits.slice(0, 4).join('')} {bits.slice(4).join('')}
              </div>
            </div>
            <div className="surface-inset rounded-xl p-3.5">
              <div className="text-[11px] text-slate-600 dark:text-slate-400">ASCII-Zeichen</div>
              <div className="font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">{asciiChar}</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="surface-inset rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-700 dark:text-slate-300">{language === 'de' ? 'Dateigröße (Binär)' : 'File Size (Binary)'}</span>
                <span style={{ color: 'var(--accent-primary)' }} className="font-bold tabular-nums">
                  {sizeGiB} GiB
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={50}
                value={sizeGiB}
                onChange={(e) => setSizeGiB(Number(e.target.value))}
                className="w-full accent-[var(--accent-primary)] cursor-pointer"
              />
            </div>

            <div className="surface-inset rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-700 dark:text-slate-300">{language === 'de' ? 'Leitung (Bit/s)' : 'Bandwidth (Mbps)'}</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold tabular-nums">{bandwidthMbps} Mbit/s</span>
              </div>
              <input
                type="range"
                min={10}
                max={1000}
                step={10}
                value={bandwidthMbps}
                onChange={(e) => setBandwidthMbps(Number(e.target.value))}
                className="w-full accent-[var(--accent-primary)] cursor-pointer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="surface-inset rounded-xl p-4">
              <div className="text-xs text-slate-600 dark:text-slate-400">
                {language === 'de' ? 'Dezimal-Angabe (1000er)' : 'Decimal Size (Base 1000)'}
              </div>
              <div className="font-mono text-xl font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-1">
                {dl.decimalGB} GB
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                {sizeGiB} GiB × 1,0737 = {dl.decimalGB} GB
              </div>
            </div>
            <div className="surface-inset rounded-xl p-4">
              <div className="text-xs text-slate-600 dark:text-slate-400">
                {language === 'de' ? 'Netto-Speed (÷ 8 Bit/Byte)' : 'Effective Speed (÷ 8)'}
              </div>
              <div className="font-mono text-xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums mt-1">
                {dl.effectiveMBs} MB/s
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                {bandwidthMbps} Mbit/s ÷ 8
              </div>
            </div>
            <div className="surface-inset rounded-xl p-4">
              <div className="text-xs text-slate-600 dark:text-slate-400">
                {language === 'de' ? 'Berechnete Dauer' : 'Calculated Time'}
              </div>
              <div className="font-mono text-xl font-bold tabular-nums mt-1" style={{ color: 'var(--accent-primary)' }}>
                {Math.floor(dl.downloadSeconds / 60)}m {dl.downloadSeconds % 60}s
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">{dl.downloadSeconds} s gesamt</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
