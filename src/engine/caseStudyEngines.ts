import type { LocalizedText, ProjectPlanDraft } from '../types/core';

/* ============================================================================
 * 1. CPM NETZPLAN ENGINE (FAZ, FEZ, SAZ, SEZ, GP, FP, Critical Path)
 * ============================================================================ */

export interface CpmNodeSpec {
  id: string;
  label: LocalizedText;
  duration: number;
  predecessors: string[];
  col: number;
  row: number;
}

export interface CpmSolvedNode extends CpmNodeSpec {
  faz: number;
  fez: number;
  saz: number;
  sez: number;
  gp: number;
  fp: number;
  isCritical: boolean;
}

export interface CpmUserNodeInput {
  faz: string;
  fez: string;
  saz: string;
  sez: string;
  gp: string;
  fp: string;
}

export interface CpmGradeResult {
  points: number;
  maxPoints: number;
  projectDuration: number;
  criticalPath: string[];
  solvedMap: Record<string, CpmSolvedNode>;
  fieldChecks: Record<string, Record<keyof CpmUserNodeInput, boolean>>;
  criticalPathCorrect: boolean;
  feedback: LocalizedText[];
}

export function solveCpmGraph(nodes: CpmNodeSpec[]): {
  solved: CpmSolvedNode[];
  projectDuration: number;
  criticalPath: string[];
} {
  const byId = new Map<string, CpmNodeSpec>(nodes.map((n) => [n.id, n]));
  const successors = new Map<string, string[]>();
  for (const n of nodes) successors.set(n.id, []);
  for (const n of nodes) {
    for (const p of n.predecessors) {
      successors.get(p)?.push(n.id);
    }
  }

  // Topological order (Kahn's algorithm)
  const inDegree = new Map<string, number>();
  for (const n of nodes) inDegree.set(n.id, n.predecessors.length);
  const queue = nodes.filter((n) => n.predecessors.length === 0).map((n) => n.id);
  const topo: string[] = [];
  while (queue.length > 0) {
    const id = queue.shift()!;
    topo.push(id);
    for (const succ of successors.get(id) ?? []) {
      const nextDeg = (inDegree.get(succ) ?? 1) - 1;
      inDegree.set(succ, nextDeg);
      if (nextDeg === 0) queue.push(succ);
    }
  }

  // Forward pass
  const faz = new Map<string, number>();
  const fez = new Map<string, number>();
  for (const id of topo) {
    const node = byId.get(id)!;
    const earliestStart =
      node.predecessors.length === 0
        ? 0
        : Math.max(...node.predecessors.map((p) => fez.get(p) ?? 0));
    faz.set(id, earliestStart);
    fez.set(id, earliestStart + node.duration);
  }

  const projectDuration = Math.max(...nodes.map((n) => fez.get(n.id) ?? 0), 0);

  // Backward pass
  const saz = new Map<string, number>();
  const sez = new Map<string, number>();
  for (let i = topo.length - 1; i >= 0; i--) {
    const id = topo[i];
    const node = byId.get(id)!;
    const succs = successors.get(id) ?? [];
    const latestFinish =
      succs.length === 0 ? projectDuration : Math.min(...succs.map((s) => saz.get(s) ?? projectDuration));
    sez.set(id, latestFinish);
    saz.set(id, latestFinish - node.duration);
  }

  const solved: CpmSolvedNode[] = nodes.map((node) => {
    const nFaz = faz.get(node.id) ?? 0;
    const nFez = fez.get(node.id) ?? node.duration;
    const nSaz = saz.get(node.id) ?? 0;
    const nSez = sez.get(node.id) ?? projectDuration;
    const nGp = nSaz - nFaz;
    const succs = successors.get(node.id) ?? [];
    const nFp =
      succs.length === 0
        ? projectDuration - nFez
        : Math.min(...succs.map((s) => faz.get(s) ?? nFez)) - nFez;
    return {
      ...node,
      faz: nFaz,
      fez: nFez,
      saz: nSaz,
      sez: nSez,
      gp: nGp,
      fp: nFp,
      isCritical: nGp === 0,
    };
  });

  const criticalPath = topo.filter((id) => (saz.get(id) ?? 0) - (faz.get(id) ?? 0) === 0);
  return { solved, projectDuration, criticalPath };
}

