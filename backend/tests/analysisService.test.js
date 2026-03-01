import test from 'node:test';
import assert from 'node:assert/strict';
import { mockAnalyzePhoto, suggestScalpTag } from '../src/services/analysisService.js';

test('suggestScalpTag infers frontal from filename', () => {
  assert.equal(suggestScalpTag('front_camera_day1.jpg'), 'frontal');
});

test('mockAnalyzePhoto returns bounded values', () => {
  const buf = Buffer.from([1, 2, 3, 4, 5, 6]);
  const result = mockAnalyzePhoto(buf);

  assert.ok(result.densityScore >= 20 && result.densityScore <= 95);
  assert.ok(result.confidence >= 0.5 && result.confidence <= 0.94);
  assert.ok(['low', 'moderate', 'high'].includes(result.riskLevel));
});

test('post-transplant context changes pattern', () => {
  const buf = Buffer.from([4, 2, 7, 1, 9]);
  const result = mockAnalyzePhoto(buf, { timeSinceTransplantDays: 45 });

  assert.equal(result.thinningPattern, 'post_transplant_recovery');
});
