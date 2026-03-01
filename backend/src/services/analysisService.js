function hashBuffer(buffer) {
  let sum = 0;
  for (let i = 0; i < buffer.length; i += 1) {
    sum = (sum + buffer[i] * (i + 1)) % 9973;
  }
  return sum;
}

export function suggestScalpTag(fileName = '') {
  const lower = fileName.toLowerCase();
  if (lower.includes('front')) return 'frontal';
  if (lower.includes('crown') || lower.includes('top')) return 'crown';
  if (lower.includes('left') || lower.includes('right') || lower.includes('temple')) return 'temple';
  if (lower.includes('donor')) return 'donor';
  return 'unknown';
}

export function mockAnalyzePhoto(imageBuffer, metadata = {}) {
  const scoreSeed = hashBuffer(imageBuffer) % 31;
  const baseDensity = 55 + scoreSeed;
  const densityScore = Math.max(20, Math.min(95, baseDensity));

  let thinningPattern = 'stable';
  let riskLevel = 'low';
  let potentialType = 'no_strong_pattern';

  if (densityScore < 45) {
    thinningPattern = 'diffuse_thinning';
    riskLevel = 'high';
    potentialType = 'androgenetic_alopecia';
  } else if (densityScore < 60) {
    thinningPattern = 'mild_recession';
    riskLevel = 'moderate';
    potentialType = 'possible_androgenetic_alopecia';
  }

  if ((metadata.timeSinceTransplantDays || 0) <= 90 && (metadata.timeSinceTransplantDays || 0) > 0) {
    thinningPattern = 'post_transplant_recovery';
    potentialType = 'post_surgical_shedding_window';
  }

  const confidence = Number((0.5 + (scoreSeed % 45) / 100).toFixed(2));

  return {
    densityScore,
    thinningPattern,
    riskLevel,
    potentialType,
    confidence
  };
}