export function gradeCpmSubmission(
  nodes: CpmNodeSpec[],
  inputs: Record<string, CpmUserNodeInput>,
  selectedCriticalIds: string[],
  editableNodeIds?: string[]
): CpmGradeResult {
  const { solved, projectDuration, criticalPath } = solveCpmGraph(nodes);
  const solvedMap: Record<string, CpmSolvedNode> = {};
  for (const s of solved) solvedMap[s.id] = s;

  const targetIds = editableNodeIds ?? nodes.map((n) => n.id);
  const fieldChecks: Record<string, Record<keyof CpmUserNodeInput, boolean>> = {};
  let forwardErrors = 0;
  let backwardErrors = 0;
  let floatErrors = 0;
  let points = 0;
  let maxPoints = 0;

  for (const node of solved) {
    const isEditable = targetIds.includes(node.id);
    const inp = inputs[node.id] ?? { faz: '', fez: '', saz: '', sez: '', gp: '', fp: '' };
    const checkNum = (raw: string, expected: number) => {
      const cleaned = raw.trim();
      if (cleaned === '') return false;
      const parsed = Number(cleaned);
      return Number.isFinite(parsed) && parsed === expected;
    };

    const checks: Record<keyof CpmUserNodeInput, boolean> = {
      faz: isEditable ? checkNum(inp.faz, node.faz) : true,
      fez: isEditable ? checkNum(inp.fez, node.fez) : true,
      saz: isEditable ? checkNum(inp.saz, node.saz) : true,
      sez: isEditable ? checkNum(inp.sez, node.sez) : true,
      gp: isEditable ? checkNum(inp.gp, node.gp) : true,
      fp: isEditable ? checkNum(inp.fp, node.fp) : true,
    };
    fieldChecks[node.id] = checks;

    if (isEditable) {
      // 3 structured partial-credit milestones per editable node: Forward (1), Backward (1), Floats (1)
      maxPoints += 3;
      if (checks.faz && checks.fez) points += 1;
      else forwardErrors += 1;

      if (checks.saz && checks.sez) points += 1;
      else backwardErrors += 1;

      if (checks.gp && checks.fp) points += 1;
      else floatErrors += 1;
    }
  }

  // Critical path worth 2 IHK points
  maxPoints += 2;
  const expectedSet = [...criticalPath].sort().join(',');
  const actualSet = [...new Set(selectedCriticalIds)].sort().join(',');
  const criticalPathCorrect = expectedSet === actualSet;
  if (criticalPathCorrect) points += 2;

  const feedback: LocalizedText[] = [];
  if (forwardErrors > 0) {
    feedback.push({
      de: `Vorwärtsrechnung prüfen (${forwardErrors} Vorgang/Vorgänge): Bei mehreren Vorgängern immer das MAXIMUM der FEZ als FAZ übernehmen.`,
      en: `Check forward pass (${forwardErrors} task(s)): With multiple predecessors, always take the MAX of predecessor FEZ as FAZ.`,
    });
  }
  if (backwardErrors > 0) {
    feedback.push({
      de: `Rückwärtsrechnung prüfen (${backwardErrors} Vorgang/Vorgänge): Bei mehreren Nachfolgern immer das MINIMUM der SAZ als SEZ wählen.`,
      en: `Check backward pass (${backwardErrors} task(s)): With multiple successors, always take the MIN of successor SAZ as SEZ.`,
    });
  }
  if (floatErrors > 0) {
    feedback.push({
      de: `Pufferzeiten prüfen (${floatErrors} Vorgang/Vorgänge): GP = SAZ − FAZ und FP = min(FAZ_Nachfolger) − FEZ.`,
      en: `Check floats (${floatErrors} task(s)): Total float GP = SAZ − FAZ and free float FP = min(next FAZ) − FEZ.`,
    });
  }
  if (!criticalPathCorrect) {
    feedback.push({
      de: `Kritischer Pfad: Alle Vorgänge mit Gesamtpuffer GP = 0 markieren (${criticalPath.join(' → ')}).`,
      en: `Critical Path: Mark every task with Total Float GP = 0 (${criticalPath.join(' → ')}).`,
    });
  }
  if (feedback.length === 0) {
    feedback.push({
      de: `Perfekt! Alle Netzplan-Werte und der kritische Pfad (${criticalPath.join(' → ')}, Dauer ${projectDuration}) stimmen zu 100 %.`,
      en: `Spot on! Every CPM value and the critical path (${criticalPath.join(' → ')}, duration ${projectDuration}) are 100% accurate.`,
    });
  }

  return {
    points,
    maxPoints,
    projectDuration,
    criticalPath,
    solvedMap,
    fieldChecks,
    criticalPathCorrect,
    feedback,
  };
}

/* ============================================================================
 * 2. VLSM & IPv6 RFC-5952 ENGINE
 * ============================================================================ */

export interface VlsmRequirement {
  id: string;
  name: LocalizedText;
  neededHosts: number;
}

export interface VlsmSolvedSubnet {
  id: string;
  name: LocalizedText;
  neededHosts: number;
  prefix: number;
  subnetMask: string;
  networkId: string;
  firstHost: string;
  lastHost: string;
  broadcast: string;
  usableHosts: number;
}

export interface VlsmUserRow {
  networkId: string;
  prefix: string;
  firstHost: string;
  lastHost: string;
  broadcast: string;
}

function ipToUint32(ip: string): number {
  const parts = ip.trim().split('.').map(Number);
  if (parts.length !== 4 || parts.some((p) => !Number.isInteger(p) || p < 0 || p > 255)) {
    return 0;
  }
  return (((parts[0] << 24) >>> 0) + ((parts[1] << 16) >>> 0) + ((parts[2] << 8) >>> 0) + parts[3]) >>> 0;
}

function uint32ToIp(num: number): string {
  return [
    (num >>> 24) & 255,
    (num >>> 16) & 255,
    (num >>> 8) & 255,
    num & 255,
  ].join('.');
}

function prefixToMask(prefix: number): string {
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  return uint32ToIp(mask);
}

export function solveVlsmPlan(
  baseNetwork: string,
  requirements: VlsmRequirement[]
): VlsmSolvedSubnet[] {
  // Official IHK rule: sort descending by host count!
  const sorted = [...requirements].sort((a, b) => b.neededHosts - a.neededHosts);
  let cursor = ipToUint32(baseNetwork);

  return sorted.map((req) => {
    let hostBits = 2;
    while (Math.pow(2, hostBits) - 2 < req.neededHosts) {
      hostBits += 1;
    }
    const prefix = 32 - hostBits;
    const blockSize = Math.pow(2, hostBits);
    // Align cursor to block boundary if needed
    if (cursor % blockSize !== 0) {
      cursor = Math.ceil(cursor / blockSize) * blockSize;
    }
    const netInt = cursor >>> 0;
    const bcInt = (netInt + blockSize - 1) >>> 0;
    cursor = (bcInt + 1) >>> 0;

    return {
      id: req.id,
      name: req.name,
      neededHosts: req.neededHosts,
      prefix,
      subnetMask: prefixToMask(prefix),
      networkId: uint32ToIp(netInt),
      firstHost: uint32ToIp((netInt + 1) >>> 0),
      lastHost: uint32ToIp((bcInt - 1) >>> 0),
      broadcast: uint32ToIp(bcInt),
      usableHosts: blockSize - 2,
    };
  });
}

