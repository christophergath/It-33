import { EXAM_NUMERIC_TASKS } from '../data/examRichTasks';
import type { ExamNumericTaskSpec } from '../types/examSimulator';

/**
 * Parametric IHK Oldenburg / ZPA Nord-West Numeric Task Generator.
 * Every template produces fresh, clean, human-calculable numbers per exam run
 * with mathematically exact `expectedValue` and matching bilingual `workedSteps`.
 */

type Rng = () => number;

function pickOne<T>(items: readonly T[], rng: Rng): T {
  const idx = Math.floor(rng() * items.length);
  return items[Math.min(items.length - 1, Math.max(0, idx))];
}

function fmtDeInt(n: number): string {
  return Math.round(n).toLocaleString('de-DE');
}

function fmtEnInt(n: number): string {
  return Math.round(n).toLocaleString('en-US');
}

function fmtDeDec(n: number, decimals: number): string {
  return n.toLocaleString('de-DE', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function fmtEnDec(n: number, decimals: number): string {
  return n.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function roundTo(n: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round((n + Number.EPSILON) * factor) / factor;
}

export type NumericTemplateGenerator = (rng: Rng) => ExamNumericTaskSpec;

export const PARAMETRIC_NUMERIC_TEMPLATES: Record<string, NumericTemplateGenerator> = {
  /* ========================================================================
   * AP1 TEMPLATES (7 families)
   * ======================================================================== */

  num_ap1_power_socket: (rng) => {
    const breakerA = pickOne([10, 16] as const, rng);
    const wattsPerPc =
      breakerA === 10
        ? pickOne([240, 260, 280, 300, 320, 350], rng)
        : pickOne([260, 280, 310, 320, 350, 380, 420], rng);
    const maxPower = 230 * breakerA;
    const rawCount = maxPower / wattsPerPc;
    const expected = Math.floor(rawCount);

    return {
      id: 'num_ap1_power_socket',
      examPart: 'AP1',
      moduleId: 'M2',
      lessonId: 'les_s0_electro_power_safety',
      title: {
        de: `Maximale PC-Anzahl an einem ${breakerA}-A-Stromkreis`,
        en: `Maximum PCs on a ${breakerA} A Circuit Breaker`,
      },
      prompt: {
        de: `Ein Büro-Stromkreis mit 230 V Netzspannung ist mit einem ${breakerA}-A-Leitungsschutzschalter abgesichert (vereinfachte Berechnung mit cos φ = 1, Wirkleistung = Scheinleistung). Jeder IT-Arbeitsplatz (PC + 2 Monitore) nimmt unter Volllast ${wattsPerPc} W auf. Wie viele Arbeitsplätze dürfen maximal an diesem Stromkreis betrieben werden (ganze Zahl)?`,
        en: `An office 230 V circuit is protected by a ${breakerA} A breaker (assume power factor cos φ = 1). Each IT workstation draws ${wattsPerPc} W at peak load. What is the maximum whole number of workstations permitted on this circuit?`,
      },
      unit: 'PCs',
      expectedValue: expected,
      tolerance: 0,
      decimalPlaces: 0,
      formulaHint: {
        de: 'P_max = U × I; Anzahl = ⌊P_max ÷ P_PC⌋ (immer abrunden!)',
        en: 'P_max = U × I; count = floor(P_max ÷ P_PC)',
      },
      workedSteps: [
        {
          de: `1. Maximalleistung des Stromkreises: P = 230 V × ${breakerA} A = ${fmtDeInt(maxPower)} W`,
          en: `1. Maximum circuit power: P = 230 V × ${breakerA} A = ${fmtEnInt(maxPower)} W`,
        },
        {
          de: `2. Durch Arbeitsplatz-Leistung teilen: ${fmtDeInt(maxPower)} W ÷ ${wattsPerPc} W = ${fmtDeDec(rawCount, 2)}`,
          en: `2. Divide by workstation draw: ${fmtEnInt(maxPower)} W ÷ ${wattsPerPc} W = ${fmtEnDec(rawCount, 2)}`,
        },
        {
          de: `3. Sicherheitshalber immer abrunden → maximal ${expected} Arbeitsplätze`,
          en: `3. Always round down for safety → max ${expected} workstations`,
        },
      ],
    };
  },

  num_ap1_procurement: (rng) => {
    const qty = pickOne([12, 15, 20, 25, 30], rng);
    const unitPrice = pickOne([650, 720, 800, 850, 920, 1000], rng);
    const rabattPct = pickOne([5, 10, 15], rng);
    const skontoPct = pickOne([2, 3], rng);
    const freight = pickOne([120, 145, 186, 210, 240], rng);

    const listTotal = qty * unitPrice;
    const rabattEur = roundTo(listTotal * (rabattPct / 100), 2);
    const targetPrice = roundTo(listTotal - rabattEur, 2);
    const skontoEur = roundTo(targetPrice * (skontoPct / 100), 2);
    const cashPrice = roundTo(targetPrice - skontoEur, 2);
    const landedCost = roundTo(cashPrice + freight, 2);

    return {
      id: 'num_ap1_procurement',
      examPart: 'AP1',
      moduleId: 'M8',
      lessonId: 'les_s1_bwl_procurement',
      title: {
        de: `Bezugskalkulation für ${qty} Arbeitsplatz-PCs`,
        en: `Landed Cost Calculation for ${qty} Workstations`,
      },
      prompt: {
        de: `Ein Lieferant bietet ${qty} PCs zum Listenpreis von je ${fmtDeDec(unitPrice, 2)} € netto an. Sie erhalten ${rabattPct} % Mengenrabatt, ziehen bei sofortiger Zahlung ${skontoPct} % Skonto ab und zahlen zusätzlich ${fmtDeDec(freight, 2)} € Versandkosten. Berechnen Sie den gesamten Bezugspreis (Einstandspreis) in Euro.`,
        en: `A vendor quotes ${qty} PCs at €${fmtEnDec(unitPrice, 2)} list price each. You receive a ${rabattPct}% trade discount, deduct ${skontoPct}% cash discount (Skonto), and pay €${fmtEnDec(freight, 2)} freight. Calculate the total landed cost in EUR.`,
      },
      unit: '€',
      expectedValue: landedCost,
      tolerance: 1,
      decimalPlaces: 2,
      formulaHint: {
        de: 'Listenpreis − Rabatt = Zielpreis − Skonto = Barpreis + Bezugskosten = Bezugspreis',
        en: 'List price − trade discount = target price − cash discount = cash price + freight',
      },
      workedSteps: [
        {
          de: `1. Gesamt-Listenpreis: ${qty} × ${fmtDeInt(unitPrice)} € = ${fmtDeDec(listTotal, 2)} €`,
          en: `1. Total list price: ${qty} × €${fmtEnInt(unitPrice)} = €${fmtEnDec(listTotal, 2)}`,
        },
        {
          de: `2. Minus ${rabattPct} % Rabatt (−${fmtDeDec(rabattEur, 2)} €) = ${fmtDeDec(targetPrice, 2)} € Zieleinkaufspreis`,
          en: `2. Minus ${rabattPct}% trade discount (−€${fmtEnDec(rabattEur, 2)}) = €${fmtEnDec(targetPrice, 2)}`,
        },
        {
          de: `3. Minus ${skontoPct} % Skonto auf ${fmtDeDec(targetPrice, 2)} € (−${fmtDeDec(skontoEur, 2)} €) = ${fmtDeDec(cashPrice, 2)} € Bareinkaufspreis`,
          en: `3. Minus ${skontoPct}% Skonto on €${fmtEnDec(targetPrice, 2)} (−€${fmtEnDec(skontoEur, 2)}) = €${fmtEnDec(cashPrice, 2)}`,
        },
        {
          de: `4. Plus ${fmtDeDec(freight, 2)} € Versand = ${fmtDeDec(landedCost, 2)} € Bezugspreis`,
          en: `4. Plus €${fmtEnDec(freight, 2)} freight = €${fmtEnDec(landedCost, 2)} landed cost`,
        },
      ],
    };
  },

  num_ap1_transfer: (rng) => {
    const gib = pickOne([1, 2, 3, 4, 6, 8], rng);
    const mbps = pickOne([50, 100, 200, 250, 500], rng);
    const bytes = gib * 1024 * 1024 * 1024;
    const bits = bytes * 8;
    const seconds = roundTo(bits / (mbps * 1_000_000), 1);

    return {
      id: 'num_ap1_transfer',
      examPart: 'AP1',
      moduleId: 'M2',
      lessonId: 'les_m2_bandwidth_units',
      title: {
        de: `Datenübertragungszeit (${gib} GiB über ${mbps} Mbit/s)`,
        en: `Data Transfer Time (${gib} GiB over ${mbps} Mbit/s)`,
      },
      prompt: {
        de: `Ein Installations-Image mit genau ${gib} GiB Größe wird über eine netto mit ${mbps} Mbit/s nutzbare Leitung übertragen. Berechnen Sie die Übertragungsdauer in Sekunden (auf 1 Nachkommastelle runden; 1 GiB = 1024³ Byte, 1 Mbit/s = 10⁶ Bit/s).`,
        en: `An installation image of exactly ${gib} GiB is transferred over a ${mbps} Mbit/s net link. Calculate the transfer duration in seconds (round to 1 decimal place; 1 GiB = 1024³ bytes, 1 Mbit/s = 10⁶ bit/s).`,
      },
      unit: 's',
      expectedValue: seconds,
      tolerance: 0.6,
      decimalPlaces: 1,
      formulaHint: {
        de: 't = (Datenmenge in Bit) ÷ (Datenrate in Bit/s)',
        en: 't = (Data size in bits) ÷ (Data rate in bit/s)',
      },
      workedSteps: [
        {
          de: `1. GiB in Byte umrechnen: ${gib} × 1024³ = ${fmtDeInt(bytes)} Byte`,
          en: `1. Convert GiB to bytes: ${gib} × 1024³ = ${fmtEnInt(bytes)} bytes`,
        },
        {
          de: `2. Byte in Bit (× 8): ${fmtDeInt(bytes)} × 8 = ${fmtDeInt(bits)} Bit`,
          en: `2. Convert bytes to bits (× 8): ${fmtEnInt(bits)} bits`,
        },
        {
          de: `3. Durch ${mbps} Mbit/s (${fmtDeInt(mbps * 1_000_000)} Bit/s) teilen = ${fmtDeDec(seconds, 1)} s`,
          en: `3. Divide by ${fmtEnInt(mbps * 1_000_000)} bit/s = ${fmtEnDec(seconds, 1)} s`,
        },
      ],
    };
  },

  num_ap1_switch_power: (rng) => {
    const watts = pickOne([40, 50, 65, 80, 100, 120], rng);
    const rate = pickOne([0.30, 0.32, 0.35, 0.38, 0.40], rng);
    const kw = watts / 1000;
    const kwh = roundTo(kw * 8760, 2);
    const cost = roundTo(kwh * rate, 2);

    return {
      id: 'num_ap1_switch_power',
      examPart: 'AP1',
      moduleId: 'M2',
      lessonId: 'les_s0_ergonomics_greenit',
      title: {
        de: `Jährliche Stromkosten eines 24/7-Switches (${watts} W)`,
        en: `Annual Power Cost of a 24/7 Switch (${watts} W)`,
      },
      prompt: {
        de: `Ein Core-Switch nimmt dauerhaft ${watts} W auf und läuft 24 Stunden am Tag an 365 Tagen im Jahr (8.760 h). Der Strompreis beträgt ${fmtDeDec(rate, 2)} €/kWh. Berechnen Sie die jährlichen Stromkosten in Euro (auf 2 Nachkommastellen).`,
        en: `A core switch draws ${watts} W continuously for 8,760 hours per year at €${fmtEnDec(rate, 2)}/kWh. Calculate the annual electricity cost in EUR (2 decimals).`,
      },
      unit: '€',
      expectedValue: cost,
      tolerance: 0.25,
      decimalPlaces: 2,
      formulaHint: {
        de: 'Kosten = (P [W] ÷ 1000) × 8.760 h × Strompreis [€/kWh]',
        en: 'Cost = (P [W] ÷ 1000) × 8,760 h × rate [€/kWh]',
      },
      workedSteps: [
        {
          de: `1. Leistung in kW: ${watts} W ÷ 1000 = ${fmtDeDec(kw, 3)} kW`,
          en: `1. Convert watts to kW: ${watts} ÷ 1000 = ${kw} kW`,
        },
        {
          de: `2. Jahresverbrauch: ${fmtDeDec(kw, 3)} kW × 8.760 h = ${fmtDeDec(kwh, 2)} kWh`,
          en: `2. Annual energy: ${kw} kW × 8,760 h = ${fmtEnDec(kwh, 2)} kWh`,
        },
        {
          de: `3. Stromkosten: ${fmtDeDec(kwh, 2)} kWh × ${fmtDeDec(rate, 2)} €/kWh = ${fmtDeDec(cost, 2)} €`,
          en: `3. Cost: ${fmtEnDec(kwh, 2)} kWh × €${fmtEnDec(rate, 2)} = €${fmtEnDec(cost, 2)}`,
        },
      ],
    };
  },

  num_ap1_afa: (rng) => {
    const tuple = pickOne(
      [
        { cost: 7200, life: 3, afterYears: 2 },
        { cost: 9600, life: 3, afterYears: 1 },
        { cost: 12000, life: 4, afterYears: 3 },
        { cost: 15000, life: 5, afterYears: 2 },
        { cost: 18000, life: 3, afterYears: 2 },
        { cost: 24000, life: 4, afterYears: 2 },
      ] as const,
      rng
    );
    const annual = tuple.cost / tuple.life;
    const depreciated = annual * tuple.afterYears;
    const bookValue = tuple.cost - depreciated;

    return {
      id: 'num_ap1_afa',
      examPart: 'AP1',
      moduleId: 'M8',
      lessonId: 'les_exp_it_economics_kpi',
      title: {
        de: 'Lineare Abschreibung (AfA) & Restbuchwert',
        en: 'Straight-Line Depreciation & Book Value',
      },
      prompt: {
        de: `Ein neuer Abteilungsserver wird für ${fmtDeInt(tuple.cost)} € netto angeschafft und über eine Nutzungsdauer von ${tuple.life} Jahren linear abgeschrieben. Wie hoch ist der Restbuchwert nach genau ${tuple.afterYears} ${tuple.afterYears === 1 ? 'Jahr' : 'Jahren'} in Euro?`,
        en: `A departmental server costs €${fmtEnInt(tuple.cost)} net and is depreciated linearly over ${tuple.life} years. What is its remaining book value after exactly ${tuple.afterYears} ${tuple.afterYears === 1 ? 'year' : 'years'} in EUR?`,
      },
      unit: '€',
      expectedValue: bookValue,
      tolerance: 0,
      decimalPlaces: 0,
      formulaHint: {
        de: 'AfA/Jahr = Anschaffung ÷ Nutzungsdauer; Restbuchwert = Anschaffung − (Jahre × AfA/Jahr)',
        en: 'Annual AfA = Cost ÷ Life; Book Value = Cost − (Years × Annual AfA)',
      },
      workedSteps: [
        {
          de: `1. Jährliche AfA: ${fmtDeInt(tuple.cost)} € ÷ ${tuple.life} Jahre = ${fmtDeInt(annual)} €/Jahr`,
          en: `1. Annual depreciation: €${fmtEnInt(tuple.cost)} ÷ ${tuple.life} = €${fmtEnInt(annual)}/yr`,
        },
        {
          de: `2. Kumulierte Abschreibung nach ${tuple.afterYears} J.: ${tuple.afterYears} × ${fmtDeInt(annual)} € = ${fmtDeInt(depreciated)} €`,
          en: `2. Accumulated after ${tuple.afterYears} yr(s): ${tuple.afterYears} × €${fmtEnInt(annual)} = €${fmtEnInt(depreciated)}`,
        },
        {
          de: `3. Restbuchwert: ${fmtDeInt(tuple.cost)} € − ${fmtDeInt(depreciated)} € = ${fmtDeInt(bookValue)} €`,
          en: `3. Remaining book value: €${fmtEnInt(tuple.cost)} − €${fmtEnInt(depreciated)} = €${fmtEnInt(bookValue)}`,
        },
      ],
    };
  },

  num_ap1_algo_trace: (rng) => {
    const n = pickOne([4, 5, 6] as const, rng);
    const mult = pickOne([5, 10, 20] as const, rng);
    let sum = 0;
    const steps: Array<{ de: string; en: string }> = [];
    for (let i = 1; i <= n; i++) {
      if (i % 2 === 0) {
        const prev = sum;
        sum += i * mult;
        steps.push({
          de: `${i}. i = ${i} (gerade, ${i} MOD 2 = 0): summe = ${prev} + (${i} × ${mult}) = ${sum}`,
          en: `${i}. i = ${i} (even): sum = ${prev} + (${i} × ${mult}) = ${sum}`,
        });
      } else {
        const prev = sum;
        sum += i;
        steps.push({
          de: `${i}. i = ${i} (ungerade, ${i} MOD 2 = 1): summe = ${prev} + ${i} = ${sum}`,
          en: `${i}. i = ${i} (odd): sum = ${prev} + ${i} = ${sum}`,
        });
      }
    }

    return {
      id: 'num_ap1_algo_trace',
      examPart: 'AP1',
      moduleId: 'M7',
      lessonId: 'les_s1_algorithms_struktogramm',
      title: {
        de: 'Schreibtischtest: Pseudocode-Schleife & Modulo-Bedingung',
        en: 'Desk-Check Trace: Pseudocode Loop & Modulo Branch',
      },
      prompt: {
        de: `Gegeben ist folgender Pseudocode aus einem Bestellskript: summe = 0; FÜR i = 1 BIS ${n}: WENN (i MOD 2 == 0) DANN summe = summe + (i * ${mult}) SONST summe = summe + i; ENDE WENN; ENDE FÜR. Welchen Endwert hat die Variable „summe“ nach dem vollständigen Durchlauf?`,
        en: `Given the pseudocode: sum = 0; FOR i = 1 TO ${n}: IF (i MOD 2 == 0) THEN sum = sum + (i * ${mult}) ELSE sum = sum + i; END IF; END FOR. What is the final value of "sum" after the loop completes?`,
      },
      unit: 'Wert',
      expectedValue: sum,
      tolerance: 0,
      decimalPlaces: 0,
      formulaHint: {
        de: `Schrittweise Wertetabelle für i = 1 bis ${n} anlegen (MOD = Divisionsrest)`,
        en: `Build a step-by-step trace table for i = 1 to ${n} (MOD = remainder)`,
      },
      workedSteps: steps,
    };
  },

  num_ap1_image_storage: (rng) => {
    const preset = pickOne(
      [
        { label: 'Full-HD', w: 1920, h: 1080, bpp: 24, count: 16 },
        { label: 'Full-HD', w: 1920, h: 1080, bpp: 32, count: 10 },
        { label: 'WQHD', w: 2560, h: 1440, bpp: 24, count: 8 },
        { label: '4K UHD', w: 3840, h: 2160, bpp: 24, count: 4 },
        { label: 'HD', w: 1280, h: 720, bpp: 24, count: 25 },
      ] as const,
      rng
    );
    const bytesPerPixel = preset.bpp / 8;
    const bytesPerImg = preset.w * preset.h * bytesPerPixel;
    const totalBytes = bytesPerImg * preset.count;
    const totalMiB = roundTo(totalBytes / (1024 * 1024), 1);

    return {
      id: 'num_ap1_image_storage',
      examPart: 'AP1',
      moduleId: 'M2',
      lessonId: 'les_s0_binary_hex',
      title: {
        de: `Speicherbedarf unkomprimierter ${preset.label}-Bilder (MiB)`,
        en: `Storage Size of Uncompressed ${preset.label} Images (MiB)`,
      },
      prompt: {
        de: `Eine Qualitätskamera speichert ${preset.count} unkomprimierte Einzelbilder in ${preset.label}-Auflösung (${preset.w} × ${preset.h} Pixel) mit einer Farbtiefe von ${preset.bpp} Bit pro Pixel. Berechnen Sie den gesamten Speicherbedarf in MiB (1 MiB = 1024² Byte, auf 1 Nachkommastelle runden).`,
        en: `A camera stores ${preset.count} uncompressed ${preset.label} images (${preset.w} × ${preset.h} px) at ${preset.bpp}-bit color depth. Calculate the total storage size in MiB (1 MiB = 1024² bytes, round to 1 decimal).`,
      },
      unit: 'MiB',
      expectedValue: totalMiB,
      tolerance: 0.4,
      decimalPlaces: 1,
      formulaHint: {
        de: 'Größe [MiB] = (Breite × Höhe × (Farbtiefe ÷ 8) × Anzahl) ÷ 1024²',
        en: 'Size [MiB] = (Width × Height × (bpp ÷ 8) × Count) ÷ 1024²',
      },
      workedSteps: [
        {
          de: `1. Byte pro Bild: ${preset.w} × ${preset.h} × ${bytesPerPixel} Byte = ${fmtDeInt(bytesPerImg)} Byte`,
          en: `1. Bytes per image: ${preset.w} × ${preset.h} × ${bytesPerPixel} B = ${fmtEnInt(bytesPerImg)} B`,
        },
        {
          de: `2. Für ${preset.count} Bilder: ${fmtDeInt(bytesPerImg)} × ${preset.count} = ${fmtDeInt(totalBytes)} Byte`,
          en: `2. For ${preset.count} images: ${fmtEnInt(totalBytes)} bytes`,
        },
        {
          de: `3. In MiB (÷ 1.048.576): ${fmtDeDec(totalMiB, 1)} MiB`,
          en: `3. In MiB (÷ 1,048,576): ${fmtEnDec(totalMiB, 1)} MiB`,
        },
      ],
    };
  },

  /* ========================================================================
   * AP2 TEIL 1 TEMPLATES (8 families)
   * ======================================================================== */

  num_ap2p1_subnet_hosts: (rng) => {
    const cidr = pickOne([24, 25, 26, 27, 28, 29] as const, rng);
    const net = pickOne(
      ['10.40.12.0', '172.16.80.0', '192.168.44.0', '10.88.5.0'],
      rng
    );
    const hostBits = 32 - cidr;
    const total = Math.pow(2, hostBits);
    const usable = total - 2;

    return {
      id: 'num_ap2p1_subnet_hosts',
      examPart: 'AP1/AP2',
      moduleId: 'M1',
      lessonId: 'les_m1_vlsm_ipv6',
      title: {
        de: `Nutzbare Host-Adressen in einem /${cidr}-Subnetz`,
        en: `Usable Host Addresses in a /${cidr} Subnet`,
      },
      prompt: {
        de: `Für das neue Abteilungs-VLAN wurde das IPv4-Subnetz ${net}/${cidr} zugewiesen. Wie viele nutzbare Host-IP-Adressen (ohne Netz-ID und Broadcast) stehen in diesem Subnetz zur Verfügung?`,
        en: `The department VLAN is assigned IPv4 subnet ${net}/${cidr}. How many usable host IP addresses (excluding network ID and broadcast) are available?`,
      },
      unit: 'Hosts',
      expectedValue: usable,
      tolerance: 0,
      decimalPlaces: 0,
      formulaHint: {
        de: 'Host-Bits h = 32 − Präfix; nutzbare Hosts = 2^h − 2',
        en: 'Host bits h = 32 − prefix; usable hosts = 2^h − 2',
      },
      workedSteps: [
        {
          de: `1. Host-Bits bestimmen: 32 − ${cidr} = ${hostBits} Host-Bits`,
          en: `1. Host bits: 32 − ${cidr} = ${hostBits}`,
        },
        {
          de: `2. Adressraum: 2^${hostBits} = ${total} Adressen gesamt`,
          en: `2. Total addresses: 2^${hostBits} = ${total}`,
        },
        {
          de: `3. Abzüglich Netz-ID und Broadcast: ${total} − 2 = ${usable} nutzbare Hosts`,
          en: `3. Subtract network ID & broadcast: ${total} − 2 = ${usable} usable hosts`,
        },
      ],
    };
  },

  num_ap2p1_ipv6_subnets: (rng) => {
    const combo = pickOne(
      [
        { base: 48, target: 64, prefix: '2001:db8:4a00::/48' },
        { base: 52, target: 64, prefix: '2001:db8:4a10::/52' },
        { base: 56, target: 64, prefix: '2001:db8:4a00::/56' },
        { base: 60, target: 64, prefix: '2001:db8:4a00:f0::/60' },
        { base: 56, target: 60, prefix: '2001:db8:c000::/56' },
      ] as const,
      rng
    );
    const bits = combo.target - combo.base;
    const count = Math.pow(2, bits);

    return {
      id: 'num_ap2p1_ipv6_subnets',
      examPart: 'AP2',
      moduleId: 'M1',
      lessonId: 'les_s2_ipv6_mastery',
      title: {
        de: `IPv6-Subnetzplanung: Anzahl /${combo.target}-Netze aus einem /${combo.base}-Präfix`,
        en: `IPv6 Subnetting: Number of /${combo.target} Subnets from a /${combo.base} Prefix`,
      },
      prompt: {
        de: `Der ISP weist dem Standort das globale IPv6-Präfix ${combo.prefix} zu. Jedes interne Segment soll exakt ein /${combo.target}-Subnetz erhalten. Wie viele disjunkte /${combo.target}-Subnetze können aus diesem /${combo.base}-Block gebildet werden?`,
        en: `The ISP assigns global IPv6 prefix ${combo.prefix}. Each internal segment receives a /${combo.target} subnet. How many disjoint /${combo.target} subnets can be created from this /${combo.base} block?`,
      },
      unit: 'Subnetze',
      expectedValue: count,
      tolerance: 0,
      decimalPlaces: 0,
      formulaHint: {
        de: `Subnetz-Bits = Zielpräfix (${combo.target}) − ISP-Präfix (${combo.base}); Anzahl = 2^(Subnetz-Bits)`,
        en: `Subnet bits = target (${combo.target}) − ISP prefix (${combo.base}); count = 2^(subnet bits)`,
      },
      workedSteps: [
        {
          de: `1. Verfügbare Subnetz-Bits: ${combo.target} − ${combo.base} = ${bits} Bit`,
          en: `1. Available subnet bits: ${combo.target} − ${combo.base} = ${bits} bits`,
        },
        {
          de: `2. Anzahl möglicher /${combo.target}-Subnetze: 2^${bits} = ${fmtDeInt(count)} Subnetze`,
          en: `2. Number of /${combo.target} subnets: 2^${bits} = ${fmtEnInt(count)} subnets`,
        },
      ],
    };
  },

  num_ap2p1_raid5: (rng) => {
    const drives = pickOne([4, 5, 6, 7, 8, 9], rng);
    const tb = pickOne([2, 4, 6, 8, 10], rng);
    const usable = (drives - 1) * tb;

    return {
      id: 'num_ap2p1_raid5',
      examPart: 'AP2',
      moduleId: 'M5',
      lessonId: 'les_m5_raid_backup',
      title: {
        de: `RAID-5 Nutzkapazität (${drives} × ${tb} TB)`,
        en: `RAID-5 Usable Capacity (${drives} × ${tb} TB)`,
      },
      prompt: {
        de: `Ein Storage-Array wird mit ${drives} identischen SAS-Festplatten zu je ${tb} TB im RAID-5-Verbund konfiguriert. Wie groß ist die nutzbare Brutto-Kapazität des Verbunds in TB?`,
        en: `A storage array uses ${drives} identical ${tb} TB SAS drives in RAID 5. What is the usable capacity of the array in TB?`,
      },
      unit: 'TB',
      expectedValue: usable,
      tolerance: 0,
      decimalPlaces: 0,
      formulaHint: {
        de: 'RAID 5 Nutzkapazität = (n − 1) × Plattengröße (1 Platte für Parität)',
        en: 'RAID 5 usable = (n − 1) × drive size (1 drive parity)',
      },
      workedSteps: [
        {
          de: '1. Formel RAID 5: (Anzahl Platten − 1) × Einzelkapazität',
          en: '1. RAID 5 formula: (n − 1) × drive capacity',
        },
        {
          de: `2. Einsetzen: (${drives} − 1) × ${tb} TB = ${drives - 1} × ${tb} TB = ${usable} TB`,
          en: `2. Compute: (${drives} − 1) × ${tb} TB = ${usable} TB`,
        },
      ],
    };
  },

  num_ap2p1_raid6: (rng) => {
    const drives = pickOne([5, 6, 8, 10, 12], rng);
    const tb = pickOne([4, 6, 8, 10, 12], rng);
    const usable = (drives - 2) * tb;

    return {
      id: 'num_ap2p1_raid6',
      examPart: 'AP2',
      moduleId: 'M5',
      lessonId: 'les_m5_raid_backup',
      title: {
        de: `RAID-6 Nutzkapazität (${drives} × ${tb} TB)`,
        en: `RAID-6 Usable Capacity (${drives} × ${tb} TB)`,
      },
      prompt: {
        de: `Für das Archiv-Storage werden ${drives} Enterprise-Festplatten mit je ${tb} TB im ausfallsicheren RAID-6-Verbund (doppelte Parität) zusammengefasst. Wie groß ist die nutzbare Kapazität in TB?`,
        en: `An archive storage pool combines ${drives} enterprise drives of ${tb} TB each in RAID 6 (dual parity). What is the usable capacity in TB?`,
      },
      unit: 'TB',
      expectedValue: usable,
      tolerance: 0,
      decimalPlaces: 0,
      formulaHint: {
        de: 'RAID 6 Nutzkapazität = (n − 2) × Plattengröße (2 Platten für doppelte Parität)',
        en: 'RAID 6 usable = (n − 2) × drive size (2 drives parity)',
      },
      workedSteps: [
        {
          de: '1. Formel RAID 6: (Anzahl Platten − 2) × Einzelkapazität',
          en: '1. RAID 6 formula: (n − 2) × drive capacity',
        },
        {
          de: `2. Einsetzen: (${drives} − 2) × ${tb} TB = ${drives - 2} × ${tb} TB = ${usable} TB`,
          en: `2. Compute: (${drives} − 2) × ${tb} TB = ${usable} TB`,
        },
      ],
    };
  },

  num_ap2p1_raid10: (rng) => {
    const drives = pickOne([4, 6, 8, 10, 12], rng);
    const tb = pickOne([2, 3, 4, 6, 8], rng);
    const usable = (drives / 2) * tb;

    return {
      id: 'num_ap2p1_raid10',
      examPart: 'AP2',
      moduleId: 'M5',
      lessonId: 'les_m5_raid_backup',
      title: {
        de: `RAID-10 Nutzkapazität (${drives} × ${tb} TB)`,
        en: `RAID-10 Usable Capacity (${drives} × ${tb} TB)`,
      },
      prompt: {
        de: `Für einen hochperformanten Datenbankserver werden ${drives} NVMe-SSDs mit je ${tb} TB im RAID 10 zusammengeschaltet. Welche nutzbare Kapazität steht in TB zur Verfügung?`,
        en: `A high-IOPS database server combines ${drives} NVMe SSDs of ${tb} TB each in RAID 10. What usable capacity is available in TB?`,
      },
      unit: 'TB',
      expectedValue: usable,
      tolerance: 0,
      decimalPlaces: 0,
      formulaHint: {
        de: 'RAID 10 Nutzkapazität = (n ÷ 2) × Plattengröße (50 % Spiegelung)',
        en: 'RAID 10 usable = (n ÷ 2) × drive size (50% mirroring)',
      },
      workedSteps: [
        {
          de: '1. Im RAID 10 wird exakt die Hälfte der Gesamtkapazität für Spiegelung benötigt.',
          en: '1. RAID 10 dedicates exactly half of raw capacity to mirroring.',
        },
        {
          de: `2. (${drives} ÷ 2) × ${tb} TB = ${drives / 2} × ${tb} TB = ${usable} TB`,
          en: `2. (${drives} ÷ 2) × ${tb} TB = ${usable} TB`,
        },
      ],
    };
  },

  num_ap2p1_ups: (rng) => {
    const tuple = pickOne(
      [
        { wh: 2400, eta: 0.85, loadW: 1200 }, // 102 min
        { wh: 3000, eta: 0.80, loadW: 1500 }, // 96 min
        { wh: 1800, eta: 0.90, loadW: 900 },  // 108 min
        { wh: 3600, eta: 0.85, loadW: 1800 }, // 102 min
        { wh: 2000, eta: 0.90, loadW: 1200 }, // 90 min
        { wh: 4000, eta: 0.85, loadW: 2000 }, // 102 min
        { wh: 1500, eta: 0.80, loadW: 1000 }, // 72 min
      ] as const,
      rng
    );
    const usableWh = roundTo(tuple.wh * tuple.eta, 2);
    const hours = usableWh / tuple.loadW;
    const minutes = roundTo(hours * 60, 1);

    return {
      id: 'num_ap2p1_ups',
      examPart: 'AP2',
      moduleId: 'M5',
      lessonId: 'les_exp_san_ups_datacenter',
      title: {
        de: 'USV-Autonomiezeit bei Server-Last',
        en: 'UPS Autonomy Runtime Under Server Load',
      },
      prompt: {
        de: `Eine Online-USV verfügt über eine Batteriekapazität von ${fmtDeInt(tuple.wh)} Wh und einen Wechselrichter-Wirkungsgrad von η = ${fmtDeDec(tuple.eta, 2)} (${Math.round(tuple.eta * 100)} %). Die angeschlossenen Server ziehen konstant ${fmtDeInt(tuple.loadW)} W Wirkleistung. Wie viele Minuten überbrückt die USV einen Stromausfall?`,
        en: `An online UPS has ${fmtEnInt(tuple.wh)} Wh battery energy and an inverter efficiency of ${tuple.eta.toFixed(2)} (${Math.round(tuple.eta * 100)}%). Connected servers draw a steady ${fmtEnInt(tuple.loadW)} W. How many minutes can the UPS bridge an outage?`,
      },
      unit: 'Min.',
      expectedValue: minutes,
      tolerance: 0.5,
      decimalPlaces: 0,
      formulaHint: {
        de: 't [h] = (Batterie [Wh] × η) ÷ Last [W]; dann × 60 für Minuten',
        en: 't [h] = (Battery [Wh] × η) ÷ Load [W]; multiply by 60 for minutes',
      },
      workedSteps: [
        {
          de: `1. Nutzbare Energie: ${fmtDeInt(tuple.wh)} Wh × ${fmtDeDec(tuple.eta, 2)} = ${fmtDeInt(usableWh)} Wh`,
          en: `1. Usable battery energy: ${fmtEnInt(tuple.wh)} Wh × ${tuple.eta.toFixed(2)} = ${fmtEnInt(usableWh)} Wh`,
        },
        {
          de: `2. Laufzeit in Stunden: ${fmtDeInt(usableWh)} Wh ÷ ${fmtDeInt(tuple.loadW)} W = ${fmtDeDec(hours, 2)} h`,
          en: `2. Runtime in hours: ${fmtEnInt(usableWh)} ÷ ${fmtEnInt(tuple.loadW)} = ${hours.toFixed(2)} h`,
        },
        {
          de: `3. Umrechnung in Minuten: ${fmtDeDec(hours, 2)} × 60 = ${fmtDeInt(minutes)} Minuten`,
          en: `3. Convert to minutes: ${hours.toFixed(2)} × 60 = ${Math.round(minutes)} minutes`,
        },
      ],
    };
  },

  num_ap2p1_backup: (rng) => {
    const mode = pickOne(['incremental', 'differential'] as const, rng);
    const fullGb = pickOne([800, 1000, 1200, 1500, 2000], rng);
    const deltaGb = pickOne([50, 60, 75, 85, 100], rng);
    const days = mode === 'incremental' ? 6 : 5;

    if (mode === 'incremental') {
      const incTotal = days * deltaGb;
      const total = fullGb + incTotal;
      return {
        id: 'num_ap2p1_backup',
        examPart: 'AP2',
        moduleId: 'M5',
        lessonId: 'les_m5_raid_backup',
        title: {
          de: 'Wöchentliches Speichervolumen (Inkrementelles Backup)',
          en: 'Weekly Storage Volume (Incremental Backup)',
        },
        prompt: {
          de: `Sonntags wird eine Vollsicherung über ${fmtDeInt(fullGb)} GB erstellt. Von Montag bis Samstag (${days} Tage) läuft jeweils eine inkrementelle Sicherung mit durchschnittlich ${deltaGb} GB neu geänderten Daten pro Tag. Wie viel Speicherplatz (in GB) wird für diese komplette Woche benötigt?`,
          en: `A ${fmtEnInt(fullGb)} GB full backup runs on Sunday, followed by ${days} daily incremental backups (Mon–Sat) averaging ${deltaGb} GB changed data per day. How many GB are required for the full week?`,
        },
        unit: 'GB',
        expectedValue: total,
        tolerance: 0,
        decimalPlaces: 0,
        formulaHint: {
          de: 'Inkrementell: Gesamt = Vollbackup + (Anzahl Tage × tägliches Delta)',
          en: 'Incremental: Total = Full backup + (days × daily delta)',
        },
        workedSteps: [
          {
            de: `1. Inkrementelle Sicherungen sichern nur Änderungen seit dem Vortag: ${days} × ${deltaGb} GB = ${fmtDeInt(incTotal)} GB`,
            en: `1. Incremental backups capture daily deltas only: ${days} × ${deltaGb} GB = ${fmtEnInt(incTotal)} GB`,
          },
          {
            de: `2. Plus Vollsicherung: ${fmtDeInt(fullGb)} GB + ${fmtDeInt(incTotal)} GB = ${fmtDeInt(total)} GB`,
            en: `2. Plus full backup: ${fmtEnInt(fullGb)} + ${fmtEnInt(incTotal)} = ${fmtEnInt(total)} GB`,
          },
        ],
      };
    }

    // Differential: Day 1 = 1*d, Day 2 = 2*d, ..., Day 5 = 5*d -> sum = 15 * d
    const factor = (days * (days + 1)) / 2; // 15 for 5 days
    const diffTotal = factor * deltaGb;
    const total = fullGb + diffTotal;
    return {
      id: 'num_ap2p1_backup',
      examPart: 'AP2',
      moduleId: 'M5',
      lessonId: 'les_m5_raid_backup',
      title: {
        de: 'Wöchentliches Speichervolumen (Differenzielles Backup)',
        en: 'Weekly Storage Volume (Differential Backup)',
      },
      prompt: {
        de: `Sonntags wird eine Vollsicherung über ${fmtDeInt(fullGb)} GB erstellt. Von Montag bis Freitag (${days} Arbeitstage) fallen täglich ${deltaGb} GB geänderte Daten an (ohne Überschneidungen), die jeweils als differenzielle Sicherung (alle Änderungen seit Sonntag!) gespeichert werden. Wie viel Speicherplatz (in GB) wird für die gesamte Woche (So–Fr) benötigt?`,
        en: `A ${fmtEnInt(fullGb)} GB full backup runs on Sunday. From Monday to Friday (${days} workdays), ${deltaGb} GB of new/changed data accumulate daily and are saved via differential backups (all changes since Sunday). How many GB are needed for the full week?`,
      },
      unit: 'GB',
      expectedValue: total,
      tolerance: 0,
      decimalPlaces: 0,
      formulaHint: {
        de: 'Differenziell wächst täglich: Tag 1 = 1×Δ, Tag 2 = 2×Δ, …, Tag 5 = 5×Δ (Summe = 15 × Δ)',
        en: 'Differential grows each day: Day 1 = 1Δ, Day 2 = 2Δ, ..., Day 5 = 5Δ (sum = 15Δ)',
      },
      workedSteps: [
        {
          de: `1. Differenzielle Sicherungen Mo–Fr: (1 + 2 + 3 + 4 + 5) × ${deltaGb} GB = 15 × ${deltaGb} GB = ${fmtDeInt(diffTotal)} GB`,
          en: `1. Differential backups Mon–Fri: (1+2+3+4+5) × ${deltaGb} GB = ${fmtEnInt(diffTotal)} GB`,
        },
        {
          de: `2. Plus Vollsicherung Sonntag: ${fmtDeInt(fullGb)} GB + ${fmtDeInt(diffTotal)} GB = ${fmtDeInt(total)} GB`,
          en: `2. Plus Sunday full backup: ${fmtEnInt(fullGb)} + ${fmtEnInt(diffTotal)} = ${fmtEnInt(total)} GB`,
        },
      ],
    };
  },

  num_ap2p1_pue: (rng) => {
    const tuple = pickOne(
      [
        { itKw: 400, totalKw: 540 }, // 1.35
        { itKw: 250, totalKw: 350 }, // 1.40
        { itKw: 300, totalKw: 375 }, // 1.25
        { itKw: 500, totalKw: 650 }, // 1.30
        { itKw: 200, totalKw: 290 }, // 1.45
        { itKw: 400, totalKw: 600 }, // 1.50
      ] as const,
      rng
    );
    const pue = roundTo(tuple.totalKw / tuple.itKw, 2);

    return {
      id: 'num_ap2p1_pue',
      examPart: 'AP2',
      moduleId: 'M5',
      lessonId: 'les_exp_san_ups_datacenter',
      title: {
        de: 'PUE-Kennzahl (Power Usage Effectiveness) berechnen',
        en: 'Calculate Data Center PUE Ratio',
      },
      prompt: {
        de: `Ein Rechenzentrum benötigt inklusive Kühlung, USV-Verlusten und Beleuchtung eine Gesamtleistung von ${tuple.totalKw} kW. Davon entfallen ${tuple.itKw} kW direkt auf die IT-Systeme (Server, Storage, Switches). Berechnen Sie den PUE-Wert (auf 2 Nachkommastellen).`,
        en: `A data center consumes ${tuple.totalKw} kW total power (including cooling and UPS losses), of which ${tuple.itKw} kW powers IT equipment directly. Calculate the PUE value (2 decimals).`,
      },
      unit: 'PUE',
      expectedValue: pue,
      tolerance: 0.02,
      decimalPlaces: 2,
      formulaHint: {
        de: 'PUE = Gesamtenergie Rechenzentrum ÷ Energie der IT-Ausrüstung',
        en: 'PUE = Total Facility Power ÷ IT Equipment Power',
      },
      workedSteps: [
        {
          de: '1. Formel: PUE = P_gesamt ÷ P_IT',
          en: '1. Formula: PUE = Total ÷ IT',
        },
        {
          de: `2. Einsetzen: ${tuple.totalKw} kW ÷ ${tuple.itKw} kW = ${fmtDeDec(pue, 2)}`,
          en: `2. Compute: ${tuple.totalKw} ÷ ${tuple.itKw} = ${pue.toFixed(2)}`,
        },
      ],
    };
  },

  /* ========================================================================
   * AP2 TEIL 2 TEMPLATES (4 families)
   * ======================================================================== */

  num_ap2p2_sla: (rng) => {
    const availPct = pickOne([99.5, 99.8, 99.9, 99.95, 99.99] as const, rng);
    const downRatio = roundTo((100 - availPct) / 100, 6);
    const downHours = roundTo(8760 * downRatio, 4);
    const downMins = roundTo(downHours * 60, 1);

    return {
      id: 'num_ap2p2_sla',
      examPart: 'AP2',
      moduleId: 'M8',
      lessonId: 'les_s3_itil_monitoring',
      title: {
        de: `Maximal zulässige SLA-Ausfallzeit (${fmtDeDec(availPct, availPct === 99.95 || availPct === 99.99 ? 2 : 1)} %)`,
        en: `Maximum Allowed Annual SLA Downtime (${availPct}%)`,
      },
      prompt: {
        de: `Für ein Produktionssystem wird ein SLA mit einer Jahresverfügbarkeit von ${String(availPct).replace('.', ',')} % bei 24/7-Betrieb (8.760 Stunden/Jahr) vertraglich zugesichert. Wie viele Minuten darf das System pro Jahr maximal ungeplant ausfallen (auf 1 Nachkommastelle runden)?`,
        en: `A production SLA guarantees ${availPct}% annual availability on a 24/7 basis (8,760 hours/year). What is the maximum permitted unplanned downtime in minutes per year (1 decimal)?`,
      },
      unit: 'Min.',
      expectedValue: downMins,
      tolerance: 1.0,
      decimalPlaces: 1,
      formulaHint: {
        de: 'Ausfallzeit [Min.] = 8.760 h × (1 − Verfügbarkeit) × 60',
        en: 'Downtime [min] = 8,760 h × (1 − availability) × 60',
      },
      workedSteps: [
        {
          de: `1. Erlaubte Ausfallquote: 100 % − ${String(availPct).replace('.', ',')} % = ${String(roundTo(100 - availPct, 3)).replace('.', ',')} % = ${String(downRatio).replace('.', ',')}`,
          en: `1. Allowed downtime ratio: 100% − ${availPct}% = ${downRatio}`,
        },
        {
          de: `2. Ausfallstunden pro Jahr: 8.760 h × ${String(downRatio).replace('.', ',')} = ${fmtDeDec(downHours, 3)} h`,
          en: `2. Downtime hours: 8,760 × ${downRatio} = ${downHours.toFixed(3)} h`,
        },
        {
          de: `3. Umrechnung in Minuten (× 60): ${fmtDeDec(downMins, 1)} Minuten`,
          en: `3. Convert to minutes (× 60): ${downMins.toFixed(1)} minutes`,
        },
      ],
    };
  },

  num_ap2p2_mss: (rng) => {
    const scenario = pickOne(
      [
        { label: 'Standard-Ethernet (IPv4)', mtu: 1500, ipHeader: 20, ipLabel: 'IPv4' },
        { label: 'Standard-Ethernet (IPv6)', mtu: 1500, ipHeader: 40, ipLabel: 'IPv6' },
        { label: 'DSL-PPPoE-Leitung (IPv4)', mtu: 1492, ipHeader: 20, ipLabel: 'IPv4' },
        { label: 'IPsec-/WireGuard-VPN-Tunnel (IPv4)', mtu: 1400, ipHeader: 20, ipLabel: 'IPv4' },
        { label: 'IPsec-VPN-Tunnel (IPv6)', mtu: 1420, ipHeader: 40, ipLabel: 'IPv6' },
      ] as const,
      rng
    );
    const tcpHeader = 20;
    const mss = scenario.mtu - scenario.ipHeader - tcpHeader;

    return {
      id: 'num_ap2p2_mss',
      examPart: 'AP2',
      moduleId: 'M1',
      lessonId: 'les_m1_osi_tcp',
      title: {
        de: `Maximale TCP-Nutzlast (MSS) – ${scenario.label}`,
        en: `Maximum TCP Segment Size (MSS) – ${scenario.label}`,
      },
      prompt: {
        de: `Über eine ${scenario.label} gilt eine MTU von ${fmtDeInt(scenario.mtu)} Byte. Der ${scenario.ipLabel}-Header ohne Optionen belegt ${scenario.ipHeader} Byte, der Standard-TCP-Header 20 Byte. Wie groß ist die maximale TCP-Nutzlast (MSS) in Byte?`,
        en: `Over a ${scenario.label} link the MTU is ${fmtEnInt(scenario.mtu)} bytes. The ${scenario.ipLabel} header without options takes ${scenario.ipHeader} bytes and the standard TCP header takes 20 bytes. What is the Maximum Segment Size (MSS) in bytes?`,
      },
      unit: 'Byte',
      expectedValue: mss,
      tolerance: 0,
      decimalPlaces: 0,
      formulaHint: {
        de: `MSS = MTU − ${scenario.ipLabel}-Header (${scenario.ipHeader} B) − TCP-Header (20 B)`,
        en: `MSS = MTU − ${scenario.ipLabel} Header (${scenario.ipHeader} B) − TCP Header (20 B)`,
      },
      workedSteps: [
        {
          de: `1. Abzug der Protokoll-Header von der MTU: ${fmtDeInt(scenario.mtu)} − ${scenario.ipHeader} (${scenario.ipLabel}) − 20 (TCP) = ${fmtDeInt(mss)} Byte`,
          en: `1. Subtract protocol headers from MTU: ${fmtEnInt(scenario.mtu)} − ${scenario.ipHeader} − 20 = ${fmtEnInt(mss)} bytes`,
        },
      ],
    };
  },

  num_ap2p2_siem: (rng) => {
    const eps = pickOne([250, 400, 500, 750, 1000], rng);
    const bytesPerEvt = pickOne([300, 400, 500, 600], rng);
    const bytesPerSec = eps * bytesPerEvt;
    const dailyBytes = bytesPerSec * 86_400;
    const dailyGb = roundTo(dailyBytes / 1_000_000_000, 2);

    return {
      id: 'num_ap2p2_siem',
      examPart: 'AP2',
      moduleId: 'M6',
      lessonId: 'les_ihk_siem_logging_forensik',
      title: {
        de: `Tägliches SIEM-Log-Volumen (${eps} EPS)`,
        en: `Daily SIEM Log Volume (${eps} EPS)`,
      },
      prompt: {
        de: `Das SIEM-System erfasst durchschnittlich ${fmtDeInt(eps)} Sicherheits-Events pro Sekunde mit einer mittleren Eventgröße von ${bytesPerEvt} Byte. Wie viele GB (dezimal, 1 GB = 10⁹ Byte) an Roh-Logs fallen an einem kompletten Tag (86.400 Sekunden) an (2 Nachkommastellen)?`,
        en: `The SIEM ingests an average of ${fmtEnInt(eps)} security events/sec at ${bytesPerEvt} bytes per event. How many GB (decimal, 1 GB = 10⁹ bytes) of raw logs accumulate in one full day (86,400 s)?`,
      },
      unit: 'GB',
      expectedValue: dailyGb,
      tolerance: 0.2,
      decimalPlaces: 2,
      formulaHint: {
        de: 'Volumen [GB] = (Events/s × Byte/Event × 86.400 s) ÷ 10⁹',
        en: 'Volume [GB] = (events/s × bytes/event × 86,400 s) ÷ 10⁹',
      },
      workedSteps: [
        {
          de: `1. Datenrate pro Sekunde: ${fmtDeInt(eps)} × ${bytesPerEvt} Byte = ${fmtDeInt(bytesPerSec)} Byte/s`,
          en: `1. Rate per second: ${fmtEnInt(eps)} × ${bytesPerEvt} B = ${fmtEnInt(bytesPerSec)} B/s`,
        },
        {
          de: `2. Tagesvolumen in Byte: ${fmtDeInt(bytesPerSec)} × 86.400 s = ${fmtDeInt(dailyBytes)} Byte`,
          en: `2. Daily bytes: ${fmtEnInt(bytesPerSec)} × 86,400 = ${fmtEnInt(dailyBytes)} B`,
        },
        {
          de: `3. In GB (÷ 10⁹): ${fmtDeDec(dailyGb, 2)} GB pro Tag`,
          en: `3. In decimal GB (÷ 10⁹): ${dailyGb.toFixed(2)} GB/day`,
        },
      ],
    };
  },

  num_ap2p2_mtbf: (rng) => {
    const tuple = pickOne(
      [
        { mtbf: 1990, mttr: 10 },  // 99.50%
        { mtbf: 995, mttr: 5 },    // 99.50%
        { mtbf: 1996, mttr: 4 },   // 99.80%
        { mtbf: 2495, mttr: 5 },   // 99.80%
        { mtbf: 999, mttr: 1 },    // 99.90%
        { mtbf: 4990, mttr: 10 },  // 99.80%
      ] as const,
      rng
    );
    const total = tuple.mtbf + tuple.mttr;
    const availPct = roundTo((tuple.mtbf / total) * 100, 2);

    return {
      id: 'num_ap2p2_mtbf',
      examPart: 'AP2',
      moduleId: 'M8',
      lessonId: 'les_s3_itil_monitoring',
      title: {
        de: 'Verfügbarkeit aus MTBF & MTTR berechnen',
        en: 'Calculate Availability from MTBF & MTTR',
      },
      prompt: {
        de: `Für einen redundanten Applikationsserver weist das Monitoring eine mittlere Betriebsdauer zwischen Ausfällen (MTBF) von ${fmtDeInt(tuple.mtbf)} Stunden und eine mittlere Wiederherstellungszeit (MTTR) von ${tuple.mttr} Stunden aus. Berechnen Sie die prozentuale Verfügbarkeit (in %, auf 2 Nachkommastellen).`,
        en: `Monitoring reports a Mean Time Between Failures (MTBF) of ${fmtEnInt(tuple.mtbf)} hours and a Mean Time To Repair (MTTR) of ${tuple.mttr} hours for an application server. Calculate availability in percent (2 decimals).`,
      },
      unit: '%',
      expectedValue: availPct,
      tolerance: 0.05,
      decimalPlaces: 2,
      formulaHint: {
        de: 'Verfügbarkeit [%] = (MTBF ÷ (MTBF + MTTR)) × 100',
        en: 'Availability [%] = (MTBF ÷ (MTBF + MTTR)) × 100',
      },
      workedSteps: [
        {
          de: `1. Gesamtzyklus (MTBF + MTTR): ${fmtDeInt(tuple.mtbf)} h + ${tuple.mttr} h = ${fmtDeInt(total)} h`,
          en: `1. Total cycle (MTBF + MTTR): ${fmtEnInt(tuple.mtbf)} + ${tuple.mttr} = ${fmtEnInt(total)} h`,
        },
        {
          de: `2. Verfügbarkeit: (${fmtDeInt(tuple.mtbf)} ÷ ${fmtDeInt(total)}) × 100 = ${fmtDeDec(availPct, 2)} %`,
          en: `2. Availability: (${fmtEnInt(tuple.mtbf)} ÷ ${fmtEnInt(total)}) × 100 = ${availPct.toFixed(2)}%`,
        },
      ],
    };
  },

  /* ========================================================================
   * AP2 TEIL 3 WiSo TEMPLATES (5 families)
   * ======================================================================== */

  num_wiso_brutto_netto_sv: (rng) => {
    const gross = pickOne([2800, 3000, 3200, 3400, 3600, 4000, 4200], rng);
    const kv = pickOne([8.15, 8.25, 8.40], rng);
    const rv = 9.30;
    const av = 1.30;
    const pv = pickOne([1.70, 2.30], rng);
    const totalRate = roundTo(kv + rv + av + pv, 2);
    const deduction = roundTo((gross * totalRate) / 100, 2);
    const pvHintDe = pv === 2.30 ? 'kinderlos, über 23 Jahre' : 'mit einem Kind';
    const pvHintEn = pv === 2.30 ? 'childless, over 23' : 'with one child';

    return {
      id: 'num_wiso_brutto_netto_sv',
      examPart: 'AP2',
      moduleId: 'M8',
      lessonId: 'les_s3_social_insurance_legal',
      title: {
        de: 'Entgeltabrechnung: Arbeitnehmer-Sozialversicherungsabzug',
        en: 'Payroll Calculation: Employee Social Security Deduction',
      },
      prompt: {
        de: `Eine ausgelernte Fachinformatikerin (${pvHintDe}) erhält ${fmtDeDec(gross, 2)} € Bruttogehalt. Die Arbeitnehmeranteile betragen: KV ${fmtDeDec(kv, 2)} %, RV ${fmtDeDec(rv, 2)} %, AV ${fmtDeDec(av, 2)} % und PV ${fmtDeDec(pv, 2)} %. Berechnen Sie den gesamten monatlichen Arbeitnehmer-Sozialversicherungsabzug in Euro (auf 2 Nachkommastellen).`,
        en: `A graduated IT specialist (${pvHintEn}) earns €${fmtEnDec(gross, 2)} gross per month. Employee social security rates are: Health ${kv.toFixed(2)}%, Pension ${rv.toFixed(2)}%, Unemployment ${av.toFixed(2)}%, and Nursing Care ${pv.toFixed(2)}%. Calculate the total monthly employee deduction in EUR (2 decimals).`,
      },
      unit: '€',
      expectedValue: deduction,
      tolerance: 0.5,
      decimalPlaces: 2,
      formulaHint: {
        de: 'Gesamtsatz = KV + RV + AV + PV; Abzug = Bruttogehalt × Gesamtsatz ÷ 100',
        en: 'Combined rate = KV + RV + AV + PV; Deduction = Gross × Combined rate ÷ 100',
      },
      workedSteps: [
        {
          de: `1. Arbeitnehmer-Beitragssätze addieren: ${fmtDeDec(kv, 2)} % + ${fmtDeDec(rv, 2)} % + ${fmtDeDec(av, 2)} % + ${fmtDeDec(pv, 2)} % = ${fmtDeDec(totalRate, 2)} %`,
          en: `1. Sum employee rates: ${kv.toFixed(2)}% + ${rv.toFixed(2)}% + ${av.toFixed(2)}% + ${pv.toFixed(2)}% = ${totalRate.toFixed(2)}%`,
        },
        {
          de: `2. Auf das Bruttogehalt anwenden: ${fmtDeDec(gross, 2)} € × ${fmtDeDec(totalRate, 2)} % = ${fmtDeDec(deduction, 2)} €`,
          en: `2. Apply to gross salary: €${fmtEnDec(gross, 2)} × ${totalRate.toFixed(2)}% = €${fmtEnDec(deduction, 2)}`,
        },
      ],
    };
  },

  num_wiso_kalk: (rng) => {
    const list = pickOne([6000, 8000, 10000, 12000, 15000, 20000], rng);
    const rabattPct = pickOne([10, 15, 20], rng);
    const skontoPct = pickOne([2, 3], rng);
    const freight = pickOne([120, 150, 170, 220, 250], rng);

    const rabattEur = roundTo(list * (rabattPct / 100), 2);
    const target = roundTo(list - rabattEur, 2);
    const skontoEur = roundTo(target * (skontoPct / 100), 2);
    const cash = roundTo(target - skontoEur, 2);
    const landed = roundTo(cash + freight, 2);

    return {
      id: 'num_wiso_kalk',
      examPart: 'AP2',
      moduleId: 'M8',
      lessonId: 'les_s1_bwl_procurement',
      title: {
        de: 'Angebotskalkulation mit Rabatt, Skonto & Versand',
        en: 'Vendor Quote Calculation with Discounts & Freight',
      },
      prompt: {
        de: `Für einen Firewall-Cluster liegt ein Angebot über ${fmtDeInt(list)} € Listenpreis netto vor. Der Hersteller gewährt ${rabattPct} % Rabatt und ${skontoPct} % Skonto bei Zahlung innerhalb von 10 Tagen. Zusätzlich fallen ${freight} € Versand- und Versicherungskosten an. Berechnen Sie den finalen Bezugspreis in Euro.`,
        en: `A firewall cluster quote lists €${fmtEnInt(list)} net with ${rabattPct}% trade discount and ${skontoPct}% cash discount, plus €${freight} freight. Calculate the final landed cost in EUR.`,
      },
      unit: '€',
      expectedValue: landed,
      tolerance: 1,
      decimalPlaces: 2,
      formulaHint: {
        de: `Listenpreis − ${rabattPct} % Rabatt → − ${skontoPct} % Skonto (vom Zielpreis!) → + Versand`,
        en: `List − ${rabattPct}% discount → − ${skontoPct}% Skonto → + freight`,
      },
      workedSteps: [
        {
          de: `1. Zielpreis: ${fmtDeInt(list)} € − ${fmtDeDec(rabattEur, 2)} € (${rabattPct} %) = ${fmtDeDec(target, 2)} €`,
          en: `1. Target price: €${fmtEnInt(list)} − €${fmtEnDec(rabattEur, 2)} = €${fmtEnDec(target, 2)}`,
        },
        {
          de: `2. Barpreis: ${fmtDeDec(target, 2)} € − ${fmtDeDec(skontoEur, 2)} € (${skontoPct} % von ${fmtDeDec(target, 2)} €) = ${fmtDeDec(cash, 2)} €`,
          en: `2. Cash price: €${fmtEnDec(target, 2)} − €${fmtEnDec(skontoEur, 2)} = €${fmtEnDec(cash, 2)}`,
        },
        {
          de: `3. Bezugspreis: ${fmtDeDec(cash, 2)} € + ${freight} € Versand = ${fmtDeDec(landed, 2)} €`,
          en: `3. Landed cost: €${fmtEnDec(cash, 2)} + €${freight} = €${fmtEnDec(landed, 2)}`,
        },
      ],
    };
  },

  num_wiso_amort: (rng) => {
    const tuple = pickOne(
      [
        { invest: 18000, saving: 4500 }, // 4.0
        { invest: 15000, saving: 6000 }, // 2.5
        { invest: 21000, saving: 6000 }, // 3.5
        { invest: 24000, saving: 8000 }, // 3.0
        { invest: 27000, saving: 6000 }, // 4.5
        { invest: 30000, saving: 6000 }, // 5.0
      ] as const,
      rng
    );
    const years = roundTo(tuple.invest / tuple.saving, 1);

    return {
      id: 'num_wiso_amort',
      examPart: 'AP2',
      moduleId: 'M8',
      lessonId: 'les_exp_it_economics_kpi',
      title: {
        de: 'Statische Amortisationsdauer einer Green-IT-Investition',
        en: 'Payback Period of a Green-IT Investment',
      },
      prompt: {
        de: `Die Modernisierung der Serverkühlung erfordert eine einmalige Investition von ${fmtDeInt(tuple.invest)} €. Dadurch sinken die jährlichen Strom- und Wartungskosten um genau ${fmtDeInt(tuple.saving)} €. Nach wie vielen Jahren hat sich die Investition statisch amortisiert (auf 1 Nachkommastelle)?`,
        en: `Upgrading server cooling requires a €${fmtEnInt(tuple.invest)} upfront investment and saves €${fmtEnInt(tuple.saving)} per year in energy and maintenance. What is the static payback period in years (1 decimal)?`,
      },
      unit: 'Jahre',
      expectedValue: years,
      tolerance: 0.1,
      decimalPlaces: 1,
      formulaHint: {
        de: 'Amortisationsdauer = Anschaffungskosten ÷ jährliche Einsparung',
        en: 'Payback Period = Capital Cost ÷ Annual Savings',
      },
      workedSteps: [
        {
          de: `1. ${fmtDeInt(tuple.invest)} € ÷ ${fmtDeInt(tuple.saving)} €/Jahr = ${fmtDeDec(years, 1)} Jahre`,
          en: `1. €${fmtEnInt(tuple.invest)} ÷ €${fmtEnInt(tuple.saving)}/yr = ${years.toFixed(1)} years`,
        },
      ],
    };
  },

  num_wiso_breakeven: (rng) => {
    const tuple = pickOne(
      [
        { fix: 24000, price: 120, varCost: 70 }, // db 50 -> 480
        { fix: 18000, price: 100, varCost: 60 }, // db 40 -> 450
        { fix: 30000, price: 150, varCost: 90 }, // db 60 -> 500
        { fix: 21000, price: 110, varCost: 75 }, // db 35 -> 600
        { fix: 36000, price: 200, varCost: 110 }, // db 90 -> 400
      ] as const,
      rng
    );
    const db = tuple.price - tuple.varCost;
    const qty = tuple.fix / db;

    return {
      id: 'num_wiso_breakeven',
      examPart: 'AP2',
      moduleId: 'M8',
      lessonId: 'les_exp_it_economics_kpi',
      title: {
        de: 'Break-Even-Point (Gewinnschwelle) berechnen',
        en: 'Calculate Break-Even Quantity',
      },
      prompt: {
        de: `Ein IT-Dienstleister entwickelt ein eigenes Monitoring-Modul. Die jährlichen Fixkosten betragen ${fmtDeInt(tuple.fix)} €. Eine Kundenlizenz wird für ${tuple.price} € verkauft, die variablen Kosten pro Lizenz liegen bei ${tuple.varCost} €. Ab wie vielen verkauften Lizenzen ist die Gewinnschwelle (Break-Even) erreicht?`,
        en: `An IT provider incurs €${fmtEnInt(tuple.fix)}/yr fixed costs for a monitoring add-on sold at €${tuple.price} per license with €${tuple.varCost} variable cost each. How many licenses must be sold to reach break-even?`,
      },
      unit: 'Lizenzen',
      expectedValue: qty,
      tolerance: 0,
      decimalPlaces: 0,
      formulaHint: {
        de: 'Break-Even-Menge = Fixkosten ÷ (Verkaufspreis − variable Stückkosten)',
        en: 'Break-Even = Fixed Costs ÷ (Price − Variable Cost per Unit)',
      },
      workedSteps: [
        {
          de: `1. Stückdeckungsbeitrag: ${tuple.price} € − ${tuple.varCost} € = ${db} € pro Lizenz`,
          en: `1. Contribution margin: €${tuple.price} − €${tuple.varCost} = €${db} per license`,
        },
        {
          de: `2. Break-Even-Menge: ${fmtDeInt(tuple.fix)} € ÷ ${db} € = ${qty} Lizenzen`,
          en: `2. Break-even quantity: €${fmtEnInt(tuple.fix)} ÷ €${db} = ${qty} licenses`,
        },
      ],
    };
  },

  num_wiso_ust_zahllast: (rng) => {
    const tuple = pickOne(
      [
        { revenueNet: 50000, purchaseNet: 20000 }, // 9500 - 3800 = 5700
        { revenueNet: 80000, purchaseNet: 30000 }, // 15200 - 5700 = 9500
        { revenueNet: 60000, purchaseNet: 25000 }, // 11400 - 4750 = 6650
        { revenueNet: 40000, purchaseNet: 15000 }, // 7600 - 2850 = 4750
        { revenueNet: 100000, purchaseNet: 40000 }, // 19000 - 7600 = 11400
      ] as const,
      rng
    );
    const ust = roundTo(tuple.revenueNet * 0.19, 2);
    const vorsteuer = roundTo(tuple.purchaseNet * 0.19, 2);
    const zahllast = roundTo(ust - vorsteuer, 2);

    return {
      id: 'num_wiso_ust_zahllast',
      examPart: 'AP2',
      moduleId: 'M8',
      lessonId: 'les_ihk_wiso_markt_wirtschaft_steuern',
      title: {
        de: 'Umsatzsteuer-Zahllast an das Finanzamt berechnen',
        en: 'Calculate Net VAT Liability (USt-Zahllast)',
      },
      prompt: {
        de: `Ein IT-Systemhaus erzielt im aktuellen Monat netto ${fmtDeInt(tuple.revenueNet)} € steuerpflichtige Umsätze (19 % USt) und kauft Hardware/Lizenzen im Wert von netto ${fmtDeInt(tuple.purchaseNet)} € (19 % Vorsteuer) ein. Berechnen Sie die Umsatzsteuer-Zahllast an das Finanzamt in Euro.`,
        en: `An IT reseller generates €${fmtEnInt(tuple.revenueNet)} net taxable sales (19% VAT) and purchases €${fmtEnInt(tuple.purchaseNet)} net hardware/licenses (19% input VAT) in a month. Calculate the net VAT payable (Zahllast) in EUR.`,
      },
      unit: '€',
      expectedValue: zahllast,
      tolerance: 1,
      decimalPlaces: 2,
      formulaHint: {
        de: 'Zahllast = vereinnahmte Umsatzsteuer (19 %) − gezahlte Vorsteuer (19 %)',
        en: 'Net VAT payable = Output VAT (19%) − Input VAT (19%)',
      },
      workedSteps: [
        {
          de: `1. Umsatzsteuer (19 % auf ${fmtDeInt(tuple.revenueNet)} €): ${fmtDeDec(ust, 2)} €`,
          en: `1. Output VAT (19% of €${fmtEnInt(tuple.revenueNet)}): €${fmtEnDec(ust, 2)}`,
        },
        {
          de: `2. Abziehbare Vorsteuer (19 % auf ${fmtDeInt(tuple.purchaseNet)} €): ${fmtDeDec(vorsteuer, 2)} €`,
          en: `2. Deductible Input VAT (19% of €${fmtEnInt(tuple.purchaseNet)}): €${fmtEnDec(vorsteuer, 2)}`,
        },
        {
          de: `3. USt-Zahllast: ${fmtDeDec(ust, 2)} € − ${fmtDeDec(vorsteuer, 2)} € = ${fmtDeDec(zahllast, 2)} €`,
          en: `3. Net VAT payable: €${fmtEnDec(ust, 2)} − €${fmtEnDec(vorsteuer, 2)} = €${fmtEnDec(zahllast, 2)}`,
        },
      ],
    };
  },
};

export const ALL_PARAMETRIC_NUMERIC_IDS = Object.keys(PARAMETRIC_NUMERIC_TEMPLATES);

const STATIC_BY_ID = new Map(EXAM_NUMERIC_TASKS.map((t) => [t.id, t]));

/**
 * Generates a freshly parameterized numeric exam task for the given template ID.
 * Falls back cleanly to static EXAM_NUMERIC_TASKS if an unrecognized ID is requested.
 */
export function generateNumericTaskFromTemplate(
  templateId: string,
  rng: Rng = Math.random
): ExamNumericTaskSpec | undefined {
  const gen = PARAMETRIC_NUMERIC_TEMPLATES[templateId];
  if (gen) {
    return gen(rng);
  }
  return STATIC_BY_ID.get(templateId);
}
