import { Hono } from "hono";
import { z } from "zod";
import {
  authenticateAdminRequest,
  buildClearSessionCookie,
  buildSessionCookie,
  constantTimeEqual,
  createAdminSessionToken,
  getAuthSecrets,
} from "./auth";
import {
  getActiveDriverBySlug,
  getAllDrivers,
  getAttractions,
  getPromoCodes,
  getReviews,
  getSiteSettings,
} from "./db";
import { calculateDayEstimate, calculateDepositAmount, generateBookingId } from "./pricing";
import type { AttractionRecord, BrandConfig, PricingConfig, PromoCodeRecord } from "./types";

type WorkerEnv = Env & {
  MEDIA_BUCKET?: R2Bucket;
  LINE_CHANNEL_ACCESS_TOKEN?: string;
  LINE_ADMIN_USER_ID?: string;
};

const app = new Hono<{ Bindings: Env }>();

function getMediaBucket(env: Env): R2Bucket | undefined {
  return (env as WorkerEnv).MEDIA_BUCKET;
}

// Structured JSON request logging
app.use("/api/*", async (c, next) => {
  const start = Date.now();
  await next();
  console.log(
    JSON.stringify({
      message: "api_request",
      method: c.req.method,
      path: c.req.path,
      status: c.res.status,
      durationMs: Date.now() - start,
    }),
  );
});

app.onError((err, c) => {
  console.error(
    JSON.stringify({
      message: "unhandled_error",
      path: c.req.path,
      error: err instanceof Error ? err.message : String(err),
    }),
  );
  return c.json({ ok: false, error: "Internal server error" }, 500);
});

// Health check
app.get("/api/health", async (c) => {
  const dbCheck = await c.env.DB.prepare("SELECT 1 AS ok").first<{ ok: number }>();
  return c.json({
    ok: dbCheck?.ok === 1,
    r2Enabled: Boolean(getMediaBucket(c.env)),
    timestamp: new Date().toISOString(),
  });
});

// Public bootstrap configuration (returns only active requested driver, never full driver list)
app.get("/api/bootstrap", async (c) => {
  const driverSlug = (c.req.query("d") || "").trim().toLowerCase();
  const [settings, promoCodes, attractions, reviews, driver] = await Promise.all([
    getSiteSettings(c.env.DB),
    getPromoCodes(c.env.DB, true),
    getAttractions(c.env.DB, true),
    getReviews(c.env.DB, true),
    driverSlug ? getActiveDriverBySlug(c.env.DB, driverSlug) : Promise.resolve(null),
  ]);

  c.header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  c.header("Pragma", "no-cache");

  return c.json({
    brand: settings.brand,
    pricing: settings.pricing,
    zoneAdjacency: settings.zoneAdjacency,
    promoCodes,
    attractions,
    reviews,
    driver,
  });
});

// Public booking submission -> stores in D1 + optional LINE push
const bookingSchema = z
  .object({
    driverSlug: z.string().trim().max(64).optional().default(""),
    customerName: z.string().trim().min(1).max(120),
    customerContact: z.string().trim().max(160).optional().default(""),
    customerEmail: z.string().trim().email().max(160).optional().or(z.literal("")).default(""),
    travelDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    pickupTime: z.string().trim().min(3).max(16),
    pickupLocation: z.string().trim().min(1).max(160),
    hotelOrNote: z.string().trim().max(500).optional().default(""),
    pax: z.number().int().min(1).max(15),
    tripType: z.enum(["half", "full"]),
    vehicleType: z.enum(["sedan", "suv", "van"]),
    ticketType: z.enum(["thai", "foreign"]),
    promoCode: z.string().trim().max(32).optional().default(""),
    wiseRef: z.string().trim().max(120).optional().default(""),
    travelerGroup: z.enum(["", "solo", "couple", "family", "friends", "senior", "business"]).optional().default(""),
    airportTransfer: z.boolean().optional().default(false),
    marketingConsent: z.boolean().optional().default(false),
    lang: z.enum(["th", "en", "zh"]).optional().default("th"),
    bookingMode: z.enum(["preset", "surprise", "custom", ""]).optional().default(""),
    utmSource: z.string().trim().max(100).optional().default(""),
    utmMedium: z.string().trim().max(100).optional().default(""),
    utmCampaign: z.string().trim().max(120).optional().default(""),
    referrer: z.string().trim().max(250).optional().default(""),
    channel: z.enum(["whatsapp", "line", "wechat", "copy", "save_lead"]),
    days: z
      .array(
        z.array(
          z.object({
            id: z.string().trim().min(1).max(80),
            duration: z.number().int().min(10).max(720).optional(),
          }),
        ),
      )
      .min(1)
      .max(14),
  })
  .superRefine((val, ctx) => {
    if (val.customerContact.length < 3 && val.customerEmail.length < 5) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["customerContact"],
        message: "Provide customerContact or customerEmail",
      });
    }
  });

