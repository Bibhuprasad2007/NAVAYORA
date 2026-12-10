export interface CardRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface CardTiltState {
  rotateX: number;
  rotateY: number;
  glowX: number;
  glowY: number;
  active: boolean;
}

export interface ServiceParticle {
  id: string;
  positionClass: string;
  xPercent: number;
  yPercent: number;
  durationSec: number;
  delaySec: number;
  tone: 'purple' | 'blue';
  opacityDark: number;
  opacityLight: number;
}

export const RESTING_TILT_STATE: CardTiltState = {
  rotateX: 0,
  rotateY: 0,
  glowX: 50,
  glowY: 20,
  active: false,
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function computeCardTilt(
  clientX: number,
  clientY: number,
  rect: CardRect,
  maxTiltDeg = 6.5,
): CardTiltState {
  if (rect.width <= 0 || rect.height <= 0) {
    return RESTING_TILT_STATE;
  }

  const ratioX = clamp((clientX - rect.left) / rect.width, 0, 1);
  const ratioY = clamp((clientY - rect.top) / rect.height, 0, 1);

  const normalizedX = ratioX * 2 - 1;
  const normalizedY = ratioY * 2 - 1;

  return {
    rotateX: Number((-normalizedY * maxTiltDeg).toFixed(2)),
    rotateY: Number((normalizedX * maxTiltDeg).toFixed(2)),
    glowX: Number((ratioX * 100).toFixed(1)),
    glowY: Number((ratioY * 100).toFixed(1)),
    active: true,
  };
}

export function getServiceEntranceDelay(index: number, stepSec = 0.075): number {
  return Number((Math.max(0, index) * stepSec).toFixed(3));
}

export const SERVICE_PARTICLES: ServiceParticle[] = [
  { id: 'p1', positionClass: 'left-[8%] top-[18%] h-[3px] w-[3px]', xPercent: 8, yPercent: 18, durationSec: 11, delaySec: 0, tone: 'purple', opacityDark: 0.42, opacityLight: 0.28 },
  { id: 'p2', positionClass: 'left-[16%] top-[72%] h-[2.5px] w-[2.5px]', xPercent: 16, yPercent: 72, durationSec: 14, delaySec: 1.4, tone: 'blue', opacityDark: 0.36, opacityLight: 0.24 },
  { id: 'p3', positionClass: 'left-[24%] top-[34%] h-[2px] w-[2px]', xPercent: 24, yPercent: 34, durationSec: 12.5, delaySec: 2.1, tone: 'purple', opacityDark: 0.32, opacityLight: 0.22 },
  { id: 'p4', positionClass: 'left-[33%] top-[84%] h-[3.5px] w-[3.5px]', xPercent: 33, yPercent: 84, durationSec: 15, delaySec: 0.8, tone: 'blue', opacityDark: 0.38, opacityLight: 0.26 },
  { id: 'p5', positionClass: 'left-[42%] top-[14%] h-[2.5px] w-[2.5px]', xPercent: 42, yPercent: 14, durationSec: 13, delaySec: 3.2, tone: 'blue', opacityDark: 0.4, opacityLight: 0.25 },
  { id: 'p6', positionClass: 'left-[51%] top-[54%] h-[2px] w-[2px]', xPercent: 51, yPercent: 54, durationSec: 10.5, delaySec: 1.1, tone: 'purple', opacityDark: 0.3, opacityLight: 0.2 },
  { id: 'p7', positionClass: 'left-[60%] top-[26%] h-[3px] w-[3px]', xPercent: 60, yPercent: 26, durationSec: 13.5, delaySec: 2.7, tone: 'purple', opacityDark: 0.42, opacityLight: 0.26 },
  { id: 'p8', positionClass: 'left-[68%] top-[79%] h-[2.5px] w-[2.5px]', xPercent: 68, yPercent: 79, durationSec: 12, delaySec: 0.5, tone: 'blue', opacityDark: 0.36, opacityLight: 0.24 },
  { id: 'p9', positionClass: 'left-[76%] top-[42%] h-[3px] w-[3px]', xPercent: 76, yPercent: 42, durationSec: 14.5, delaySec: 1.9, tone: 'blue', opacityDark: 0.4, opacityLight: 0.25 },
  { id: 'p10', positionClass: 'left-[84%] top-[16%] h-[2px] w-[2px]', xPercent: 84, yPercent: 16, durationSec: 11.5, delaySec: 2.8, tone: 'purple', opacityDark: 0.34, opacityLight: 0.22 },
  { id: 'p11', positionClass: 'left-[90%] top-[64%] h-[3.5px] w-[3.5px]', xPercent: 90, yPercent: 64, durationSec: 15.5, delaySec: 0.9, tone: 'purple', opacityDark: 0.38, opacityLight: 0.26 },
  { id: 'p12', positionClass: 'left-[95%] top-[32%] h-[2.5px] w-[2.5px]', xPercent: 95, yPercent: 32, durationSec: 12.8, delaySec: 3.6, tone: 'blue', opacityDark: 0.35, opacityLight: 0.22 },
];
