import test from 'node:test';
import assert from 'node:assert/strict';
import { computeDensityChangePercent } from '../src/services/timelineService.js';
import { buildFeedback } from '../src/services/feedbackService.js';

test('computeDensityChangePercent calculates trend correctly', () => {
  const photos = [
    { capturedAt: '2026-01-01T00:00:00.000Z', analysis: { densityScore: 50 } },
    { capturedAt: '2026-02-01T00:00:00.000Z', analysis: { densityScore: 60 } }
  ];

  assert.equal(computeDensityChangePercent(photos), 20);
});

test('buildFeedback escalates on high risk', () => {
  const feedback = buildFeedback({ riskLevel: 'high' }, -8, {});
  assert.equal(feedback.action, 'consult_dermatologist');
});

test('buildFeedback supports positive trend', () => {
  const feedback = buildFeedback({ riskLevel: 'low' }, 7, {});
  assert.equal(feedback.action, 'continue_regimen');
});
