import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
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
  buildOverclockResetState,
  canPurchasePrestigeNode,
  canTriggerOverclock,
  canUnlockOsiLayer,
  computeBulkGeneratorPurchase,
  computeOfflineEarnings,
  computeOsiBaseBps,
  computeOsiLayerBps,
  computeOsiStats,
  computePendingOverclockCores,
  evaluateOsiAchievements,
  getComboTier,
  getEffectiveRunBytes,
  hasOsiUpgrade,
  hasPrestigeNode,
  isOsiUpgradeRevealed,
  isOsiUpgradeUnlockable,
  OSI_ACTIVE_SKILLS,
  OSI_CLICKER_ACHIEVEMENTS,
  OSI_COMEDY_TICKER,
  OSI_GENERATORS,
  OSI_INCIDENTS,
  OSI_PRESTIGE_NODES,
  OSI_SORT_CHALLENGES,
  OSI_UPGRADES,
  rollSpecialCometKind,
  type OsiBuyMode,
  type OsiIncidentDef,
  type OsiSkillId,
  type OsiSortItem,
  type OsiSpecialCometKind,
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
import { OsiLiveRackStage } from '../../components/arcade/OsiLiveRackStage';
import { OsiPowerUpDock } from '../../components/arcade/OsiPowerUpDock';
import {
  OsiAchievementsPanel,
  OsiPrestigeTreePanel,
} from '../../components/arcade/OsiCenterPanels';
import { StudioSegmentedTabs } from '../../components/shared/StudioPrimitives';
import type { OsiClickerSaveState } from '../../types/core';

