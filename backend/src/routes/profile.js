import { Router } from 'express';
import { db } from '../data/store.js';

export const profileRouter = Router();

profileRouter.post('/', (req, res) => {
  const { userId, name, age, gender, hairType, treatmentHistory, consentAccepted } = req.body;
  if (!userId || !name || !age || !gender || !hairType || consentAccepted !== true) {
    return res.status(400).json({ error: 'Missing required profile fields or consent.' });
  }

  const profile = {
    userId,
    name,
    age,
    gender,
    hairType,
    treatmentHistory: treatmentHistory || 'none',
    consentAccepted,
    createdAt: new Date().toISOString()
  };

  const idx = db.profiles.findIndex((p) => p.userId === userId);
  if (idx >= 0) db.profiles[idx] = profile;
  else db.profiles.push(profile);

  return res.status(201).json(profile);
});

profileRouter.get('/:userId', (req, res) => {
  const profile = db.profiles.find((p) => p.userId === req.params.userId);
  if (!profile) return res.status(404).json({ error: 'Profile not found' });
  return res.json(profile);
});
