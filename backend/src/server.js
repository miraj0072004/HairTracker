import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { authRouter } from './routes/auth.js';
import { profileRouter } from './routes/profile.js';
import { photoRouter } from './routes/photo.js';
import { treatmentRouter } from './routes/treatment.js';
import { educationRouter } from './routes/education.js';
import { timelineRouter } from './routes/timeline.js';

const app = express();
const port = process.env.PORT || 4000;
const host = process.env.HOST || '0.0.0.0';

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use((req, _res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.path}`);
  next();
});

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'hairtracker-backend' });
});

app.use('/api/auth', authRouter);
app.use('/api/profiles', profileRouter);
app.use('/api/photos', photoRouter);
app.use('/api/timeline', timelineRouter);
app.use('/api/treatments', treatmentRouter);
app.use('/api/education', educationRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(port, host, () => {
  console.log(`HairTracker backend running on http://${host}:${port}`);
});
