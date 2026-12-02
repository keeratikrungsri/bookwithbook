/// <reference types="@cloudflare/vitest-plugin/types" />
import type { D1Migration } from "@cloudflare/vitest-plugin";
import { applyD1Migrations, env, SELF } from "cloudflare:test";
import { beforeAll, describe, expect, it } from "vitest";
import { calculateDayEstimate, DRIVE_TIME_BUFFER_MULT } from "../src/pricing";
import { estimateHopBaseMins, SPOT_COORDS } from "../src/geo";
import type { AttractionRecord, PricingConfig } from "../src/types";

interface TestEnv extends Env {
  TEST_MIGRATIONS: D1Migration[];
}

describe("BookWithBook Worker API", () => {
  beforeAll(async () => {
    const testEnv = env as TestEnv;
    await applyD1Migrations(testEnv.DB, testEnv.TEST_MIGRATIONS);
  });

  it("GET /api/health returns ok and r2Enabled true", async () => {
    const res = await SELF.fetch("https://example.com/api/health");
    expect(res.status).toBe(200);
    const data = (await res.json()) as { ok: boolean; r2Enabled: boolean };
    expect(data.ok).toBe(true);
    expect(data.r2Enabled).toBe(true);
  });

  it("GET /api/bootstrap returns seeded attractions without leaking all drivers", async () => {
    const res = await SELF.fetch("https://example.com/api/bootstrap?d=somchai");
    expect(res.status).toBe(200);
    const data = (await res.json()) as {
      attractions: unknown[];
      driver: { id: string } | null;
      drivers?: unknown;
      brand: { wiseId?: string };
    };
    expect(data.attractions.length).toBe(57);
    expect(data.driver?.id).toBe("somchai");
    expect(data.drivers).toBeUndefined();
    expect(data.brand.wiseId).toBe("@keeratik27");
  });

  it("POST /api/bookings calculates totals server-side and stores booking in D1", async () => {
    const res = await SELF.fetch("https://example.com/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        driverSlug: "somchai",
        customerName: "Test Traveler",
        customerContact: "0812345678",
        travelDate: "2026-12-20",
        pickupTime: "08:30",
        pickupLocation: "Old City / Nimman",
        hotelOrNote: "Test Hotel",
        pax: 2,
        tripType: "full",
        vehicleType: "sedan",
        ticketType: "thai",
        promoCode: "DEC25",
        wiseRef: "WISE-12345",
        channel: "line",
        days: [[{ id: "doi-suthep", duration: 90 }]],
      }),
    });
    expect(res.status).toBe(201);
    const data = (await res.json()) as {
      ok: boolean;
      bookingId: string;
      carTotal: number;
      depositAmount: number;
      paymentStatus: string;
    };
    expect(data.ok).toBe(true);
    expect(data.bookingId).toMatch(/^BWB-\d{8}-[A-F0-9]{6}$/);
    expect(data.carTotal).toBeGreaterThan(0);
    expect(data.depositAmount).toBeGreaterThan(0);
    expect(data.paymentStatus).toBe("deposit_reported");
  });

  it("POST /api/feedbacks stores feedback in D1", async () => {
    const res = await SELF.fetch("https://example.com/api/feedbacks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        category: "ปัญหาการใช้งานเว็บไซต์",
        driverRef: "somchai",
        details: "Test feedback submission from Vitest",
      }),
    });
    expect(res.status).toBe(201);
    const data = (await res.json()) as { ok: boolean; id: number };
    expect(data.ok).toBe(true);
    expect(data.id).toBeGreaterThan(0);
  });

  it("Admin auth rejects unauthenticated state access and supports login cookie", async () => {
    const unauth = await SELF.fetch("https://example.com/api/admin/state");
    expect(unauth.status).toBe(401);

    const loginRes = await SELF.fetch("https://example.com/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: (env as unknown as { ADMIN_PASSWORD: string }).ADMIN_PASSWORD }),
    });
    expect(loginRes.status).toBe(200);
    const setCookie = loginRes.headers.get("Set-Cookie");
    expect(setCookie).toContain("bwb_admin_session=");

    const cookiePair = setCookie!.split(";")[0];
    const stateRes = await SELF.fetch("https://example.com/api/admin/state", {
      headers: { Cookie: cookiePair },
    });
    expect(stateRes.status).toBe(200);
    const state = (await stateRes.json()) as { ok: boolean; r2Enabled: boolean; bookings: unknown[]; feedbacks: unknown[] };
    expect(state.ok).toBe(true);
    expect(state.r2Enabled).toBe(true);
    expect(Array.isArray(state.bookings)).toBe(true);
    expect(Array.isArray(state.feedbacks)).toBe(true);

    const formData = new FormData();
    formData.append("file", new File([new Uint8Array([0xff, 0xd8, 0xff, 0xe0])], "sample.jpg", { type: "image/jpeg" }));
    const uploadRes = await SELF.fetch("https://example.com/api/admin/upload", {
      method: "POST",
      headers: { Cookie: cookiePair },
      body: formData,
    });
    expect(uploadRes.status).toBe(201);
    const uploaded = (await uploadRes.json()) as { ok: boolean; url: string };
    expect(uploaded.ok).toBe(true);
    expect(uploaded.url).toMatch(/^\/media\/attractions\/.+\.jpg$/);

    const mediaRes = await SELF.fetch(`https://example.com${uploaded.url}`);
    expect(mediaRes.status).toBe(200);
    expect(mediaRes.headers.get("Content-Type")).toBe("image/jpeg");
  });

  it("POST /api/bookings saves marketing lead fields with save_lead channel", async () => {
    const res = await SELF.fetch("https://example.com/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "CF-IPCountry": "SG",
      },
      body: JSON.stringify({
        driverSlug: "somchai",
        customerName: "Lead Prospect",
        customerContact: "",
        customerEmail: "lead@example.com",
        travelDate: "2026-12-25",
        pickupTime: "09:00",
        pickupLocation: "Chiang Mai Airport (CNX)",
        pax: 4,
        tripType: "full",
        vehicleType: "sedan",
        ticketType: "foreign",
        travelerGroup: "family",
        airportTransfer: true,
        marketingConsent: true,
        lang: "en",
        bookingMode: "preset",
        utmSource: "tiktok",
        utmMedium: "bio",
        utmCampaign: "cnx-winter",
        referrer: "https://www.tiktok.com/",
        channel: "save_lead",
        days: [[{ id: "doi-suthep", duration: 90 }]],
      }),
    });
    expect(res.status).toBe(201);
    const created = (await res.json()) as { ok: boolean; bookingId: string; status: string };
    expect(created.ok).toBe(true);
    expect(created.status).toBe("lead");

    const testEnv = env as TestEnv;
    const row = await testEnv.DB.prepare("SELECT * FROM bookings WHERE id = ?1")
      .bind(created.bookingId)
      .first<Record<string, unknown>>();
    expect(row).toBeTruthy();
    expect(row?.status).toBe("lead");
    expect(row?.channel).toBe("save_lead");
    expect(row?.customer_email).toBe("lead@example.com");
    expect(row?.traveler_group).toBe("family");
    expect(row?.airport_transfer).toBe(1);
    expect(row?.marketing_consent).toBe(1);
    expect(row?.lang).toBe("en");
    expect(row?.country).toBe("SG");
    expect(row?.booking_mode).toBe("preset");
    expect(row?.utm_source).toBe("tiktok");
    expect(row?.utm_medium).toBe("bio");
    expect(row?.utm_campaign).toBe("cnx-winter");
  });

  it("Enforces SEO index on Admin root vs strict noindex on driver links and internal pages", async () => {
    const adminRoot = await SELF.fetch("https://example.com/");
    expect(adminRoot.status).toBe(200);
    expect(adminRoot.headers.get("X-Robots-Tag")).toBe("index, follow");
    const rootHtml = await adminRoot.text();
    expect(rootHtml).toContain('<meta name="robots" content="index, follow" />');
    expect(rootHtml).toContain('<link rel="canonical" href="https://bookwithbook.com/" />');

    const driverLink = await SELF.fetch("https://example.com/?d=somchai");
    expect(driverLink.status).toBe(200);
    expect(driverLink.headers.get("X-Robots-Tag")).toBe("noindex, nofollow, noarchive, nosnippet");
    const driverHtml = await driverLink.text();
    expect(driverHtml).toContain('<meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />');

    for (const internalPath of ["/admin.html", "/qr-poster.html", "/partner.html", "/admin", "/qr-poster", "/partner"]) {
      const r = await SELF.fetch(`https://example.com${internalPath}`);
      expect(r.status).toBe(200);
      expect(r.headers.get("X-Robots-Tag")).toBe("noindex, nofollow, noarchive, nosnippet");
      const html = await r.text();
      expect(html).toContain('<meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />');
    }
  });

  it("Applies +40% travel time buffer so extra stops realistically trigger OT fees", () => {
    expect(DRIVE_TIME_BUFFER_MULT).toBe(1.4);
    const makeSpot = (id: string, driveMins: number, duration: number): AttractionRecord => ({
      id,
      zone: "Mae Rim & Samoeng",
      zoneTh: "แม่ริม & สะเมิง",
      name: { th: id, en: id, zh: id },
      duration,
      driveMins,
      feeThai: 0,
      feeForeign: 0,
      ethical: false,
      farZone: false,
      fact: { th: "", en: "", zh: "" },
      photos: ["https://example.com/p.jpg"],
    });
    const map = new Map<string, AttractionRecord>([
      ["s1", makeSpot("s1", 55, 75)],
      ["s2", makeSpot("s2", 50, 60)],
      ["s3", makeSpot("s3", 50, 60)],
      ["s4", makeSpot("s4", 50, 75)],
      ["s5", makeSpot("s5", 45, 75)],
    ]);
    const pricing: PricingConfig = {
      sedanBase: 2200,
      suvBase: 2700,
      vanBase: 3200,
      anchorMarkupPercent: 20,
      halfDayMultiplier: 0.65,
      overtimePerHour: 350,
      includedHoursFullDay: 10,
      includedHoursHalfDay: 5,
      crossZoneNear: 800,
      crossZoneFar: 1000,
      depositMode: "percent",
      depositValue: 30,
    };

    const threeStops = calculateDayEstimate({
      daySlots: [{ id: "s1", duration: 75 }, { id: "s2", duration: 60 }, { id: "s3", duration: 60 }],
      attractionsMap: map,
      pricing,
      zoneAdjacency: {},
      pax: 2,
      tripType: "full",
      vehicleType: "sedan",
      ticketType: "thai",
      promo: null,
    });
    expect(threeStops.otFee).toBe(0);

    const fiveStops = calculateDayEstimate({
      daySlots: [
        { id: "s1", duration: 75 },
        { id: "s2", duration: 60 },
        { id: "s3", duration: 60 },
        { id: "s4", duration: 75 },
        { id: "s5", duration: 75 },
      ],
      attractionsMap: map,
      pricing,
      zoneAdjacency: {},
      pax: 2,
      tripType: "full",
      vehicleType: "sedan",
      ticketType: "thai",
      promo: null,
    });
    expect(fiveStops.otFee).toBeGreaterThan(0);
    expect(fiveStops.grandTotal).toBeGreaterThan(threeStops.grandTotal);
  });

  it("GET /api/bootstrap sets no-store Cache-Control and reflects deleted promo codes as empty array", async () => {
    const loginRes = await SELF.fetch("https://example.com/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: (env as unknown as { ADMIN_PASSWORD: string }).ADMIN_PASSWORD }),
    });
    const cookiePair = loginRes.headers.get("Set-Cookie")!.split(";")[0];

    await SELF.fetch("https://example.com/api/admin/promos/DEC25", {
      method: "DELETE",
      headers: { Cookie: cookiePair },
    });
    await SELF.fetch("https://example.com/api/admin/promos/DEC2026", {
      method: "DELETE",
      headers: { Cookie: cookiePair },
    });

    const boot = await SELF.fetch("https://example.com/api/bootstrap");
    expect(boot.status).toBe(200);
    expect(boot.headers.get("Cache-Control")).toContain("no-store");
    const data = (await boot.json()) as { promoCodes: unknown[] };
    expect(data.promoCodes).toEqual([]);
  });

  it("Has real-map GPS coordinates and updated ticket fees for all 57 seeded attractions", async () => {
    const boot = await SELF.fetch("https://example.com/api/bootstrap");
    expect(boot.status).toBe(200);
    const data = (await boot.json()) as {
      attractions: Array<{ id: string; driveMins: number; feeThai: number; feeForeign: number }>;
    };
    expect(data.attractions.length).toBe(57);
    for (const a of data.attractions) {
      expect(SPOT_COORDS[a.id]).toBeDefined();
    }
    const whiteTemple = data.attractions.find((a) => a.id === "chiang-rai-white-temple");
    const blueTemple = data.attractions.find((a) => a.id === "chiang-rai-blue-temple");
    const grandCanyon = data.attractions.find((a) => a.id === "grand-canyon-hang-dong");
    expect(whiteTemple?.feeForeign).toBe(200);
    expect(blueTemple?.driveMins).toBe(185);
    expect(grandCanyon?.feeThai).toBe(650);
    expect(grandCanyon?.feeForeign).toBe(1000);
    const hopWhiteToBlue = estimateHopBaseMins("chiang-rai-white-temple", "chiang-rai-blue-temple", 185);
    expect(hopWhiteToBlue).toBeGreaterThanOrEqual(20);
    expect(hopWhiteToBlue).toBeLessThanOrEqual(45);
  });
});
