export interface LocalizedText {
  th: string;
  en: string;
  zh: string;
}

export interface BrandConfig {
  name: string;
  subtitle: string;
  lineOA: string;
  lineUrl: string;
  whatsapp: string;
  wechat: string;
  email: string;
  wiseId?: string;
  wiseEnabled?: boolean;
}

export interface PricingConfig {
  sedanBase: number;
  suvBase: number;
  vanBase: number;
  anchorMarkupPercent: number;
  halfDayMultiplier: number;
  overtimePerHour: number;
  includedHoursFullDay: number;
  includedHoursHalfDay: number;
  crossZoneNear: number;
  crossZoneFar: number;
  depositMode?: "percent" | "fixed";
  depositValue?: number;
}

export interface DriverRecord {
  id: string;
  name: string;
  carModel: string;
  plate: string;
  languages: string;
  whatsapp: string;
  lineId: string;
  wechat: string;
  active: boolean;
}

export interface PromoCodeRecord {
  code: string;
  discountPercent: number;
  applyTo: string;
  active: boolean;
  label: LocalizedText;
  maxUses?: number | null;
  usedCount?: number;
}

export interface AttractionRecord {
  id: string;
  zone: string;
  zoneTh: string;
  name: LocalizedText;
  duration: number;
  driveMins: number;
  feeThai: number;
  feeForeign: number;
  ethical: boolean;
  farZone: boolean;
  fact: LocalizedText;
  photos: string[];
}

export interface ReviewRecord {
  id?: number;
  name: string;
  rating: number;
  text: string;
}

export interface ItinerarySlotInput {
  id: string;
  duration?: number;
}