async function sendLineBookingNotification(env: WorkerEnv, text: string): Promise<void> {
  if (!env.LINE_CHANNEL_ACCESS_TOKEN || !env.LINE_ADMIN_USER_ID) return;
  try {
    const res = await fetch("https://api.line.me/v2/bot/message/push", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.LINE_CHANNEL_ACCESS_TOKEN}`,
      },
      body: JSON.stringify({
        to: env.LINE_ADMIN_USER_ID,
        messages: [{ type: "text", text: text.slice(0, 4800) }],
      }),
    });
    if (!res.ok) {
      console.error(JSON.stringify({ message: "line_push_failed", status: res.status }));
    }
  } catch (err) {
    console.error(
      JSON.stringify({
        message: "line_push_error",
        error: err instanceof Error ? err.message : String(err),
      }),
    );
  }
}

app.post("/api/bookings", async (c) => {
  const raw = await c.req.json().catch(() => null);
  const parsed = bookingSchema.safeParse(raw);
  if (!parsed.success) {
    return c.json({ ok: false, error: "Invalid booking payload", details: parsed.error.issues }, 400);
  }

  const input = parsed.data;
  const [settings, attractions, promos, driver] = await Promise.all([
    getSiteSettings(c.env.DB),
    getAttractions(c.env.DB, true),
    getPromoCodes(c.env.DB, true),
    input.driverSlug ? getActiveDriverBySlug(c.env.DB, input.driverSlug.toLowerCase()) : Promise.resolve(null),
  ]);

  const attractionsMap = new Map<string, AttractionRecord>(attractions.map((a) => [a.id, a]));
  const normalizedPromo = input.promoCode.trim().toUpperCase();
  const activePromo: PromoCodeRecord | null =
    promos.find((p) => p.code.toUpperCase() === normalizedPromo) || null;

  let carTotal = 0;
  let ticketTotal = 0;
  let estimatedTotal = 0;
  for (const day of input.days) {
    const est = calculateDayEstimate({
      daySlots: day,
      attractionsMap,
      pricing: settings.pricing,
      zoneAdjacency: settings.zoneAdjacency,
      pax: input.pax,
      tripType: input.tripType,
      vehicleType: input.vehicleType,
      ticketType: input.ticketType,
      promo: activePromo,
    });
    carTotal += est.carBaseAfterDiscount + est.zoneFee + est.otFee;
    ticketTotal += est.ticketTotal;
    estimatedTotal += est.grandTotal;
  }

  const bookingId = generateBookingId();
  const depositAmount = settings.brand.wiseEnabled !== false && settings.brand.wiseId
    ? calculateDepositAmount(carTotal, settings.pricing)
    : 0;
  const wiseRef = input.wiseRef.trim();
  const paymentStatus = wiseRef ? "deposit_reported" : "unpaid";
  const bookingStatus = input.channel === "save_lead" ? "lead" : "new";
  const effectiveContact = input.customerContact || input.customerEmail;
  const cfCountryRaw =
    (c.req.raw as Request & { cf?: { country?: string } }).cf?.country ||
    c.req.header("CF-IPCountry") ||
    "";
  const country = cfCountryRaw.trim().toUpperCase().slice(0, 8);

  await c.env.DB.prepare(
    `INSERT INTO bookings (
      id, driver_id, customer_name, customer_contact, travel_date,
      pickup_time, pickup_location, hotel_or_note, pax, trip_type,
      vehicle_type, ticket_type, promo_code, estimated_total, deposit_amount, wise_ref, payment_status,
      itinerary_json, channel, status,
      customer_email, traveler_group, airport_transfer, marketing_consent,
      lang, country, booking_mode, utm_source, utm_medium, utm_campaign, referrer
    ) VALUES (
      ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10,
      ?11, ?12, ?13, ?14, ?15, ?16, ?17, ?18, ?19, ?20,
      ?21, ?22, ?23, ?24, ?25, ?26, ?27, ?28, ?29, ?30, ?31
    )`,
  )
    .bind(
      bookingId,
      driver ? driver.id : null,
      input.customerName,
      effectiveContact,
      input.travelDate,
      input.pickupTime,
      input.pickupLocation,
      input.hotelOrNote,
      input.pax,
      input.tripType,
      input.vehicleType,
      input.ticketType,
      activePromo ? activePromo.code : null,
      estimatedTotal,
      depositAmount,
      wiseRef,
      paymentStatus,
      JSON.stringify(input.days),
      input.channel,
      bookingStatus,
      input.customerEmail,
      input.travelerGroup,
      input.airportTransfer ? 1 : 0,
      input.marketingConsent ? 1 : 0,
      input.lang,
      country,
      input.bookingMode,
      input.utmSource,
      input.utmMedium,
      input.utmCampaign,
      input.referrer,
    )
    .run();

  if (activePromo) {
    await c.env.DB.prepare("UPDATE promo_codes SET used_count = used_count + 1 WHERE code = ?1")
      .bind(activePromo.code)
      .run();
  }

  const notifyText = [
    bookingStatus === "lead" ? `📩 NEW SAVED LEAD: ${bookingId}` : `🆕 NEW BOOKING: ${bookingId}`,
    `👤 ${input.customerName} (${effectiveContact})`,
    input.customerEmail && input.customerEmail !== effectiveContact ? `✉️ Email: ${input.customerEmail}` : "",
    `📅 Date: ${input.travelDate} @ ${input.pickupTime} (${input.pickupLocation})`,
    `👥 Pax: ${input.pax}${input.travelerGroup ? ` [${input.travelerGroup}]` : ""} | Car: ${input.vehicleType.toUpperCase()} (${input.tripType})`,
    driver ? `🚘 Driver: ${driver.name} (${driver.plate})` : "🌐 Direct Booking",
    country || input.lang ? `🌍 Market: ${country || "-"} | Lang: ${input.lang.toUpperCase()}` : "",
    input.airportTransfer ? "✈️ Airport Transfer: Yes" : "",
    input.marketingConsent ? "✅ Marketing Consent: Yes (PDPA)" : "",
    input.bookingMode || input.utmSource
      ? `📊 Mode: ${input.bookingMode || "-"}${input.utmSource ? ` | UTM: ${input.utmSource}/${input.utmMedium || "-"}` : ""}`
      : "",
    `🚗 Vehicle Total: ฿${carTotal.toLocaleString()}`,
    `🎟️ Est. Tickets (Guest pays at gate): ฿${ticketTotal.toLocaleString()}`,
    depositAmount > 0 ? `💙 Wise Deposit (Vehicle): ฿${depositAmount.toLocaleString()}${wiseRef ? ` (Ref: ${wiseRef})` : ""}` : "",
    input.hotelOrNote ? `📝 Note: ${input.hotelOrNote}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  c.executionCtx.waitUntil(sendLineBookingNotification(c.env as WorkerEnv, notifyText));

  return c.json(
    {
      ok: true,
      bookingId,
      status: bookingStatus,
      carTotal,
      ticketTotal,
      estimatedTotal,
      depositAmount,
      paymentStatus,
      promoApplied: activePromo ? activePromo.code : null,
    },
    201,
  );
});

