import type { Metadata } from "next";
import Image from "next/image";
import { location, nav } from "@/content/himaya";
import { WeaveBand } from "@/components/SiteChrome";
import { ArrowLink, PageHero } from "@/components/Sections";
import { InquiryForm } from "@/components/InquiryForm";
import { supabaseEnv } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: "Visit & Book",
  description:
    "Where the proposed HIMAYA resort would stand in Subic Bay Freeport Zone, and a student demo inquiry form. Concept website; no real bookings are taken.",
};

const page = nav[4];
const { lat, lng } = location;
const mapEmbed = `https://www.google.com/maps?q=${lat},${lng}&z=15&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

const sitePhotos = [
  { src: "/site/sbma-site-2.jpg", w: 754, h: 307, alt: "The proposed site today, photo 1 of 3 from the SBMA listing" },
  { src: "/site/sbma-site-1.jpg", w: 828, h: 312, alt: "The proposed site today, photo 2 of 3 from the SBMA listing" },
  { src: "/site/sbma-site-3.jpg", w: 828, h: 284, alt: "The proposed site today, photo 3 of 3 from the SBMA listing" },
];

export default function VisitAndBookPage() {
  const demoMode = supabaseEnv() === null;

  return (
    <>
      <PageHero
        title={page.label}
        intro={
          <>
            <address className="not-italic">
              {location.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="text-[15px] leading-relaxed text-accent-brown">{location.proposalNote}</p>
          </>
        }
        actions={
          <>
            <a href="#inquiry" className="btn btn-book px-7">
              Send a demo inquiry
            </a>
            <ArrowLink href={mapLink}>Open in Maps</ArrowLink>
          </>
        }
        asideRatio={{ sm: 1.14, lg: 1.45 }}
        wideAside
        asideBelow={40}
        aside={
          <div className="hero-rise" style={{ ["--i" as string]: 1 }}>
            <div className="weave-frame rounded-[14px] p-3">
              <div className="photo-frame aspect-[4/3] rounded-[8px] bg-rattan-deeper lg:aspect-[16/10]">
              <iframe
                title={`Map pinned at the proposed site, ${lat}, ${lng}`}
                src={mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
              </div>
            </div>
            <p className="tabular px-1 pt-3 text-[13px] text-ink-soft">
              Pinned at {lat}, {lng}.
            </p>
          </div>
        }
      />

      <WeaveBand />

      {/* The proposed site today */}
      <section aria-labelledby="site-heading" className="flex flex-col gap-10 px-[var(--spacing-gutter)] py-16 lg:py-[88px]">
        <div data-reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
          <h2 id="site-heading" className="text-[34px] leading-tight lg:text-[48px]">
            The proposed site today
          </h2>
          <p className="max-w-[460px] text-[16px] leading-relaxed text-ink-soft">
            The Former Tourism Complex as listed by the Subic Bay Metropolitan Authority. HIMAYA would be built here if
            the lease and approvals go through.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-x-6">
          <figure data-reveal className="m-0 flex flex-col gap-2 lg:col-span-7">
            <div className="overflow-hidden rounded-[10px] border border-hairline bg-white">
              <Image src="/site/sbma-lot-plan.jpg" alt="SBMA lot plan of the proposed site" width={833} height={533} sizes="(min-width: 1024px) 55vw, 100vw" className="h-auto w-full" />
            </div>
            <figcaption className="text-[13px] text-ink-soft">Lot plan.</figcaption>
          </figure>
          <div className="flex flex-col gap-6 lg:col-span-5">
            <figure data-reveal style={{ ["--i" as string]: 1 }} className="m-0 flex flex-col gap-2">
              <div className="overflow-hidden rounded-[10px] border border-hairline bg-white">
                <Image src="/site/sbma-location-map.jpg" alt="SBMA location map marking the proposed site in the Subic Bay Freeport Zone" width={756} height={419} sizes="(min-width: 1024px) 40vw, 100vw" className="h-auto w-full" />
              </div>
              <figcaption className="text-[13px] text-ink-soft">Location map.</figcaption>
            </figure>
            <dl data-reveal style={{ ["--i" as string]: 2 }} className="m-0 grid grid-cols-[auto_1fr] gap-x-6 text-[15px]">
              {[
                ["Lot area", location.listing.landArea],
                ["Building floor area", location.listing.floorArea],
                ["Intended industry", location.listing.intendedIndustry],
              ].map(([k, val]) => (
                <div key={k} className="col-span-2 grid grid-cols-subgrid border-t border-hairline py-3">
                  <dt className="text-ink-soft">{k}</dt>
                  <dd className="m-0 font-semibold">{val}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {sitePhotos.map((p, i) => (
            <figure key={p.src} data-reveal style={{ ["--i" as string]: i }} className="m-0">
              <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(min-width: 768px) 30vw, 100vw" className="aspect-[8/3] h-auto w-full rounded-[10px] object-cover" />
            </figure>
          ))}
        </div>
        <p className="text-[13px] text-ink-soft">Photo and plan: {location.listing.source}.</p>
      </section>

      {/* Inquiry */}
      <section id="inquiry" aria-labelledby="inquiry-heading" className="weave-navy scroll-mt-4 px-[var(--spacing-gutter)] py-16 lg:py-[88px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-6">
          <div data-reveal className="on-navy flex flex-col gap-5 lg:col-span-4">
            <h2 id="inquiry-heading" className="text-[34px] leading-[1.1] lg:text-[48px]">
              Send a demo inquiry
            </h2>
            <p className="text-[16px] leading-relaxed text-on-navy-soft">
              Ask about a room, an event space or a chapel ceremony. Our team sees it on the reservations desk during the
              class presentation.
            </p>
          </div>
          <div className="weave-frame rounded-[16px] p-3 lg:col-span-8">
            <div className="rounded-[10px] bg-rattan px-5 py-7 text-ink sm:px-8 sm:py-9">
              <p className="mb-7 rounded-[10px] border border-hairline bg-rattan-deep/70 px-4 py-3 text-[15px] leading-relaxed">
                Student demo. This is not a real booking and no one will contact you. Please use a test name and email,
                not your real details.
              </p>
              <InquiryForm demoMode={demoMode} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