export function gradeVlsmSubmission(
  solved: VlsmSolvedSubnet[],
  inputs: Record<string, VlsmUserRow>
): {
  points: number;
  maxPoints: number;
  rowChecks: Record<string, Record<keyof VlsmUserRow, boolean>>;
} {
  let points = 0;
  let maxPoints = 0;
  const rowChecks: Record<string, Record<keyof VlsmUserRow, boolean>> = {};

  const normPrefix = (raw: string) => raw.trim().replace(/^\//, '');

  for (const row of solved) {
    const inp = inputs[row.id] ?? {
      networkId: '',
      prefix: '',
      firstHost: '',
      lastHost: '',
      broadcast: '',
    };
    const checks: Record<keyof VlsmUserRow, boolean> = {
      networkId: inp.networkId.trim() === row.networkId,
      prefix: normPrefix(inp.prefix) === String(row.prefix),
      firstHost: inp.firstHost.trim() === row.firstHost,
      lastHost: inp.lastHost.trim() === row.lastHost,
      broadcast: inp.broadcast.trim() === row.broadcast,
    };
    rowChecks[row.id] = checks;
    maxPoints += 5;
    points += Object.values(checks).filter(Boolean).length;
  }

  return { points, maxPoints, rowChecks };
}

export function expandIpv6(address: string): string | null {
  const clean = address.trim().toLowerCase().split('/')[0];
  if (!clean) return null;
  const doubleColonParts = clean.split('::');
  if (doubleColonParts.length > 2) return null;

  let groups: string[];
  if (doubleColonParts.length === 2) {
    const left = doubleColonParts[0] ? doubleColonParts[0].split(':') : [];
    const right = doubleColonParts[1] ? doubleColonParts[1].split(':') : [];
    const missing = 8 - (left.length + right.length);
    if (missing < 1) return null;
    groups = [...left, ...Array(missing).fill('0'), ...right];
  } else {
    groups = clean.split(':');
  }

  if (groups.length !== 8) return null;
  const padded: string[] = [];
  for (const g of groups) {
    if (!/^[0-9a-f]{1,4}$/.test(g)) return null;
    padded.push(g.padStart(4, '0'));
  }
  return padded.join(':');
}

export function compressIpv6(address: string): string | null {
  const expanded = expandIpv6(address);
  if (!expanded) return null;
  const groups = expanded.split(':').map((g) => g.replace(/^0+/, '') || '0');

  // RFC 5952: Find longest run of >= 2 consecutive '0' groups (leftmost wins ties)
  let bestStart = -1;
  let bestLen = 0;
  let curStart = -1;
  let curLen = 0;
  for (let i = 0; i < groups.length; i++) {
    if (groups[i] === '0') {
      if (curStart === -1) curStart = i;
      curLen += 1;
      if (curLen > bestLen) {
        bestLen = curLen;
        bestStart = curStart;
      }
    } else {
      curStart = -1;
      curLen = 0;
    }
  }

  if (bestLen >= 2 && bestStart !== -1) {
    const left = groups.slice(0, bestStart).join(':');
    const right = groups.slice(bestStart + bestLen).join(':');
    return `${left}::${right}`;
  }
  return groups.join(':');
}

/* ============================================================================
 * 3. OFFLINE IN-BROWSER SQL PARSER & EVALUATOR (ZERO AI / ZERO WASM)
 * ============================================================================ */

export type SqlRow = Record<string, string | number | null>;
export type SqlDatabase = Record<string, SqlRow[]>;

export interface SqlExecutionResult {
  ok: boolean;
  error?: LocalizedText;
  columns: string[];
  rows: SqlRow[];
}

export interface SqlGradeResult {
  points: number;
  maxPoints: number;
  execution: SqlExecutionResult;
  expected: SqlExecutionResult;
  exactMatch: boolean;
  clauseBreakdown: { label: LocalizedText; earned: number; max: number; ok: boolean }[];
  hints: LocalizedText[];
}

function getColumnValue(row: SqlRow, key: string): string | number | null {
  if (key in row) return row[key];
  const lower = key.toLowerCase();
  for (const k of Object.keys(row)) {
    if (k.toLowerCase() === lower) return row[k];
  }
  // Match unqualified suffix e.g. 'name' -> 'kunden.name'
  const dotSuffix = `.${lower}`;
  for (const k of Object.keys(row)) {
    if (k.toLowerCase().endsWith(dotSuffix)) return row[k];
  }
  return null;
}

function parseSqlLiteral(raw: string): string | number | null {
  const t = raw.trim();
  if (/^null$/i.test(t)) return null;
  if ((t.startsWith("'") && t.endsWith("'")) || (t.startsWith('"') && t.endsWith('"'))) {
    return t.slice(1, -1);
  }
  const n = Number(t);
  return Number.isFinite(n) ? n : t;
}

function matchSqlLike(value: string, pattern: string): boolean {
  const s = value.toLowerCase();
  const p = pattern.toLowerCase();
  if (p.length > 200) return false;
  let si = 0;
  let pi = 0;
  let starIdx = -1;
  let matchIdx = 0;
  while (si < s.length) {
    if (pi < p.length && (p[pi] === '_' || p[pi] === s[si])) {
      si += 1;
      pi += 1;
    } else if (pi < p.length && p[pi] === '%') {
      starIdx = pi;
      matchIdx = si;
      pi += 1;
    } else if (starIdx !== -1) {
      pi = starIdx + 1;
      matchIdx += 1;
      si = matchIdx;
    } else {
      return false;
    }
  }
  while (pi < p.length && p[pi] === '%') {
    pi += 1;
  }
  return pi === p.length;
}

function evalSimpleCondition(row: SqlRow, cond: string): boolean {
  const c = cond.trim().replace(/^\((.*)\)$/, '$1').trim();
  if (!c) return true;

  // IS NOT NULL / IS NULL
  const isNotNull = c.match(/^([a-zA-Z_][a-zA-Z0-9_.]*)\s+is\s+not\s+null$/i);
  if (isNotNull) return getColumnValue(row, isNotNull[1]) !== null;

  const isNull = c.match(/^([a-zA-Z_][a-zA-Z0-9_.]*)\s+is\s+null$/i);
  if (isNull) return getColumnValue(row, isNull[1]) === null;

  // LIKE (linear-time matcher, zero dynamic RegExp)
  const likeMatch = c.match(/^([a-zA-Z_][a-zA-Z0-9_.]*)\s+like\s+['"](.*)['"]$/i);
  if (likeMatch) {
    const val = String(getColumnValue(row, likeMatch[1]) ?? '');
    return matchSqlLike(val, likeMatch[2]);
  }

  // IN (...)
  const inMatch = c.match(/^([a-zA-Z_][a-zA-Z0-9_.]*)\s+in\s*\(([^)]+)\)$/i);
  if (inMatch) {
    const val = getColumnValue(row, inMatch[1]);
    const list = inMatch[2].split(',').map((s) => parseSqlLiteral(s));
    return list.some((item) => String(item).toLowerCase() === String(val).toLowerCase());
  }

  // Binary comparison: col/agg op val
  const cmp = c.match(/^([a-zA-Z_][a-zA-Z0-9_.*()]*)\s*(=|!=|<>|<=|>=|<|>)\s*(.+)$/);
  if (!cmp) return false;
  const [, leftRaw, op, rightRaw] = cmp;
  const leftVal = getColumnValue(row, leftRaw.trim());
  const rightTrim = rightRaw.trim();
  const isLiteral =
    /^['"]/.test(rightTrim) || /^-?\d+(\.\d+)?$/.test(rightTrim) || /^null$/i.test(rightTrim);
  const rightVal = isLiteral ? parseSqlLiteral(rightTrim) : getColumnValue(row, rightTrim);

  if (leftVal === null || rightVal === null) return false;
  const bothNum = typeof leftVal === 'number' && typeof rightVal === 'number';
  const l = bothNum ? leftVal : String(leftVal).toLowerCase();
  const r = bothNum ? rightVal : String(rightVal).toLowerCase();

  switch (op) {
    case '=':
      return l === r;
    case '!=':
    case '<>':
      return l !== r;
    case '<':
      return l < r;
    case '<=':
      return l <= r;
    case '>':
      return l > r;
    case '>=':
      return l >= r;
    default:
      return false;
  }
}

function evalWhereClause(row: SqlRow, clause: string): boolean {
  const orParts = clause.split(/\s+or\s+/i);
  return orParts.some((orPart) => {
    const andParts = orPart.split(/\s+and\s+/i);
    return andParts.every((cond) => evalSimpleCondition(row, cond));
  });
}

function computeAggregate(fn: string, arg: string, groupRows: SqlRow[]): number {
  const upper = fn.toUpperCase();
  if (upper === 'COUNT') {
    if (arg.trim() === '*') return groupRows.length;
    return groupRows.filter((r) => getColumnValue(r, arg.trim()) !== null).length;
  }
  const nums = groupRows
    .map((r) => getColumnValue(r, arg.trim()))
    .filter((v): v is number => typeof v === 'number' && Number.isFinite(v));
  if (nums.length === 0) return 0;
  if (upper === 'SUM') return Math.round(nums.reduce((a, b) => a + b, 0) * 100) / 100;
  if (upper === 'AVG') return Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 100) / 100;
  if (upper === 'MIN') return Math.min(...nums);
  if (upper === 'MAX') return Math.max(...nums);
  return 0;
}

export function executeSqlQuery(rawSql: string, db: SqlDatabase): SqlExecutionResult {
  if (typeof rawSql !== 'string' || rawSql.length > 2000) {
    return {
      ok: false,
      error: {
        de: 'Abfrage überschreitet die maximale Länge von 2000 Zeichen.',
        en: 'Query exceeds maximum length of 2000 characters.',
      },
      columns: [],
      rows: [],
    };
  }
  const sql = rawSql.replace(/--.*$/gm, '').replace(/\s+/g, ' ').trim().replace(/;+$/, '');
  if (!sql) {
    return {
      ok: false,
      error: { de: 'Bitte gib eine SELECT-Abfrage ein.', en: 'Please enter a SELECT query.' },
      columns: [],
      rows: [],
    };
  }

  const selectMatch = sql.match(/^select\s+(distinct\s+)?(.+?)\s+from\s+(.+)$/i);
  if (!selectMatch) {
    return {
      ok: false,
      error: {
        de: 'Syntaxfehler: Eine IHK-Abfrage muss mit SELECT <Spalten> FROM <Tabelle> beginnen.',
        en: 'Syntax error: An IHK query must start with SELECT <columns> FROM <table>.',
      },
      columns: [],
      rows: [],
    };
  }

  const isDistinct = Boolean(selectMatch[1]);
  const selectPart = selectMatch[2].trim();
  let rest = selectMatch[3].trim();

  // Extract LIMIT
  let limitCount: number | null = null;
  const limitMatch = rest.match(/\s+limit\s+(\d+)\s*$/i);
  if (limitMatch) {
    limitCount = Number(limitMatch[1]);
    rest = rest.slice(0, limitMatch.index).trim();
  }

  // Extract ORDER BY
  let orderByPart: string | null = null;
  const orderMatch = rest.match(/\s+order\s+by\s+(.+)$/i);
  if (orderMatch) {
    orderByPart = orderMatch[1].trim();
    rest = rest.slice(0, orderMatch.index).trim();
  }

  // Extract HAVING
  let havingPart: string | null = null;
  const havingMatch = rest.match(/\s+having\s+(.+)$/i);
  if (havingMatch) {
    havingPart = havingMatch[1].trim();
    rest = rest.slice(0, havingMatch.index).trim();
  }

  // Extract GROUP BY
  let groupByPart: string | null = null;
  const groupMatch = rest.match(/\s+group\s+by\s+(.+)$/i);
  if (groupMatch) {
    groupByPart = groupMatch[1].trim();
    rest = rest.slice(0, groupMatch.index).trim();
  }

  // Extract WHERE
  let wherePart: string | null = null;
  const whereMatch = rest.match(/\s+where\s+(.+)$/i);
  if (whereMatch) {
    wherePart = whereMatch[1].trim();
    rest = rest.slice(0, whereMatch.index).trim();
  }

  // Parse FROM + JOIN chain without splitting "INNER JOIN" / "LEFT JOIN" into separate tokens
  const joinSplitRegex = /\s+(?:(?:inner|left(?:\s+outer)?)\s+join|join)\s+/gi;
  const joinBoundaries: { index: number; keyword: string }[] = [];
  let jMatch: RegExpExecArray | null;
  while ((jMatch = joinSplitRegex.exec(rest)) !== null) {
    joinBoundaries.push({ index: jMatch.index, keyword: jMatch[0].trim() });
  }
  const fromTokens: string[] = [];
  if (joinBoundaries.length === 0) {
    fromTokens.push(rest.trim());
  } else {
    fromTokens.push(rest.slice(0, joinBoundaries[0].index).trim());
    for (let idx = 0; idx < joinBoundaries.length; idx++) {
      const start = joinBoundaries[idx].index;
      const end = idx + 1 < joinBoundaries.length ? joinBoundaries[idx + 1].index : rest.length;
      fromTokens.push(rest.slice(start, end).trim());
    }
  }
  const baseTableMatch = fromTokens[0].trim().match(/^([a-zA-Z_][a-zA-Z0-9_]*)(?:\s+(?:as\s+)?([a-zA-Z_][a-zA-Z0-9_]*))?$/i);
  if (!baseTableMatch) {
    return {
      ok: false,
      error: { de: 'Ungültige FROM-Klausel.', en: 'Invalid FROM clause.' },
      columns: [],
      rows: [],
    };
  }

  const findTable = (name: string): [string, SqlRow[]] | null => {
    const key = Object.keys(db).find((k) => k.toLowerCase() === name.toLowerCase());
    return key ? [key, db[key]] : null;
  };

  const baseFound = findTable(baseTableMatch[1]);
  if (!baseFound) {
    return {
      ok: false,
      error: {
        de: `Tabelle "${baseTableMatch[1]}" existiert im Schema nicht.`,
        en: `Table "${baseTableMatch[1]}" does not exist in schema.`,
      },
      columns: [],
      rows: [],
    };
  }

  const [baseRealName, baseRows] = baseFound;
  const baseAlias = baseTableMatch[2] ?? baseRealName;

  let workingRows: SqlRow[] = baseRows.map((row) => {
    const prefixed: SqlRow = {};
    for (const [k, v] of Object.entries(row)) {
      prefixed[k] = v;
      prefixed[`${baseAlias}.${k}`] = v;
      prefixed[`${baseRealName}.${k}`] = v;
    }
    return prefixed;
  });

  // Execute JOINs
  for (let i = 1; i < fromTokens.length; i++) {
    const joinMatch = fromTokens[i]
      .trim()
      .match(/^(inner|left(?:\s+outer)?)?\s*join\s+([a-zA-Z_][a-zA-Z0-9_]*)(?:\s+(?:as\s+)?([a-zA-Z_][a-zA-Z0-9_]*))?\s+on\s+([a-zA-Z0-9_.]+)\s*=\s*([a-zA-Z0-9_.]+)$/i);
    if (!joinMatch) {
      return {
        ok: false,
        error: {
          de: 'Fehler in der JOIN-Syntax. Erwartet: [INNER|LEFT] JOIN <Tabelle> ON <SpalteA> = <SpalteB>.',
          en: 'JOIN syntax error. Expected: [INNER|LEFT] JOIN <table> ON <colA> = <colB>.',
        },
        columns: [],
        rows: [],
      };
    }

    const joinType = (joinMatch[1] ?? 'inner').toLowerCase().startsWith('left') ? 'left' : 'inner';
    const joinTableFound = findTable(joinMatch[2]);
    if (!joinTableFound) {
      return {
        ok: false,
        error: {
          de: `JOIN-Tabelle "${joinMatch[2]}" existiert nicht.`,
          en: `JOIN table "${joinMatch[2]}" does not exist.`,
        },
        columns: [],
        rows: [],
      };
    }
    const [jRealName, jRows] = joinTableFound;
    const jAlias = joinMatch[3] ?? jRealName;
    const onLeft = joinMatch[4];
    const onRight = joinMatch[5];
    const jColNames = jRows.length > 0 ? Object.keys(jRows[0]) : [];

    const nextWorking: SqlRow[] = [];
    for (const leftRow of workingRows) {
      let matchedAny = false;
      for (const rightRow of jRows) {
        const rightPrefixed: SqlRow = {};
        for (const [k, v] of Object.entries(rightRow)) {
          rightPrefixed[`${jAlias}.${k}`] = v;
          rightPrefixed[`${jRealName}.${k}`] = v;
          if (!(k in leftRow)) rightPrefixed[k] = v;
        }
        const combined = { ...leftRow, ...rightPrefixed };
        const lv = getColumnValue(combined, onLeft);
        const rv = getColumnValue(combined, onRight);
        if (lv !== null && rv !== null && String(lv).toLowerCase() === String(rv).toLowerCase()) {
          nextWorking.push(combined);
          matchedAny = true;
        }
      }
      if (!matchedAny && joinType === 'left') {
        const nullRight: SqlRow = {};
        for (const k of jColNames) {
          nullRight[`${jAlias}.${k}`] = null;
          nullRight[`${jRealName}.${k}`] = null;
          if (!(k in leftRow)) nullRight[k] = null;
        }
        nextWorking.push({ ...leftRow, ...nullRight });
      }
    }
    workingRows = nextWorking;
  }

  // WHERE
  if (wherePart) {
    workingRows = workingRows.filter((row) => evalWhereClause(row, wherePart!));
  }

  // Parse SELECT expressions
  const rawSelectCols = selectPart.split(',').map((s) => s.trim()).filter(Boolean);
  const hasAgg = rawSelectCols.some((c) => /^(count|sum|avg|min|max)\s*\(/i.test(c));

  interface SelectExpr {
    raw: string;
    alias: string;
    aggFn?: string;
    aggArg?: string;
  }

  const parsedExprs: SelectExpr[] = [];
  if (rawSelectCols.length === 1 && rawSelectCols[0] === '*') {
    const sample = baseRows[0] ?? {};
    for (const k of Object.keys(sample)) {
      parsedExprs.push({ raw: k, alias: k });
    }
  } else {
    for (const expr of rawSelectCols) {
      const asMatch = expr.match(/^(.+?)\s+as\s+([a-zA-Z_][a-zA-Z0-9_]*)$/i);
      const core = asMatch ? asMatch[1].trim() : expr;
      const aggMatch = core.match(/^(count|sum|avg|min|max)\s*\(\s*([^)]+)\s*\)$/i);
      const defaultAlias = aggMatch
        ? core.replace(/\s+/g, '')
        : core.includes('.')
        ? core.split('.').pop()!
        : core;
      parsedExprs.push({
        raw: core,
        alias: asMatch ? asMatch[2] : defaultAlias,
        aggFn: aggMatch?.[1],
        aggArg: aggMatch?.[2],
      });
    }
  }

  // GROUP BY / Aggregates
  let projectedRows: SqlRow[] = [];
  if (groupByPart || hasAgg) {
    const groupCols = groupByPart ? groupByPart.split(',').map((g) => g.trim()) : [];
    const groups = new Map<string, SqlRow[]>();
    for (const row of workingRows) {
      const key =
        groupCols.length === 0
          ? '__ALL__'
          : groupCols.map((gc) => String(getColumnValue(row, gc) ?? 'NULL')).join('||');
      const bucket = groups.get(key) ?? [];
      bucket.push(row);
      groups.set(key, bucket);
    }
    if (groups.size === 0 && groupCols.length === 0 && hasAgg) {
      groups.set('__ALL__', []);
    }

    for (const groupRows of groups.values()) {
      const representative = groupRows[0] ?? {};
      const outRow: SqlRow = {};
      const evalRow: SqlRow = { ...representative };

      for (const expr of parsedExprs) {
        if (expr.aggFn && expr.aggArg) {
          const val = computeAggregate(expr.aggFn, expr.aggArg, groupRows);
          outRow[expr.alias] = val;
          evalRow[expr.alias] = val;
          evalRow[expr.raw.replace(/\s+/g, '')] = val;
        } else {
          const val = getColumnValue(representative, expr.raw);
          outRow[expr.alias] = val;
          evalRow[expr.alias] = val;
        }
      }

      if (havingPart) {
        // Also populate aggregates referenced directly in HAVING (e.g. COUNT(*))
        const aggRefs = havingPart.match(/(?:count|sum|avg|min|max)\s*\([^)]+\)/gi) ?? [];
        let normalizedHaving = havingPart;
        for (const ref of aggRefs) {
          const m = ref.match(/^(count|sum|avg|min|max)\s*\(\s*([^)]+)\s*\)$/i);
          if (m) {
            const key = ref.replace(/\s+/g, '');
            evalRow[key] = computeAggregate(m[1], m[2], groupRows);
            normalizedHaving = normalizedHaving.replace(ref, key);
          }
        }
        if (!evalWhereClause(evalRow, normalizedHaving)) continue;
      }

      projectedRows.push(outRow);
    }
  } else {
    projectedRows = workingRows.map((row) => {
      const outRow: SqlRow = {};
      for (const expr of parsedExprs) {
        outRow[expr.alias] = getColumnValue(row, expr.raw);
      }
      return outRow;
    });
  }

  // DISTINCT
  if (isDistinct) {
    const seen = new Set<string>();
    projectedRows = projectedRows.filter((r) => {
      const sig = JSON.stringify(r);
      if (seen.has(sig)) return false;
      seen.add(sig);
      return true;
    });
  }

  // ORDER BY
  if (orderByPart) {
    const orderSpecs = orderByPart.split(',').map((part) => {
      const m = part.trim().match(/^([a-zA-Z0-9_.()]+)(?:\s+(asc|desc))?$/i);
      return {
        col: m ? m[1] : part.trim(),
        dir: m && m[2]?.toLowerCase() === 'desc' ? -1 : 1,
      };
    });
    projectedRows.sort((a, b) => {
      for (const spec of orderSpecs) {
        const av = getColumnValue(a, spec.col);
        const bv = getColumnValue(b, spec.col);
        if (av === bv) continue;
        if (av === null) return 1;
        if (bv === null) return -1;
        if (typeof av === 'number' && typeof bv === 'number') {
          return (av - bv) * spec.dir;
        }
        return String(av).localeCompare(String(bv)) * spec.dir;
      }
      return 0;
    });
  }

  if (limitCount !== null) {
    projectedRows = projectedRows.slice(0, limitCount);
  }

  return {
    ok: true,
    columns: parsedExprs.map((e) => e.alias),
    rows: projectedRows,
  };
}

