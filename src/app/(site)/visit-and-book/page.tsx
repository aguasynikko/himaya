import type { Metadata } from "next";
import { location, nav } from "@/content/himaya";
import { WeaveBand } from "@/components/SiteChrome";
import { ArrowLink, PageHero } from "@/components/Sections";
import { InquiryForm } from "@/components/InquiryForm";
import { supabaseEnv } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: "Visit & Book",
  description:
    "Find HIMAYA Grand Resort & Casino in Subic Bay Freeport Zone, Zambales, and send an inquiry about a room, an event space or a chapel ceremony.",
};

const page = nav[4];
const { lat, lng } = location;
const mapEmbed = `https://www.google.com/maps?q=${lat},${lng}&z=15&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;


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
          </>
        }
        actions={
          <>
            <a href="#inquiry" className="btn btn-book px-7">
              Send an inquiry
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
                title={`Map of HIMAYA Grand Resort & Casino, ${lat}, ${lng}`}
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

      {/* Inquiry */}
      <section id="inquiry" aria-labelledby="inquiry-heading" className="weave-navy scroll-mt-4 px-[var(--spacing-gutter)] py-16 lg:py-[88px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-6">
          <div data-reveal className="on-navy flex flex-col gap-5 lg:col-span-4">
            <h2 id="inquiry-heading" className="text-[34px] leading-[1.1] lg:text-[48px]">
              Send an inquiry
            </h2>
            <p className="text-[16px] leading-relaxed text-on-navy-soft">
              Ask about a room, an event space or a chapel ceremony.
            </p>
          </div>
          <div className="weave-frame rounded-[16px] p-3 lg:col-span-8">
            <div className="rounded-[10px] bg-rattan px-5 py-7 text-ink sm:px-8 sm:py-9">
              <InquiryForm demoMode={demoMode} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
