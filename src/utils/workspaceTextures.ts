import * as THREE from 'three';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function finalizeTexture(canvas: HTMLCanvasElement, anisotropy: number): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

export function createGlowHaloTexture(
  innerHex: string,
  midHex: string
): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, innerHex);
    grad.addColorStop(0.42, midHex);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createSoftSheenTexture(): THREE.CanvasTexture {
  const w = 128;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const horiz = ctx.createLinearGradient(0, 0, w, 0);
    horiz.addColorStop(0, 'rgba(255, 255, 255, 0)');
    horiz.addColorStop(0.5, 'rgba(224, 242, 254, 0.95)');
    horiz.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = horiz;
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = 'destination-in';
    const vert = ctx.createLinearGradient(0, 0, 0, h);
    vert.addColorStop(0, 'rgba(255, 255, 255, 0)');
    vert.addColorStop(0.25, 'rgba(255, 255, 255, 1)');
    vert.addColorStop(0.75, 'rgba(255, 255, 255, 1)');
    vert.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = vert;
    ctx.fillRect(0, 0, w, h);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createBrowserWebsiteTexture(anisotropy: number): THREE.CanvasTexture {
  const w = 1024;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return finalizeTexture(canvas, anisotropy);

  // Rich glossy obsidian-indigo base
  ctx.fillStyle = '#0B0D1D';
  ctx.fillRect(0, 0, w, h);

  // Brighter purple, deep violet, electric blue, and cyan studio glows
  const glowLeft = ctx.createRadialGradient(210, 210, 12, 210, 210, 380);
  glowLeft.addColorStop(0, 'rgba(139, 92, 246, 0.48)');
  glowLeft.addColorStop(0.5, 'rgba(109, 40, 217, 0.22)');
  glowLeft.addColorStop(1, 'rgba(109, 40, 217, 0)');
  ctx.fillStyle = glowLeft;
  ctx.fillRect(0, 0, w, h);

  const glowRight = ctx.createRadialGradient(800, 270, 12, 800, 270, 360);
  glowRight.addColorStop(0, 'rgba(59, 130, 246, 0.45)');
  glowRight.addColorStop(0.55, 'rgba(34, 211, 238, 0.18)');
  glowRight.addColorStop(1, 'rgba(59, 130, 246, 0)');
  ctx.fillStyle = glowRight;
  ctx.fillRect(0, 0, w, h);

  // Diagonal subtle glass reflection sheen
  const sheen = ctx.createLinearGradient(0, 0, w, h);
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
  sheen.addColorStop(0.32, 'rgba(255, 255, 255, 0.015)');
  sheen.addColorStop(0.65, 'rgba(34, 211, 238, 0.03)');
  sheen.addColorStop(1, 'rgba(139, 92, 246, 0.06)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);

  // Browser Chrome Top Bar
  ctx.fillStyle = '#12162C';
  ctx.fillRect(0, 0, w, 54);
  const topBarBorder = ctx.createLinearGradient(0, 53, w, 53);
  topBarBorder.addColorStop(0, 'rgba(139, 92, 246, 0.65)');
  topBarBorder.addColorStop(0.5, 'rgba(34, 211, 238, 0.55)');
  topBarBorder.addColorStop(1, 'rgba(59, 130, 246, 0.65)');
  ctx.fillStyle = topBarBorder;
  ctx.fillRect(0, 52, w, 2);

  // Window control dots
  ['#F87171', '#FBBF24', '#34D399'].forEach((c, idx) => {
    ctx.beginPath();
    ctx.arc(28 + idx * 20, 27, 6, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  // Address bar
  drawRoundedRect(ctx, 270, 12, 484, 30, 15);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.55)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 13px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('https://navayora.studio/experience', w / 2, 31);
  ctx.textAlign = 'left';

  // Website Top Navigation inside browser preview
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 17px "Outfit", system-ui, sans-serif';
  ctx.fillText('NAVAYORA', 54, 96);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '500 13px "Plus Jakarta Sans", system-ui, sans-serif';
  ['Home', 'Work', 'Studio', 'Pricing', 'Contact'].forEach((item, idx) => {
    ctx.fillText(item, 360 + idx * 82, 96);
  });

  // Nav CTA Button
  const navBtnGrad = ctx.createLinearGradient(852, 76, 970, 106);
  navBtnGrad.addColorStop(0, '#8B5CF6');
  navBtnGrad.addColorStop(0.55, '#3B82F6');
  navBtnGrad.addColorStop(1, '#22D3EE');
  drawRoundedRect(ctx, 852, 76, 118, 30, 8);
  ctx.fillStyle = navBtnGrad;
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 12px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Start Build', 878, 95);

  // Hero Badge
  drawRoundedRect(ctx, 54, 142, 224, 28, 7);
  ctx.fillStyle = 'rgba(139, 92, 246, 0.28)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.65)';
  ctx.lineWidth = 1.3;
  ctx.stroke();
  ctx.fillStyle = '#67E8F9';
  ctx.font = '700 11px "JetBrains Mono", monospace';
  ctx.fillText('DIGITAL ARCHITECTURE', 72, 160);

  // Hero Headline
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 46px "Outfit", system-ui, sans-serif';
  ctx.fillText('Crafting Future', 54, 222);
  const titleGrad = ctx.createLinearGradient(54, 238, 430, 280);
  titleGrad.addColorStop(0, '#C4B5FD');
  titleGrad.addColorStop(0.5, '#60A5FA');
  titleGrad.addColorStop(1, '#22D3EE');
  ctx.fillStyle = titleGrad;
  ctx.fillText('Web Flagships.', 54, 274);

  // Subheadline
  ctx.fillStyle = '#CBD5E1';
  ctx.font = '400 16px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Interactive 3D experiences & high-speed interfaces', 54, 314);
  ctx.fillText('engineered for ambitious global brands.', 54, 338);

  // Hero Buttons
  const ctaGrad = ctx.createLinearGradient(54, 366, 218, 408);
  ctaGrad.addColorStop(0, '#8B5CF6');
  ctaGrad.addColorStop(0.55, '#3B82F6');
  ctaGrad.addColorStop(1, '#22D3EE');
  drawRoundedRect(ctx, 54, 366, 166, 42, 10);
  ctx.fillStyle = ctaGrad;
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 14px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Launch Project →', 76, 392);

  drawRoundedRect(ctx, 234, 366, 144, 42, 10);
  ctx.fillStyle = 'rgba(59, 130, 246, 0.14)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(139, 92, 246, 0.72)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = '#F8FAFC';
  ctx.fillText('Explore Work', 262, 392);

  // Right Hero Live Telemetry Panel inside Browser
  drawRoundedRect(ctx, 536, 142, 434, 266, 16);
  ctx.fillStyle = 'rgba(17, 22, 44, 0.94)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(59, 130, 246, 0.65)';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Horizontal chart gridlines
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
  ctx.lineWidth = 1;
  [226, 272, 318, 364].forEach((gy) => {
    ctx.beginPath();
    ctx.moveTo(564, gy);
    ctx.lineTo(942, gy);
    ctx.stroke();
  });

  // Glowing dual wave curve
  ctx.beginPath();
  ctx.moveTo(566, 342);
  ctx.bezierCurveTo(630, 326, 668, 224, 744, 250);
  ctx.bezierCurveTo(814, 274, 868, 186, 940, 194);
  const lineGrad = ctx.createLinearGradient(566, 342, 940, 194);
  lineGrad.addColorStop(0, '#8B5CF6');
  lineGrad.addColorStop(0.5, '#3B82F6');
  lineGrad.addColorStop(1, '#22D3EE');
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 4.5;
  ctx.stroke();

  ctx.lineTo(940, 380);
  ctx.lineTo(566, 380);
  ctx.closePath();
  const areaGrad = ctx.createLinearGradient(0, 190, 0, 380);
  areaGrad.addColorStop(0, 'rgba(34, 211, 238, 0.38)');
  areaGrad.addColorStop(0.55, 'rgba(59, 130, 246, 0.18)');
  areaGrad.addColorStop(1, 'rgba(139, 92, 246, 0)');
  ctx.fillStyle = areaGrad;
  ctx.fill();

  // Glowing data point dots on curve
  [
    [744, 250, '#8B5CF6'],
    [860, 204, '#3B82F6'],
    [940, 194, '#22D3EE'],
  ].forEach(([px, py, c]) => {
    ctx.beginPath();
    ctx.arc(px as number, py as number, 6, 0, Math.PI * 2);
    ctx.fillStyle = c as string;
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 15px "Outfit", system-ui, sans-serif';
  ctx.fillText('Conversion Velocity', 566, 182);
  ctx.fillStyle = '#22D3EE';
  ctx.font = '700 24px "JetBrains Mono", monospace';
  ctx.fillText('+164.8%', 838, 184);

  // Bottom 3 Luminous Feature Cards
  const cards = [
    { title: 'Design Systems', tag: '01 · UI/UX', accent: '#8B5CF6', border: 'rgba(139, 92, 246, 0.45)' },
    { title: 'Interactive 3D', tag: '02 · WEBGL', accent: '#22D3EE', border: 'rgba(34, 211, 238, 0.45)' },
    { title: 'Edge Speed', tag: '03 · CORE', accent: '#3B82F6', border: 'rgba(59, 130, 246, 0.45)' },
  ];
  cards.forEach((card, i) => {
    const cx = 54 + i * 310;
    const cy = 442;
    drawRoundedRect(ctx, cx, cy, 294, 150, 14);
    ctx.fillStyle = 'rgba(22, 26, 52, 0.94)';
    ctx.fill();
    ctx.strokeStyle = card.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    drawRoundedRect(ctx, cx + 20, cy + 20, 56, 5, 2.5);
    ctx.fillStyle = card.accent;
    ctx.fill();

    ctx.fillStyle = card.accent;
    ctx.font = '700 11px "JetBrains Mono", monospace';
    ctx.fillText(card.tag, cx + 20, cy + 52);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 19px "Outfit", system-ui, sans-serif';
    ctx.fillText(card.title, cx + 20, cy + 84);

    drawRoundedRect(ctx, cx + 20, cy + 106, 196, 8, 4);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.fill();
    drawRoundedRect(ctx, cx + 20, cy + 122, 134, 8, 4);
    ctx.fillStyle = card.border;
    ctx.fill();
  });

  return finalizeTexture(canvas, anisotropy);
}

export function createCodeEditorTexture(anisotropy: number): THREE.CanvasTexture {
  const w = 1024;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return finalizeTexture(canvas, anisotropy);

  ctx.fillStyle = '#0A0D1B';
  ctx.fillRect(0, 0, w, h);

  const glowLeft = ctx.createRadialGradient(220, 120, 10, 220, 120, 440);
  glowLeft.addColorStop(0, 'rgba(139, 92, 246, 0.34)');
  glowLeft.addColorStop(1, 'rgba(139, 92, 246, 0)');
  ctx.fillStyle = glowLeft;
  ctx.fillRect(0, 0, w, h);

  const glowCyan = ctx.createRadialGradient(840, 480, 10, 840, 480, 340);
  glowCyan.addColorStop(0, 'rgba(34, 211, 238, 0.22)');
  glowCyan.addColorStop(1, 'rgba(34, 211, 238, 0)');
  ctx.fillStyle = glowCyan;
  ctx.fillRect(0, 0, w, h);

  // Editor Tab Bar
  ctx.fillStyle = '#12162A';
  ctx.fillRect(0, 0, w, 54);
  ctx.fillStyle = 'rgba(139, 92, 246, 0.45)';
  ctx.fillRect(0, 53, w, 1.5);

  // Active Tab
  ctx.fillStyle = '#1B203D';
  ctx.fillRect(104, 0, 224, 54);
  const tabAccent = ctx.createLinearGradient(104, 0, 328, 0);
  tabAccent.addColorStop(0, '#8B5CF6');
  tabAccent.addColorStop(1, '#22D3EE');
  ctx.fillStyle = tabAccent;
  ctx.fillRect(104, 0, 224, 4);

  ['#F87171', '#FBBF24', '#34D399'].forEach((c, idx) => {
    ctx.beginPath();
    ctx.arc(28 + idx * 20, 27, 6, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  ctx.fillStyle = '#F8FAFC';
  ctx.font = '600 14px "JetBrains Mono", monospace';
  ctx.fillText('HeroExperience.tsx', 132, 32);
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('shaders.glsl', 362, 32);
  ctx.fillStyle = '#22D3EE';
  ctx.fillText('● LIVE', 918, 32);

  // Left Gutter
  ctx.fillStyle = '#0D1020';
  ctx.fillRect(0, 54, 70, h - 54);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(70, 54, 1, h - 54);

  // Highlighted active line
  ctx.fillStyle = 'rgba(139, 92, 246, 0.24)';
  ctx.fillRect(71, 314, w - 71, 38);
  ctx.fillStyle = '#22D3EE';
  ctx.fillRect(71, 314, 4, 38);

  type Token = [string, string];
  const lines: Token[][] = [
    [
      ['import ', '#C084FC'],
      ['{ StudioCanvas } ', '#F8FAFC'],
      ['from ', '#C084FC'],
      ["'@navayora/core'", '#22D3EE'],
      [';', '#94A3B8'],
    ],
    [
      ['import ', '#C084FC'],
      ['{ NeonGlass } ', '#F8FAFC'],
      ['from ', '#C084FC'],
      ["'./materials'", '#34D399'],
      [';', '#94A3B8'],
    ],
    [['// Interactive 3D flagship architecture', '#64748B']],
    [
      ['export const ', '#C084FC'],
      ['DigitalStudio ', '#60A5FA'],
      ['= () => {', '#F8FAFC'],
    ],
    [
      ['  const ', '#C084FC'],
      ['palette ', '#22D3EE'],
      ['= {', '#F8FAFC'],
      [' purple: ', '#93C5FD'],
      ["'#8B5CF6'", '#34D399'],
      [', cyan: ', '#93C5FD'],
      ["'#22D3EE'", '#22D3EE'],
      [' };', '#F8FAFC'],
    ],
    [
      ['  return ', '#C084FC'],
      ['(', '#F8FAFC'],
    ],
    [
      ['    <', '#94A3B8'],
      ['StudioCanvas ', '#60A5FA'],
      ['fov', '#A78BFA'],
      ['={', '#94A3B8'],
      ['38', '#FBBF24'],
      ['} ', '#94A3B8'],
      ['depthGlow', '#22D3EE'],
      ['>', '#94A3B8'],
    ],
    [
      ['      <', '#94A3B8'],
      ['NeonGlass ', '#60A5FA'],
      ['ior', '#22D3EE'],
      ['={', '#94A3B8'],
      ['1.54', '#FBBF24'],
      ['} ', '#94A3B8'],
      ['accent', '#22D3EE'],
      ['={', '#94A3B8'],
      ['palette.purple', '#F8FAFC'],
      ['} />', '#94A3B8'],
    ],
    [
      ['      <', '#94A3B8'],
      ['BrowserStage ', '#60A5FA'],
      ['live ', '#22D3EE'],
      ['fps', '#22D3EE'],
      ['={', '#94A3B8'],
      ['60', '#FBBF24'],
      ['} />', '#94A3B8'],
    ],
    [
      ['    </', '#94A3B8'],
      ['StudioCanvas', '#60A5FA'],
      ['>', '#94A3B8'],
    ],
    [['  );', '#F8FAFC']],
    [['};', '#F8FAFC']],
  ];

  ctx.font = '600 20px "JetBrains Mono", monospace';
  lines.forEach((tokens, idx) => {
    const y = 104 + idx * 38;
    ctx.fillStyle = idx === 6 ? '#22D3EE' : '#64748B';
    ctx.fillText(String(idx + 1).padStart(2, '0'), 22, y);

    let x = 94;
    tokens.forEach(([text, color]) => {
      ctx.fillStyle = color;
      ctx.fillText(text, x, y);
      x += ctx.measureText(text).width;
    });
  });

  // Glowing cursor
  ctx.fillStyle = '#22D3EE';
  ctx.fillRect(692, 322, 4, 24);

  // Bottom Status Bar
  ctx.fillStyle = '#151933';
  ctx.fillRect(0, h - 40, w, 40);
  const statusGrad = ctx.createLinearGradient(0, h - 40, 170, h - 40);
  statusGrad.addColorStop(0, '#6D28D9');
  statusGrad.addColorStop(1, '#3B82F6');
  ctx.fillStyle = statusGrad;
  ctx.fillRect(0, h - 40, 170, 40);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 13px "JetBrains Mono", monospace';
  ctx.fillText('TSX · READY', 28, h - 15);
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText('Ln 07, Col 48    UTF-8    Three.js WebGL2 · 60 FPS', 196, h - 15);

  return finalizeTexture(canvas, anisotropy);
}

export function createAnalyticsPanelTexture(anisotropy: number): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return finalizeTexture(canvas, anisotropy);

  ctx.fillStyle = '#0B0F22';
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createRadialGradient(380, 110, 12, 380, 110, 290);
  glow.addColorStop(0, 'rgba(34, 211, 238, 0.36)');
  glow.addColorStop(0.5, 'rgba(59, 130, 246, 0.24)');
  glow.addColorStop(1, 'rgba(59, 130, 246, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#93C5FD';
  ctx.font = '700 16px "JetBrains Mono", monospace';
  ctx.fillText('PERFORMANCE INDEX', 34, 54);

  drawRoundedRect(ctx, 374, 30, 102, 32, 16);
  ctx.fillStyle = 'rgba(34, 211, 238, 0.2)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.65)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(396, 46, 5.5, 0, Math.PI * 2);
  ctx.fillStyle = '#22D3EE';
  ctx.fill();
  ctx.fillStyle = '#67E8F9';
  ctx.font = '700 14px "JetBrains Mono", monospace';
  ctx.fillText('LIVE', 414, 51);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 72px "Outfit", system-ui, sans-serif';
  ctx.fillText('99.8', 34, 146);

  const badgeGrad = ctx.createLinearGradient(204, 100, 304, 134);
  badgeGrad.addColorStop(0, '#8B5CF6');
  badgeGrad.addColorStop(0.5, '#3B82F6');
  badgeGrad.addColorStop(1, '#22D3EE');
  drawRoundedRect(ctx, 204, 100, 100, 34, 9);
  ctx.fillStyle = badgeGrad;
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 15px "JetBrains Mono", monospace';
  ctx.fillText('+34.2%', 222, 123);

  // Subtle bar columns under spline
  const bars = [82, 118, 96, 144, 128, 168, 152, 196];
  bars.forEach((bh, i) => {
    const bx = 42 + i * 54;
    const by = 358 - bh * 0.72;
    drawRoundedRect(ctx, bx, by, 30, bh * 0.72, 6);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(139, 92, 246, 0.34)' : 'rgba(59, 130, 246, 0.36)';
    ctx.fill();
  });

  // Glowing spline curve
  ctx.beginPath();
  ctx.moveTo(40, 332);
  ctx.bezierCurveTo(120, 318, 158, 238, 236, 256);
  ctx.bezierCurveTo(312, 274, 360, 184, 474, 172);
  const strokeGrad = ctx.createLinearGradient(40, 332, 474, 172);
  strokeGrad.addColorStop(0, '#8B5CF6');
  strokeGrad.addColorStop(0.55, '#3B82F6');
  strokeGrad.addColorStop(1, '#22D3EE');
  ctx.strokeStyle = strokeGrad;
  ctx.lineWidth = 5.5;
  ctx.stroke();

  ctx.lineTo(474, 360);
  ctx.lineTo(40, 360);
  ctx.closePath();
  const fillGrad = ctx.createLinearGradient(0, 172, 0, 360);
  fillGrad.addColorStop(0, 'rgba(34, 211, 238, 0.42)');
  fillGrad.addColorStop(0.55, 'rgba(59, 130, 246, 0.16)');
  fillGrad.addColorStop(1, 'rgba(139, 92, 246, 0)');
  ctx.fillStyle = fillGrad;
  ctx.fill();

  // Bottom KPI Tiles
  [
    { label: 'LCP LOAD', value: '0.38s', color: '#22D3EE', border: 'rgba(34, 211, 238, 0.45)', x: 34 },
    { label: 'GLOBAL EDGE', value: '99.99%', color: '#A78BFA', border: 'rgba(139, 92, 246, 0.45)', x: 266 },
  ].forEach((tile) => {
    drawRoundedRect(ctx, tile.x, 384, 212, 94, 14);
    ctx.fillStyle = 'rgba(18, 24, 48, 0.92)';
    ctx.fill();
    ctx.strokeStyle = tile.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '600 13px "JetBrains Mono", monospace';
    ctx.fillText(tile.label, tile.x + 20, 418);
    ctx.fillStyle = tile.color;
    ctx.font = '700 28px "Outfit", system-ui, sans-serif';
    ctx.fillText(tile.value, tile.x + 20, 456);
  });

  return finalizeTexture(canvas, anisotropy);
}

export function createDesignWireframeTexture(anisotropy: number): THREE.CanvasTexture {
  const w = 640;
  const h = 448;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return finalizeTexture(canvas, anisotropy);

  ctx.fillStyle = '#0B0C1E';
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createRadialGradient(180, 140, 10, 180, 140, 320);
  glow.addColorStop(0, 'rgba(109, 40, 217, 0.44)');
  glow.addColorStop(0.55, 'rgba(59, 130, 246, 0.18)');
  glow.addColorStop(1, 'rgba(11, 12, 30, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Top Bar
  ctx.fillStyle = '#13162D';
  ctx.fillRect(0, 0, w, 46);
  ctx.fillStyle = 'rgba(139, 92, 246, 0.5)';
  ctx.fillRect(0, 45, w, 1.5);

  ['#F87171', '#FBBF24', '#34D399'].forEach((c, idx) => {
    ctx.beginPath();
    ctx.arc(24 + idx * 18, 23, 5, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 13px "JetBrains Mono", monospace';
  ctx.fillText('UI ARTBOARD · STUDIO GRID', 102, 28);
  ctx.fillStyle = '#22D3EE';
  ctx.fillText('1440px', 554, 28);

  // Left Layers Sidebar
  ctx.fillStyle = '#0F1226';
  ctx.fillRect(0, 46, 164, h - 46);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(164, 46, 1, h - 46);

  const layers = [
    { name: 'HeroStage', active: true, color: '#22D3EE' },
    { name: 'GlassNav', active: false, color: '#A78BFA' },
    { name: 'Orbital3D', active: false, color: '#60A5FA' },
    { name: 'GlowCards', active: false, color: '#8B5CF6' },
    { name: 'CTAButton', active: false, color: '#34D399' },
  ];
  layers.forEach((layer, i) => {
    const ly = 72 + i * 54;
    if (layer.active) {
      drawRoundedRect(ctx, 12, ly - 10, 140, 40, 8);
      ctx.fillStyle = 'rgba(139, 92, 246, 0.28)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.55)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    drawRoundedRect(ctx, 24, ly + 4, 12, 12, 3);
    ctx.fillStyle = layer.color;
    ctx.fill();
    ctx.fillStyle = layer.active ? '#FFFFFF' : '#CBD5E1';
    ctx.font = '600 13px "JetBrains Mono", monospace';
    ctx.fillText(layer.name, 46, ly + 15);
  });

  // Artboard Blueprint Grid Lines
  ctx.strokeStyle = 'rgba(139, 92, 246, 0.14)';
  ctx.lineWidth = 1;
  for (let gx = 200; gx <= 600; gx += 40) {
    ctx.beginPath();
    ctx.moveTo(gx, 66);
    ctx.lineTo(gx, 418);
    ctx.stroke();
  }
  for (let gy = 80; gy <= 400; gy += 40) {
    ctx.beginPath();
    ctx.moveTo(190, gy);
    ctx.lineTo(610, gy);
    ctx.stroke();
  }

  // Selected UI Hero Frame with Cyan Bounding Handles
  drawRoundedRect(ctx, 214, 90, 376, 178, 14);
  ctx.fillStyle = 'rgba(24, 28, 58, 0.9)';
  ctx.fill();
  ctx.strokeStyle = '#22D3EE';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Selection Corner Handles
  [
    [214, 90],
    [590, 90],
    [214, 268],
    [590, 268],
  ].forEach(([hx, hy]) => {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(hx - 5, hy - 5, 10, 10);
    ctx.strokeStyle = '#22D3EE';
    ctx.lineWidth = 2;
    ctx.strokeRect(hx - 5, hy - 5, 10, 10);
  });

  // Wireframe content inside selected frame
  const headerGrad = ctx.createLinearGradient(236, 118, 430, 142);
  headerGrad.addColorStop(0, '#8B5CF6');
  headerGrad.addColorStop(1, '#22D3EE');
  drawRoundedRect(ctx, 236, 118, 198, 22, 6);
  ctx.fillStyle = headerGrad;
  ctx.fill();

  drawRoundedRect(ctx, 236, 154, 154, 12, 5);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.fill();
  drawRoundedRect(ctx, 236, 176, 118, 12, 5);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.fill();

  drawRoundedRect(ctx, 236, 208, 106, 32, 8);
  ctx.fillStyle = '#3B82F6';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 12px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Build UI', 266, 229);

  // Right orbital wireframe graphic inside frame
  ctx.beginPath();
  ctx.arc(504, 179, 44, 0, Math.PI * 2);
  const orbGrad = ctx.createLinearGradient(460, 135, 548, 223);
  orbGrad.addColorStop(0, '#8B5CF6');
  orbGrad.addColorStop(1, '#22D3EE');
  ctx.strokeStyle = orbGrad;
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Bottom 2 UI Component Wireframe Slots
  [214, 412].forEach((bx, idx) => {
    drawRoundedRect(ctx, bx, 294, 178, 104, 12);
    ctx.fillStyle = 'rgba(18, 22, 46, 0.92)';
    ctx.fill();
    ctx.strokeStyle = idx === 0 ? 'rgba(139, 92, 246, 0.65)' : 'rgba(59, 130, 246, 0.65)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    drawRoundedRect(ctx, bx + 16, 314, 48, 6, 3);
    ctx.fillStyle = idx === 0 ? '#8B5CF6' : '#22D3EE';
    ctx.fill();

    drawRoundedRect(ctx, bx + 16, 336, 136, 12, 4);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.fill();
    drawRoundedRect(ctx, bx + 16, 360, 96, 12, 4);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.fill();
  });

  return finalizeTexture(canvas, anisotropy);
}

export function createComponentCardTexture(anisotropy: number): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return finalizeTexture(canvas, anisotropy);

  ctx.fillStyle = '#0B0D1F';
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createRadialGradient(140, 380, 12, 140, 380, 300);
  glow.addColorStop(0, 'rgba(139, 92, 246, 0.36)');
  glow.addColorStop(0.55, 'rgba(59, 130, 246, 0.18)');
  glow.addColorStop(1, 'rgba(139, 92, 246, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#22D3EE';
  ctx.font = '700 15px "JetBrains Mono", monospace';
  ctx.fillText('UI DESIGN SYSTEM', 36, 54);

  // Bright Color Token Swatches
  const tokens = ['#8B5CF6', '#3B82F6', '#22D3EE', '#6D28D9'];
  tokens.forEach((hex, idx) => {
    const sx = 36 + idx * 112;
    drawRoundedRect(ctx, sx, 82, 96, 78, 14);
    ctx.fillStyle = hex;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.fillStyle = '#E2E8F0';
    ctx.font = '600 13px "JetBrains Mono", monospace';
    ctx.fillText(hex, sx + 12, 184);
  });

  // Interactive Component Row
  drawRoundedRect(ctx, 36, 214, 440, 114, 18);
  ctx.fillStyle = 'rgba(20, 24, 48, 0.92)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(139, 92, 246, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Switch ON
  drawRoundedRect(ctx, 60, 250, 84, 42, 21);
  ctx.fillStyle = '#22D3EE';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(122, 271, 15, 0, Math.PI * 2);
  ctx.fillStyle = '#0B0D1F';
  ctx.fill();

  // Gradient CTA button
  const btnGrad = ctx.createLinearGradient(170, 244, 452, 298);
  btnGrad.addColorStop(0, '#6D28D9');
  btnGrad.addColorStop(0.5, '#8B5CF6');
  btnGrad.addColorStop(1, '#3B82F6');
  drawRoundedRect(ctx, 170, 244, 282, 54, 14);
  ctx.fillStyle = btnGrad;
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 20px "Outfit", system-ui, sans-serif';
  ctx.fillText('Deploy Experience →', 212, 278);

  // Typography / Grid Specimen Card
  drawRoundedRect(ctx, 36, 354, 440, 122, 18);
  ctx.fillStyle = 'rgba(18, 24, 48, 0.92)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.45)';
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 46px "Outfit", system-ui, sans-serif';
  ctx.fillText('Aa', 62, 426);
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 16px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Outfit Display · 12-Col Grid', 146, 404);
  ctx.fillStyle = '#22D3EE';
  ctx.font = '600 14px "JetBrains Mono", monospace';
  ctx.fillText('gap: 24px · glow: active', 146, 434);

  return finalizeTexture(canvas, anisotropy);
}

export function createMobilePreviewTexture(anisotropy: number): THREE.CanvasTexture {
  const w = 256;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return finalizeTexture(canvas, anisotropy);

  ctx.fillStyle = '#090C1C';
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createRadialGradient(128, 140, 10, 128, 140, 190);
  glow.addColorStop(0, 'rgba(34, 211, 238, 0.42)');
  glow.addColorStop(0.5, 'rgba(59, 130, 246, 0.25)');
  glow.addColorStop(1, 'rgba(59, 130, 246, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Dynamic Island
  drawRoundedRect(ctx, 82, 16, 92, 20, 10);
  ctx.fillStyle = '#181E38';
  ctx.fill();
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.55)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 16px "Outfit", system-ui, sans-serif';
  ctx.fillText('NAVAYORA', 24, 70);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 26px "Outfit", system-ui, sans-serif';
  ctx.fillText('Digital', 24, 122);
  ctx.fillStyle = '#22D3EE';
  ctx.fillText('Studios.', 24, 152);

  // Mini Card 1
  drawRoundedRect(ctx, 20, 180, 216, 120, 14);
  ctx.fillStyle = 'rgba(139, 92, 246, 0.26)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(139, 92, 246, 0.72)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 15px "Outfit", system-ui, sans-serif';
  ctx.fillText('Web App UI', 36, 214);
  drawRoundedRect(ctx, 36, 234, 166, 9, 4.5);
  ctx.fillStyle = 'rgba(255,255,255,0.3)';
  ctx.fill();
  drawRoundedRect(ctx, 36, 256, 124, 9, 4.5);
  ctx.fillStyle = 'rgba(34, 211, 238, 0.55)';
  ctx.fill();

  // Mini Card 2
  drawRoundedRect(ctx, 20, 318, 216, 110, 14);
  ctx.fillStyle = 'rgba(22, 28, 56, 0.92)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.65)';
  ctx.stroke();
  ctx.fillStyle = '#22D3EE';
  ctx.font = '700 24px "JetBrains Mono", monospace';
  ctx.fillText('60 FPS', 36, 366);
  ctx.fillStyle = '#CBD5E1';
  ctx.font = '500 12px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Responsive 3D Engine', 36, 396);

  drawRoundedRect(ctx, 66, 466, 124, 10, 5);
  const barGrad = ctx.createLinearGradient(66, 466, 190, 466);
  barGrad.addColorStop(0, '#8B5CF6');
  barGrad.addColorStop(0.5, '#3B82F6');
  barGrad.addColorStop(1, '#22D3EE');
  ctx.fillStyle = barGrad;
  ctx.fill();

  return finalizeTexture(canvas, anisotropy);
}

export function createCodeBadgeTexture(anisotropy: number): THREE.CanvasTexture {
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return finalizeTexture(canvas, anisotropy);

  ctx.fillStyle = '#0D1022';
  ctx.fillRect(0, 0, w, h);

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, 'rgba(109, 40, 217, 0.44)');
  grad.addColorStop(0.5, 'rgba(59, 130, 246, 0.34)');
  grad.addColorStop(1, 'rgba(34, 211, 238, 0.3)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Header Badge
  drawRoundedRect(ctx, 28, 26, 152, 34, 17);
  ctx.fillStyle = 'rgba(34, 211, 238, 0.18)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.65)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#67E8F9';
  ctx.font = '700 14px "JetBrains Mono", monospace';
  ctx.fillText('● BUILD PASS', 46, 48);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 48px "JetBrains Mono", monospace';
  ctx.fillText('< />', 28, 128);

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '700 26px "Outfit", system-ui, sans-serif';
  ctx.fillText('React · WebGL', 176, 114);
  ctx.fillStyle = '#93C5FD';
  ctx.font = '600 16px "JetBrains Mono", monospace';
  ctx.fillText('Bundle: 99.8 Lighthouse', 176, 144);

  // Progress bar
  drawRoundedRect(ctx, 28, 188, 456, 18, 9);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.fill();

  const barGrad = ctx.createLinearGradient(28, 188, 430, 188);
  barGrad.addColorStop(0, '#8B5CF6');
  barGrad.addColorStop(0.55, '#3B82F6');
  barGrad.addColorStop(1, '#22D3EE');
  drawRoundedRect(ctx, 28, 188, 412, 18, 9);
  ctx.fillStyle = barGrad;
  ctx.fill();

  return finalizeTexture(canvas, anisotropy);
}
