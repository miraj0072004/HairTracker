import { Router } from 'express';
import { v4 as uuid } from 'uuid';
import { db } from '../data/store.js';

export const authRouter = Router();

authRouter.post('/register', (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'email is required' });

  const existing = db.users.find((u) => u.email === email);
  if (existing) return res.json({ userId: existing.id, token: existing.id });

  const user = {
    id: `user-${uuid()}`,
    email,
    createdAt: new Date().toISOString()
  };
  db.users.push(user);

  return res.status(201).json({ userId: user.id, token: user.id });
});
