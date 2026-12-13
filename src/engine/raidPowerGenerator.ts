import type { RaidScenario, RaidScenarioType } from '../types/games';

export function computeRaidSizing(
  requiredCapacityTb: number,
  driveSizeTb: number,
  faultTolerance: 0 | 1 | 2,
  performancePriority: boolean
): {
  optimalRaidLevel: 'RAID 0' | 'RAID 1' | 'RAID 5' | 'RAID 6' | 'RAID 10';
  minDrives: number;
  usableCapacityTb: number;
} {
  if (faultTolerance === 0) {
    const minDrives = Math.max(2, Math.ceil(requiredCapacityTb / driveSizeTb));
    return {
      optimalRaidLevel: 'RAID 0',
      minDrives,
      usableCapacityTb: minDrives * driveSizeTb,
    };
  }

  if (faultTolerance === 2) {
    // Must survive any 2 simultaneous drive failures -> RAID 6
    const dataDrives = Math.max(2, Math.ceil(requiredCapacityTb / driveSizeTb));
    const minDrives = dataDrives + 2;
    return {
      optimalRaidLevel: 'RAID 6',
      minDrives,
      usableCapacityTb: dataDrives * driveSizeTb,
    };
  }

  // faultTolerance === 1
  if (performancePriority) {
    const dataDrives = Math.ceil(requiredCapacityTb / driveSizeTb);
    if (dataDrives <= 1) {
      return {
        optimalRaidLevel: 'RAID 1',
        minDrives: 2,
        usableCapacityTb: driveSizeTb,
      };
    }
    const minDrives = dataDrives * 2;
    return {
      optimalRaidLevel: 'RAID 10',
      minDrives,
      usableCapacityTb: dataDrives * driveSizeTb,
    };
  }

  // Capacity-optimized 1-drive fault tolerance
  const dataDrives = Math.ceil(requiredCapacityTb / driveSizeTb);
  if (dataDrives <= 1) {
    return {
      optimalRaidLevel: 'RAID 1',
      minDrives: 2,
      usableCapacityTb: driveSizeTb,
    };
  }
  const minDrives = Math.max(3, dataDrives + 1);
  return {
    optimalRaidLevel: 'RAID 5',
    minDrives,
    usableCapacityTb: (minDrives - 1) * driveSizeTb,
  };
}

export function computeBackupCycle(
  strategy: 'Full' | 'Incremental' | 'Differential',
  baseDataGb: number,
  dailyChangeGb: number,
  days = 7
): { totalBackupStorageGb: number; restoreChainCount: number } {
  // Day 1 is always Full; Days 2..days follow the chosen strategy
  const extraDays = Math.max(0, days - 1);
  if (strategy === 'Full') {
    return {
      totalBackupStorageGb: baseDataGb * days,
      restoreChainCount: 1,
    };
  }
  if (strategy === 'Incremental') {
    return {
      totalBackupStorageGb: baseDataGb + extraDays * dailyChangeGb,
      restoreChainCount: days,
    };
  }
  // Differential: Day 2 = 1*change, Day 3 = 2*change, ..., Day N = (N-1)*change
  const diffSum = dailyChangeGb * ((extraDays * (extraDays + 1)) / 2);
  return {
    totalBackupStorageGb: baseDataGb + diffSum,
    restoreChainCount: extraDays > 0 ? 2 : 1,
  };
}

export function computeUpsAndPower(
  loadWatts: number,
  batteryWh: number,
  efficiency: number,
  kwhPriceEur: number
): { upsRuntimeMinutes: number; annualCostEur: number } {
  const runtimeHours = (batteryWh * efficiency) / loadWatts;
  const upsRuntimeMinutes = Math.round(runtimeHours * 60);
  const annualKwh = (loadWatts / 1000) * 24 * 365;
  const annualCostEur = Math.round(annualKwh * kwhPriceEur);
  return { upsRuntimeMinutes, annualCostEur };
}

