import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computePathProgressPercent,
  computeProcessCardTilt,
  computeScrollStageIndex,
  getStageConnectionStatus,
  PROCESS_STAGE_CONFIGS,
  RESTING_PROCESS_TILT,
} from './processJourney';

test('computeProcessCardTilt computes bounded 3D rotation and glare coordinates', () => {
  const rect = { left: 100, top: 100, width: 200, height: 300 };

  const center = computeProcessCardTilt(200, 250, rect, 7);
  assert.deepEqual(center, { rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });

  const topLeft = computeProcessCardTilt(100, 100, rect, 7);
  assert.deepEqual(topLeft, { rotateX: 7, rotateY: -7, glareX: 0, glareY: 0 });

  const zero = computeProcessCardTilt(100, 100, { left: 0, top: 0, width: 0, height: 0 });
  assert.deepEqual(zero, RESTING_PROCESS_TILT);
});

test('computeScrollStageIndex maps section scroll progress cleanly across the 4 stages', () => {
  assert.equal(computeScrollStageIndex(0, 4), 0);
  assert.equal(computeScrollStageIndex(0.24, 4), 0);
  assert.equal(computeScrollStageIndex(0.26, 4), 1);
  assert.equal(computeScrollStageIndex(0.55, 4), 2);
  assert.equal(computeScrollStageIndex(0.92, 4), 3);
  assert.equal(computeScrollStageIndex(1.2, 4), 3);
});

test('computePathProgressPercent and getStageConnectionStatus illuminate pathway up to active stage', () => {
  assert.equal(computePathProgressPercent(0, 4), 0);
  assert.equal(computePathProgressPercent(1, 4), 33.33);
  assert.equal(computePathProgressPercent(2, 4), 66.67);
  assert.equal(computePathProgressPercent(3, 4), 100);

  assert.equal(getStageConnectionStatus(0, 2), 'reached');
  assert.equal(getStageConnectionStatus(1, 2), 'reached');
  assert.equal(getStageConnectionStatus(2, 2), 'active');
  assert.equal(getStageConnectionStatus(3, 2), 'upcoming');
  assert.equal(PROCESS_STAGE_CONFIGS.length, 4);
});
