/**
 * Inquiry form rules, shared by the browser and the server action.
 * They mirror the checks on public.inquiries in supabase/migrations.
 */
import { formatRate, rooms, venues, type Rate } from "@/content/himaya";

export type ItemType =
  | "heritage-deluxe"
  | "family-suite"
  | "vip-villa"
  | "grand-ballroom"
  | "function-small"
  | "function-medium"
  | "chapel-ceremony";

export type ItemOption = { value: ItemType; label: string; group: "Rooms" | "Events"; rate?: Rate };

export const itemOptions: ItemOption[] = [
  ...rooms.map((r) => ({ value: r.id, label: r.name, group: "Rooms" as const, rate: r.rate })),
  ...venues.map((v) => ({ value: v.id, label: v.name, group: "Events" as const, rate: v.rate })),
  { value: "chapel-ceremony", label: "Chapel ceremony inquiry", group: "Events" },
];

export const itemLabel: Record<ItemType, string> = Object.fromEntries(
  itemOptions.map((o) => [o.value, o.label]),
) as Record<ItemType, string>;

export function optionRateText(option: ItemOption): string | undefined {
  if (!option.rate) return undefined;
  return `${formatRate(option.rate)}${option.rate.unit ? ` ${option.rate.unit}` : ""}, proposed`;
}

export type InquiryValues = {
  name: string;
  email: string;
  visitDate: string;
  guests: string;
  itemType: string;
  consent: boolean;
};

export type InquiryErrors = Partial<Record<keyof InquiryValues, string>>;

export const emptyValues: InquiryValues = {
  name: "",
  email: "",
  visitDate: "",
  guests: "",
  itemType: "",
  consent: false,
};

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/** Today's date in the Philippines, as YYYY-MM-DD. */
export function todayInManila(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Manila" }).format(new Date());
}

function isRealDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

export function validateInquiry(v: InquiryValues): InquiryErrors {
  const errors: InquiryErrors = {};
  const name = v.name.trim();
  if (!name) errors.name = "Enter a name. A test name is fine.";
  else if (name.length > 100) errors.name = "Keep the name to 100 characters or fewer.";

  const email = v.email.trim();
  if (!email) errors.email = "Enter an email address. A test address is fine.";
  else if (email.length > 254 || !EMAIL.test(email)) errors.email = "Enter an email in the form name@example.com.";

  if (!v.visitDate) errors.visitDate = "Choose a date.";
  else if (!isRealDate(v.visitDate)) errors.visitDate = "Choose a real date.";
  else if (v.visitDate < todayInManila()) errors.visitDate = "Choose today or a later date.";

  const guests = Number(v.guests);
  if (!v.guests) errors.guests = "Enter the number of guests.";
  else if (!Number.isInteger(guests) || guests < 1 || guests > 99) errors.guests = "Enter a whole number from 1 to 99.";

  if (!itemOptions.some((o) => o.value === v.itemType)) errors.itemType = "Choose a room or event.";

  if (!v.consent) errors.consent = "Tick the box to agree before sending.";
  return errors;
}
