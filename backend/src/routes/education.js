import { Router } from 'express';
import { db } from '../data/store.js';

export const educationRouter = Router();

educationRouter.get('/:userId', (req, res) => {
  const photos = db.photos.filter((p) => p.userId === req.params.userId);
  const latest = photos.sort((a, b) => new Date(b.capturedAt) - new Date(a.capturedAt))[0];

  if (!latest) {
    return res.json({
      tips: [
        'Take baseline photos in consistent lighting once per week.',
        'Track medications and supplements to correlate with changes.'
      ]
    });
  }

  const risk = latest.analysis?.riskLevel;
  const tips = [
    'Use the same camera distance and angle each session.',
    'Avoid wet hair when taking comparison images unless always consistent.'
  ];

  if (risk === 'high') {
    tips.unshift('Discuss current changes with a dermatologist soon.');
  } else if (risk === 'moderate') {
    tips.unshift('Increase photo frequency to monitor trend progression.');
  } else {
    tips.unshift('Current trend appears stable; stay consistent with routine.');
  }

  return res.json({ tips });
});
