import { Router } from 'express';
import { v4 as uuid } from 'uuid';
import { db } from '../data/store.js';

export const treatmentRouter = Router();

treatmentRouter.post('/log', (req, res) => {
  const { userId, name, dosage, frequency, reminderTime } = req.body;
  if (!userId || !name || !dosage || !frequency) {
    return res.status(400).json({ error: 'Missing treatment fields.' });
  }

  const treatment = {
    id: `tx-${uuid()}`,
    userId,
    name,
    dosage,
    frequency,
    reminderTime: reminderTime || null,
    loggedAt: new Date().toISOString()
  };

  db.treatments.push(treatment);
  return res.status(201).json(treatment);
});

treatmentRouter.get('/:userId', (req, res) => {
  const treatments = db.treatments.filter((t) => t.userId === req.params.userId);
  return res.json({ treatments });
});
