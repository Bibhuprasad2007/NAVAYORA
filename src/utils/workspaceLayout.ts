export interface WorkspaceBounds {
  halfWidth: number;
  halfHeight: number;
  cameraZ: number;
  landscapeFactor: number;
  aspect: number;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function lerpVec3(
  a: readonly [number, number, number],
  b: readonly [number, number, number],
  t: number
): [number, number, number] {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

/**
 * Computes responsive 3D workspace bounds and camera Z distance so the floating
 * studio composition consistently fills ~90-95% of the visual container across
 * portrait desktop columns, mobile frames, and wide tablet screens without clipping.
 */
export function computeWorkspaceFraming(
  width: number,
  height: number,
  fovDeg = 38
): WorkspaceBounds {
  const safeW = Math.max(width, 280);
  const safeH = Math.max(height, 280);
  const aspect = safeW / safeH;

  // Interpolate smoothly from tall portrait arrangement (~0.75) to wide landscape (~1.75)
  const landscapeFactor = smoothstep(0.82, 1.58, aspect);

  // Calibrated half-extents of the outermost 3D panels + bevels + subtle float margin
  const halfWidth = lerp(1.86, 2.72, landscapeFactor);
  const halfHeight = lerp(2.26, 1.54, landscapeFactor);

  // Target ~92% occupancy of the constraining viewport dimension
  const targetFill = 0.92;
  const tanHalfFov = Math.tan((fovDeg * Math.PI) / 360);

  const minZForHeight = halfHeight / (tanHalfFov * targetFill);
  const minZForWidth = halfWidth / (tanHalfFov * Math.max(aspect, 0.52) * targetFill);

  // Add slight allowance for foreground panel z-depth (~0.56 units) and parallax tilt
  const cameraZ = Math.max(minZForHeight, minZForWidth) + 0.54;

  return {
    halfWidth,
    halfHeight,
    cameraZ,
    landscapeFactor,
    aspect,
  };
}
