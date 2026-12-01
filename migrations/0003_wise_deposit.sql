-- Wise deposit payment tracking on bookings (v6.1)
ALTER TABLE bookings ADD COLUMN deposit_amount INTEGER NOT NULL DEFAULT 0;
ALTER TABLE bookings ADD COLUMN wise_ref TEXT NOT NULL DEFAULT '';
ALTER TABLE bookings ADD COLUMN payment_status TEXT NOT NULL DEFAULT 'unpaid';
