CREATE TABLE IF NOT EXISTS hotels (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  description TEXT NOT NULL,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  price INTEGER NOT NULL,
  image TEXT NOT NULL,
  amenities TEXT[] DEFAULT '{}',
  nearby TEXT[] DEFAULT '{}'
);

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user',
  saved INTEGER[] DEFAULT '{}'
);

CREATE TABLE IF NOT EXISTS bookings (
  id TEXT PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  hotel_id INTEGER,
  hotel_title TEXT,
  room_id TEXT,
  room_name TEXT,
  name TEXT,
  email TEXT,
  phone TEXT,
  arrival TEXT,
  request TEXT,
  check_in DATE,
  check_out DATE,
  guests INTEGER,
  nights INTEGER,
  room_count INTEGER,
  room_total INTEGER,
  tax INTEGER,
  total INTEGER,
  status TEXT NOT NULL DEFAULT 'confirmed',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reviews (
  id SERIAL PRIMARY KEY,
  hotel_id INTEGER REFERENCES hotels(id) ON DELETE CASCADE,
  user_id INTEGER,
  name TEXT NOT NULL,
  rating INTEGER NOT NULL,
  comment TEXT NOT NULL,
  date DATE
);
