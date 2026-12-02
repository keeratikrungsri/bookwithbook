import { estimateHopBaseMins, estimateReturnBaseMins } from "./geo";
import type { AttractionRecord, ItinerarySlotInput, PricingConfig, PromoCodeRecord } from "./types";

export const DRIVE_TIME_BUFFER_MULT = 1.4; // +40% buffer for real-world traffic & en-route stops

export interface DayEstimate {
  carBaseAfterDiscount: number;
  zoneFee: number;
  otFee: number;
  ticketTotal: number;
  grandTotal: number;
}

export function calculateDayEstimate(params: {
  daySlots: ItinerarySlotInput[];
  attractionsMap: Map<string, AttractionRecord>;
  pricing: PricingConfig;
  zoneAdjacency: Record<string, string[]>;
  pax: number;
  tripType: "half" | "full";
  vehicleType: "sedan" | "suv" | "van";
  ticketType: "thai" | "foreign";
  promo: PromoCodeRecord | null;
}): DayEstimate {
  const { daySlots, attractionsMap, pricing, zoneAdjacency, pax, tripType, vehicleType, ticketType, promo } = params;

  const mult = tripType === "half" ? pricing.halfDayMultiplier : 1;
  const rawBase =
    vehicleType === "van" ? pricing.vanBase : vehicleType === "suv" ? pricing.suvBase : pricing.sedanBase;
  const baseCar = Math.round(rawBase * mult);
  const carDiscount =
    promo && promo.active ? Math.round(baseCar * ((Number(promo.discountPercent) || 0) / 100)) : 0;
  const carBaseAfterDiscount = Math.max(0, baseCar - carDiscount);

  let totalMins = 0;
  let prevSpotId = "";
  let lastSpotId = "";
  let lastDriveMins = 0;
  let ticketPerPax = 0;
  let hasFarZone = false;
  const zones = new Set<string>();

  for (const slot of daySlots) {
    const spot = attractionsMap.get(slot.id);
    if (!spot) continue;
    zones.add(spot.zone);
    if (spot.farZone) hasFarZone = true;
    const baseLegDrive = prevSpotId
      ? estimateHopBaseMins(prevSpotId, spot.id, spot.driveMins)
      : spot.driveMins;
    const legDrive = Math.round(baseLegDrive * DRIVE_TIME_BUFFER_MULT);
    const visitDur = Number(slot.duration) > 0 ? Number(slot.duration) : spot.duration;
    totalMins += legDrive + visitDur;
    prevSpotId = spot.id;
    lastSpotId = spot.id;
    lastDriveMins = spot.driveMins;
    ticketPerPax += ticketType === "foreign" ? spot.feeForeign : spot.feeThai;
  }
  if (lastSpotId) {
    totalMins += Math.round(estimateReturnBaseMins(lastSpotId, lastDriveMins) * DRIVE_TIME_BUFFER_MULT);
  }

  let zoneFee = 0;
  const zoneList = Array.from(zones);
  if (hasFarZone && zoneList.length > 1) {
    zoneFee = pricing.crossZoneFar;
  } else if (zoneList.length > 1) {
    let allAdjacent = true;
    for (let i = 0; i < zoneList.length; i++) {
      for (let j = i + 1; j < zoneList.length; j++) {
        const neighbors = zoneAdjacency[zoneList[i]] || [];
        if (!neighbors.includes(zoneList[j])) {
          allAdjacent = false;
        }
      }
    }
    if (!allAdjacent) {
      zoneFee = pricing.crossZoneNear;
    }
  }

  const totalHours = Math.round((totalMins / 60) * 10) / 10;
  const limitHrs = tripType === "half" ? pricing.includedHoursHalfDay : pricing.includedHoursFullDay;
  const otHours = totalHours > limitHrs ? Math.ceil(totalHours - limitHrs) : 0;
  const otFee = otHours * pricing.overtimePerHour;
  const ticketTotal = ticketPerPax * pax;

  return {
    carBaseAfterDiscount,
    zoneFee,
    otFee,
    ticketTotal,
    grandTotal: carBaseAfterDiscount + zoneFee + otFee + ticketTotal,
  };
}

export function calculateDepositAmount(total: number, pricing: PricingConfig): number {
  if (total <= 0) return 0;
  const mode = pricing.depositMode === "fixed" ? "fixed" : "percent";
  const value = Number(pricing.depositValue ?? 30);
  if (value <= 0) return 0;
  if (mode === "fixed") {
    return Math.min(total, Math.round(value));
  }
  return Math.min(total, Math.round((total * value) / 100));
}

export function generateBookingId(): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  const bytes = new Uint8Array(3);
  crypto.getRandomValues(bytes);
  const rand = Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
  return `BWB-${y}${m}${d}-${rand}`;
}
