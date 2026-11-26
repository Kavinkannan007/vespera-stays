import { Room, StayAddOn } from "@/data/hotelData";

export const RESERVATION_STORAGE_KEY = "vespera_stays_reservation_v1";

export interface SearchCriteria {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
}

export interface GuestFormValues {
  fullName: string;
  email: string;
  phone: string;
  specialRequests: string;
}

export interface ConfirmedReservation {
  reference: string;
  roomId: string;
  roomName: string;
  roomImage: string;
  roomCategory: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  selectedAddOnIds: string[];
  subtotalRoom: number;
  addOnsTotal: number;
  taxesTotal: number;
  grandTotal: number;
  guest: GuestFormValues;
  createdAt: string;
}

export function formatDateISO(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDaysISO(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(y, (m || 1) - 1, d || 1);
  date.setDate(date.getDate() + days);
  return formatDateISO(date);
}

export function getDefaultDates(): { checkIn: string; checkOut: string; today: string } {
  const now = new Date();
  const today = formatDateISO(now);
  const checkIn = addDaysISO(today, 7);
  const checkOut = addDaysISO(today, 10);
  return { checkIn, checkOut, today };
}

export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 1;
  const [y1, m1, d1] = checkIn.split("-").map(Number);
  const [y2, m2, d2] = checkOut.split("-").map(Number);
  const start = new Date(y1, (m1 || 1) - 1, d1 || 1).getTime();
  const end = new Date(y2, (m2 || 1) - 1, d2 || 1).getTime();
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 1;
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return "";
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(y, (m || 1) - 1, d || 1);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export interface PriceBreakdown {
  nights: number;
  roomSubtotal: number;
  addOnsBreakdown: { addOn: StayAddOn; total: number }[];
  addOnsTotal: number;
  taxes: number;
  grandTotal: number;
}

export function calculateStayPricing(
  room: Room,
  nights: number,
  selectedAddOnIds: string[],
  availableAddOns: StayAddOn[],
  taxRate: number
): PriceBreakdown {
  const safeNights = Math.max(1, nights);
  const roomSubtotal = room.nightlyRate * safeNights;

  const addOnsBreakdown = availableAddOns
    .filter((item) => selectedAddOnIds.includes(item.id))
    .map((addOn) => ({
      addOn,
      total:
        addOn.billingType === "per_night"
          ? addOn.price * safeNights
          : addOn.price,
    }));

  const addOnsTotal = addOnsBreakdown.reduce((sum, item) => sum + item.total, 0);
  const taxableAmount = roomSubtotal + addOnsTotal;
  const taxes = Math.round(taxableAmount * taxRate);
  const grandTotal = taxableAmount + taxes;

  return {
    nights: safeNights,
    roomSubtotal,
    addOnsBreakdown,
    addOnsTotal,
    taxes,
    grandTotal,
  };
}

export function generateBookingReference(): string {
  const randomNum = Math.floor(1000 + Math.random() * 8999);
  return `#VS-${randomNum}`;
}
