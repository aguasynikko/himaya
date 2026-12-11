"use client";

import { useMemo, useState, useTransition } from "react";
import { itemLabel, itemOptions, type ItemType } from "@/lib/inquiry";
import { deleteAllDemo, deleteInquiry, setStatus, type DeskResult } from "./actions";

export type DeskRow = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  visit_date: string;
  guests: number;
  item_type: ItemType;
  status: "new" | "confirmed" | "declined";
};

const STATUS_LABEL = { new: "New", confirmed: "Confirmed", declined: "Declined" } as const;
const STATUSES = ["new", "confirmed", "declined"] as const;

const received = new Intl.DateTimeFormat("en-PH", {
  timeZone: "Asia/Manila",
  dateStyle: "medium",
  timeStyle: "short",
});
const visitDay = new Intl.DateTimeFormat("en-PH", { timeZone: "UTC", dateStyle: "medium" });

const selectClass =
  "min-h-[44px] rounded-[10px] border border-hairline bg-[#fbf6ec] px-3 text-[15px] focus:border-terracotta focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta";

export function DeskTable({ rows }: { rows: DeskRow[] }) {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [confirming, setConfirming] = useState<string | null>(null); // row id, or "all"
  const [message, setMessage] = useState<DeskResult | null>(null);
  const [pending, startTransition] = useTransition();

  const counts = useMemo(() => {
    const c = { new: 0, confirmed: 0, declined: 0 };
    rows.forEach((r) => (c[r.status] += 1));
    return c;
  }, [rows]);

  const visible = rows.filter(
    (r) => (statusFilter === "all" || r.status === statusFilter) && (typeFilter === "all" || r.item_type === typeFilter),
  );

  function run(action: () => Promise<DeskResult>) {
    startTransition(async () => {
      const result = await action();
      setConfirming(null);
      setMessage(result.ok && !result.message ? null : result);
    });
  }

  return (
    <div className="flex flex-col gap-5" aria-busy={pending}>
      {/* Counts per status */}
      <dl className="m-0 flex flex-wrap gap-3">
        {STATUSES.map((s) => (
          <div key={s} className="flex items-baseline gap-2 rounded-[10px] border border-hairline bg-rattan-deep/60 px-4 py-2.5">
            <dt className="text-[14px] text-ink-soft">{STATUS_LABEL[s]}</dt>
            <dd className="tabular m-0 text-[20px] font-semibold">{counts[s]}</dd>
          </div>
        ))}
      </dl>

      {/* Filters and bulk delete */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-wrap gap-4">
          <label className="flex flex-col gap-1 text-[14px] font-medium">
            Status
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={selectClass}>
              <option value="all">All statuses</option>
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {STATUS_LABEL[s]}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-[14px] font-medium">
            Room or event
            <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className={selectClass}>
              <option value="all">All types</option>
              {itemOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        {rows.length > 0 ? (
          confirming === "all" ? (
            <div role="group" aria-label="Confirm delete all" className="flex flex-wrap items-center gap-3 rounded-[10px] border border-terracotta/50 bg-[#f7e9de] px-4 py-2.5">
              <span className="text-[15px]">
                Delete all {rows.length} demo {rows.length === 1 ? "inquiry" : "inquiries"}? This cannot be undone.
              </span>
              <button type="button" disabled={pending} onClick={() => run(deleteAllDemo)} className="btn btn-book min-h-[40px] px-4 py-2 text-[14px]">
                Delete all
              </button>
              <button type="button" onClick={() => setConfirming(null)} className="btn btn-text min-h-[40px] text-[14px]">
                Cancel
              </button>
            </div>
          ) : (
            <button type="button" onClick={() => setConfirming("all")} className="btn btn-text min-h-[44px] text-terracotta">
              Delete all demo inquiries
            </button>
          )
        ) : null}
      </div>

      <div aria-live="polite">
        {message ? (
          <p className={`rounded-[10px] px-4 py-2.5 text-[15px] ${message.ok ? "bg-rattan-deep" : "border border-terracotta/50 bg-[#f7e9de]"}`}>
            {message.message}
          </p>
        ) : null}
      </div>

      {rows.length === 0 ? (
        <p className="rounded-[10px] border border-dashed border-hairline px-5 py-10 text-center text-[16px] text-ink-soft">
          No inquiries yet.
        </p>
      ) : visible.length === 0 ? (
        <p className="rounded-[10px] border border-dashed border-hairline px-5 py-10 text-center text-[16px] text-ink-soft">
          No inquiries match these filters.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-[10px] border border-hairline bg-[#fbf6ec]">
          <table className="w-full min-w-[880px] border-collapse text-left text-[15px]">
            <caption className="sr-only">Demo inquiries, newest first. Times are Philippine time.</caption>
            <thead className="bg-rattan-deep text-[13px] uppercase tracking-[0.06em] text-ink-soft">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Received (PHT)</th>
                <th scope="col" className="px-4 py-3 font-medium">Name</th>
                <th scope="col" className="px-4 py-3 font-medium">Email</th>
                <th scope="col" className="px-4 py-3 font-medium">Visit date</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">Guests</th>
                <th scope="col" className="px-4 py-3 font-medium">Room or event</th>
                <th scope="col" className="px-4 py-3 font-medium">Status</th>
                <th scope="col" className="px-4 py-3 font-medium"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {visible.map((r) => (
                <tr key={r.id} className="border-t border-hairline align-middle">
                  <td className="tabular whitespace-nowrap px-4 py-3 text-ink-soft">{received.format(new Date(r.created_at))}</td>
                  <td className="px-4 py-3 font-semibold">{r.name}</td>
                  <td className="break-all px-4 py-3">{r.email}</td>
                  <td className="tabular whitespace-nowrap px-4 py-3">{visitDay.format(new Date(`${r.visit_date}T00:00:00Z`))}</td>
                  <td className="tabular px-4 py-3 text-right">{r.guests}</td>
                  <td className="px-4 py-3">{itemLabel[r.item_type] ?? r.item_type}</td>
                  <td className="px-4 py-3">
                    <select
                      aria-label={`Status for ${r.name}`}
                      value={r.status}
                      disabled={pending}
                      onChange={(e) => {
                        const next = e.target.value;
                        run(() => setStatus(r.id, next));
                      }}
                      className={`${selectClass} min-w-[130px]`}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {STATUS_LABEL[s]}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    {confirming === r.id ? (
                      <span role="group" aria-label={`Confirm delete for ${r.name}`} className="inline-flex items-center gap-2">
                        <button type="button" disabled={pending} onClick={() => run(() => deleteInquiry(r.id))} className="btn btn-book min-h-[40px] px-3 py-1.5 text-[14px]">
                          Delete
                        </button>
                        <button type="button" onClick={() => setConfirming(null)} className="btn btn-text min-h-[40px] text-[14px]">
                          Cancel
                        </button>
                      </span>
                    ) : (
                      <button type="button" onClick={() => setConfirming(r.id)} className="btn btn-text min-h-[44px] text-[14px] text-terracotta">
                        Delete<span className="sr-only"> inquiry from {r.name}</span>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
