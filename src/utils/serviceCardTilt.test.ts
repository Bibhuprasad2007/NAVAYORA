import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCardTilt,
  getServiceEntranceDelay,
  RESTING_TILT_STATE,
  SERVICE_PARTICLES,
} from './serviceCardTilt';

test('computeCardTilt returns centered flat tilt at midpoint and directional 3D angles at edges', () => {
  const rect = { left: 100, top: 200, width: 300, height: 400 };

  const center = computeCardTilt(250, 400, rect, 7);
  assert.equal(center.rotateX, 0);
  assert.equal(center.rotateY, 0);
  assert.equal(center.glowX, 50);
  assert.equal(center.glowY, 50);
  assert.equal(center.active, true);

  const topRight = computeCardTilt(400, 200, rect, 7);
  assert.equal(topRight.rotateX, 7);
  assert.equal(topRight.rotateY, 7);
  assert.equal(topRight.glowX, 100);
  assert.equal(topRight.glowY, 0);

  const bottomLeft = computeCardTilt(100, 600, rect, 7);
  assert.equal(bottomLeft.rotateX, -7);
  assert.equal(bottomLeft.rotateY, -7);
  assert.equal(bottomLeft.glowX, 0);
  assert.equal(bottomLeft.glowY, 100);
});

test('computeCardTilt clamps out-of-bounds coordinates and handles zero-dimension rects safely', () => {
  const rect = { left: 50, top: 50, width: 200, height: 200 };
  const clamped = computeCardTilt(999, -100, rect, 6);
  assert.equal(clamped.rotateX, 6);
  assert.equal(clamped.rotateY, 6);
  assert.equal(clamped.glowX, 100);
  assert.equal(clamped.glowY, 0);

  const zeroRect = computeCardTilt(100, 100, { left: 0, top: 0, width: 0, height: 200 });
  assert.deepEqual(zeroRect, RESTING_TILT_STATE);
});

test('getServiceEntranceDelay produces smooth staggered delays and particles stay bounded', () => {
  assert.equal(getServiceEntranceDelay(0), 0);
  assert.equal(getServiceEntranceDelay(2), 0.15);
  assert.equal(getServiceEntranceDelay(5), 0.375);

  assert.ok(SERVICE_PARTICLES.length >= 10 && SERVICE_PARTICLES.length <= 18);
  for (const p of SERVICE_PARTICLES) {
    assert.ok(p.xPercent >= 0 && p.xPercent <= 100);
    assert.ok(p.yPercent >= 0 && p.yPercent <= 100);
    assert.ok(p.opacityDark <= 0.5 && p.opacityLight <= 0.4);
  }
});
