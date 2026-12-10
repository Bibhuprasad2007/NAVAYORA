import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeTunnelCardTransform,
  getTunnelResponsiveMetrics,
  wrapProgress,
} from './gallery3d';

test('wrapProgress normalizes positive, negative, and boundary progress values into [0, 1)', () => {
  assert.equal(wrapProgress(0), 0);
  assert.equal(wrapProgress(1), 0);
  assert.ok(Math.abs(wrapProgress(1.25) - 0.25) < 1e-9);
  assert.ok(Math.abs(wrapProgress(-0.2) - 0.8) < 1e-9);
});

test('computeTunnelCardTransform fades smoothly at both boundaries to guarantee seamless wrap', () => {
  const metrics = getTunnelResponsiveMetrics(1440);

  const entry = computeTunnelCardTransform({
    slotIndex: 0,
    slotsPerWing: 5,
    wing: 'left',
    elapsedCycles: 0,
    metrics,
  });
  const exit = computeTunnelCardTransform({
    slotIndex: 0,
    slotsPerWing: 5,
    wing: 'left',
    elapsedCycles: 0.99,
    metrics,
  });
  const mid = computeTunnelCardTransform({
    slotIndex: 0,
    slotsPerWing: 5,
    wing: 'left',
    elapsedCycles: 0.35,
    metrics,
  });

  assert.equal(entry.opacity, 0);
  assert.equal(exit.opacity, 0);
  assert.equal(mid.opacity, 1);
  assert.equal(mid.pointerInteractive, true);
});

test('cards scale down, recede in Z, and move inward as progress advances from outer edge to center', () => {
  const metrics = getTunnelResponsiveMetrics(1440);

  const outerLeft = computeTunnelCardTransform({
    slotIndex: 0,
    slotsPerWing: 5,
    wing: 'left',
    elapsedCycles: 0.15,
    metrics,
  });
  const innerLeft = computeTunnelCardTransform({
    slotIndex: 0,
    slotsPerWing: 5,
    wing: 'left',
    elapsedCycles: 0.65,
    metrics,
  });

  // Left wing moves toward 0 (less negative X)
  assert.ok(outerLeft.x < innerLeft.x);
  assert.ok(outerLeft.x < 0 && innerLeft.x < 0);
  // Outer card is larger and closer (+Z) with higher zIndex than inner card
  assert.ok(outerLeft.scale > innerLeft.scale);
  assert.ok(outerLeft.z > innerLeft.z);
  assert.ok(outerLeft.zIndex > innerLeft.zIndex);
  // Left wing tilts inward (+rotateY), right wing tilts symmetrically (-rotateY)
  assert.ok(outerLeft.rotateY > 0);

  const outerRight = computeTunnelCardTransform({
    slotIndex: 0,
    slotsPerWing: 5,
    wing: 'right',
    elapsedCycles: 0.05,
    metrics,
  });
  assert.ok(outerRight.x > 0);
  assert.ok(outerRight.rotateY < 0);
});

test('mobile metrics reserve vertical clearance above and below the centered heading', () => {
  const mobile = getTunnelResponsiveMetrics(390);
  const sampleUpper = computeTunnelCardTransform({
    slotIndex: 0,
    slotsPerWing: 5,
    wing: 'left',
    elapsedCycles: 0.4,
    metrics: mobile,
  });
  const sampleLower = computeTunnelCardTransform({
    slotIndex: 1,
    slotsPerWing: 5,
    wing: 'left',
    elapsedCycles: 0.4,
    metrics: mobile,
  });

  assert.ok(Math.abs(sampleUpper.y) >= 112);
  assert.ok(Math.abs(sampleLower.y) >= 112);
  assert.ok(sampleUpper.y < 0 && sampleLower.y > 0);
});
