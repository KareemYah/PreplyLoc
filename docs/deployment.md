# Deployment Guide

## Backend
1. Build container image: `docker build -t registry/preplyloc-backend ./backend`.
2. Push to registry and deploy on Kubernetes with environment secrets for database, Redis, JWT, payment gateways, Algolia, Daily.
3. Run migrations via `npm run typeorm migration:run` or apply SQL from `src/database/migrations`.
4. Configure horizontal pod autoscaling and secure ingress with HTTPS.

## Frontend Web
1. Build static output: `npm run build`.
2. Deploy to Vercel/Netlify or host with Docker using the provided `frontend-web/Dockerfile`.
3. Set `NEXT_PUBLIC_API_URL` to backend HTTPS URL.

## Mobile App
1. Configure Expo EAS project.
2. Update API base URL in `.env` or config plugin.
3. Run `eas build -p ios` / `eas build -p android` for store-ready binaries.

## Infrastructure
- Use Terraform to provision managed Postgres (with PostGIS), Redis, S3-compatible storage, Algolia, and Daily credentials.
- Configure CI/CD (GitHub Actions) to lint, test, build, and deploy backend/frontend/mobile artifacts on merge to main.
