import { useMemo, useState } from 'react';
import { BookOpen, SlidersHorizontal, X } from 'lucide-react';
import {
  computeSubnetBlockInfo,
  isValidIpv4,
  solveSubnet,
  type SubnetBlockInfo,
} from '../../engine/subnetGenerator';
import { audioEngine } from '../../engine/audioEngine';
import type { SubnetProblem } from '../../types/games';

interface SubnetBlockVisualizerProps {
  problem: SubnetProblem;
  blockInfo: SubnetBlockInfo;
  revealExactBounds: boolean;
  language: 'de' | 'en';
}

export function SubnetBlockVisualizer({
  problem,
  blockInfo,
  revealExactBounds,
  language,
}: SubnetBlockVisualizerProps) {
  const octetNumber = blockInfo.interestingOctetIndex + 1;
  const { blocks, blockSize, targetOctetValue, blockStart, blockEnd, maskOctet } = blockInfo;

  // Compute relative target marker inside the active block (0..100%)
  const targetPctInBlock =
    blockSize > 1
      ? Math.max(4, Math.min(96, ((targetOctetValue - blockStart) / (blockSize - 1)) * 100))
      : 50;

  return (
    <div className="surface-inset rounded-2xl p-4 space-y-3 border border-slate-200/70 dark:border-white/[0.06]">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="font-semibold text-slate-800 dark:text-slate-200">
          {language === 'de'
            ? `Subnetz-Block-Visualizer · Oktett ${octetNumber} (0–255)`
            : `Subnet Block Visualizer · Octet ${octetNumber} (0–255)`}
        </div>
        <div className="font-mono text-[11px] text-slate-600 dark:text-slate-400 tabular-nums">
          {language === 'de' ? 'Magic Number:' : 'Magic Number:'}{' '}
          <strong className="text-slate-900 dark:text-slate-100">
            256 − {maskOctet} = {blockSize}
          </strong>
        </div>
      </div>

      {/* Block Strip */}
      <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${blocks.length}, minmax(0, 1fr))` }}>
        {blocks.map((seg) => (
          <div
            key={seg.start}
            className={`relative rounded-xl px-1.5 py-2.5 text-center border transition-all ${
              seg.isActive
                ? 'border-[color:var(--accent-primary)] shadow-xs'
                : 'bg-white/60 dark:bg-slate-900/40 border-slate-200/70 dark:border-white/[0.06] text-slate-500 dark:text-slate-400'
            }`}
            style={
              seg.isActive
                ? { backgroundColor: 'var(--accent-soft)' }
                : undefined
            }
          >
            <div className="font-mono text-[10px] sm:text-[11px] font-bold tabular-nums truncate">
              {revealExactBounds
                ? `${seg.start}–${seg.end}`
                : seg.isActive
                  ? language === 'de'
                    ? 'Aktiv'
                    : 'Active'
                  : `${seg.start}`}
            </div>

            {seg.isActive && (
              <div className="mt-2 relative h-2 rounded-full bg-slate-900/10 dark:bg-white/10">
                <div
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full ring-2 ring-white dark:ring-slate-900"
                  style={{
                    left: `${targetPctInBlock}%`,
                    backgroundColor: 'var(--accent-primary)',
                  }}
                  title={`.${targetOctetValue}`}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Active Block Anatomy */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono tabular-nums pt-0.5">
        {revealExactBounds ? (
          <>
            <span className="text-sky-700 dark:text-sky-300">
              {language === 'de' ? 'Netz-ID:' : 'Net ID:'} <strong>{problem.networkAddress}</strong>
            </span>
            <span className="text-emerald-700 dark:text-emerald-300">
              {language === 'de' ? 'Hosts:' : 'Hosts:'}{' '}
              <strong>
                {problem.firstUsableHost} … {problem.lastUsableHost}
              </strong>
            </span>
            <span className="text-amber-700 dark:text-amber-300">
              Broadcast: <strong>{problem.broadcastAddress}</strong>
            </span>
          </>
        ) : (
          <span className="text-slate-600 dark:text-slate-400 font-sans">
            {language === 'de'
              ? `Oktett ${octetNumber} hat den Zielwert ${targetOctetValue}. Finde den passenden ${blockSize}er-Block (Vielfache von ${blockSize})!`
              : `Octet ${octetNumber} has target value ${targetOctetValue}. Find which multiple of ${blockSize} contains it!`}
          </span>
        )}
      </div>
    </div>
  );
}

interface SubnetBinaryBreakdownProps {
  problem: SubnetProblem;
  interestingOctetIndex: number;
  revealNetwork: boolean;
  language: 'de' | 'en';
}

export function SubnetBinaryBreakdown({
  problem,
  interestingOctetIndex,
  revealNetwork,
  language,
}: SubnetBinaryBreakdownProps) {
  const renderBinaryRow = (binStr: string, masked = false) => {
    const octets = binStr.split('.');
    return (
      <div className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-[13px] tracking-wider tabular-nums">
        {octets.map((octet, octIdx) => {
          const isInteresting = octIdx === interestingOctetIndex;
          return (
            <span
              key={octIdx}
              className={`px-1.5 py-0.5 rounded-lg inline-flex items-center ${
                isInteresting
                  ? 'bg-sky-500/12 dark:bg-sky-400/15 ring-1 ring-sky-500/40'
                  : ''
              }`}
            >
              {octet.split('').map((bit, bIdx) => {
                const globalBit = octIdx * 8 + bIdx;
                const isNet = globalBit < problem.cidr;
                const isBoundary = globalBit === problem.cidr - 1 && problem.cidr < 32;
                return (
                  <span key={bIdx} className="inline-flex items-center">
                    <span
                      className={
                        masked
                          ? 'text-slate-400 dark:text-slate-600'
                          : isNet
                            ? 'text-sky-700 dark:text-sky-300 font-bold'
                            : 'text-amber-700 dark:text-amber-300'
                      }
                    >
                      {masked ? '•' : bit}
                    </span>
                    {isBoundary && bIdx < 7 && (
                      <span
                        className="mx-0.5 inline-block w-0.5 h-3.5 rounded-full bg-rose-500"
                        title={`/${problem.cidr}`}
                      />
                    )}
                  </span>
                );
              })}
            </span>
          );
        })}
      </div>
    );
  };

  return (
    <div className="surface-inset p-4 rounded-2xl space-y-2.5 overflow-x-auto border border-slate-200/70 dark:border-white/[0.06]">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-400 pb-2 border-b border-slate-200/80 dark:border-white/[0.06]">
        <span className="font-semibold text-slate-800 dark:text-slate-200">
          {language === 'de' ? '32-Bit Binär-Ansicht (Oktett-Trennlinie)' : '32-Bit Binary View (CIDR Split)'}
        </span>
        <span className="font-mono">
          <span className="text-sky-700 dark:text-sky-300 font-semibold">
            {language === 'de' ? `Netz (${problem.cidr} Bit)` : `Network (${problem.cidr}b)`}
          </span>
          {' · '}
          <span className="text-amber-700 dark:text-amber-300 font-semibold">
            {language === 'de' ? `Host (${32 - problem.cidr} Bit)` : `Host (${32 - problem.cidr}b)`}
          </span>
        </span>
      </div>

      <div className="space-y-1.5 min-w-[420px]">
        <div className="grid grid-cols-[120px_1fr] gap-2 items-center text-xs">
          <span className="text-slate-600 dark:text-slate-400 font-medium">
            {language === 'de' ? 'IP-Adresse:' : 'IP Address:'}
          </span>
          {renderBinaryRow(problem.ipBinary)}
        </div>
        <div className="grid grid-cols-[120px_1fr] gap-2 items-center text-xs">
          <span className="text-slate-600 dark:text-slate-400 font-medium">
            {language === 'de' ? 'Subnetzmaske:' : 'Subnet Mask:'}
          </span>
          {renderBinaryRow(problem.maskBinary)}
        </div>
        <div className="grid grid-cols-[120px_1fr] gap-2 items-center text-xs">
          <span className="text-slate-600 dark:text-slate-400 font-medium">
            {language === 'de' ? 'AND (Netz-ID):' : 'AND (Net ID):'}
          </span>
          {renderBinaryRow(problem.networkBinary, !revealNetwork)}
        </div>
      </div>
    </div>
  );
}

const CIDR_REF_ROWS = [
  { cidr: 30, mask: '255.255.255.252', block: '4', hosts: '2' },
  { cidr: 29, mask: '255.255.255.248', block: '8', hosts: '6' },
  { cidr: 28, mask: '255.255.255.240', block: '16', hosts: '14' },
  { cidr: 27, mask: '255.255.255.224', block: '32', hosts: '30' },
  { cidr: 26, mask: '255.255.255.192', block: '64', hosts: '62' },
  { cidr: 25, mask: '255.255.255.128', block: '128', hosts: '126' },
  { cidr: 24, mask: '255.255.255.0', block: '256', hosts: '254' },
  { cidr: 23, mask: '255.255.254.0', block: '2 (Okt. 3)', hosts: '510' },
  { cidr: 22, mask: '255.255.252.0', block: '4 (Okt. 3)', hosts: '1.022' },
  { cidr: 20, mask: '255.255.240.0', block: '16 (Okt. 3)', hosts: '4.094' },
  { cidr: 16, mask: '255.255.0.0', block: '256 (Okt. 3)', hosts: '65.534' },
];

export function CidrCheatSheetDrawer({
  language,
  onClose,
}: {
  language: 'de' | 'en';
  onClose: () => void;
}) {
  return (
    <div className="surface-inset rounded-2xl p-4 space-y-3 border border-slate-200/80 dark:border-white/[0.08]">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
          <BookOpen className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          <span>
            {language === 'de'
              ? 'IHK CIDR & Zweierpotenzen Spickzettel'
              : 'IHK CIDR & Powers of Two Reference'}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left font-mono text-xs tabular-nums">
          <thead>
            <tr className="text-slate-500 dark:text-slate-400 border-b border-slate-200/80 dark:border-white/[0.08]">
              <th className="py-1.5 pr-3">CIDR</th>
              <th className="py-1.5 pr-3">{language === 'de' ? 'Subnetzmaske' : 'Subnet Mask'}</th>
              <th className="py-1.5 pr-3">{language === 'de' ? 'Blockgröße' : 'Block Size'}</th>
              <th className="py-1.5">{language === 'de' ? 'Nutzbare Hosts' : 'Usable Hosts'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/60 dark:divide-white/[0.05]">
            {CIDR_REF_ROWS.map((row) => (
              <tr key={row.cidr} className="text-slate-800 dark:text-slate-200">
                <td className="py-1.5 pr-3 font-bold" style={{ color: 'var(--accent-primary)' }}>
                  /{row.cidr}
                </td>
                <td className="py-1.5 pr-3">{row.mask}</td>
                <td className="py-1.5 pr-3">{row.block}</td>
                <td className="py-1.5 font-semibold">{row.hosts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const SANDBOX_PRESETS = [
  { label: '192.168.10.142 /26', ip: '192.168.10.142', cidr: 26 },
  { label: '10.20.35.99 /22', ip: '10.20.35.99', cidr: 22 },
  { label: '172.16.48.200 /28', ip: '172.16.48.200', cidr: 28 },
  { label: '192.168.1.5 /30', ip: '192.168.1.5', cidr: 30 },
];

export function SubnetSandboxLab({ language }: { language: 'de' | 'en' }) {
  const [ipText, setIpText] = useState('192.168.10.142');
  const [cidr, setCidr] = useState(26);

  const valid = isValidIpv4(ipText);
  const effectiveIp = valid ? ipText.trim() : '192.168.10.142';
  const solved = useMemo(() => solveSubnet(effectiveIp, cidr, 2), [effectiveIp, cidr]);
  const blockInfo = useMemo(() => computeSubnetBlockInfo(effectiveIp, cidr), [effectiveIp, cidr]);

  return (
    <div className="surface-card rounded-3xl p-5 sm:p-7 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{language === 'de' ? 'Freies IP-Labor (Sandkasten)' : 'Free IP Lab (Sandbox)'}</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            {language === 'de'
              ? 'Gib eine beliebige IPv4-Adresse ein und bewege den CIDR-Regler, um Subnetz-Blöcke live zu beobachten.'
              : 'Enter any IPv4 address and slide the CIDR prefix to watch subnet blocks and host ranges update live.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SANDBOX_PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                audioEngine.playClick();
                setIpText(p.ip);
                setCidr(p.cidr);
              }}
              className="px-2.5 py-1 rounded-xl surface-inset text-[11px] font-mono text-slate-700 dark:text-slate-300 hover:border-[color:var(--accent-border)] cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Controls: IPv4 + CIDR Slider */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            {language === 'de' ? 'IPv4-Adresse' : 'IPv4 Address'}
          </label>
          <input
            type="text"
            value={ipText}
            onChange={(e) => setIpText(e.target.value)}
            placeholder="192.168.10.142"
            className={`w-full px-4 py-2.5 rounded-2xl surface-inset font-mono text-base font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500/60 ${
              !valid ? 'border-rose-500' : ''
            }`}
          />
          {!valid && (
            <div className="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {language === 'de'
                ? 'Bitte gib eine gültige IPv4 ein (4 Oktette von 0–255).'
                : 'Please enter a valid IPv4 address (4 octets 0–255).'}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>{language === 'de' ? 'CIDR-Präfix' : 'CIDR Prefix'}</span>
            <span className="font-mono text-sm font-extrabold tabular-nums" style={{ color: 'var(--accent-primary)' }}>
              /{cidr} · {solved.subnetMask}
            </span>
          </div>
          <input
            type="range"
            min={8}
            max={30}
            value={cidr}
            onChange={(e) => setCidr(Number(e.target.value))}
            className="w-full accent-[color:var(--accent-primary)] cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
            <span>/8</span>
            <span>/16</span>
            <span>/24</span>
            <span>/26</span>
            <span>/30</span>
          </div>
        </div>
      </div>

      {/* Live Block Visualizer */}
      <SubnetBlockVisualizer
        problem={solved}
        blockInfo={blockInfo}
        revealExactBounds={true}
        language={language}
      />

      {/* Live Output Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {[
          { label: language === 'de' ? 'Netzwerkadresse' : 'Network Address', value: solved.networkAddress },
          { label: language === 'de' ? 'Broadcast-Adresse' : 'Broadcast Address', value: solved.broadcastAddress },
          { label: language === 'de' ? 'Subnetzmaske' : 'Subnet Mask', value: solved.subnetMask },
          { label: language === 'de' ? 'Erster Host' : 'First Host', value: solved.firstUsableHost },
          { label: language === 'de' ? 'Letzter Host' : 'Last Host', value: solved.lastUsableHost },
          {
            label: language === 'de' ? 'Nutzbare Hosts' : 'Usable Hosts',
            value: solved.totalUsableHosts.toLocaleString(language === 'de' ? 'de-DE' : 'en-US'),
          },
        ].map((item) => (
          <div key={item.label} className="surface-inset rounded-2xl p-3.5">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">{item.label}</div>
            <div className="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 mt-1 tabular-nums">
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* Live 32-bit Binary View */}
      <SubnetBinaryBreakdown
        problem={solved}
        interestingOctetIndex={blockInfo.interestingOctetIndex}
        revealNetwork={true}
        language={language}
      />
    </div>
  );
}
