import type { Metadata } from "next";
import { casino, gallery, nav, theater, workshops, type Facility } from "@/content/himaya";
import { SitePhoto } from "@/components/SitePhoto";
import { Price } from "@/components/Price";
import { ArrowRight, ParolMark } from "@/components/Icons";
import { WeaveBand } from "@/components/SiteChrome";
import { CloseBand } from "@/components/CloseBand";
import { ArchFrame, ArrowLink, PageHero } from "@/components/Sections";
import type { ImageSlotId } from "@/content/images";

export const metadata: Metadata = {
  title: "Culture & Casino",
  description:
    "The proposed HIMAYA Grand Theater, Filipino Art Gallery, monthly cultural workshops and a casino for guests 21 and over. Concept website; prices are proposed.",
};

const page = nav[2];

/** A facility with its photo above the text. */
function Feature({ item, imageId, id }: { item: Facility; imageId: ImageSlotId; id: string }) {
  return (
    <article aria-labelledby={id} className="zoom-parent flex flex-col gap-5">
      <div data-reveal>
        <SitePhoto id={imageId} zoomable frameClassName="aspect-[16/10] rounded-[10px]" sizes="(min-width: 768px) 55vw, 100vw" />
      </div>
      <div data-reveal style={{ ["--i" as string]: 1 }} className="flex flex-col gap-4">
        <h2 id={id} className="border-b border-hairline pb-4 text-[30px] leading-[1.1] lg:text-[38px]">
          {item.name}
        </h2>
        {item.access ? <p className="text-[18px] font-semibold">{item.access}</p> : null}
        {item.detail ? <p className="text-[16px] leading-relaxed text-ink-soft lg:text-[17px]">{item.detail}</p> : null}
      </div>
    </article>
  );
}

export default function CultureAndCasinoPage() {
  return (
    <>
      <PageHero
        title={page.label}
        filipino={page.filipino}
        intro={
          <p>
            Filipino musicals and concerts, a gallery of local work, and hands-on workshops that follow the festival
            calendar. A casino for guests 21 and over sits apart from the family spaces.
          </p>
        }
        actions={
          <>
            <a href="#workshops" className="btn btn-navy px-7">
              See the workshops
              <ArrowRight />
            </a>
            <ArrowLink href="#casino">About the casino</ArrowLink>
          </>
        }
        aside={
          <ArchFrame animate>
            <SitePhoto
              id="culture-grand-theater"
              priority
              frameClassName="aspect-[5/4] lg:aspect-[4/5] [border-radius:999px_999px_6px_6px]"
              sizes="(min-width: 1024px) 40vw, 460px"
            />
          </ArchFrame>
        }
      />

      <WeaveBand />

      {/* The theater photo leads the page hero, so the theater sits here as text beside the gallery. */}
      <section aria-label="Theater and gallery" className="grid grid-cols-1 gap-12 px-[var(--spacing-gutter)] py-16 md:grid-cols-12 md:gap-x-6 lg:py-[96px]">
        <article aria-labelledby="theater-heading" data-reveal className="flex flex-col gap-5 md:col-span-4">
          <h2 id="theater-heading" className="border-b border-hairline pb-4 text-[30px] leading-[1.1] lg:text-[38px]">
            {theater.name}
          </h2>
          {theater.rate ? <Price rate={theater.rate} note={theater.rateNote} align="start" size="lg" /> : null}
          <p className="text-[16px] leading-relaxed text-ink-soft lg:text-[17px]">{theater.detail}</p>
        </article>
        <div className="md:col-span-7 md:col-start-6">
          <Feature item={gallery} imageId="culture-art-gallery" id="gallery-heading" />
        </div>
      </section>

      {/* Monthly workshops */}
      <section id="workshops" aria-labelledby="workshops-heading" className="weave-navy on-navy scroll-mt-6 px-[var(--spacing-gutter)] py-16 lg:py-[88px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-6">
          <div data-reveal className="flex flex-col gap-5 lg:col-span-5">
            <h2 id="workshops-heading" className="text-[34px] leading-[1.1] lg:text-[48px]">
              {workshops.name}
            </h2>
            <p className="text-[16px] leading-relaxed text-on-navy-soft">{workshops.detail}</p>
            <Price rate={workshops.rate} tone="navy" align="start" size="lg" />
            <div className="mt-2 max-w-[420px]">
              <SitePhoto id="culture-workshop" frameClassName="aspect-[4/3] rounded-[10px]" sizes="(min-width: 1024px) 30vw, 100vw" />
            </div>
          </div>
          <ul className="m-0 list-none p-0 lg:col-span-6 lg:col-start-7">
            {workshops.examples.map((w, i) => (
              <li key={w.name} data-reveal style={{ ["--i" as string]: i }} className="flex gap-4 border-t border-gold/45 py-5">
                <ParolMark className="mt-[9px] shrink-0 text-gold" />
                <div className="flex flex-col gap-1">
                  <h3 className="text-[24px] leading-tight">{w.name}</h3>
                  {w.month || w.origin ? (
                    <p className="text-[15px] text-on-navy-soft">
                      {w.month ? <span className="text-gold">{w.month}</span> : null}
                      {w.month && w.origin ? " · " : null}
                      {w.origin}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
            <li className="border-t border-gold/45 pt-5 text-[15px] leading-relaxed text-on-navy-soft">
              Workshop dates are not set yet.
            </li>
          </ul>
        </div>
      </section>

      {/* Casino: calm, factual, 21+ */}
      <section id="casino" aria-labelledby="casino-heading" className="scroll-mt-6 px-[var(--spacing-gutter)] py-16 lg:py-[96px]">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-x-6">
          <div data-reveal className="md:col-span-5">
            <SitePhoto id="culture-casino-floor" frameClassName="aspect-[4/3] rounded-[10px]" sizes="(min-width: 768px) 40vw, 100vw" />
          </div>
          <div data-reveal style={{ ["--i" as string]: 1 }} className="flex flex-col gap-5 md:col-span-6 md:col-start-7">
            <h2 id="casino-heading" className="border-b border-hairline pb-4 text-[30px] leading-[1.1] lg:text-[38px]">
              {casino.name}
            </h2>
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-ink/25 px-3.5 py-1.5 text-[15px] font-semibold">
              21 and over only
            </p>
            <p className="text-[16px] leading-relaxed text-ink-soft lg:text-[17px]">{casino.detail}</p>
            <p className="text-[16px] leading-relaxed">Free entry.</p>
            <div className="flex flex-col gap-2 border-t border-hairline pt-4 text-[15px] leading-relaxed text-ink-soft">
              <p>{casino.regulatoryNote}</p>
              <p>{casino.responsibleGaming}</p>
            </div>
          </div>
        </div>
      </section>

      <CloseBand
        id="culture-close"
        title="Make a weekend of it"
        body="Pair a show or a workshop with a night in one of the three room types."
        href="/visit-and-book#inquiry"
        action="Book a stay"
        secondary={<ArrowLink href="/stay">See the rooms</ArrowLink>}
      />
    </>
  );
}
