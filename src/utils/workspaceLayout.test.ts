import test from 'node:test';
import assert from 'node:assert/strict';
import { computeWorkspaceFraming, lerpVec3 } from './workspaceLayout';

test('computeWorkspaceFraming frames portrait desktop, mobile, and landscape tablet at ~90-95% fill without clipping', () => {
  const fovDeg = 38;
  const tanHalfFov = Math.tan((fovDeg * Math.PI) / 360);

  const cases = [
    { name: 'desktop-col-5', width: 456, height: 600 },
    { name: 'mobile', width: 350, height: 340 },
    { name: 'tablet', width: 704, height: 400 },
  ];

  for (const c of cases) {
    const framing = computeWorkspaceFraming(c.width, c.height, fovDeg);
    const effectiveDepth = framing.cameraZ - 0.54;
    const visibleHalfH = effectiveDepth * tanHalfFov;
    const visibleHalfW = visibleHalfH * framing.aspect;

    const widthFill = framing.halfWidth / visibleHalfW;
    const heightFill = framing.halfHeight / visibleHalfH;
    const maxFill = Math.max(widthFill, heightFill);

    assert.ok(
      maxFill >= 0.88 && maxFill <= 0.95,
      `${c.name} maxFill ${maxFill.toFixed(3)} should be inside [0.88, 0.95]`
    );
    assert.ok(widthFill <= 0.96, `${c.name} widthFill should not clip`);
    assert.ok(heightFill <= 0.96, `${c.name} heightFill should not clip`);
  }
});

test('lerpVec3 interpolates portrait and landscape coordinates cleanly', () => {
  assert.deepEqual(lerpVec3([-1, 2, 0], [-2, 1, 0.5], 0), [-1, 2, 0]);
  assert.deepEqual(lerpVec3([-1, 2, 0], [-2, 1, 0.5], 1), [-2, 1, 0.5]);
  assert.deepEqual(lerpVec3([0, 2, 0], [2, 0, 1], 0.5), [1, 1, 0.5]);
});
