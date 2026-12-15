import * as THREE from 'three';
import { LANE_WIDTH } from '../../engine/bitRunnerEngine';
import { drawHoloSignCanvas } from './bitRunnerTextures';

export interface CyberRunnerRig {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  hoverboardGroup: THREE.Group;
  headGroup: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftFlame: THREE.Mesh;
  rightFlame: THREE.Mesh;
  boardGlowMat: THREE.MeshStandardMaterial;
  visorMat: THREE.MeshStandardMaterial;
  shieldDome: THREE.Mesh;
  magnetRingA: THREE.Mesh;
  magnetRingB: THREE.Mesh;
  doubleHalo: THREE.Mesh;
  contactShadow: THREE.Mesh;
}

/**
 * Builds the hero composite 11-part Cyber-Runner-Bot on a magnetic Hoverboard.
 * Grounded at y = 0 (bottom-center pivot), with varied PBR metalness/roughness
 * and attached 3D Power-Up auras (Firewall Shield, Bit Magnet, Jetpack Flames, x2 Halo).
 */
export function createCyberRunnerRig(contactShadowTex: THREE.CanvasTexture): CyberRunnerRig {
  const root = new THREE.Group();

  // Shared calibrated PBR materials (crisp contrast, zero bloom washout)
  const armorMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.72,
    roughness: 0.3,
  });
  const darkCarbonMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.25,
    roughness: 0.78,
  });
  const titaniumMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.82,
    roughness: 0.32,
  });
  const visorMat = new THREE.MeshStandardMaterial({
    color: 0x06b6d4,
    emissive: 0x22d3ee,
    emissiveIntensity: 1.25,
    metalness: 0.15,
    roughness: 0.12,
  });
  const boardGlowMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 1.15,
    metalness: 0.2,
    roughness: 0.22,
  });

  // Grounded radial contact shadow (never floats)
  const contactShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 2.7),
    new THREE.MeshBasicMaterial({
      map: contactShadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.52,
    })
  );
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = 0.03;
  root.add(contactShadow);

  // ---- 1. BEVELED ANTI-GRAV HOVERBOARD ----
  const hoverboardGroup = new THREE.Group();
  hoverboardGroup.position.y = 0.24;

  const boardShape = new THREE.Shape();
  boardShape.moveTo(-0.42, -0.95);
  boardShape.lineTo(0.42, -0.95);
  boardShape.lineTo(0.52, 0.55);
  boardShape.quadraticCurveTo(0, 1.18, -0.52, 0.55);
  boardShape.closePath();

  const boardGeo = new THREE.ExtrudeGeometry(boardShape, {
    depth: 0.1,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.035,
    bevelSegments: 2,
  });
  boardGeo.rotateX(Math.PI / 2);
  boardGeo.center();

  const boardDeck = new THREE.Mesh(boardGeo, darkCarbonMat);
  boardDeck.castShadow = true;
  hoverboardGroup.add(boardDeck);

  // Metallic center spine plate on hoverboard
  const spinePlate = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 1.45), armorMat);
  spinePlate.position.y = 0.07;
  hoverboardGroup.add(spinePlate);

  // Twin neon plasma edge rails along board flanks
  const railGeo = new THREE.BoxGeometry(0.06, 0.07, 1.55);
  const leftRail = new THREE.Mesh(railGeo, boardGlowMat);
  leftRail.position.set(-0.48, 0.0, -0.05);
  const rightRail = new THREE.Mesh(railGeo, boardGlowMat);
  rightRail.position.set(0.48, 0.0, -0.05);
  hoverboardGroup.add(leftRail, rightRail);

  // Under-deck anti-grav thruster torus ring
  const underRing = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.04, 10, 24), boardGlowMat);
  underRing.rotation.x = Math.PI / 2;
  underRing.position.y = -0.08;
  hoverboardGroup.add(underRing);

  root.add(hoverboardGroup);

  // ---- 2. ARTICULATED CYBER-RUNNER-BOT BODY ----
  const bodyGroup = new THREE.Group();
  bodyGroup.position.y = 0.34;
  root.add(bodyGroup);

  // Legs (pivoted at hip for sprint/hover stance)
  const makeLeg = (xPos: number) => {
    const leg = new THREE.Group();
    leg.position.set(xPos, 0.72, 0);

    const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.42, 0.26), darkCarbonMat);
    thigh.position.y = -0.2;
    thigh.castShadow = true;
    leg.add(thigh);

    const kneePad = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.14, 0.28), armorMat);
    kneePad.position.set(0, -0.38, -0.02);
    leg.add(kneePad);

    const shin = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.38, 0.26), armorMat);
    shin.position.y = -0.54;
    shin.castShadow = true;
    leg.add(shin);

    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.14, 0.4), titaniumMat);
    boot.position.set(0, -0.7, -0.06);
    leg.add(boot);

    return leg;
  };

  const leftLeg = makeLeg(-0.2);
  const rightLeg = makeLeg(0.2);
  bodyGroup.add(leftLeg, rightLeg);

  // Pelvis / Waist core
  const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.2, 0.36), darkCarbonMat);
  pelvis.position.y = 0.78;
  bodyGroup.add(pelvis);

  // Armored Torso Chestplate
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.66, 0.44), armorMat);
  torso.position.y = 1.2;
  torso.castShadow = true;
  bodyGroup.add(torso);

  // Glowing dorsal & chest energy core bar
  const coreBar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.36, 0.48), visorMat);
  coreBar.position.y = 1.24;
  bodyGroup.add(coreBar);

  // Twin Dorsal Jetpack Thruster Pods
  const jetpackBody = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.48, 0.26), titaniumMat);
  jetpackBody.position.set(0, 1.24, 0.3);
  jetpackBody.castShadow = true;
  bodyGroup.add(jetpackBody);

  const nozzleGeo = new THREE.CylinderGeometry(0.09, 0.13, 0.24, 12);
  const leftNozzle = new THREE.Mesh(nozzleGeo, darkCarbonMat);
  leftNozzle.position.set(-0.17, 1.0, 0.34);
  const rightNozzle = new THREE.Mesh(nozzleGeo, darkCarbonMat);
  rightNozzle.position.set(0.17, 1.0, 0.34);
  bodyGroup.add(leftNozzle, rightNozzle);

  // Dynamic Jetpack Plasma Flame Cones
  const flameGeo = new THREE.ConeGeometry(0.12, 0.95, 10);
  flameGeo.rotateX(Math.PI);
  const flameMat = new THREE.MeshBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.92,
  });
  const leftFlame = new THREE.Mesh(flameGeo, flameMat);
  leftFlame.position.set(-0.17, 0.56, 0.36);
  leftFlame.scale.set(0.35, 0.25, 0.35);
  const rightFlame = new THREE.Mesh(flameGeo, flameMat);
  rightFlame.position.set(0.17, 0.56, 0.36);
  rightFlame.scale.set(0.35, 0.25, 0.35);
  bodyGroup.add(leftFlame, rightFlame);

  // Articulated Arms
  const makeArm = (xPos: number) => {
    const arm = new THREE.Group();
    arm.position.set(xPos, 1.44, 0);

    const shoulder = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.26), armorMat);
    shoulder.castShadow = true;
    arm.add(shoulder);

    const upperArm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.34, 0.2), darkCarbonMat);
    upperArm.position.y = -0.22;
    arm.add(upperArm);

    const gauntlet = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.32, 0.22), armorMat);
    gauntlet.position.set(0, -0.48, -0.04);
    arm.add(gauntlet);

    const wristGlow = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.07, 0.24), visorMat);
    wristGlow.position.set(0, -0.58, -0.04);
    arm.add(wristGlow);

    return arm;
  };

  const leftArm = makeArm(-0.52);
  const rightArm = makeArm(0.52);
  bodyGroup.add(leftArm, rightArm);

  // Helmeted Cyber Head with Wrap-Around Luminous Visor
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.72, 0);

  const helmet = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.46, 0.52), armorMat);
  helmet.castShadow = true;
  headGroup.add(helmet);

  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.53, 0.16, 0.36), visorMat);
  visor.position.set(0, 0.02, -0.11);
  headGroup.add(visor);

  const antennaGeo = new THREE.CylinderGeometry(0.018, 0.026, 0.26, 8);
  const leftAnt = new THREE.Mesh(antennaGeo, titaniumMat);
  leftAnt.position.set(-0.26, 0.24, 0.05);
  leftAnt.rotation.z = 0.22;
  const rightAnt = new THREE.Mesh(antennaGeo, titaniumMat);
  rightAnt.position.set(0.26, 0.24, 0.05);
  rightAnt.rotation.z = -0.22;
  headGroup.add(leftAnt, rightAnt);

  bodyGroup.add(headGroup);

  // ---- 3. 3D POWER-UP AURAS ATTACHED TO BOT ----
  // Firewall Shield Hex-Sphere Dome
  const shieldDome = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.42, 1),
    new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    })
  );
  shieldDome.position.y = 1.25;
  shieldDome.renderOrder = 6;
  shieldDome.visible = false;
  root.add(shieldDome);

  // Bit-Magnet Dual Orbiting Rings
  const magnetMat = new THREE.MeshBasicMaterial({
    color: 0x22d3ee,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
  });
  const magnetRingA = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.04, 8, 32), magnetMat);
  magnetRingA.position.y = 1.2;
  magnetRingA.visible = false;
  const magnetRingB = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.035, 8, 32), magnetMat);
  magnetRingB.position.y = 1.2;
  magnetRingB.visible = false;
  root.add(magnetRingA, magnetRingB);

  // x2 Score Golden Overdrive Halo
  const doubleHalo = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.055, 8, 28),
    new THREE.MeshBasicMaterial({
      color: 0xe879f9,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    })
  );
  doubleHalo.rotation.x = Math.PI / 2;
  doubleHalo.position.y = 0.35;
  doubleHalo.visible = false;
  root.add(doubleHalo);

  return {
    root,
    bodyGroup,
    hoverboardGroup,
    headGroup,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    leftFlame,
    rightFlame,
    boardGlowMat,
    visorMat,
    shieldDome,
    magnetRingA,
    magnetRingB,
    doubleHalo,
    contactShadow,
  };
}