export function generateRaidPowerScenario(
  preferredType?: RaidScenarioType,
  rng: () => number = Math.random
): RaidScenario {
  const types: RaidScenarioType[] = ['raid', 'backup', 'ups'];
  const type = preferredType ?? types[Math.floor(rng() * types.length)];
  const uid = Math.floor(rng() * 100000);

  if (type === 'raid') {
    const driveSizes = [2, 4, 6, 8];
    const driveSizeTb = driveSizes[Math.floor(rng() * driveSizes.length)];
    const faultOptions: (0 | 1 | 2)[] = [1, 1, 2, 2, 0];
    const faultTolerance = faultOptions[Math.floor(rng() * faultOptions.length)];
    const performancePriority = faultTolerance === 1 && rng() > 0.55;
    const multiplier = faultTolerance === 0 ? 3 : 2 + Math.floor(rng() * 3); // 2..4
    const requiredCapacityTb = driveSizeTb * multiplier;

    const result = computeRaidSizing(
      requiredCapacityTb,
      driveSizeTb,
      faultTolerance,
      performancePriority
    );

    const perfNoteDe = performancePriority
      ? 'Hohe Schreib-IOPS (Datenbank-Workload) sind zwingend erforderlich (keine Paritätsberechnung).'
      : 'Maximale Speichereffizienz bei minimaler Festplattenanzahl steht im Vordergrund.';
    const perfNoteEn = performancePriority
      ? 'High write IOPS (database workload) are mandatory — avoid parity write penalty.'
      : 'Maximum storage efficiency with the fewest possible drives is prioritized.';

    return {
      id: `raid_${uid}`,
      type: 'raid',
      requiredCapacityTb,
      driveSizeTb,
      faultTolerance,
      performancePriority,
      ...result,
      prompt: {
        de: `Ein Kunde benötigt mindestens ${requiredCapacityTb} TB nutzbaren Speicher mit ${driveSizeTb} TB Festplatten. Das Array muss ${faultTolerance === 0 ? 'keinen Ausfall (nur maximale Geschwindigkeit)' : faultTolerance === 1 ? '1 Festplattenausfall' : '2 gleichzeitige Festplattenausfälle'} überstehen. ${perfNoteDe}`,
        en: `A client requires at least ${requiredCapacityTb} TB usable storage using ${driveSizeTb} TB drives. The array must survive ${faultTolerance === 0 ? '0 drive failures (maximum speed only)' : faultTolerance === 1 ? '1 drive failure' : '2 simultaneous drive failures'}. ${perfNoteEn}`,
      },
      explanation: {
        de: `${result.optimalRaidLevel} erfüllt alle Anforderungen: Bei ${driveSizeTb} TB Platten werden mindestens ${result.minDrives} Laufwerke benötigt, was exakt ${result.usableCapacityTb} TB Nutzkapazität ergibt.`,
        en: `${result.optimalRaidLevel} meets all criteria: Using ${driveSizeTb} TB drives requires a minimum of ${result.minDrives} drives, yielding exactly ${result.usableCapacityTb} TB usable capacity.`,
      },
    };
  }

  if (type === 'backup') {
    const strategies: ('Full' | 'Incremental' | 'Differential')[] = ['Incremental', 'Differential', 'Full'];
    const strategy = strategies[Math.floor(rng() * strategies.length)];
    const baseDataGb = [400, 500, 800, 1000][Math.floor(rng() * 4)];
    const dailyChangeGb = [20, 40, 50, 100][Math.floor(rng() * 4)];
    const days = 7;

    const result = computeBackupCycle(strategy, baseDataGb, dailyChangeGb, days);
    const stratDe =
      strategy === 'Full'
        ? 'Vollsicherung (Full)'
        : strategy === 'Incremental'
        ? 'Inkrementelle Sicherung'
        : 'Differenzielle Sicherung';

    return {
      id: `bkp_${uid}`,
      type: 'backup',
      backupStrategy: strategy,
      baseDataGb,
      dailyChangeGb,
      days,
      ...result,
      prompt: {
        de: `7-Tage-Backup-Zyklus (Tag 1 = Vollsicherung mit ${baseDataGb} GB). An Tag 2 bis 7 ändern sich täglich ${dailyChangeGb} GB Daten. Gewählte Strategie ab Tag 2: ${stratDe}. Berechne den gesamten Speicherbedarf nach 7 Tagen und wie viele Sicherungssätze für einen kompletten Restore am Tag 7 benötigt werden.`,
        en: `7-day backup cycle (Day 1 = Full backup of ${baseDataGb} GB). On Days 2–7, ${dailyChangeGb} GB of data changes daily. Strategy from Day 2: ${strategy}. Calculate total storage consumed after 7 days and how many backup sets are required for a full restore on Day 7.`,
      },
      explanation: {
        de: `${stratDe}: Speicherbedarf = ${result.totalBackupStorageGb} GB. Für einen Restore am Tag 7 werden exakt ${result.restoreChainCount} Sicherung(en) benötigt.`,
        en: `${strategy}: Total storage = ${result.totalBackupStorageGb} GB. Restoring on Day 7 requires exactly ${result.restoreChainCount} backup set(s).`,
      },
    };
  }

  // UPS & Annual Electricity Cost
  const loadWatts = [300, 400, 500, 600, 800][Math.floor(rng() * 5)];
  const batteryWh = [450, 600, 900, 1200][Math.floor(rng() * 4)];
  const efficiency = 0.8;
  const kwhPriceEur = 0.35;

  const result = computeUpsAndPower(loadWatts, batteryWh, efficiency, kwhPriceEur);

  return {
    id: `ups_${uid}`,
    type: 'ups',
    loadWatts,
    batteryWh,
    efficiency,
    kwhPriceEur,
    ...result,
    prompt: {
      de: `Ein Server-Rack zieht dauerhaft ${loadWatts} W (24/7, 365 Tage/Jahr) bei einem Strompreis von 0,35 €/kWh. Die angeschlossene USV besitzt eine Batteriekapazität von ${batteryWh} Wh bei einem Wirkungsgrad von 80% (0,8). Berechne die USV-Überbrückungszeit (auf volle Minuten gerundet) und die jährlichen Stromkosten (auf volle EUR gerundet).`,
      en: `A server rack draws a steady ${loadWatts} W (24/7, 365 days/year) at €0.35/kWh. Its UPS has a ${batteryWh} Wh battery at 80% (0.8) efficiency. Calculate the UPS runtime (rounded to whole minutes) and annual electricity cost (rounded to whole EUR).`,
    },
    explanation: {
      de: `USV-Zeit: (${batteryWh} Wh × 0,8) / ${loadWatts} W × 60 = ${result.upsRuntimeMinutes} Min. Jahreskosten: (${loadWatts}/1000) kW × 24 × 365 × 0,35 € ≈ ${result.annualCostEur} €.`,
      en: `UPS runtime: (${batteryWh} Wh × 0.8) / ${loadWatts} W × 60 = ${result.upsRuntimeMinutes} min. Annual cost: (${loadWatts}/1000) kW × 24 × 365 × €0.35 ≈ €${result.annualCostEur}.`,
    },
  };
}