export function gradeSqlQuery(
  userSql: string,
  expectedSql: string,
  db: SqlDatabase,
  requiredClauses: { keyword: string; label: LocalizedText; points: number }[]
): SqlGradeResult {
  const execution = executeSqlQuery(userSql, db);
  const expected = executeSqlQuery(expectedSql, db);
  const lower = userSql.toLowerCase();

  const clauseBreakdown = requiredClauses.map((req) => {
    const ok = new RegExp(`\\b${req.keyword.toLowerCase().replace(/\s+/g, '\\s+')}\\b`, 'i').test(lower);
    return {
      label: req.label,
      earned: ok && execution.ok ? req.points : 0,
      max: req.points,
      ok: ok && execution.ok,
    };
  });

  // Result comparison (value-level comparison ignoring minor alias casing)
  const rowSignatures = (res: SqlExecutionResult) =>
    res.rows.map((r) =>
      Object.values(r)
        .map((v) => String(v ?? 'NULL').toLowerCase())
        .join('|')
    );

  const exactMatch =
    execution.ok &&
    expected.ok &&
    execution.columns.length === expected.columns.length &&
    execution.rows.length === expected.rows.length &&
    rowSignatures(execution).every((sig, idx) => sig === rowSignatures(expected)[idx]);

  const resultPoints = exactMatch ? 3 : execution.ok && execution.rows.length === expected.rows.length ? 1 : 0;
  clauseBreakdown.push({
    label: { de: 'Exaktes Ergebnisset (Zeilen & Spalten)', en: 'Exact Result Set (Rows & Columns)' },
    earned: resultPoints,
    max: 3,
    ok: exactMatch,
  });

  const points = clauseBreakdown.reduce((sum, c) => sum + c.earned, 0);
  const maxPoints = clauseBreakdown.reduce((sum, c) => sum + c.max, 0);

  const hints: LocalizedText[] = [];
  if (!execution.ok && execution.error) {
    hints.push(execution.error);
  } else if (!exactMatch) {
    if (execution.columns.length !== expected.columns.length) {
      hints.push({
        de: `Spaltenanzahl weicht ab: Deine Abfrage liefert ${execution.columns.length} Spalte(n), erwartet werden ${expected.columns.length}.`,
        en: `Column count mismatch: Your query returns ${execution.columns.length} column(s), expected ${expected.columns.length}.`,
      });
    }
    if (execution.rows.length !== expected.rows.length) {
      hints.push({
        de: `Zeilenanzahl weicht ab: ${execution.rows.length} statt ${expected.rows.length} Treffer. Prüfe WHERE, JOIN-Typ oder HAVING.`,
        en: `Row count mismatch: ${execution.rows.length} instead of ${expected.rows.length} rows. Check WHERE, JOIN type, or HAVING.`,
      });
    } else {
      hints.push({
        de: 'Zeilenanzahl stimmt, aber Werte oder Sortierung (ORDER BY) weichen ab.',
        en: 'Row count matches, but values or ordering (ORDER BY) differ.',
      });
    }
  } else {
    hints.push({
      de: 'Volle IHK-Punktzahl! Deine SQL-Abfrage liefert exakt das geforderte Ergebnis.',
      en: 'Full IHK credit! Your SQL query produces the exact required result set.',
    });
  }

  return { points, maxPoints, execution, expected, exactMatch, clauseBreakdown, hints };
}

