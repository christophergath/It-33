import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Database,
  Play,
  Plus,
  Shield,
  Trash2,
  XCircle,
} from 'lucide-react';
import { IHK_SQL_DB } from '../../../data/caseStudies';
import {
  executeSqlQuery,
  solveCpmGraph,
  traceFirewallPacket,
  type CpmUserNodeInput,
  type FirewallAction,
  type FirewallProto,
  type FirewallRule,
  type FirewallZone,
  type NutzwertUserInput,
  type SqlExecutionResult,
  type VlsmUserRow,
} from '../../../engine/caseStudyEngines';
import { audioEngine } from '../../../engine/audioEngine';
import type { LocalizedText } from '../../../types/core';
import type {
  ExamCpmCaseTask,
  ExamFirewallCaseTask,
  ExamNutzwertCaseTask,
  ExamSqlCaseTask,
  ExamVlsmCaseTask,
} from '../../../types/examSimulator';

/* ============================================================================
 * 1. VLSM SUBNET PLANNING TABLE RENDERER
 * ============================================================================ */

export function VlsmExamRenderer({
  task,
  rows,
  language,
  localize,
  onChange,
}: {
  task: ExamVlsmCaseTask;
  rows: Record<string, VlsmUserRow>;
  language: 'de' | 'en';
  localize: (t: LocalizedText) => string;
  onChange: (nextRows: Record<string, VlsmUserRow>) => void;
}) {
  const sortedReqs = useMemo(
    () => [...task.scenario.requirements].sort((a, b) => b.neededHosts - a.neededHosts),
    [task.scenario.requirements]
  );

  const updateCell = (reqId: string, field: keyof VlsmUserRow, value: string) => {
    const current = rows[reqId] ?? {
      networkId: '',
      prefix: '',
      firstHost: '',
      lastHost: '',
      broadcast: '',
    };
    onChange({
      ...rows,
      [reqId]: { ...current, [field]: value },
    });
  };

  return (
    <div className="space-y-4">
      <div className="surface-inset rounded-xl p-4 border border-slate-200/80 dark:border-white/[0.08] space-y-1.5">
        <div className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
          {language === 'de' ? 'Basisnetz' : 'Base Network'}:{' '}
          <span style={{ color: 'var(--accent-primary)' }}>
            {task.scenario.baseNetwork}/{task.scenario.baseCidr}
          </span>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          {localize(task.scenario.briefing)}
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-white/[0.08]">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="surface-inset border-b border-slate-200/80 dark:border-white/[0.08] font-mono text-[11px] text-slate-600 dark:text-slate-400">
              <th className="py-2.5 px-3 font-semibold">
                {language === 'de' ? 'Subnetz (Hosts)' : 'Subnet (Hosts)'}
              </th>
              <th className="py-2.5 px-2.5 font-semibold">Netz-ID</th>
              <th className="py-2.5 px-2.5 font-semibold">/CIDR</th>
              <th className="py-2.5 px-2.5 font-semibold">
                {language === 'de' ? '1. Host' : '1st Host'}
              </th>
              <th className="py-2.5 px-2.5 font-semibold">
                {language === 'de' ? 'Letzter Host' : 'Last Host'}
              </th>
              <th className="py-2.5 px-2.5 font-semibold">Broadcast</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/70 dark:divide-white/[0.06]">
            {sortedReqs.map((req) => {
              const r = rows[req.id] ?? {
                networkId: '',
                prefix: '',
                firstHost: '',
                lastHost: '',
                broadcast: '',
              };
              const inputCls =
                'w-full min-w-[108px] px-2.5 py-2 rounded-lg surface-inset border border-slate-200/90 dark:border-white/[0.1] font-mono text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[color:var(--accent-primary)] tabular-nums';

              return (
                <tr key={req.id}>
                  <td className="py-3 px-3 align-middle min-w-[150px]">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      {localize(req.name)}
                    </div>
                    <div className="font-mono text-[11px] text-slate-500 tabular-nums">
                      {req.neededHosts} Hosts
                    </div>
                  </td>
                  <td className="py-2.5 px-2">
                    <input
                      type="text"
                      value={r.networkId}
                      placeholder={task.scenario.baseNetwork}
                      onChange={(e) => updateCell(req.id, 'networkId', e.target.value)}
                      className={inputCls}
                    />
                  </td>
                  <td className="py-2.5 px-2">
                    <input
                      type="text"
                      value={r.prefix}
                      placeholder="/25"
                      onChange={(e) => updateCell(req.id, 'prefix', e.target.value)}
                      className="w-16 px-2.5 py-2 rounded-lg surface-inset border border-slate-200/90 dark:border-white/[0.1] font-mono text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[color:var(--accent-primary)] tabular-nums"
                    />
                  </td>
                  <td className="py-2.5 px-2">
                    <input
                      type="text"
                      value={r.firstHost}
                      placeholder="... .1"
                      onChange={(e) => updateCell(req.id, 'firstHost', e.target.value)}
                      className={inputCls}
                    />
                  </td>
                  <td className="py-2.5 px-2">
                    <input
                      type="text"
                      value={r.lastHost}
                      placeholder="... .126"
                      onChange={(e) => updateCell(req.id, 'lastHost', e.target.value)}
                      className={inputCls}
                    />
                  </td>
                  <td className="py-2.5 px-2">
                    <input
                      type="text"
                      value={r.broadcast}
                      placeholder="... .127"
                      onChange={(e) => updateCell(req.id, 'broadcast', e.target.value)}
                      className={inputCls}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. OFFLINE SQL QUERY CASE RENDERER (WITH LIVE TEST EXECUTION)
 * ============================================================================ */

export function SqlExamRenderer({
  task,
  sql,
  language,
  localize,
  onChange,
}: {
  task: ExamSqlCaseTask;
  sql: string;
  language: 'de' | 'en';
  localize: (t: LocalizedText) => string;
  onChange: (nextSql: string) => void;
}) {
  const [preview, setPreview] = useState<SqlExecutionResult | null>(null);

  const runPreview = () => {
    audioEngine.playClick();
    setPreview(executeSqlQuery(sql, IHK_SQL_DB));
  };

  const appendChip = (chip: string) => {
    audioEngine.playClick();
    const sep = sql.trim().length === 0 || sql.endsWith(' ') || sql.endsWith('\n') ? '' : ' ';
    onChange(`${sql}${sep}${chip}`);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
        {localize(task.sqlTask.prompt)}
      </p>

      {/* Compact Schema Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {Object.entries(IHK_SQL_DB).map(([tableName, tableRows]) => {
          const cols = tableRows[0] ? Object.keys(tableRows[0]) : [];
          return (
            <div
              key={tableName}
              className="surface-inset rounded-xl p-3 border border-slate-200/80 dark:border-white/[0.06] space-y-1"
            >
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-900 dark:text-slate-100">
                <Database className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                <span>{tableName}</span>
                <span className="text-slate-400 font-normal">({tableRows.length})</span>
              </div>
              <div className="font-mono text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                {cols.join(', ')}
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick SQL Clause Chips */}
      <div className="flex flex-wrap gap-1.5">
        {task.sqlTask.chips.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => appendChip(chip)}
            className="px-2.5 py-1.5 rounded-lg surface-inset border border-slate-200/90 dark:border-white/[0.1] font-mono text-[11px] text-slate-700 dark:text-slate-300 hover:border-[color:var(--accent-primary)] transition-colors cursor-pointer"
          >
            + {chip}
          </button>
        ))}
      </div>

      {/* SQL Editor */}
      <textarea
        rows={5}
        value={sql}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
        placeholder={task.sqlTask.starterSql}
        aria-label="SQL Editor"
        className="w-full p-4 rounded-xl surface-inset border border-slate-200/90 dark:border-white/[0.12] font-mono text-xs sm:text-sm text-slate-900 dark:text-slate-100 leading-relaxed focus:outline-none focus:border-[color:var(--accent-primary)]"
      />

      <div className="flex items-center justify-between gap-3">
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {language === 'de'
            ? 'Tipp: Teste deine Abfrage live gegen die lokale Prüfungsdatenbank.'
            : 'Tip: Test your query live against the local exam database.'}
        </span>
        <button
          type="button"
          onClick={runPreview}
          className="btn-secondary px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Play className="w-3.5 h-3.5" />
          <span>{language === 'de' ? 'Abfrage testen' : 'Test query'}</span>
        </button>
      </div>

      {preview && (
        <div className="surface-inset rounded-xl p-3.5 border border-slate-200/80 dark:border-white/[0.08] space-y-2">
          {!preview.ok ? (
            <div className="text-xs font-mono text-rose-600 dark:text-rose-400">
              {preview.error ? localize(preview.error) : 'SQL Error'}
            </div>
          ) : (
            <>
              <div className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                {preview.rows.length} {language === 'de' ? 'Zeile(n) zurückgegeben' : 'row(s) returned'}
              </div>
              {preview.rows.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-white/[0.08] text-slate-500">
                        {preview.columns.map((c) => (
                          <th key={c} className="py-1.5 pr-4">
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/60 dark:divide-white/[0.05]">
                      {preview.rows.map((r, idx) => (
                        <tr key={idx}>
                          {preview.columns.map((c) => (
                            <td key={c} className="py-1.5 pr-4 text-slate-800 dark:text-slate-200">
                              {String(r[c] ?? 'NULL')}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 3. CPM NETZPLAN CASE RENDERER
 * ============================================================================ */

export function CpmExamRenderer({
  task,
  inputs,
  criticalPathIds,
  language,
  localize,
  onChange,
}: {
  task: ExamCpmCaseTask;
  inputs: Record<string, CpmUserNodeInput>;
  criticalPathIds: string[];
  language: 'de' | 'en';
  localize: (t: LocalizedText) => string;
  onChange: (nextInputs: Record<string, CpmUserNodeInput>, nextCrit: string[]) => void;
}) {
  const solvedRef = useMemo(() => {
    const { solved } = solveCpmGraph(task.scenario.nodes);
    return new Map(solved.map((s) => [s.id, s]));
  }, [task.scenario.nodes]);

  const updateField = (nodeId: string, field: keyof CpmUserNodeInput, val: string) => {
    const cur = inputs[nodeId] ?? { faz: '', fez: '', saz: '', sez: '', gp: '', fp: '' };
    onChange({ ...inputs, [nodeId]: { ...cur, [field]: val } }, criticalPathIds);
  };

  const toggleCritical = (nodeId: string) => {
    audioEngine.playClick();
    const next = criticalPathIds.includes(nodeId)
      ? criticalPathIds.filter((id) => id !== nodeId)
      : [...criticalPathIds, nodeId];
    onChange(inputs, next);
  };

  return (
    <div className="space-y-5">
      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        {localize(task.scenario.briefing)}{' '}
        <span className="font-mono text-xs text-slate-500">
          ({language === 'de' ? 'Einheit' : 'Unit'}: {localize(task.scenario.unitLabel)})
        </span>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {task.scenario.nodes.map((node) => {
          const isEditable = task.editableNodeIds.includes(node.id);
          const solved = solvedRef.get(node.id)!;
          const inp = inputs[node.id] ?? { faz: '', fez: '', saz: '', sez: '', gp: '', fp: '' };
          const fields: Array<{ key: keyof CpmUserNodeInput; label: string; solvedVal: number }> = [
            { key: 'faz', label: 'FAZ', solvedVal: solved.faz },
            { key: 'fez', label: 'FEZ', solvedVal: solved.fez },
            { key: 'saz', label: 'SAZ', solvedVal: solved.saz },
            { key: 'sez', label: 'SEZ', solvedVal: solved.sez },
            { key: 'gp', label: 'GP', solvedVal: solved.gp },
            { key: 'fp', label: 'FP', solvedVal: solved.fp },
          ];

          return (
            <div
              key={node.id}
              className="surface-inset rounded-xl p-4 border border-slate-200/80 dark:border-white/[0.08] space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  <span className="font-mono mr-1.5" style={{ color: 'var(--accent-primary)' }}>
                    [{node.id}]
                  </span>
                  {localize(node.label)}
                </div>
                <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                  D: {node.duration} · {language === 'de' ? 'Vorg.' : 'Pred.'}:{' '}
                  {node.predecessors.length > 0 ? node.predecessors.join(', ') : '—'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {fields.map((f) => (
                  <label key={f.key} className="space-y-1">
                    <span className="block font-mono text-[10px] text-slate-500 dark:text-slate-400">
                      {f.label}
                    </span>
                    {isEditable ? (
                      <input
                        type="text"
                        inputMode="numeric"
                        value={inp[f.key]}
                        onChange={(e) => updateField(node.id, f.key, e.target.value)}
                        placeholder="—"
                        className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-white/[0.12] font-mono text-xs text-slate-900 dark:text-slate-100 tabular-nums focus:outline-none focus:border-[color:var(--accent-primary)]"
                      />
                    ) : (
                      <div className="px-2.5 py-1.5 rounded-lg bg-slate-200/60 dark:bg-white/[0.04] font-mono text-xs font-semibold text-slate-600 dark:text-slate-400 tabular-nums">
                        {f.solvedVal}
                      </div>
                    )}
                  </label>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Critical Path Selector */}
      <div className="surface-inset rounded-xl p-4 border border-slate-200/80 dark:border-white/[0.08] space-y-2.5">
        <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
          {language === 'de'
            ? 'Kritischen Pfad markieren (alle Vorgänge mit GP = 0):'
            : 'Select Critical Path (all tasks with GP = 0):'}
        </div>
        <div className="flex flex-wrap gap-2">
          {task.scenario.nodes.map((node) => {
            const active = criticalPathIds.includes(node.id);
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => toggleCritical(node.id)}
                className={`px-3.5 py-2 rounded-lg font-mono text-xs font-bold border transition-colors cursor-pointer ${
                  active
                    ? 'btn-accent border-transparent'
                    : 'bg-white dark:bg-slate-900/60 border-slate-200 dark:border-white/[0.12] text-slate-700 dark:text-slate-300 hover:border-slate-300'
                }`}
              >
                {node.id} · {localize(node.label)}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. FIREWALL ACL FIRST-MATCH CASE RENDERER
 * ============================================================================ */

const FW_ZONES: FirewallZone[] = ['INTERNET', 'DMZ', 'LAN', 'MGMT', 'ANY'];
const FW_PROTOS: FirewallProto[] = ['TCP', 'UDP', 'ICMP', 'ANY'];
const FW_ACTIONS: FirewallAction[] = ['ALLOW', 'DENY'];

export function FirewallExamRenderer({
  task,
  rules,
  language,
  localize,
  onChange,
}: {
  task: ExamFirewallCaseTask;
  rules: FirewallRule[];
  language: 'de' | 'en';
  localize: (t: LocalizedText) => string;
  onChange: (nextRules: FirewallRule[]) => void;
}) {
  const [tested, setTested] = useState(false);

  const addRule = () => {
    audioEngine.playClick();
    onChange([
      ...rules,
      {
        id: `r_${Date.now().toString(36)}_${rules.length}`,
        src: 'INTERNET',
        dst: 'DMZ',
        proto: 'TCP',
        port: '443',
        action: 'ALLOW',
      },
    ]);
  };

  const updateRule = (idx: number, patch: Partial<FirewallRule>) => {
    onChange(rules.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  };

  const removeRule = (idx: number) => {
    audioEngine.playClick();
    onChange(rules.filter((_, i) => i !== idx));
  };

  const moveRule = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= rules.length) return;
    audioEngine.playClick();
    const copy = [...rules];
    const tmp = copy[idx];
    copy[idx] = copy[target];
    copy[target] = tmp;
    onChange(copy);
  };

  return (
    <div className="space-y-4">
      <div className="surface-inset rounded-xl p-4 border border-slate-200/80 dark:border-white/[0.08] space-y-2">
        <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
          {language === 'de' ? 'Sicherheitsanforderungen:' : 'Security Requirements:'}
        </div>
        <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc pl-4">
          {task.scenario.requirementsList.map((req, idx) => (
            <li key={idx}>{localize(req)}</li>
          ))}
        </ul>
      </div>

      {/* Rules Builder */}
      <div className="space-y-2">
        {rules.map((rule, idx) => {
          const selectCls =
            'px-2.5 py-2 rounded-lg bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/[0.12] font-mono text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[color:var(--accent-primary)]';
          return (
            <div
              key={rule.id}
              className="surface-inset rounded-xl p-3 border border-slate-200/80 dark:border-white/[0.08] flex flex-wrap items-center gap-2"
            >
              <span className="font-mono text-xs font-bold text-slate-400 w-6 tabular-nums">
                #{idx + 1}
              </span>
              <select
                value={rule.src}
                aria-label="Source zone"
                onChange={(e) => updateRule(idx, { src: e.target.value as FirewallZone })}
                className={selectCls}
              >
                {FW_ZONES.map((z) => (
                  <option key={z} value={z}>
                    {z}
                  </option>
                ))}
              </select>
              <span className="text-slate-400 font-mono text-xs">→</span>
              <select
                value={rule.dst}
                aria-label="Destination zone"
                onChange={(e) => updateRule(idx, { dst: e.target.value as FirewallZone })}
                className={selectCls}
              >
                {FW_ZONES.map((z) => (
                  <option key={z} value={z}>
                    {z}
                  </option>
                ))}
              </select>
              <select
                value={rule.proto}
                aria-label="Protocol"
                onChange={(e) => updateRule(idx, { proto: e.target.value as FirewallProto })}
                className={selectCls}
              >
                {FW_PROTOS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={rule.port}
                aria-label="Port"
                placeholder="443 / ANY"
                onChange={(e) => updateRule(idx, { port: e.target.value })}
                className="w-20 px-2.5 py-2 rounded-lg bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/[0.12] font-mono text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[color:var(--accent-primary)]"
              />
              <select
                value={rule.action}
                aria-label="Action"
                onChange={(e) => updateRule(idx, { action: e.target.value as FirewallAction })}
                className={`${selectCls} font-bold ${
                  rule.action === 'ALLOW'
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-rose-700 dark:text-rose-300'
                }`}
              >
                {FW_ACTIONS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
              <div className="ml-auto flex items-center gap-1">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveRule(idx, -1)}
                  aria-label="Move rule up"
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === rules.length - 1}
                  onClick={() => moveRule(idx, 1)}
                  aria-label="Move rule down"
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => removeRule(idx)}
                  aria-label="Delete rule"
                  className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}

        {/* Implicit Deny Anchor */}
        <div className="px-3.5 py-2.5 rounded-xl border border-dashed border-slate-300 dark:border-white/[0.14] flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-2">
            <Shield className="w-3.5 h-3.5" />
            <span>Implicit Final Rule: ANY → ANY (ANY)</span>
          </span>
          <span className="font-bold text-rose-600 dark:text-rose-400">DENY</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={addRule}
          className="btn-secondary px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{language === 'de' ? 'Regel hinzufügen' : 'Add rule'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            setTested(true);
          }}
          className="btn-secondary px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Play className="w-3.5 h-3.5" />
          <span>{language === 'de' ? '6 Testpakete prüfen' : 'Simulate 6 test packets'}</span>
        </button>
      </div>

      {tested && (
        <div className="surface-inset rounded-xl p-3.5 border border-slate-200/80 dark:border-white/[0.08] space-y-2">
          <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {language === 'de' ? 'Live-Paket-Trace (First-Match)' : 'Live Packet Trace (First-Match)'}
          </div>
          <div className="divide-y divide-slate-200/70 dark:divide-white/[0.06]">
            {task.scenario.testPackets.map((pkt) => {
              const res = traceFirewallPacket(rules, pkt);
              const ok = res.action === pkt.expectedAction;
              return (
                <div
                  key={pkt.id}
                  className="py-2 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-medium text-slate-800 dark:text-slate-200 truncate">
                      {localize(pkt.label)}
                    </div>
                    <div className="font-mono text-[11px] text-slate-500">
                      {pkt.src} → {pkt.dst} ({pkt.proto}/{pkt.port})
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 font-mono text-xs font-bold shrink-0 ${
                      ok
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {ok ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5" />
                    )}
                    <span>{res.action}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 5. NUTZWERTANALYSE / ANGEBOTSVERGLEICH CASE RENDERER (IHK AP1 CLASSIC)
 * ============================================================================ */

export function NutzwertExamRenderer({
  task,
  input,
  language,
  localize,
  onChange,
}: {
  task: ExamNutzwertCaseTask;
  input: NutzwertUserInput;
  language: 'de' | 'en';
  localize: (t: LocalizedText) => string;
  onChange: (nextInput: NutzwertUserInput) => void;
}) {
  const weightSum = useMemo(
    () => task.scenario.criteria.reduce((sum, c) => sum + c.weightPercent, 0),
    [task.scenario.criteria]
  );

  const updateRowCell = (criterionId: string, field: 'weightedA' | 'weightedB', value: string) => {
    const cur = input.rows[criterionId] ?? { weightedA: '', weightedB: '' };
    onChange({
      ...input,
      rows: {
        ...input.rows,
        [criterionId]: { ...cur, [field]: value },
      },
    });
  };

  const selectWinner = (winner: 'A' | 'B') => {
    audioEngine.playClick();
    onChange({ ...input, selectedWinner: winner });
  };

  const cellInputCls =
    'w-20 sm:w-24 px-2.5 py-2 rounded-lg bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/[0.12] font-mono text-xs font-semibold text-slate-900 dark:text-slate-100 text-right tabular-nums focus:outline-none focus:border-[color:var(--accent-primary)]';

  return (
    <div className="space-y-5">
      {/* Scenario Briefing & Formula */}
      <div className="surface-inset rounded-xl p-4 border border-slate-200/80 dark:border-white/[0.08] space-y-2">
        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {localize(task.scenario.briefing)}
        </p>
        <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
          {language === 'de'
            ? `Formel: Teilnutzwert = Gewicht (%) × Punkte ÷ 100 · Bewertungsskala: 1–10 Punkte · Gewichtungssumme: ${weightSum} %`
            : `Formula: Weighted Score = Weight (%) × Points ÷ 100 · Scale: 1–10 points · Weight Sum: ${weightSum}%`}
        </div>
      </div>

      {/* Vendor Comparison Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="surface-inset rounded-xl p-3.5 border border-slate-200/80 dark:border-white/[0.08] space-y-0.5">
          <div className="font-mono text-[11px] font-bold" style={{ color: 'var(--accent-primary)' }}>
            {language === 'de' ? 'Angebot A' : 'Vendor A'}
          </div>
          <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {task.scenario.vendorA}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400">
            {localize(task.scenario.vendorASubtitle)}
          </div>
        </div>
        <div className="surface-inset rounded-xl p-3.5 border border-slate-200/80 dark:border-white/[0.08] space-y-0.5">
          <div className="font-mono text-[11px] font-bold text-slate-500 dark:text-slate-400">
            {language === 'de' ? 'Angebot B' : 'Vendor B'}
          </div>
          <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {task.scenario.vendorB}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400">
            {localize(task.scenario.vendorBSubtitle)}
          </div>
        </div>
      </div>

      {/* Scoring Matrix Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-white/[0.08]">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="surface-inset border-b border-slate-200/80 dark:border-white/[0.08] font-mono text-[11px] text-slate-600 dark:text-slate-400">
              <th className="py-2.5 px-3 font-semibold">
                {language === 'de' ? 'Bewertungskriterium' : 'Criterion'}
              </th>
              <th className="py-2.5 px-2.5 font-semibold text-right">
                {language === 'de' ? 'Gewicht' : 'Weight'}
              </th>
              <th className="py-2.5 px-2.5 font-semibold text-right">
                {language === 'de' ? 'Pkt. A' : 'Pts A'}
              </th>
              <th className="py-2.5 px-2.5 font-semibold text-right">
                {language === 'de' ? 'Teilnutzwert A' : 'Weighted A'}
              </th>
              <th className="py-2.5 px-2.5 font-semibold text-right">
                {language === 'de' ? 'Pkt. B' : 'Pts B'}
              </th>
              <th className="py-2.5 px-2.5 font-semibold text-right">
                {language === 'de' ? 'Teilnutzwert B' : 'Weighted B'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/70 dark:divide-white/[0.06]">
            {task.scenario.criteria.map((c) => {
              const rowVal = input.rows[c.id] ?? { weightedA: '', weightedB: '' };
              return (
                <tr key={c.id}>
                  <td className="py-3 px-3 font-medium text-slate-900 dark:text-slate-100 min-w-[180px]">
                    {localize(c.label)}
                  </td>
                  <td className="py-3 px-2.5 font-mono font-bold text-right text-slate-700 dark:text-slate-300 tabular-nums">
                    {c.weightPercent} %
                  </td>
                  <td className="py-3 px-2.5 font-mono text-right text-slate-600 dark:text-slate-400 tabular-nums">
                    {c.scoreA}
                  </td>
                  <td className="py-2.5 px-2.5 text-right">
                    <input
                      type="text"
                      inputMode="decimal"
                      aria-label={`${localize(c.label)} ${task.scenario.vendorA}`}
                      value={rowVal.weightedA}
                      placeholder="z. B. 2,8"
                      onChange={(e) => updateRowCell(c.id, 'weightedA', e.target.value)}
                      className={cellInputCls}
                    />
                  </td>
                  <td className="py-3 px-2.5 font-mono text-right text-slate-600 dark:text-slate-400 tabular-nums">
                    {c.scoreB}
                  </td>
                  <td className="py-2.5 px-2.5 text-right">
                    <input
                      type="text"
                      inputMode="decimal"
                      aria-label={`${localize(c.label)} ${task.scenario.vendorB}`}
                      value={rowVal.weightedB}
                      placeholder="z. B. 3,6"
                      onChange={(e) => updateRowCell(c.id, 'weightedB', e.target.value)}
                      className={cellInputCls}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="surface-inset border-t-2 border-slate-300/90 dark:border-white/[0.12]">
              <td className="py-3 px-3 font-bold text-slate-900 dark:text-slate-100">
                {language === 'de' ? 'Gesamtnutzwert (Summe)' : 'Total Weighted Score'}
              </td>
              <td className="py-3 px-2.5 font-mono font-bold text-right text-slate-700 dark:text-slate-300 tabular-nums">
                {weightSum} %
              </td>
              <td className="py-3 px-2.5 text-right font-mono text-slate-400">—</td>
              <td className="py-2.5 px-2.5 text-right">
                <input
                  type="text"
                  inputMode="decimal"
                  aria-label={`${language === 'de' ? 'Gesamtnutzwert' : 'Total'} ${task.scenario.vendorA}`}
                  value={input.totalA}
                  placeholder={language === 'de' ? 'Summe A' : 'Total A'}
                  onChange={(e) => onChange({ ...input, totalA: e.target.value })}
                  className={cellInputCls}
                />
              </td>
              <td className="py-3 px-2.5 text-right font-mono text-slate-400">—</td>
              <td className="py-2.5 px-2.5 text-right">
                <input
                  type="text"
                  inputMode="decimal"
                  aria-label={`${language === 'de' ? 'Gesamtnutzwert' : 'Total'} ${task.scenario.vendorB}`}
                  value={input.totalB}
                  placeholder={language === 'de' ? 'Summe B' : 'Total B'}
                  onChange={(e) => onChange({ ...input, totalB: e.target.value })}
                  className={cellInputCls}
                />
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Award Decision Selector */}
      <div className="surface-inset rounded-xl p-4 border border-slate-200/80 dark:border-white/[0.08] space-y-2.5">
        <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
          {language === 'de'
            ? 'Vergabeentscheidung: Welcher Anbieter erhält auf Basis der Nutzwertanalyse den Zuschlag?'
            : 'Award Decision: Which vendor wins based on the weighted scoring analysis?'}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {(
            [
              { id: 'A' as const, label: task.scenario.vendorA, sub: task.scenario.vendorASubtitle },
              { id: 'B' as const, label: task.scenario.vendorB, sub: task.scenario.vendorBSubtitle },
            ]
          ).map((opt) => {
            const active = input.selectedWinner === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => selectWinner(opt.id)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-[color:var(--accent-soft)] border-[color:var(--accent-border)] text-slate-900 dark:text-slate-50'
                    : 'bg-white dark:bg-slate-900/60 border-slate-200 dark:border-white/[0.12] text-slate-700 dark:text-slate-300 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold">
                    {language === 'de' ? `Angebot ${opt.id}` : `Vendor ${opt.id}`}: {opt.label}
                  </span>
                  {active && (
                    <CheckCircle2
                      className="w-4 h-4 shrink-0"
                      style={{ color: 'var(--accent-primary)' }}
                    />
                  )}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {localize(opt.sub)}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
