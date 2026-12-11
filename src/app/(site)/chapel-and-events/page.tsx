import type { Metadata } from "next";
import Link from "next/link";
import { chapel, nav, venues } from "@/content/himaya";
import { SitePhoto } from "@/components/SitePhoto";
import { Price } from "@/components/Price";
import { ArrowRight, ParolMark } from "@/components/Icons";
import { WeaveBand } from "@/components/SiteChrome";
import { CloseBand } from "@/components/CloseBand";
import { ArchFrame, ArrowLink, PageHero } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Chapel & Events",
  description:
    "The proposed HIMAYA Chapel for Masses, weddings and baptisms, and the Grand Ballroom and function rooms for events. Concept website; prices are proposed.",
};

const page = nav[3];

export default function ChapelAndEventsPage() {
  return (
    <>
      <PageHero
        title={page.label}
        filipino={page.filipino}
        intro={
          <p>
            A Catholic chapel on the resort grounds for Sunday Masses and family celebrations, and a ballroom and function
            rooms for receptions, conferences and expos.
          </p>
        }
        actions={
          <>
            <Link href="/visit-and-book?for=event#inquiry" className="btn btn-book px-7">
              Plan an event
              <ArrowRight />
            </Link>
            <ArrowLink href="#events">Ballroom and rooms</ArrowLink>
          </>
        }
        asideRatio={{ sm: 1.25, lg: 0.75 }}
        aside={
          <div>
            <ArchFrame animate>
              <SitePhoto
                id="chapel-chapel"
                priority
                frameClassName="aspect-[5/4] lg:aspect-[3/4] [border-radius:999px_999px_6px_6px]"
                sizes="(min-width: 1024px) 30vw, 380px"
              />
            </ArchFrame>
          </div>
        }
      />

      <WeaveBand />

      {/* Chapel */}
      <section aria-labelledby="chapel-heading" className="px-[var(--spacing-gutter)] py-16 lg:py-[96px]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-x-6">
          <div data-reveal className="flex flex-col gap-5 md:col-span-5">
            <h2 id="chapel-heading" className="text-[34px] leading-tight lg:text-[48px]">
              {chapel.name}
            </h2>
            <p className="text-[16px] leading-relaxed text-ink-soft lg:text-[17px]">
              {chapel.detail} Guests, families and resort staff can attend without leaving the complex.
            </p>
            <p className="text-[18px] font-semibold">{chapel.access}</p>
            <p className="text-[15px] leading-relaxed text-accent-brown">Mass schedules are not set yet.</p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:col-span-6 md:col-start-7">
            {[
              { title: "Worship", items: chapel.services },
              { title: "Celebrations", items: chapel.celebrations },
            ].map((col, ci) => (
              <div key={col.title} data-reveal style={{ ["--i" as string]: ci }}>
                <h3 className="mb-2 text-[24px] leading-tight lg:text-[28px]">{col.title}</h3>
                <ul className="m-0 list-none p-0">
                  {col.items.map((it) => (
                    <li key={it} className="flex items-center gap-3 border-t border-hairline py-3.5 text-[17px]">
                      <ParolMark className="shrink-0 text-terracotta" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div data-reveal className="flex flex-col gap-3 sm:col-span-2">
              <p className="text-[16px] leading-relaxed text-ink-soft">{chapel.packageNote}</p>
              <ArrowLink href="/visit-and-book?for=chapel#inquiry" className="-ml-2">
                Ask about a chapel ceremony
              </ArrowLink>
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section id="events" aria-labelledby="events-heading" className="weave-navy on-navy scroll-mt-6 px-[var(--spacing-gutter)] py-16 lg:py-[88px]">
        <div className="flex flex-col gap-10">
          <div data-reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
            <h2 id="events-heading" className="text-[34px] leading-[1.1] lg:text-[48px]">
              Grand Ballroom and function rooms
            </h2>
            <p className="max-w-[440px] text-[16px] leading-relaxed text-on-navy-soft">
              Flexible, tech-ready halls and rooms for meetings, conferences and celebrations. Prices are proposed, per
              event.
            </p>
          </div>
          <div data-reveal>
            <SitePhoto id="events-grand-ballroom" frameClassName="aspect-[16/9] rounded-[10px]" sizes="100vw" />
          </div>
          <ul className="m-0 grid list-none grid-cols-1 gap-x-10 p-0 md:grid-cols-3">
            {venues.map((v, i) => (
              <li key={v.id} data-reveal style={{ ["--i" as string]: i }} className="flex flex-col gap-3 border-t border-gold/45 py-5">
                <h3 className="text-[26px] leading-tight">{v.name}</h3>
                <Price rate={v.rate} tone="navy" align="start" size="lg" />
                <p className="text-[15px] leading-relaxed text-on-navy-soft">{v.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CloseBand
        id="events-close"
        title="Plan an event"
        body="Choose the ballroom, a function room or a chapel ceremony on the inquiry form. It is a student demo, so no booking is made."
        href="/visit-and-book?for=event#inquiry"
        action="Plan an event"
      />
    </>
  );
}
