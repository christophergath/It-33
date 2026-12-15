import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Globe,
  Network,
  Package,
  XCircle,
} from 'lucide-react';
import { OSI_LAYERS, OSI_PORT_MATRIX } from '../../data/osiPortMatrix';
import { generateTowerSorterDeck } from '../../engine/osiPortEngine';
import { audioEngine } from '../../engine/audioEngine';
import { useTranslation } from '../../i18n/useTranslation';
import { getLayerTheme } from './OsiLayerVisuals';
import type { OsiFocusFilter, OsiTowerCardKind, OsiTowerItem } from '../../types/games';
import type { OsiRoundCompletePayload } from './OsiMatrixBoard';

interface OsiTowerSorterBoardProps {
  focus: OsiFocusFilter;
  priorityIds?: string[];
  roundKey: number;
  onComplete: (payload: OsiRoundCompletePayload) => void;
}

function getKindMeta(kind: OsiTowerCardKind, lang: 'de' | 'en') {
  switch (kind) {
    case 'protocol':
      return {
        label: lang === 'de' ? 'Protokoll' : 'Protocol',
        icon: Globe,
      };
    case 'device':
      return {
        label: lang === 'de' ? 'Netzwerkgerät' : 'Hardware Device',
        icon: Cpu,
      };
    case 'pdu':
      return {
        label: lang === 'de' ? 'Daten-Einheit (PDU)' : 'Data Unit (PDU)',
        icon: Package,
      };
    case 'addressing':
      return {
        label: lang === 'de' ? 'Adressierung / Aufgabe' : 'Addressing / Role',
        icon: Network,
      };
  }
}

