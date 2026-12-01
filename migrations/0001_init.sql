-- BookWithBook.com D1 Database Schema (v6.1)

CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value_json TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS drivers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  car_model TEXT NOT NULL,
  plate TEXT NOT NULL,
  languages TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  line_id TEXT NOT NULL DEFAULT '',
  wechat TEXT NOT NULL DEFAULT '',
  active INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS promo_codes (
  code TEXT PRIMARY KEY,
  discount_percent INTEGER NOT NULL,
  apply_to TEXT NOT NULL DEFAULT 'vehicle_only',
  active INTEGER NOT NULL DEFAULT 1,
  label_json TEXT NOT NULL,
  max_uses INTEGER,
  used_count INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS attractions (
  id TEXT PRIMARY KEY,
  zone TEXT NOT NULL,
  zone_th TEXT NOT NULL,
  name_json TEXT NOT NULL,
  duration INTEGER NOT NULL DEFAULT 60,
  drive_mins INTEGER NOT NULL DEFAULT 30,
  fee_thai INTEGER NOT NULL DEFAULT 0,
  fee_foreign INTEGER NOT NULL DEFAULT 0,
  ethical INTEGER NOT NULL DEFAULT 0,
  far_zone INTEGER NOT NULL DEFAULT 0,
  fact_json TEXT NOT NULL,
  photos_json TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_attractions_zone ON attractions (zone, active, sort_order);

CREATE TABLE IF NOT EXISTS reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  rating INTEGER NOT NULL DEFAULT 5,
  text TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS bookings (
  id TEXT PRIMARY KEY,
  driver_id TEXT,
  customer_name TEXT NOT NULL,
  customer_contact TEXT NOT NULL,
  travel_date TEXT NOT NULL,
  pickup_time TEXT NOT NULL,
  pickup_location TEXT NOT NULL,
  hotel_or_note TEXT NOT NULL DEFAULT '',
  pax INTEGER NOT NULL,
  trip_type TEXT NOT NULL,
  vehicle_type TEXT NOT NULL,
  ticket_type TEXT NOT NULL,
  promo_code TEXT,
  estimated_total INTEGER NOT NULL,
  itinerary_json TEXT NOT NULL,
  channel TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  FOREIGN KEY (driver_id) REFERENCES drivers(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_bookings_created ON bookings (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings (status, travel_date);

CREATE TABLE IF NOT EXISTS feedbacks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category TEXT NOT NULL,
  driver_ref TEXT NOT NULL DEFAULT '',
  details TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_feedbacks_created ON feedbacks (created_at DESC);