// Public feedback submission -> stores in D1
const feedbackSchema = z.object({
  category: z.string().trim().min(1).max(120),
  driverRef: z.string().trim().max(120).optional().default(""),
  details: z.string().trim().min(3).max(2000),
});

app.post("/api/feedbacks", async (c) => {
  const raw = await c.req.json().catch(() => null);
  const parsed = feedbackSchema.safeParse(raw);
  if (!parsed.success) {
    return c.json({ ok: false, error: "Invalid feedback payload" }, 400);
  }
  const res = await c.env.DB.prepare(
    "INSERT INTO feedbacks (category, driver_ref, details, status) VALUES (?1, ?2, ?3, 'open')",
  )
    .bind(parsed.data.category, parsed.data.driverRef, parsed.data.details)
    .run();

  return c.json({ ok: true, id: res.meta.last_row_id }, 201);
});

// Serve R2 uploaded media files
app.get("/media/*", async (c) => {
  const bucket = getMediaBucket(c.env);
  if (!bucket) {
    return c.json({ ok: false, error: "R2 media bucket is not configured yet" }, 503);
  }
  const key = c.req.path.replace(/^\/media\//, "");
  if (!key || key.includes("..")) {
    return c.json({ ok: false, error: "Invalid media key" }, 400);
  }
  const obj = await bucket.get(key);
  if (!obj) {
    return c.notFound();
  }
  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  headers.set("etag", obj.httpEtag);
  headers.set("Cache-Control", "public, max-age=31536000, immutable");
  return new Response(obj.body, { headers });
});

// Admin Auth endpoints
app.post("/api/admin/login", async (c) => {
  const { adminPassword, sessionSecret } = getAuthSecrets(c.env);
  if (!adminPassword || !sessionSecret) {
    return c.json(
      {
        ok: false,
        error: "Server auth secrets (ADMIN_PASSWORD / SESSION_SECRET) are not configured",
      },
      503,
    );
  }
  const body = (await c.req.json().catch(() => null)) as { password?: string } | null;
  const provided = typeof body?.password === "string" ? body.password : "";
  if (!provided || !(await constantTimeEqual(provided, adminPassword))) {
    return c.json({ ok: false, error: "Invalid credentials" }, 401);
  }

  const token = await createAdminSessionToken("admin", sessionSecret);
  const isHttps = new URL(c.req.url).protocol === "https:";
  c.header("Set-Cookie", buildSessionCookie(token, isHttps));
  return c.json({ ok: true, user: "admin", method: "session" });
});

app.post("/api/admin/logout", (c) => {
  const isHttps = new URL(c.req.url).protocol === "https:";
  c.header("Set-Cookie", buildClearSessionCookie(isHttps));
  return c.json({ ok: true });
});

app.get("/api/admin/me", async (c) => {
  const auth = await authenticateAdminRequest(c.req.raw, c.env);
  if (!auth.authenticated) {
    return c.json({ authenticated: false }, 401);
  }
  return c.json({ authenticated: true, user: auth.user, method: auth.method });
});

// Admin Auth middleware for all protected routes
app.use("/api/admin/*", async (c, next) => {
  c.header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  if (c.req.path === "/api/admin/login" || c.req.path === "/api/admin/logout" || c.req.path === "/api/admin/me") {
    return next();
  }
  const auth = await authenticateAdminRequest(c.req.raw, c.env);
  if (!auth.authenticated) {
    return c.json({ ok: false, error: "Unauthorized" }, 401);
  }
  return next();
});

// Full admin state + bookings + feedbacks
app.get("/api/admin/state", async (c) => {
  const [settings, drivers, promoCodes, attractions, reviews, bookingsRes, feedbacksRes] = await Promise.all([
    getSiteSettings(c.env.DB),
    getAllDrivers(c.env.DB),
    getPromoCodes(c.env.DB, false),
    getAttractions(c.env.DB, false),
    getReviews(c.env.DB, false),
    c.env.DB.prepare("SELECT * FROM bookings ORDER BY created_at DESC LIMIT 500").all(),
    c.env.DB.prepare("SELECT * FROM feedbacks ORDER BY created_at DESC LIMIT 100").all(),
  ]);

  return c.json({
    ok: true,
    r2Enabled: Boolean(getMediaBucket(c.env)),
    config: {
      brand: settings.brand,
      pricing: settings.pricing,
      zoneAdjacency: settings.zoneAdjacency,
      drivers,
      promoCodes,
      attractions,
      reviews,
    },
    bookings: bookingsRes.results,
    feedbacks: feedbacksRes.results,
  });
});

const pricingSchema = z.object({
  sedanBase: z.number().min(0),
  suvBase: z.number().min(0),
  vanBase: z.number().min(0),
  anchorMarkupPercent: z.number().min(0).max(200),
  halfDayMultiplier: z.number().min(0.1).max(1),
  overtimePerHour: z.number().min(0),
  includedHoursFullDay: z.number().min(1).max(24).optional().default(10),
  includedHoursHalfDay: z.number().min(1).max(12).optional().default(5),
  crossZoneNear: z.number().min(0),
  crossZoneFar: z.number().min(0),
  depositMode: z.enum(["percent", "fixed"]).optional().default("percent"),
  depositValue: z.number().min(0).max(100000).optional().default(30),
});

app.put("/api/admin/pricing", async (c) => {
  const raw = await c.req.json().catch(() => null);
  const parsed = pricingSchema.safeParse(raw);
  if (!parsed.success) return c.json({ ok: false, error: "Invalid pricing" }, 400);

  const pricing: PricingConfig = parsed.data;
  await c.env.DB.prepare(
    "INSERT INTO site_settings (key, value_json, updated_at) VALUES ('pricing', ?1, strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at",
  )
    .bind(JSON.stringify(pricing))
    .run();

  return c.json({ ok: true, pricing });
});

const wiseSettingsSchema = z.object({
  wiseId: z.string().trim().max(200),
  wiseEnabled: z.boolean(),
  depositMode: z.enum(["percent", "fixed"]),
  depositValue: z.number().min(0).max(100000),
});

app.put("/api/admin/wise", async (c) => {
  const raw = await c.req.json().catch(() => null);
  const parsed = wiseSettingsSchema.safeParse(raw);
  if (!parsed.success) return c.json({ ok: false, error: "Invalid Wise settings" }, 400);

  const current = await getSiteSettings(c.env.DB);
  const updatedBrand: BrandConfig = {
    ...current.brand,
    wiseId: parsed.data.wiseId,
    wiseEnabled: parsed.data.wiseEnabled,
  };
  const updatedPricing: PricingConfig = {
    ...current.pricing,
    depositMode: parsed.data.depositMode,
    depositValue: parsed.data.depositValue,
  };

  await Promise.all([
    c.env.DB.prepare(
      "INSERT INTO site_settings (key, value_json, updated_at) VALUES ('brand', ?1, strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at",
    )
      .bind(JSON.stringify(updatedBrand))
      .run(),
    c.env.DB.prepare(
      "INSERT INTO site_settings (key, value_json, updated_at) VALUES ('pricing', ?1, strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at",
    )
      .bind(JSON.stringify(updatedPricing))
      .run(),
  ]);

  return c.json({ ok: true, brand: updatedBrand, pricing: updatedPricing });
});

const driverSchema = z.object({
  id: z.string().trim().toLowerCase().regex(/^[a-z0-9_-]{2,40}$/),
  name: z.string().trim().min(1).max(120),
  carModel: z.string().trim().min(1).max(120),
  plate: z.string().trim().min(1).max(60),
  languages: z.string().trim().min(1).max(80),
  whatsapp: z.string().trim().min(6).max(30),
  lineId: z.string().trim().max(80).optional().default(""),
  wechat: z.string().trim().max(80).optional().default(""),
  active: z.boolean().optional().default(true),
});

app.post("/api/admin/drivers", async (c) => {
  const raw = await c.req.json().catch(() => null);
  const parsed = driverSchema.safeParse(raw);
  if (!parsed.success) return c.json({ ok: false, error: "Invalid driver data" }, 400);
  const d = parsed.data;
  await c.env.DB.prepare(
    `INSERT INTO drivers (id, name, car_model, plate, languages, whatsapp, line_id, wechat, active, updated_at)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
     ON CONFLICT(id) DO UPDATE SET
       name = excluded.name,
       car_model = excluded.car_model,
       plate = excluded.plate,
       languages = excluded.languages,
       whatsapp = excluded.whatsapp,
       line_id = excluded.line_id,
       wechat = excluded.wechat,
       active = excluded.active,
       updated_at = excluded.updated_at`,
  )
    .bind(d.id, d.name, d.carModel, d.plate, d.languages, d.whatsapp, d.lineId, d.wechat, d.active ? 1 : 0)
    .run();
  return c.json({ ok: true });
});

app.patch("/api/admin/drivers/:id/toggle", async (c) => {
  const id = c.req.param("id").trim().toLowerCase();
  await c.env.DB.prepare(
    "UPDATE drivers SET active = CASE WHEN active = 1 THEN 0 ELSE 1 END, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?1",
  )
    .bind(id)
    .run();
  return c.json({ ok: true });
});

const promoSchema = z.object({
  code: z.string().trim().toUpperCase().regex(/^[A-Z0-9_-]{2,32}$/),
  discountPercent: z.number().int().min(1).max(90),
  applyTo: z.string().optional().default("vehicle_only"),
  active: z.boolean().optional().default(true),
  label: z.object({
    th: z.string().trim().min(1).max(200),
    en: z.string().trim().min(1).max(200),
    zh: z.string().trim().min(1).max(200),
  }),
});

app.post("/api/admin/promos", async (c) => {
  const raw = await c.req.json().catch(() => null);
  const parsed = promoSchema.safeParse(raw);
  if (!parsed.success) return c.json({ ok: false, error: "Invalid promo data" }, 400);
  const p = parsed.data;
  await c.env.DB.prepare(
    `INSERT INTO promo_codes (code, discount_percent, apply_to, active, label_json)
     VALUES (?1, ?2, ?3, ?4, ?5)
     ON CONFLICT(code) DO UPDATE SET
       discount_percent = excluded.discount_percent,
       apply_to = excluded.apply_to,
       active = excluded.active,
       label_json = excluded.label_json`,
  )
    .bind(p.code, p.discountPercent, p.applyTo, p.active ? 1 : 0, JSON.stringify(p.label))
    .run();
  return c.json({ ok: true });
});

app.patch("/api/admin/promos/:code/toggle", async (c) => {
  const code = c.req.param("code").trim().toUpperCase();
  await c.env.DB.prepare("UPDATE promo_codes SET active = CASE WHEN active = 1 THEN 0 ELSE 1 END WHERE code = ?1")
    .bind(code)
    .run();
  return c.json({ ok: true });
});

app.delete("/api/admin/promos/:code", async (c) => {
  const code = c.req.param("code").trim().toUpperCase();
  await c.env.DB.prepare("DELETE FROM promo_codes WHERE code = ?1").bind(code).run();
  return c.json({ ok: true });
});

const attractionSchema = z.object({
  id: z.string().trim().toLowerCase().regex(/^[a-z0-9_-]{2,80}$/),
  zone: z.string().trim().min(1).max(100),
  zoneTh: z.string().trim().min(1).max(100),
  name: z.object({
    th: z.string().trim().min(1).max(200),
    en: z.string().trim().min(1).max(200),
    zh: z.string().trim().min(1).max(200),
  }),
  duration: z.number().int().min(10).max(720),
  driveMins: z.number().int().min(5).max(480),
  feeThai: z.number().int().min(0),
  feeForeign: z.number().int().min(0),
  ethical: z.boolean().optional().default(false),
  farZone: z.boolean().optional().default(false),
  fact: z.object({
    th: z.string().trim().max(500),
    en: z.string().trim().max(500),
    zh: z.string().trim().max(500),
  }),
  photos: z.array(z.string().trim().min(1)).min(1).max(5),
});

app.post("/api/admin/attractions", async (c) => {
  const raw = await c.req.json().catch(() => null);
  const parsed = attractionSchema.safeParse(raw);
  if (!parsed.success) return c.json({ ok: false, error: "Invalid attraction data" }, 400);
  const a = parsed.data;
  await c.env.DB.prepare(
    `INSERT INTO attractions (
      id, zone, zone_th, name_json, duration, drive_mins,
      fee_thai, fee_foreign, ethical, far_zone, fact_json, photos_json, active, updated_at
    ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, 1, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
    ON CONFLICT(id) DO UPDATE SET
      zone = excluded.zone,
      zone_th = excluded.zone_th,
      name_json = excluded.name_json,
      duration = excluded.duration,
      drive_mins = excluded.drive_mins,
      fee_thai = excluded.fee_thai,
      fee_foreign = excluded.fee_foreign,
      ethical = excluded.ethical,
      far_zone = excluded.far_zone,
      fact_json = excluded.fact_json,
      photos_json = excluded.photos_json,
      active = 1,
      updated_at = excluded.updated_at`,
  )
    .bind(
      a.id,
      a.zone,
      a.zoneTh,
      JSON.stringify(a.name),
      a.duration,
      a.driveMins,
      a.feeThai,
      a.feeForeign,
      a.ethical ? 1 : 0,
      a.farZone ? 1 : 0,
      JSON.stringify(a.fact),
      JSON.stringify(a.photos),
    )
    .run();
  return c.json({ ok: true });
});

app.delete("/api/admin/attractions/:id", async (c) => {
  const id = c.req.param("id").trim().toLowerCase();
  await c.env.DB.prepare("DELETE FROM attractions WHERE id = ?1").bind(id).run();
  return c.json({ ok: true });
});

const reviewSchema = z.object({
  name: z.string().trim().min(1).max(120),
  rating: z.number().int().min(1).max(5),
  text: z.string().trim().min(2).max(600),
});

app.post("/api/admin/reviews", async (c) => {
  const raw = await c.req.json().catch(() => null);
  const parsed = reviewSchema.safeParse(raw);
  if (!parsed.success) return c.json({ ok: false, error: "Invalid review data" }, 400);
  await c.env.DB.prepare("INSERT INTO reviews (name, rating, text, active) VALUES (?1, ?2, ?3, 1)")
    .bind(parsed.data.name, parsed.data.rating, parsed.data.text)
    .run();
  return c.json({ ok: true }, 201);
});

app.delete("/api/admin/reviews/:id", async (c) => {
  const id = Number(c.req.param("id"));
  if (!Number.isInteger(id) || id <= 0) return c.json({ ok: false, error: "Invalid review id" }, 400);
  await c.env.DB.prepare("DELETE FROM reviews WHERE id = ?1").bind(id).run();
  return c.json({ ok: true });
});

app.patch("/api/admin/bookings/:id/status", async (c) => {
  const id = c.req.param("id").trim();
  const body = (await c.req.json().catch(() => null)) as { status?: string } | null;
  const allowed = new Set(["lead", "new", "confirmed", "assigned", "completed", "cancelled"]);
  if (!body?.status || !allowed.has(body.status)) {
    return c.json({ ok: false, error: "Invalid booking status" }, 400);
  }
  await c.env.DB.prepare("UPDATE bookings SET status = ?1 WHERE id = ?2").bind(body.status, id).run();
  return c.json({ ok: true });
});

app.patch("/api/admin/feedbacks/:id/status", async (c) => {
  const id = Number(c.req.param("id"));
  const body = (await c.req.json().catch(() => null)) as { status?: string } | null;
  const allowed = new Set(["open", "reviewed", "resolved"]);
  if (!Number.isInteger(id) || !body?.status || !allowed.has(body.status)) {
    return c.json({ ok: false, error: "Invalid feedback status" }, 400);
  }
  await c.env.DB.prepare("UPDATE feedbacks SET status = ?1 WHERE id = ?2").bind(body.status, id).run();
  return c.json({ ok: true });
});

// Admin R2 Photo Upload
app.post("/api/admin/upload", async (c) => {
  const bucket = getMediaBucket(c.env);
  if (!bucket) {
    return c.json(
      {
        ok: false,
        code: "R2_NOT_ENABLED",
        error: "R2 bucket is not bound yet. Enable R2 in Cloudflare Dashboard and uncomment r2_buckets in wrangler.jsonc.",
      },
      501,
    );
  }

  const form = await c.req.formData().catch(() => null);
  const file = form?.get("file");
  if (!file || !(file instanceof File)) {
    return c.json({ ok: false, error: "Missing file field" }, 400);
  }

  const allowedTypes: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
  };
  const ext = allowedTypes[file.type];
  if (!ext) {
    return c.json({ ok: false, error: "Only JPEG, PNG, and WebP images are allowed" }, 400);
  }
  if (file.size > 5 * 1024 * 1024) {
    return c.json({ ok: false, error: "Image exceeds 5MB limit" }, 400);
  }

  const key = `attractions/${Date.now()}-${crypto.randomUUID()}.${ext}`;
  await bucket.put(key, file.stream(), {
    httpMetadata: { contentType: file.type },
  });

  return c.json({ ok: true, key, url: `/media/${key}` }, 201);
});

