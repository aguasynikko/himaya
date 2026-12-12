"use client";

import { useActionState, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { submitInquiry, type InquiryState } from "@/app/(site)/visit-and-book/actions";
import {
  emptyValues,
  itemOptions,
  optionRateText,
  todayInManila,
  validateInquiry,
  type InquiryErrors,
  type InquiryValues,
} from "@/lib/inquiry";

const initialState: InquiryState = { status: "idle", values: emptyValues, errors: {}, attempt: 0 };

const noSubscribe = () => () => {};

/** Room or event to preselect from ?room= or ?for= on the URL. */
function pickFromSearch(search: string): string {
  const params = new URLSearchParams(search);
  const room = params.get("room");
  const forParam = params.get("for");
  const pick = room ?? (forParam === "event" ? "grand-ballroom" : forParam === "chapel" ? "chapel-ceremony" : "");
  return itemOptions.some((o) => o.value === pick) ? pick : "";
}

const fieldOrder: (keyof InquiryValues)[] = ["name", "email", "visitDate", "guests", "itemType", "consent"];

function readForm(form: HTMLFormElement): InquiryValues {
  const fd = new FormData(form);
  const text = (k: string) => String(fd.get(k) ?? "");
  return {
    name: text("name"),
    email: text("email"),
    visitDate: text("visitDate"),
    guests: text("guests"),
    itemType: text("itemType"),
    consent: fd.get("consent") === "on",
  };
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-[14px] leading-snug text-terracotta">
      {message}
    </p>
  );
}

const inputClass =
  "block h-12 w-full min-w-0 max-w-full appearance-none rounded-[10px] border border-hairline bg-[#fbf6ec] px-3.5 text-[16px] text-ink transition-colors duration-200 placeholder:text-ink-soft/60 hover:border-weave-line focus:border-terracotta focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta aria-[invalid=true]:border-terracotta";