/* ============================================================================
 * 4. FIREWALL ACL FIRST-MATCH PACKET TRACER & BWL EVALUATORS
 * ============================================================================ */

export type FirewallZone = 'INTERNET' | 'DMZ' | 'LAN' | 'MGMT' | 'ANY';
export type FirewallProto = 'TCP' | 'UDP' | 'ICMP' | 'ANY';
export type FirewallAction = 'ALLOW' | 'DENY';

export interface FirewallRule {
  id: string;
  src: FirewallZone;
  dst: FirewallZone;
  proto: FirewallProto;
  port: string; // e.g. '443', '5432', 'ANY'
  action: FirewallAction;
}

export interface FirewallTestPacket {
  id: string;
  label: LocalizedText;
  src: Exclude<FirewallZone, 'ANY'>;
  dst: Exclude<FirewallZone, 'ANY'>;
  proto: Exclude<FirewallProto, 'ANY'>;
  port: string;
  expectedAction: FirewallAction;
  rationale: LocalizedText;
}

export function traceFirewallPacket(
  rules: FirewallRule[],
  packet: FirewallTestPacket
): { action: FirewallAction; matchedRuleIndex: number | null } {
  for (let i = 0; i < rules.length; i++) {
    const r = rules[i];
    const srcMatch = r.src === 'ANY' || r.src === packet.src;
    const dstMatch = r.dst === 'ANY' || r.dst === packet.dst;
    const protoMatch = r.proto === 'ANY' || r.proto === packet.proto;
    const portMatch =
      r.port.trim().toUpperCase() === 'ANY' ||
      r.port.trim() === '*' ||
      r.port.trim() === packet.port.trim();
    if (srcMatch && dstMatch && protoMatch && portMatch) {
      return { action: r.action, matchedRuleIndex: i };
    }
  }
  // Implicit deny all at end of ACL
  return { action: 'DENY', matchedRuleIndex: null };
}

