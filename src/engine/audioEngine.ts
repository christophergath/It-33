/**
 * Studio-Grade Procedural Web Audio API Engine for Lernzentrale IT-33
 * Zero external audio files: synthesizes crisp UI SFX and 3 warm, relaxing Lo-Fi Radio Stations
 * using a real Stereo Hall Convolver Reverb, clean gain-staged sine/triangle voices,
 * pre-cached noise buffers (zero GC), and sample-accurate Web Audio lookahead scheduling.
 */

import type { LofiStationId } from '../types/core';

export interface LofiStationMeta {
  id: LofiStationId;
  name: string;
  frequency: string;
  bpm: number;
  vibe: { de: string; en: string };
  color: string;
}

export const LOFI_STATIONS: LofiStationMeta[] = [
  {
    id: 'midnight-rhodes',
    name: 'Midnight Rhodes FM',
    frequency: '93.3 FM',
    bpm: 70,
    vibe: {
      de: 'Sanfte Jazz-Rhodes, warmer Sub-Bass & langsamer Chill-Beat',
      en: 'Velvet jazz Rhodes, warm sub-bass & laid-back chill beat',
    },
    color: '#F59E0B',
  },
  {
    id: 'kyoto-rain',
    name: 'Kyoto Rain & Piano',
    frequency: '88.5 FM',
    bpm: 64,
    vibe: {
      de: 'Reiner Fokus ohne Drums: Felt-Piano, Regen & Pentatonik-Hall',
      en: 'Drumless deep focus: felt piano, soft rain & reverb bells',
    },
    color: '#10B981',
  },
  {
    id: 'vice-synthwave',
    name: 'Vice Sunset Chill',
    frequency: '104.7 FM',
    bpm: 76,
    vibe: {
      de: 'Träumerische Analog-Pads, warme Glocken & ruhiger Nacht-Groove',
      en: 'Dreamy warm analog pads, soft bells & smooth nocturnal groove',
    },
    color: '#FF3D9A',
  },
];

export function normalizeLofiStationId(raw: unknown): LofiStationId {
  if (raw === 'midnight-rhodes' || raw === 'kyoto-rain' || raw === 'vice-synthwave') {
    return raw;
  }
  return 'midnight-rhodes';
}

interface AudioSettingsInput {
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  musicEnabled: boolean;
  sfxEnabled: boolean;
  lofiStation?: LofiStationId;
}

interface ChordBar {
  root: number;
  notes: number[];
  melody: { beatOffset: number; freq: number; durationBeats: number }[];
}

// 4 lush 2-bar chords (8 beats per chord) — calm, musical, spacious voicings
// Station 1: Midnight Rhodes FM (70 BPM, Fmaj9 -> Em9 -> Dm9 -> Cmaj9)
const RHODES_PROGRESSION: ChordBar[] = [
  {
    root: 87.31, // F2
    notes: [220.0, 261.63, 329.63, 392.0], // A3 C4 E4 G4
    melody: [
      { beatOffset: 1.5, freq: 523.25, durationBeats: 2.2 }, // C5
      { beatOffset: 5.0, freq: 440.0, durationBeats: 2.4 },  // A4
    ],
  },
  {
    root: 82.41, // E2
    notes: [196.0, 246.94, 293.66, 369.99], // G3 B3 D4 F#4
    melody: [
      { beatOffset: 2.0, freq: 493.88, durationBeats: 2.5 }, // B4
      { beatOffset: 5.5, freq: 392.0, durationBeats: 2.0 },  // G4
    ],
  },
  {
    root: 73.42, // D2
    notes: [174.61, 220.0, 261.63, 329.63], // F3 A3 C4 E4
    melody: [
      { beatOffset: 1.5, freq: 440.0, durationBeats: 2.0 },  // A4
      { beatOffset: 4.5, freq: 392.0, durationBeats: 1.8 },  // G4
      { beatOffset: 6.5, freq: 329.63, durationBeats: 1.4 }, // E4
    ],
  },
  {
    root: 65.41, // C2
    notes: [164.81, 196.0, 246.94, 293.66], // E3 G3 B3 D4
    melody: [
      { beatOffset: 2.0, freq: 392.0, durationBeats: 3.0 },  // G4
      { beatOffset: 5.5, freq: 329.63, durationBeats: 2.2 }, // E4
    ],
  },
];

// Station 2: Kyoto Rain & Piano (64 BPM, Drumless D Major Pentatonic)
const KYOTO_PROGRESSION: ChordBar[] = [
  {
    root: 73.42, // D2
    notes: [220.0, 277.18, 329.63, 369.99], // Dmaj9
    melody: [
      { beatOffset: 1.0, freq: 587.33, durationBeats: 2.8 }, // D5
      { beatOffset: 4.0, freq: 659.25, durationBeats: 2.5 }, // E5
      { beatOffset: 6.5, freq: 739.99, durationBeats: 1.6 }, // F#5
    ],
  },
  {
    root: 61.74, // B1
    notes: [185.0, 246.94, 293.66, 369.99], // Bm9
    melody: [
      { beatOffset: 1.5, freq: 587.33, durationBeats: 3.0 }, // D5
      { beatOffset: 5.0, freq: 493.88, durationBeats: 2.6 }, // B4
    ],
  },
  {
    root: 98.0, // G2
    notes: [196.0, 246.94, 293.66, 369.99], // Gmaj9
    melody: [
      { beatOffset: 1.0, freq: 440.0, durationBeats: 2.4 },  // A4
      { beatOffset: 3.5, freq: 493.88, durationBeats: 2.4 }, // B4
      { beatOffset: 6.0, freq: 587.33, durationBeats: 2.0 }, // D5
    ],
  },
  {
    root: 110.0, // A2
    notes: [220.0, 277.18, 329.63, 369.99], // A6/9
    melody: [
      { beatOffset: 2.0, freq: 493.88, durationBeats: 2.5 }, // B4
      { beatOffset: 5.0, freq: 440.0, durationBeats: 2.8 },  // A4
    ],
  },
];