/**
 * Low RAM-Barrier / Cyber Hurdle (Jump Over or Switch Lane).
 */
export function createBarrierMesh(): THREE.Group {
  const g = new THREE.Group();
  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.72,
    roughness: 0.34,
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    emissive: 0xea580c,
    emissiveIntensity: 1.1,
    roughness: 0.24,
    metalness: 0.2,
  });

  // Twin grounded stanchions
  const postGeo = new THREE.BoxGeometry(0.28, 1.15, 0.48);
  const leftPost = new THREE.Mesh(postGeo, baseMat);
  leftPost.position.set(-1.12, 0.575, 0);
  leftPost.castShadow = true;
  const rightPost = new THREE.Mesh(postGeo, baseMat);
  rightPost.position.set(1.12, 0.575, 0);
  rightPost.castShadow = true;
  g.add(leftPost, rightPost);

  // Main RAM-plate body
  const plate = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.72, 0.36), baseMat);
  plate.position.y = 0.68;
  plate.castShadow = true;
  g.add(plate);

  // Glowing top warning rail
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.16, 0.42), glowMat);
  topBar.position.y = 1.12;
  g.add(topBar);

  return g;
}

/**
 * High Overhead Laser-Scan Gate (Slide Under or Switch Lane).
 */
export function createLaserGateMesh(): THREE.Group {
  const g = new THREE.Group();
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.85,
    roughness: 0.25,
  });
  const laserMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xe11d48,
    emissiveIntensity: 1.35,
    roughness: 0.2,
    metalness: 0.1,
  });

  const pillarGeo = new THREE.BoxGeometry(0.26, 3.4, 0.42);
  const left = new THREE.Mesh(pillarGeo, frameMat);
  left.position.set(-1.26, 1.7, 0);
  left.castShadow = true;
  const right = new THREE.Mesh(pillarGeo, frameMat);
  right.position.set(1.26, 1.7, 0);
  right.castShadow = true;
  g.add(left, right);

  // Solid armored upper header (y = 2.45..3.4)
  const header = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.92, 0.54), frameMat);
  header.position.y = 2.94;
  header.castShadow = true;
  g.add(header);

  // Three horizontal crimson laser scan beams (y = 1.52..2.22, clear crawlspace below 1.4m!)
  const beamGeo = new THREE.CylinderGeometry(0.055, 0.055, 2.38, 8);
  beamGeo.rotateZ(Math.PI / 2);
  for (const by of [1.55, 1.9, 2.25]) {
    const beam = new THREE.Mesh(beamGeo, laserMat);
    beam.position.y = by;
    g.add(beam);
  }

  return g;
}

