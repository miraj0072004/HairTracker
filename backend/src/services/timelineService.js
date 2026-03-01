export function computeDensityChangePercent(photos) {
  if (!photos || photos.length < 2) return 0;

  const ordered = [...photos].sort((a, b) => new Date(a.capturedAt) - new Date(b.capturedAt));
  const first = ordered[0].analysis?.densityScore || 0;
  const last = ordered[ordered.length - 1].analysis?.densityScore || 0;

  if (first === 0) return 0;
  return Number((((last - first) / first) * 100).toFixed(2));
}
