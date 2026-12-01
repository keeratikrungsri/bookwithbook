import type {
  AttractionRecord,
  BrandConfig,
  DriverRecord,
  PricingConfig,
  PromoCodeRecord,
  ReviewRecord,
} from "./types";

function parseJson<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function getSiteSettings(db: D1Database): Promise<{
  brand: BrandConfig;
  pricing: PricingConfig;
  zoneAdjacency: Record<string, string[]>;
}> {
  const { results } = await db
    .prepare("SELECT key, value_json FROM site_settings WHERE key IN ('brand', 'pricing', 'zoneAdjacency')")
    .all<{ key: string; value_json: string }>();

  const map = new Map<string, string>();
  for (const row of results) {
    map.set(row.key, row.value_json);
  }

  return {
    brand: parseJson<BrandConfig>(map.get("brand") || "{}", {
      name: "BookWithBook.com",
      subtitle: "CHIANG MAI PRIVATE JIGSAW TOUR",
      lineOA: "@007ehjdu",
      lineUrl: "https://line.me/R/ti/p/@007ehjdu",
      whatsapp: "66974452966",
      wechat: "bookcoolcool",
      email: "support@bookwithbook.com",
      wiseId: "@keeratik27",
      wiseEnabled: true,
    }),
    pricing: parseJson<PricingConfig>(map.get("pricing") || "{}", {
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
    }),
    zoneAdjacency: parseJson<Record<string, string[]>>(map.get("zoneAdjacency") || "{}", {}),
  };
}

export async function getActiveDriverBySlug(db: D1Database, slug: string): Promise<DriverRecord | null> {
  if (!slug) return null;
  const row = await db
    .prepare(
      "SELECT id, name, car_model, plate, languages, whatsapp, line_id, wechat, active FROM drivers WHERE id = ?1 AND active = 1",
    )
    .bind(slug)
    .first<{
      id: string;
      name: string;
      car_model: string;
      plate: string;
      languages: string;
      whatsapp: string;
      line_id: string;
      wechat: string;
      active: number;
    }>();

  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    carModel: row.car_model,
    plate: row.plate,
    languages: row.languages,
    whatsapp: row.whatsapp,
    lineId: row.line_id,
    wechat: row.wechat,
    active: row.active === 1,
  };
}

export async function getAllDrivers(db: D1Database): Promise<Record<string, DriverRecord>> {
  const { results } = await db
    .prepare(
      "SELECT id, name, car_model, plate, languages, whatsapp, line_id, wechat, active FROM drivers ORDER BY sort_order ASC, id ASC",
    )
    .all<{
      id: string;
      name: string;
      car_model: string;
      plate: string;
      languages: string;
      whatsapp: string;
      line_id: string;
      wechat: string;
      active: number;
    }>();

  const out: Record<string, DriverRecord> = {};
  for (const row of results) {
    out[row.id] = {
      id: row.id,
      name: row.name,
      carModel: row.car_model,
      plate: row.plate,
      languages: row.languages,
      whatsapp: row.whatsapp,
      lineId: row.line_id,
      wechat: row.wechat,
      active: row.active === 1,
    };
  }
  return out;
}

export async function getPromoCodes(db: D1Database, activeOnly: boolean): Promise<PromoCodeRecord[]> {
  const sql = activeOnly
    ? "SELECT code, discount_percent, apply_to, active, label_json, max_uses, used_count FROM promo_codes WHERE active = 1 ORDER BY code ASC"
    : "SELECT code, discount_percent, apply_to, active, label_json, max_uses, used_count FROM promo_codes ORDER BY code ASC";

  const { results } = await db.prepare(sql).all<{
    code: string;
    discount_percent: number;
    apply_to: string;
    active: number;
    label_json: string;
    max_uses: number | null;
    used_count: number;
  }>();

  return results
    .filter((r) => !activeOnly || r.max_uses === null || r.used_count < r.max_uses)
    .map((r) => ({
      code: r.code,
      discountPercent: r.discount_percent,
      applyTo: r.apply_to,
      active: r.active === 1,
      label: parseJson(r.label_json, { th: r.code, en: r.code, zh: r.code }),
      maxUses: r.max_uses,
      usedCount: r.used_count,
    }));
}

export async function getAttractions(db: D1Database, activeOnly: boolean): Promise<AttractionRecord[]> {
  const sql = activeOnly
    ? "SELECT id, zone, zone_th, name_json, duration, drive_mins, fee_thai, fee_foreign, ethical, far_zone, fact_json, photos_json FROM attractions WHERE active = 1 ORDER BY sort_order ASC, id ASC"
    : "SELECT id, zone, zone_th, name_json, duration, drive_mins, fee_thai, fee_foreign, ethical, far_zone, fact_json, photos_json FROM attractions ORDER BY sort_order ASC, id ASC";

  const { results } = await db.prepare(sql).all<{
    id: string;
    zone: string;
    zone_th: string;
    name_json: string;
    duration: number;
    drive_mins: number;
    fee_thai: number;
    fee_foreign: number;
    ethical: number;
    far_zone: number;
    fact_json: string;
    photos_json: string;
  }>();

  return results.map((r) => ({
    id: r.id,
    zone: r.zone,
    zoneTh: r.zone_th,
    name: parseJson(r.name_json, { th: r.id, en: r.id, zh: r.id }),
    duration: r.duration,
    driveMins: r.drive_mins,
    feeThai: r.fee_thai,
    feeForeign: r.fee_foreign,
    ethical: r.ethical === 1,
    farZone: r.far_zone === 1,
    fact: parseJson(r.fact_json, { th: "", en: "", zh: "" }),
    photos: parseJson<string[]>(r.photos_json, []),
  }));
}

export async function getReviews(db: D1Database, activeOnly: boolean): Promise<ReviewRecord[]> {
  const sql = activeOnly
    ? "SELECT id, name, rating, text FROM reviews WHERE active = 1 ORDER BY id DESC"
    : "SELECT id, name, rating, text FROM reviews ORDER BY id DESC";

  const { results } = await db.prepare(sql).all<{
    id: number;
    name: string;
    rating: number;
    text: string;
  }>();

  return results;
}