// Station 3: Vice Sunset Chill (76 BPM, Dreamy A Minor Nocturne)
const VICE_PROGRESSION: ChordBar[] = [
  {
    root: 55.0, // A1
    notes: [220.0, 261.63, 329.63, 392.0], // Am9
    melody: [
      { beatOffset: 1.0, freq: 523.25, durationBeats: 2.2 }, // C5
      { beatOffset: 3.5, freq: 659.25, durationBeats: 2.2 }, // E5
      { beatOffset: 6.0, freq: 493.88, durationBeats: 1.8 }, // B4
    ],
  },
  {
    root: 87.31, // F2
    notes: [174.61, 220.0, 261.63, 329.63], // Fmaj7
    melody: [
      { beatOffset: 1.5, freq: 440.0, durationBeats: 2.4 },  // A4
      { beatOffset: 5.0, freq: 523.25, durationBeats: 2.4 }, // C5
    ],
  },
  {
    root: 65.41, // C2
    notes: [196.0, 246.94, 293.66, 329.63], // Cmaj9
    melody: [
      { beatOffset: 1.0, freq: 587.33, durationBeats: 2.5 }, // D5
      { beatOffset: 4.5, freq: 493.88, durationBeats: 2.5 }, // B4
    ],
  },
  {
    root: 98.0, // G2
    notes: [196.0, 246.94, 293.66, 329.63], // G6
    melody: [
      { beatOffset: 2.0, freq: 440.0, durationBeats: 2.6 },  // A4
      { beatOffset: 5.5, freq: 392.0, durationBeats: 2.2 },  // G4
    ],
  },
];

/**
 * Pure helper exported for deterministic DSP testing: generates a smooth,
 * exponentially decaying, low-pass smoothed stereo reverb impulse response sample array.
 */
export function buildReverbImpulseSamples(length: number, sampleRate: number, decaySeconds: number): Float32Array {
  const out = new Float32Array(length);
  let lp = 0;
  // Deterministic soft LCG so tests are repeatable and zero spikes occur
  let seed = 133791;
  const alpha = Math.min(0.95, 1800 / Math.max(8000, sampleRate));
  for (let i = 0; i < length; i++) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const white = (seed / 0xffffffff) * 2 - 1;
    // One-pole lowpass softens the reverb tail into warm studio hall silk
    lp += alpha * (white - lp);
    const t = i / sampleRate;
    // Soft 18ms pre-delay swell to avoid slapback rattle
    const attack = Math.min(1, t / 0.018);
    const decay = Math.exp(-t / (decaySeconds * 0.38));
    out[i] = lp * attack * decay * 0.65;
  }
  return out;
}

/**
 * Pure helper exported for deterministic DSP testing: generates a seamless,
 * ultra-smooth warm brown/rain noise buffer with cosine-crossfaded loop boundaries.
 */
export function buildSmoothRainSamples(length: number, sampleRate: number): Float32Array {
  const out = new Float32Array(length);
  let last = 0;
  let seed = 424242;
  for (let i = 0; i < length; i++) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const white = (seed / 0xffffffff) * 2 - 1;
    // Leaky integrator (smooth brownian rain noise — zero harsh high-freq static)
    last = (last + 0.035 * white) / 1.035;
    out[i] = Math.max(-0.5, Math.min(0.5, last * 1.4));
  }

  // Smooth equal-power overlap crossfade at loop seam so looping is 100% seamless
  const fadeLen = Math.min(Math.floor(sampleRate * 0.25), Math.floor(length / 6));
  for (let i = 0; i < fadeLen; i++) {
    const ratio = i / fadeLen;
    const w = 0.5 - 0.5 * Math.cos(Math.PI * ratio);
    const tailIdx = length - fadeLen + i;
    out[i] = out[i] * w + out[tailIdx] * (1 - w);
  }
  return out;
}