/** The demo inquiry form. Saves to Supabase through a Server Action; nothing is kept in the browser. */
export function InquiryForm({ demoMode }: { demoMode: boolean }) {
  const [state, formAction, pending] = useActionState(submitInquiry, initialState);
  const [clientErrors, setClientErrors] = useState<InquiryErrors>({});
  const [chosenType, setItemType] = useState<string | null>(null);
  const search = useSyncExternalStore(noSubscribe, () => window.location.search, () => "");
  const minDate = useSyncExternalStore(noSubscribe, todayInManila, () => undefined);
  const itemType = chosenType ?? pickFromSearch(search);
  const [showForm, setShowForm] = useState(true);
  const [handledAttempt, setHandledAttempt] = useState(0);
  const loadedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // Start the 3-second timer once the form is on screen.
  useEffect(() => {
    loadedAt.current = performance.now();
  }, []);

  // React to each server response once.
  if (state.attempt !== handledAttempt) {
    setHandledAttempt(state.attempt);
    setClientErrors({});
    if (state.status === "saved" || state.status === "demo") {
      setShowForm(false);
      setItemType("");
    } else if (state.values.itemType) {
      setItemType(state.values.itemType);
    }
  }

  useEffect(() => {
    if (state.attempt > 0) statusRef.current?.focus();
  }, [state.attempt]);

  const errors: InquiryErrors = { ...state.errors, ...clientErrors };
  const v = state.values;
  const selected = itemOptions.find((o) => o.value === itemType);
  const selectedRate = selected ? optionRateText(selected) : undefined;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    const form = e.currentTarget;
    const found = validateInquiry(readForm(form));
    setClientErrors(found);
    const elapsed = form.elements.namedItem("elapsedMs") as HTMLInputElement | null;
    if (elapsed) elapsed.value = String(Math.round(performance.now() - loadedAt.current));
    const first = fieldOrder.find((k) => found[k]);
    if (first) {
      e.preventDefault();
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
    }
  }

  function startAgain() {
    loadedAt.current = performance.now();
    setShowForm(true);
  }

  if (!showForm) {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="flex flex-col items-start gap-4 outline-none">
        <svg className="check-draw text-terracotta" width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
          <circle cx="22" cy="22" r="20" fill="none" stroke="currentColor" strokeWidth="2" className="check-ring" />
          <path d="M13 22.5 19.5 29 31 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="check-tick" />
        </svg>
        <p className="font-serif text-[24px] leading-snug">
          {state.status === "demo" ? "Demo mode: nothing was sent or saved." : "Your demo inquiry was saved for our class presentation."}
        </p>
        <p className="text-[16px] leading-relaxed text-ink-soft">This is not a real booking.</p>
        <button type="button" onClick={startAgain} className="btn btn-text -ml-2 min-h-[44px]">
          Send another demo inquiry
        </button>
      </div>
    );
  }

  const describe = (k: keyof InquiryValues) => (errors[k] ? `${k}-error` : undefined);

  return (
    <form
      key={state.attempt}
      ref={formRef}
      action={formAction}
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-5"
    >
      <div ref={statusRef} tabIndex={-1} className="outline-none" aria-live="polite">
        {state.status === "failed" ? (
          <p className="rounded-[10px] border border-terracotta/50 bg-[#f7e9de] px-4 py-3 text-[15px] leading-relaxed text-ink">
            We couldn&apos;t save your demo inquiry just now. Your details are still here. Please try again.
          </p>
        ) : state.status === "too-fast" ? (
          <p className="rounded-[10px] border border-terracotta/50 bg-[#f7e9de] px-4 py-3 text-[15px] leading-relaxed text-ink">
            That was very quick. Please check your details and send again.
          </p>
        ) : state.status === "invalid" ? (
          <p className="text-[15px] text-terracotta">Please fix the fields marked below.</p>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 [&>div]:min-w-0">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-[15px] font-medium">
            Name
          </label>
          <input id="name" name="name" type="text" autoComplete="off" maxLength={100} defaultValue={v.name} aria-invalid={Boolean(errors.name)} aria-describedby={describe("name")} className={inputClass} />
          <FieldError id="name-error" message={errors.name} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-[15px] font-medium">
            Email
          </label>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="off" maxLength={254} defaultValue={v.email} aria-invalid={Boolean(errors.email)} aria-describedby={describe("email")} className={inputClass} />
          <FieldError id="email-error" message={errors.email} />
        </div>
        <div>
          <label htmlFor="visitDate" className="mb-1.5 block text-[15px] font-medium">
            Date
          </label>
          <input id="visitDate" name="visitDate" type="date" min={minDate} defaultValue={v.visitDate} aria-invalid={Boolean(errors.visitDate)} aria-describedby={describe("visitDate")} className={`${inputClass} tabular`} />
          <FieldError id="visitDate-error" message={errors.visitDate} />
        </div>
        <div>
          <label htmlFor="guests" className="mb-1.5 block text-[15px] font-medium">
            Number of guests
          </label>
          <input id="guests" name="guests" type="number" inputMode="numeric" min={1} max={99} step={1} defaultValue={v.guests} aria-invalid={Boolean(errors.guests)} aria-describedby={describe("guests")} className={`${inputClass} tabular`} />
          <FieldError id="guests-error" message={errors.guests} />
        </div>
      </div>

      <div>
        <label htmlFor="itemType" className="mb-1.5 block text-[15px] font-medium">
          Room or event
        </label>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <div className="relative w-full min-w-0 sm:max-w-[340px]">
          <select
            id="itemType"
            name="itemType"
            value={itemType}
            onChange={(e) => setItemType(e.target.value)}
            aria-invalid={Boolean(errors.itemType)}
            aria-describedby={[describe("itemType"), selectedRate ? "itemType-rate" : undefined].filter(Boolean).join(" ") || undefined}
            className={`${inputClass} pr-10`}
          >
            <option value="">Choose one</option>
            {(["Rooms", "Events"] as const).map((group) => (
              <optgroup key={group} label={group}>
                {itemOptions
                  .filter((o) => o.group === group)
                  .map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-soft" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 6l4 4 4-4" />
            </svg>
          </div>
          {selectedRate ? (
            <p id="itemType-rate" className="tabular text-[15px] font-semibold text-ink">
              {selectedRate}
            </p>
          ) : null}
        </div>
        <FieldError id="itemType-error" message={errors.itemType} />
      </div>

      <div>
        <label className="flex min-h-[44px] cursor-pointer items-start gap-3 text-[15px] leading-relaxed">
          <input
            name="consent"
            type="checkbox"
            defaultChecked={v.consent}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={describe("consent")}
            className="mt-1 size-5 shrink-0 accent-terracotta"
          />
          <span>
            I agree that the HIMAYA student team may store these details for an academic demo. They are deleted
            automatically within 30 days.
          </span>
        </label>
        <FieldError id="consent-error" message={errors.consent} />
      </div>

      {/* Spam checks: a hidden field people never fill, and the time taken to fill the form. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <input type="hidden" name="elapsedMs" defaultValue="0" />

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={pending} className="btn btn-book min-w-[200px] disabled:cursor-progress disabled:opacity-80">
          {pending ? "Saving…" : "Send demo inquiry"}
        </button>
        {demoMode ? <p className="text-[14px] text-accent-brown">Demo mode: nothing will be sent or saved.</p> : null}
      </div>
    </form>
  );
}
