import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Clock, RotateCcw } from 'lucide-react';
import { OSI_PORT_MATRIX } from '../../data/osiPortMatrix';
import { audioEngine } from '../../engine/audioEngine';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import { StudyBuddyMascot } from '../../components/shared/StudyBuddyMascot';
import type { OsiPortEntry } from '../../types/games';

const ROUND_SIZE = 6;

function pickRoundEntries(): OsiPortEntry[] {
  // Ensure unique port labels in the round to prevent ambiguity (e.g., SSH & SFTP both port 22)
  const shuffled = [...OSI_PORT_MATRIX].sort(() => Math.random() - 0.5);
  const picked: OsiPortEntry[] = [];
  const usedPorts = new Set<string>();
  for (const item of shuffled) {
    if (!usedPorts.has(item.port)) {
      picked.push(item);
      usedPorts.add(item.port);
    }
    if (picked.length >= ROUND_SIZE) break;
  }
  return picked;
}

export function OsiPortMatcherGame() {
  const { setActiveView, recordMinigameReward } = useGameStore();
  const { t, l, language } = useTranslation();

  const [entries, setEntries] = useState<OsiPortEntry[]>(() => pickRoundEntries());
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [selectedProtoId, setSelectedProtoId] = useState<string | null>(null);
  const [selectedPort, setSelectedPort] = useState<string | null>(null);
  const [selectedOsi, setSelectedOsi] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [errorFlash, setErrorFlash] = useState(false);
  const [completed, setCompleted] = useState(false);
  const errorFlashTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (errorFlashTimerRef.current !== null) {
        window.clearTimeout(errorFlashTimerRef.current);
      }
    };
  }, []);

  const shuffledPorts = useMemo(
    () => [...entries].map((e) => ({ id: e.id, port: e.port })).sort(() => Math.random() - 0.5),
    [entries]
  );

  const osiLayers = [
    { layer: 7, label: { de: 'L7 · Anwendung (Application)', en: 'L7 · Application' } },
    { layer: 6, label: { de: 'L6 · Darstellung (Presentation)', en: 'L6 · Presentation' } },
    { layer: 4, label: { de: 'L4 · Transport (TCP/UDP)', en: 'L4 · Transport' } },
    { layer: 3, label: { de: 'L3 · Vermittlung (Network)', en: 'L3 · Network' } },
    { layer: 2, label: { de: 'L2 · Sicherung (Data Link)', en: 'L2 · Data Link' } },
  ];

  // Elapsed timer
  useEffect(() => {
    if (completed) return;
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [completed]);

  const evaluateTriple = useCallback(
    (protoId: string | null, port: string | null, osi: number | null) => {
      if (!protoId || !port || osi === null) return;
      const entry = entries.find((e) => e.id === protoId);
      if (!entry) return;

      if (entry.port === port && entry.osiLayer === osi) {
        audioEngine.playCorrect();
        const nextMatched = matchedIds.includes(entry.id)
          ? matchedIds
          : [...matchedIds, entry.id];
        setMatchedIds(nextMatched);
        setSelectedProtoId(null);
        setSelectedPort(null);
        setSelectedOsi(null);

        if (nextMatched.length === entries.length) {
          setCompleted(true);
          const speedBonus = Math.max(0, 60 - elapsedSec);
          const perfect = mistakes === 0;
          recordMinigameReward({
            gameId: 'osi-port',
            score: Math.round((entries.length / Math.max(entries.length, entries.length + mistakes)) * 100),
            durationSec: elapsedSec,
            xp: 90 + speedBonus + (perfect ? 50 : 0),
            credits: 45 + (perfect ? 35 : 0),
            perfectOsi: perfect,
            moduleId: 'M1',
            questionsCount: entries.length,
            correctCount: Math.max(1, entries.length - mistakes),
          });
        }
      } else {
        audioEngine.playWrong();
        setMistakes((m) => m + 1);
        setErrorFlash(true);
        if (errorFlashTimerRef.current !== null) {
          window.clearTimeout(errorFlashTimerRef.current);
        }
        errorFlashTimerRef.current = window.setTimeout(() => {
          setErrorFlash(false);
          setSelectedProtoId(null);
          setSelectedPort(null);
          setSelectedOsi(null);
          errorFlashTimerRef.current = null;
        }, 480);
      }
    },
    [elapsedSec, entries, matchedIds, mistakes, recordMinigameReward]
  );

  const handleSelectProto = (id: string) => {
    if (errorFlash) return;
    const nextProto = selectedProtoId === id ? null : id;
    if (!nextProto || !selectedPort || selectedOsi === null) audioEngine.playClick();
    setSelectedProtoId(nextProto);
    evaluateTriple(nextProto, selectedPort, selectedOsi);
  };

  const handleSelectPort = (port: string) => {
    if (errorFlash) return;
    const nextPort = selectedPort === port ? null : port;
    if (!selectedProtoId || !nextPort || selectedOsi === null) audioEngine.playClick();
    setSelectedPort(nextPort);
    evaluateTriple(selectedProtoId, nextPort, selectedOsi);
  };

  const handleSelectOsi = (layer: number) => {
    if (errorFlash) return;
    const nextOsi = selectedOsi === layer ? null : layer;
    if (!selectedProtoId || !selectedPort || nextOsi === null) audioEngine.playClick();
    setSelectedOsi(nextOsi);
    evaluateTriple(selectedProtoId, selectedPort, nextOsi);
  };

  const startNewRound = useCallback(() => {
    audioEngine.playClick();
    if (errorFlashTimerRef.current !== null) {
      window.clearTimeout(errorFlashTimerRef.current);
      errorFlashTimerRef.current = null;
    }
    setErrorFlash(false);
    setEntries(pickRoundEntries());
    setMatchedIds([]);
    setSelectedProtoId(null);
    setSelectedPort(null);
    setSelectedOsi(null);
    setMistakes(0);
    setElapsedSec(0);
    setCompleted(false);
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setActiveView('game-hub')}
          className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('backToHub')}
        </button>

        <div className="flex items-center gap-5 text-xs font-mono">
          <span className="text-emerald-600 dark:text-emerald-400 tabular-nums font-semibold">
            {t('matchedPairs')}: {matchedIds.length}/{entries.length}
          </span>
          <span className="text-rose-600 dark:text-rose-400 tabular-nums font-semibold">
            {t('mistakes')}: {mistakes}
          </span>
          <span className="inline-flex items-center gap-1 text-sky-600 dark:text-cyan-400 tabular-nums font-semibold">
            <Clock className="w-3.5 h-3.5" />
            {elapsedSec}s
          </span>
        </div>
      </div>

      {completed ? (
        <div className="surface-card p-8 rounded-3xl space-y-5 text-center max-w-xl mx-auto">
          <div className="flex justify-center">
            <StudyBuddyMascot size={72} mood={mistakes === 0 ? 'celebrate' : 'happy'} />
          </div>
          <div>
            <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-slate-100">
              {mistakes === 0 ? t('perfectRound') : t('sessionComplete')}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 font-mono">
              {entries.length}/{entries.length} · {elapsedSec}s · {mistakes} {t('mistakes')}
            </p>
          </div>
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setActiveView('game-hub')}
              className="btn-secondary px-4 py-2 rounded-xl text-sm cursor-pointer"
            >
              {t('backToHub')}
            </button>
            <button
              type="button"
              onClick={startNewRound}
              className="btn-accent px-5 py-2 rounded-xl text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              {t('playAgain')}
            </button>
          </div>
        </div>
      ) : (
        <div
          className={`surface-card p-6 rounded-3xl transition-colors ${
            errorFlash ? 'border-rose-500 ring-2 ring-rose-500/25' : ''
          }`}
        >
          {errorFlash && (
            <div className="mb-4 px-3.5 py-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs font-medium text-rose-700 dark:text-rose-300 text-center">
              {language === 'de'
                ? 'Passt noch nicht ganz — probiere eine andere Kombination!'
                : 'Not quite a match — try another combination!'}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Column 1: Protocols */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 pb-2 border-b border-slate-200/80 dark:border-white/[0.06]">
                {t('selectProtocol')}
              </div>
              {entries.map((entry) => {
                const isMatched = matchedIds.includes(entry.id);
                const isSelected = selectedProtoId === entry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    disabled={isMatched || errorFlash}
                    onClick={() => handleSelectProto(entry.id)}
                    className={`w-full p-3.5 rounded-2xl border text-left transition-colors cursor-pointer disabled:cursor-default ${
                      isMatched
                        ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-300 opacity-60'
                        : isSelected
                          ? 'bg-[var(--accent-soft)] border-[var(--accent-primary)] text-slate-900 dark:text-slate-50'
                          : 'surface-inset text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/[0.18]'
                    }`}
                  >
                    <div className="font-mono text-sm font-bold">{entry.protocol}</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      {l(entry.description)}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Column 2: Ports */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 pb-2 border-b border-slate-200/80 dark:border-white/[0.06]">
                {t('selectPort')}
              </div>
              {shuffledPorts.map((item) => {
                const isMatched = matchedIds.includes(item.id);
                const isSelected = selectedPort === item.port;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={isMatched || errorFlash}
                    onClick={() => handleSelectPort(item.port)}
                    className={`w-full p-3.5 rounded-2xl border text-left font-mono text-sm transition-colors cursor-pointer disabled:cursor-default ${
                      isMatched
                        ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-300 opacity-60'
                        : isSelected
                          ? 'bg-[var(--accent-soft)] border-[var(--accent-primary)] text-slate-900 dark:text-slate-50'
                          : 'surface-inset text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/[0.18]'
                    }`}
                  >
                    {item.port}
                  </button>
                );
              })}
            </div>

            {/* Column 3: OSI Layers */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 pb-2 border-b border-slate-200/80 dark:border-white/[0.06]">
                {t('selectOsi')}
              </div>
              {osiLayers.map((osi) => {
                const isSelected = selectedOsi === osi.layer;
                return (
                  <button
                    key={osi.layer}
                    type="button"
                    disabled={errorFlash}
                    onClick={() => handleSelectOsi(osi.layer)}
                    className={`w-full p-3.5 rounded-2xl border text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${
                      isSelected
                        ? 'bg-[var(--accent-soft)] border-[var(--accent-primary)] text-slate-900 dark:text-slate-50'
                        : 'surface-inset text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/[0.18]'
                    }`}
                  >
                    <span className="font-mono">{l(osi.label)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