class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private musicDryBus: GainNode | null = null;
  private musicReverbSend: GainNode | null = null;
  private sfxGain: GainNode | null = null;

  // Pre-cached buffers (zero GC allocation during playback)
  private rainBuffer: AudioBuffer | null = null;
  private softNoiseBuffer: AudioBuffer | null = null;

  private ambienceSource: AudioBufferSourceNode | null = null;
  private ambienceGain: GainNode | null = null;

  private schedulerTimer: number | null = null;
  private nextBeatTime = 0;
  private beatIndex = 0; // Quarter-note beats (0..31 across 4 two-bar chords)
  private isPlayingMusic = false;

  private settings: Required<AudioSettingsInput> = {
    masterVolume: 0.7,
    musicVolume: 0.45,
    sfxVolume: 0.75,
    musicEnabled: false,
    sfxEnabled: true,
    lofiStation: 'midnight-rhodes',
  };

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      const now = this.ctx.currentTime;

      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      // Gentle master warmth filter (rolls off harsh highs cleanly)
      const warmthLpf = this.ctx.createBiquadFilter();
      warmthLpf.type = 'lowpass';
      warmthLpf.frequency.setValueAtTime(2600, now);
      warmthLpf.Q.setValueAtTime(0.4, now);

      // Transparent safety limiter (only engages on extreme peaks — zero pumping)
      const limiter = this.ctx.createDynamicsCompressor();
      limiter.threshold.setValueAtTime(-6, now);
      limiter.knee.setValueAtTime(12, now);
      limiter.ratio.setValueAtTime(2.2, now);
      limiter.attack.setValueAtTime(0.006, now);
      limiter.release.setValueAtTime(0.18, now);

      this.musicDryBus = this.ctx.createGain();
      this.musicDryBus.gain.setValueAtTime(0.85, now);

      // True Stereo Hall Convolver Reverb (zero delay-line flamming or rattern!)
      this.musicReverbSend = this.ctx.createGain();
      this.musicReverbSend.gain.setValueAtTime(0.42, now);

      const convolver = this.ctx.createConvolver();
      convolver.buffer = this.createStereoReverbBuffer(this.ctx, 2.2);

      const reverbLpf = this.ctx.createBiquadFilter();
      reverbLpf.type = 'lowpass';
      reverbLpf.frequency.setValueAtTime(1800, now);

      this.musicReverbSend.connect(convolver);
      convolver.connect(reverbLpf);
      reverbLpf.connect(warmthLpf);

      this.musicDryBus.connect(warmthLpf);
      warmthLpf.connect(limiter);
      limiter.connect(this.musicGain);

      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      // Pre-cache reusable noise buffers once
      this.rainBuffer = this.createRainAudioBuffer(this.ctx);
      this.softNoiseBuffer = this.createShortBrushBuffer(this.ctx);

      this.applyVolumes();
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // Autoplay policy will unlock on next gesture
      });
    }

    return this.ctx;
  }

  private createStereoReverbBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
    const left = buildReverbImpulseSamples(length, ctx.sampleRate, seconds);
    // Slightly decorrelate right channel by reversing the tail seed offset
    const right = new Float32Array(length);
    for (let i = 0; i < length; i++) {
      const idx = (i + 173) % length;
      right[i] = left[idx] * (i < 173 ? 0 : 0.96);
    }
    buffer.getChannelData(0).set(left);
    buffer.getChannelData(1).set(right);
    return buffer;
  }

  private createRainAudioBuffer(ctx: AudioContext): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * 5);
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
    const left = buildSmoothRainSamples(length, ctx.sampleRate);
    const right = new Float32Array(length);
    const offset = Math.floor(length / 2);
    for (let i = 0; i < length; i++) {
      right[i] = left[(i + offset) % length];
    }
    buffer.getChannelData(0).set(left);
    buffer.getChannelData(1).set(right);
    return buffer;
  }

  private createShortBrushBuffer(ctx: AudioContext): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * 0.14);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      // Warm low-passed brush texture
      lp += 0.18 * (white - lp);
      const t = i / length;
      const env = Math.sin(Math.min(1, t * 8) * (Math.PI / 2)) * Math.exp(-t * 5.2);
      data[i] = lp * env;
    }
    return buffer;
  }

  public unlock(): void {
    const ctx = this.ensureContext();
    if (ctx && this.settings.musicEnabled && !this.isPlayingMusic) {
      this.startMusic();
    }
  }

  public updateSettings(next: AudioSettingsInput): void {
    const wasMusicEnabled = this.settings.musicEnabled;
    const prevStation = this.settings.lofiStation;
    const nextStation = normalizeLofiStationId(next.lofiStation ?? prevStation);

    this.settings = {
      masterVolume: next.masterVolume,
      musicVolume: next.musicVolume,
      sfxVolume: next.sfxVolume,
      musicEnabled: next.musicEnabled,
      sfxEnabled: next.sfxEnabled,
      lofiStation: nextStation,
    };
    this.applyVolumes();

    if (next.musicEnabled && !wasMusicEnabled) {
      this.startMusic();
    } else if (!next.musicEnabled && wasMusicEnabled) {
      this.stopMusic();
    } else if (next.musicEnabled && prevStation !== nextStation) {
      this.stopMusic();
      this.startMusic();
    }
  }

  public getCurrentStation(): LofiStationMeta {
    return (
      LOFI_STATIONS.find((s) => s.id === this.settings.lofiStation) ?? LOFI_STATIONS[0]
    );
  }

  private applyVolumes(): void {
    if (!this.ctx || !this.masterGain || !this.musicGain || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime(this.settings.masterVolume, now, 0.04);
    this.musicGain.gain.setTargetAtTime(
      this.settings.musicEnabled ? this.settings.musicVolume : 0,
      now,
      0.12
    );
    this.sfxGain.gain.setTargetAtTime(
      this.settings.sfxEnabled ? this.settings.sfxVolume : 0,
      now,
      0.02
    );
  }

  // =========================================================================
  // SYNTHESIZED UI SFX
  // =========================================================================

  public playCorrect(): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25];
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.07;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.18, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);

      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(t);
      osc.stop(t + 0.24);
    });
  }

  public playWrong(): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    // Gentle, soft wooden marimba nudge (friendly & calm, never harsh or loud)
    const now = ctx.currentTime;
    const notes = [293.66, 246.94]; // D4 -> B3 soft minor third step down
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.085;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(520, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.055, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.14);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain!);

      osc.start(start);
      osc.stop(start + 0.16);
    });
  }

  public playLevelUp(): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const arp = [523.25, 659.25, 783.99, 987.77, 1046.5];
    arp.forEach((freq, i) => {
      const start = now + i * 0.075;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(freq, start);
      osc2.frequency.setValueAtTime(freq * 1.003, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.14, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(this.sfxGain!);

      osc1.start(start);
      osc2.start(start);
      osc1.stop(start + 0.48);
      osc2.stop(start + 0.48);
    });
  }

  public playClick(): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(980, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.018);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.028);
  }

  public playRackInstall(): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    this.playClick();

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(110, now + 0.04);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.34);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(600, now + 0.04);

    gain.gain.setValueAtTime(0.0001, now + 0.04);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now + 0.04);
    osc.stop(now + 0.45);
  }

  /**
   * Soft singing-bowl harmonic chime for meditative Box Breathing phase shifts.
   * Phase 0: Inhale (warm ascending), 1: Hold (open fifth), 2: Exhale (gentle release), 3: Rest (grounding).
   */
  public playBreathChime(phase: 0 | 1 | 2 | 3): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const baseFreqs: Record<0 | 1 | 2 | 3, number> = {
      0: 329.63, // E4 — welcoming inhale
      1: 392.0,  // G4 — spacious stillness
      2: 293.66, // D4 — soft exhale release
      3: 261.63, // C4 — grounded rest
    };
    const freq = baseFreqs[phase];

    const fundamental = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const overtoneGain = ctx.createGain();
    const lpf = ctx.createBiquadFilter();
    const env = ctx.createGain();

    fundamental.type = 'sine';
    overtone.type = 'sine';
    fundamental.frequency.setValueAtTime(freq, now);
    overtone.frequency.setValueAtTime(freq * 2.002, now);

    overtoneGain.gain.setValueAtTime(0.0001, now);
    overtoneGain.gain.linearRampToValueAtTime(0.22, now + 0.12);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

    lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(1200, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.095, now + 0.09);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);

    fundamental.connect(lpf);
    overtone.connect(overtoneGain);
    overtoneGain.connect(lpf);
    lpf.connect(env);
    env.connect(this.sfxGain);

    fundamental.start(now);
    overtone.start(now);
    fundamental.stop(now + 1.72);
    overtone.stop(now + 1.25);
  }

  // =========================================================================
  // PROCEDURAL ARCADE GAME SOUND DESIGN SYNTHESIZER
  // =========================================================================

  /**
   * Pentatonic marimba pop that climbs in pitch with combo streaks (C5..E6).
   * Used for OSI Cookie Clicker clicks, Snake orbs, and Memory matches.
   */
  public playArcadePop(comboStep = 0): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
    const freq = pentatonic[Math.max(0, comboStep) % pentatonic.length];
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const harm = ctx.createOscillator();
    const harmGain = ctx.createGain();
    const gain = ctx.createGain();

    osc.type = 'sine';
    harm.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.015, now + 0.04);
    harm.frequency.setValueAtTime(freq * 2, now);

    harmGain.gain.setValueAtTime(0.18, now);
    harmGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    osc.connect(gain);
    harm.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    harm.start(now);
    osc.stop(now + 0.16);
    harm.stop(now + 0.08);
  }

  /**
   * Warm resonant synth-laser frequency sweep (never harsh or piercing).
   * Used in Port Invaders, Binary Drop block zaps, and Firewall TD shots.
   */
  public playArcadeLaser(tier = 0): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const startFreq = 780 + (tier % 5) * 110;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.12);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.Q.setValueAtTime(1.4, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.15, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 0.15);
  }

  /**
   * Tactile mechanical keyboard / relay thock; pitch scales gently across bit indices.
   * Used for Binary Drop 8-bit switches, Firewall tower placement, RAID latches, SQL tiles.
   */
  public playArcadeSwitch(index = 0): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const base = 320 + (index % 8) * 52;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(base * 1.45, now);
    osc.frequency.exponentialRampToValueAtTime(base, now + 0.025);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  /**
   * Sparkling 4-note FM bell arpeggio + sub-bass swell for layer unlocks & powerups.
   */
  public playArcadePowerup(): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.055;
      const osc = ctx.createOscillator();
      const bell = ctx.createOscillator();
      const bellGain = ctx.createGain();
      const env = ctx.createGain();

      osc.type = 'sine';
      bell.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      bell.frequency.setValueAtTime(freq * 2.003, t);

      bellGain.gain.setValueAtTime(0.22, t);
      bellGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);

      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.13, t + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);

      osc.connect(env);
      bell.connect(bellGain);
      bellGain.connect(env);
      env.connect(this.sfxGain!);

      osc.start(t);
      bell.start(t);
      osc.stop(t + 0.36);
      bell.stop(t + 0.16);
    });
  }

  /**
   * Silky filtered noise whoosh for Admin Reigns card swipes & Cyber Memory flips.
   */
  public playArcadeWhoosh(): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || !this.softNoiseBuffer) return;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.softNoiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(620, now);
    filter.frequency.exponentialRampToValueAtTime(1650, now + 0.09);
    filter.Q.setValueAtTime(1.1, now);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.11, now + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

    src.connect(filter);
    filter.connect(env);
    env.connect(this.sfxGain);
    src.start(now);
  }

  /**
   * Crisp service-counter metallic bell ding for SQL Kitchen orders & RAID alerts.
   */
  public playArcadeBell(): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    [1318.51, 2637.02].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.11 : 0.045, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (idx === 0 ? 0.42 : 0.2));

      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(now);
      osc.stop(now + 0.44);
    });
  }

  /**
   * Deep soft shield deflection / non-punishing miss thump (never harsh buzzer).
   */
  public playArcadeShield(): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const lpf = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(115, now + 0.14);

    lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(420, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);

    osc.connect(lpf);
    lpf.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 0.19);
  }

  /**
   * Glassy paddle/brick bounce for Packet Breakout & deflectors.
   */
  public playArcadeBounce(comboStep = 0): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const scale = [392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0];
    const safeStep = Number.isFinite(comboStep) ? Math.floor(Math.max(0, comboStep)) : 0;
    const freq = scale[safeStep % scale.length];
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.08, now + 0.05);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  /**
   * Celebratory victory / new highscore chord flourish.
   */
  public playArcadeFanfare(): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.068;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === notes.length - 1 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.14, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.48);

      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(t);
      osc.stop(t + 0.5);
    });
  }

  /**
   * Crisp sparkling octave chord + shimmer for Crit (x5/x9) and Mega-Crit (x18) hits.
   */
  public playArcadeCrit(mega = false): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const freqs = mega ? [587.33, 880.0, 1174.66, 1760.0] : [523.25, 783.99, 1046.5];
    freqs.forEach((freq, idx) => {
      const t = now + idx * 0.024;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.03, t + 0.16);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(mega ? 0.14 : 0.11, t + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + (mega ? 0.34 : 0.22));

      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(t);
      osc.stop(t + (mega ? 0.36 : 0.24));
    });
  }

  /**
   * Tactile rack click + double chime for purchasing IT Power-Ups & Upgrades.
   */
  public playArcadeCash(): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const notes = [659.25, 987.77];
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.055;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.13, t + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);

      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(t);
      osc.stop(t + 0.22);
    });
  }

  /**
   * Playful 2-tone on-call admin pager alert when a datacenter comedy incident pops up.
   */
  public playArcadeIncidentAlert(): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const tones = [740.0, 932.33, 740.0];
    tones.forEach((freq, idx) => {
      const t = now + idx * 0.095;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.1, t + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.082);

      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(t);
      osc.stop(t + 0.09);
    });
  }

  /**
   * Warm sub-bass swell + rising harmonic triad when x7 Overdrive or Fever kicks in.
   */
  public playArcadeOverdriveDrop(): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    // Sub swell
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(110, now);
    sub.frequency.exponentialRampToValueAtTime(55, now + 0.36);
    subGain.gain.setValueAtTime(0.0001, now);
    subGain.gain.linearRampToValueAtTime(0.22, now + 0.03);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
    sub.connect(subGain);
    subGain.connect(this.sfxGain);
    sub.start(now);
    sub.stop(now + 0.45);

    // Rising triad shimmer
    [440, 554.37, 659.25, 880].forEach((freq, idx) => {
      const t = now + 0.04 + idx * 0.048;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.11, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(t);
      osc.stop(t + 0.35);
    });
  }

  /**
   * Punchy sub-bass boom + filtered noise burst for enemy & boss explosions.
   */
  public playArcadeExplosion(big = false): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const dur = big ? 0.55 : 0.24;

    // Low pitch-drop impact
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = 'triangle';
    sub.frequency.setValueAtTime(big ? 160 : 190, now);
    sub.frequency.exponentialRampToValueAtTime(34, now + dur);

    subGain.gain.setValueAtTime(0.0001, now);
    subGain.gain.linearRampToValueAtTime(big ? 0.26 : 0.16, now + 0.01);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    sub.connect(subGain);
    subGain.connect(this.sfxGain);
    sub.start(now);
    sub.stop(now + dur + 0.04);

    // Filtered noise crackle
    if (this.softNoiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.softNoiseBuffer;
      const lpf = ctx.createBiquadFilter();
      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(big ? 1400 : 1800, now);
      lpf.frequency.exponentialRampToValueAtTime(220, now + dur);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.0001, now);
      nGain.gain.linearRampToValueAtTime(big ? 0.22 : 0.12, now + 0.008);
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      src.connect(lpf);
      lpf.connect(nGain);
      nGain.connect(this.sfxGain);
      src.start(now);
      src.stop(now + dur + 0.03);
    }
  }

  /**
   * Massive sweeping orbital mega-laser discharge.
   */
  public playArcadeMegaBeam(): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    const gain = ctx.createGain();

    oscA.type = 'sawtooth';
    oscB.type = 'triangle';
    oscA.frequency.setValueAtTime(220, now);
    oscA.frequency.exponentialRampToValueAtTime(880, now + 0.14);
    oscA.frequency.exponentialRampToValueAtTime(110, now + 0.62);

    oscB.frequency.setValueAtTime(110, now);
    oscB.frequency.exponentialRampToValueAtTime(440, now + 0.14);
    oscB.frequency.exponentialRampToValueAtTime(55, now + 0.62);

    const lpf = ctx.createBiquadFilter();
    lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(2600, now);
    lpf.frequency.exponentialRampToValueAtTime(320, now + 0.62);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.64);

    oscA.connect(lpf);
    oscB.connect(lpf);
    lpf.connect(gain);
    gain.connect(this.sfxGain);
    oscA.start(now);
    oscB.start(now);
    oscA.stop(now + 0.66);
    oscB.stop(now + 0.66);
  }

  /**
   * Dramatic sci-fi boss warning klaxon (two deep sweeping brass pulses).
   */
  public playArcadeBossHorn(): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    [0, 0.24].forEach((offset) => {
      const t = now + offset;
      const osc = ctx.createOscillator();
      const lpf = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(155, t);
      osc.frequency.linearRampToValueAtTime(125, t + 0.2);

      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(620, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.16, t + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.21);

      osc.connect(lpf);
      lpf.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(t);
      osc.stop(t + 0.23);
    });
  }

  /**
   * Shimmering crystalline ice chime for Cryo-Freeze power-up.
   */
  public playArcadeFreeze(): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    [1318.5, 1567.98, 2093.0, 2637.02].forEach((freq, idx) => {
      const t = now + idx * 0.04;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.1, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);

      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  }

  /**
   * Crisp metallic ping/clank when a Breakout ball cracks an armored/titanium brick.
   */
  public playArcadeMetalClank(): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    [880, 1420, 2110].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.92, now + 0.14);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.14 : 0.08, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(now);
      osc.stop(now + 0.18);
    });
  }

  /**
   * Sizzling plasma whoosh when a Fireball pierces straight through bricks.
   */
  public playArcadeFireballPass(): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const lpf = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(860, now + 0.09);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.18);

    lpf.type = 'bandpass';
    lpf.frequency.setValueAtTime(980, now);
    lpf.Q.setValueAtTime(1.4, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);

    osc.connect(lpf);
    lpf.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.22);
  }

  /**
   * Springy kinetic paddle snap with subtle sub-punch; brighter shimmer during Combo Fever.
   */
  public playArcadePaddleSnap(fever = false): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(fever ? 460 : 320, now);
    osc.frequency.exponentialRampToValueAtTime(fever ? 740 : 520, now + 0.055);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.12);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  /**
   * Lush ascending harmonic synth chime + warm bass pop for eating CIDR orbs in Subnet Snake 2.0.
   */
  public playArcadeSnakeEat(combo = 1): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const pentatonic = [392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const safeIdx = Number.isFinite(combo) ? Math.floor(Math.max(0, combo - 1)) % pentatonic.length : 0;
    const base = pentatonic[safeIdx];
    const now = ctx.currentTime;

    [base, base * 1.5].forEach((freq, idx) => {
      const t = now + idx * 0.032;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.04, t + 0.16);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.16 : 0.1, t + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);

      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(t);
      osc.stop(t + 0.24);
    });
  }

  /**
   * Sci-fi wormhole warp sweep when teleporting through NAT Portals in Subnet Snake 2.0.
   */
  public playArcadePortalWarp(): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc2.type = 'triangle';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.16);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.28);

    osc2.frequency.setValueAtTime(360, now);
    osc2.frequency.exponentialRampToValueAtTime(1470, now + 0.16);
    osc2.frequency.exponentialRampToValueAtTime(630, now + 0.28);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + 0.32);
    osc2.stop(now + 0.32);
  }

  /**
   * Bright metallic forge ping when catching a Bit-Orb into the overhead Bit-Bowl.
   * Pitch maps cleanly to the bit slot (0..7) so higher weights sound deeper and smaller bits shimmer!
   */
  public playArcadeBitCatch(bitIndex = 0, lockedOn = false): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const freqs = [293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99];
    const safeIdx = Number.isFinite(bitIndex) ? Math.floor(Math.max(0, bitIndex)) % freqs.length : 0;
    const base = freqs[safeIdx];
    const now = ctx.currentTime;

    const notes = lockedOn ? [base, base * 1.25, base * 1.5] : [base, base * 2];
    notes.forEach((f, idx) => {
      const t = now + idx * 0.025;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.15 : 0.09, t + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + (lockedOn ? 0.26 : 0.15));

      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(t);
      osc.stop(t + 0.28);
    });
  }

  /**
   * Massive celebratory harmonic slam-catch chord when catching a Target Drop with a perfectly forged bowl.
   */
  public playArcadeBowlCatch(combo = 1): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const roots = [392.0, 440.0, 493.88, 523.25, 587.33, 659.25];
    const safeIdx = Number.isFinite(combo) ? Math.floor(Math.max(0, combo - 1)) % roots.length : 0;
    const root = roots[safeIdx];
    const now = ctx.currentTime;

    // Punchy sub-thump on impact
    const kick = ctx.createOscillator();
    const kickGain = ctx.createGain();
    kick.type = 'sine';
    kick.frequency.setValueAtTime(140, now);
    kick.frequency.exponentialRampToValueAtTime(48, now + 0.12);
    kickGain.gain.setValueAtTime(0.0001, now);
    kickGain.gain.linearRampToValueAtTime(0.22, now + 0.008);
    kickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
    kick.connect(kickGain);
    kickGain.connect(this.sfxGain);
    kick.start(now);
    kick.stop(now + 0.17);

    // Radiant triad arpeggio
    [root, root * 1.25, root * 1.5, root * 2].forEach((freq, idx) => {
      const t = now + idx * 0.038;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 3 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.13, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);

      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  }

  /**
   * Quick downward synth discharge when flushing/resetting the Bit-Bowl.
   */
  public playArcadeBowlFlush(): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(145, now + 0.12);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  // =========================================================================
  // 3-STATION SILKY-SMOOTH LO-FI RADIO ENGINE (ZERO RATTLE, QUARTER-NOTE GRID)
  // =========================================================================

  public startMusic(): void {
    if (this.isPlayingMusic) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.musicDryBus) return;

    this.isPlayingMusic = true;
    this.beatIndex = 0;
    this.nextBeatTime = ctx.currentTime + 0.08;
    this.applyVolumes();
    this.startAmbienceBed(ctx, this.settings.lofiStation);

    // Calm 50ms lookahead polling, scheduling 220ms ahead on AudioContext clock
    const scheduleAheadSec = 0.22;
    const tick = () => {
      if (!this.isPlayingMusic || !this.ctx) return;
      if (this.ctx.state !== 'running') {
        this.nextBeatTime = this.ctx.currentTime + 0.08;
        return;
      }

      // Guard against tab-backgrounding catch-up bursts
      if (this.nextBeatTime < this.ctx.currentTime - 0.3) {
        this.nextBeatTime = this.ctx.currentTime + 0.08;
      }

      const station = this.getCurrentStation();
      const beatSec = 60 / station.bpm;

      while (this.nextBeatTime < this.ctx.currentTime + scheduleAheadSec) {
        this.scheduleQuarterBeat(
          this.ctx,
          this.settings.lofiStation,
          this.beatIndex,
          this.nextBeatTime,
          beatSec
        );
        this.nextBeatTime += beatSec;
        this.beatIndex = (this.beatIndex + 1) % 32; // 4 chords × 8 beats each
      }
    };

    tick();
    this.schedulerTimer = window.setInterval(tick, 50);
  }

  public stopMusic(): void {
    this.isPlayingMusic = false;
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this.ambienceSource) {
      const src = this.ambienceSource;
      const g = this.ambienceGain;
      this.ambienceSource = null;
      this.ambienceGain = null;
      if (g && this.ctx) {
        const now = this.ctx.currentTime;
        g.gain.cancelScheduledValues(now);
        g.gain.setTargetAtTime(0.0001, now, 0.025);
        window.setTimeout(() => {
          try {
            src.stop();
          } catch {
            // ignore already stopped
          }
          src.disconnect();
          g.disconnect();
        }, 120);
      } else {
        try {
          src.stop();
        } catch {
          // ignore
        }
        src.disconnect();
      }
    }
  }

  private startAmbienceBed(ctx: AudioContext, station: LofiStationId): void {
    if (!this.musicDryBus || !this.rainBuffer) return;

    // Only Kyoto Rain uses the gentle windowpane rain bed; other stations stay crystal-clean!
    if (station !== 'kyoto-rain') return;

    const source = ctx.createBufferSource();
    source.buffer = this.rainBuffer;
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(680, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.085, ctx.currentTime + 1.2);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicDryBus);
    source.start();

    this.ambienceSource = source;
    this.ambienceGain = gain;
  }

  private scheduleQuarterBeat(
    ctx: AudioContext,
    station: LofiStationId,
    beat: number,
    time: number,
    beatSec: number
  ): void {
    const chordBeat = beat % 8; // 0..7 across 2 bars per chord
    const barBeat = beat % 4;   // 0..3 within each 4/4 bar
    const chordIdx = Math.floor(beat / 8) % 4;
    const twoBarSec = beatSec * 8;

    // -----------------------------------------------------------------------
    // STATION 1: MIDNIGHT RHODES FM (70 BPM — Warm Study Jazz Lo-Fi)
    // -----------------------------------------------------------------------
    if (station === 'midnight-rhodes') {
      const chord = RHODES_PROGRESSION[chordIdx];

      if (chordBeat === 0) {
        // Lush, gently rolled Rhodes electric piano chord lasting nearly 2 full bars
        this.playVelvetRhodesChord(ctx, chord.notes, time, twoBarSec * 0.94, 0.22);
        // Deep smooth sine sub-bass on beat 1
        this.playSmoothSineBass(ctx, chord.root, time, beatSec * 3.8, 0.17);
        // Schedule the gentle melodic topline notes for this 2-bar chord
        for (const m of chord.melody) {
          this.playSoftBellNote(
            ctx,
            m.freq,
            time + m.beatOffset * beatSec,
            m.durationBeats * beatSec,
            0.068,
            'sine'
          );
        }
      } else if (chordBeat === 4) {
        // Gentle re-voicing of upper chord tones on bar 2 + subtle fifth bass
        this.playVelvetRhodesChord(ctx, chord.notes.slice(1), time, beatSec * 3.6, 0.1);
        this.playSmoothSineBass(ctx, chord.root * 1.5, time, beatSec * 3.6, 0.12);
      }

      // Ultra-relaxed, soft organic boom-bap (zero rapid hi-hat rattle!)
      if (barBeat === 0) {
        this.playWarmPulseKick(ctx, time, 0.16);
      } else if (barBeat === 2) {
        this.playWarmPulseKick(ctx, time, 0.12);
      }
      if (barBeat === 1 || barBeat === 3) {
        this.playMutedBrushSnare(ctx, time, 0.055);
      }
      return;
    }

    // -----------------------------------------------------------------------
    // STATION 2: KYOTO RAIN & PIANO (64 BPM — Pure Drumless Zen Focus)
    // -----------------------------------------------------------------------
    if (station === 'kyoto-rain') {
      const chord = KYOTO_PROGRESSION[chordIdx];

      if (chordBeat === 0) {
        // Breathing felt-piano chord with gentle 0.22s swell
        this.playFeltPianoChord(ctx, chord.notes, time, twoBarSec * 0.96, 0.2);
        this.playSmoothSineBass(ctx, chord.root, time, twoBarSec * 0.85, 0.12);

        // Delicate pentatonic harp/music-box droplets in stereo hall reverb
        for (const m of chord.melody) {
          this.playSoftBellNote(
            ctx,
            m.freq,
            time + m.beatOffset * beatSec,
            m.durationBeats * beatSec,
            0.065,
            'sine'
          );
        }
      }
      return;
    }

    // -----------------------------------------------------------------------
    // STATION 3: VICE SUNSET CHILL (76 BPM — Dreamy Analog Pad Nocturne)
    // -----------------------------------------------------------------------
    const chord = VICE_PROGRESSION[chordIdx];

    if (chordBeat === 0) {
      // Silky sine+triangle analog pad (ZERO harsh sawtooth buzz!)
      this.playWarmAnalogPad(ctx, chord.notes, time, twoBarSec * 0.96, 0.2);
      this.playSmoothSineBass(ctx, chord.root, time, beatSec * 3.8, 0.16);

      for (const m of chord.melody) {
        this.playSoftBellNote(
          ctx,
          m.freq,
          time + m.beatOffset * beatSec,
          m.durationBeats * beatSec,
          0.062,
          'triangle'
        );
      }
    } else if (chordBeat === 4) {
      this.playSmoothSineBass(ctx, chord.root * 1.5, time, beatSec * 3.6, 0.13);
    }

    // Smooth, hypnotic nocturnal heartbeat (no harsh hats or rapid stutters)
    if (barBeat === 0 || barBeat === 2) {
      this.playWarmPulseKick(ctx, time, barBeat === 0 ? 0.17 : 0.13);
    }
    if (barBeat === 1 || barBeat === 3) {
      this.playMutedBrushSnare(ctx, time, 0.05);
    }
  }

  // =========================================================================
  // CLEAN GAIN-STAGED, SILKY-SMOOTH INSTRUMENT VOICES (ZERO CLICKS / CLIPS)
  // =========================================================================

  private playVelvetRhodesChord(
    ctx: AudioContext,
    freqs: number[],
    startTime: number,
    duration: number,
    totalPeakGain: number
  ): void {
    if (!this.musicDryBus || !this.musicReverbSend) return;
    const perNoteGain = totalPeakGain / Math.max(1, freqs.length);

    freqs.forEach((f, idx) => {
      // Gentle pianist finger roll (22ms stagger)
      const noteStart = startTime + idx * 0.022;
      const noteDur = Math.max(0.4, duration - idx * 0.022);

      const body = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const harmGain = ctx.createGain();
      const lpf = ctx.createBiquadFilter();
      const env = ctx.createGain();

      body.type = 'sine';
      harmonic.type = 'sine';
      body.frequency.setValueAtTime(f, noteStart);
      harmonic.frequency.setValueAtTime(f * 2, noteStart);
      body.detune.setValueAtTime((idx - 1.5) * 1.4, noteStart);

      // Soft Rhodes bell tine fades smoothly in 0.45s
      harmGain.gain.setValueAtTime(0.0001, noteStart);
      harmGain.gain.linearRampToValueAtTime(0.14, noteStart + 0.03);
      harmGain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.5);

      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(1250, noteStart);
      lpf.frequency.exponentialRampToValueAtTime(640, noteStart + noteDur);

      env.gain.setValueAtTime(0.0001, noteStart);
      env.gain.linearRampToValueAtTime(perNoteGain, noteStart + 0.045);
      env.gain.exponentialRampToValueAtTime(perNoteGain * 0.42, noteStart + noteDur * 0.5);
      env.gain.exponentialRampToValueAtTime(0.0001, noteStart + noteDur);

      body.connect(lpf);
      harmonic.connect(harmGain);
      harmGain.connect(lpf);
      lpf.connect(env);

      env.connect(this.musicDryBus!);
      env.connect(this.musicReverbSend!);

      body.start(noteStart);
      harmonic.start(noteStart);
      body.stop(noteStart + noteDur + 0.08);
      harmonic.stop(noteStart + 0.56);
    });
  }

  private playFeltPianoChord(
    ctx: AudioContext,
    freqs: number[],
    startTime: number,
    duration: number,
    totalPeakGain: number
  ): void {
    if (!this.musicDryBus || !this.musicReverbSend) return;
    const perNoteGain = totalPeakGain / Math.max(1, freqs.length);

    freqs.forEach((f, idx) => {
      const noteStart = startTime + idx * 0.032;
      const noteDur = Math.max(0.6, duration - idx * 0.032);

      const osc = ctx.createOscillator();
      const lpf = ctx.createBiquadFilter();
      const env = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, noteStart);
      osc.detune.setValueAtTime((idx % 2 === 0 ? 1 : -1) * 1.5, noteStart);

      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(840, noteStart);

      env.gain.setValueAtTime(0.0001, noteStart);
      env.gain.linearRampToValueAtTime(perNoteGain, noteStart + 0.24);
      env.gain.exponentialRampToValueAtTime(0.0001, noteStart + noteDur);

      osc.connect(lpf);
      lpf.connect(env);
      env.connect(this.musicDryBus!);
      env.connect(this.musicReverbSend!);

      osc.start(noteStart);
      osc.stop(noteStart + noteDur + 0.08);
    });
  }

  private playWarmAnalogPad(
    ctx: AudioContext,
    freqs: number[],
    startTime: number,
    duration: number,
    totalPeakGain: number
  ): void {
    if (!this.musicDryBus || !this.musicReverbSend) return;
    const perNoteGain = totalPeakGain / Math.max(1, freqs.length);

    const lpf = ctx.createBiquadFilter();
    lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(520, startTime);
    lpf.frequency.linearRampToValueAtTime(1150, startTime + duration * 0.45);
    lpf.frequency.exponentialRampToValueAtTime(480, startTime + duration);
    lpf.Q.setValueAtTime(0.7, startTime);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(1.0, startTime + 0.55);
    env.gain.linearRampToValueAtTime(0.88, startTime + duration * 0.62);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    lpf.connect(env);
    env.connect(this.musicDryBus);
    env.connect(this.musicReverbSend);

    freqs.forEach((f, idx) => {
      // Silky dual-detuned triangle + sine chorus (zero sawtooth buzz!)
      const oscA = ctx.createOscillator();
      const oscB = ctx.createOscillator();
      const mix = ctx.createGain();

      oscA.type = 'triangle';
      oscB.type = 'sine';
      oscA.frequency.setValueAtTime(f, startTime);
      oscB.frequency.setValueAtTime(f, startTime);
      oscA.detune.setValueAtTime(-3.5 + idx, startTime);
      oscB.detune.setValueAtTime(3.5 - idx, startTime);

      mix.gain.setValueAtTime(perNoteGain * 0.55, startTime);

      oscA.connect(mix);
      oscB.connect(mix);
      mix.connect(lpf);

      oscA.start(startTime);
      oscB.start(startTime);
      oscA.stop(startTime + duration + 0.08);
      oscB.stop(startTime + duration + 0.08);
    });
  }

  private playSoftBellNote(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number,
    wave: OscillatorType
  ): void {
    if (!this.musicDryBus || !this.musicReverbSend) return;
    const osc = ctx.createOscillator();
    const lpf = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(freq, startTime);

    lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(1800, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + 0.035);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(lpf);
    lpf.connect(env);
    env.connect(this.musicDryBus);
    env.connect(this.musicReverbSend);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.06);
  }

  private playSmoothSineBass(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number
  ): void {
    if (!this.musicDryBus) return;
    const osc = ctx.createOscillator();
    const lpf = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(220, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + 0.07);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(lpf);
    lpf.connect(env);
    env.connect(this.musicDryBus);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.06);
  }

  private playWarmPulseKick(ctx: AudioContext, startTime: number, peakGain: number): void {
    if (!this.musicDryBus) return;
    const osc = ctx.createOscillator();
    const lpf = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(92, startTime);
    osc.frequency.exponentialRampToValueAtTime(44, startTime + 0.12);

    lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(160, startTime);

    // 14ms soft attack avoids any hard click
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + 0.014);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.26);

    osc.connect(lpf);
    lpf.connect(env);
    env.connect(this.musicDryBus);

    osc.start(startTime);
    osc.stop(startTime + 0.29);
  }

  private playMutedBrushSnare(ctx: AudioContext, startTime: number, peakGain: number): void {
    if (!this.musicDryBus || !this.musicReverbSend || !this.softNoiseBuffer) return;

    const src = ctx.createBufferSource();
    src.buffer = this.softNoiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(880, startTime);
    filter.Q.setValueAtTime(0.9, startTime);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.13);

    src.connect(filter);
    filter.connect(env);
    env.connect(this.musicDryBus);
    env.connect(this.musicReverbSend);

    src.start(startTime);
  }
}

export const audioEngine = new AudioEngine();
