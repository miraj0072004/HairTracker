import { Router } from 'express';
import { db } from '../data/store.js';
import { computeDensityChangePercent } from '../services/timelineService.js';

export const timelineRouter = Router();

timelineRouter.get('/:userId', (req, res) => {
  const photos = db.photos
    .filter((p) => p.userId === req.params.userId)
    .sort((a, b) => new Date(a.capturedAt) - new Date(b.capturedAt));

  const densityDeltaPercent = computeDensityChangePercent(photos);
  return res.json({ photos, densityDeltaPercent });
});
