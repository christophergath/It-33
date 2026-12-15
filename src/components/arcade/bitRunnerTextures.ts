import * as THREE from 'three';

/**
 * Generates a high-contrast repeating 3-lane digital PCB / data-highway deck texture.
 * Zero external assets, SRGBColorSpace, full grazing-angle anisotropy.
 */
export function createCircuitTrackTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  // Rich dark obsidian road surface so obstacles, 0/1 bits, and the runner pop clearly
  ctx.fillStyle = '#121926';
  ctx.fillRect(0, 0, 512, 1024);

  // Subtle dark brushed metallic grid
  ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
  for (let y = 0; y < 1024; y += 32) {
    ctx.fillRect(0, y, 512, 2);
  }
  for (let x = 0; x < 512; x += 32) {
    ctx.fillRect(x, 0, 1, 1024);
  }

  // Three crisp dark running lanes with subtle center guides
  const laneCenters = [85, 256, 427];
  for (const cx of laneCenters) {
    ctx.fillStyle = 'rgba(6, 10, 18, 0.45)';
    ctx.fillRect(cx - 66, 0, 132, 1024);

    // Subtle directional chevrons pointing forward
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
    ctx.lineWidth = 3;
    for (let y = 64; y < 1024; y += 160) {
      ctx.beginPath();
      ctx.moveTo(cx - 18, y + 14);
      ctx.lineTo(cx, y);
      ctx.lineTo(cx + 18, y + 14);
      ctx.stroke();
    }

    // Subtle PCB trace lines flanking each lane
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 50, 0);
    ctx.lineTo(cx - 50, 380);
    ctx.lineTo(cx - 42, 400);
    ctx.lineTo(cx - 42, 720);
    ctx.lineTo(cx - 50, 740);
    ctx.lineTo(cx - 50, 1024);
    ctx.stroke();

    // Small circuit via pads
    ctx.fillStyle = 'rgba(245, 158, 11, 0.22)';
    for (let y = 128; y < 1024; y += 256) {
      ctx.beginPath();
      ctx.arc(cx + 48, y, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Clean dashed lane divider lines (readable without glowing white)
  const dividers = [171, 341];
  for (const dx of dividers) {
    ctx.fillStyle = 'rgba(148, 163, 184, 0.42)';
    for (let y = 0; y < 1024; y += 64) {
      ctx.fillRect(dx - 2, y + 10, 4, 38);
    }
  }

  // Crisp subtle edge curbs
  ctx.fillStyle = 'rgba(148, 163, 184, 0.45)';
  ctx.fillRect(0, 0, 8, 1024);
  ctx.fillRect(504, 0, 8, 1024);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 14);
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates an armored sci-fi Data-Train / Server-Car side texture with LED racks.
 */
export function createTrainSideTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#182438';
  ctx.fillRect(0, 0, 512, 256);

  // Horizontal brushed aluminum ribs
  ctx.fillStyle = '#243550';
  for (let y = 16; y < 240; y += 28) {
    ctx.fillRect(10, y, 492, 14);
  }

  // Glowing server-rack optical band
  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0, '#0ea5e9');
  grad.addColorStop(0.5, '#38bdf8');
  grad.addColorStop(1, '#06b6d4');
  ctx.fillStyle = grad;
  ctx.fillRect(14, 114, 484, 16);

  // Status LED slots across blade bays
  for (let x = 28; x < 484; x += 38) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(x, 38, 26, 62);
    ctx.fillStyle = x % 76 === 28 ? '#38bdf8' : '#10b981';
    ctx.fillRect(x + 4, 46, 18, 6);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(x + 4, 60, 10, 5);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(x + 4, 74, 18, 4);
    ctx.fillRect(x + 4, 84, 14, 4);

    // Lower cooling vents
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(x, 146, 26, 78);
    ctx.fillStyle = '#334155';
    for (let vy = 154; vy < 218; vy += 12) {
      ctx.fillRect(x + 3, vy, 20, 4);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates an embossed metallic 0 or 1 Bit-Coin face texture.
 */
export function createBitCoinTexture(bitValue: 0 | 1, maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 124);
  if (bitValue === 1) {
    grad.addColorStop(0, '#fef08a');
    grad.addColorStop(0.55, '#f59e0b');
    grad.addColorStop(1, '#b45309');
  } else {
    grad.addColorStop(0, '#cffafe');
    grad.addColorStop(0.55, '#06b6d4');
    grad.addColorStop(1, '#0e7490');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Outer etched circuit rim
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(128, 128, 108, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(15, 23, 42, 0.45)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(128, 128, 92, 0, Math.PI * 2);
  ctx.stroke();

  // Crisp binary numeral
  ctx.fillStyle = '#090d16';
  ctx.font = '800 132px "JetBrains Mono", ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(bitValue), 130, 136);

  ctx.fillStyle = '#ffffff';
  ctx.fillText(String(bitValue), 126, 132);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Draws an ultra-crisp holographic answer sign onto an existing 2D canvas
 * so 3D Holo-Gates can update text dynamically with zero texture leaks.
 */
export function drawHoloSignCanvas(
  canvas: HTMLCanvasElement,
  answerLabel: string,
  laneTag: string,
  accentHex: string
): void {
  const ctx = canvas.getContext('2d')!;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // Deep dark semi-opaque obsidian core for high contrast at high speed
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, 'rgba(6, 14, 28, 0.94)');
  bg.addColorStop(1, 'rgba(10, 26, 48, 0.90)');
  ctx.fillStyle = bg;

  const r = 22;
  ctx.beginPath();
  ctx.roundRect(8, 8, w - 16, h - 16, r);
  ctx.fill();

  // Glowing frame border
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(10, 10, w - 20, h - 20, r);
  ctx.stroke();

  // Subtle scanlines
  ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
  for (let y = 18; y < h - 18; y += 10) {
    ctx.fillRect(16, y, w - 32, 3);
  }

  // Lane directional kicker
  ctx.fillStyle = accentHex;
  ctx.font = '700 28px "JetBrains Mono", ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(laneTag, w / 2, 54);

  // Main answer text (auto-scales cleanly for longer labels)
  const len = answerLabel.length;
  const fontSize = len <= 5 ? 88 : len <= 10 ? 64 : len <= 15 ? 48 : 38;
  ctx.fillStyle = '#f8fafc';
  ctx.font = `800 ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(answerLabel, w / 2, h / 2 + 22, w - 48);
}

/**
 * Generates a soft radial contact shadow texture so the Hoverboard and obstacles
 * sit grounded on the track rather than floating.
 */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.32)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}
