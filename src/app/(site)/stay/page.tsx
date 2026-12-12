import type { Metadata } from "next";
import Link from "next/link";
import { bookHref, nav, rooms, site, wellness } from "@/content/himaya";
import { SitePhoto } from "@/components/SitePhoto";
import { Price } from "@/components/Price";
import { ArrowRight, ParolMark } from "@/components/Icons";
import { WeaveBand } from "@/components/SiteChrome";
import { ArrowLink, PageTitle, headerClearance, heroIntroClass } from "@/components/Sections";
import { WellnessShowcase } from "@/components/WellnessShowcase";

export const metadata: Metadata = {
  title: "Stay",
  description:
    "Proposed rooms at HIMAYA Grand Resort & Casino: Heritage Deluxe Room, Family Suite and Executive VIP Villa, with pool, gym, kids' playground and spa. Concept website; rates are proposed.",
};

const stayNav = nav[0];

export default function StayPage() {
  return (
    <>
      <section className={`hero-ground hero-screen ${headerClearance}`}>
        <div className="grid grid-cols-1 items-center gap-7 px-[var(--spacing-gutter)] pb-12 lg:grid-cols-12 lg:items-start lg:gap-x-6 lg:pb-12">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <PageTitle title={stayNav.label} filipino={stayNav.filipino} />
            <p className={heroIntroClass} style={{ ["--i" as string]: 2 }}>
              Three room types, each finished in contemporary Filipino craft: {site.craft.toLowerCase()}. Hotel guests use
              the pool, gym and kids&apos; playground for free.
            </p>
            <div className="hero-rise flex flex-wrap items-center gap-x-4 gap-y-2" style={{ ["--i" as string]: 3 }}>
              <Link href={bookHref} className="btn btn-book px-7">
                Book a stay
                <ArrowRight />
              </Link>
              <ArrowLink href="#wellness">Pool, gym and spa</ArrowLink>
            </div>
          </div>

          {/* Rate card: a navy capiz-window plate in a woven frame */}
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="weave-frame hero-arch arch rate-arch mx-auto max-w-[520px]">
              <div className="weave-navy on-navy flex flex-col px-6 pb-6 pt-[max(56px,20%)] sm:px-9 sm:pt-[max(64px,20%)] lg:pt-14 [@media(min-width:1024px)_and_(max-height:760px)]:pb-4 [@media(min-width:1024px)_and_(max-height:760px)]:pt-10">
                <p className="text-center font-serif text-[24px] leading-tight text-gold sm:text-[28px] [@media(min-width:1024px)_and_(max-height:760px)]:text-[24px]">Nightly rates</p>
                <p className="mb-5 mt-1 text-center text-[13px] text-on-navy-soft [@media(min-width:1024px)_and_(max-height:760px)]:mb-2">Proposed, per night</p>
                <ul className="m-0 flex list-none flex-col p-0">
                  {rooms.map((room) => (
                    <li key={room.id} className="border-t border-gold/40 first:border-t-0">
                      <a
                        href={`#${room.id}`}
                        className="flex min-h-[52px] flex-col items-start gap-1 py-2.5 [@media(min-width:1024px)_and_(max-height:760px)]:min-h-0 [@media(min-width:1024px)_and_(max-height:760px)]:py-1.5 text-on-navy no-underline hover:text-gold sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                      >
                        <span className="flex items-center gap-2.5 font-serif text-[18px] leading-snug sm:whitespace-nowrap sm:text-[19px] lg:whitespace-normal">
                          <ParolMark className="shrink-0 text-gold" />
                          {room.name}
                        </span>
                        <span className="pl-[22px] sm:pl-0">
                          <Price rate={room.rate} tone="navy" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WeaveBand />

      {/* Rooms */}
      <section aria-label="Rooms" className="flex flex-col gap-16 px-[var(--spacing-gutter)] py-16 lg:gap-24 lg:py-[96px]">
        {rooms.map((room, i) => (
          <article
            key={room.id}
            id={room.id}
            aria-labelledby={`${room.id}-name`}
            className="zoom-parent grid scroll-mt-6 grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-x-6"
          >
            <div data-reveal className={`md:col-span-7 ${i % 2 === 1 ? "md:order-2 md:col-start-6" : ""}`}>
              <SitePhoto id={room.imageId} zoomable frameClassName="aspect-[4/3] rounded-[10px]" sizes="(min-width: 768px) 55vw, 100vw" />
            </div>
            <div
              data-reveal
              style={{ ["--i" as string]: 1 }}
              className={`flex flex-col gap-5 md:col-span-4 ${i % 2 === 1 ? "md:order-1 md:col-start-1" : "md:col-start-9"}`}
            >
              <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
                <h2 id={`${room.id}-name`} className="text-[30px] leading-[1.1] lg:text-[38px]">
                  {room.name}
                </h2>
              </div>
              <Price rate={room.rate} align="start" size="lg" />
              <p className="text-[16px] leading-relaxed text-ink-soft lg:text-[17px]">{room.description}</p>
              <ArrowLink href={`/visit-and-book?room=${room.id}#inquiry`} className="-ml-2">
                Ask about this room
              </ArrowLink>
            </div>
          </article>
        ))}
      </section>

      {/* Wellness and recreation */}
      <section
        id="wellness"
        aria-labelledby="wellness-heading"
        className="weave-navy on-navy scroll-mt-6 px-[var(--spacing-gutter)] py-16 lg:py-[88px]"
      >
        <WellnessShowcase
          items={wellness}
          intro={
            <>
              <h2 id="wellness-heading" className="text-[34px] leading-[1.1] lg:text-[48px]">
                Wellness and recreation
              </h2>
              <p className="text-[16px] leading-relaxed text-on-navy-soft">
                Included for hotel guests where marked. Spa prices depend on the treatment. All prices are proposed.
              </p>
            </>
          }
        />
      </section>

      {/* Close */}
      <section aria-labelledby="plan-heading" className="px-[var(--spacing-gutter)] py-16 lg:py-20">
        <div data-reveal className="mx-auto flex max-w-[680px] flex-col items-center gap-7 text-center">
          <div className="flex flex-col items-center gap-4">
            <h2 id="plan-heading" className="text-[34px] leading-tight lg:text-[44px]">
              Plan your stay
            </h2>
            <p className="text-[16px] leading-relaxed text-ink-soft">
              Choose a room and a date on the inquiry form. It is a student demo, so no booking is made.
            </p>
          </div>
          <Link href={bookHref} className="btn btn-book w-fit">
            Book a stay
            <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
