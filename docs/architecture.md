# System Architecture

- **Backend (NestJS + TypeORM)**: Modular services for auth, users, tutors, search, bookings, payments, messaging, reviews, notifications, admin, and classroom management. PostgreSQL/PostGIS for relational data, Redis for queues/cache, Algolia for search indexing, Daily.co integration stub for classrooms.
- **Frontend Web (Next.js App Router)**: Multi-lingual interface with i18next, Tailwind UI, responsive design covering landing, tutor discovery, booking, payments, dashboards, messaging, and classroom views.
- **Mobile (React Native + Expo Router)**: Mobile companion with navigation to browse tutors, book lessons, and message tutors.
- **Infra (Docker Compose)**: Local orchestration of Postgres, Redis, backend, and frontend containers.
- **Async Processing**: BullMQ queues (conceptual) handle notifications, search indexing, payment webhooks, and payout workflows.
- **Security**: JWT authentication, role-based modules, idempotent booking/payment endpoints, audit trails.
