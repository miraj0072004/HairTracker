# HairTracker

Cross-platform mobile prototype for hair and scalp monitoring with a mock ML analysis backend.

## Monorepo Structure

- `mobile/` Expo React Native app (iOS/Android)
- `backend/` Node.js + Express REST API
- `docs/` architecture and product assumptions
- `.github/workflows/ci.yml` backend CI checks

## What This Prototype Includes

- Account/profile capture (age, gender, hair type, history)
- Consent-first onboarding and non-diagnostic disclaimers
- Photo capture/upload flow (camera or gallery)
- Automatic scalp location tagging (heuristic placeholder)
- Mock ML analysis response (density score, thinning pattern, likely type)
- Progress timeline and density change percentage
- Treatment/medication logging + reminder hooks
- Educational nudges keyed to progress phase
- Data privacy foundations (encrypted image storage placeholder)

## Quick Start

### 1) Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

API runs on `http://localhost:4000`.

### 2) Mobile

```bash
cd mobile
cp .env.example .env
npm install
npm run start
```

Use Expo to run on iOS/Android simulator or device.

### Mobile Troubleshooting

If you see `Error: The required package expo-asset cannot be found`, run:

```bash
cd mobile
rm -rf node_modules package-lock.json
npm install
npx expo install expo-asset
npm run start
```

Also make sure you run Expo commands from the `mobile/` directory (not repo root).

If Expo Go says your app uses an older SDK (for example project SDK 52 vs Expo Go SDK 54), upgrade and re-sync dependencies:

```bash
cd mobile
npm install
npx expo install expo@^54.0.0
npx expo install --fix
npx expo doctor
npm run start -c
```

## Backend Endpoints (Prototype)

- `POST /api/auth/register`
- `POST /api/profiles`
- `GET /api/profiles/:userId`
- `POST /api/photos` (multipart: `image`, plus metadata)
- `GET /api/photos/:userId`
- `GET /api/timeline/:userId`
- `POST /api/treatments/log`
- `GET /api/treatments/:userId`
- `GET /api/education/:userId`

## Tests

```bash
cd backend
npm test
```

Covers analysis and feedback logic.

## Decision Notes

- ML is intentionally abstracted behind `analysisService`, so a real model can replace `mockAnalyzePhoto` with minimal API changes.
- Images are encrypted before writing to disk (`backend/src/utils/encryption.js`) to model secure-at-rest storage.
- App messaging avoids diagnostic claims and prompts professional consultation when risk is elevated.

## Future Work

- Real image dataset + training pipeline (classification + density estimation + uncertainty)
- On-device inference path (TFLite/CoreML) with fallback cloud inference
- Role-based access, audit logs, retention policy tooling, GDPR subject-data workflows
- FHIR/HealthKit/Google Fit integration
- Community feature with moderation and abuse controls

## Regulatory / Safety Disclaimer

This prototype is for wellness tracking and educational purposes only. It does **not** provide medical diagnosis or treatment advice.
