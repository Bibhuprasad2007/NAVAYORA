export type GalleryWing = 'left' | 'right';

export interface TunnelCardTransform {
  progress: number;
  wing: GalleryWing;
  lane: 'upper' | 'lower';
  x: number;
  y: number;
  z: number;
  scale: number;
  rotateY: number;
  rotateX: number;
  opacity: number;
  zIndex: number;
  pointerInteractive: boolean;
}

export interface TunnelResponsiveMetrics {
  cardWidth: number;
  cardHeight: number;
  outerReachX: number;
  innerClearX: number;
  verticalSpreadY: number;
  perspectivePx: number;
  stageHeightPx: number;
}

export function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Wraps any real number into [0, 1) cleanly, including negative offsets.
 */
export function wrapProgress(value: number): number {
  const mod = value % 1;
  return mod < 0 ? mod + 1 : mod;
}

/**
 * Returns viewport-tuned tunnel card dimensions and corridor bounds.
 */
export function getTunnelResponsiveMetrics(viewportWidth: number): TunnelResponsiveMetrics {
  if (viewportWidth < 640) {
    return {
      cardWidth: 164,
      cardHeight: 123,
      outerReachX: Math.max(98, Math.round(viewportWidth * 0.28)),
      innerClearX: 48,
      verticalSpreadY: 202,
      perspectivePx: 860,
      stageHeightPx: 680,
    };
  }

  if (viewportWidth < 1024) {
    return {
      cardWidth: 256,
      cardHeight: 192,
      outerReachX: Math.round(viewportWidth * 0.37),
      innerClearX: 118,
      verticalSpreadY: 150,
      perspectivePx: 1150,
      stageHeightPx: 720,
    };
  }

  const cappedHalf = Math.min(viewportWidth, 1680) * 0.425;
  return {
    cardWidth: 336,
    cardHeight: 252,
    outerReachX: Math.round(cappedHalf),
    innerClearX: 175,
    verticalSpreadY: 158,
    perspectivePx: 1420,
    stageHeightPx: 790,
  };
}

/**
 * Computes the deterministic 3D perspective transform for a single gallery card
 * flowing continuously inward from outer screen edges toward the central vanishing point.
 */
export function computeTunnelCardTransform(params: {
  slotIndex: number;
  slotsPerWing: number;
  wing: GalleryWing;
  elapsedCycles: number;
  metrics: TunnelResponsiveMetrics;
}): TunnelCardTransform {
  const { slotIndex, slotsPerWing, wing, elapsedCycles, metrics } = params;
  const wingPhaseOffset = wing === 'right' ? 0.5 / slotsPerWing : 0;
  const rawProgress = slotIndex / slotsPerWing + elapsedCycles + wingPhaseOffset;
  const progress = wrapProgress(rawProgress);

  const sideSign = wing === 'left' ? -1 : 1;
  const lane: 'upper' | 'lower' = slotIndex % 2 === 0 ? 'upper' : 'lower';
  const laneSign = lane === 'upper' ? -1 : 1;

  // Non-linear depth curve: cards linger slightly larger near outer edges and accelerate into vanishing distance
  const depthFactor = Math.pow(1 - progress, 1.18);

  const x =
    sideSign *
    (metrics.innerClearX + (metrics.outerReachX - metrics.innerClearX) * depthFactor);

  // Mobile separates upper/lower lanes away from the central headline; desktop converges gently toward center horizon
  const minVerticalFloor = metrics.cardWidth < 200 ? 112 : 24;
  const y =
    laneSign *
    (minVerticalFloor + (metrics.verticalSpreadY - minVerticalFloor) * Math.pow(depthFactor, 0.92));

  const z = -470 + 630 * depthFactor;
  const scale = 0.32 + 0.78 * Math.pow(depthFactor, 0.95);

  // Left cards angle slightly right toward center (+rotateY); right cards angle slightly left (-rotateY)
  const tiltMagnitude = 14 + 14 * depthFactor;
  const rotateY = wing === 'left' ? tiltMagnitude : -tiltMagnitude;
  const rotateX = -laneSign * (3 + 4.5 * depthFactor);

  // Smooth zero-opacity edges at both progress=0 and progress=1 so wraparound is completely invisible
  const fadeIn = smoothstep(0.0, 0.12, progress);
  const fadeOut = 1 - smoothstep(0.68, 0.95, progress);
  const opacity = Number((fadeIn * fadeOut).toFixed(4));

  const zIndex = Math.round(10 + depthFactor * 60);

  return {
    progress,
    wing,
    lane,
    x: Number(x.toFixed(2)),
    y: Number(y.toFixed(2)),
    z: Number(z.toFixed(2)),
    scale: Number(scale.toFixed(4)),
    rotateY: Number(rotateY.toFixed(2)),
    rotateX: Number(rotateX.toFixed(2)),
    opacity,
    zIndex,
    pointerInteractive: opacity >= 0.18,
  };
}
