"use client";

import { useState } from "react";
import type { WellnessItem } from "@/content/himaya";
import { Price } from "./Price";
import { ParolMark } from "./Icons";
import { SitePhoto } from "./SitePhoto";

/**
 * Wellness list with one photo frame that follows it on wide screens:
 * pointing at or tabbing to a row fades the frame to that facility.
 * Nothing moves on its own, and every row stays visible, so it is not a carousel.
 * On phones and tablets each row shows its own photo instead.
 */
export function WellnessShowcase({ items, intro }: { items: WellnessItem[]; intro: React.ReactNode }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-6">
      <div className="flex flex-col gap-5 lg:col-span-4">
        <div data-reveal className="flex flex-col gap-5">
          {intro}
        </div>

        {/* Wide screens: one frame, crossfading between the four photos. */}
        <div data-reveal style={{ ["--i" as string]: 1 }} className="relative mt-3 hidden aspect-[4/3] lg:block">
          {items.map((item, i) => (
            <div
              key={item.imageId}
              aria-hidden={i !== active}
              className={`absolute inset-0 transition-opacity duration-500 ease-[var(--ease-woven)] ${i === active ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <SitePhoto id={item.imageId} frameClassName="h-full rounded-[10px]" sizes="(min-width: 1024px) 32vw, 1px" />
            </div>
          ))}
        </div>
      </div>

      <ul className="m-0 list-none p-0 lg:col-span-7 lg:col-start-6">
        {items.map((item, i) => {
          const isActive = i === active;
          return (
            <li
              key={item.name}
              data-reveal
              style={{ ["--i" as string]: i }}
              onMouseEnter={() => setActive(i)}
              className="border-t border-gold/45 py-5"
            >
              {/* Phones and tablets: each row carries its own photo. */}
              <div className="mb-4 max-w-[520px] lg:hidden">
                <SitePhoto id={item.imageId} frameClassName="aspect-[16/9] rounded-[10px]" sizes="(min-width: 640px) 520px, 100vw" />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div className="flex gap-3">
                  <ParolMark
                    className={`mt-[5px] hidden shrink-0 transition-colors duration-200 lg:block ${isActive ? "text-gold" : "text-gold/25"}`}
                  />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-sans text-[16px] font-semibold leading-snug">
                      {/* The button only drives the photo frame on wide screens; it is a plain heading elsewhere. */}
                      <button
                        type="button"
                        onFocus={() => setActive(i)}
                        onClick={() => setActive(i)}
                        aria-pressed={isActive}
                        aria-label={`${item.name}, show photo`}
                        className={`hidden min-h-[28px] cursor-default text-left font-semibold transition-colors duration-200 lg:inline ${isActive ? "text-gold" : "text-on-navy"} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold`}
                      >
                        {item.name}
                      </button>
                      <span className="lg:hidden">{item.name}</span>
                    </h3>
                    {item.detail ? <p className="text-[15px] leading-relaxed text-on-navy-soft">{item.detail}</p> : null}
                    {item.access ? <p className="text-[15px] leading-relaxed">{item.access}</p> : null}
                  </div>
                </div>
                {item.rate ? (
                  <div className="shrink-0 lg:pl-0">
                    <Price rate={item.rate} note={item.rateNote} tone="navy" align="start" />
                  </div>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