export function OsiTowerSorterBoard({
  focus,
  priorityIds,
  roundKey,
  onComplete,
}: OsiTowerSorterBoardProps) {
  const { l, language } = useTranslation();
  const [deck, setDeck] = useState<OsiTowerItem[]>(() =>
    generateTowerSorterDeck(OSI_PORT_MATRIX, focus, 10, Math.random, priorityIds)
  );
  const [index, setIndex] = useState(0);
  const [pickedLayer, setPickedLayer] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [placedCounts, setPlacedCounts] = useState<Record<number, number>>({});
  const [weakLabels, setWeakLabels] = useState<{ id: string; label: string; detail: string }[]>([]);

  useEffect(() => {
    setDeck(generateTowerSorterDeck(OSI_PORT_MATRIX, focus, 10, Math.random, priorityIds));
    setIndex(0);
    setPickedLayer(null);
    setCorrectCount(0);
    setMistakes(0);
    setPlacedCounts({});
    setWeakLabels([]);
  }, [focus, priorityIds, roundKey]);

  const card = deck[index];
  if (!card) return null;

  const isAnswered = pickedLayer !== null;
  const isCorrect = pickedLayer === card.osiLayer;
  const kindMeta = getKindMeta(card.kind, language);
  const KindIcon = kindMeta.icon;

  const handleSelectLayer = (layerNum: number) => {
    if (isAnswered) return;
    setPickedLayer(layerNum);
    setPlacedCounts((prev) => ({
      ...prev,
      [card.osiLayer]: (prev[card.osiLayer] ?? 0) + 1,
    }));

    if (layerNum === card.osiLayer) {
      audioEngine.playCorrect();
      setCorrectCount((c) => c + 1);
    } else {
      audioEngine.playWrong();
      setMistakes((m) => m + 1);
      setWeakLabels((prev) => [
        ...prev,
        {
          id: card.id,
          label: l(card.label),
          detail: `OSI L${card.osiLayer} · ${l(card.explanation)}`,
        },
      ]);
    }
  };

  const handleNext = () => {
    audioEngine.playClick();
    if (index + 1 >= deck.length) {
      onComplete({
        total: deck.length,
        correctFirstTry: correctCount,
        mistakes,
        weakIds: weakLabels.map((w) => w.id),
        weakLabels,
      });
      return;
    }
    setIndex((i) => i + 1);
    setPickedLayer(null);
  };

  return (
    <div className="space-y-4">
      {/* Progress Header */}
      <div className="surface-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
            {language === 'de'
              ? `Karte ${index + 1} von ${deck.length} · Protokolle, Geräte, PDUs & Adressen`
              : `Card ${index + 1} of ${deck.length} · Protocols, Devices, PDUs & Addressing`}
          </div>
          <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
            {language === 'de'
              ? 'Klicke rechts auf die passende Etage im 7-Schichten-OSI-Turm.'
              : 'Click the matching floor in the 7-layer OSI tower.'}
          </div>
        </div>
        <div className="font-mono text-xs font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
          {correctCount}/{index + (isAnswered ? 1 : 0)}{' '}
          {language === 'de' ? 'Treffer' : 'correct'}
        </div>
      </div>

      {/* Main Split: Active Card (Left) + Interactive 7-Floor Tower (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Current Item Card + Explanation */}
        <div className="lg:col-span-5 space-y-4">
          <div className="surface-card rounded-3xl p-6 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-700 dark:text-sky-300">
              <KindIcon className="w-4 h-4" />
              <span>{kindMeta.label}</span>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50 leading-snug">
                {l(card.label)}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {l(card.subtitle)}
              </p>
            </div>

            {!isAnswered ? (
              <div className="pt-2 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200/75 dark:border-white/[0.06]">
                {language === 'de'
                  ? 'Wähle eine der 7 Etagen (L7 bis L1) im OSI-Turm aus — ganz ohne Zeitdruck.'
                  : 'Pick one of the 7 OSI layers (L7 to L1) on the tower — take your time.'}
              </div>
            ) : (
              <div
                className={`rounded-2xl border p-4 space-y-2.5 ${
                  isCorrect
                    ? 'bg-emerald-500/10 border-emerald-500/35'
                    : 'bg-rose-500/10 border-rose-500/35'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-bold">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span className="text-emerald-800 dark:text-emerald-200">
                        {language === 'de'
                          ? `Volltreffer — Schicht L${card.osiLayer}!`
                          : `Spot on — Layer L${card.osiLayer}!`}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                      <span className="text-rose-800 dark:text-rose-200">
                        {language === 'de'
                          ? `Richtig ist Schicht L${card.osiLayer}`
                          : `Correct answer is Layer L${card.osiLayer}`}
                      </span>
                    </>
                  )}
                </div>

                <p className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed">
                  {l(card.explanation)}
                </p>

                <button
                  type="button"
                  onClick={handleNext}
                  className="btn-accent w-full py-2.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer mt-1"
                >
                  <span>
                    {index + 1 >= deck.length
                      ? language === 'de'
                        ? 'Auswertung anzeigen'
                        : 'View Summary'
                      : language === 'de'
                        ? 'Nächste Karte'
                        : 'Next Card'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right: 7-Floor Interactive OSI Tower */}
        <div className="lg:col-span-7 space-y-2">
          {OSI_LAYERS.map((layer) => {
            const theme = getLayerTheme(layer.layer);
            const isTarget = layer.layer === card.osiLayer;
            const isPicked = layer.layer === pickedLayer;
            const countPlaced = placedCounts[layer.layer] ?? 0;

            let floorStyle =
              'surface-card hover:border-slate-300 dark:hover:border-white/[0.2]';
            if (isAnswered) {
              if (isTarget) {
                floorStyle =
                  'bg-emerald-500/15 border-emerald-500 ring-2 ring-emerald-500/25';
              } else if (isPicked && !isCorrect) {
                floorStyle =
                  'bg-rose-500/15 border-rose-500 ring-2 ring-rose-500/20';
              } else {
                floorStyle = 'surface-card opacity-55';
              }
            }

            return (
              <button
                key={layer.layer}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectLayer(layer.layer)}
                className={`w-full text-left rounded-2xl border p-3.5 transition-all cursor-pointer disabled:cursor-default ${floorStyle}`}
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
                        <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
                          {l(layer.name)}
                        </span>
                        <span className="text-xs text-slate-400 dark:text-slate-500 hidden sm:inline">
                          {layer.englishTechName.replace(' Layer', '')}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {isAnswered
                          ? `${l(layer.pdu)} · ${l(layer.addressing)}`
                          : l(layer.mnemonicWord)}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {countPlaced > 0 && (
                      <span className="font-mono text-[11px] font-semibold tabular-nums text-slate-400 dark:text-slate-500">
                        ×{countPlaced}
                      </span>
                    )}
                    {isAnswered && isTarget && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    )}
                    {isAnswered && isPicked && !isCorrect && (
                      <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