export function gradeFirewallRules(
  rules: FirewallRule[],
  packets: FirewallTestPacket[]
): {
  points: number;
  maxPoints: number;
  results: {
    packet: FirewallTestPacket;
    actualAction: FirewallAction;
    matchedRuleIndex: number | null;
    passed: boolean;
  }[];
} {
  const results = packets.map((packet) => {
    const trace = traceFirewallPacket(rules, packet);
    return {
      packet,
      actualAction: trace.action,
      matchedRuleIndex: trace.matchedRuleIndex,
      passed: trace.action === packet.expectedAction,
    };
  });
  return {
    points: results.filter((r) => r.passed).length,
    maxPoints: packets.length,
    results,
  };
}

export interface NutzwertCriterion {
  id: string;
  label: LocalizedText;
  weightPercent: number; // sums to 100
  scoreA: number; // 1-10
  scoreB: number; // 1-10
}

export interface NutzwertUserInput {
  rows: Record<string, { weightedA: string; weightedB: string }>;
  totalA: string;
  totalB: string;
  selectedWinner: 'A' | 'B' | null;
}

export interface NutzwertGradeResult {
  points: number;
  maxPoints: number;
  solved: ReturnType<typeof solveNutzwertanalyse>;
  rowChecks: Record<string, { weightedA: boolean; weightedB: boolean }>;
  totalACorrect: boolean;
  totalBCorrect: boolean;
  winnerCorrect: boolean;
}

