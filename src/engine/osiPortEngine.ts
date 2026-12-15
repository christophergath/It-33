import { OSI_LAYERS, OSI_PORT_MATRIX, OSI_TOWER_EXTRA_ITEMS } from '../data/osiPortMatrix';
import type { LocalizedText } from '../types/core';
import type {
  OsiFocusFilter,
  OsiLayerProfile,
  OsiPortEntry,
  OsiSecurityKind,
  OsiTowerItem,
  OsiTransportType,
} from '../types/games';

export type MatrixVariantId =
  | 'proto-port-transport'
  | 'port-proto-purpose'
  | 'proto-osi-pdu'
  | 'insecure-to-secure'
  | 'proto-port-osi';

export type MatrixVariantSelection = 'random' | MatrixVariantId;

export interface MatrixOption {
  key: string;
  label: LocalizedText;
  sublabel?: LocalizedText;
  osiLayer?: number;
}

export interface MatrixRowItem {
  id: string;
  entryId: string;
  osiLayer: number;
  col1Label: LocalizedText;
  col1Sublabel?: LocalizedText;
  col2Key: string;
  col3Key: string;
  explanation: LocalizedText;
  ihkTip: LocalizedText;
}

export interface MatrixRound {
  variant: MatrixVariantId;
  title: LocalizedText;
  instruction: LocalizedText;
  colHeaders: [LocalizedText, LocalizedText, LocalizedText];
  col3FixedCategory: boolean;
  items: MatrixRowItem[];
  col2Options: MatrixOption[];
  col3Options: MatrixOption[];
}

export type ProfileSlotKind = 'protocol' | 'port' | 'transport' | 'osiLayer' | 'pdu';

export interface ProfileSlot {
  kind: ProfileSlotKind;
  label: LocalizedText;
  correctKey: string;
  options: { key: string; label: LocalizedText }[];
}

export interface ProfileDetectiveCard {
  id: string;
  entry: OsiPortEntry;
  revealedClues: { label: LocalizedText; value: LocalizedText; mono?: boolean }[];
  slots: ProfileSlot[];
}

export type QuickCheckQuestionKind =
  | 'port-of-proto'
  | 'proto-of-port'
  | 'transport-of-proto'
  | 'layer-of-proto'
  | 'secure-counterpart'
  | 'pdu-of-layer'
  | 'purpose-of-proto';

export interface QuickCheckCard {
  id: string;
  sourceId: string;
  kind: QuickCheckQuestionKind;
  kindBadge: LocalizedText;
  osiLayer: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  prompt: LocalizedText;
  contextLine?: LocalizedText;
  options: { key: string; label: LocalizedText; sublabel?: LocalizedText }[];
  correctKey: string;
  explanation: LocalizedText;
  ihkTip: LocalizedText;
}

export interface PortExplorerFilter {
  query: string;
  layer: number | 'all';
  transport: OsiTransportType | 'all';
  security: OsiSecurityKind | 'all';
}