/**
 * Subway-Surfers-style Armored Data-Train / Server Car (Dodge or Ride on Top via Ramp).
 */
export function createDataTrainMesh(
  length: number,
  trainTex: THREE.CanvasTexture
): THREE.Group {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    map: trainTex,
    metalness: 0.65,
    roughness: 0.32,
  });
  const roofMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.78,
    roughness: 0.28,
  });
  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.2,
    roughness: 0.15,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.95,
    roughness: 0.25,
  });

  // Main server car hull (height = 2.95)
  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.52, 2.85, length), bodyMat);
  hull.position.y = 1.48;
  hull.castShadow = true;
  hull.receiveShadow = true;
  g.add(hull);

  // Illuminated rooftop walkway deck (player can land and sprint on top!)
  const roof = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.16, length - 0.4), roofMat);
  roof.position.y = 2.96;
  roof.receiveShadow = true;
  g.add(roof);

  // Glowing side roof strips
  const stripGeo = new THREE.BoxGeometry(0.08, 0.08, length - 0.6);
  const stripL = new THREE.Mesh(stripGeo, trimMat);
  stripL.position.set(-1.16, 3.04, 0);
  const stripR = new THREE.Mesh(stripGeo, trimMat);
  stripR.position.set(1.16, 3.04, 0);
  g.add(stripL, stripR);

  // Twin front headlights facing the runner (+Z face)
  const lampGeo = new THREE.BoxGeometry(0.55, 0.28, 0.14);
  const lampL = new THREE.Mesh(lampGeo, headlightMat);
  lampL.position.set(-0.72, 0.95, length / 2 + 0.04);
  const lampR = new THREE.Mesh(lampGeo, headlightMat);
  lampR.position.set(0.72, 0.95, length / 2 + 0.04);
  g.add(lampL, lampR);

  // Front windshield glass band
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.65, 0.12), trimMat);
  windshield.position.set(0, 2.15, length / 2 + 0.03);
  g.add(windshield);

  return g;
}