export type RaidLevelName = 'RAID 0' | 'RAID 1' | 'RAID 5' | 'RAID 6' | 'RAID 10';

export interface RaidSurvivalResult {
  status: 'healthy' | 'degraded' | 'failed';
  maxGuaranteedTolerance: number;
  netCapacityTb: number;
  rawCapacityTb: number;
  efficiencyPct: number;
}

/**
 * Evaluates real-world RAID array health given a set of failed 0-based drive indices,
 * including RAID 10 mirror-pair awareness (pair 0 = [0,1], pair 1 = [2,3], etc.).
 */
export function evaluateRaidArraySurvival(
  raidLevel: RaidLevelName,
  driveCount: number,
  driveSizeTb: number,
  failedIndices: number[]
): RaidSurvivalResult {
  const safeDrives = Math.max(2, driveCount);
  const rawCapacityTb = safeDrives * driveSizeTb;
  const uniqueFailed = Array.from(new Set(failedIndices)).filter((i) => i >= 0 && i < safeDrives);
  const failCount = uniqueFailed.length;

  let netCapacityTb = rawCapacityTb;
  let maxGuaranteedTolerance = 0;
  let survived = true;

  if (raidLevel === 'RAID 0') {
    netCapacityTb = rawCapacityTb;
    maxGuaranteedTolerance = 0;
    survived = failCount === 0;
  } else if (raidLevel === 'RAID 1') {
    netCapacityTb = driveSizeTb;
    maxGuaranteedTolerance = safeDrives - 1;
    survived = failCount < safeDrives;
  } else if (raidLevel === 'RAID 5') {
    netCapacityTb = Math.max(0, safeDrives - 1) * driveSizeTb;
    maxGuaranteedTolerance = 1;
    survived = failCount <= 1;
  } else if (raidLevel === 'RAID 6') {
    netCapacityTb = Math.max(0, safeDrives - 2) * driveSizeTb;
    maxGuaranteedTolerance = 2;
    survived = failCount <= 2;
  } else {
    // RAID 10: pairs of mirrored drives (0&1, 2&3, ...)
    const pairs = Math.floor(safeDrives / 2);
    netCapacityTb = pairs * driveSizeTb;
    maxGuaranteedTolerance = 1;
    survived = true;
    for (let p = 0; p < pairs; p++) {
      const aFailed = uniqueFailed.includes(p * 2);
      const bFailed = uniqueFailed.includes(p * 2 + 1);
      if (aFailed && bFailed) {
        survived = false;
        break;
      }
    }
  }

  const efficiencyPct = rawCapacityTb > 0 ? Math.round((netCapacityTb / rawCapacityTb) * 100) : 0;
  const status: RaidSurvivalResult['status'] = !survived
    ? 'failed'
    : failCount > 0
      ? 'degraded'
      : 'healthy';

  return {
    status,
    maxGuaranteedTolerance,
    netCapacityTb,
    rawCapacityTb,
    efficiencyPct,
  };
}

export interface DailyBackupBlock {
  day: number;
  kind: 'Full' | 'Incremental' | 'Differential';
  sizeGb: number;
  neededForFinalRestore: boolean;
}

/**
 * Generates day-by-day backup sizes and marks which backup sets belong to the final-day restore chain.
 */
export function computeDailyBackupSizes(
  strategy: 'Full' | 'Incremental' | 'Differential',
  baseDataGb: number,
  dailyChangeGb: number,
  days = 7
): DailyBackupBlock[] {
  const blocks: DailyBackupBlock[] = [];
  for (let d = 1; d <= days; d++) {
    if (d === 1 || strategy === 'Full') {
      blocks.push({
        day: d,
        kind: 'Full',
        sizeGb: baseDataGb,
        neededForFinalRestore: strategy === 'Full' ? d === days : d === 1,
      });
    } else if (strategy === 'Incremental') {
      blocks.push({
        day: d,
        kind: 'Incremental',
        sizeGb: dailyChangeGb,
        neededForFinalRestore: true,
      });
    } else {
      // Differential accumulates (d - 1) * dailyChangeGb
      blocks.push({
        day: d,
        kind: 'Differential',
        sizeGb: dailyChangeGb * (d - 1),
        neededForFinalRestore: d === days,
      });
    }
  }
  return blocks;
}

