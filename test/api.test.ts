/// <reference types="@cloudflare/vitest-plugin/types" />
import type { D1Migration } from "@cloudflare/vitest-plugin";
import { applyD1Migrations, env, SELF } from "cloudflare:test";
import { beforeAll, describe, expect, it } from "vitest";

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
});
