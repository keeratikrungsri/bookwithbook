-- Marketing lead & attribution fields on bookings (v6.2)
ALTER TABLE bookings ADD COLUMN customer_email TEXT NOT NULL DEFAULT '';
ALTER TABLE bookings ADD COLUMN traveler_group TEXT NOT NULL DEFAULT '';
ALTER TABLE bookings ADD COLUMN airport_transfer INTEGER NOT NULL DEFAULT 0;
ALTER TABLE bookings ADD COLUMN marketing_consent INTEGER NOT NULL DEFAULT 0;
ALTER TABLE bookings ADD COLUMN lang TEXT NOT NULL DEFAULT 'th';
ALTER TABLE bookings ADD COLUMN country TEXT NOT NULL DEFAULT '';
ALTER TABLE bookings ADD COLUMN booking_mode TEXT NOT NULL DEFAULT 'custom';
ALTER TABLE bookings ADD COLUMN utm_source TEXT NOT NULL DEFAULT '';
ALTER TABLE bookings ADD COLUMN utm_medium TEXT NOT NULL DEFAULT '';
ALTER TABLE bookings ADD COLUMN utm_campaign TEXT NOT NULL DEFAULT '';
ALTER TABLE bookings ADD COLUMN referrer TEXT NOT NULL DEFAULT '';