/**
 * Glowing Launch Ramp leading up onto a Data-Train roof.
 */
export function createLaunchRampMesh(length: number): THREE.Group {
  const g = new THREE.Group();
  const rampShape = new THREE.Shape();
  rampShape.moveTo(0, 0);
  rampShape.lineTo(length, 0);
  rampShape.lineTo(length, 2.95);
  rampShape.closePath();

  const geo = new THREE.ExtrudeGeometry(rampShape, {
    depth: 2.38,
    bevelEnabled: false,
  });
  // Rotate so low end is at +Z (facing player) and high end rises toward -Z (into train)
  geo.rotateY(Math.PI / 2);
  geo.translate(-1.19, 0, length / 2);

  const rampMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.72,
    roughness: 0.34,
  });
  const mesh = new THREE.Mesh(geo, rampMat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  g.add(mesh);

  // Glowing side chevron rails along the incline
  const railMat = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x06b6d4,
    emissiveIntensity: 2.4,
    roughness: 0.15,
  });
  const slopeLen = Math.hypot(length, 2.95);
  const slopeAngle = Math.atan2(2.95, length);
  const railGeo = new THREE.BoxGeometry(0.1, 0.1, slopeLen);
  for (const rx of [-1.14, 1.14]) {
    const rail = new THREE.Mesh(railGeo, railMat);
    rail.position.set(rx, 1.5, 0);
    rail.rotation.x = slopeAngle;
    g.add(rail);
  }

  return g;
}

export interface HoloGateRig {
  group: THREE.Group;
  signCanvases: [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement];
  signTextures: [THREE.CanvasTexture, THREE.CanvasTexture, THREE.CanvasTexture];
  curtains: [THREE.Mesh, THREE.Mesh, THREE.Mesh];
  updateSigns: (options: [string, string, string], accentHex: string) => void;
}

/**
 * Towering 3-Lane Interactive IT Holo-Gate with dynamic per-lane answer banners.
 */
