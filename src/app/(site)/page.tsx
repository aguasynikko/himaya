import Link from "next/link";
import { bookHref, location, overview, rooms, site } from "@/content/himaya";
import { SitePhoto } from "@/components/SitePhoto";
import { Price } from "@/components/Price";
import { ArrowRight } from "@/components/Icons";
import { WeaveBand } from "@/components/SiteChrome";
import { ArchFrame, ArrowLink, FacilityRow, headerClearance, PageTitle, heroIntroClass } from "@/components/Sections";
import type { ImageSlotId } from "@/content/images";

const teasers: {
  title: string;
  href: string;
  linkLabel: string;
  body: string;
  imageId: ImageSlotId;
  frame: string;
}[] = [
  {
    title: "Dine & Shop",
    href: "/dine-and-shop",
    linkLabel: "Explore Dine & Shop",
    body: "Homegrown restaurants such as Manam, Max's and Cabalen, a fine-dining degustation, and the Heritage Shopping Mall. Entry is free; you pay for what you order.",
    imageId: "dine-dining-hall",
    frame: "aspect-[16/9] rounded-[10px]",
  },
  {
    title: "Culture & Casino",
    href: "/culture-and-casino",
    linkLabel: "Explore Culture & Casino",
    body: "The HIMAYA Grand Theater, the Filipino Art Gallery and monthly workshops that follow the festival calendar. The casino is for guests 21 and over.",
    imageId: "culture-grand-theater",
    frame: "aspect-[4/3] rounded-[10px]",
  },
  {
    title: "Chapel & Events",
    href: "/chapel-and-events",
    linkLabel: "Explore Chapel & Events",
    body: "Sunday Masses and celebrations at the HIMAYA Chapel, with the Grand Ballroom and function rooms for receptions, conferences and expos.",
    imageId: "chapel-chapel",
    frame: "aspect-[3/4] [border-radius:999px_999px_6px_6px]",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className={`hero-ground hero-screen ${headerClearance}`}>
        <div className="grid grid-cols-1 items-center gap-7 px-[var(--spacing-gutter)] pb-12 lg:grid-cols-12 lg:items-start lg:gap-x-6 lg:pb-12">
          <div className="hero-fit lg:order-2 lg:col-span-5 lg:col-start-8">
            <ArchFrame animate>
              <SitePhoto
                id="home-hero"
                priority
                frameClassName="aspect-[5/4] lg:aspect-[4/5] [border-radius:999px_999px_6px_6px]"
                sizes="(min-width: 1024px) 40vw, 460px"
              />
            </ArchFrame>
          </div>

          <div className="flex flex-col gap-6 lg:order-1 lg:col-span-7">
            <PageTitle title={site.tagline} sublabel={`${site.shortName}: ${site.meaning}`} />
            <p className={heroIntroClass} style={{ ["--i" as string]: 2 }}>
              {site.summary}
            </p>
            <div className="hero-rise flex flex-wrap items-center gap-x-4 gap-y-2" style={{ ["--i" as string]: 3 }}>
              <Link href="/stay" className="btn btn-navy px-7">
                See the rooms
              </Link>
              <ArrowLink href="/visit-and-book?for=event#inquiry">Plan an event</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <WeaveBand />

      {/* Rooms */}
      <section aria-labelledby="rooms-heading" className="flex flex-col gap-10 px-[var(--spacing-gutter)] py-16 lg:py-[88px]">
        <div data-reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
          <h2 id="rooms-heading" className="text-[34px] leading-tight lg:text-[48px]">
            Three ways to stay
          </h2>
          <p className="max-w-[420px] text-[16px] leading-relaxed text-ink-soft">
            {site.craft} in every room. Rates shown are proposed, per night.
          </p>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-10 p-0 md:grid-cols-3">
          {rooms.map((room, i) => (
            <li key={room.id} data-reveal style={{ ["--i" as string]: i }}>
              <Link href={`/stay#${room.id}`} className="zoom-parent flex flex-col gap-4 no-underline">
                <SitePhoto id={room.imageId} zoomable frameClassName="aspect-[4/3] rounded-[10px]" sizes="(min-width: 768px) 30vw, 100vw" />
                <div className="flex items-start justify-between gap-4 border-t border-hairline pt-3.5">
                  <h3 className="text-[24px] leading-tight lg:text-[26px]">{room.name}</h3>
                  <Price rate={room.rate} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Facilities overview */}
      <section aria-labelledby="overview-heading" className="weave-navy on-navy px-[var(--spacing-gutter)] py-16 lg:py-[88px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-6">
          <div data-reveal className="flex flex-col gap-5 lg:col-span-4">
            <h2 id="overview-heading" className="text-[34px] leading-[1.1] lg:text-[48px]">
              One coast, many reasons to stay
            </h2>
            <p className="text-[16px] leading-relaxed text-on-navy-soft">
              Free for hotel guests where marked. Food and drinks are charged separately. All prices are proposed.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {overview.map((item, i) => (
              <FacilityRow key={item.name} item={item} index={Math.floor(i / 2)} stacked />
            ))}
          </div>
        </div>
      </section>

      {/* Around the resort */}
      <section aria-labelledby="around-heading" className="flex flex-col gap-14 px-[var(--spacing-gutter)] py-16 lg:gap-20 lg:py-[96px]">
        <h2 id="around-heading" data-reveal className="text-[34px] leading-tight lg:text-[48px]">
          Around the resort
        </h2>
        {teasers.map((t, i) => (
          <article
            key={t.href}
            className="zoom-parent grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-x-6"
          >
            <div
              data-reveal
              className={`md:col-span-6 ${i % 2 === 1 ? "md:order-2 md:col-start-7" : ""} ${t.imageId === "chapel-chapel" ? "mx-auto w-full max-w-[340px] md:col-span-4 md:col-start-2" : ""}`}
            >
              <SitePhoto id={t.imageId} zoomable frameClassName={t.frame} sizes="(min-width: 768px) 45vw, 100vw" />
            </div>
            <div
              data-reveal
              style={{ ["--i" as string]: 1 }}
              className={`flex flex-col gap-4 md:col-span-5 ${i % 2 === 1 ? "md:order-1 md:col-start-1" : "md:col-start-8"}`}
            >
              <h3 className="text-[28px] leading-tight lg:text-[36px]">{t.title}</h3>
              <p className="max-w-[460px] text-[16px] leading-relaxed text-ink-soft lg:text-[17px]">{t.body}</p>
              <ArrowLink href={t.href} className="-ml-2">
                {t.linkLabel}
              </ArrowLink>
            </div>
          </article>
        ))}
      </section>

      {/* Visit */}
      <section aria-labelledby="visit-heading" className="border-t border-hairline bg-rattan-deep/60 px-[var(--spacing-gutter)] py-16 lg:py-20">
        <div data-reveal className="mx-auto flex max-w-[680px] flex-col items-center gap-7 text-center">
          <div className="flex flex-col items-center gap-4">
            <h2 id="visit-heading" className="text-[34px] leading-tight lg:text-[44px]">
              Find us in Subic Bay
            </h2>
            <p className="text-[16px] leading-relaxed text-ink-soft">{location.addressOneLine}.</p>
            <p className="text-[14px] leading-relaxed text-accent-brown">{location.proposalNote}</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link href={bookHref} className="btn btn-book">
              Book a stay
              <ArrowRight />
            </Link>
            <ArrowLink href="/visit-and-book">See the location</ArrowLink>
          </div>
        </div>
      </section>
    </>
  );
}
