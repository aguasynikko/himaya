"use server";

import { createGuestClient } from "@/lib/supabase/server";
import { emptyValues, validateInquiry, type InquiryErrors, type InquiryValues } from "@/lib/inquiry";

export type InquiryState = {
  status: "idle" | "saved" | "demo" | "invalid" | "too-fast" | "failed";
  values: InquiryValues;
  errors: InquiryErrors;
  /** Increments on each response so the form re-applies its saved values. */
  attempt: number;
};

const MIN_FILL_MS = 3000;

function read(formData: FormData): InquiryValues {
  const text = (k: string) => String(formData.get(k) ?? "");
  return {
    name: text("name"),
    email: text("email"),
    visitDate: text("visitDate"),
    guests: text("guests"),
    itemType: text("itemType"),
    consent: formData.get("consent") === "on",
  };
}

export async function submitInquiry(prev: InquiryState, formData: FormData): Promise<InquiryState> {
  const values = read(formData);
  const attempt = prev.attempt + 1;

  // Honeypot: a person never fills this hidden field. Pretend success, save nothing.
  if (String(formData.get("website") ?? "").trim() !== "") {
    return { status: "saved", values: emptyValues, errors: {}, attempt };
  }

  // Too fast to be a person (or the timer is missing): ask them to try again.
  const elapsed = Number(formData.get("elapsedMs"));
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    return { status: "too-fast", values, errors: {}, attempt };
  }

  const errors = validateInquiry(values);
  if (Object.keys(errors).length > 0) {
    return { status: "invalid", values, errors, attempt };
  }

  const supabase = createGuestClient();
  if (!supabase) {
    // Demo-only mode: no Supabase settings, so nothing is sent or saved.
    return { status: "demo", values: emptyValues, errors: {}, attempt };
  }

  // Insert without returning rows: guests cannot read the table.
  const { error } = await supabase.from("inquiries").insert({
    name: values.name.trim(),
    email: values.email.trim(),
    visit_date: values.visitDate,
    guests: Number(values.guests),
    item_type: values.itemType,
    consent: true,
  });

  if (error) {
    return { status: "failed", values, errors: {}, attempt };
  }
  return { status: "saved", values: emptyValues, errors: {}, attempt };
}
