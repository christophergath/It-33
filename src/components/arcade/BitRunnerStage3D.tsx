import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import {
  ALL_POWERUP_IDS,
  BIOME_LENGTH_M,
  BIT_RUNNER_BIOMES,
  BIT_RUNNER_POWERUPS,
  buildGateOptionSet,
  computeRunnerSpeed,
  computeTotalMultiplier,
  generateTrackWave,
  getBiomeForDistance,
  JETPACK_ALTITUDE,
  LANE_WIDTH,
  laneToWorldX,
  MAX_HEARTS,
  pickBitRunnerQuestion,
  pickRewardPowerUp,
  type BiomeDefinition,
  type BitPowerUpId,
  type GateOptionSet,
  type RunnerLane,
  type RunnerObstacleKind,
} from '../../engine/bitRunnerEngine';
import { audioEngine } from '../../engine/audioEngine';
import type { LocalizedText } from '../../types/core';
import {
  createBitCoinTexture,
  createCircuitTrackTexture,
  createContactShadowTexture,
  createTrainSideTexture,
} from './bitRunnerTextures';
import {
  createBarrierMesh,
  createBossFirewallRig,
  createCyberRunnerRig,
  createDataTrainMesh,
  createHoloGateRig,
  createLaserGateMesh,
  createLaunchRampMesh,
} from './bitRunnerModels';

export type RunnerPhase = 'idle' | 'playing' | 'paused' | 'gameover';

export interface ActiveFirewallPrompt {
  options: GateOptionSet;
  remainingSec: number;
  maxSec: number;
  nextBiome: BiomeDefinition;
}

export interface RunnerFeedbackBanner {
  id: number;
  kind: 'success' | 'powerup' | 'error' | 'biome';
  title: LocalizedText;
  detail?: LocalizedText;
  colorHex: string;
}

export interface BitRunnerHudSnapshot {
  phase: RunnerPhase;
  score: number;
  distanceM: number;
  speedMps: number;
  bitsCollected: number;
  hearts: number;
  quizStreak: number;
  bestStreak: number;
  solvedQuizzes: number;
  totalMultiplier: number;
  biome: BiomeDefinition;
  biomesReached: number;
  powerUps: Record<BitPowerUpId, number>;
  activeGate: GateOptionSet | null;
  gateSlowMo: boolean;
  gateApproachPct: number;
  activeFirewall: ActiveFirewallPrompt | null;
  playerLane: RunnerLane;
  feedback: RunnerFeedbackBanner | null;
}

export interface BitRunnerStageHandle {
  startRun: () => void;
  setPaused: (paused: boolean) => void;
  answerFirewall: (optionIndex: 0 | 1 | 2) => void;
  moveLane: (delta: -1 | 1) => void;
  setLane: (lane: RunnerLane) => void;
  jump: () => void;
  slide: () => void;
}

interface BitRunnerStage3DProps {
  onHudUpdate: (snapshot: BitRunnerHudSnapshot) => void;
  onGameOver: (finalSnapshot: BitRunnerHudSnapshot) => void;
}

interface ActiveObstacle {
  mesh: THREE.Group;
  kind: RunnerObstacleKind;
  lane: RunnerLane;
  z: number;
  length: number;
  movingSpeed: number;
  hit: boolean;
}

interface ActiveBitCoin {
  bitValue: 0 | 1;
  lane: RunnerLane;
  x: number;
  y: number;
  z: number;
  collected: boolean;
  magnetized: boolean;
}

interface ActiveOrb {
  mesh: THREE.Group;
  lane: RunnerLane;
  z: number;
  powerUp: BitPowerUpId;
  collected: boolean;
}

interface ParticleSlot {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  scale: number;
  color: THREE.Color;
}

// Reusable module-scope math helpers (zero per-frame GC allocations)
const _dummy = new THREE.Object3D();
const _targetSky = new THREE.Color();
const _targetTrack = new THREE.Color();
const _targetRail = new THREE.Color();
const _targetAccent = new THREE.Color();
const _targetPillar = new THREE.Color();
const _targetKeyLight = new THREE.Color();
const _targetHemiSky = new THREE.Color();
const _targetHemiGround = new THREE.Color();