function parseNwaNum(raw: string): number | null {
  const cleaned = raw.trim().replace(',', '.');
  if (!cleaned) return null;
  const val = Number(cleaned);
  return Number.isFinite(val) ? val : null;
}

export function solveNutzwertanalyse(criteria: NutzwertCriterion[]) {
  const rows = criteria.map((c) => ({
    ...c,
    weightedA: Math.round(((c.weightPercent / 100) * c.scoreA) * 100) / 100,
    weightedB: Math.round(((c.weightPercent / 100) * c.scoreB) * 100) / 100,
  }));
  const totalA = Math.round(rows.reduce((s, r) => s + r.weightedA, 0) * 100) / 100;
  const totalB = Math.round(rows.reduce((s, r) => s + r.weightedB, 0) * 100) / 100;
  const winner: 'A' | 'B' | 'TIE' = totalA > totalB ? 'A' : totalB > totalA ? 'B' : 'TIE';
  return { rows, totalA, totalB, winner };
}

export function gradeNutzwertSubmission(
  criteria: NutzwertCriterion[],
  input: NutzwertUserInput
): NutzwertGradeResult {
  const solved = solveNutzwertanalyse(criteria);
  const rowChecks: Record<string, { weightedA: boolean; weightedB: boolean }> = {};
  let points = 0;
  let maxPoints = 0;

  for (const row of solved.rows) {
    const userRow = input.rows[row.id] ?? { weightedA: '', weightedB: '' };
    const parsedA = parseNwaNum(userRow.weightedA);
    const parsedB = parseNwaNum(userRow.weightedB);
    const okA = parsedA !== null && Math.abs(parsedA - row.weightedA) <= 0.06;
    const okB = parsedB !== null && Math.abs(parsedB - row.weightedB) <= 0.06;
    rowChecks[row.id] = { weightedA: okA, weightedB: okB };
    maxPoints += 2;
    if (okA) points += 1;
    if (okB) points += 1;
  }

  const parsedTotalA = parseNwaNum(input.totalA);
  const parsedTotalB = parseNwaNum(input.totalB);
  const totalACorrect = parsedTotalA !== null && Math.abs(parsedTotalA - solved.totalA) <= 0.11;
  const totalBCorrect = parsedTotalB !== null && Math.abs(parsedTotalB - solved.totalB) <= 0.11;
  maxPoints += 2;
  if (totalACorrect) points += 1;
  if (totalBCorrect) points += 1;

  const winnerCorrect =
    solved.winner === 'TIE'
      ? input.selectedWinner !== null
      : input.selectedWinner === solved.winner;
  maxPoints += 2;
  if (winnerCorrect) points += 2;

  return {
    points,
    maxPoints,
    solved,
    rowChecks,
    totalACorrect,
    totalBCorrect,
    winnerCorrect,
  };
}

