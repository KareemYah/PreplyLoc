CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  email varchar(255) UNIQUE NOT NULL,
  phone varchar(20) UNIQUE,
  passwordHash varchar(255) NOT NULL,
  role varchar(20) NOT NULL DEFAULT 'user',
  firstName varchar(100),
  lastName varchar(100),
  preferences jsonb,
  isActive boolean DEFAULT true,
  createdAt timestamptz DEFAULT now(),
  updatedAt timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS tutor_profiles (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  userId uuid UNIQUE REFERENCES users(id),
  bio text NOT NULL,
  languages varchar[] NOT NULL,
  hourlyRate numeric(8,2) NOT NULL,
  introVideoUrl text,
  specialties jsonb,
  verificationStatus varchar(20) DEFAULT 'pending',
  location geometry,
  averageRating float DEFAULT 0,
  createdAt timestamptz DEFAULT now(),
  updatedAt timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS availability_slots (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  tutorId uuid REFERENCES tutor_profiles(id) ON DELETE CASCADE,
  start timestamptz NOT NULL,
  "end" timestamptz NOT NULL,
  isRecurring boolean DEFAULT true
);

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  idempotencyKey varchar(128) UNIQUE,
  userId uuid REFERENCES users(id),
  tutorId uuid REFERENCES tutor_profiles(id),
  start timestamptz NOT NULL,
  "end" timestamptz NOT NULL,
  status varchar(20) DEFAULT 'pending',
  auditTrail jsonb,
  createdAt timestamptz DEFAULT now(),
  updatedAt timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS payments (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  bookingId uuid UNIQUE REFERENCES bookings(id),
  provider varchar(20) NOT NULL,
  status varchar(20) NOT NULL,
  metadata jsonb NOT NULL,
  createdAt timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS conversations (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  userId uuid REFERENCES users(id),
  tutorId uuid REFERENCES tutor_profiles(id),
  archived boolean DEFAULT false,
  createdAt timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversationId uuid REFERENCES conversations(id) ON DELETE CASCADE,
  senderId uuid NOT NULL,
  content text NOT NULL,
  read boolean DEFAULT false,
  createdAt timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  userId uuid REFERENCES users(id),
  tutorId uuid REFERENCES tutor_profiles(id),
  bookingId uuid REFERENCES bookings(id),
  rating int NOT NULL,
  comment text NOT NULL,
  createdAt timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS lesson_rooms (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  bookingId uuid UNIQUE,
  roomName text NOT NULL,
  accessUrl text NOT NULL,
  notes jsonb,
  createdAt timestamptz DEFAULT now()
);
