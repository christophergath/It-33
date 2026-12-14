import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Flame,
  Lock,
  Newspaper,
  Sparkles,
  Unlock,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  canUnlockOsiLayer,
  computeBulkGeneratorPurchase,
  computeOfflineEarnings,
  computeOsiBaseBps,
  computeOsiLayerBps,
  computeOsiStats,
  getComboTier,
  hasOsiUpgrade,
  isOsiUpgradeRevealed,
  isOsiUpgradeUnlockable,
  OSI_COMEDY_TICKER,
  OSI_GENERATORS,
  OSI_INCIDENTS,
  OSI_SORT_CHALLENGES,
  OSI_UPGRADES,
  type OsiBuyMode,
  type OsiIncidentDef,
  type OsiSortItem,
  type OsiUpgradeCategory,
  type OsiUpgradeDef,
} from '../../engine/osiClickerEngine';
import { formatBytesCompact } from '../../engine/arcadeCatalog';
import { audioEngine } from '../../engine/audioEngine';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import { ArcadeGameShell } from '../../components/arcade/ArcadeGameShell';
import {
  OsiReactorCanvas,
  type OsiReactorHandle,
} from '../../components/arcade/OsiReactorCanvas';
import { StudioSegmentedTabs } from '../../components/shared/StudioPrimitives';
import type { OsiClickerSaveState } from '../../types/core';

interface ActiveChallenge {
  purpose: 'unlock-layer' | 'golden-overdrive' | 'incident-fix' | 'quiz-turbo';
  targetLayer?: number;
  incident?: OsiIncidentDef;
  item: OsiSortItem;
  feedback?: { correct: boolean; message: string };
}

interface ActiveIncidentBanner {
  incident: OsiIncidentDef;
  remainingSec: number;
}

const LAYER_SHORT_NAMES: Record<number, { de: string; en: string }> = {
  1: { de: 'L1 Bitübertragung', en: 'L1 Physical' },
  2: { de: 'L2 Sicherung', en: 'L2 Data Link' },
  3: { de: 'L3 Vermittlung', en: 'L3 Network' },
  4: { de: 'L4 Transport', en: 'L4 Transport' },
  5: { de: 'L5 Sitzung', en: 'L5 Session' },
  6: { de: 'L6 Darstellung', en: 'L6 Presentation' },
  7: { de: 'L7 Anwendung', en: 'L7 Application' },
};

function pickRandomOsiChallenge(preferredLayer?: number, excludeId?: string): OsiSortItem {
  const basePool = OSI_SORT_CHALLENGES.filter((c) => c.id !== excludeId);
  if (preferredLayer && Math.random() < 0.65) {
    const layerPool = basePool.filter((c) => c.layer === preferredLayer);
    if (layerPool.length > 0) {
      return layerPool[Math.floor(Math.random() * layerPool.length)];
    }
  }
  return basePool[Math.floor(Math.random() * basePool.length)] ?? OSI_SORT_CHALLENGES[0];
}

