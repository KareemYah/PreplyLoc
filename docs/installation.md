# Installation Guide

## Prerequisites
- Node.js 20+
- Docker & Docker Compose
- Yarn or npm

## Backend
```bash
cd backend
npm install
cp .env.example .env
npm run build
npm run start:dev
```

## Frontend Web
```bash
cd frontend-web
npm install
npm run dev
```

## Mobile App
```bash
cd mobile
npm install
npx expo start
```

## With Docker Compose
```bash
cd infra
docker-compose up --build
```
