PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  userId TEXT PRIMARY KEY,
  fullName TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  passwordSalt TEXT NOT NULL,
  passwordHash TEXT NOT NULL,
  createdAt TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS bookings (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  fullName TEXT NOT NULL,
  email TEXT NOT NULL,
  topicId TEXT NOT NULL,
  topicName TEXT NOT NULL,
  subtopicName TEXT,
  examDate TEXT NOT NULL,
  examType TEXT NOT NULL,
  examiner TEXT NOT NULL,
  status TEXT NOT NULL,
  examResult TEXT,
  examScore TEXT,
  examinerNotes TEXT,
  createdAt TEXT NOT NULL,
  completedAt TEXT
);

CREATE INDEX IF NOT EXISTS idx_bookings_userId ON bookings(userId);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_examDate ON bookings(examDate);