function shuffleWithRng<T>(items: readonly T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getOsiLayerProfile(layer: number): OsiLayerProfile {
  return (
    OSI_LAYERS.find((l) => l.layer === layer) ??
    OSI_LAYERS[0]
  );
}

export function getTransportLocalized(transport: OsiTransportType): LocalizedText {
  switch (transport) {
    case 'TCP':
      return { de: 'TCP (verbindungsorientiert)', en: 'TCP (connection-oriented)' };
    case 'UDP':
      return { de: 'UDP (verbindungslos)', en: 'UDP (connectionless)' };
    case 'TCP/UDP':
      return { de: 'TCP & UDP (beide)', en: 'TCP & UDP (both)' };
    case 'NONE':
      return { de: 'Kein Port (L1–L3 / L6)', en: 'No Port (L1–L3 / L6)' };
  }
}

export function getTransportShortLabel(transport: OsiTransportType): LocalizedText {
  switch (transport) {
    case 'TCP':
      return { de: 'TCP', en: 'TCP' };
    case 'UDP':
      return { de: 'UDP', en: 'UDP' };
    case 'TCP/UDP':
      return { de: 'TCP & UDP', en: 'TCP & UDP' };
    case 'NONE':
      return { de: 'Kein Port', en: 'No Port' };
  }
}

export function filterOsiEntries(
  entries: readonly OsiPortEntry[],
  focus: OsiFocusFilter
): OsiPortEntry[] {
  switch (focus) {
    case 'ihk-core':
      return entries.filter((e) => e.ihkCore);
    case 'security-pairs':
      return entries.filter((e) => Boolean(e.pairedProtocolId));
    case 'infra-l1-l4':
      return entries.filter((e) => e.osiLayer <= 4);
    case 'ports-only':
      return entries.filter((e) => e.transport !== 'NONE' && e.portNumber !== 'Kein Port' && !e.portNumber.startsWith('IP-Proto'));
    case 'all':
    default:
      return [...entries];
  }
}

export function searchPortExplorer(
  entries: readonly OsiPortEntry[],
  filter: PortExplorerFilter,
  lang: 'de' | 'en'
): OsiPortEntry[] {
  const q = filter.query.trim().toLowerCase();
  return entries.filter((entry) => {
    if (filter.layer !== 'all' && entry.osiLayer !== filter.layer) return false;
    if (filter.transport !== 'all' && entry.transport !== filter.transport) return false;
    if (filter.security !== 'all' && entry.security !== filter.security) return false;
    if (!q) return true;
    const haystack = [
      entry.protocol,
      entry.fullName[lang],
      entry.port,
      entry.portNumber,
      entry.transport,
      `l${entry.osiLayer}`,
      entry.osiLabel[lang],
      entry.description[lang],
      entry.ihkTip[lang],
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

function prioritizeEntries(
  pool: readonly OsiPortEntry[],
  priorityIds: readonly string[] | undefined,
  rng: () => number
): OsiPortEntry[] {
  if (!priorityIds || priorityIds.length === 0) {
    return shuffleWithRng(pool, rng);
  }
  const prioritySet = new Set(priorityIds);
  const prioritized = shuffleWithRng(
    pool.filter((e) => prioritySet.has(e.id)),
    rng
  );
  const rest = shuffleWithRng(
    pool.filter((e) => !prioritySet.has(e.id)),
    rng
  );
  return [...prioritized, ...rest];
}

function pickUniqueBy<T>(
  ordered: readonly T[],
  count: number,
  keyFn: (item: T) => string
): T[] {
  const result: T[] = [];
  const used = new Set<string>();
  for (const item of ordered) {
    const k = keyFn(item);
    if (used.has(k)) continue;
    used.add(k);
    result.push(item);
    if (result.length >= count) break;
  }
  return result;
}

const ALL_MATRIX_VARIANTS: MatrixVariantId[] = [
  'proto-port-transport',
  'port-proto-purpose',
  'proto-osi-pdu',
  'insecure-to-secure',
  'proto-port-osi',
];

function getDistinctPduGroup(layer: number): { key: string; label: LocalizedText } {
  switch (layer) {
    case 1:
      return { key: 'pdu_bit', label: { de: 'Bit (Signal)', en: 'Bit (Signal)' } };
    case 2:
      return { key: 'pdu_frame', label: { de: 'Frame (Rahmen)', en: 'Frame' } };
    case 3:
      return { key: 'pdu_packet', label: { de: 'Paket (IP)', en: 'Packet (IP)' } };
    case 4:
      return { key: 'pdu_segment', label: { de: 'Segment / Datagramm', en: 'Segment / Datagram' } };
    default:
      return { key: 'pdu_data', label: { de: 'Daten (L5–L7)', en: 'Data (L5–L7)' } };
  }
}

export function generateMatrixRound(
  entries: readonly OsiPortEntry[] = OSI_PORT_MATRIX,
  focus: OsiFocusFilter = 'all',
  selection: MatrixVariantSelection = 'random',
  rng: () => number = Math.random,
  priorityIds?: readonly string[],
  roundSize = 5
): MatrixRound {
  const filtered = filterOsiEntries(entries, focus);
  const entryMap = new Map(entries.map((e) => [e.id, e]));

  let variant: MatrixVariantId;
  if (selection === 'random') {
    const candidates: MatrixVariantId[] = [...ALL_MATRIX_VARIANTS];
    if (focus === 'infra-l1-l4') {
      variant = rng() < 0.65 ? 'proto-osi-pdu' : 'proto-port-osi';
    } else if (focus === 'security-pairs') {
      variant = rng() < 0.65 ? 'insecure-to-secure' : 'proto-port-transport';
    } else if (focus === 'ports-only') {
      const portVariants: MatrixVariantId[] = ['proto-port-transport', 'port-proto-purpose'];
      variant = portVariants[Math.floor(rng() * portVariants.length)];
    } else {
      variant = candidates[Math.floor(rng() * candidates.length)];
    }
  } else {
    variant = selection;
  }

  // Variant 4: Insecure cleartext -> Secure counterpart + Secure Port
  if (variant === 'insecure-to-secure') {
    const cleartextBase = filtered.filter(
      (e) => e.security === 'cleartext' && e.pairedProtocolId && entryMap.has(e.pairedProtocolId)
    );
    const fallbackCleartext = entries.filter(
      (e) => e.security === 'cleartext' && e.pairedProtocolId && entryMap.has(e.pairedProtocolId)
    );
    const source = cleartextBase.length >= roundSize ? cleartextBase : fallbackCleartext;
    const ordered = prioritizeEntries(source, priorityIds, rng);
    const chosen = pickUniqueBy(ordered, roundSize, (e) => {
      const partner = entryMap.get(e.pairedProtocolId!)!;
      return `${partner.id}:${partner.portNumber}`;
    });

    const items: MatrixRowItem[] = chosen.map((cleartext) => {
      const secure = entryMap.get(cleartext.pairedProtocolId!)!;
      return {
        id: `m_${cleartext.id}`,
        entryId: cleartext.id,
        osiLayer: secure.osiLayer,
        col1Label: { de: `${cleartext.protocol}`, en: `${cleartext.protocol}` },
        col1Sublabel: {
          de: `Klartext · Port ${cleartext.portNumber}`,
          en: `Cleartext · Port ${cleartext.portNumber}`,
        },
        col2Key: secure.id,
        col3Key: secure.port,
        explanation: {
          de: `${cleartext.protocol} (${cleartext.portNumber}) sendet im Klartext — sichere Alternative: ${secure.protocol} auf ${secure.port}.`,
          en: `${cleartext.protocol} (${cleartext.portNumber}) is cleartext — secure replacement: ${secure.protocol} on ${secure.port}.`,
        },
        ihkTip: secure.ihkTip,
      };
    });

    const col2Options: MatrixOption[] = shuffleWithRng(
      chosen.map((c) => {
        const sec = entryMap.get(c.pairedProtocolId!)!;
        return {
          key: sec.id,
          label: { de: sec.protocol, en: sec.protocol },
          sublabel: sec.fullName,
          osiLayer: sec.osiLayer,
        };
      }),
      rng
    );

    const col3Options: MatrixOption[] = shuffleWithRng(
      chosen.map((c) => {
        const sec = entryMap.get(c.pairedProtocolId!)!;
        return {
          key: sec.port,
          label: { de: sec.port, en: sec.port },
        };
      }),
      rng
    );

    return {
      variant,
      title: { de: 'Klartext → Verschlüsselte Alternative', en: 'Cleartext → Encrypted Upgrade' },
      instruction: {
        de: 'Wähle ein unsicheres Klartext-Protokoll, die passende verschlüsselte Alternative und ihren Port.',
        en: 'Match each cleartext protocol to its encrypted replacement and secure port.',
      },
      colHeaders: [
        { de: '1 · Klartext (unsicher)', en: '1 · Cleartext (insecure)' },
        { de: '2 · Sichere Alternative', en: '2 · Secure Alternative' },
        { de: '3 · Sicherer Port', en: '3 · Secure Port' },
      ],
      col3FixedCategory: false,
      items,
      col2Options,
      col3Options,
    };
  }

  // Variant 3: Protocol -> OSI Layer + PDU (intentionally spans layers 1..7)
  if (variant === 'proto-osi-pdu') {
    const source = filtered.length >= roundSize ? filtered : entries;
    const ordered = prioritizeEntries(source, priorityIds, rng);
    // Try to include at least 3 distinct layers so it's not all L7
    const byLayer = new Map<number, OsiPortEntry[]>();
    for (const e of ordered) {
      const list = byLayer.get(e.osiLayer) ?? [];
      list.push(e);
      byLayer.set(e.osiLayer, list);
    }
    const chosen: OsiPortEntry[] = [];
    const layerKeys = shuffleWithRng([...byLayer.keys()], rng);
    for (const lk of layerKeys) {
      const first = byLayer.get(lk)?.[0];
      if (first) chosen.push(first);
      if (chosen.length >= roundSize) break;
    }
    if (chosen.length < roundSize) {
      const chosenIds = new Set(chosen.map((c) => c.id));
      for (const e of ordered) {
        if (!chosenIds.has(e.id)) {
          chosen.push(e);
          chosenIds.add(e.id);
        }
        if (chosen.length >= roundSize) break;
      }
    }

    const items: MatrixRowItem[] = chosen.map((e) => {
      const pdu = getDistinctPduGroup(e.osiLayer);
      return {
        id: `m_${e.id}`,
        entryId: e.id,
        osiLayer: e.osiLayer,
        col1Label: { de: e.protocol, en: e.protocol },
        col1Sublabel: e.description,
        col2Key: String(e.osiLayer),
        col3Key: pdu.key,
        explanation: {
          de: `${e.protocol} arbeitet auf ${e.osiLabel.de} — dort heißt die Daten-Einheit (PDU) „${pdu.label.de}“.`,
          en: `${e.protocol} operates on ${e.osiLabel.en} — its Protocol Data Unit (PDU) is "${pdu.label.en}".`,
        },
        ihkTip: e.ihkTip,
      };
    });

    const col2Options: MatrixOption[] = OSI_LAYERS.map((l) => ({
      key: String(l.layer),
      label: { de: `${l.shortCode} · ${l.name.de}`, en: `${l.shortCode} · ${l.name.en}` },
      osiLayer: l.layer,
    }));

    const pduCatalog = [
      getDistinctPduGroup(7),
      getDistinctPduGroup(4),
      getDistinctPduGroup(3),
      getDistinctPduGroup(2),
      getDistinctPduGroup(1),
    ];
    const col3Options: MatrixOption[] = pduCatalog.map((p) => ({
      key: p.key,
      label: p.label,
    }));

    return {
      variant,
      title: { de: 'Protokoll → OSI-Schicht & PDU', en: 'Protocol → OSI Layer & PDU' },
      instruction: {
        de: 'Ordne jedes Protokoll seiner exakten OSI-Schicht (L1–L7) und der zugehörigen Daten-Einheit (PDU) zu.',
        en: 'Match each protocol to its OSI layer (L1–L7) and corresponding Protocol Data Unit (PDU).',
      },
      colHeaders: [
        { de: '1 · Protokoll', en: '1 · Protocol' },
        { de: '2 · OSI-Schicht (L1–L7)', en: '2 · OSI Layer (L1–L7)' },
        { de: '3 · PDU (Daten-Einheit)', en: '3 · PDU (Data Unit)' },
      ],
      col3FixedCategory: true,
      items,
      col2Options,
      col3Options,
    };
  }

  // Variant 2: Port -> Protocol + Purpose
  if (variant === 'port-proto-purpose') {
    const portCandidates = filtered.filter(
      (e) => e.transport !== 'NONE' && e.portNumber !== 'Kein Port' && !e.portNumber.startsWith('IP-Proto')
    );
    const fallbackPortCandidates = entries.filter(
      (e) => e.transport !== 'NONE' && e.portNumber !== 'Kein Port' && !e.portNumber.startsWith('IP-Proto')
    );
    const source = portCandidates.length >= roundSize ? portCandidates : fallbackPortCandidates;
    const ordered = prioritizeEntries(source, priorityIds, rng);
    const chosen = pickUniqueBy(ordered, roundSize, (e) => e.portNumber);

    const items: MatrixRowItem[] = chosen.map((e) => ({
      id: `m_${e.id}`,
      entryId: e.id,
      osiLayer: e.osiLayer,
      col1Label: { de: `Port ${e.portNumber}`, en: `Port ${e.portNumber}` },
      col1Sublabel: getTransportShortLabel(e.transport),
      col2Key: e.id,
      col3Key: `desc_${e.id}`,
      explanation: {
        de: `Port ${e.portNumber} (${e.transport}) gehört zu ${e.protocol}: ${e.description.de}.`,
        en: `Port ${e.portNumber} (${e.transport}) belongs to ${e.protocol}: ${e.description.en}.`,
      },
      ihkTip: e.ihkTip,
    }));

    return {
      variant,
      title: { de: 'Port → Protokoll & Einsatzzweck', en: 'Port → Protocol & Purpose' },
      instruction: {
        de: 'Du siehst zuerst nur den Port! Finde das zugehörige Protokoll und seinen Einsatzzweck.',
        en: 'Start from the port number! Match it to the protocol name and its real-world purpose.',
      },
      colHeaders: [
        { de: '1 · Portnummer', en: '1 · Port Number' },
        { de: '2 · Protokoll', en: '2 · Protocol' },
        { de: '3 · Einsatzzweck', en: '3 · Purpose' },
      ],
      col3FixedCategory: false,
      items,
      col2Options: shuffleWithRng(
        chosen.map((e) => ({
          key: e.id,
          label: { de: e.protocol, en: e.protocol },
          sublabel: e.fullName,
          osiLayer: e.osiLayer,
        })),
        rng
      ),
      col3Options: shuffleWithRng(
        chosen.map((e) => ({
          key: `desc_${e.id}`,
          label: e.description,
        })),
        rng
      ),
    };
  }

  // Variant 1: Protocol -> Port + Transport (TCP / UDP / TCP & UDP / Kein Port)
  if (variant === 'proto-port-transport') {
    const source = filtered.length >= roundSize ? filtered : entries;
    const ordered = prioritizeEntries(source, priorityIds, rng);
    const chosen = pickUniqueBy(ordered, roundSize, (e) => e.portNumber === 'Kein Port' ? `${e.port}` : e.portNumber);

    const items: MatrixRowItem[] = chosen.map((e) => ({
      id: `m_${e.id}`,
      entryId: e.id,
      osiLayer: e.osiLayer,
      col1Label: { de: e.protocol, en: e.protocol },
      col1Sublabel: e.description,
      col2Key: e.portNumber === 'Kein Port' ? e.port : `Port ${e.portNumber}`,
      col3Key: e.transport,
      explanation: {
        de: `${e.protocol} nutzt ${e.portNumber === 'Kein Port' ? 'keinen Port' : `Port ${e.portNumber}`} · Transport: ${getTransportShortLabel(e.transport).de}.`,
        en: `${e.protocol} uses ${e.portNumber === 'Kein Port' ? 'no port' : `Port ${e.portNumber}`} · Transport: ${getTransportShortLabel(e.transport).en}.`,
      },
      ihkTip: e.ihkTip,
    }));

    const transportOptions: MatrixOption[] = (['TCP', 'UDP', 'TCP/UDP', 'NONE'] as OsiTransportType[]).map(
      (tr) => ({
        key: tr,
        label: getTransportLocalized(tr),
      })
    );

    return {
      variant,
      title: { de: 'Protokoll → Port & Transport', en: 'Protocol → Port & Transport' },
      instruction: {
        de: 'Kombiniere jedes Protokoll mit seinem Port und dem Transportprotokoll (TCP, UDP, Beide oder Kein Port).',
        en: 'Match each protocol to its port and transport protocol (TCP, UDP, Both, or No Port).',
      },
      colHeaders: [
        { de: '1 · Protokoll', en: '1 · Protocol' },
        { de: '2 · Port', en: '2 · Port' },
        { de: '3 · Transport', en: '3 · Transport' },
      ],
      col3FixedCategory: true,
      items,
      col2Options: shuffleWithRng(
        chosen.map((e) => {
          const k = e.portNumber === 'Kein Port' ? e.port : `Port ${e.portNumber}`;
          return { key: k, label: { de: k, en: k } };
        }),
        rng
      ),
      col3Options: transportOptions,
    };
  }

  // Variant 5: Protocol -> Port + OSI Layer (diverse layers)
  const source = filtered.length >= roundSize ? filtered : entries;
  const ordered = prioritizeEntries(source, priorityIds, rng);
  // Mix L1-L6 and L7 entries so OSI column isn't always L7
  const lower = ordered.filter((e) => e.osiLayer < 7);
  const upper = ordered.filter((e) => e.osiLayer === 7);
  const mixedOrder = [...lower.slice(0, 3), ...upper.slice(0, 3), ...ordered];
  const chosen = pickUniqueBy(mixedOrder, roundSize, (e) => `${e.port}`);

  const items: MatrixRowItem[] = chosen.map((e) => ({
    id: `m_${e.id}`,
    entryId: e.id,
    osiLayer: e.osiLayer,
    col1Label: { de: e.protocol, en: e.protocol },
    col1Sublabel: e.description,
    col2Key: e.port,
    col3Key: String(e.osiLayer),
    explanation: {
      de: `${e.protocol} → ${e.port} auf ${e.osiLabel.de}.`,
      en: `${e.protocol} → ${e.port} on ${e.osiLabel.en}.`,
    },
    ihkTip: e.ihkTip,
  }));

  return {
    variant: 'proto-port-osi',
    title: { de: 'Voll-Dreiklang: Protokoll + Port + OSI', en: 'Full Trio: Protocol + Port + OSI' },
    instruction: {
      de: 'Der IHK-Klassiker über alle 7 Schichten: verbinde Protokoll, Port/Hinweis und OSI-Schicht.',
      en: 'The IHK classic across all 7 layers: connect protocol, port/hint, and OSI layer.',
    },
    colHeaders: [
      { de: '1 · Protokoll', en: '1 · Protocol' },
      { de: '2 · Port / Typ', en: '2 · Port / Type' },
      { de: '3 · OSI-Schicht (L1–L7)', en: '3 · OSI Layer (L1–L7)' },
    ],
    col3FixedCategory: true,
    items,
    col2Options: shuffleWithRng(
      chosen.map((e) => ({ key: e.port, label: { de: e.port, en: e.port } })),
      rng
    ),
    col3Options: OSI_LAYERS.map((l) => ({
      key: String(l.layer),
      label: { de: `${l.shortCode} · ${l.name.de}`, en: `${l.shortCode} · ${l.name.en}` },
      osiLayer: l.layer,
    })),
  };
}

function buildProtocolOptions(
  correct: OsiPortEntry,
  allEntries: readonly OsiPortEntry[],
  rng: () => number
): { key: string; label: LocalizedText }[] {
  const distractors = shuffleWithRng(
    allEntries.filter((e) => e.id !== correct.id && e.protocol !== correct.protocol),
    rng
  ).slice(0, 3);
  return shuffleWithRng([correct, ...distractors], rng).map((e) => ({
    key: e.id,
    label: { de: e.protocol, en: e.protocol },
  }));
}

function buildPortOptions(
  correct: OsiPortEntry,
  allEntries: readonly OsiPortEntry[],
  rng: () => number
): { key: string; label: LocalizedText }[] {
  const correctLabel = correct.portNumber === 'Kein Port' ? 'Kein Port' : correct.portNumber;
  const uniquePortPool = new Map<string, LocalizedText>();
  for (const e of shuffleWithRng(allEntries, rng)) {
    const val = e.portNumber === 'Kein Port' ? 'Kein Port' : e.portNumber;
    if (val === correctLabel || uniquePortPool.has(val)) continue;
    uniquePortPool.set(val, {
      de: val === 'Kein Port' ? 'Kein Port' : `Port ${val}`,
      en: val === 'Kein Port' ? 'No Port' : `Port ${val}`,
    });
    if (uniquePortPool.size >= 3) break;
  }
  const opts = [
    {
      key: correctLabel,
      label: {
        de: correctLabel === 'Kein Port' ? 'Kein Port' : `Port ${correctLabel}`,
        en: correctLabel === 'Kein Port' ? 'No Port' : `Port ${correctLabel}`,
      },
    },
    ...[...uniquePortPool.entries()].map(([key, label]) => ({ key, label })),
  ];
  return shuffleWithRng(opts, rng);
}

function buildLayerOptions(
  correctLayer: number,
  rng: () => number
): { key: string; label: LocalizedText }[] {
  const correctProfile = getOsiLayerProfile(correctLayer);
  const others = shuffleWithRng(
    OSI_LAYERS.filter((l) => l.layer !== correctLayer),
    rng
  ).slice(0, 3);
  return [correctProfile, ...others]
    .sort((a, b) => b.layer - a.layer)
    .map((l) => ({
      key: String(l.layer),
      label: { de: `${l.shortCode} · ${l.name.de}`, en: `${l.shortCode} · ${l.name.en}` },
    }));
}

function buildTransportOptions(): { key: string; label: LocalizedText }[] {
  return (['TCP', 'UDP', 'TCP/UDP', 'NONE'] as OsiTransportType[]).map((tr) => ({
    key: tr,
    label: getTransportShortLabel(tr),
  }));
}

/**
 * Mode 2: Steckbrief-Lücken (Detective Mode).
 * Each card reveals 1–2 random clues and asks the learner to fill 3 missing fields.
 */
export function generateProfileDetectiveDeck(
  entries: readonly OsiPortEntry[] = OSI_PORT_MATRIX,
  focus: OsiFocusFilter = 'all',
  count = 6,
  rng: () => number = Math.random,
  priorityIds?: readonly string[]
): ProfileDetectiveCard[] {
  const filtered = filterOsiEntries(entries, focus);
  const pool = filtered.length >= count ? filtered : entries;
  const selected = prioritizeEntries(pool, priorityIds, rng).slice(0, count);

  return selected.map((entry, idx) => {
    const hasRealPort = entry.portNumber !== 'Kein Port' && !entry.portNumber.startsWith('IP-Proto');
    const templateRoll = idx % 3;
    const pduGroup = getDistinctPduGroup(entry.osiLayer);

    if (hasRealPort && templateRoll === 0) {
      // Clue: Port + Purpose -> Deduce Protocol, Transport, OSI Layer
      return {
        id: `prof_${entry.id}_${idx}`,
        entry,
        revealedClues: [
          {
            label: { de: 'Bekannter Port', en: 'Known Port' },
            value: { de: `Port ${entry.portNumber}`, en: `Port ${entry.portNumber}` },
            mono: true,
          },
          {
            label: { de: 'Hinweis / Funktion', en: 'Clue / Purpose' },
            value: entry.description,
          },
        ],
        slots: [
          {
            kind: 'protocol',
            label: { de: 'Gesuchtes Protokoll', en: 'Missing Protocol' },
            correctKey: entry.id,
            options: buildProtocolOptions(entry, entries, rng),
          },
          {
            kind: 'transport',
            label: { de: 'Transportprotokoll', en: 'Transport Protocol' },
            correctKey: entry.transport,
            options: buildTransportOptions(),
          },
          {
            kind: 'osiLayer',
            label: { de: 'OSI-Schicht', en: 'OSI Layer' },
            correctKey: String(entry.osiLayer),
            options: buildLayerOptions(entry.osiLayer, rng),
          },
        ],
      };
    }

    if (templateRoll === 1) {
      // Clue: Protocol + Full Name -> Deduce Port, Transport, OSI Layer
      return {
        id: `prof_${entry.id}_${idx}`,
        entry,
        revealedClues: [
          {
            label: { de: 'Protokoll', en: 'Protocol' },
            value: { de: entry.protocol, en: entry.protocol },
            mono: true,
          },
          {
            label: { de: 'Ausgeschrieben', en: 'Full Name' },
            value: entry.fullName,
          },
        ],
        slots: [
          {
            kind: 'port',
            label: { de: 'Portnummer', en: 'Port Number' },
            correctKey: entry.portNumber === 'Kein Port' ? 'Kein Port' : entry.portNumber,
            options: buildPortOptions(entry, entries, rng),
          },
          {
            kind: 'transport',
            label: { de: 'Transport', en: 'Transport' },
            correctKey: entry.transport,
            options: buildTransportOptions(),
          },
          {
            kind: 'osiLayer',
            label: { de: 'OSI-Schicht', en: 'OSI Layer' },
            correctKey: String(entry.osiLayer),
            options: buildLayerOptions(entry.osiLayer, rng),
          },
        ],
      };
    }

    // Clue: Description + Security/Layer -> Deduce Protocol, Transport (or PDU for L1-L4), Port
    const pduOptions = [
      getDistinctPduGroup(7),
      getDistinctPduGroup(4),
      getDistinctPduGroup(3),
      getDistinctPduGroup(2),
      getDistinctPduGroup(1),
    ].map((p) => ({ key: p.key, label: p.label }));

    return {
      id: `prof_${entry.id}_${idx}`,
      entry,
      revealedClues: [
        {
          label: { de: 'Aufgabe im Netzwerk', en: 'Network Role' },
          value: entry.description,
        },
        {
          label: { de: 'Sicherheit / Kategorie', en: 'Security / Category' },
          value:
            entry.security === 'encrypted'
              ? { de: 'Verschlüsselt', en: 'Encrypted' }
              : entry.security === 'cleartext'
                ? { de: 'Klartext (unverschlüsselt)', en: 'Cleartext (unencrypted)' }
                : { de: 'Netzwerk-Infrastruktur', en: 'Network Infrastructure' },
        },
      ],
      slots: [
        {
          kind: 'protocol',
          label: { de: 'Protokoll', en: 'Protocol' },
          correctKey: entry.id,
          options: buildProtocolOptions(entry, entries, rng),
        },
        {
          kind: 'osiLayer',
          label: { de: 'OSI-Schicht', en: 'OSI Layer' },
          correctKey: String(entry.osiLayer),
          options: buildLayerOptions(entry.osiLayer, rng),
        },
        hasRealPort
          ? {
              kind: 'port',
              label: { de: 'Standard-Port', en: 'Default Port' },
              correctKey: entry.portNumber,
              options: buildPortOptions(entry, entries, rng),
            }
          : {
              kind: 'pdu',
              label: { de: 'Daten-Einheit (PDU)', en: 'Data Unit (PDU)' },
              correctKey: pduGroup.key,
              options: pduOptions,
            },
      ],
    };
  });
}

/**
 * Mode 3: OSI-Turm-Sortierer.
 * Builds a balanced 10-card deck mixing protocols across L1–L7, devices, PDUs, and addressing concepts.
 */
export function generateTowerSorterDeck(
  entries: readonly OsiPortEntry[] = OSI_PORT_MATRIX,
  focus: OsiFocusFilter = 'all',
  count = 10,
  rng: () => number = Math.random,
  priorityIds?: readonly string[]
): OsiTowerItem[] {
  const filteredEntries = filterOsiEntries(entries, focus);
  const protoItems: OsiTowerItem[] = filteredEntries.map((e) => ({
    id: e.id,
    kind: 'protocol',
    label: { de: `${e.protocol}${e.portNumber !== 'Kein Port' && !e.portNumber.startsWith('IP-Proto') ? ` (Port ${e.portNumber})` : ''}`, en: `${e.protocol}${e.portNumber !== 'Kein Port' && !e.portNumber.startsWith('IP-Proto') ? ` (Port ${e.portNumber})` : ''}` },
    subtitle: e.description,
    osiLayer: e.osiLayer,
    explanation: {
      de: `${e.protocol} gehört zu ${e.osiLabel.de}. ${e.ihkTip.de}`,
      en: `${e.protocol} belongs to ${e.osiLabel.en}. ${e.ihkTip.en}`,
    },
  }));

  const extraPool =
    focus === 'infra-l1-l4'
      ? OSI_TOWER_EXTRA_ITEMS.filter((i) => i.osiLayer <= 4)
      : OSI_TOWER_EXTRA_ITEMS;

  const combined = [...protoItems, ...extraPool];
  const prioritySet = new Set(priorityIds ?? []);
  const prioritized = shuffleWithRng(
    combined.filter((i) => prioritySet.has(i.id)),
    rng
  );

  // Ensure layer diversity so player sorts across L1..L7 instead of getting 8 L7 cards in a row
  const restByLayer = new Map<number, OsiTowerItem[]>();
  for (const item of shuffleWithRng(
    combined.filter((i) => !prioritySet.has(i.id)),
    rng
  )) {
    const arr = restByLayer.get(item.osiLayer) ?? [];
    arr.push(item);
    restByLayer.set(item.osiLayer, arr);
  }

  const picked: OsiTowerItem[] = [...prioritized.slice(0, count)];
  const usedIds = new Set(picked.map((p) => p.id));

  let safety = 0;
  while (picked.length < count && safety < 20) {
    safety++;
    const layerOrder = shuffleWithRng([...restByLayer.keys()], rng);
    let addedInPass = false;
    for (const lk of layerOrder) {
      const bucket = restByLayer.get(lk);
      if (!bucket || bucket.length === 0) continue;
      const candidate = bucket.shift()!;
      if (!usedIds.has(candidate.id)) {
        usedIds.add(candidate.id);
        picked.push(candidate);
        addedInPass = true;
      }
      if (picked.length >= count) break;
    }
    if (!addedInPass) break;
  }

  return shuffleWithRng(picked, rng);
}

/**
 * Mode 4: Entspannter Schnell-Check (10 varied single-choice cards, zero timer).
 * Rotates through 7 distinct IHK question dimensions.
 */
export function generateQuickCheckDeck(
  entries: readonly OsiPortEntry[] = OSI_PORT_MATRIX,
  focus: OsiFocusFilter = 'all',
  count = 10,
  rng: () => number = Math.random,
  priorityIds?: readonly string[]
): QuickCheckCard[] {
  const filtered = filterOsiEntries(entries, focus);
  const pool = filtered.length >= 6 ? filtered : entries;
  const entryMap = new Map(entries.map((e) => [e.id, e]));
  const ordered = prioritizeEntries(pool, priorityIds, rng);

  const rotation: QuickCheckQuestionKind[] = [
    'port-of-proto',
    'transport-of-proto',
    'proto-of-port',
    'layer-of-proto',
    'secure-counterpart',
    'pdu-of-layer',
    'purpose-of-proto',
  ];

  const cards: QuickCheckCard[] = [];
  let cursor = 0;

  for (let i = 0; i < count; i++) {
    const desiredKind = rotation[i % rotation.length];
    const entry = ordered[cursor % ordered.length];
    cursor++;

    // Try desired kind, or adapt cleanly if entry lacks port/pair
    const hasRealPort = entry.portNumber !== 'Kein Port' && !entry.portNumber.startsWith('IP-Proto');

    if (desiredKind === 'secure-counterpart') {
      const cleartextPool = shuffleWithRng(
        pool.filter((e) => e.security === 'cleartext' && e.pairedProtocolId && entryMap.has(e.pairedProtocolId)),
        rng
      );
      const fallbackCleartext = shuffleWithRng(
        entries.filter((e) => e.security === 'cleartext' && e.pairedProtocolId && entryMap.has(e.pairedProtocolId)),
        rng
      );
      const target = cleartextPool[0] ?? fallbackCleartext[0];
      if (target && target.pairedProtocolId) {
        const secure = entryMap.get(target.pairedProtocolId)!;
        const distractors = shuffleWithRng(
          entries.filter((e) => e.id !== secure.id && e.id !== target.id && e.security === 'encrypted'),
          rng
        ).slice(0, 3);
        cards.push({
          id: `qc_${i}_${target.id}`,
          sourceId: target.id,
          kind: 'secure-counterpart',
          kindBadge: { de: 'Sicherheitspaar', en: 'Security Pair' },
          osiLayer: secure.osiLayer,
          prompt: {
            de: `Welche verschlüsselte Alternative ersetzt das unsichere Klartext-Protokoll ${target.protocol} (${target.portNumber})?`,
            en: `Which encrypted alternative replaces the cleartext protocol ${target.protocol} (${target.portNumber})?`,
          },
          contextLine: target.description,
          options: shuffleWithRng([secure, ...distractors], rng).map((o) => ({
            key: o.id,
            label: { de: `${o.protocol} · Port ${o.portNumber}`, en: `${o.protocol} · Port ${o.portNumber}` },
            sublabel: o.fullName,
          })),
          correctKey: secure.id,
          explanation: {
            de: `${secure.protocol} (${secure.port}) ersetzt unsicheres ${target.protocol} (${target.port}).`,
            en: `${secure.protocol} (${secure.port}) replaces insecure ${target.protocol} (${target.port}).`,
          },
          ihkTip: secure.ihkTip,
        });
        continue;
      }
    }

    if (desiredKind === 'pdu-of-layer') {
      const layerCandidates = focus === 'infra-l1-l4' ? OSI_LAYERS.filter((l) => l.layer <= 4) : OSI_LAYERS;
      const targetLayer = layerCandidates[Math.floor(rng() * layerCandidates.length)];
      const correctPdu = getDistinctPduGroup(targetLayer.layer);
      const allPdus = [
        getDistinctPduGroup(1),
        getDistinctPduGroup(2),
        getDistinctPduGroup(3),
        getDistinctPduGroup(4),
        getDistinctPduGroup(7),
      ];
      const distractors = shuffleWithRng(
        allPdus.filter((p) => p.key !== correctPdu.key),
        rng
      ).slice(0, 3);
      cards.push({
        id: `qc_${i}_pdu_l${targetLayer.layer}`,
        sourceId: `layer_${targetLayer.layer}`,
        kind: 'pdu-of-layer',
        kindBadge: { de: 'OSI & PDU', en: 'OSI & PDU' },
        osiLayer: targetLayer.layer,
        prompt: {
          de: `Wie heißt die Daten-Einheit (PDU) auf OSI-Schicht ${targetLayer.layer} (${targetLayer.name.de})?`,
          en: `What is the Protocol Data Unit (PDU) on OSI Layer ${targetLayer.layer} (${targetLayer.name.en})?`,
        },
        contextLine: targetLayer.summary,
        options: shuffleWithRng([correctPdu, ...distractors], rng).map((p) => ({
          key: p.key,
          label: p.label,
        })),
        correctKey: correctPdu.key,
        explanation: {
          de: `Schicht ${targetLayer.layer} (${targetLayer.name.de}) arbeitet mit „${targetLayer.pdu.de}“ — Adressierung: ${targetLayer.addressing.de}.`,
          en: `Layer ${targetLayer.layer} (${targetLayer.name.en}) uses "${targetLayer.pdu.en}" — addressing: ${targetLayer.addressing.en}.`,
        },
        ihkTip: targetLayer.ihkFocus,
      });
      continue;
    }

    if (desiredKind === 'port-of-proto' && hasRealPort) {
      cards.push({
        id: `qc_${i}_port_${entry.id}`,
        sourceId: entry.id,
        kind: 'port-of-proto',
        kindBadge: { de: 'Port-Wissen', en: 'Port Recall' },
        osiLayer: entry.osiLayer,
        prompt: {
          de: `Welcher Standard-Port gehört zu ${entry.protocol}?`,
          en: `Which default port belongs to ${entry.protocol}?`,
        },
        contextLine: entry.description,
        options: buildPortOptions(entry, entries, rng),
        correctKey: entry.portNumber,
        explanation: {
          de: `${entry.protocol} (${entry.fullName.de}) läuft auf ${entry.port}.`,
          en: `${entry.protocol} (${entry.fullName.en}) runs on ${entry.port}.`,
        },
        ihkTip: entry.ihkTip,
      });
      continue;
    }

    if (desiredKind === 'proto-of-port' && hasRealPort) {
      // Avoid ambiguous shared port 22 / 443 in reverse lookup by filtering distractors with same portNumber
      const distractors = shuffleWithRng(
        entries.filter((e) => e.id !== entry.id && e.portNumber !== entry.portNumber),
        rng
      ).slice(0, 3);
      cards.push({
        id: `qc_${i}_proto_${entry.id}`,
        sourceId: entry.id,
        kind: 'proto-of-port',
        kindBadge: { de: 'Port → Protokoll', en: 'Port → Protocol' },
        osiLayer: entry.osiLayer,
        prompt: {
          de: `Welches Protokoll steckt hinter Port ${entry.portNumber} (${getTransportShortLabel(entry.transport).de})?`,
          en: `Which protocol uses Port ${entry.portNumber} (${getTransportShortLabel(entry.transport).en})?`,
        },
        contextLine: entry.description,
        options: shuffleWithRng([entry, ...distractors], rng).map((o) => ({
          key: o.id,
          label: { de: o.protocol, en: o.protocol },
          sublabel: o.fullName,
        })),
        correctKey: entry.id,
        explanation: {
          de: `Port ${entry.portNumber} (${entry.transport}) gehört zu ${entry.protocol} (${entry.fullName.de}).`,
          en: `Port ${entry.portNumber} (${entry.transport}) belongs to ${entry.protocol} (${entry.fullName.en}).`,
        },
        ihkTip: entry.ihkTip,
      });
      continue;
    }

    if (desiredKind === 'transport-of-proto') {
      cards.push({
        id: `qc_${i}_tr_${entry.id}`,
        sourceId: entry.id,
        kind: 'transport-of-proto',
        kindBadge: { de: 'Transport-Check', en: 'Transport Check' },
        osiLayer: entry.osiLayer,
        prompt: {
          de: `Welches Transportprotokoll nutzt ${entry.protocol}?`,
          en: `Which transport protocol does ${entry.protocol} use?`,
        },
        contextLine: entry.description,
        options: (['TCP', 'UDP', 'TCP/UDP', 'NONE'] as OsiTransportType[]).map((tr) => ({
          key: tr,
          label: getTransportLocalized(tr),
        })),
        correctKey: entry.transport,
        explanation: {
          de: `${entry.protocol} verwendet ${getTransportLocalized(entry.transport).de} (${entry.port}).`,
          en: `${entry.protocol} uses ${getTransportLocalized(entry.transport).en} (${entry.port}).`,
        },
        ihkTip: entry.ihkTip,
      });
      continue;
    }

    if (desiredKind === 'layer-of-proto') {
      cards.push({
        id: `qc_${i}_osi_${entry.id}`,
        sourceId: entry.id,
        kind: 'layer-of-proto',
        kindBadge: { de: 'OSI-Zuordnung', en: 'OSI Layer' },
        osiLayer: entry.osiLayer,
        prompt: {
          de: `Auf welcher OSI-Schicht wird ${entry.protocol} eingeordnet?`,
          en: `Which OSI layer does ${entry.protocol} belong to?`,
        },
        contextLine: entry.description,
        options: buildLayerOptions(entry.osiLayer, rng),
        correctKey: String(entry.osiLayer),
        explanation: {
          de: `${entry.protocol} arbeitet auf ${entry.osiLabel.de} (${entry.port}).`,
          en: `${entry.protocol} operates at ${entry.osiLabel.en} (${entry.port}).`,
        },
        ihkTip: entry.ihkTip,
      });
      continue;
    }

    // Purpose of protocol
    const distractors = shuffleWithRng(
      entries.filter((e) => e.id !== entry.id && e.description.de !== entry.description.de),
      rng
    ).slice(0, 3);
    cards.push({
      id: `qc_${i}_purp_${entry.id}`,
      sourceId: entry.id,
      kind: 'purpose-of-proto',
      kindBadge: { de: 'Praxis-Zweck', en: 'Real-World Role' },
      osiLayer: entry.osiLayer,
      prompt: {
        de: `Wofür wird ${entry.protocol} (${entry.port}) im Netzwerk eingesetzt?`,
        en: `What is ${entry.protocol} (${entry.port}) used for in networks?`,
      },
      options: shuffleWithRng([entry, ...distractors], rng).map((o) => ({
        key: o.id,
        label: o.description,
      })),
      correctKey: entry.id,
      explanation: {
        de: `${entry.protocol} (${entry.fullName.de}): ${entry.description.de}.`,
        en: `${entry.protocol} (${entry.fullName.en}): ${entry.description.en}.`,
      },
      ihkTip: entry.ihkTip,
    });
  }

  return cards;
}