function detectSoftwareWebGL(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const BitRunnerStage3D = forwardRef<BitRunnerStageHandle, BitRunnerStage3DProps>(
  function BitRunnerStage3D({ onHudUpdate, onGameOver }, ref) {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const [contextLost, setContextLost] = useState(false);

    const onHudUpdateRef = useRef(onHudUpdate);
    onHudUpdateRef.current = onHudUpdate;
    const onGameOverRef = useRef(onGameOver);
    onGameOverRef.current = onGameOver;

    // Bridge ref populated inside useEffect so imperative controls never tear down WebGL
    const apiRef = useRef<BitRunnerStageHandle>({
      startRun: () => {},
      setPaused: () => {},
      answerFirewall: () => {},
      moveLane: () => {},
      setLane: () => {},
      jump: () => {},
      slide: () => {},
    });

    useImperativeHandle(
      ref,
      () => ({
        startRun: () => apiRef.current.startRun(),
        setPaused: (p) => apiRef.current.setPaused(p),
        answerFirewall: (idx) => apiRef.current.answerFirewall(idx),
        moveLane: (d) => apiRef.current.moveLane(d),
        setLane: (lane) => apiRef.current.setLane(lane),
        jump: () => apiRef.current.jump(),
        slide: () => apiRef.current.slide(),
      }),
      []
    );

    useEffect(() => {
      const container = mountRef.current;
      if (!container) return;

      const isSoftwareGl = detectSoftwareWebGL();
      const initW = Math.max(320, container.clientWidth);
      const initH = Math.max(240, container.clientHeight);

      // ---- 1. RENDERER, SCENE, STUDIO ENVIRONMENT & CAMERA ----
      const renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.88;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setSize(initW, initH);
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const handleContextLost = (e: Event) => {
        e.preventDefault();
        setContextLost(true);
      };
      const handleContextRestored = () => {
        setContextLost(false);
      };
      renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

      const scene = new THREE.Scene();
      const firstBiome = BIT_RUNNER_BIOMES[0];
      scene.background = new THREE.Color(firstBiome.skyHex);
      scene.fog = new THREE.FogExp2(firstBiome.fogHex, 0.0082);

      // Mandatory Studio Environment Reflection (calibrated intensity so dark scenes stay crisp)
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
      scene.environment = envTarget.texture;
      scene.environmentIntensity = 0.36;
      pmremGenerator.dispose();

      const camera = new THREE.PerspectiveCamera(62, initW / initH, 0.2, 230);
      camera.position.set(0, 5.4, 10.6);
      camera.lookAt(0, 1.7, -18);

      // Subtle Selective GPU Bloom (only pure emissive cores glow, zero road wash-out)
      let composer: EffectComposer | null = null;
      let bloomPass: UnrealBloomPass | null = null;
      if (!isSoftwareGl) {
        composer = new EffectComposer(renderer);
        composer.addPass(new RenderPass(scene, camera));
        bloomPass = new UnrealBloomPass(new THREE.Vector2(initW, initH), 0.18, 0.25, 0.94);
        composer.addPass(bloomPass);
      }

      // ---- 2. BALANCED HIGH-CONTRAST 3-POINT LIGHTING RIG ----
      const hemiLight = new THREE.HemisphereLight(
        firstBiome.hemiSkyHex,
        firstBiome.hemiGroundHex,
        0.44
      );
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(firstBiome.keyLightHex, 1.15);
      keyLight.position.set(10, 24, 14);
      keyLight.castShadow = !isSoftwareGl;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -16;
      keyLight.shadow.camera.right = 16;
      keyLight.shadow.camera.top = 18;
      keyLight.shadow.camera.bottom = -18;
      keyLight.shadow.camera.near = 2;
      keyLight.shadow.camera.far = 65;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.55);
      rimLight.position.set(-12, 10, -24);
      scene.add(rimLight);

      const runnerUnderLight = new THREE.PointLight(0x22d3ee, 1.6, 8.5, 2.0);
      runnerUnderLight.position.set(0, 0.9, 0);
      scene.add(runnerUnderLight);

      // ---- 3. PROCEDURAL TEXTURES & SHARED TRACK DECK ----
      const maxAniso = renderer.capabilities.getMaxAnisotropy();
      const trackTex = createCircuitTrackTexture(maxAniso);
      const trainTex = createTrainSideTexture(maxAniso);
      const bit0Tex = createBitCoinTexture(0, maxAniso);
      const bit1Tex = createBitCoinTexture(1, maxAniso);
      const contactShadowTex = createContactShadowTexture();

      // Main 3-Lane Highway Deck (dark high-contrast road, zero glare)
      const trackMat = new THREE.MeshStandardMaterial({
        map: trackTex,
        color: new THREE.Color('#cbd5e1'),
        metalness: 0.22,
        roughness: 0.68,
      });
      const trackMesh = new THREE.Mesh(new THREE.PlaneGeometry(LANE_WIDTH * 3 + 1.4, 210), trackMat);
      trackMesh.rotation.x = -Math.PI / 2;
      trackMesh.position.set(0, 0, -88);
      trackMesh.receiveShadow = true;
      scene.add(trackMesh);

      // Subtle Side Guard Rails flanking the highway
      const railMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(firstBiome.railHex),
        emissive: new THREE.Color(firstBiome.railHex),
        emissiveIntensity: 0.65,
        roughness: 0.35,
        metalness: 0.5,
      });
      const sideRailGeo = new THREE.BoxGeometry(0.24, 0.32, 210);
      const leftRailMesh = new THREE.Mesh(sideRailGeo, railMat);
      leftRailMesh.position.set(-(LANE_WIDTH * 1.5 + 0.72), 0.16, -88);
      const rightRailMesh = new THREE.Mesh(sideRailGeo, railMat);
      rightRailMesh.position.set(LANE_WIDTH * 1.5 + 0.72, 0.16, -88);
      scene.add(leftRailMesh, rightRailMesh);

      // Deep Digital Grid Abyss Floor below the elevated highway (natural spatial extension)
      const abyssMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(firstBiome.skyHex),
        metalness: 0.2,
        roughness: 0.9,
      });
      const abyssFloor = new THREE.Mesh(new THREE.PlaneGeometry(240, 260), abyssMat);
      abyssFloor.rotation.x = -Math.PI / 2;
      abyssFloor.position.set(0, -6.5, -95);
      scene.add(abyssFloor);

      // ---- 4. INSTANCED BIOME ARCHITECTURE (TOWERS, WIDE ARCHES & SUBTLE SPEED LINES) ----
      const PILLAR_COUNT = 44;
      const pillarMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(firstBiome.pillarHex),
        metalness: 0.48,
        roughness: 0.55,
      });
      const pillarInst = new THREE.InstancedMesh(
        new THREE.BoxGeometry(1, 1, 1),
        pillarMat,
        PILLAR_COUNT
      );
      pillarInst.frustumCulled = false;
      scene.add(pillarInst);

      const pillarStripMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(firstBiome.accentHex),
        emissive: new THREE.Color(firstBiome.accentHex),
        emissiveIntensity: 0.65,
        roughness: 0.3,
      });
      const pillarStripInst = new THREE.InstancedMesh(
        new THREE.BoxGeometry(0.18, 1, 0.18),
        pillarStripMat,
        PILLAR_COUNT
      );
      pillarStripInst.frustumCulled = false;
      scene.add(pillarStripInst);

      interface SceneryTower {
        side: -1 | 1;
        xOffset: number;
        z: number;
        width: number;
        height: number;
        depth: number;
      }
      const towers: SceneryTower[] = [];
      for (let i = 0; i < PILLAR_COUNT; i++) {
        const side: -1 | 1 = i % 2 === 0 ? -1 : 1;
        const row = Math.floor(i / 2);
        const z = -row * 8.4 + 12;
        const xOffset = LANE_WIDTH * 1.5 + 4.4 + (i % 3) * 3.4;
        const width = 2.0 + ((i * 7) % 10) * 0.22;
        const height = 8 + ((i * 13) % 16);
        const depth = 2.4 + ((i * 5) % 7) * 0.3;
        towers.push({ side, xOffset, z, width, height, depth });
      }

      // Wide, Sparse Overhead Arches (keep forward track sightline 100% open)
      const ARCH_COUNT = 8;
      const archMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(firstBiome.accentHex),
        emissive: new THREE.Color(firstBiome.accentHex),
        emissiveIntensity: 0.62,
        roughness: 0.3,
        metalness: 0.5,
      });
      const archGeo = new THREE.TorusGeometry(LANE_WIDTH * 2.45, 0.12, 8, 28, Math.PI);
      const archInst = new THREE.InstancedMesh(archGeo, archMat, ARCH_COUNT);
      archInst.frustumCulled = false;
      scene.add(archInst);
      const archZs: number[] = Array.from({ length: ARCH_COUNT }, (_, i) => -i * 25 + 4);

      // Subtle Peripheral Speed Streaks
      const STREAK_COUNT = 36;
      const streakMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.24,
      });
      const streakInst = new THREE.InstancedMesh(
        new THREE.BoxGeometry(0.05, 0.05, 3.8),
        streakMat,
        STREAK_COUNT
      );
      streakInst.frustumCulled = false;
      scene.add(streakInst);
      const streaks = Array.from({ length: STREAK_COUNT }, (_, i) => ({
        x: (i % 2 === 0 ? -1 : 1) * (6.8 + (i % 6) * 1.8),
        y: 1.8 + ((i * 3.7) % 8.5),
        z: -((i * 19) % 150),
        speedMult: 1.3 + (i % 4) * 0.22,
      }));

      // ---- 5. HERO CYBER-RUNNER-BOT RIG ----
      const runnerRig = createCyberRunnerRig(contactShadowTex);
      scene.add(runnerRig.root);

      // ---- 6. INSTANCED 3D 0/1 BIT COINS & PARTICLE POOL ----
      const MAX_COINS_PER_BIT = 72;
      const coinGeo = new THREE.CylinderGeometry(0.56, 0.56, 0.14, 18);
      coinGeo.rotateX(Math.PI / 2);

      const bit0Mat = new THREE.MeshStandardMaterial({
        map: bit0Tex,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.65,
        metalness: 0.72,
        roughness: 0.24,
      });
      const bit1Mat = new THREE.MeshStandardMaterial({
        map: bit1Tex,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.68,
        metalness: 0.78,
        roughness: 0.2,
      });
      const bit0Inst = new THREE.InstancedMesh(coinGeo, bit0Mat, MAX_COINS_PER_BIT);
      const bit1Inst = new THREE.InstancedMesh(coinGeo, bit1Mat, MAX_COINS_PER_BIT);
      bit0Inst.frustumCulled = false;
      bit1Inst.frustumCulled = false;
      scene.add(bit0Inst, bit1Inst);

      const MAX_PARTICLES = 220;
      const particleGeo = new THREE.OctahedronGeometry(0.16, 0);
      const particleMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const particleInst = new THREE.InstancedMesh(particleGeo, particleMat, MAX_PARTICLES);
      particleInst.frustumCulled = false;
      scene.add(particleInst);
      const particles: ParticleSlot[] = Array.from({ length: MAX_PARTICLES }, () => ({
        active: false,
        x: 0,
        y: -50,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        life: 0,
        maxLife: 0.6,
        scale: 1,
        color: new THREE.Color(0x38bdf8),
      }));

      const spawnParticles = (
        x: number,
        y: number,
        z: number,
        colorHex: string | number,
        count: number,
        spread = 7.5
      ) => {
        let spawned = 0;
        for (let i = 0; i < MAX_PARTICLES && spawned < count; i++) {
          const p = particles[i];
          if (!p.active) {
            p.active = true;
            p.x = x + (Math.random() - 0.5) * 0.5;
            p.y = y + (Math.random() - 0.5) * 0.5;
            p.z = z + (Math.random() - 0.5) * 0.5;
            p.vx = (Math.random() - 0.5) * spread * 2;
            p.vy = 2.5 + Math.random() * spread * 1.1;
            p.vz = (Math.random() - 0.5) * spread * 1.5;
            p.maxLife = 0.4 + Math.random() * 0.45;
            p.life = p.maxLife;
            p.scale = 0.65 + Math.random() * 1.05;
            p.color.set(colorHex);
            spawned++;
          }
        }
      };

      // ---- 7. DYNAMIC WORLD CONTAINERS (OBSTACLES, HOLO-GATE, BOSS FIREWALL, ORBS) ----
      const dynamicGroup = new THREE.Group();
      scene.add(dynamicGroup);

      const holoGateRig = createHoloGateRig(maxAniso);
      holoGateRig.group.visible = false;
      scene.add(holoGateRig.group);

      const bossFirewallRig = createBossFirewallRig();
      bossFirewallRig.group.visible = false;
      scene.add(bossFirewallRig.group);

      // ---- 8. MUTABLE 60-FPS GAMEPLAY SIMULATION STATE ----
      let phase: RunnerPhase = 'idle';
      let score = 0;
      let distanceM = 0;
      let bitsCollected = 0;
      let hearts = MAX_HEARTS;
      let quizStreak = 0;
      let bestStreak = 0;
      let solvedQuizzes = 0;
      let biomesReached = 1;
      let lastBiomeIdx = 0;

      let playerLane: RunnerLane = 0;
      let playerX = 0;
      let playerY = 0;
      let playerVy = 0;
      let isGrounded = true;
      let coyoteTimer = 0;
      let jumpBufferTimer = 0;
      let slideTimer = 0;
      let invulnTimer = 0;
      let shakeIntensity = 0;
      let coinPitchStep = 0;
      let lastCoinTime = 0;

      const powerUps: Record<BitPowerUpId, number> = {
        magnet: 0,
        shield: 0,
        jetpack: 0,
        double: 0,
      };

      const obstacles: ActiveObstacle[] = [];
      const coins: ActiveBitCoin[] = [];
      const orbs: ActiveOrb[] = [];
      const recentQuestionIds: string[] = [];

      let nextWaveZ = -48;
      let nextGateDistanceM = 95;
      let nextFirewallDistanceM = BIOME_LENGTH_M - 25;

      let activeGate: {
        z: number;
        data: GateOptionSet;
        resolved: boolean;
        slowMoTriggered: boolean;
      } | null = null;
      let activeFirewall: {
        z: number;
        data: GateOptionSet;
        bulletTimeActive: boolean;
        remainingSec: number;
        maxSec: number;
        nextBiome: BiomeDefinition;
        resolved: boolean;
      } | null = null;

      let timeScale = 1;
      let feedbackSeq = 0;
      let feedbackBanner: RunnerFeedbackBanner | null = null;
      let feedbackTimer = 0;
      let hudSyncAccum = 0;
      let jetpackCoinAccum = 0;

      const pushFeedback = (
        kind: RunnerFeedbackBanner['kind'],
        title: LocalizedText,
        colorHex: string,
        detail?: LocalizedText,
        duration = 2.6
      ) => {
        feedbackSeq += 1;
        feedbackBanner = { id: feedbackSeq, kind, title, detail, colorHex };
        feedbackTimer = duration;
      };

      const emitHudSnapshot = (force = false) => {
        if (!force && hudSyncAccum < 0.08) return;
        hudSyncAccum = 0;
        const biome = getBiomeForDistance(distanceM);
        const speedMps = computeRunnerSpeed(distanceM, powerUps.jetpack > 0);
        const snapshot: BitRunnerHudSnapshot = {
          phase,
          score: Math.floor(score),
          distanceM: Math.floor(distanceM),
          speedMps: Math.round(speedMps),
          bitsCollected,
          hearts,
          quizStreak,
          bestStreak,
          solvedQuizzes,
          totalMultiplier: computeTotalMultiplier(quizStreak, powerUps.double > 0),
          biome,
          biomesReached,
          powerUps: { ...powerUps },
          activeGate:
            activeGate && !activeGate.resolved && activeGate.z > -106 && activeGate.z < 2
              ? activeGate.data
              : null,
          gateSlowMo: Boolean(
            activeGate && !activeGate.resolved && activeGate.z >= -48 && activeGate.z < -0.5
          ),
          gateApproachPct:
            activeGate && !activeGate.resolved && activeGate.z > -106 && activeGate.z < 0
              ? Math.max(0, Math.min(100, (Math.abs(activeGate.z) / 48) * 100))
              : 0,
          activeFirewall:
            activeFirewall && activeFirewall.bulletTimeActive && !activeFirewall.resolved
              ? {
                  options: activeFirewall.data,
                  remainingSec: activeFirewall.remainingSec,
                  maxSec: activeFirewall.maxSec,
                  nextBiome: activeFirewall.nextBiome,
                }
              : null,
          playerLane,
          feedback: feedbackBanner,
        };
        onHudUpdateRef.current(snapshot);
      };

      const clearDynamicEntities = () => {
        for (const o of obstacles) dynamicGroup.remove(o.mesh);
        obstacles.length = 0;
        coins.length = 0;
        for (const orb of orbs) dynamicGroup.remove(orb.mesh);
        orbs.length = 0;
        holoGateRig.group.visible = false;
        bossFirewallRig.group.visible = false;
        activeGate = null;
        activeFirewall = null;
      };

      const grantPowerUp = (id: BitPowerUpId, announce = true) => {
        const meta = BIT_RUNNER_POWERUPS[id];
        powerUps[id] = Math.max(powerUps[id], meta.durationSec);
        audioEngine.playArcadePowerup();
        if (id === 'jetpack') {
          slideTimer = 0;
          audioEngine.playArcadeOverdriveDrop();
        }
        spawnParticles(playerX, playerY + 1.2, 0, meta.colorHex, 26, 8);
        if (announce) {
          pushFeedback('powerup', meta.name, meta.colorHex, meta.shortDesc, 2.8);
        }
      };

      const applyDamage = (reasonDe: string, reasonEn: string, explain?: LocalizedText) => {
        if (invulnTimer > 0) return;

        // Firewall Shield absorbs crash or wrong IT gate!
        if (powerUps.shield > 0) {
          powerUps.shield = 0;
          invulnTimer = 1.3;
          shakeIntensity = 0.45;
          audioEngine.playArcadeShield();
          spawnParticles(playerX, playerY + 1.3, 0, '#10B981', 42, 11);
          pushFeedback(
            'powerup',
            { de: 'Firewall-Schild abgewehrt!', en: 'Firewall Shield Absorbed!' },
            '#10B981',
            explain ?? { de: 'Schild geopfert — Lauf geht weiter!', en: 'Shield absorbed hit — keep running!' },
            2.4
          );
          emitHudSnapshot(true);
          return;
        }

        hearts = Math.max(0, hearts - 1);
        quizStreak = 0;
        invulnTimer = 1.6;
        shakeIntensity = 0.72;
        audioEngine.playArcadeExplosion(false);
        spawnParticles(playerX, playerY + 1.1, 0, '#EF4444', 36, 10);

        if (hearts <= 0) {
          phase = 'gameover';
          timeScale = 1;
          audioEngine.playArcadeBossHorn();
          const biome = getBiomeForDistance(distanceM);
          const finalSnap: BitRunnerHudSnapshot = {
            phase: 'gameover',
            score: Math.floor(score),
            distanceM: Math.floor(distanceM),
            speedMps: Math.round(computeRunnerSpeed(distanceM, false)),
            bitsCollected,
            hearts: 0,
            quizStreak: 0,
            bestStreak,
            solvedQuizzes,
            totalMultiplier: 1,
            biome,
            biomesReached,
            powerUps: { ...powerUps },
            activeGate: null,
            gateSlowMo: false,
            gateApproachPct: 0,
            activeFirewall: null,
            playerLane,
            feedback: {
              id: ++feedbackSeq,
              kind: 'error',
              title: { de: reasonDe, en: reasonEn },
              detail: explain,
              colorHex: '#EF4444',
            },
          };
          onHudUpdateRef.current(finalSnap);
          onGameOverRef.current(finalSnap);
          return;
        }

        pushFeedback('error', { de: reasonDe, en: reasonEn }, '#EF4444', explain, 3.0);
        emitHudSnapshot(true);
      };

      const createPowerUpOrbMesh = (powerUp: BitPowerUpId): THREE.Group => {
        const g = new THREE.Group();
        const hex = BIT_RUNNER_POWERUPS[powerUp].colorHex;
        const core = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.55, 0),
          new THREE.MeshStandardMaterial({
            color: hex,
            emissive: hex,
            emissiveIntensity: 2.3,
            metalness: 0.4,
            roughness: 0.15,
          })
        );
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.82, 0.055, 8, 22),
          new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: 0.85 })
        );
        g.add(core, ring);
        return g;
      };

      const spawnNextWave = () => {
        const blueprint = generateTrackWave(distanceM);
        const baseZ = nextWaveZ;

        for (const obs of blueprint.obstacles) {
          let mesh: THREE.Group;
          if (obs.kind === 'barrier') mesh = createBarrierMesh();
          else if (obs.kind === 'laser') mesh = createLaserGateMesh();
          else if (obs.kind === 'train') mesh = createDataTrainMesh(obs.length, trainTex);
          else mesh = createLaunchRampMesh(obs.length);

          const zPos = baseZ + obs.zOffset;
          mesh.position.set(laneToWorldX(obs.lane), 0, zPos);
          dynamicGroup.add(mesh);
          obstacles.push({
            mesh,
            kind: obs.kind,
            lane: obs.lane,
            z: zPos,
            length: obs.length,
            movingSpeed: obs.movingSpeed ?? 0,
            hit: false,
          });
        }

        for (const b of blueprint.bits) {
          coins.push({
            bitValue: b.bitValue,
            lane: b.lane,
            x: laneToWorldX(b.lane),
            y: b.y,
            z: baseZ + b.zOffset,
            collected: false,
            magnetized: false,
          });
        }

        if (blueprint.orb) {
          const orbMesh = createPowerUpOrbMesh(blueprint.orb.powerUp);
          const oz = baseZ + blueprint.orb.zOffset;
          orbMesh.position.set(laneToWorldX(blueprint.orb.lane), 1.35, oz);
          dynamicGroup.add(orbMesh);
          orbs.push({
            mesh: orbMesh,
            lane: blueprint.orb.lane,
            z: oz,
            powerUp: blueprint.orb.powerUp,
            collected: false,
          });
        }

        nextWaveZ -= blueprint.waveLength + 16;
      };

      const spawnHoloGate = () => {
        const q = pickBitRunnerQuestion(recentQuestionIds);
        recentQuestionIds.push(q.id);
        const gateData = buildGateOptionSet(q);
        const biome = getBiomeForDistance(distanceM);
        holoGateRig.updateSigns(gateData.laneOptions, biome.accentHex);

        // Wide 44m obstacle-free runway before every Holo-Gate so you read calmly & glide into lane
        const gateZ = Math.min(nextWaveZ - 44, -108);
        holoGateRig.group.position.set(0, 0, gateZ);
        holoGateRig.group.visible = true;
        activeGate = { z: gateZ, data: gateData, resolved: false, slowMoTriggered: false };
        nextWaveZ = gateZ - 42;
        emitHudSnapshot(true);
      };

      const spawnBossFirewall = () => {
        const q = pickBitRunnerQuestion(recentQuestionIds);
        recentQuestionIds.push(q.id);
        const fwData = buildGateOptionSet(q);
        const nextBiomeIdx = (Math.floor(distanceM / BIOME_LENGTH_M) + 1) % BIT_RUNNER_BIOMES.length;
        const nextBiome = BIT_RUNNER_BIOMES[nextBiomeIdx];

        const fwZ = Math.min(nextWaveZ - 24, -122);
        bossFirewallRig.group.position.set(0, 0, fwZ);
        bossFirewallRig.group.visible = true;
        bossFirewallRig.wallMesh.visible = true;

        activeFirewall = {
          z: fwZ,
          data: fwData,
          bulletTimeActive: false,
          remainingSec: 4.5,
          maxSec: 4.5,
          nextBiome,
          resolved: false,
        };
        nextWaveZ = fwZ - 38;
      };

      const resolveFirewall = (optionIndex: 0 | 1 | 2 | 'timeout') => {
        if (!activeFirewall || activeFirewall.resolved) return;
        activeFirewall.resolved = true;
        activeFirewall.bulletTimeActive = false;
        bossFirewallRig.group.visible = false;
        timeScale = 1;

        const expectedIndex = (activeFirewall.data.correctLane + 1) as 0 | 1 | 2;
        const isCorrect = optionIndex === expectedIndex;

        if (isCorrect) {
          quizStreak += 1;
          bestStreak = Math.max(bestStreak, quizStreak);
          solvedQuizzes += 1;
          const mult = computeTotalMultiplier(quizStreak, powerUps.double > 0);
          const bonus = 500 * mult;
          score += bonus;
          shakeIntensity = 0.58;

          audioEngine.playArcadeExplosion(true);
          audioEngine.playArcadeFanfare();
          // Spectacular full-width plasma shatter!
          for (const lx of [-LANE_WIDTH, 0, LANE_WIDTH]) {
            spawnParticles(lx, 2.4, activeFirewall.z, '#F59E0B', 24, 14);
            spawnParticles(lx, 2.8, activeFirewall.z, '#38BDF8', 18, 12);
          }

          const reward = pickRewardPowerUp(powerUps, true);
          grantPowerUp(reward, false);
          pushFeedback(
            'biome',
            {
              de: `FIREWALL GESPRENGT! +${bonus} · ${BIT_RUNNER_POWERUPS[reward].name.de}`,
              en: `FIREWALL BREACHED! +${bonus} · ${BIT_RUNNER_POWERUPS[reward].name.en}`,
            },
            '#F59E0B',
            {
              de: `Eintritt in: ${activeFirewall.nextBiome.name.de}`,
              en: `Entering: ${activeFirewall.nextBiome.name.en}`,
            },
            3.2
          );
        } else {
          spawnParticles(0, 2.6, activeFirewall.z, '#EF4444', 38, 12);
          applyDamage(
            optionIndex === 'timeout' ? 'Firewall-Timeout!' : 'Falscher Hack-Code!',
            optionIndex === 'timeout' ? 'Firewall Timeout!' : 'Wrong Hack Code!',
            activeFirewall.data.question.explain
          );
        }

        activeFirewall = null;
        emitHudSnapshot(true);
      };

      // ---- 9. PLAYER INPUT ACTIONS ----
      const startRun = () => {
        clearDynamicEntities();
        phase = 'playing';
        score = 0;
        distanceM = 0;
        bitsCollected = 0;
        hearts = MAX_HEARTS;
        quizStreak = 0;
        bestStreak = 0;
        solvedQuizzes = 0;
        biomesReached = 1;
        lastBiomeIdx = 0;

        playerLane = 0;
        playerX = 0;
        playerY = 0;
        playerVy = 0;
        isGrounded = true;
        coyoteTimer = 0;
        jumpBufferTimer = 0;
        slideTimer = 0;
        invulnTimer = 0;
        shakeIntensity = 0;
        timeScale = 1;
        feedbackBanner = null;
        feedbackTimer = 0;
        for (const id of ALL_POWERUP_IDS) powerUps[id] = 0;
        recentQuestionIds.length = 0;

        nextWaveZ = -52;
        nextGateDistanceM = 145;
        nextFirewallDistanceM = Number.POSITIVE_INFINITY; // Pure Temple Run flow: seamless 3-lane Holo-Gates without jarring stop popups

        for (let i = 0; i < 4; i++) {
          spawnNextWave();
        }

        audioEngine.playArcadeOverdriveDrop();
        pushFeedback(
          'biome',
          BIT_RUNNER_BIOMES[0].name,
          BIT_RUNNER_BIOMES[0].accentHex,
          BIT_RUNNER_BIOMES[0].subtitle,
          2.6
        );
        emitHudSnapshot(true);
      };

      const setPaused = (paused: boolean) => {
        if (phase === 'playing' && paused) {
          phase = 'paused';
          emitHudSnapshot(true);
        } else if (phase === 'paused' && !paused) {
          phase = 'playing';
          emitHudSnapshot(true);
        }
      };

      const setLane = (nextLane: RunnerLane) => {
        if (phase !== 'playing') return;
        if (nextLane !== playerLane) {
          playerLane = nextLane;
          audioEngine.playArcadeWhoosh();
          spawnParticles(playerX, playerY + 0.35, 0.4, '#38BDF8', 7, 4.5);
          emitHudSnapshot(true);
        }
      };

      const moveLane = (delta: -1 | 1) => {
        if (phase !== 'playing') return;
        const nextLane = Math.max(-1, Math.min(1, playerLane + delta)) as RunnerLane;
        setLane(nextLane);
      };

      const jump = () => {
        if (phase !== 'playing') return;
        if (powerUps.jetpack > 0) return;
        if (isGrounded || coyoteTimer > 0) {
          playerVy = 14.5;
          isGrounded = false;
          coyoteTimer = 0;
          slideTimer = 0;
          audioEngine.playArcadeBounce(2);
          spawnParticles(playerX, playerY + 0.25, 0.2, '#22D3EE', 12, 5.5);
        } else {
          jumpBufferTimer = 0.16;
        }
      };

      const slide = () => {
        if (phase !== 'playing') return;
        if (powerUps.jetpack > 0) return;
        if (!isGrounded) {
          // Fast-fall slam straight into slide (classic Subway Surfers mechanic!)
          playerVy = -26;
          slideTimer = 0.78;
          audioEngine.playArcadeWhoosh();
        } else {
          slideTimer = 0.78;
          audioEngine.playArcadeSwitch(3);
          spawnParticles(playerX, playerY + 0.2, 0.5, '#F59E0B', 10, 5.0);
        }
      };

      apiRef.current = {
        startRun,
        setPaused,
        answerFirewall: (idx) => resolveFirewall(idx),
        moveLane,
        setLane,
        jump,
        slide,
      };

      // Keyboard controls (Arrows / WASD / Space / 1-3 for Bullet-Time Firewall)
      const onKeyDown = (e: KeyboardEvent) => {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

        if (
          e.code === 'ArrowLeft' ||
          e.code === 'ArrowRight' ||
          e.code === 'ArrowUp' ||
          e.code === 'ArrowDown' ||
          e.code === 'Space'
        ) {
          e.preventDefault();
        }

        if (phase === 'idle' || phase === 'gameover') {
          if (e.code === 'Space' || e.code === 'Enter') {
            startRun();
          }
          return;
        }

        if (e.code === 'KeyP' || e.code === 'Escape') {
          setPaused(phase === 'playing');
          return;
        }

        if (phase !== 'playing') return;

        // Instant Bullet-Time Boss Firewall answer keys (1 / 2 / 3)
        if (activeFirewall && activeFirewall.bulletTimeActive && !activeFirewall.resolved) {
          if (e.key === '1') {
            resolveFirewall(0);
            return;
          }
          if (e.key === '2') {
            resolveFirewall(1);
            return;
          }
          if (e.key === '3') {
            resolveFirewall(2);
            return;
          }
        }

        if (e.code === 'ArrowLeft' || e.code === 'KeyA') moveLane(-1);
        else if (e.code === 'ArrowRight' || e.code === 'KeyD') moveLane(1);
        else if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') jump();
        else if (e.code === 'ArrowDown' || e.code === 'KeyS') slide();
      };

      // Touch / Pointer Swipe Controls directly on the 3D viewport
      let swipeStartX = 0;
      let swipeStartY = 0;
      let swiping = false;
      const onPointerDown = (e: PointerEvent) => {
        if (phase !== 'playing') return;
        swiping = true;
        swipeStartX = e.clientX;
        swipeStartY = e.clientY;
      };
      const onPointerUp = (e: PointerEvent) => {
        if (!swiping || phase !== 'playing') return;
        swiping = false;
        const dx = e.clientX - swipeStartX;
        const dy = e.clientY - swipeStartY;
        if (Math.hypot(dx, dy) < 24) return;
        if (Math.abs(dx) > Math.abs(dy)) {
          moveLane(dx > 0 ? 1 : -1);
        } else {
          if (dy < 0) jump();
          else slide();
        }
      };

      window.addEventListener('keydown', onKeyDown);
      renderer.domElement.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointerup', onPointerUp);

      // Responsive ResizeObserver
      const resizeObserver = new ResizeObserver((entries) => {
        const rect = entries[0]?.contentRect;
        if (!rect || rect.width < 10 || rect.height < 10) return;
        const w = Math.floor(rect.width);
        const h = Math.floor(rect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        if (composer) composer.setSize(w, h);
        if (bloomPass) bloomPass.resolution.set(w, h);
      });
      resizeObserver.observe(container);

      // Pre-warm GPU shaders once on hardware GPUs
      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      // ---- 10. CONTINUOUS 60-FPS GAME LOOP (SOFTWARE-WEBGL PACED WITH afterDraw) ----
      let disposed = false;
      let frameId = 0;
      let lastTs = performance.now();
      let elapsedSec = 0;

      const afterDraw = (cb: () => void) => {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (status === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      };

      const tick = () => {
        if (disposed) return;

        const nowTs = performance.now();
        const rawDt = Math.min(0.05, Math.max(0.001, (nowTs - lastTs) / 1000));
        lastTs = nowTs;
        elapsedSec += rawDt;

        // Smooth Biome Palette & Lighting Interpolation (keeps road dark & readable)
        const currentBiome = getBiomeForDistance(distanceM);
        const blend = 1 - Math.exp(-2.2 * rawDt);
        _targetSky.set(currentBiome.skyHex);
        _targetTrack.set('#94a3b8').lerp(_targetAccent.set(currentBiome.accentHex), 0.14);
        _targetRail.set(currentBiome.railHex);
        _targetAccent.set(currentBiome.accentHex);
        _targetPillar.set(currentBiome.pillarHex);
        _targetKeyLight.set(currentBiome.keyLightHex);
        _targetHemiSky.set(currentBiome.hemiSkyHex);
        _targetHemiGround.set(currentBiome.hemiGroundHex);

        (scene.background as THREE.Color).lerp(_targetSky, blend);
        if (scene.fog instanceof THREE.FogExp2) {
          scene.fog.color.lerp(_targetSky, blend);
          scene.fog.density = THREE.MathUtils.lerp(scene.fog.density, 0.0082, blend);
        }
        trackMat.color.lerp(_targetTrack, blend);
        abyssMat.color.lerp(_targetSky, blend);
        railMat.color.lerp(_targetRail, blend);
        railMat.emissive.lerp(_targetRail, blend);
        pillarMat.color.lerp(_targetPillar, blend);
        pillarStripMat.color.lerp(_targetAccent, blend);
        pillarStripMat.emissive.lerp(_targetAccent, blend);
        archMat.color.lerp(_targetAccent, blend);
        archMat.emissive.lerp(_targetAccent, blend);
        keyLight.color.lerp(_targetKeyLight, blend);
        hemiLight.color.lerp(_targetHemiSky, blend);
        hemiLight.groundColor.lerp(_targetHemiGround, blend);

        // Determine active simulation delta with automatic cinematic Slow-Mo before IT Holo-Gates
        const baseSpeed =
          phase === 'playing'
            ? computeRunnerSpeed(distanceM, powerUps.jetpack > 0)
            : phase === 'idle'
              ? 10
              : 0;

        const isGateSlowMo = Boolean(
          phase === 'playing' &&
            activeGate &&
            !activeGate.resolved &&
            activeGate.z >= -48 &&
            activeGate.z < -0.5
        );
        const isBulletTime =
          isGateSlowMo ||
          Boolean(activeFirewall && activeFirewall.bulletTimeActive && !activeFirewall.resolved);

        if (isGateSlowMo && activeGate && !activeGate.slowMoTriggered) {
          activeGate.slowMoTriggered = true;
          audioEngine.playArcadeFreeze();
          emitHudSnapshot(true);
        }

        // During Holo-Gate Slow-Mo, cap forward drift to ~6.4 m/s (~7.5s calm reading & lane positioning!)
        const gateSlowScale = Math.min(0.36, 6.4 / Math.max(baseSpeed, 1));
        const targetTimeScale = isGateSlowMo ? gateSlowScale : isBulletTime ? 0.12 : 1.0;
        timeScale = THREE.MathUtils.damp(timeScale, targetTimeScale, isGateSlowMo ? 6 : 8, rawDt);

        const simDt = phase === 'playing' ? rawDt * timeScale : phase === 'idle' ? rawDt * 0.45 : 0;
        const speed = baseSpeed;
        const dz = speed * simDt;

        // Scroll PCB Track Texture & Recycle Scenery Towers / Arches / Speed-Lines
        if (dz > 0) {
          trackTex.offset.y = (trackTex.offset.y + dz * 0.068) % 1;

          for (let i = 0; i < PILLAR_COUNT; i++) {
            const t = towers[i];
            t.z += dz;
            if (t.z > 22) {
              t.z -= PILLAR_COUNT * 0.5 * 8.4;
            }
          }
          for (let i = 0; i < ARCH_COUNT; i++) {
            archZs[i] += dz;
            if (archZs[i] > 18) {
              archZs[i] -= ARCH_COUNT * 25;
            }
          }
          for (let i = 0; i < STREAK_COUNT; i++) {
            const s = streaks[i];
            s.z += dz * s.speedMult;
            if (s.z > 14) {
              s.z = -145 - Math.random() * 25;
            }
          }
        }

        // ---- ACTIVE GAMEPLAY SIMULATION STEP ----
        if (phase === 'playing') {
          distanceM += dz;
          const mult = computeTotalMultiplier(quizStreak, powerUps.double > 0);
          score += dz * 2.2 * mult;

          // Biome transition announcement
          const biomeIdx = Math.floor(distanceM / BIOME_LENGTH_M);
          if (biomeIdx > lastBiomeIdx) {
            lastBiomeIdx = biomeIdx;
            biomesReached = Math.max(biomesReached, biomeIdx + 1);
            const b = getBiomeForDistance(distanceM);
            audioEngine.playArcadePortalWarp();
            pushFeedback('biome', b.name, b.accentHex, b.subtitle, 2.8);
          }

          // Timers (real time for feedback & firewall countdown, scaled for gameplay buffs)
          if (feedbackTimer > 0) {
            feedbackTimer -= rawDt;
            if (feedbackTimer <= 0) feedbackBanner = null;
          }
          if (invulnTimer > 0) invulnTimer = Math.max(0, invulnTimer - rawDt);
          if (shakeIntensity > 0) shakeIntensity = Math.max(0, shakeIntensity - rawDt * 2.1);

          for (const id of ALL_POWERUP_IDS) {
            if (powerUps[id] > 0) {
              powerUps[id] = Math.max(0, powerUps[id] - simDt);
            }
          }

          // Bullet-Time Firewall real-time countdown
          if (activeFirewall && activeFirewall.bulletTimeActive && !activeFirewall.resolved) {
            activeFirewall.remainingSec -= rawDt;
            if (activeFirewall.remainingSec <= 0) {
              resolveFirewall('timeout');
            }
          }

          // Player horizontal lane spring damping
          const targetX = laneToWorldX(playerLane);
          playerX = THREE.MathUtils.damp(playerX, targetX, 18, rawDt);

          // Determine floor elevation beneath player (ground = 0, train roof = 3.02, ramp slope)
          let floorHeight = 0;
          for (const o of obstacles) {
            if (Math.abs(o.z) <= o.length * 0.52 + 0.65 && Math.abs(playerX - laneToWorldX(o.lane)) < 1.28) {
              if (o.kind === 'ramp') {
                const progress = THREE.MathUtils.clamp(
                  (o.length * 0.5 - o.z) / o.length,
                  0,
                  1
                );
                floorHeight = Math.max(floorHeight, progress * 3.02);
              } else if (o.kind === 'train' && playerY >= 2.25) {
                floorHeight = Math.max(floorHeight, 3.02);
              }
            }
          }

          // Vertical physics (Jetpack flight vs normal jump/gravity)
          if (powerUps.jetpack > 0) {
            playerY = THREE.MathUtils.damp(playerY, JETPACK_ALTITUDE, 6.5, rawDt);
            playerVy = 0;
            isGrounded = false;
            slideTimer = 0;

            // Spawn triple-lane golden sky bits while soaring!
            jetpackCoinAccum += dz;
            if (jetpackCoinAccum >= 3.4) {
              jetpackCoinAccum = 0;
              for (const skyLane of [-1, 0, 1] as RunnerLane[]) {
                coins.push({
                  bitValue: 1,
                  lane: skyLane,
                  x: laneToWorldX(skyLane),
                  y: JETPACK_ALTITUDE + 0.65,
                  z: -62,
                  collected: false,
                  magnetized: false,
                });
              }
            }
            if (Math.random() < 0.55) {
              spawnParticles(playerX - 0.18, playerY + 0.9, 0.45, '#F59E0B', 1, 2.2);
              spawnParticles(playerX + 0.18, playerY + 0.9, 0.45, '#38BDF8', 1, 2.2);
            }
          } else {
            playerVy -= 36 * simDt;
            playerY += playerVy * simDt;
            if (playerY <= floorHeight) {
              playerY = floorHeight;
              playerVy = 0;
              isGrounded = true;
              coyoteTimer = 0.09;
              if (jumpBufferTimer > 0) {
                jumpBufferTimer = 0;
                jump();
              }
            } else {
              isGrounded = false;
              coyoteTimer = Math.max(0, coyoteTimer - simDt);
            }
            if (jumpBufferTimer > 0) jumpBufferTimer = Math.max(0, jumpBufferTimer - rawDt);
            if (slideTimer > 0) {
              slideTimer = Math.max(0, slideTimer - simDt);
              if (isGrounded && Math.random() < 0.45) {
                spawnParticles(playerX, playerY + 0.18, 0.6, '#F59E0B', 1, 3.0);
              }
            }
          }

          // Advance wave spawning cursor & schedule seamless 3-lane IT Holo-Gates every ~185m
          nextWaveZ += dz;
          if (!activeGate && distanceM >= nextGateDistanceM) {
            spawnHoloGate();
            nextGateDistanceM += 185;
          }

          while (nextWaveZ > -145) {
            spawnNextWave();
          }

          // Update & collide Obstacles
          const playerTopY = playerY + (slideTimer > 0 ? 0.92 : 1.95);
          for (let i = obstacles.length - 1; i >= 0; i--) {
            const o = obstacles[i];
            o.z += dz + o.movingSpeed * simDt;
            o.mesh.position.z = o.z;

            if (!o.hit && powerUps.jetpack <= 0) {
              const halfLen = o.length * 0.5;
              const zHit = o.z + halfLen > -0.55 && o.z - halfLen < 0.55;
              const xHit = Math.abs(playerX - laneToWorldX(o.lane)) < 1.08;

              if (zHit && xHit) {
                if (o.kind === 'barrier') {
                  if (playerY < 1.05) {
                    o.hit = true;
                    applyDamage('RAM-Barriere gerammt!', 'RAM Barrier Impact!');
                  }
                } else if (o.kind === 'laser') {
                  // Clear underneath when sliding (playerTopY < 1.38) or jumping high above
                  if (playerTopY > 1.38 && playerY < 3.35) {
                    o.hit = true;
                    applyDamage('Laser-Scan ausgelöst!', 'Laser Scanner Tripped!');
                  }
                } else if (o.kind === 'train') {
                  // Only crash if hitting body below the roof deck
                  if (playerY < 2.25) {
                    o.hit = true;
                    applyDamage('Daten-Zug Kollision!', 'Data Train Collision!');
                  }
                }
              }
            }

            if (o.z - o.length * 0.5 > 18) {
              dynamicGroup.remove(o.mesh);
              obstacles.splice(i, 1);
            }
          }

          // Update & collect 3D 0/1 Bit Coins (with curving Bit-Magnet pull!)
          const magnetActive = powerUps.magnet > 0;
          for (let i = coins.length - 1; i >= 0; i--) {
            const c = coins[i];
            c.z += dz;
            if (!c.collected) {
              if (magnetActive && c.z > -24 && c.z < 4) {
                c.magnetized = true;
              }
              if (c.magnetized) {
                c.x = THREE.MathUtils.damp(c.x, playerX, 16, rawDt);
                c.y = THREE.MathUtils.damp(c.y, playerY + 1.15, 16, rawDt);
                c.z = THREE.MathUtils.damp(c.z, 0, 16, rawDt);
              }
              const distSq =
                (c.x - playerX) * (c.x - playerX) +
                (c.y - (playerY + 1.05)) * (c.y - (playerY + 1.05)) +
                c.z * c.z;
              if (distSq < 1.85) {
                c.collected = true;
                bitsCollected += 1;
                score += 15 * mult;
                if (nowTs - lastCoinTime > 750) coinPitchStep = 0;
                else coinPitchStep = Math.min(7, coinPitchStep + 1);
                lastCoinTime = nowTs;
                audioEngine.playArcadePop(coinPitchStep);
                spawnParticles(c.x, c.y, c.z, c.bitValue === 1 ? '#FBBF24' : '#22D3EE', 7, 5.5);
              }
            }
            if (c.collected || c.z > 14) {
              coins.splice(i, 1);
            }
          }

          // Update & collect floating Power-Up Orbs
          for (let i = orbs.length - 1; i >= 0; i--) {
            const orb = orbs[i];
            orb.z += dz;
            orb.mesh.position.z = orb.z;
            orb.mesh.position.y = 1.4 + Math.sin(elapsedSec * 4.2 + i) * 0.25;
            orb.mesh.rotation.y += rawDt * 2.8;
            if (!orb.collected) {
              const dx = laneToWorldX(orb.lane) - playerX;
              const dy = orb.mesh.position.y - (playerY + 1.1);
              if (dx * dx + dy * dy + orb.z * orb.z < 2.6) {
                orb.collected = true;
                grantPowerUp(orb.powerUp, true);
              }
            }
            if (orb.collected || orb.z > 14) {
              dynamicGroup.remove(orb.mesh);
              orbs.splice(i, 1);
            }
          }

          // Update & evaluate 3-Lane Holo-Gate
          if (activeGate) {
            activeGate.z += dz;
            holoGateRig.group.position.z = activeGate.z;

            if (!activeGate.resolved && activeGate.z >= 0) {
              activeGate.resolved = true;
              const chosenLane = playerLane;
              const laneIdx = chosenLane + 1;
              holoGateRig.curtains[laneIdx].visible = false;

              if (chosenLane === activeGate.data.correctLane) {
                quizStreak += 1;
                bestStreak = Math.max(bestStreak, quizStreak);
                solvedQuizzes += 1;
                const gateBonus = 250 * computeTotalMultiplier(quizStreak, powerUps.double > 0);
                score += gateBonus;

                audioEngine.playArcadeFanfare();
                spawnParticles(playerX, playerY + 2.0, 0, '#22D3EE', 36, 12);
                spawnParticles(playerX, playerY + 2.2, 0, '#FBBF24', 20, 10);

                const reward = pickRewardPowerUp(powerUps, false);
                grantPowerUp(reward, false);
                pushFeedback(
                  'success',
                  {
                    de: `KORREKT! +${gateBonus} · ${BIT_RUNNER_POWERUPS[reward].name.de}`,
                    en: `CORRECT! +${gateBonus} · ${BIT_RUNNER_POWERUPS[reward].name.en}`,
                  },
                  '#06B6D4',
                  activeGate.data.question.explain,
                  2.8
                );
              } else {
                spawnParticles(playerX, playerY + 1.8, 0, '#EF4444', 28, 10);
                applyDamage(
                  'Falsches IT-Holotor!',
                  'Wrong IT Holo-Gate!',
                  activeGate.data.question.explain
                );
              }
              emitHudSnapshot(true);
            }

            if (activeGate.z > 16) {
              holoGateRig.group.visible = false;
              activeGate = null;
              emitHudSnapshot(true);
            }
          }

          // Update & trigger Bullet-Time Boss Firewall
          if (activeFirewall) {
            activeFirewall.z += dz;
            bossFirewallRig.group.position.z = activeFirewall.z;
            bossFirewallRig.outerRing.rotation.z += rawDt * 1.4;
            bossFirewallRig.innerRing.rotation.z -= rawDt * 2.2;

            if (!activeFirewall.resolved && !activeFirewall.bulletTimeActive && activeFirewall.z >= -16) {
              activeFirewall.bulletTimeActive = true;
              audioEngine.playArcadeFreeze();
              audioEngine.playArcadeBossHorn();
              emitHudSnapshot(true);
            }
            if (!activeFirewall.resolved && activeFirewall.z >= -1.2) {
              resolveFirewall('timeout');
            }
          }

          hudSyncAccum += rawDt;
          emitHudSnapshot(false);
        }

        // ---- 11. ANIMATE CYBER-RUNNER-BOT + HOVERBOARD + 3D POWER-UP AURAS ----
        const laneVel = laneToWorldX(playerLane) - playerX;
        runnerRig.root.position.set(playerX, playerY, 0);

        // Hoverboard bank & hover bob
        const bob = Math.sin(elapsedSec * 9.5) * 0.06;
        runnerRig.hoverboardGroup.position.y = 0.24 + bob;
        runnerRig.hoverboardGroup.rotation.z = THREE.MathUtils.clamp(-laneVel * 0.22, -0.46, 0.46);
        runnerRig.hoverboardGroup.rotation.x =
          powerUps.jetpack > 0 ? -0.18 : !isGrounded ? THREE.MathUtils.clamp(-playerVy * 0.025, -0.35, 0.35) : 0;

        // Grounded contact shadow scales softly with altitude
        const shadowScale = THREE.MathUtils.clamp(1 - playerY * 0.14, 0.25, 1.0);
        runnerRig.contactShadow.position.y = -playerY + 0.03;
        runnerRig.contactShadow.scale.set(shadowScale, shadowScale, 1);

        // Body posture: slide crouch vs sprint/hover stance vs jetpack soar
        const isSliding = slideTimer > 0 && isGrounded && powerUps.jetpack <= 0;
        const targetBodyScaleY = isSliding ? 0.56 : 1.0;
        const targetBodyLeanX = isSliding ? -0.58 : powerUps.jetpack > 0 ? -0.42 : -0.16;
        runnerRig.bodyGroup.scale.y = THREE.MathUtils.damp(runnerRig.bodyGroup.scale.y, targetBodyScaleY, 18, rawDt);
        runnerRig.bodyGroup.rotation.x = THREE.MathUtils.damp(runnerRig.bodyGroup.rotation.x, targetBodyLeanX, 14, rawDt);
        runnerRig.bodyGroup.rotation.z = THREE.MathUtils.clamp(-laneVel * 0.18, -0.35, 0.35);

        // Articulated arms & legs rhythmic motion
        const stridePhase = elapsedSec * (phase === 'playing' ? 11.5 : 4.2);
        const swing = isGrounded && !isSliding ? Math.sin(stridePhase) * 0.32 : 0.1;
        runnerRig.leftArm.rotation.x = -0.35 + swing;
        runnerRig.rightArm.rotation.x = -0.35 - swing;
        runnerRig.leftArm.rotation.z = 0.18 + (powerUps.jetpack > 0 ? 0.45 : 0);
        runnerRig.rightArm.rotation.z = -0.18 - (powerUps.jetpack > 0 ? 0.45 : 0);
        runnerRig.leftLeg.rotation.x = isSliding ? 0.55 : -0.14 - swing * 0.45;
        runnerRig.rightLeg.rotation.x = isSliding ? -0.35 : 0.14 + swing * 0.45;

        // Jetpack flame cones scale up dramatically during flight!
        const flameScale = powerUps.jetpack > 0 ? 1.55 + Math.sin(elapsedSec * 42) * 0.35 : 0.3 + Math.sin(elapsedSec * 25) * 0.08;
        runnerRig.leftFlame.scale.set(powerUps.jetpack > 0 ? 0.95 : 0.38, flameScale, powerUps.jetpack > 0 ? 0.95 : 0.38);
        runnerRig.rightFlame.scale.set(powerUps.jetpack > 0 ? 0.95 : 0.38, flameScale, powerUps.jetpack > 0 ? 0.95 : 0.38);

        // Invulnerability blink feedback
        runnerRig.bodyGroup.visible = invulnTimer <= 0 || Math.floor(elapsedSec * 18) % 2 === 0;

        // 3D Power-Up Auras on Bot
        runnerRig.shieldDome.visible = powerUps.shield > 0;
        if (runnerRig.shieldDome.visible) {
          runnerRig.shieldDome.rotation.y += rawDt * 1.6;
          runnerRig.shieldDome.rotation.x += rawDt * 0.7;
        }
        runnerRig.magnetRingA.visible = powerUps.magnet > 0;
        runnerRig.magnetRingB.visible = powerUps.magnet > 0;
        if (powerUps.magnet > 0) {
          runnerRig.magnetRingA.rotation.x = elapsedSec * 3.4;
          runnerRig.magnetRingA.rotation.y = elapsedSec * 2.1;
          runnerRig.magnetRingB.rotation.x = -elapsedSec * 2.8;
          runnerRig.magnetRingB.rotation.z = elapsedSec * 3.1;
        }
        runnerRig.doubleHalo.visible = powerUps.double > 0;
        if (runnerRig.doubleHalo.visible) {
          runnerRig.doubleHalo.rotation.z += rawDt * 4.5;
        }

        // Dynamic under-board point light tint
        if (powerUps.jetpack > 0) runnerUnderLight.color.setHex(0xf59e0b);
        else if (powerUps.shield > 0) runnerUnderLight.color.setHex(0x10b981);
        else if (powerUps.double > 0) runnerUnderLight.color.setHex(0xe879f9);
        else runnerUnderLight.color.setHex(0x22d3ee);
        runnerUnderLight.position.set(playerX, playerY + 1.1, 0.3);

        // ---- 12. UPDATE INSTANCED MESHES (TOWERS, ARCHES, COINS, PARTICLES, SPEED LINES) ----
        for (let i = 0; i < PILLAR_COUNT; i++) {
          const t = towers[i];
          const px = t.side * t.xOffset;
          _dummy.position.set(px, t.height * 0.5 - 6.5, t.z);
          _dummy.rotation.set(0, 0, 0);
          _dummy.scale.set(t.width, t.height, t.depth);
          _dummy.updateMatrix();
          pillarInst.setMatrixAt(i, _dummy.matrix);

          _dummy.position.set(px - t.side * (t.width * 0.51), t.height * 0.5 - 6.5, t.z);
          _dummy.scale.set(1, t.height * 0.88, 1);
          _dummy.updateMatrix();
          pillarStripInst.setMatrixAt(i, _dummy.matrix);
        }
        pillarInst.instanceMatrix.needsUpdate = true;
        pillarStripInst.instanceMatrix.needsUpdate = true;

        for (let i = 0; i < ARCH_COUNT; i++) {
          _dummy.position.set(0, 0, archZs[i]);
          _dummy.rotation.set(0, 0, 0);
          _dummy.scale.set(1, 1, 1);
          _dummy.updateMatrix();
          archInst.setMatrixAt(i, _dummy.matrix);
        }
        archInst.instanceMatrix.needsUpdate = true;

        // Speed lines scale up with velocity / turbo
        const speedFactor = THREE.MathUtils.clamp((speed - 22) / 30, 0.15, 1.4);
        streakMat.opacity = isBulletTime ? 0.12 : 0.18 + speedFactor * 0.42;
        for (let i = 0; i < STREAK_COUNT; i++) {
          const s = streaks[i];
          _dummy.position.set(s.x, s.y, s.z);
          _dummy.rotation.set(0, 0, 0);
          _dummy.scale.set(1, 1, 0.65 + speedFactor * 1.45);
          _dummy.updateMatrix();
          streakInst.setMatrixAt(i, _dummy.matrix);
        }
        streakInst.instanceMatrix.needsUpdate = true;

        // 0-Bit & 1-Bit Coins
        let c0Idx = 0;
        let c1Idx = 0;
        for (let i = 0; i < coins.length; i++) {
          const c = coins[i];
          if (c.collected) continue;
          _dummy.position.set(c.x, c.y + Math.sin(elapsedSec * 5 + i * 0.6) * 0.12, c.z);
          _dummy.rotation.set(0, elapsedSec * 3.6 + i * 0.4, 0);
          _dummy.scale.set(1, 1, 1);
          _dummy.updateMatrix();
          if (c.bitValue === 0 && c0Idx < MAX_COINS_PER_BIT) {
            bit0Inst.setMatrixAt(c0Idx++, _dummy.matrix);
          } else if (c.bitValue === 1 && c1Idx < MAX_COINS_PER_BIT) {
            bit1Inst.setMatrixAt(c1Idx++, _dummy.matrix);
          }
        }
        bit0Inst.count = c0Idx;
        bit1Inst.count = c1Idx;
        bit0Inst.instanceMatrix.needsUpdate = true;
        bit1Inst.instanceMatrix.needsUpdate = true;

        // 3D Particle Bursts
        let activePCount = 0;
        for (let i = 0; i < MAX_PARTICLES; i++) {
          const p = particles[i];
          if (!p.active) continue;
          p.life -= rawDt;
          if (p.life <= 0) {
            p.active = false;
            continue;
          }
          p.vy -= 14 * rawDt;
          p.x += p.vx * rawDt;
          p.y += p.vy * rawDt;
          p.z += p.vz * rawDt + dz * 0.35;
          const ratio = p.life / p.maxLife;
          _dummy.position.set(p.x, p.y, p.z);
          _dummy.rotation.set(elapsedSec * 6 + i, elapsedSec * 4, 0);
          const sc = p.scale * ratio;
          _dummy.scale.set(sc, sc, sc);
          _dummy.updateMatrix();
          particleInst.setMatrixAt(activePCount, _dummy.matrix);
          particleInst.setColorAt(activePCount, p.color);
          activePCount++;
        }
        particleInst.count = activePCount;
        particleInst.instanceMatrix.needsUpdate = true;
        if (particleInst.instanceColor) particleInst.instanceColor.needsUpdate = true;

        // ---- 13. DYNAMIC CHASE CAMERA CHOREOGRAPHY (FOV, ROLL, SHAKE, BULLET-TIME) ----
        const targetCamX = playerX * 0.58;
        const targetCamY = isBulletTime
          ? 4.0
          : powerUps.jetpack > 0
            ? JETPACK_ALTITUDE + 4.0
            : 5.15 + playerY * 0.45;
        const targetCamZ = isBulletTime ? 7.8 : powerUps.jetpack > 0 ? 11.6 : 10.2;

        camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 8, rawDt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 7, rawDt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamZ, 6, rawDt);

        const shakeX = shakeIntensity > 0 ? (Math.random() - 0.5) * shakeIntensity : 0;
        const shakeY = shakeIntensity > 0 ? (Math.random() - 0.5) * shakeIntensity : 0;
        camera.position.x += shakeX;
        camera.position.y += shakeY;

        const targetFov = isBulletTime
          ? 54
          : powerUps.jetpack > 0
            ? 74
            : 61 + THREE.MathUtils.clamp((speed - 15) * 0.35, 0, 9);
        if (Math.abs(camera.fov - targetFov) > 0.05) {
          camera.fov = THREE.MathUtils.damp(camera.fov, targetFov, 5, rawDt);
          camera.updateProjectionMatrix();
        }

        camera.lookAt(playerX * 0.42, playerY * 0.55 + 1.85, -16);
        camera.rotation.z += THREE.MathUtils.clamp(-laneVel * 0.018, -0.06, 0.06);

        if (bloomPass) {
          const targetBloom = powerUps.jetpack > 0 || powerUps.double > 0 ? 0.28 : 0.18;
          bloomPass.strength = THREE.MathUtils.damp(bloomPass.strength, targetBloom, 5, rawDt);
        }

        // ---- 14. RENDER FRAME ----
        if (composer && !isSoftwareGl) {
          composer.render();
        } else {
          renderer.render(scene, camera);
        }

        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = window.requestAnimationFrame(tick);
        }
      };

      // Kick off loop
      emitHudSnapshot(true);
      if (isSoftwareGl) {
        frameId = window.setTimeout(tick, 16);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }

      // ---- 15. FULL WEBGL RESOURCE CLEANUP ----
      return () => {
        disposed = true;
        window.cancelAnimationFrame(frameId);
        window.clearTimeout(frameId);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('pointerup', onPointerUp);
        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
        renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
        resizeObserver.disconnect();

        scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry?.dispose();
            if (Array.isArray(obj.material)) {
              obj.material.forEach((m) => m.dispose());
            } else {
              obj.material?.dispose();
            }
          }
        });
        trackTex.dispose();
        trainTex.dispose();
        bit0Tex.dispose();
        bit1Tex.dispose();
        contactShadowTex.dispose();
        holoGateRig.signTextures.forEach((t) => t.dispose());
        envTarget.dispose();
        composer?.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    }, []);

    return (
      <div className="relative w-full h-full">
        <div
          ref={mountRef}
          className="w-full h-full select-none touch-none"
          aria-label="Bit Runner 3D WebGL Viewport"
        />
        {contextLost && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/90 text-slate-100 p-6 text-center z-30">
            <div className="space-y-2 max-w-sm">
              <p className="font-display text-lg font-bold">WebGL-Kontext wird wiederhergestellt</p>
              <p className="text-xs text-slate-400">
                Die 3D-Bühne startet in einem Moment automatisch neu.
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }
);
