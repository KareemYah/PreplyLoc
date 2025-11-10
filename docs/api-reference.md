# API Reference

## Authentication

### POST /auth/register
Create a new user.

### POST /auth/login
Authenticate a user and receive a JWT access token.

## Users

### POST /users
Create a user.

### GET /users/:id
Retrieve user profile.

## Tutors

### POST /tutors
Create tutor profile with availability.

### GET /tutors
List tutors with filters: `language`, `minRate`, `maxRate`.

### GET /tutors/:id
Get tutor details.

## Bookings

### POST /bookings
Create a booking. Supports `Idempotency-Key` header.

### PATCH /bookings/:id/status
Update booking status.

### GET /bookings/:id
Retrieve booking with relations.

## Payments

### POST /payments/confirm
Confirm payment authorization for a booking.

### POST /payments/:bookingId/refund
Trigger refund for a booking.

## Messaging

### GET /messaging/conversations/:userId
List user conversations and messages.

### POST /messaging/send
Send a chat message.

## Reviews

### POST /reviews
Submit a review for a completed booking.

## Classroom

### POST /classroom/:bookingId
Create lesson room for a booking.

### GET /classroom/:bookingId
Retrieve existing classroom.

## Notifications

### POST /notifications/email
Send transactional email via background queue.

## Admin

### GET /admin/tutors
List tutors for moderation queue.

### POST /admin/tutors/:id/approve
Approve tutor onboarding.

### POST /admin/bookings/:id/cancel
Cancel booking and initiate refund.
