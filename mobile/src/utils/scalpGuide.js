export const captureInstructions = [
  'Use consistent lighting and distance every session.',
  'Keep hair dry and style-neutral for reliable comparison.',
  'Capture frontal, crown, and temple angles weekly.'
];

export function toPercent(value) {
  if (Number.isNaN(Number(value))) return '0%';
  return `${Number(value).toFixed(2)}%`;
}