// Fall back to static assets with strict per-route SEO enforcement:
// - Admin main site ("/" or "/index.html" WITHOUT "?d=") -> index, follow + canonical
// - Driver personal links ("?d=...") and internal pages ("/admin*", "/qr-poster*", "/partner*") -> strict noindex
const NOINDEX_PATH_PREFIXES = ["/admin", "/qr-poster", "/partner"];

class SeoHeadRewriter {
  constructor(private readonly noIndex: boolean) {}

  element(el: Element): void {
    if (this.noIndex) {
      el.append(
        '\n  <meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />\n  <meta name="googlebot" content="noindex, nofollow, noarchive, nosnippet" />',
        { html: true },
      );
    } else {
      el.append(
        '\n  <meta name="robots" content="index, follow" />\n  <link rel="canonical" href="https://bookwithbook.com/" />',
        { html: true },
      );
    }
  }
}

app.all("*", async (c) => {
  const url = new URL(c.req.url);
  const path = url.pathname.toLowerCase();
  const hasDriverParam = url.searchParams.has("d");
  const isPrivatePage = NOINDEX_PATH_PREFIXES.some(
    (prefix) => path === prefix || path === `${prefix}.html` || path.startsWith(`${prefix}/`),
  );
  const isPublicRoot = path === "/" || path === "/index.html";
  const shouldControlSeo = isPublicRoot || isPrivatePage || hasDriverParam;

  let assetReq = c.req.raw;
  if (shouldControlSeo) {
    const reqHeaders = new Headers(c.req.raw.headers);
    reqHeaders.delete("if-none-match");
    reqHeaders.delete("if-modified-since");
    assetReq = new Request(c.req.raw.url, {
      method: c.req.method,
      headers: reqHeaders,
    });
  }

  const assetRes = await c.env.ASSETS.fetch(assetReq);
  if (!shouldControlSeo) {
    return assetRes;
  }

  const noIndex = isPrivatePage || hasDriverParam;
  const headers = new Headers(assetRes.headers);
  if (noIndex) {
    headers.set("X-Robots-Tag", "noindex, nofollow, noarchive, nosnippet");
    headers.set("Cache-Control", "private, no-cache, no-store, must-revalidate");
  } else {
    headers.set("X-Robots-Tag", "index, follow");
  }

  const contentType = headers.get("content-type") || "";
  if (assetRes.status >= 200 && assetRes.status < 300 && contentType.includes("text/html")) {
    const rewritten = new HTMLRewriter()
      .on("head", new SeoHeadRewriter(noIndex))
      .transform(new Response(assetRes.body, { status: assetRes.status, statusText: assetRes.statusText, headers }));
    return rewritten;
  }

  return new Response(assetRes.body, {
    status: assetRes.status,
    statusText: assetRes.statusText,
    headers,
  });
});

export default app;
