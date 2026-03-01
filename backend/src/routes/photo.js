import { Router } from 'express';
import multer from 'multer';
import { v4 as uuid } from 'uuid';
import { db } from '../data/store.js';
import { mockAnalyzePhoto, suggestScalpTag } from '../services/analysisService.js';
import { computeDensityChangePercent } from '../services/timelineService.js';
import { buildFeedback } from '../services/feedbackService.js';
import { saveEncryptedImage } from '../services/imageStorageService.js';

const upload = multer({ storage: multer.memoryStorage() });

export const photoRouter = Router();

photoRouter.post('/', upload.single('image'), (req, res) => {
  const { userId, capturedAt, scalpLocation, timeSinceTransplantDays = 0 } = req.body;
  if (!userId || !req.file) {
    return res.status(400).json({ error: 'userId and image are required' });
  }

  const photoId = `photo-${uuid()}`;
  const autoTag = scalpLocation || suggestScalpTag(req.file.originalname);

  const analysis = mockAnalyzePhoto(req.file.buffer, {
    scalpLocation: autoTag,
    timeSinceTransplantDays: Number(timeSinceTransplantDays)
  });

  const photo = {
    id: photoId,
    userId,
    scalpLocation: autoTag,
    capturedAt: capturedAt || new Date().toISOString(),
    imagePath: saveEncryptedImage(photoId, req.file.buffer),
    analysis
  };

  db.photos.push(photo);

  const userPhotos = db.photos.filter((p) => p.userId === userId);
  const densityDeltaPercent = computeDensityChangePercent(userPhotos);
  const feedback = buildFeedback(analysis, densityDeltaPercent, {
    timeSinceTransplantDays: Number(timeSinceTransplantDays)
  });

  return res.status(201).json({ photo, feedback, densityDeltaPercent });
});

photoRouter.get('/:userId', (req, res) => {
  const photos = db.photos
    .filter((p) => p.userId === req.params.userId)
    .sort((a, b) => new Date(a.capturedAt) - new Date(b.capturedAt));
  return res.json({ photos });
});

photoRouter.get('/timeline/:userId', (req, res) => {
  const photos = db.photos
    .filter((p) => p.userId === req.params.userId)
    .sort((a, b) => new Date(a.capturedAt) - new Date(b.capturedAt));

  const densityDeltaPercent = computeDensityChangePercent(photos);
  return res.json({ photos, densityDeltaPercent });
});
