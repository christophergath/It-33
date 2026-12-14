import { useCallback, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChefHat,
  Flame,
  Play,
  RotateCcw,
  Sparkles,
  Trash2,
  UtensilsCrossed,
} from 'lucide-react';
import { ArcadeGameShell } from '../../components/arcade/ArcadeGameShell';
import { audioEngine } from '../../engine/audioEngine';
import {
  SQL_KITCHEN_ORDERS,
  type SqlKitchenOrder,
} from '../../engine/arcadeGameData';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';

type GamePhase = 'title' | 'playing' | 'summary';

interface TileItem {
  uid: string;
  text: string;
}

const SHIFT_LENGTH = 8;

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildTilesForOrder(order: SqlKitchenOrder): TileItem[] {
  const raw = [...order.solution, ...order.distractors].map((text, idx) => ({
    uid: `${order.id}_tile_${idx}`,
    text,
  }));
  return shuffleArray(raw);
}

export function SqlKitchenGame() {
  const { state, recordArcadeResult } = useGameStore();
  const { language, l } = useTranslation();
  const isDe = language === 'de';
  const record = state.arcade.records['sql-kitchen'];

  const [phase, setPhase] = useState<GamePhase>('title');
  const [orders, setOrders] = useState<SqlKitchenOrder[]>(() =>
    shuffleArray(SQL_KITCHEN_ORDERS).slice(0, SHIFT_LENGTH)
  );
  const [orderIdx, setOrderIdx] = useState(0);
  const [allTiles, setAllTiles] = useState<TileItem[]>(() =>
    buildTilesForOrder(SQL_KITCHEN_ORDERS[0])
  );
  const [plateUids, setPlateUids] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [served, setServed] = useState(0);
  const [feedback, setFeedback] = useState<{
    tone: 'good' | 'bad';
    text: string;
  } | null>(null);
  const [runSummary, setRunSummary] = useState<{ xpAwarded: number; isNewHighScore: boolean } | null>(null);

  const currentOrder = orders[orderIdx];

  const startShift = useCallback(() => {
    audioEngine.playArcadeBell();
    const picked = shuffleArray(SQL_KITCHEN_ORDERS).slice(0, SHIFT_LENGTH);
    setOrders(picked);
    setOrderIdx(0);
    setAllTiles(buildTilesForOrder(picked[0]));
    setPlateUids([]);
    setScore(0);
    setStreak(0);
    setServed(0);
    setFeedback(null);
    setRunSummary(null);
    setPhase('playing');
  }, []);

  const finishShift = useCallback(
    (finalScore: number, finalServed: number) => {
      setPhase('summary');
      const xpEarned = Math.min(180, Math.max(15, Math.round(finalScore / 14)));
      const res = recordArcadeResult({
        gameId: 'sql-kitchen',
        score: finalScore,
        xpEarned,
        bestMetric: `${finalServed}/${SHIFT_LENGTH}`,
      });
      setRunSummary(res);
      audioEngine.playArcadeFanfare();
    },
    [recordArcadeResult]
  );

  const plateTiles = useMemo(
    () =>
      plateUids
        .map((uid) => allTiles.find((t) => t.uid === uid))
        .filter((t): t is TileItem => Boolean(t)),
    [plateUids, allTiles]
  );

  const trayTiles = useMemo(
    () => allTiles.filter((t) => !plateUids.includes(t.uid)),
    [allTiles, plateUids]
  );

  const handleAddTile = (uid: string) => {
    if (phase !== 'playing') return;
    audioEngine.playArcadeSwitch(plateUids.length);
    setFeedback(null);
    setPlateUids((prev) => [...prev, uid]);
  };

  const handleRemoveTile = (uid: string) => {
    if (phase !== 'playing') return;
    audioEngine.playClick();
    setFeedback(null);
    setPlateUids((prev) => prev.filter((id) => id !== uid));
  };

  const handleClearPlate = () => {
    audioEngine.playClick();
    setFeedback(null);
    setPlateUids([]);
  };

  const handleServe = () => {
    if (!currentOrder || plateTiles.length === 0) return;
    const submitted = plateTiles.map((t) => t.text);
    const expected = currentOrder.solution;

    const isExact =
      submitted.length === expected.length &&
      submitted.every((val, i) => val === expected[i]);

    if (isExact) {
      audioEngine.playArcadePowerup();
      const nextStreak = streak + 1;
      const earned = 150 + nextStreak * 30 + currentOrder.difficulty * 25;
      const nextScore = score + earned;
      const nextServed = served + 1;
      setScore(nextScore);
      setStreak(nextStreak);
      setServed(nextServed);

      if (orderIdx + 1 >= orders.length) {
        finishShift(nextScore, nextServed);
      } else {
        const nextOrder = orders[orderIdx + 1];
        setOrderIdx((i) => i + 1);
        setAllTiles(buildTilesForOrder(nextOrder));
        setPlateUids([]);
        setFeedback({
          tone: 'good',
          text: isDe
            ? `Perfekt serviert (+${earned} Pkt.)! Neue Bestellung ist eingetroffen.`
            : `Served cleanly (+${earned} pts)! Next order is up.`,
        });
        window.setTimeout(() => audioEngine.playArcadeBell(), 160);
      }
    } else {
      audioEngine.playArcadeShield();
      setStreak(0);
      // Pinpoint first mismatching position to coach the learner
      let mismatchPos = 0;
      while (
        mismatchPos < expected.length &&
        mismatchPos < submitted.length &&
        submitted[mismatchPos] === expected[mismatchPos]
      ) {
        mismatchPos += 1;
      }

      let hint: string;
      if (submitted.length < expected.length && mismatchPos === submitted.length) {
        hint = isDe
          ? `Da fehlt noch mindestens ein Baustein (erwartet: ${expected.length} Bausteine).`
          : `Missing at least one clause (expected ${expected.length} tiles).`;
      } else if (submitted.length > expected.length && mismatchPos === expected.length) {
        hint = isDe
          ? `Zu viele Bausteine! Eine echte SQL-Abfrage braucht hier genau ${expected.length} Teile.`
          : `Too many tiles! This query needs exactly ${expected.length} clauses.`;
      } else {
        hint = isDe
          ? `Baustein #${mismatchPos + 1} passt noch nicht (Tipp: beginnt mit „${expected[mismatchPos].split(' ')[0]}“).`
          : `Clause #${mismatchPos + 1} isn't right yet (hint: starts with “${expected[mismatchPos].split(' ')[0]}”).`;
      }

      setFeedback({ tone: 'bad', text: hint });
    }
  };

  return (
    <ArcadeGameShell
      title="SQL Kitchen"
      subtitle={
        isDe
          ? 'Koche saubere SQL-Abfragen aus Klausel-Zutaten für deine Fachabteilungen'
          : 'Assemble crisp SQL queries from clause ingredients on order'
      }
      onRestart={phase !== 'title' ? startShift : undefined}
      hud={
        <>
          <span>
            {isDe ? 'Bestellung' : 'Order'} {Math.min(orderIdx + 1, orders.length)}/{orders.length}
          </span>
          <span className="text-slate-300 dark:text-slate-600">·</span>
          <span>
            {score.toLocaleString(isDe ? 'de-DE' : 'en-US')} {isDe ? 'Pkt.' : 'pts'}
          </span>
          {streak > 1 && (
            <>
              <span className="text-slate-300 dark:text-slate-600">·</span>
              <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                <Flame className="w-3.5 h-3.5" />×{streak}
              </span>
            </>
          )}
          {(record?.highScore ?? 0) > 0 && (
            <>
              <span className="text-slate-300 dark:text-slate-600">·</span>
              <span className="text-slate-500 dark:text-slate-400">
                Best {(record?.highScore ?? 0).toLocaleString(isDe ? 'de-DE' : 'en-US')}
              </span>
            </>
          )}
        </>
      }
    >
      {phase === 'title' && (
        <div className="surface-card rounded-3xl p-6 sm:p-10 text-center max-w-2xl mx-auto space-y-5">
          <div className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center bg-amber-500/12 text-amber-600 dark:text-amber-400">
            <ChefHat className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50">
              {isDe ? 'Order Up in der SQL-Küche!' : 'Order Up in SQL Kitchen!'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
              {isDe
                ? 'Vertrieb, HR und Controlling bestellen Daten-Abfragen. Klicke die richtigen SQL-Bausteine in der korrekten Reihenfolge auf deinen Teller — und lass die falschen Distraktoren liegen!'
                : 'Sales, HR, and Finance are calling in data orders. Click the right SQL clause tiles in exact order onto your serving plate — and skip the sneaky distractors!'}
            </p>
          </div>
          <button
            type="button"
            onClick={startShift}
            className="btn-accent px-7 py-3.5 rounded-2xl text-base font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{isDe ? '8er-Schicht starten' : 'Start 8-Order Shift'}</span>
          </button>
        </div>
      )}

      {phase === 'playing' && currentOrder && (
        <div className="max-w-3xl mx-auto space-y-4">
          {feedback && (
            <div
              className={`rounded-2xl px-4 py-3 text-xs sm:text-sm font-semibold flex items-center gap-2 border ${
                feedback.tone === 'good'
                  ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-800 dark:text-emerald-200'
                  : 'bg-rose-500/10 border-rose-500/25 text-rose-800 dark:text-rose-200'
              }`}
            >
              <CheckCircle2
                className={`w-4 h-4 shrink-0 ${
                  feedback.tone === 'good' ? 'text-emerald-500' : 'text-rose-500'
                }`}
              />
              <span>{feedback.text}</span>
            </div>
          )}

          {/* Customer Ticket */}
          <div className="surface-card rounded-3xl p-5 sm:p-6 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                {isDe ? 'Bestellung von' : 'Order from'} · {l(currentOrder.customer)}
              </span>
              <span>
                {isDe ? 'Schwierigkeit' : 'Difficulty'}: {'★'.repeat(currentOrder.difficulty)}
              </span>
            </div>
            <p className="font-display text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-slate-50 leading-snug">
              „{l(currentOrder.request)}“
            </p>
          </div>

          {/* Serving Plate (Assembled Query) */}
          <div className="surface-card rounded-3xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {isDe ? 'Dein SQL-Teller (Klick zum Entfernen)' : 'Serving Plate (Click to remove)'}
              </span>
              {plateTiles.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearPlate}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  {isDe ? 'Leeren' : 'Clear'}
                </button>
              )}
            </div>

            <div className="min-h-[82px] rounded-2xl bg-slate-950 text-emerald-300 p-4 font-mono text-sm flex flex-wrap items-center gap-2 border border-slate-800">
              {plateTiles.length === 0 ? (
                <span className="text-slate-500 text-xs sm:text-sm">
                  {isDe
                    ? '-- Klicke unten SQL-Bausteine an, um die Abfrage zusammenzustellen...'
                    : '-- Click SQL clause tiles below to build the query...'}
                </span>
              ) : (
                plateTiles.map((tile, idx) => (
                  <button
                    key={tile.uid}
                    type="button"
                    onClick={() => handleRemoveTile(tile.uid)}
                    className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-rose-500/25 border border-emerald-400/40 text-emerald-200 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                  >
                    <span className="text-emerald-400/70 mr-1.5">{idx + 1}.</span>
                    {tile.text}
                  </button>
                ))
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {isDe
                  ? `Hinweis: Diese Abfrage besteht aus ${currentOrder.solution.length} Bausteinen.`
                  : `Hint: This query uses ${currentOrder.solution.length} clauses.`}
              </span>
              <button
                type="button"
                disabled={plateTiles.length === 0}
                onClick={handleServe}
                className="btn-accent px-6 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-2 disabled:opacity-40 cursor-pointer"
              >
                <UtensilsCrossed className="w-4 h-4" />
                <span>{isDe ? 'Servieren' : 'Serve Query'}</span>
              </button>
            </div>
          </div>

          {/* Ingredient Tray */}
          <div className="surface-card rounded-3xl p-5 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isDe ? 'Zutaten-Theke (SQL-Bausteine)' : 'Ingredient Tray (SQL Clauses)'}
            </div>
            <div className="flex flex-wrap gap-2.5">
              {trayTiles.map((tile) => (
                <button
                  key={tile.uid}
                  type="button"
                  onClick={() => handleAddTile(tile.uid)}
                  className="min-h-[44px] px-4 py-2 rounded-xl surface-inset hover:bg-slate-200/80 dark:hover:bg-white/[0.1] border border-slate-200/90 dark:border-white/[0.09] font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 transition-transform active:scale-95 cursor-pointer"
                >
                  {tile.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {phase === 'summary' && (
        <div className="surface-card rounded-3xl p-6 sm:p-10 text-center max-w-xl mx-auto space-y-5">
          <div className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center bg-amber-500/12 text-amber-600 dark:text-amber-400">
            <Sparkles className="w-8 h-8" />
          </div>
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50">
              {isDe ? 'Küche blitzblank! Schicht geschafft' : 'Shift Complete, Chef!'}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {runSummary?.isNewHighScore
                ? isDe
                  ? 'Neuer Küchen-Highscore in SQL Kitchen!'
                  : 'New high score in SQL Kitchen!'
                : isDe
                  ? 'Alle Abteilungen haben saubere SQL-Ergebnisse bekommen.'
                  : 'Every department got clean SQL results.'}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 surface-inset rounded-2xl p-4 tabular-nums">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">{isDe ? 'Punkte' : 'Score'}</div>
              <div className="font-display text-xl font-extrabold text-slate-900 dark:text-slate-50">
                {score.toLocaleString(isDe ? 'de-DE' : 'en-US')}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">{isDe ? 'Serviert' : 'Served'}</div>
              <div className="font-display text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                {served}/{SHIFT_LENGTH}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Profil-XP</div>
              <div className="font-display text-xl font-extrabold text-[var(--accent-primary)]">
                +{runSummary?.xpAwarded ?? 0} XP
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={startShift}
            className="btn-accent px-7 py-3.5 rounded-2xl text-base font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{isDe ? 'Neue Schicht kochen' : 'Play Again'}</span>
          </button>
        </div>
      )}
    </ArcadeGameShell>
  );
}