interface ActiveChallenge {
  purpose: 'unlock-layer' | 'golden-overdrive' | 'incident-fix' | 'quiz-turbo' | 'glitch-double';
  targetLayer?: number;
  incident?: OsiIncidentDef;
  item: OsiSortItem;
  wrongNote?: string;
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

function hydrateInitialSave(raw: OsiClickerSaveState): OsiClickerSaveState {
  const runBytes =
    typeof raw.runBytes === 'number' && Number.isFinite(raw.runBytes)
      ? raw.runBytes
      : raw.overclockLevel > 0
        ? 0
        : raw.totalBytes;
  return {
    ...raw,
    runBytes,
    generators: { ...raw.generators },
    unlockedLayers: [...raw.unlockedLayers],
    purchasedUpgrades: [...(raw.purchasedUpgrades ?? [])],
    prestigeNodes: [...(raw.prestigeNodes ?? [])],
    unlockedAchievements: [...(raw.unlockedAchievements ?? [])],
    overclockCores: raw.overclockCores ?? 0,
    totalCrits: raw.totalCrits ?? 0,
    goldenCaught: raw.goldenCaught ?? 0,
    skillsUsed: raw.skillsUsed ?? 0,
  };
}

export function OsiCookieClickerGame() {
  const { state, saveOsiClickerState, pushToast } = useGameStore();
  const { l, language } = useTranslation();
  const isDe = language === 'de';

  const [sim, setSim] = useState<OsiClickerSaveState>(() =>
    hydrateInitialSave(state.arcade.osiClicker)
  );
  const simRef = useRef(sim);
  simRef.current = sim;

  const reactorRef = useRef<OsiReactorHandle | null>(null);
  const stormTimeoutsRef = useRef<number[]>([]);

  // Active Buff Timers
  const [overdriveSec, setOverdriveSec] = useState(0);
  const overdriveRef = useRef(0);
  overdriveRef.current = overdriveSec;

  const [clickstormSec, setClickstormSec] = useState(0);
  const clickstormRef = useRef(0);
  clickstormRef.current = clickstormSec;

  const [burstSec, setBurstSec] = useState(0);
  const burstRef = useRef(0);
  burstRef.current = burstSec;

  // Tactical Skill Cooldowns (seconds remaining)
  const [skillCooldowns, setSkillCooldowns] = useState<Record<OsiSkillId, number>>({
    packet_burst: 0,
    syn_storm: 0,
    emergency_hotfix: 0,
  });
  const skillCooldownsRef = useRef(skillCooldowns);
  skillCooldownsRef.current = skillCooldowns;

  // Combo & Comet State
  const [combo, setCombo] = useState(0);
  const comboRef = useRef(0);
  comboRef.current = combo;
  const lastClickAtRef = useRef(0);

  const [activeComet, setActiveComet] = useState<OsiSpecialCometKind | null>(null);
  const activeCometRef = useRef<OsiSpecialCometKind | null>(null);
  activeCometRef.current = activeComet;

  const [clicksToComet, setClicksToComet] = useState(0);
  const clicksToCometRef = useRef(0);
  clicksToCometRef.current = clicksToComet;
  const [quizCooldownSec, setQuizCooldownSec] = useState(0);

  // Live Rack Hotspot & Purchase Pulse
  const [hotspotLayer, setHotspotLayer] = useState<number | null>(null);
  const [recentPurchaseLayer, setRecentPurchaseLayer] = useState<number | null>(null);

  // Incidents & Inline OSI Sorting Quiz
  const [incidentBanner, setIncidentBanner] = useState<ActiveIncidentBanner | null>(null);
  const incidentBannerRef = useRef<ActiveIncidentBanner | null>(null);
  incidentBannerRef.current = incidentBanner;

  const [challenge, setChallenge] = useState<ActiveChallenge | null>(null);
  const challengeRef = useRef<ActiveChallenge | null>(null);
  challengeRef.current = challenge;

  // Offline Welcome-Back Banner
  const [offlineBanner, setOfflineBanner] = useState<{
    elapsedSeconds: number;
    earnedBytes: number;
  } | null>(() => {
    const result = computeOfflineEarnings(state.arcade.osiClicker, Date.now());
    return result.earnedBytes >= 10 ? result : null;
  });

  // Comedy Ticker, Center Stage Tab & Shop Buy Mode
  const [tickerIdx, setTickerIdx] = useState(0);
  const [centerTab, setCenterTab] = useState<'rack' | 'achievements' | 'prestige'>('rack');
  const [buyMode, setBuyMode] = useState<OsiBuyMode>('1');

  const stats = useMemo(() => computeOsiStats(sim), [sim]);
  const statsRef = useRef(stats);
  statsRef.current = stats;

  const comboTier = useMemo(() => getComboTier(combo), [combo]);

  const activeBpsMultiplier = overdriveSec > 0 ? 7 : 1;
  const activeBps = stats.baseBps * activeBpsMultiplier;
  const activeClickPower = Math.max(
    1,
    Math.round(
      stats.clickPower *
        comboTier.multiplier *
        (overdriveSec > 0 ? 7 : 1) *
        (clickstormSec > 0 ? 25 : 1) *
        (burstSec > 0 ? stats.burstMultiplier : 1)
    )
  );

  const droneCount = hasOsiUpgrade(sim, 'up_fips_drone_2')
    ? 3
    : hasOsiUpgrade(sim, 'up_fips_drone_1')
      ? 1
      : 0;

  const highestUnlockedLayer = Math.max(1, ...sim.unlockedLayers);
  const runBytes = getEffectiveRunBytes(sim);
  const canOverclock = canTriggerOverclock(sim);
  const pendingCores = computePendingOverclockCores(sim);

  // Clean up any staggered SYN-Storm timeouts on unmount
  useEffect(() => {
    return () => {
      for (const tid of stormTimeoutsRef.current) {
        window.clearTimeout(tid);
      }
      stormTimeoutsRef.current = [];
    };
  }, []);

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

  // Helper to evaluate & award achievements cleanly whenever milestones are crossed
  const checkAndGrantAchievements = useCallback(
    (snapshot: OsiClickerSaveState) => {
      const newly = evaluateOsiAchievements(snapshot);
      if (newly.length === 0) return;

      setSim((prev) => {
        const merged = Array.from(new Set([...(prev.unlockedAchievements ?? []), ...newly]));
        return { ...prev, unlockedAchievements: merged };
      });
      audioEngine.playArcadeFanfare();

      const firstAch = OSI_CLICKER_ACHIEVEMENTS.find((a) => a.id === newly[0]);
      if (firstAch) {
        pushToast({
          type: 'achievement',
          title: isDe
            ? `Meilenstein: ${l(firstAch.name)}`
            : `Milestone: ${l(firstAch.name)}`,
          message: isDe
            ? newly.length > 1
              ? `+${newly.length} Erfolge · Kühlmittel-Multiplikator gestiegen!`
              : 'Kühlmittel-Pegel & Datenrate dauerhaft erhöht!'
            : newly.length > 1
              ? `+${newly.length} milestones · Coolant multiplier increased!`
              : 'Coolant level & throughput permanently boosted!',
        });
      }
    },
    [isDe, l, pushToast]
  );

  // Periodic achievement scan (every 1.2s)
  useEffect(() => {
    const id = window.setInterval(() => {
      checkAndGrantAchievements(simRef.current);
    }, 1200);
    return () => window.clearInterval(id);
  }, [checkAndGrantAchievements]);

  // BUG #1, #4, #5 FIXED: Clean side-effect-free 10 Hz master simulation loop
  useEffect(() => {
    const timer = window.setInterval(() => {
      const current = simRef.current;
      const curStats = statsRef.current;
      const bps = computeOsiBaseBps(current);
      const now = performance.now();

      // Passive byte production (clean top-level setSim, zero nested setters)
      const mult = overdriveRef.current > 0 ? 7 : 1;
      if (bps > 0) {
        const delta = (bps * mult) / 10;
        setSim((prev) => ({
          ...prev,
          bytes: prev.bytes + delta,
          totalBytes: prev.totalBytes + delta,
          runBytes: (prev.runBytes ?? (prev.overclockLevel > 0 ? 0 : prev.totalBytes)) + delta,
        }));
      }

      // Buff timers
      if (overdriveRef.current > 0) {
        setOverdriveSec((prev) => Math.max(0, Number((prev - 0.1).toFixed(1))));
      }
      if (clickstormRef.current > 0) {
        setClickstormSec((prev) => Math.max(0, Number((prev - 0.1).toFixed(1))));
      }
      if (burstRef.current > 0) {
        setBurstSec((prev) => Math.max(0, Number((prev - 0.1).toFixed(1))));
      }

      // Skill & Quiz cooldowns
      setQuizCooldownSec((prev) => (prev > 0 ? Math.max(0, Number((prev - 0.1).toFixed(1))) : 0));
      const cds = skillCooldownsRef.current;
      if (cds.packet_burst > 0 || cds.syn_storm > 0 || cds.emergency_hotfix > 0) {
        setSkillCooldowns((prev) => ({
          packet_burst: prev.packet_burst > 0 ? Math.max(0, Number((prev.packet_burst - 0.1).toFixed(1))) : 0,
          syn_storm: prev.syn_storm > 0 ? Math.max(0, Number((prev.syn_storm - 0.1).toFixed(1))) : 0,
          emergency_hotfix:
            prev.emergency_hotfix > 0 ? Math.max(0, Number((prev.emergency_hotfix - 0.1).toFixed(1))) : 0,
        }));
      }

      // Dynamic combo decay respecting up_caffeine_fever (2600ms vs 1600ms)
      if (comboRef.current > 0 && now - lastClickAtRef.current > curStats.comboGraceMs) {
        setCombo((prev) => Math.max(0, prev - 2));
      }

      // Incident countdown PAUSES cleanly while challenge quiz is open & fires missQuip on expiry!
      const activeInc = incidentBannerRef.current;
      if (activeInc && !challengeRef.current) {
        const nextRem = Number((activeInc.remainingSec - 0.1).toFixed(1));
        if (nextRem <= 0) {
          setIncidentBanner(null);
          pushToast({
            type: 'info',
            title: isDe ? 'Panne ausgesessen' : 'Incident Expired',
            message: l(activeInc.incident.missQuip),
          });
        } else {
          setIncidentBanner({ ...activeInc, remainingSec: nextRem });
        }
      }
    }, 100);

    return () => window.clearInterval(timer);
  }, [isDe, l, pushToast]);

  // Auto-clicker Fips Drone loop (Mk.I = 2/s, Mk.II = 5/s)
  useEffect(() => {
    const cps = stats.autoClicksPerSec;
    if (cps <= 0) return;

    const intervalMs = Math.max(160, Math.round(1000 / cps));
    const timer = window.setInterval(() => {
      const s = statsRef.current;
      const mult = (overdriveRef.current > 0 ? 7 : 1) * (burstRef.current > 0 ? s.burstMultiplier : 1);
      const isCrit = s.autoCanCrit && (burstRef.current > 0 || Math.random() < s.critChance);
      const gained = Math.max(
        1,
        Math.round(s.clickPower * mult * (isCrit ? s.critMultiplier : 1))
      );

      setSim((prev) => ({
        ...prev,
        bytes: prev.bytes + gained,
        totalBytes: prev.totalBytes + gained,
        runBytes: (prev.runBytes ?? (prev.overclockLevel > 0 ? 0 : prev.totalBytes)) + gained,
        totalCrits: (prev.totalCrits ?? 0) + (isCrit ? 1 : 0),
      }));

      reactorRef.current?.triggerDroneZap(
        isCrit ? `CRIT +${formatBytesCompact(gained)}` : `+${formatBytesCompact(gained)}`,
        isCrit ? 'crit' : 'drone'
      );
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [stats.autoClicksPerSec]);

  // Periodic Special Packet Comet Spawner (4 distinct comet archetypes)
  useEffect(() => {
    const intervalMs = Math.max(12000, Math.round(32000 * stats.goldenIntervalScale));
    const timer = window.setInterval(() => {
      if (simRef.current.totalClicks >= 8 && !challengeRef.current && !activeCometRef.current) {
        const nextKind = rollSpecialCometKind();
        setActiveComet(nextKind);
        audioEngine.playArcadeBell();
      }
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [stats.goldenIntervalScale]);

  // Periodic Live Rack Data Spike Hotspot Spawner (every 26s when >= 1 generator owned)
  useEffect(() => {
    const timer = window.setInterval(() => {
      const cur = simRef.current;
      const populatedLayers = cur.unlockedLayers.filter((layer) => (cur.generators[layer] ?? 0) > 0);
      if (populatedLayers.length === 0) return;
      const chosen = populatedLayers[Math.floor(Math.random() * populatedLayers.length)];
      setHotspotLayer(chosen);
      window.setTimeout(() => {
        setHotspotLayer((existing) => (existing === chosen ? null : existing));
      }, 12000);
    }, 26000);
    return () => window.clearInterval(timer);
  }, []);

  // Periodic Comedy Datacenter Incident Spawner (every 56s once run has >= 30 bytes)
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (
        getEffectiveRunBytes(simRef.current) < 30 ||
        challengeRef.current ||
        incidentBannerRef.current
      ) {
        return;
      }
      const maxLayer = Math.max(1, ...simRef.current.unlockedLayers);
      const eligible = OSI_INCIDENTS.filter((inc) => inc.layer <= Math.min(7, maxLayer + 1));
      const pool = eligible.length > 0 ? eligible : OSI_INCIDENTS;
      const picked = pool[Math.floor(Math.random() * pool.length)];
      audioEngine.playArcadeIncidentAlert();
      setIncidentBanner({ incident: picked, remainingSec: 20 });
    }, 56000);
    return () => window.clearInterval(timer);
  }, []);

  // Throttled autosave every 4s + flush on unmount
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

  // Atomic commit helper: updates local simRef + state and persists to GameStoreProvider
  // OUTSIDE any React state updater so GameStoreProvider is never updated during render.
  const commitAndSave = useCallback(
    (
      buildNext: (current: OsiClickerSaveState) => OsiClickerSaveState | null,
      xpDelta = 0
    ): OsiClickerSaveState | null => {
      const next = buildNext(simRef.current);
      if (!next) return null;
      simRef.current = next;
      setSim(next);
      saveOsiClickerState(next, xpDelta);
      return next;
    },
    [saveOsiClickerState]
  );

  const handleClaimOffline = () => {
    if (!offlineBanner) return;
    audioEngine.playArcadeCash();
    const earned = offlineBanner.earnedBytes;
    commitAndSave((prev) => ({
      ...prev,
      bytes: prev.bytes + earned,
      totalBytes: prev.totalBytes + earned,
      runBytes: (prev.runBytes ?? (prev.overclockLevel > 0 ? 0 : prev.totalBytes)) + earned,
      lastSavedAt: Date.now(),
    }));
    setOfflineBanner(null);
  };

  const handleCoreClick = useCallback((normX: number, normY: number) => {
    const now = performance.now();
    const s = statsRef.current;
    const feverStep = s.feverGainMult;

    // BUG #4 FIXED: Click handler uses the exact same dynamic comboGraceMs as decay!
    const prevCombo = comboRef.current;
    const nextCombo =
      now - lastClickAtRef.current < s.comboGraceMs ? Math.min(60, prevCombo + feverStep) : feverStep;
    lastClickAtRef.current = now;
    setCombo(nextCombo);

    const prevTier = getComboTier(prevCombo);
    const nextTier = getComboTier(nextCombo);
    if (nextTier.isFever && !prevTier.isFever) {
      audioEngine.playArcadeOverdriveDrop();
    }

    // Roll Crit / Mega-Crit (Fever doubles crit chance; Packet Burst guarantees at least Crit!)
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
    } else if (burstRef.current > 0 || roll < critThreshold) {
      hitKind = 'crit';
      critMult = s.critMultiplier;
      audioEngine.playArcadeCrit(false);
    } else {
      audioEngine.playArcadePop(Math.floor(nextCombo / 3) % 8);
    }

    const overdriveMult = overdriveRef.current > 0 ? 7 : 1;
    const clickstormMult = clickstormRef.current > 0 ? 25 : 1;
    const burstMult = burstRef.current > 0 ? s.burstMultiplier : 1;

    const gained = Math.max(
      1,
      Math.round(
        s.clickPower *
          nextTier.multiplier *
          overdriveMult *
          clickstormMult *
          burstMult *
          critMult
      )
    );

    const label =
      hitKind === 'mega'
        ? `MEGA ×${s.megaCritMultiplier} +${formatBytesCompact(gained)}`
        : hitKind === 'crit'
          ? `CRIT ×${s.critMultiplier} +${formatBytesCompact(gained)}`
          : `+${formatBytesCompact(gained)}`;

    reactorRef.current?.triggerBurst(normX, normY, label, hitKind);

    // Active clicks accelerate OSI Quiz-Turbo recharge
    setQuizCooldownSec((prev) => (prev > 0 ? Math.max(0, Number((prev - 0.4).toFixed(1))) : 0));

    setSim((prev) => ({
      ...prev,
      bytes: prev.bytes + gained,
      totalBytes: prev.totalBytes + gained,
      runBytes: (prev.runBytes ?? (prev.overclockLevel > 0 ? 0 : prev.totalBytes)) + gained,
      totalClicks: prev.totalClicks + 1,
      totalCrits: (prev.totalCrits ?? 0) + (hitKind !== 'normal' ? 1 : 0),
      bestCombo: Math.max(prev.bestCombo ?? 0, nextCombo),
    }));

    const baseGoal = hasOsiUpgrade(simRef.current, 'up_golden_radar') ? 24 : 35;
    const goal = hasPrestigeNode(simRef.current, 'oc_comet_magnet')
      ? Math.max(16, Math.round(baseGoal * 0.72))
      : baseGoal;
    const nextClicksToComet = clicksToCometRef.current + 1;
    if (nextClicksToComet >= goal && !activeCometRef.current) {
      clicksToCometRef.current = 0;
      setClicksToComet(0);
      setActiveComet(rollSpecialCometKind());
      audioEngine.playArcadeBell();
    } else {
      clicksToCometRef.current = nextClicksToComet;
      setClicksToComet(nextClicksToComet);
    }
  }, []);

  const openChallenge = useCallback(
    (
      purpose: ActiveChallenge['purpose'],
      options?: { targetLayer?: number; incident?: OsiIncidentDef }
    ) => {
      audioEngine.playClick();
      if ((purpose === 'incident-fix' || purpose === 'glitch-double') && options?.incident) {
        const inc = options.incident;
        setChallenge({
          purpose,
          incident: inc,
          item: {
            id: inc.id,
            label: l(inc.headline).replace(/^ALARM:\s*|^ALERT:\s*/i, ''),
            kind: {
              de: purpose === 'glitch-double' ? 'GLITCH-HOTFIX (×2)' : 'LIVE-STÖRUNG',
              en: purpose === 'glitch-double' ? 'GLITCH HOTFIX (×2)' : 'LIVE INCIDENT',
            },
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

  // Handle catching all 4 Special Comet archetypes
  const handleCatchComet = useCallback(
    (kind: OsiSpecialCometKind) => {
      setActiveComet(null);
      const s = statsRef.current;

      setSim((prev) => ({
        ...prev,
        goldenCaught: (prev.goldenCaught ?? 0) + 1,
      }));

      if (kind === 'clickstorm') {
        audioEngine.playArcadeOverdriveDrop();
        setClickstormSec((prev) => Math.max(prev, 12));
        reactorRef.current?.triggerUpgradePulse('#E879F9', '×25 KLICKSTURM!');
        pushToast({
          type: 'success',
          title: isDe ? '×25 Plasma-Klicksturm (12s)!' : '×25 Plasma Clickstorm (12s)!',
          message: isDe
            ? 'Jeder Klick auf den Reaktor ballert jetzt mit 25-facher Kraft!'
            : 'Every click on the reactor now strikes with 25× power!',
        });
        return;
      }

      if (kind === 'jackpot') {
        audioEngine.playArcadeCash();
        const payout = Math.max(
          150,
          Math.round((s.baseBps * 22 + s.clickPower * 18) * s.eventRewardMult)
        );
        setSim((prev) => ({
          ...prev,
          bytes: prev.bytes + payout,
          totalBytes: prev.totalBytes + payout,
          runBytes: (prev.runBytes ?? (prev.overclockLevel > 0 ? 0 : prev.totalBytes)) + payout,
        }));
        reactorRef.current?.triggerUpgradePulse('#10B981', `+${formatBytesCompact(payout)}!`);
        pushToast({
          type: 'success',
          title: isDe ? 'Daten-Jackpot abgefangen!' : 'Data Jackpot Intercepted!',
          message: `+${formatBytesCompact(payout)}`,
        });
        return;
      }

      if (kind === 'glitch') {
        audioEngine.playArcadeIncidentAlert();
        const maxLayer = Math.max(1, ...simRef.current.unlockedLayers);
        const eligible = OSI_INCIDENTS.filter((inc) => inc.layer <= Math.min(7, maxLayer + 1));
        const picked =
          eligible[Math.floor(Math.random() * eligible.length)] ?? OSI_INCIDENTS[0];
        openChallenge('glitch-double', { incident: picked });
        return;
      }

      // Golden Comet -> instant baseline boost OR OSI Quiz for huge ×7 Overdrive!
      audioEngine.playArcadePowerup();
      openChallenge('golden-overdrive');
    },
    [isDe, openChallenge, pushToast]
  );

  const handleCometExpired = useCallback(() => {
    setActiveComet(null);
  }, []);

  // Claim a clickable Data Spike Hotspot inside the Live 7-Layer Server Rack!
  const handleClaimHotspot = useCallback(
    (layer: number) => {
      setHotspotLayer(null);
      const s = statsRef.current;
      const layerBps = computeOsiLayerBps(simRef.current, layer);
      const reward = Math.max(
        60,
        Math.round((layerBps * 14 + s.baseBps * 6 + s.clickPower * 8) * s.hotspotRewardMult)
      );
      audioEngine.playArcadeCash();
      setSim((prev) => ({
        ...prev,
        bytes: prev.bytes + reward,
        totalBytes: prev.totalBytes + reward,
        runBytes: (prev.runBytes ?? (prev.overclockLevel > 0 ? 0 : prev.totalBytes)) + reward,
      }));
      reactorRef.current?.triggerSkillBolt(
        `L${layer} SPIKE +${formatBytesCompact(reward)}`,
        '#FACC15',
        true
      );
      pushToast({
        type: 'success',
        title: isDe ? `Rack-Spike auf Layer ${layer} geerntet!` : `Layer ${layer} Rack Spike Harvested!`,
        message: `+${formatBytesCompact(reward)}`,
      });
    },
    [isDe, pushToast]
  );

  // Trigger any of the 3 Active Tactical Skills (Keys 1, 2, 3)
  const handleCastSkill = useCallback(
    (skillId: OsiSkillId) => {
      if (skillCooldownsRef.current[skillId] > 0) return;
      const def = OSI_ACTIVE_SKILLS.find((s) => s.id === skillId);
      if (!def) return;

      const s = statsRef.current;
      const cd = Math.max(8, Math.round(def.baseCooldownSec * s.skillCooldownScale));

      setSkillCooldowns((prev) => ({ ...prev, [skillId]: cd }));
      setSim((prev) => ({ ...prev, skillsUsed: (prev.skillsUsed ?? 0) + 1 }));

      if (skillId === 'packet_burst') {
        audioEngine.playArcadeOverdriveDrop();
        setBurstSec(s.burstDurationSec);
        reactorRef.current?.triggerUpgradePulse(
          '#38BDF8',
          `BURST ×${s.burstMultiplier} (${s.burstDurationSec}s)`
        );
        pushToast({
          type: 'success',
          title: isDe
            ? `Packet Burst ×${s.burstMultiplier} aktiv!`
            : `Packet Burst ×${s.burstMultiplier} Active!`,
          message: isDe
            ? `${s.burstDurationSec}s garantierte Crits auf jedem Klick!`
            : `${s.burstDurationSec}s guaranteed Crits on every click!`,
        });
        return;
      }

      if (skillId === 'syn_storm') {
        audioEngine.playArcadeMegaBeam();
        const bolts = s.stormBoltCount;
        const overdriveMult = overdriveRef.current > 0 ? 7 : 1;
        const burstMult = burstRef.current > 0 ? s.burstMultiplier : 1;

        for (let i = 0; i < bolts; i++) {
          const tid = window.setTimeout(() => {
            const curS = statsRef.current;
            const isCrit = curS.stormAllCrit || Math.random() < curS.critChance + 0.25;
            const boltBytes = Math.max(
              8,
              Math.round(
                (curS.clickPower * 1.4 + curS.baseBps * 0.45) *
                  overdriveMult *
                  burstMult *
                  (isCrit ? curS.critMultiplier : 1)
              )
            );
            setSim((prev) => ({
              ...prev,
              bytes: prev.bytes + boltBytes,
              totalBytes: prev.totalBytes + boltBytes,
              runBytes:
                (prev.runBytes ?? (prev.overclockLevel > 0 ? 0 : prev.totalBytes)) + boltBytes,
              totalCrits: (prev.totalCrits ?? 0) + (isCrit ? 1 : 0),
            }));
            if (i % 2 === 0) audioEngine.playArcadeLaser(i);
            reactorRef.current?.triggerSkillBolt(
              `+${formatBytesCompact(boltBytes)}`,
              isCrit ? '#E879F9' : '#38BDF8',
              isCrit
            );
          }, i * 75);
          stormTimeoutsRef.current.push(tid);
        }
        return;
      }

      // Emergency Hotfix (Skill 3)
      const activeInc = incidentBannerRef.current;
      if (activeInc) {
        audioEngine.playArcadeFanfare();
        const jackpot = Math.max(
          160,
          Math.round((s.baseBps * 32 + s.clickPower * 20) * s.eventRewardMult)
        );
        setIncidentBanner(null);
        setOverdriveSec((prev) => Math.max(prev, s.hotfixBoostSec));
        commitAndSave(
          (prev) => ({
            ...prev,
            bytes: prev.bytes + jackpot,
            totalBytes: prev.totalBytes + jackpot,
            runBytes:
              (prev.runBytes ?? (prev.overclockLevel > 0 ? 0 : prev.totalBytes)) + jackpot,
            incidentsResolved: (prev.incidentsResolved ?? 0) + 1,
            lastSavedAt: Date.now(),
          }),
          20
        );
        reactorRef.current?.triggerUpgradePulse('#10B981', `HOTFIX +${formatBytesCompact(jackpot)}`);
        pushToast({
          type: 'success',
          title: isDe ? 'Notfall-Hotfix per Skill eingespielt!' : 'Emergency Skill Hotfix Deployed!',
          message: `+${formatBytesCompact(jackpot)} · ×7 Boost (${s.hotfixBoostSec}s)`,
        });
      } else {
        audioEngine.playArcadePowerup();
        setOverdriveSec((prev) => Math.max(prev, s.hotfixBoostSec));
        setQuizCooldownSec((prev) => Math.max(0, Number((prev - 15).toFixed(1))));
        reactorRef.current?.triggerUpgradePulse('#10B981', `×7 BOOST (${s.hotfixBoostSec}s)`);
        pushToast({
          type: 'success',
          title: isDe
            ? `Mini-Overdrive ×7 (${s.hotfixBoostSec}s) gezündet!`
            : `Mini-Overdrive ×7 (${s.hotfixBoostSec}s) Engaged!`,
          message: isDe ? 'Quiz-Cooldown um 15s verkürzt.' : 'Quiz cooldown reduced by 15s.',
        });
      }
    },
    [commitAndSave, isDe, pushToast]
  );

  // Global keyboard shortcuts (1, 2, 3) for the 3 Active Skills (when not typing in inputs)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === '1') handleCastSkill('packet_burst');
      else if (e.key === '2') handleCastSkill('syn_storm');
      else if (e.key === '3') handleCastSkill('emergency_hotfix');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleCastSkill]);

  // BUG #5 FIXED: Wrong OSI answer explains the rule and rotates to a fresh card (no free-answer exploit!)
  const handleAnswerChallenge = (selectedLayer: number) => {
    if (!challenge) return;
    const isCorrect = selectedLayer === challenge.item.layer;

    if (!isCorrect) {
      audioEngine.playArcadeShield();
      const explanation = `${isDe ? 'Vorherige Karte' : 'Previous card'}: ${challenge.item.label} = Layer ${challenge.item.layer} (${l(challenge.item.hint)})`;
      const nextCard = pickRandomOsiChallenge(challenge.targetLayer, challenge.item.id);
      setChallenge({
        ...challenge,
        item: nextCard,
        wrongNote: explanation,
      });
      return;
    }

    const s = statsRef.current;

    if (challenge.purpose === 'unlock-layer' && challenge.targetLayer) {
      audioEngine.playArcadeFanfare();
      const layerNum = challenge.targetLayer;
      const bonusBytes = Math.max(40, Math.round(s.baseBps * 8 * s.eventRewardMult));
      commitAndSave(
        (prev) => ({
          ...prev,
          unlockedLayers: Array.from(new Set([...prev.unlockedLayers, layerNum])).sort(
            (a, b) => a - b
          ),
          solvedChallenges: prev.solvedChallenges + 1,
          bytes: prev.bytes + bonusBytes,
          totalBytes: prev.totalBytes + bonusBytes,
          runBytes:
            (prev.runBytes ?? (prev.overclockLevel > 0 ? 0 : prev.totalBytes)) + bonusBytes,
          lastSavedAt: Date.now(),
        }),
        40
      );
      reactorRef.current?.triggerUpgradePulse('#38BDF8', `LAYER ${layerNum} ONLINE!`);
      pushToast({
        type: 'success',
        title: isDe ? `OSI Layer ${layerNum} gezündet!` : `OSI Layer ${layerNum} Online!`,
        message: `+${formatBytesCompact(bonusBytes)} · +40 XP`,
      });
      setChallenge(null);
      return;
    }

    if (challenge.purpose === 'incident-fix' || challenge.purpose === 'glitch-double') {
      audioEngine.playArcadeOverdriveDrop();
      const multBonus = challenge.purpose === 'glitch-double' ? 2 : 1;
      const jackpot = Math.max(
        140 * multBonus,
        Math.round((s.baseBps * 30 + s.clickPower * 18) * s.eventRewardMult * multBonus)
      );
      commitAndSave(
        (prev) => ({
          ...prev,
          bytes: prev.bytes + jackpot,
          totalBytes: prev.totalBytes + jackpot,
          runBytes:
            (prev.runBytes ?? (prev.overclockLevel > 0 ? 0 : prev.totalBytes)) + jackpot,
          solvedChallenges: prev.solvedChallenges + 1,
          incidentsResolved: (prev.incidentsResolved ?? 0) + 1,
          lastSavedAt: Date.now(),
        }),
        25
      );
      setOverdriveSec((prev) => Math.max(prev, challenge.purpose === 'glitch-double' ? 18 : 12));
      reactorRef.current?.triggerUpgradePulse('#FACC15', `+${formatBytesCompact(jackpot)}!`);
      pushToast({
        type: 'success',
        title: challenge.incident
          ? l(challenge.incident.successQuip)
          : isDe
            ? 'Störung erfolgreich gepatcht!'
            : 'Incident Patched!',
        message: `+${formatBytesCompact(jackpot)} · ×7 Boost · +25 XP`,
      });
      setChallenge(null);
      return;
    }

    // Golden Overdrive OR Manual Quiz-Turbo
    audioEngine.playArcadeOverdriveDrop();
    const isGolden = challenge.purpose === 'golden-overdrive';
    const bonusBytes = Math.max(
      isGolden ? 160 : 85,
      Math.round(
        (s.baseBps * (isGolden ? 28 : 16) + s.clickPower * (isGolden ? 18 : 11)) *
          s.eventRewardMult
      )
    );
    const xpGain = isGolden ? 25 : 15;
    const duration = isGolden ? s.overdriveDurationSec : Math.round(s.overdriveDurationSec * 0.75);

    commitAndSave(
      (prev) => ({
        ...prev,
        bytes: prev.bytes + bonusBytes,
        totalBytes: prev.totalBytes + bonusBytes,
        runBytes:
          (prev.runBytes ?? (prev.overclockLevel > 0 ? 0 : prev.totalBytes)) + bonusBytes,
        solvedChallenges: prev.solvedChallenges + 1,
        lastSavedAt: Date.now(),
      }),
      xpGain
    );
    setOverdriveSec((prev) => Math.max(prev, duration));
    if (!isGolden) {
      setQuizCooldownSec(42);
    }
    reactorRef.current?.triggerUpgradePulse('#FACC15', `×7 OVERDRIVE (${duration}s)`);
    pushToast({
      type: 'success',
      title: isDe
        ? `×7 OSI-Overdrive aktiv (${duration}s)!`
        : `×7 OSI Overdrive Active (${duration}s)!`,
      message: `+${formatBytesCompact(bonusBytes)} · +${xpGain} XP`,
    });
    setChallenge(null);
  };

  // BUG #3 FIXED: Atomic ref-safe generator purchase (pure updater, side-effect outside render)
  const handleBuyGenerator = (layer: number) => {
    let boughtCount = 0;
    const saved = commitAndSave((prev) => {
      const prevOwned = prev.generators[layer] ?? 0;
      const liveQuote = computeBulkGeneratorPurchase(layer, prevOwned, prev.bytes, buyMode);
      if (prev.bytes < liveQuote.totalCost) return null;
      boughtCount = liveQuote.count;
      return {
        ...prev,
        bytes: prev.bytes - liveQuote.totalCost,
        generators: {
          ...prev.generators,
          [layer]: prevOwned + liveQuote.count,
        },
        lastSavedAt: Date.now(),
      };
    });
    if (!saved) return;

    audioEngine.playArcadeSwitch(layer);
    setRecentPurchaseLayer(layer);
    window.setTimeout(() => {
      setRecentPurchaseLayer((cur) => (cur === layer ? null : cur));
    }, 350);

    const genDef = OSI_GENERATORS.find((g) => g.layer === layer);
    if (genDef) {
      reactorRef.current?.triggerSkillBolt(`+L${layer} ×${boughtCount}`, genDef.color, false);
    }
  };

  // BUG #3 FIXED: Atomic ref-safe Power-Up purchase with visual Reactor evolution pulse
  const handleBuyUpgrade = (up: OsiUpgradeDef) => {
    const saved = commitAndSave((prev) => {
      if (hasOsiUpgrade(prev, up.id) || !isOsiUpgradeUnlockable(prev, up) || prev.bytes < up.cost) {
        return null;
      }
      return {
        ...prev,
        bytes: prev.bytes - up.cost,
        purchasedUpgrades: [...(prev.purchasedUpgrades ?? []), up.id],
        lastSavedAt: Date.now(),
      };
    }, 10);
    if (!saved) return;

    audioEngine.playArcadeCash();
    reactorRef.current?.triggerUpgradePulse(up.accent, l(up.name));
    pushToast({
      type: 'success',
      title: l(up.name),
      message: `${l(up.effectText)} · +10 XP`,
    });
  };

  // BUG #2 FIXED: Clean Overclock Prestige Reset with Cores & Skill Tree preservation
  const handleTriggerOverclock = () => {
    const current = simRef.current;
    if (!canTriggerOverclock(current)) return;

    audioEngine.playArcadeFanfare();
    const { nextState, earnedCores } = buildOverclockResetState(current, Date.now());
    simRef.current = nextState;
    setSim(nextState);
    setOverdriveSec(0);
    setClickstormSec(0);
    setBurstSec(0);
    setCombo(0);
    setActiveComet(null);
    setHotspotLayer(null);
    setChallenge(null);
    setIncidentBanner(null);
    saveOsiClickerState(nextState, 120);
    reactorRef.current?.triggerUpgradePulse('#F59E0B', `OVERCLOCK TIER ${nextState.overclockLevel}!`);
    pushToast({
      type: 'levelup',
      title: isDe
        ? `Overclock Stufe ${nextState.overclockLevel} aktiviert!`
        : `Overclock Tier ${nextState.overclockLevel} Activated!`,
      message: isDe
        ? `+${earnedCores} Overclock-Kerne verdient · +120 Profil-XP`
        : `+${earnedCores} Overclock Cores earned · +120 Profile XP`,
    });
  };

  const handleBuyPrestigeNode = (nodeId: string) => {
    const node = OSI_PRESTIGE_NODES.find((n) => n.id === nodeId);
    if (!node) return;

    const saved = commitAndSave((prev) => {
      if (!canPurchasePrestigeNode(prev, nodeId)) return null;
      return {
        ...prev,
        overclockCores: (prev.overclockCores ?? 0) - node.costCores,
        prestigeNodes: [...(prev.prestigeNodes ?? []), nodeId],
        unlockedLayers:
          nodeId === 'oc_auto_layer2'
            ? Array.from(new Set([...prev.unlockedLayers, 2])).sort((a, b) => a - b)
            : prev.unlockedLayers,
        lastSavedAt: Date.now(),
      };
    }, 25);
    if (!saved) return;

    audioEngine.playArcadeFanfare();
    reactorRef.current?.triggerUpgradePulse(node.accent, l(node.name));
    pushToast({
      type: 'success',
      title: l(node.name),
      message: l(node.effect),
    });
  };

  // Compute visible & affordable Power-Ups for the permanent Right-Column Dock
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

    return { owned, available, upcoming };
  }, [sim]);

  const cometClickGoal = hasPrestigeNode(sim, 'oc_comet_magnet')
    ? Math.max(16, Math.round((hasOsiUpgrade(sim, 'up_golden_radar') ? 24 : 35) * 0.72))
    : hasOsiUpgrade(sim, 'up_golden_radar')
      ? 24
      : 35;

  return (
    <ArcadeGameShell
      title="OSI Cookie Clicker"
      subtitle={
        isDe
          ? '3-Spalten-Kommandozentrale · Live-Serverrack · 40 Power-Ups · Skills & Overclock-Baum'
          : '3-Column Command Center · Live Server Rack · 40 Power-Ups · Skills & Prestige Tree'
      }
      maxWidthClass="max-w-[1440px]"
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
          <span className="font-mono text-cyan-600 dark:text-cyan-400 tabular-nums">
            {isDe ? 'Kühlmittel' : 'Coolant'} ×{stats.coolantMult.toFixed(2)}
          </span>
          <span aria-hidden="true" className="text-slate-400">·</span>
          <span className="font-mono text-slate-600 dark:text-slate-300 tabular-nums">
            {upgradeBuckets.owned.length}/{OSI_UPGRADES.length} {isDe ? 'Upgrades' : 'Upgrades'}
          </span>
        </>
      }
    >
      <div className="space-y-4">
        {/* Top Admin Comedy Live News Ticker */}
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

        {/* Offline Welcome-Back Banner */}
        {offlineBanner && (
          <div className="surface-card rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-emerald-500/35">
            <div className="min-w-0">
              <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {isDe
                  ? 'Während du weg warst — dein Rechenzentrum lief weiter!'
                  : 'While you were away — your datacenter kept humming!'}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 tabular-nums">
                {isDe
                  ? `Dein Rack hat in ${Math.round(offlineBanner.elapsedSeconds / 60)} Min. ${formatBytesCompact(offlineBanner.earnedBytes)} geschaufelt — ohne abzubrennen.`
                  : `Your rack hauled ${formatBytesCompact(offlineBanner.earnedBytes)} over ${Math.round(offlineBanner.elapsedSeconds / 60)} min — without catching fire.`}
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

        {/* ================================================================ */}
        {/* 3-COLUMN SCI-FI DATACENTER COMMAND CENTER (1440px DESKTOP BASE)  */}
        {/* ================================================================ */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          {/* COLUMN 1 (LEFT · 4 cols): PLASMA OSI REACTOR & ACTIVE SKILL HOTBAR */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card rounded-2xl p-4 space-y-3.5">
              {/* Primary Telemetry Header */}
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <div className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-50 tabular-nums tracking-tight leading-none">
                    {formatBytesCompact(sim.bytes)}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums mt-1">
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
                    OC T{sim.overclockLevel}
                  </span>
                )}
              </div>

              {/* Active Buff Status Strip (Only shown while buffs are firing) */}
              {(overdriveSec > 0 || clickstormSec > 0 || burstSec > 0) && (
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono font-bold tabular-nums">
                  {overdriveSec > 0 && (
                    <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-700 dark:text-amber-300 inline-flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5 shrink-0" />
                      ×7 OVERDRIVE {overdriveSec.toFixed(1)}s
                    </span>
                  )}
                  {clickstormSec > 0 && (
                    <span className="px-2.5 py-1 rounded-lg bg-fuchsia-500/15 border border-fuchsia-500/40 text-fuchsia-700 dark:text-fuchsia-300 inline-flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 shrink-0" />
                      ×25 STORM {clickstormSec.toFixed(1)}s
                    </span>
                  )}
                  {burstSec > 0 && (
                    <span className="px-2.5 py-1 rounded-lg bg-sky-500/15 border border-sky-500/40 text-sky-700 dark:text-sky-300 inline-flex items-center gap-1">
                      <Activity className="w-3.5 h-3.5 shrink-0" />
                      ×{stats.burstMultiplier} BURST {burstSec.toFixed(1)}s
                    </span>
                  )}
                </div>
              )}

              {/* 60-FPS Sci-Fi Plasma Reactor Canvas */}
              <OsiReactorCanvas
                ref={reactorRef}
                unlockedLayers={sim.unlockedLayers}
                generators={sim.generators}
                purchasedUpgrades={sim.purchasedUpgrades}
                overdriveSec={overdriveSec}
                clickstormSec={clickstormSec}
                burstSec={burstSec}
                comboTierIndex={comboTier.tierIndex}
                droneCount={droneCount}
                coolantFillPct={stats.coolantFillPct}
                coolantMult={stats.coolantMult}
                activeComet={activeComet}
                goldenSlowdown={hasOsiUpgrade(sim, 'up_golden_radar')}
                isDe={isDe}
                onCoreClick={handleCoreClick}
                onCatchComet={handleCatchComet}
                onCometExpired={handleCometExpired}
              />

              {/* Combo-Fever Heat Meter */}
              <div className="space-y-1">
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
                    Combo {combo} · {isDe ? 'Rekord' : 'Best'} {sim.bestCombo ?? 0}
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

              {/* Active Tactical Skill Hotbar (Keys 1, 2, 3) */}
              <div className="space-y-1.5 pt-0.5">
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  <span>{isDe ? 'Taktik-Skills (Tasten 1–3)' : 'Tactical Skills (Keys 1–3)'}</span>
                  <span className="font-mono tabular-nums">
                    {isDe ? 'Komet:' : 'Comet:'} {clicksToComet}/{cometClickGoal}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {OSI_ACTIVE_SKILLS.map((skill) => {
                    const rem = skillCooldowns[skill.id];
                    const ready = rem <= 0;
                    const maxCd = Math.max(8, Math.round(skill.baseCooldownSec * stats.skillCooldownScale));
                    const cdPct = ready ? 0 : Math.min(100, (rem / maxCd) * 100);

                    return (
                      <button
                        key={skill.id}
                        type="button"
                        disabled={!ready}
                        onClick={() => handleCastSkill(skill.id)}
                        title={l(skill.shortDesc)}
                        className={`relative overflow-hidden rounded-xl px-2.5 py-2.5 min-h-[54px] border text-left transition-transform duration-150 cursor-pointer disabled:cursor-not-allowed ${
                          ready
                            ? 'bg-slate-900 text-white hover:-translate-y-0.5 active:scale-95'
                            : 'bg-slate-100/80 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-800'
                        }`}
                        style={{
                          borderColor: ready ? `${skill.accent}AA` : undefined,
                        }}
                      >
                        {!ready && (
                          <div
                            className="absolute inset-y-0 left-0 bg-slate-300/35 dark:bg-slate-700/40 pointer-events-none"
                            style={{ width: `${cdPct}%` }}
                          />
                        )}
                        <div className="relative z-10 flex items-center justify-between gap-1">
                          <span
                            className="font-mono text-[10px] font-extrabold"
                            style={{ color: ready ? skill.accent : undefined }}
                          >
                            [{skill.hotkey}]
                          </span>
                          <span className="font-mono text-[10px] font-bold tabular-nums">
                            {ready ? (isDe ? 'BEREIT' : 'READY') : `${Math.ceil(rem)}s`}
                          </span>
                        </div>
                        <div className="relative z-10 font-display text-[11px] font-bold truncate mt-0.5">
                          {l(skill.name)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Manual OSI Turbo Quiz Button OR Comet Callout */}
              {activeComet ? (
                <div className="px-3 py-2.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-xs font-bold text-amber-700 dark:text-amber-300 text-center">
                  {isDe
                    ? 'Special-Paket fliegt durch den Reaktor — direkt anklicken!'
                    : 'Special Packet flying across the reactor — click to catch!'}
                </div>
              ) : (
                <button
                  type="button"
                  disabled={quizCooldownSec > 0}
                  onClick={() => openChallenge('quiz-turbo')}
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-xl btn-secondary hover:border-[var(--accent-border)] text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed tabular-nums"
                >
                  <Sparkles className="w-4 h-4 shrink-0 text-amber-500" />
                  <span className="truncate">
                    {quizCooldownSec > 0
                      ? isDe
                        ? `OSI-Turbo lädt (${Math.ceil(quizCooldownSec)}s)`
                        : `OSI Turbo recharging (${Math.ceil(quizCooldownSec)}s)`
                      : isDe
                        ? 'OSI-Turbo-Quiz starten (×7 Boost & +15 XP)'
                        : 'Start OSI Turbo Quiz (×7 Boost & +15 XP)'}
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* COLUMN 2 (CENTER · 4 cols): LIVE 7-LAYER RACK STAGE, EVENTS, ACHIEVEMENTS & PRESTIGE */}
          <div className="xl:col-span-4 space-y-4">
            {/* Live Comedy Incident Banner */}
            {incidentBanner && !challenge && (
              <div className="surface-card rounded-2xl px-4 py-3 border-amber-500/45 bg-amber-500/[0.07] space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="font-display text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-50 leading-snug">
                      {l(incidentBanner.incident.headline)}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300">
                      {l(incidentBanner.incident.detail)} ·{' '}
                      <span className="font-mono font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                        {Math.ceil(incidentBanner.remainingSec)}s
                      </span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      openChallenge('incident-fix', { incident: incidentBanner.incident })
                    }
                    className="flex-1 btn-accent px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Wrench className="w-3.5 h-3.5" />
                    <span>{isDe ? 'Per OSI-Quiz patchen' : 'Patch via OSI Quiz'}</span>
                  </button>
                  {skillCooldowns.emergency_hotfix <= 0 && (
                    <button
                      type="button"
                      onClick={() => handleCastSkill('emergency_hotfix')}
                      className="btn-secondary px-3 py-2 rounded-xl text-xs font-bold shrink-0 cursor-pointer"
                    >
                      [3] {isDe ? 'Sofort' : 'Instant'}
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Inline OSI Layer Sorting Challenge Card */}
            {challenge && (
              <div className="surface-card rounded-2xl p-4 border-[var(--accent-border)] space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="font-bold" style={{ color: 'var(--accent-primary)' }}>
                    {challenge.purpose === 'unlock-layer'
                      ? isDe
                        ? `LAYER ${challenge.targetLayer} FREISCHALTEN`
                        : `UNLOCK LAYER ${challenge.targetLayer}`
                      : challenge.purpose === 'glitch-double'
                        ? isDe
                          ? 'GLITCH-HOTFIX · ×2 JACKPOT'
                          : 'GLITCH HOTFIX · ×2 JACKPOT'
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

                {challenge.wrongNote && (
                  <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-800 dark:text-amber-200 leading-snug">
                    {challenge.wrongNote} — {isDe ? 'Neue Karte gezogen:' : 'Fresh card drawn:'}
                  </div>
                )}

                <div className="surface-inset rounded-xl p-3.5 text-center space-y-0.5">
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {l(challenge.item.kind)} — {isDe ? 'Welche OSI-Schicht?' : 'Which OSI Layer?'}
                  </div>
                  <div className="font-display text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-50">
                    {challenge.item.label}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  {([7, 6, 5, 4, 3, 2, 1] as const).map((layerNum) => (
                    <button
                      key={layerNum}
                      type="button"
                      onClick={() => handleAnswerChallenge(layerNum)}
                      className="min-h-[40px] px-2.5 py-2 rounded-xl surface-inset hover:border-[var(--accent-border)] text-left text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer flex items-center justify-between gap-1"
                    >
                      <span className="truncate">{l(LAYER_SHORT_NAMES[layerNum])}</span>
                      <span className="font-mono text-[10px] text-slate-400 shrink-0">
                        L{layerNum}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Center Stage View Switcher: Live-Rack | Erfolge | Overclock */}
            <div className="flex items-center justify-between gap-2">
              <StudioSegmentedTabs
                variant="underline"
                ariaLabel={isDe ? 'Zentrale Bühnen-Ansicht' : 'Center Stage View'}
                value={centerTab}
                onChange={setCenterTab}
                items={[
                  {
                    id: 'rack',
                    label: isDe ? 'Live-Rack' : 'Live Rack',
                    count: `${sim.unlockedLayers.length}/7`,
                  },
                  {
                    id: 'achievements',
                    label: isDe ? 'Erfolge' : 'Milestones',
                    count: `${sim.unlockedAchievements?.length ?? 0}/${OSI_CLICKER_ACHIEVEMENTS.length}`,
                  },
                  {
                    id: 'prestige',
                    label: 'Overclock',
                    count:
                      canOverclock
                        ? `+${pendingCores}`
                        : (sim.overclockCores ?? 0) > 0
                          ? `${sim.overclockCores}`
                          : `T${sim.overclockLevel}`,
                  },
                ]}
              />
            </div>

            {centerTab === 'rack' && (
              <div className="space-y-2.5">
                <OsiLiveRackStage
                  sim={sim}
                  activeBpsMultiplier={activeBpsMultiplier}
                  overdriveSec={overdriveSec}
                  clickstormSec={clickstormSec}
                  hotspotLayer={hotspotLayer}
                  recentPurchaseLayer={recentPurchaseLayer}
                  isDe={isDe}
                  onClaimHotspot={handleClaimHotspot}
                  onUnlockLayerRequest={(layer) =>
                    openChallenge('unlock-layer', { targetLayer: layer })
                  }
                />
                <div className="px-1 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  <span>
                    {isDe
                      ? '7-Schichten-Live-Rack · Klicke auf goldene Data-Spikes!'
                      : '7-Layer Live Rack · Click golden Data Spikes!'}
                  </span>
                  <span className="font-mono">
                    {isDe ? 'Run:' : 'Run:'} {formatBytesCompact(runBytes)} ·{' '}
                    {isDe ? 'Gesamt:' : 'Total:'} {formatBytesCompact(sim.totalBytes)}
                  </span>
                </div>
              </div>
            )}

            {centerTab === 'achievements' && (
              <OsiAchievementsPanel
                sim={sim}
                coolantMult={stats.coolantMult}
                coolantFillPct={stats.coolantFillPct}
                isDe={isDe}
                l={l}
              />
            )}

            {centerTab === 'prestige' && (
              <OsiPrestigeTreePanel
                sim={sim}
                isDe={isDe}
                l={l}
                onTriggerOverclock={handleTriggerOverclock}
                onBuyPrestigeNode={handleBuyPrestigeNode}
              />
            )}
          </div>

          {/* COLUMN 3 (RIGHT · 4 cols): PERMANENT POWER-UP ICON DOCK + L1-L7 GENERATOR SHOP */}
          <div className="xl:col-span-4 space-y-4">
            {/* ALWAYS-VISIBLE Visual Power-Up Icon Dock */}
            <OsiPowerUpDock
              bytes={sim.bytes}
              available={upgradeBuckets.available}
              upcoming={upgradeBuckets.upcoming}
              owned={upgradeBuckets.owned}
              isDe={isDe}
              l={l}
              onBuyUpgrade={handleBuyUpgrade}
            />

            {/* L1-L7 OSI Hardware Generator Store */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
                <h2 className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-50">
                  {isDe ? 'OSI-Generatoren (L1–L7)' : 'OSI Generators (L1–L7)'}
                </h2>
                <StudioSegmentedTabs
                  variant="rail"
                  ariaLabel={isDe ? 'Kaufmenge' : 'Buy quantity'}
                  value={buyMode}
                  onChange={setBuyMode}
                  items={[
                    { id: '1', label: '×1' },
                    { id: '10', label: '×10' },
                    { id: '25', label: '×25' },
                    { id: 'max', label: 'MAX' },
                  ]}
                />
              </div>

              <div className="studio-list">
                {OSI_GENERATORS.map((gen) => {
                  const unlocked = sim.unlockedLayers.includes(gen.layer);
                  const owned = sim.generators[gen.layer] ?? 0;
                  const quote = computeBulkGeneratorPurchase(gen.layer, owned, sim.bytes, buyMode);
                  const canAfford = unlocked && sim.bytes >= quote.totalCost;
                  const readyToUnlock = !unlocked && canUnlockOsiLayer(sim, gen.layer);
                  const prevUnlocked =
                    gen.layer === 1 || sim.unlockedLayers.includes(gen.layer - 1);
                  const layerBps = computeOsiLayerBps(sim, gen.layer) * activeBpsMultiplier;
                  const sharePct =
                    activeBps > 0 && layerBps > 0 ? Math.round((layerBps / activeBps) * 100) : 0;
                  const unlockPct = Math.min(
                    100,
                    gen.unlockRequirementBytes > 0
                      ? Math.round((runBytes / gen.unlockRequirementBytes) * 100)
                      : 100
                  );

                  return (
                    <div
                      key={gen.layer}
                      className={`studio-row-static px-3.5 py-2.5 flex items-center justify-between gap-2.5 transition-colors ${
                        !unlocked && !readyToUnlock ? 'opacity-70' : ''
                      } ${recentPurchaseLayer === gen.layer ? 'bg-sky-500/10' : ''}`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0 flex-1">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center font-mono text-xs font-extrabold text-white shrink-0"
                          style={{ backgroundColor: unlocked ? gen.color : '#475569' }}
                        >
                          L{gen.layer}
                        </div>

                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-display text-xs sm:text-[13px] font-bold text-slate-900 dark:text-slate-50 truncate">
                              {l(gen.name)}
                            </span>
                            {unlocked && (
                              <span className="font-mono text-xs font-extrabold text-slate-700 dark:text-slate-200 tabular-nums shrink-0">
                                {owned}
                              </span>
                            )}
                          </div>

                          {unlocked ? (
                            <div className="space-y-1">
                              <div className="flex items-center justify-between text-[11px] tabular-nums">
                                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                                  {owned > 0
                                    ? `${formatBytesCompact(layerBps)}/s`
                                    : `+${formatBytesCompact(gen.baseBps)}/s`}
                                </span>
                                {owned > 0 && (
                                  <span className="font-mono text-[10px] text-slate-400">
                                    {sharePct}%
                                  </span>
                                )}
                              </div>
                              {owned > 0 && (
                                <div className="w-full h-1 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
                                  <div
                                    className="h-full rounded-full transition-all duration-200"
                                    style={{
                                      width: `${Math.max(4, sharePct)}%`,
                                      backgroundColor: gen.color,
                                    }}
                                  />
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="space-y-1">
                              <div className="flex justify-between text-[10.5px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                                <span className="truncate">
                                  {!prevUnlocked
                                    ? isDe
                                      ? `Erst L${gen.layer - 1}`
                                      : `Unlock L${gen.layer - 1}`
                                    : formatBytesCompact(gen.unlockRequirementBytes)}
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
                          className={`min-w-[104px] min-h-[42px] px-2.5 py-1.5 rounded-xl text-[11px] font-bold tabular-nums transition-transform active:scale-95 shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                            canAfford ? 'btn-accent' : 'btn-secondary'
                          }`}
                        >
                          <div className="leading-tight">+{quote.count}</div>
                          <div className="font-mono text-[10.5px] opacity-90 leading-tight">
                            {formatBytesCompact(quote.totalCost)}
                          </div>
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={!readyToUnlock}
                          onClick={() =>
                            openChallenge('unlock-layer', { targetLayer: gen.layer })
                          }
                          className={`min-w-[104px] min-h-[42px] px-2.5 py-1.5 rounded-xl text-[11px] font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                            readyToUnlock ? 'btn-accent' : 'btn-secondary'
                          }`}
                        >
                          {readyToUnlock ? (
                            <Unlock className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <Lock className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span className="whitespace-nowrap">
                            {readyToUnlock
                              ? isDe
                                ? 'Quiz'
                                : 'Quiz'
                              : formatBytesCompact(gen.unlockRequirementBytes)}
                          </span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Quiet Bottom Stats Summary */}
              <div className="px-1 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  {isDe
                    ? `Quiz-Bonus ×${(1 + Math.min(2.5, sim.solvedChallenges * 0.05)).toFixed(2)} · ${sim.incidentsResolved ?? 0} Pannen`
                    : `Quiz Bonus ×${(1 + Math.min(2.5, sim.solvedChallenges * 0.05)).toFixed(2)} · ${sim.incidentsResolved ?? 0} Incidents`}
                </span>
                <span className="font-mono">
                  {sim.totalClicks.toLocaleString()} {isDe ? 'Klicks' : 'Clicks'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ArcadeGameShell>
  );
}