export function OsiCookieClickerGame() {
  const { state, saveOsiClickerState, pushToast } = useGameStore();
  const { l, language } = useTranslation();
  const isDe = language === 'de';

  const [sim, setSim] = useState<OsiClickerSaveState>(() => ({
    ...state.arcade.osiClicker,
    generators: { ...state.arcade.osiClicker.generators },
    unlockedLayers: [...state.arcade.osiClicker.unlockedLayers],
    purchasedUpgrades: [...(state.arcade.osiClicker.purchasedUpgrades ?? [])],
  }));
  const simRef = useRef(sim);
  simRef.current = sim;

  const reactorRef = useRef<OsiReactorHandle | null>(null);

  // Live arcade mechanics state
  const [overdriveSec, setOverdriveSec] = useState(0);
  const overdriveRef = useRef(0);
  overdriveRef.current = overdriveSec;

  const [combo, setCombo] = useState(0);
  const comboRef = useRef(0);
  comboRef.current = combo;
  const lastClickAtRef = useRef(0);

  const [goldenFlying, setGoldenFlying] = useState(false);
  const [clicksToGolden, setClicksToGolden] = useState(0);
  const [quizCooldownSec, setQuizCooldownSec] = useState(0);
  const [incidentBanner, setIncidentBanner] = useState<ActiveIncidentBanner | null>(null);
  const [challenge, setChallenge] = useState<ActiveChallenge | null>(null);

  // Offline earnings welcome banner
  const [offlineBanner, setOfflineBanner] = useState<{
    elapsedSeconds: number;
    earnedBytes: number;
  } | null>(() => {
    const result = computeOfflineEarnings(state.arcade.osiClicker, Date.now());
    return result.earnedBytes >= 10 ? result : null;
  });

  // Comedy news ticker
  const [tickerIdx, setTickerIdx] = useState(0);

  // Right-side Dual-Tab Arsenal state
  const [arsenalTab, setArsenalTab] = useState<'upgrades' | 'generators'>('generators');
  const [upgradeFilter, setUpgradeFilter] = useState<'all' | OsiUpgradeCategory>('all');
  const [buyMode, setBuyMode] = useState<OsiBuyMode>('1');
  const [showOwnedUpgrades, setShowOwnedUpgrades] = useState(false);

  const stats = useMemo(() => computeOsiStats(sim), [sim]);
  const statsRef = useRef(stats);
  statsRef.current = stats;

  const comboTier = useMemo(() => getComboTier(combo), [combo]);
  const comboTierRef = useRef(comboTier);
  comboTierRef.current = comboTier;

  const activeBpsMultiplier = overdriveSec > 0 ? 7 : 1;
  const activeBps = stats.baseBps * activeBpsMultiplier;
  const activeClickPower = Math.max(
    1,
    Math.round(stats.clickPower * comboTier.multiplier * (overdriveSec > 0 ? 7 : 1))
  );

  const droneCount = hasOsiUpgrade(sim, 'up_fips_drone_2')
    ? 3
    : hasOsiUpgrade(sim, 'up_fips_drone_1')
      ? 1
      : 0;

  const highestUnlockedLayer = Math.max(1, ...sim.unlockedLayers);

  // Filtered progressive comedy ticker headlines
  const eligibleHeadlines = useMemo(() => {
    const pool = OSI_COMEDY_TICKER.filter((item) => item.minLayer <= highestUnlockedLayer);
    return pool.length > 0 ? pool : OSI_COMEDY_TICKER;
  }, [highestUnlockedLayer]);

  const currentHeadline = eligibleHeadlines[tickerIdx % eligibleHeadlines.length];

  // Rotate comedy ticker every 7.5s
  useEffect(() => {
    const id = window.setInterval(() => {
      setTickerIdx((prev) => prev + 1);
    }, 7500);
    return () => window.clearInterval(id);
  }, []);

  // Main 10 Hz simulation loop: passive BPS, overdrive timer, quiz cooldown, combo decay, incident countdown
  useEffect(() => {
    const timer = window.setInterval(() => {
      const current = simRef.current;
      const bps = computeOsiBaseBps(current);
      const now = performance.now();

      // Overdrive countdown
      setOverdriveSec((prev) => {
        const mult = prev > 0 ? 7 : 1;
        if (bps > 0) {
          const delta = (bps * mult) / 10;
          setSim((s) => ({
            ...s,
            bytes: s.bytes + delta,
            totalBytes: s.totalBytes + delta,
          }));
        }
        return prev > 0 ? Math.max(0, Number((prev - 0.1).toFixed(1))) : 0;
      });

      // Quiz cooldown tick
      setQuizCooldownSec((prev) => (prev > 0 ? Math.max(0, Number((prev - 0.1).toFixed(1))) : 0));

      // Gentle combo-fever decay after 1.6s without clicking
      const decayGraceMs = hasOsiUpgrade(current, 'up_caffeine_fever') ? 2600 : 1600;
      if (comboRef.current > 0 && now - lastClickAtRef.current > decayGraceMs) {
        setCombo((prev) => Math.max(0, prev - 2));
      }

      // Active incident banner countdown (pauses while player is answering the incident quiz)
      setIncidentBanner((prev) => {
        if (!prev) return null;
        const nextRem = Number((prev.remainingSec - 0.1).toFixed(1));
        if (nextRem <= 0) {
          return null;
        }
        return { ...prev, remainingSec: nextRem };
      });
    }, 100);

    return () => window.clearInterval(timer);
  }, []);

  // Auto-clicker drone loop (Mk.I = 2/s, Mk.II = 5/s)
  useEffect(() => {
    const cps = stats.autoClicksPerSec;
    if (cps <= 0) return;

    const intervalMs = Math.max(160, Math.round(1000 / cps));
    const timer = window.setInterval(() => {
      const s = statsRef.current;
      const mult = overdriveRef.current > 0 ? 7 : 1;
      const isCrit = s.autoCanCrit && Math.random() < s.critChance;
      const gained = Math.max(
        1,
        Math.round(s.clickPower * mult * (isCrit ? s.critMultiplier : 1))
      );

      setSim((prev) => ({
        ...prev,
        bytes: prev.bytes + gained,
        totalBytes: prev.totalBytes + gained,
      }));

      reactorRef.current?.triggerDroneZap(
        isCrit ? `CRIT +${formatBytesCompact(gained)}` : `+${formatBytesCompact(gained)}`,
        isCrit ? 'crit' : 'drone'
      );
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [stats.autoClicksPerSec]);

  // Periodic Golden Packet comet spawner
  useEffect(() => {
    const intervalMs = Math.round(36000 * stats.goldenIntervalScale);
    const timer = window.setInterval(() => {
      if (simRef.current.totalClicks >= 10 && !challenge) {
        setGoldenFlying(true);
        audioEngine.playArcadeBell();
      }
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [stats.goldenIntervalScale, challenge]);

  // Periodic Comedy Datacenter Incident spawner (every 58s once player has >= 25 bytes)
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (simRef.current.totalBytes < 25) return;
      setIncidentBanner((existing) => {
        if (existing) return existing;
        const maxLayer = Math.max(1, ...simRef.current.unlockedLayers);
        const eligible = OSI_INCIDENTS.filter((inc) => inc.layer <= Math.min(7, maxLayer + 1));
        const pool = eligible.length > 0 ? eligible : OSI_INCIDENTS;
        const picked = pool[Math.floor(Math.random() * pool.length)];
        audioEngine.playArcadeIncidentAlert();
        return { incident: picked, remainingSec: 18 };
      });
    }, 58000);
    return () => window.clearInterval(timer);
  }, []);

  // Throttled autosave every 4s + flush on unmount (always stamping lastSavedAt)
  useEffect(() => {
    const flushSave = () => {
      saveOsiClickerState({ ...simRef.current, lastSavedAt: Date.now() }, 0);
    };
    const interval = window.setInterval(flushSave, 4000);
    return () => {
      window.clearInterval(interval);
      flushSave();
    };
  }, [saveOsiClickerState]);

  const handleClaimOffline = () => {
    if (!offlineBanner) return;
    audioEngine.playArcadeCash();
    const next: OsiClickerSaveState = {
      ...simRef.current,
      bytes: simRef.current.bytes + offlineBanner.earnedBytes,
      totalBytes: simRef.current.totalBytes + offlineBanner.earnedBytes,
      lastSavedAt: Date.now(),
    };
    setSim(next);
    saveOsiClickerState(next, 0);
    setOfflineBanner(null);
  };

  const handleCoreClick = useCallback(
    (normX: number, normY: number) => {
      const now = performance.now();
      const s = statsRef.current;
      const feverStep = s.feverGainMult;

      const prevCombo = comboRef.current;
      const nextCombo =
        now - lastClickAtRef.current < 1600 ? Math.min(60, prevCombo + feverStep) : feverStep;
      lastClickAtRef.current = now;
      setCombo(nextCombo);

      const prevTier = getComboTier(prevCombo);
      const nextTier = getComboTier(nextCombo);
      if (nextTier.isFever && !prevTier.isFever) {
        audioEngine.playArcadeOverdriveDrop();
      }

      // Roll Crit / Mega-Crit (Fever doubles crit chance!)
      const feverCritBoost = nextTier.isFever ? 2 : 1;
      const roll = Math.random();
      const megaThreshold = s.megaCritChance * feverCritBoost;
      const critThreshold = megaThreshold + s.critChance * feverCritBoost;

      let hitKind: 'normal' | 'crit' | 'mega' = 'normal';
      let critMult = 1;
      if (roll < megaThreshold) {
        hitKind = 'mega';
        critMult = s.megaCritMultiplier;
        audioEngine.playArcadeCrit(true);
      } else if (roll < critThreshold) {
        hitKind = 'crit';
        critMult = s.critMultiplier;
        audioEngine.playArcadeCrit(false);
      } else {
        audioEngine.playArcadePop(Math.floor(nextCombo / 3) % 8);
      }

      const overdriveMult = overdriveRef.current > 0 ? 7 : 1;
      const gained = Math.max(
        1,
        Math.round(s.clickPower * nextTier.multiplier * overdriveMult * critMult)
      );

      const label =
        hitKind === 'mega'
          ? `MEGA ×${s.megaCritMultiplier} +${formatBytesCompact(gained)}`
          : hitKind === 'crit'
            ? `CRIT ×${s.critMultiplier} +${formatBytesCompact(gained)}`
            : `+${formatBytesCompact(gained)}`;

      reactorRef.current?.triggerBurst(normX, normY, label, hitKind);

      // Active clicks gently reduce manual Quiz-Turbo cooldown
      setQuizCooldownSec((prev) => (prev > 0 ? Math.max(0, Number((prev - 0.4).toFixed(1))) : 0));

      setSim((prev) => ({
        ...prev,
        bytes: prev.bytes + gained,
        totalBytes: prev.totalBytes + gained,
        totalClicks: prev.totalClicks + 1,
        bestCombo: Math.max(prev.bestCombo ?? 0, nextCombo),
      }));

      setClicksToGolden((c) => {
        const threshold = hasOsiUpgrade(simRef.current, 'up_golden_radar') ? 26 : 38;
        if (c + 1 >= threshold) {
          setGoldenFlying(true);
          audioEngine.playArcadeBell();
          return 0;
        }
        return c + 1;
      });
    },
    []
  );

  const openChallenge = useCallback(
    (
      purpose: ActiveChallenge['purpose'],
      options?: { targetLayer?: number; incident?: OsiIncidentDef }
    ) => {
      audioEngine.playClick();
      if (purpose === 'incident-fix' && options?.incident) {
        const inc = options.incident;
        setChallenge({
          purpose,
          incident: inc,
          item: {
            id: inc.id,
            label: l(inc.headline).replace(/^ALARM:\s*|^ALERT:\s*/i, ''),
            kind: { de: 'LIVE-STÖRUNG', en: 'LIVE INCIDENT' },
            layer: inc.layer,
            hint: inc.hint,
          },
        });
        setIncidentBanner(null);
        return;
      }

      setChallenge({
        purpose,
        targetLayer: options?.targetLayer,
        item: pickRandomOsiChallenge(options?.targetLayer),
      });
    },
    [l]
  );

  const handleCatchGolden = useCallback(() => {
    setGoldenFlying(false);
    audioEngine.playArcadePowerup();
    openChallenge('golden-overdrive');
  }, [openChallenge]);

  const handleGoldenExpired = useCallback(() => {
    setGoldenFlying(false);
  }, []);

  const handleAnswerChallenge = (selectedLayer: number) => {
    if (!challenge) return;
    const isCorrect = selectedLayer === challenge.item.layer;

    if (!isCorrect) {
      audioEngine.playArcadeShield();
      setChallenge({
        ...challenge,
        feedback: {
          correct: false,
          message: `${isDe ? 'Richtig ist' : 'Correct is'} Layer ${challenge.item.layer}: ${l(challenge.item.hint)}`,
        },
      });
      return;
    }

    const s = statsRef.current;

    if (challenge.purpose === 'unlock-layer' && challenge.targetLayer) {
      audioEngine.playArcadeFanfare();
      const layerNum = challenge.targetLayer;
      const bonusBytes = Math.max(35, Math.round(s.baseBps * 8 * s.eventRewardMult));
      const next: OsiClickerSaveState = {
        ...simRef.current,
        unlockedLayers: Array.from(new Set([...simRef.current.unlockedLayers, layerNum])).sort(
          (a, b) => a - b
        ),
        solvedChallenges: simRef.current.solvedChallenges + 1,
        bytes: simRef.current.bytes + bonusBytes,
        totalBytes: simRef.current.totalBytes + bonusBytes,
        lastSavedAt: Date.now(),
      };
      setSim(next);
      saveOsiClickerState(next, 40);
      reactorRef.current?.triggerBurst(0.5, 0.5, `LAYER ${layerNum} ONLINE!`, 'golden');
      pushToast({
        type: 'success',
        title: isDe ? `OSI Layer ${layerNum} gezündet!` : `OSI Layer ${layerNum} Online!`,
        message: `+${formatBytesCompact(bonusBytes)} · +40 XP`,
      });
      setChallenge(null);
      return;
    }

    if (challenge.purpose === 'incident-fix' && challenge.incident) {
      audioEngine.playArcadeOverdriveDrop();
      const jackpot = Math.max(
        120,
        Math.round((s.baseBps * 30 + s.clickPower * 18) * s.eventRewardMult)
      );
      const next: OsiClickerSaveState = {
        ...simRef.current,
        bytes: simRef.current.bytes + jackpot,
        totalBytes: simRef.current.totalBytes + jackpot,
        solvedChallenges: simRef.current.solvedChallenges + 1,
        incidentsResolved: (simRef.current.incidentsResolved ?? 0) + 1,
        lastSavedAt: Date.now(),
      };
      setSim(next);
      saveOsiClickerState(next, 20);
      setOverdriveSec((prev) => Math.max(prev, 12));
      reactorRef.current?.triggerBurst(0.5, 0.45, `+${formatBytesCompact(jackpot)}!`, 'mega');
      pushToast({
        type: 'success',
        title: l(challenge.incident.successQuip),
        message: `+${formatBytesCompact(jackpot)} · ×7 Boost · +20 XP`,
      });
      setChallenge(null);
      return;
    }

    // Golden Packet Overdrive OR Manual Quiz-Turbo
    audioEngine.playArcadeOverdriveDrop();
    const isGolden = challenge.purpose === 'golden-overdrive';
    const bonusBytes = Math.max(
      isGolden ? 140 : 75,
      Math.round((s.baseBps * (isGolden ? 26 : 15) + s.clickPower * (isGolden ? 16 : 10)) * s.eventRewardMult)
    );
    const xpGain = isGolden ? 25 : 15;
    const duration = isGolden ? s.overdriveDurationSec : Math.round(s.overdriveDurationSec * 0.75);

    const next: OsiClickerSaveState = {
      ...simRef.current,
      bytes: simRef.current.bytes + bonusBytes,
      totalBytes: simRef.current.totalBytes + bonusBytes,
      solvedChallenges: simRef.current.solvedChallenges + 1,
      lastSavedAt: Date.now(),
    };
    setSim(next);
    saveOsiClickerState(next, xpGain);
    setOverdriveSec((prev) => Math.max(prev, duration));
    if (!isGolden) {
      setQuizCooldownSec(45);
    }
    reactorRef.current?.triggerBurst(0.5, 0.5, `×7 OVERDRIVE (${duration}s)`, 'golden');
    pushToast({
      type: 'success',
      title: isDe ? `×7 OSI-Overdrive aktiv (${duration}s)!` : `×7 OSI Overdrive Active (${duration}s)!`,
      message: `+${formatBytesCompact(bonusBytes)} · +${xpGain} XP`,
    });
    setChallenge(null);
  };

  const handleBuyGenerator = (layer: number) => {
    const owned = sim.generators[layer] ?? 0;
    const quote = computeBulkGeneratorPurchase(layer, owned, sim.bytes, buyMode);
    if (sim.bytes < quote.totalCost) return;

    audioEngine.playArcadeSwitch(layer);
    const next: OsiClickerSaveState = {
      ...sim,
      bytes: sim.bytes - quote.totalCost,
      generators: {
        ...sim.generators,
        [layer]: owned + quote.count,
      },
      lastSavedAt: Date.now(),
    };
    setSim(next);
    saveOsiClickerState(next, 0);
  };

  const handleBuyUpgrade = (up: OsiUpgradeDef) => {
    if (hasOsiUpgrade(sim, up.id)) return;
    if (!isOsiUpgradeUnlockable(sim, up) || sim.bytes < up.cost) return;

    audioEngine.playArcadeCash();
    const next: OsiClickerSaveState = {
      ...sim,
      bytes: sim.bytes - up.cost,
      purchasedUpgrades: [...(sim.purchasedUpgrades ?? []), up.id],
      lastSavedAt: Date.now(),
    };
    setSim(next);
    saveOsiClickerState(next, 10);
    reactorRef.current?.triggerBurst(0.5, 0.45, l(up.name), 'crit');
    pushToast({
      type: 'success',
      title: l(up.name),
      message: `${l(up.effectText)} · +10 XP`,
    });
  };

  const canOverclock = sim.unlockedLayers.includes(7) || sim.totalBytes >= 500_000;
  const handleOverclock = () => {
    if (!canOverclock) return;
    audioEngine.playArcadeFanfare();
    const next: OsiClickerSaveState = {
      bytes: 0,
      totalBytes: sim.totalBytes,
      totalClicks: sim.totalClicks,
      generators: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 },
      unlockedLayers: [1],
      solvedChallenges: sim.solvedChallenges,
      overclockLevel: sim.overclockLevel + 1,
      purchasedUpgrades: [],
      incidentsResolved: sim.incidentsResolved ?? 0,
      bestCombo: sim.bestCombo ?? 0,
      lastSavedAt: Date.now(),
    };
    setSim(next);
    setOverdriveSec(0);
    setCombo(0);
    saveOsiClickerState(next, 120);
    reactorRef.current?.triggerBurst(0.5, 0.5, `OVERCLOCK TIER ${next.overclockLevel}!`, 'mega');
    pushToast({
      type: 'levelup',
      title: isDe
        ? `Overclock Stufe ${next.overclockLevel} aktiviert!`
        : `Overclock Tier ${next.overclockLevel} Activated!`,
      message: isDe
        ? 'Dauerhaft +50 % Basis-Power · +120 Profil-XP'
        : 'Permanent +50% Base Power · +120 Profile XP',
    });
  };

  // Compute visible & affordable Power-Ups for Tab 1
  const upgradeBuckets = useMemo(() => {
    const owned: OsiUpgradeDef[] = [];
    const available: OsiUpgradeDef[] = [];
    const upcoming: OsiUpgradeDef[] = [];

    for (const up of OSI_UPGRADES) {
      if (hasOsiUpgrade(sim, up.id)) {
        owned.push(up);
      } else if (isOsiUpgradeUnlockable(sim, up)) {
        available.push(up);
      } else if (isOsiUpgradeRevealed(sim, up)) {
        upcoming.push(up);
      }
    }

    available.sort((a, b) => a.cost - b.cost);
    upcoming.sort((a, b) => a.cost - b.cost);

    const affordableCount = available.filter((u) => sim.bytes >= u.cost).length;
    return { owned, available, upcoming, affordableCount };
  }, [sim]);

  const filteredAvailableUpgrades = useMemo(
    () =>
      upgradeFilter === 'all'
        ? upgradeBuckets.available
        : upgradeBuckets.available.filter((u) => u.category === upgradeFilter),
    [upgradeBuckets.available, upgradeFilter]
  );

  const filteredUpcomingUpgrades = useMemo(
    () =>
      (upgradeFilter === 'all'
        ? upgradeBuckets.upcoming
        : upgradeBuckets.upcoming.filter((u) => u.category === upgradeFilter)
      ).slice(0, 3),
    [upgradeBuckets.upcoming, upgradeFilter]
  );

  const goldenClickGoal = hasOsiUpgrade(sim, 'up_golden_radar') ? 26 : 38;

  return (
    <ArcadeGameShell
      title="OSI Cookie Clicker"
      subtitle={
        isDe
          ? '60-FPS OSI-Reaktor, 28 IT-Power-Ups, Admin-Pannen & Protokoll-Zuordnung'
          : '60-FPS OSI Reactor, 28 IT Power-Ups, Admin Incidents & Protocol Sorting'
      }
      maxWidthClass="max-w-6xl"
      hud={
        <>
          <span className="font-mono font-bold text-slate-900 dark:text-slate-50 tabular-nums">
            {formatBytesCompact(sim.bytes)}
          </span>
          <span aria-hidden="true" className="text-slate-400">·</span>
          <span className="font-mono text-emerald-600 dark:text-emerald-400 tabular-nums">
            {formatBytesCompact(activeBps)}/s
          </span>
          <span aria-hidden="true" className="text-slate-400">·</span>
          <span className="font-mono text-slate-600 dark:text-slate-300 tabular-nums">
            {upgradeBuckets.owned.length}/{OSI_UPGRADES.length} {isDe ? 'Upgrades' : 'Upgrades'}
          </span>
        </>
      }
    >
      <div className="space-y-5">
        {/* Comedy Datacenter Live News Ticker */}
        <button
          type="button"
          onClick={() => setTickerIdx((prev) => prev + 1)}
          title={isDe ? 'Klicken für nächste Admin-Schlagzeile' : 'Click for next sysadmin headline'}
          className="w-full surface-card rounded-2xl px-4 py-2.5 flex items-center gap-3 text-left hover:border-[var(--accent-border)] transition-colors cursor-pointer"
        >
          <Newspaper
            className="w-4 h-4 shrink-0"
            style={{ color: 'var(--accent-primary)' }}
          />
          <span className="text-[11px] font-mono font-semibold text-slate-400 dark:text-slate-500 shrink-0">
            IT-33 LIVE
          </span>
          <span className="text-xs sm:text-[13px] font-medium text-slate-700 dark:text-slate-200 truncate flex-1">
            {l(currentHeadline.text)}
          </span>
          <span className="hidden sm:inline text-[11px] font-mono text-slate-400 shrink-0">
            {isDe ? 'Nächster Gag →' : 'Next →'}
          </span>
        </button>

        {/* Capped Offline Welcome-Back Banner */}
        {offlineBanner && (
          <div className="surface-card rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-emerald-500/35">
            <div className="min-w-0">
              <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {isDe ? 'Während du weg warst — dein Rack lief weiter!' : 'While you were away — your rack kept humming!'}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                {isDe
                  ? `Dein Rechenzentrum hat in ${Math.round(offlineBanner.elapsedSeconds / 60)} Min. heimlich ${formatBytesCompact(offlineBanner.earnedBytes)} geschaufelt — ohne abzubrennen.`
                  : `Your datacenter silently hauled ${formatBytesCompact(offlineBanner.earnedBytes)} over ${Math.round(offlineBanner.elapsedSeconds / 60)} min — without catching fire.`}
              </p>
            </div>
            <button
              type="button"
              onClick={handleClaimOffline}
              className="btn-accent px-4 py-2 rounded-xl text-xs font-bold shrink-0 cursor-pointer"
            >
              {isDe
                ? `+${formatBytesCompact(offlineBanner.earnedBytes)} einsammeln`
                : `Claim +${formatBytesCompact(offlineBanner.earnedBytes)}`}
            </button>
          </div>
        )}

        {/* Live Comedy Incident Alert Banner */}
        {incidentBanner && !challenge && (
          <div className="surface-card rounded-2xl px-4 py-3.5 border-amber-500/45 bg-amber-500/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="min-w-0 space-y-0.5">
                <div className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
                  {l(incidentBanner.incident.headline)}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {l(incidentBanner.incident.detail)} ·{' '}
                  <span className="font-mono font-semibold text-amber-600 dark:text-amber-400 tabular-nums">
                    {Math.ceil(incidentBanner.remainingSec)}s
                  </span>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => openChallenge('incident-fix', { incident: incidentBanner.incident })}
              className="btn-accent px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>{isDe ? 'Sofort patchen (Jackpot!)' : 'Hotfix Now (Jackpot!)'}</span>
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN: 60-FPS OSI Reactor + Combo Fever + Inline Quiz */}
          <div className="lg:col-span-5 space-y-4">
            <div className="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
              {/* Primary Telemetry Header */}
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <div className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-50 tabular-nums tracking-tight">
                    {formatBytesCompact(sim.bytes)}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      +{formatBytesCompact(activeBps)}/s
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      +{formatBytesCompact(activeClickPower)}/{isDe ? 'Klick' : 'Click'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {Math.round(stats.critChance * (comboTier.isFever ? 200 : 100))}% Crit
                    </span>
                  </div>
                </div>

                {sim.overclockLevel > 0 && (
                  <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                    OC ×{(1 + sim.overclockLevel * 0.5).toFixed(1)}
                  </span>
                )}
              </div>

              {/* Active ×7 Overdrive Banner */}
              {overdriveSec > 0 && (
                <div className="px-3.5 py-2 rounded-xl bg-amber-500/15 border border-amber-500/35 text-xs font-bold text-amber-700 dark:text-amber-300 flex items-center justify-center gap-2 tabular-nums">
                  <Flame className="w-4 h-4 shrink-0" />
                  <span>
                    {isDe
                      ? `×7 OSI-OVERDRIVE AKTIV · ${overdriveSec.toFixed(1)}s`
                      : `×7 OSI OVERDRIVE ACTIVE · ${overdriveSec.toFixed(1)}s`}
                  </span>
                </div>
              )}

              {/* 60-FPS Canvas OSI Reactor */}
              <OsiReactorCanvas
                ref={reactorRef}
                unlockedLayers={sim.unlockedLayers}
                generators={sim.generators}
                overdriveSec={overdriveSec}
                comboTierIndex={comboTier.tierIndex}
                droneCount={droneCount}
                goldenActive={goldenFlying}
                goldenSlowdown={hasOsiUpgrade(sim, 'up_golden_radar')}
                isDe={isDe}
                onCoreClick={handleCoreClick}
                onCatchGolden={handleCatchGolden}
                onGoldenExpired={handleGoldenExpired}
              />

              {/* Combo-Fever Heat Meter */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs tabular-nums">
                  <span
                    className={`font-semibold ${
                      comboTier.isFever
                        ? 'text-fuchsia-600 dark:text-fuchsia-400'
                        : comboTier.tierIndex >= 2
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {l(comboTier.label)}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {isDe ? 'Combo' : 'Combo'} {combo} · {isDe ? 'Rekord' : 'Best'} {sim.bestCombo ?? 0}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-100 ${
                      comboTier.isFever
                        ? 'bg-gradient-to-r from-fuchsia-500 to-amber-400'
                        : comboTier.tierIndex >= 2
                          ? 'bg-amber-500'
                          : 'bg-sky-500'
                    }`}
                    style={{ width: `${Math.min(100, (combo / 50) * 100)}%` }}
                  />
                </div>
              </div>

              {/* Action Strip: Golden Comet Indicator OR Cooldown-Gated OSI Quiz Turbo */}
              <div className="space-y-2 pt-1">
                {goldenFlying ? (
                  <div className="px-3.5 py-2.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-xs font-bold text-amber-700 dark:text-amber-300 text-center">
                    {isDe
                      ? 'Goldenes Paket fliegt durch den Reaktor — jetzt anklicken!'
                      : 'Golden Packet flying across the reactor — click to catch!'}
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={quizCooldownSec > 0}
                    onClick={() => openChallenge('quiz-turbo')}
                    className="w-full min-h-[42px] px-4 py-2.5 rounded-xl btn-secondary hover:border-[var(--accent-border)] text-xs font-bold inline-flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed tabular-nums"
                  >
                    <Sparkles className="w-4 h-4 shrink-0 text-amber-500" />
                    <span>
                      {quizCooldownSec > 0
                        ? isDe
                          ? `OSI-Turbo lädt (${Math.ceil(quizCooldownSec)}s · Klicks laden schneller)`
                          : `OSI Turbo recharging (${Math.ceil(quizCooldownSec)}s · clicks speed up)`
                        : isDe
                          ? 'OSI-Turbo-Quiz starten (×7 Boost & +15 XP)'
                          : 'Start OSI Turbo Quiz (×7 Boost & +15 XP)'}
                    </span>
                  </button>
                )}

                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  <span>{isDe ? 'Nächster Gold-Komet' : 'Next Golden Comet'}</span>
                  <span>
                    {clicksToGolden} / {goldenClickGoal} {isDe ? 'Klicks' : 'Clicks'}
                  </span>
                </div>
              </div>
            </div>

            {/* Inline OSI Layer Sorting Challenge */}
            {challenge && (
              <div className="surface-card rounded-2xl p-5 border-[var(--accent-border)] space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="font-bold" style={{ color: 'var(--accent-primary)' }}>
                    {challenge.purpose === 'unlock-layer'
                      ? isDe
                        ? `LAYER ${challenge.targetLayer} FREISCHALTEN`
                        : `UNLOCK LAYER ${challenge.targetLayer}`
                      : challenge.purpose === 'incident-fix'
                        ? isDe
                          ? 'STÖRUNG PATCHEN (JACKPOT)'
                          : 'PATCH INCIDENT (JACKPOT)'
                        : challenge.purpose === 'golden-overdrive'
                          ? isDe
                            ? 'GOLDENES PAKET · ×7 OVERDRIVE'
                            : 'GOLDEN PACKET · ×7 OVERDRIVE'
                          : isDe
                            ? 'OSI-TURBO-QUIZ'
                            : 'OSI TURBO QUIZ'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setChallenge(null)}
                    className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    {isDe ? 'Schließen' : 'Close'}
                  </button>
                </div>

                <div className="surface-inset rounded-xl p-4 text-center space-y-1">
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {l(challenge.item.kind)} — {isDe ? 'Welche OSI-Schicht?' : 'Which OSI Layer?'}
                  </div>
                  <div className="font-display text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-50">
                    {challenge.item.label}
                  </div>
                </div>

                {challenge.feedback && !challenge.feedback.correct && (
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-200 flex items-center justify-between gap-2">
                    <span>{challenge.feedback.message}</span>
                    {challenge.purpose !== 'incident-fix' && (
                      <button
                        type="button"
                        onClick={() =>
                          setChallenge({
                            ...challenge,
                            item: pickRandomOsiChallenge(challenge.targetLayer, challenge.item.id),
                            feedback: undefined,
                          })
                        }
                        className="btn-secondary px-2.5 py-1 rounded-lg text-xs shrink-0 cursor-pointer"
                      >
                        {isDe ? 'Neue Karte' : 'Next'}
                      </button>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {([7, 6, 5, 4, 3, 2, 1] as const).map((layerNum) => (
                    <button
                      key={layerNum}
                      type="button"
                      onClick={() => handleAnswerChallenge(layerNum)}
                      className="min-h-[42px] px-3 py-2 rounded-xl surface-inset hover:border-[var(--accent-border)] text-left text-xs font-semibold text-slate-800 dark:text-slate-100 transition-all cursor-pointer flex items-center justify-between"
                    >
                      <span>{l(LAYER_SHORT_NAMES[layerNum])}</span>
                      <span className="font-mono text-[11px] text-slate-400">L{layerNum}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Overclock Prestige Panel */}
            {canOverclock && (
              <div className="surface-card rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-50 flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-amber-500" />
                    {isDe ? 'OSI-Overclock (Prestige)' : 'OSI Overclock (Prestige)'}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {isDe
                      ? 'Neustart mit dauerhaft +50 % Basis-Power & +120 Profil-XP.'
                      : 'Reset rack for permanent +50% base power & +120 profile XP.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleOverclock}
                  className="btn-accent px-4 py-2 rounded-xl text-xs font-bold shrink-0 cursor-pointer"
                >
                  Overclock +50%
                </button>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Dual-Tab Editorial Arsenal (Power-Ups & L1-L7 Generators) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <StudioSegmentedTabs
                variant="underline"
                ariaLabel={isDe ? 'OSI-Shop-Ansicht' : 'OSI Shop View'}
                value={arsenalTab}
                onChange={setArsenalTab}
                items={[
                  {
                    id: 'generators',
                    label: isDe ? 'Generatoren (L1–L7)' : 'Generators (L1–L7)',
                    count: `${sim.unlockedLayers.length}/7`,
                  },
                  {
                    id: 'upgrades',
                    label: isDe ? 'Power-Ups' : 'Power-Ups',
                    count:
                      upgradeBuckets.affordableCount > 0
                        ? `${upgradeBuckets.affordableCount} ${isDe ? 'bereit' : 'ready'}`
                        : `${upgradeBuckets.owned.length}/${OSI_UPGRADES.length}`,
                  },
                ]}
              />

              {arsenalTab === 'generators' ? (
                <StudioSegmentedTabs
                  variant="rail"
                  ariaLabel={isDe ? 'Kaufmenge' : 'Buy quantity'}
                  value={buyMode}
                  onChange={setBuyMode}
                  items={[
                    { id: '1', label: '×1' },
                    { id: '10', label: '×10' },
                    { id: 'max', label: 'MAX' },
                  ]}
                />
              ) : (
                <StudioSegmentedTabs
                  variant="rail"
                  ariaLabel={isDe ? 'Power-Up-Kategorie' : 'Power-Up Category'}
                  value={upgradeFilter}
                  onChange={setUpgradeFilter}
                  items={[
                    { id: 'all', label: isDe ? 'Alle' : 'All' },
                    { id: 'click', label: isDe ? 'Klick' : 'Click' },
                    { id: 'layer', label: 'Layer' },
                    { id: 'synergy', label: isDe ? 'Synergie' : 'Synergy' },
                  ]}
                />
              )}
            </div>

            {arsenalTab === 'generators' ? (
              <div className="studio-list">
                {OSI_GENERATORS.map((gen) => {
                  const unlocked = sim.unlockedLayers.includes(gen.layer);
                  const owned = sim.generators[gen.layer] ?? 0;
                  const quote = computeBulkGeneratorPurchase(gen.layer, owned, sim.bytes, buyMode);
                  const canAfford = unlocked && sim.bytes >= quote.totalCost;
                  const readyToUnlock = !unlocked && canUnlockOsiLayer(sim, gen.layer);
                  const prevUnlocked = gen.layer === 1 || sim.unlockedLayers.includes(gen.layer - 1);
                  const layerBps = computeOsiLayerBps(sim, gen.layer) * activeBpsMultiplier;
                  const sharePct =
                    activeBps > 0 && layerBps > 0 ? Math.round((layerBps / activeBps) * 100) : 0;
                  const unlockPct = Math.min(
                    100,
                    gen.unlockRequirementBytes > 0
                      ? Math.round((sim.totalBytes / gen.unlockRequirementBytes) * 100)
                      : 100
                  );

                  return (
                    <div
                      key={gen.layer}
                      className={`studio-row-static px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        !unlocked && !readyToUnlock ? 'opacity-75' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3.5 min-w-0 flex-1">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center font-mono text-sm font-extrabold text-white shrink-0"
                          style={{ backgroundColor: unlocked ? gen.color : '#475569' }}
                        >
                          L{gen.layer}
                        </div>

                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex flex-wrap items-baseline gap-x-2">
                            <span className="font-display text-sm sm:text-[15px] font-bold text-slate-900 dark:text-slate-50">
                              {l(gen.name)}
                            </span>
                            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                              {l(gen.layerName)}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                            {l(gen.flavor)}
                          </p>

                          {unlocked ? (
                            <div className="flex flex-wrap items-center gap-x-2.5 text-xs tabular-nums pt-0.5">
                              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                                {owned > 0
                                  ? `${formatBytesCompact(layerBps)}/s (${sharePct}%)`
                                  : `+${formatBytesCompact(gen.baseBps)}/s`}
                              </span>
                              <span aria-hidden="true" className="text-slate-400">·</span>
                              <span className="text-slate-600 dark:text-slate-300 font-semibold">
                                {isDe ? 'Besitz:' : 'Owned:'} {owned}
                              </span>
                            </div>
                          ) : (
                            <div className="pt-1 space-y-1 max-w-xs">
                              <div className="flex justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                                <span>
                                  {!prevUnlocked
                                    ? isDe
                                      ? `Erst L${gen.layer - 1} freischalten`
                                      : `Unlock L${gen.layer - 1} first`
                                    : `${isDe ? 'Meilenstein' : 'Milestone'}: ${formatBytesCompact(gen.unlockRequirementBytes)}`}
                                </span>
                                <span>{unlockPct}%</span>
                              </div>
                              <div className="w-full h-1 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-sky-500 transition-all"
                                  style={{ width: `${unlockPct}%` }}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {unlocked ? (
                        <button
                          type="button"
                          disabled={!canAfford}
                          onClick={() => handleBuyGenerator(gen.layer)}
                          className={`min-w-[144px] min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold tabular-nums transition-all shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                            canAfford ? 'btn-accent' : 'btn-secondary'
                          }`}
                        >
                          <div>
                            {isDe ? 'Kaufen' : 'Buy'} +{quote.count}
                          </div>
                          <div className="font-mono text-[11px] opacity-90">
                            {formatBytesCompact(quote.totalCost)}
                          </div>
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={!readyToUnlock}
                          onClick={() => openChallenge('unlock-layer', { targetLayer: gen.layer })}
                          className={`min-w-[164px] min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                            readyToUnlock ? 'btn-accent' : 'btn-secondary'
                          }`}
                        >
                          {readyToUnlock ? (
                            <Unlock className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <Lock className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span>
                            {readyToUnlock
                              ? isDe
                                ? 'Per OSI-Quiz öffnen'
                                : 'Unlock via OSI Quiz'
                              : formatBytesCompact(gen.unlockRequirementBytes)}
                          </span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-4">
                {/* Available Power-Ups Studio List */}
                {filteredAvailableUpgrades.length === 0 ? (
                  <div className="surface-card rounded-2xl p-6 text-center space-y-1">
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                      {upgradeBuckets.owned.length === OSI_UPGRADES.length
                        ? isDe
                          ? 'Alle 28 IT-Power-Ups gemeistert — absoluter Rechenzentrum-Gott!'
                          : 'All 28 IT Power-Ups mastered — absolute Datacenter Legend!'
                        : isDe
                          ? 'Noch keine weiteren Power-Ups in dieser Kategorie freigeschaltet.'
                          : 'No more power-ups unlocked in this category yet.'}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {isDe
                        ? 'Klicke fleißig weiter oder kaufe 5 bzw. 15 Stück eines Layers, um neue Spezial-Upgrades freizulegen.'
                        : 'Keep clicking or own 5 / 15 of any OSI layer to reveal new specialty upgrades.'}
                    </p>
                  </div>
                ) : (
                  <div className="studio-list">
                    {filteredAvailableUpgrades.map((up) => {
                      const canAfford = sim.bytes >= up.cost;
                      return (
                        <div
                          key={up.id}
                          className="studio-row-static px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="flex items-start gap-3 min-w-0 flex-1">
                            <div
                              className="w-9 h-9 rounded-xl flex items-center justify-center font-mono text-xs font-extrabold text-white shrink-0 mt-0.5"
                              style={{ backgroundColor: up.accent }}
                            >
                              {up.layerTarget ? `L${up.layerTarget}` : up.category === 'click' ? '⚡' : '★'}
                            </div>
                            <div className="min-w-0 space-y-0.5">
                              <div className="flex flex-wrap items-baseline gap-x-2">
                                <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
                                  {l(up.name)}
                                </span>
                                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                                  {l(up.effectText)}
                                </span>
                              </div>
                              <p className="text-xs italic text-slate-500 dark:text-slate-400">
                                „{l(up.joke)}“
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            disabled={!canAfford}
                            onClick={() => handleBuyUpgrade(up)}
                            className={`min-w-[130px] min-h-[42px] px-4 py-2 rounded-xl text-xs font-bold tabular-nums shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                              canAfford ? 'btn-accent' : 'btn-secondary'
                            }`}
                          >
                            <div>{isDe ? 'Kaufen' : 'Buy'}</div>
                            <div className="font-mono text-[11px] opacity-90">
                              {formatBytesCompact(up.cost)}
                            </div>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Teaser for Upcoming Power-Ups */}
                {filteredUpcomingUpgrades.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-1">
                      {isDe ? 'Bald freigeschaltet' : 'Unlocking Soon'}
                    </div>
                    <div className="studio-list opacity-75">
                      {filteredUpcomingUpgrades.map((up) => (
                        <div
                          key={up.id}
                          className="studio-row-static px-4 py-2.5 flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="font-semibold text-slate-700 dark:text-slate-300 truncate">
                              {l(up.name)}
                            </span>
                            <span className="text-slate-500 dark:text-slate-400 hidden sm:inline">
                              · {l(up.effectText)}
                            </span>
                          </div>
                          <span className="font-mono text-[11px] text-slate-400 shrink-0 tabular-nums">
                            {up.minLayerOwned && up.layerTarget
                              ? `${up.minLayerOwned}× L${up.layerTarget}`
                              : up.minTotalBytes
                                ? formatBytesCompact(up.minTotalBytes)
                                : `${up.minTotalClicks} ${isDe ? 'Klicks' : 'Clicks'}`}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Collapsible Purchased Upgrades Trophy Shelf */}
                {upgradeBuckets.owned.length > 0 && (
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => setShowOwnedUpgrades((v) => !v)}
                      className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
                    >
                      {showOwnedUpgrades
                        ? isDe
                          ? `▾ Gekaufte Power-Ups ausblenden (${upgradeBuckets.owned.length}/${OSI_UPGRADES.length})`
                          : `▾ Hide Purchased Power-Ups (${upgradeBuckets.owned.length}/${OSI_UPGRADES.length})`
                        : isDe
                          ? `▸ Gekaufte Power-Ups anzeigen (${upgradeBuckets.owned.length}/${OSI_UPGRADES.length})`
                          : `▸ Show Purchased Power-Ups (${upgradeBuckets.owned.length}/${OSI_UPGRADES.length})`}
                    </button>

                    {showOwnedUpgrades && (
                      <div className="studio-list mt-2">
                        {upgradeBuckets.owned.map((up) => (
                          <div
                            key={up.id}
                            className="studio-row-static px-4 py-2.5 flex items-center justify-between gap-2 text-xs"
                          >
                            <div className="min-w-0">
                              <span className="font-semibold text-slate-800 dark:text-slate-200">
                                {l(up.name)}
                              </span>
                              <span className="text-slate-500 dark:text-slate-400">
                                {' '}· {l(up.effectText)}
                              </span>
                            </div>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Quiet Footer Telemetry */}
            <div className="px-1 pt-1 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>
                  {isDe
                    ? `Quiz-Bonus ×${(1 + Math.min(2.5, sim.solvedChallenges * 0.05)).toFixed(2)} · ${sim.incidentsResolved ?? 0} Pannen gelöst`
                    : `Quiz Bonus ×${(1 + Math.min(2.5, sim.solvedChallenges * 0.05)).toFixed(2)} · ${sim.incidentsResolved ?? 0} Incidents fixed`}
                </span>
              </div>
              <span className="font-mono text-[11px]">
                {isDe ? 'Gesamt:' : 'Total:'} {formatBytesCompact(sim.totalBytes)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </ArcadeGameShell>
  );
}
