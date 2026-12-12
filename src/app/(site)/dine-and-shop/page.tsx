import type { Metadata } from "next";
import { lineupNote, mall, nav, restaurants, restaurantsAccess, signatureDining } from "@/content/himaya";
import { SitePhoto } from "@/components/SitePhoto";
import { ArrowRight } from "@/components/Icons";
import { WeaveBand } from "@/components/SiteChrome";
import { CloseBand } from "@/components/CloseBand";
import { ArchFrame, ArrowLink, FacilityRow, LineupNote, PageHero, SectionHead } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Dine & Shop",
  description:
    "Proposed dining and shopping at HIMAYA: homegrown Filipino restaurants, a fine-dining degustation, a poolside bar and the Heritage Shopping Mall. Concept website; brands are a proposed line-up.",
};

const page = nav[1];

export default function DineAndShopPage() {
  return (
    <>
      <PageHero
        title={page.label}
        filipino={page.filipino}
        intro={
          <p>
            Filipino food for every budget, from family favorites to a tasting menu, and a mall for local craft and
            travel essentials.
          </p>
        }
        actions={
          <>
            <a href="#restaurants" className="btn btn-navy px-7">
              See the restaurants
              <ArrowRight />
            </a>
            <ArrowLink href="#mall">Heritage Shopping Mall</ArrowLink>
          </>
        }
        aside={
          <ArchFrame animate>
            <SitePhoto
              id="dine-dining-hall"
              priority
              frameClassName="aspect-[5/4] lg:aspect-[4/5] [border-radius:999px_999px_6px_6px]"
              sizes="(min-width: 1024px) 40vw, 460px"
            />
          </ArchFrame>
        }
      />

      <WeaveBand />

      {/* Homegrown restaurants */}
      <section id="restaurants" aria-labelledby="restaurants-heading" className="flex scroll-mt-6 flex-col gap-10 px-[var(--spacing-gutter)] py-16 lg:py-[88px]">
        <SectionHead id="restaurants-heading" title="Homegrown restaurants">
          <p>{restaurantsAccess}</p>
        </SectionHead>
        <ul className="m-0 grid list-none grid-cols-1 gap-x-10 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((r, i) => (
            <li key={r.name} data-reveal style={{ ["--i" as string]: i % 3 }} className="flex flex-col gap-1 border-t border-hairline py-5">
              <h3 className="text-[26px] leading-tight">{r.name}</h3>
              {r.detail ? <p className="text-[15px] leading-relaxed text-ink-soft">{r.detail}</p> : null}
            </li>
          ))}
        </ul>
        <LineupNote text={lineupNote} />
      </section>

      {/* Signature in-house dining */}
      <section aria-labelledby="signature-heading" className="weave-navy on-navy px-[var(--spacing-gutter)] py-16 lg:py-[88px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-6">
          <div data-reveal className="flex flex-col gap-5 lg:col-span-4">
            <h2 id="signature-heading" className="text-[34px] leading-[1.1] lg:text-[48px]">
              HIMAYA&apos;s own tables
            </h2>
            <p className="text-[16px] leading-relaxed text-on-navy-soft">
              Three places run by the resort itself. All prices are proposed.
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {signatureDining.map((item, i) => (
              <FacilityRow key={item.name} item={item} index={i} />
            ))}
          </div>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16">
          <div data-reveal>
            <SitePhoto id="dine-fine-dining" frameClassName="aspect-[4/3] rounded-[10px]" sizes="(min-width: 640px) 45vw, 100vw" />
          </div>
          <div data-reveal style={{ ["--i" as string]: 1 }}>
            <SitePhoto id="dine-poolside-bar" frameClassName="aspect-[4/3] rounded-[10px]" sizes="(min-width: 640px) 45vw, 100vw" />
          </div>
        </div>
      </section>

      {/* Heritage Shopping Mall */}
      <section id="mall" aria-labelledby="mall-heading" className="flex scroll-mt-6 flex-col gap-10 px-[var(--spacing-gutter)] py-16 lg:py-[96px]">
        <SectionHead id="mall-heading" title={mall.name}>
          <p>
            {mall.description} {mall.access}.
          </p>
        </SectionHead>
        <div data-reveal className="md:max-w-[720px]">
          <SitePhoto id="shop-heritage-mall" frameClassName="aspect-[4/3] rounded-[10px]" sizes="(min-width: 768px) 720px, 100vw" />
        </div>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-10">
          {mall.groups.map((group, gi) => (
            <div key={group.title} data-reveal style={{ ["--i" as string]: gi }} className="flex flex-col gap-2">
              <h3 className="mb-2 text-[26px] leading-tight lg:text-[30px]">{group.title}</h3>
              <ul className="m-0 list-none p-0">
                {group.tenants.map((t) => (
                  <li key={t.name} className="flex flex-col gap-0.5 border-t border-hairline py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <span className="text-[17px] font-semibold">{t.name}</span>
                    {t.detail ? <span className="text-[15px] text-ink-soft sm:text-right">{t.detail}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <LineupNote text={lineupNote} />
      </section>

      <CloseBand
        id="dine-close"
        title="Staying over?"
        body="Hotel guests can eat and shop without leaving the resort. Send a demo inquiry for a room."
        href="/visit-and-book#inquiry"
        action="Book a stay"
      />
    </>
  );
}