export function createHoloGateRig(maxAnisotropy: number): HoloGateRig {
  const group = new THREE.Group();
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.88,
    roughness: 0.24,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.95,
    roughness: 0.22,
  });

  // 4 vertical cyber-pillars separating the 3 lanes
  const pillarXs = [-LANE_WIDTH * 1.5, -LANE_WIDTH * 0.5, LANE_WIDTH * 0.5, LANE_WIDTH * 1.5];
  const pillarGeo = new THREE.BoxGeometry(0.28, 5.2, 0.38);
  for (const px of pillarXs) {
    const p = new THREE.Mesh(pillarGeo, frameMat);
    p.position.set(px, 2.6, 0);
    group.add(p);

    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 4.9, 0.42), accentMat);
    strip.position.set(px, 2.6, 0);
    group.add(strip);
  }

  // Top spanning lintel beam
  const topBeam = new THREE.Mesh(new THREE.BoxGeometry(LANE_WIDTH * 3 + 0.6, 0.4, 0.48), frameMat);
  topBeam.position.y = 5.25;
  group.add(topBeam);

  const signCanvases: HTMLCanvasElement[] = [];
  const signTextures: THREE.CanvasTexture[] = [];
  const curtains: THREE.Mesh[] = [];
  const laneLabels = ['← LINKS', '● MITTE', 'RECHTS →'];

  for (let i = 0; i < 3; i++) {
    const laneX = (i - 1) * LANE_WIDTH;

    // Ultra-subtle holographic portal shimmer so forward track stays crystal clear
    const curtain = new THREE.Mesh(
      new THREE.PlaneGeometry(LANE_WIDTH - 0.42, 4.6),
      new THREE.MeshBasicMaterial({
        color: 0x06b6d4,
        transparent: true,
        opacity: 0.08,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    curtain.position.set(laneX, 2.4, 0);
    curtain.renderOrder = 3;
    group.add(curtain);
    curtains.push(curtain);

    // High-contrast 3D answer banner mounted cleanly at upper gate level
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 240;
    drawHoloSignCanvas(canvas, '---', laneLabels[i], '#38bdf8');
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAnisotropy;

    const signPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(LANE_WIDTH - 0.36, 1.42),
      new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
      })
    );
    signPlane.position.set(laneX, 3.85, 0.25);
    signPlane.renderOrder = 4;
    group.add(signPlane);

    signCanvases.push(canvas);
    signTextures.push(tex);
  }

  const updateSigns = (options: [string, string, string], accentHex: string) => {
    for (let i = 0; i < 3; i++) {
      drawHoloSignCanvas(signCanvases[i], options[i], laneLabels[i], accentHex);
      signTextures[i].needsUpdate = true;
      curtains[i].visible = true;
    }
  };

  return {
    group,
    signCanvases: signCanvases as [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement],
    signTextures: signTextures as [THREE.CanvasTexture, THREE.CanvasTexture, THREE.CanvasTexture],
    curtains: curtains as [THREE.Mesh, THREE.Mesh, THREE.Mesh],
    updateSigns,
  };
}

export interface BossFirewallRig {
  group: THREE.Group;
  outerRing: THREE.Mesh;
  innerRing: THREE.Mesh;
  wallMesh: THREE.Mesh;
}

/**
 * Full-width rotating Boss Firewall Barrier that triggers cinematic Bullet-Time.
 */
export function createBossFirewallRig(): BossFirewallRig {
  const group = new THREE.Group();

  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    metalness: 0.88,
    roughness: 0.24,
  });
  const crimsonMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xf43f5e,
    emissiveIntensity: 2.6,
    roughness: 0.15,
  });
  const amberMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xf59e0b,
    emissiveIntensity: 2.4,
    roughness: 0.15,
  });

  // Side armored monolith pylons
  const pylonGeo = new THREE.BoxGeometry(0.9, 6.2, 1.1);
  const leftPylon = new THREE.Mesh(pylonGeo, frameMat);
  leftPylon.position.set(-LANE_WIDTH * 1.65, 3.1, 0);
  const rightPylon = new THREE.Mesh(pylonGeo, frameMat);
  rightPylon.position.set(LANE_WIDTH * 1.65, 3.1, 0);
  group.add(leftPylon, rightPylon);

  // Translucent energy barrier wall across all 3 lanes
  const wallMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(LANE_WIDTH * 3.15, 5.6),
    new THREE.MeshBasicMaterial({
      color: 0xf43f5e,
      transparent: true,
      opacity: 0.34,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  wallMesh.position.y = 2.85;
  wallMesh.renderOrder = 3;
  group.add(wallMesh);

  // Horizontal glowing plasma lock bars
  for (const y of [0.8, 1.9, 3.0, 4.1, 5.2]) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(LANE_WIDTH * 3.1, 0.12, 0.18), crimsonMat);
    bar.position.y = y;
    group.add(bar);
  }

  // Twin counter-rotating hexagonal security rings at center
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.11, 8, 6), crimsonMat);
  outerRing.position.set(0, 2.9, 0.25);
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.09, 8, 6), amberMat);
  innerRing.position.set(0, 2.9, 0.35);
  group.add(outerRing, innerRing);

  return { group, outerRing, innerRing, wallMesh };
}
