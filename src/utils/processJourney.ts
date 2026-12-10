export interface ProcessCardRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface ProcessTiltState {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
}

export interface ProcessStageVisualConfig {
  floatDelaySec: number;
  baseTiltY: number;
  accentLabel: string;
}

export const RESTING_PROCESS_TILT: ProcessTiltState = {
  rotateX: 0,
  rotateY: 0,
  glareX: 50,
  glareY: 20,
};

export const PROCESS_STAGE_CONFIGS: ProcessStageVisualConfig[] = [
  { floatDelaySec: 0, baseTiltY: 2.2, accentLabel: 'Discovery Scan' },
  { floatDelaySec: 0.65, baseTiltY: 0.8, accentLabel: 'Wireframe Grid' },
  { floatDelaySec: 1.3, baseTiltY: -0.8, accentLabel: 'Code Assembly' },
  { floatDelaySec: 1.95, baseTiltY: -2.2, accentLabel: 'Live Signal' },
];

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function computeProcessCardTilt(
  clientX: number,
  clientY: number,
  rect: ProcessCardRect,
  maxTiltDeg = 7,
): ProcessTiltState {
  if (rect.width <= 0 || rect.height <= 0) {
    return RESTING_PROCESS_TILT;
  }

  const ratioX = clamp((clientX - rect.left) / rect.width, 0, 1);
  const ratioY = clamp((clientY - rect.top) / rect.height, 0, 1);
  const normalizedX = ratioX * 2 - 1;
  const normalizedY = ratioY * 2 - 1;

  return {
    rotateX: Number((-normalizedY * maxTiltDeg).toFixed(2)),
    rotateY: Number((normalizedX * maxTiltDeg).toFixed(2)),
    glareX: Number((ratioX * 100).toFixed(1)),
    glareY: Number((ratioY * 100).toFixed(1)),
  };
}

export function computeScrollStageIndex(
  scrollProgress: number,
  stageCount = 4,
): number {
  if (stageCount <= 1) return 0;
  const clamped = clamp(scrollProgress, 0, 0.9999);
  return Math.min(stageCount - 1, Math.floor(clamped * stageCount));
}

export function computePathProgressPercent(
  activeStageIndex: number,
  stageCount = 4,
): number {
  if (stageCount <= 1) return 100;
  const clampedIdx = clamp(activeStageIndex, 0, stageCount - 1);
  return Number(((clampedIdx / (stageCount - 1)) * 100).toFixed(2));
}

export function getStageConnectionStatus(
  stageIndex: number,
  activeStageIndex: number,
): 'upcoming' | 'reached' | 'active' {
  if (stageIndex === activeStageIndex) return 'active';
  if (stageIndex < activeStageIndex) return 'reached';
  return 'upcoming';
}
