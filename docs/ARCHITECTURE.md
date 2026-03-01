# Architecture & Assumptions

## High-Level

- Mobile app communicates with REST backend over HTTPS.
- Backend stores structured metadata (profiles, analyses, treatments) and encrypted image blobs.
- Analysis module is an interface layer that currently returns deterministic mock predictions.

## Scalability Path

- Stateless API design allows horizontal scale behind a load balancer.
- In production, move from in-memory sample store to PostgreSQL + object storage (S3/Firebase Storage).
- Offload heavy analysis to asynchronous workers and queue-backed jobs.

## Security/Privacy Assumptions

- Explicit consent is required before uploading health-adjacent photos.
- Images encrypted at rest.
- JWT-based authentication assumed for production (simple ID token in this prototype).
- Data minimization: only essential profile and progress fields are retained.

## UX Assumptions

- Non-technical users need guided capture instructions for consistent progress tracking.
- Recommendations must be conservative and avoid diagnostic language.

## Model Plug-in Contract

`analysisService` expects an image buffer + metadata and returns:

- `densityScore` (0-100)
- `thinningPattern`
- `riskLevel`
- `potentialType`
- `confidence`

A real model can replace internals while preserving this interface.