/* ============================================================================
 * 5. FISI 40-HOUR PROJECT PROPOSAL VALIDATOR (AO 2020)
 * ============================================================================ */

export interface ProjectValidationIssue {
  severity: 'error' | 'warning' | 'ok';
  message: LocalizedText;
}

export function validateProjectProposal(draft: ProjectPlanDraft): {
  totalHours: number;
  readinessPercent: number;
  issues: ProjectValidationIssue[];
  approvedLikely: boolean;
} {
  const { analyse, planung, realisierung, test, doku } = draft.hours;
  const totalHours = analyse + planung + realisierung + test + doku;
  const issues: ProjectValidationIssue[] = [];
  let score = 0;
  const maxScore = 100;

  if (draft.title.trim().length >= 12) {
    score += 10;
  } else {
    issues.push({
      severity: 'warning',
      message: {
        de: 'Projekttitel zu kurz oder leer: Formuliere ein konkretes Ziel (z. B. „Evaluation und Einführung einer hochverfügbaren Firewall-Lösung").',
        en: 'Project title too short: State a concrete engineering objective including evaluation and implementation.',
      },
    });
  }

  // Official FISI limit: 40 hours
  if (totalHours === 40) {
    score += 25;
    issues.push({
      severity: 'ok',
      message: {
        de: 'Zeitbudget exakt 40 Stunden — entspricht der offiziellen IHK FISI AO 2020 Vorgabe.',
        en: 'Exact 40-hour budget — matches the official IHK FISI AO 2020 requirement.',
      },
    });
  } else if (totalHours > 40) {
    issues.push({
      severity: 'error',
      message: {
        de: `Zeitbudget überschritten (${totalHours} Std. statt max. 40 Std.)! Ein Antrag über 40 Stunden wird vom Prüfungsausschuss abgelehnt.`,
        en: `Time budget exceeded (${totalHours}h vs. 40h max)! Proposals above 40 hours are rejected by the IHK committee.`,
      },
    });
  } else {
    score += 10;
    issues.push({
      severity: 'warning',
      message: {
        de: `Zeitbudget unter 40 Stunden (${totalHours} Std.). Nutze die vollen 40 Stunden für fundierte Planung, Tests und Dokumentation.`,
        en: `Budget below 40 hours (${totalHours}h). Use the full 40 hours for thorough planning, testing, and documentation.`,
      },
    });
  }

  // Phase balance checks
  if (planung < 4) {
    issues.push({
      severity: 'error',
      message: {
        de: 'Planungsphase zu kurz (< 4 Std.): FISI-Projekte erfordern zwingend Entscheidungsalternativen, Nutzwertanalyse & Wirtschaftlichkeitsrechnung!',
        en: 'Planning phase too short (< 4h): FISI projects require vendor alternatives, weighted scoring & ROI calculation!',
      },
    });
  } else {
    score += 15;
  }

  if (realisierung > 24) {
    issues.push({
      severity: 'warning',
      message: {
        de: 'Realisierung sehr dominant (> 24 Std.): Achte darauf, dass dein Projekt kein reines „Installations-Tutorial" ohne Entscheidungskompetenz wirkt.',
        en: 'Implementation heavily weighted (> 24h): Avoid looking like a pure click-through installation without architectural decisions.',
      },
    });
  } else if (realisierung >= 10) {
    score += 10;
  }

  if (doku < 4 || test < 3) {
    issues.push({
      severity: 'warning',
      message: {
        de: 'Test (≥ 3 Std.) und Dokumentation (≥ 4–8 Std.) realistisch einplanen — fehlendes Testprotokoll kostet im Fachgespräch wertvolle Punkte.',
        en: 'Allocate realistic time for Testing (≥ 3h) and Documentation (≥ 4–8h) — missing test logs cost heavy points.',
      },
    });
  } else {
    score += 10;
  }

  // Mandatory AO 2020 checklist (8 criteria = 30 pts)
  const checkKeys = Object.keys(draft.checklist);
  const checkedCount = checkKeys.filter((k) => draft.checklist[k]).length;
  score += Math.round((checkedCount / Math.max(1, checkKeys.length)) * 30);

  if (!draft.checklist.alternativen || !draft.checklist.wirtschaftlichkeit) {
    issues.push({
      severity: 'error',
      message: {
        de: 'Klassischer IHK-Ablehnungsgrund: Ohne technischen Alternativenvergleich UND kaufmännische Wirtschaftlichkeitsbetrachtung droht Nachbesserung.',
        en: 'Classic IHK rejection trigger: Missing technical alternatives comparison AND commercial ROI/TCO analysis.',
      },
    });
  }

  if (!draft.checklist.datenschutzSecurity) {
    issues.push({
      severity: 'warning',
      message: {
        de: 'Datenschutz (DSGVO) & IT-Sicherheit (BSI/TOMs) im Antrag explizit benennen — im Fachgespräch wird garantiert dazu nachgefragt!',
        en: 'Explicitly address GDPR & IT Security (TOMs) — examiners reliably probe this in the oral defense!',
      },
    });
  }

  const hasError = issues.some((i) => i.severity === 'error');
  const readinessPercent = Math.min(maxScore, score);
  return {
    totalHours,
    readinessPercent,
    issues,
    approvedLikely: !hasError && readinessPercent >= 75,
  };
}
