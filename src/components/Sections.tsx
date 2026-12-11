import Link from "next/link";
import type { ReactNode } from "react";
import type { Facility } from "@/content/himaya";
import { ArrowRight } from "./Icons";
import { Price } from "./Price";

/** Clears the hanging pendant header. */
export const headerClearance = "pt-7 lg:pt-12 nav:pt-[164px] min-[1440px]:pt-[180px]";

/** Woven arch frame: a woven border around an arch-topped photo slot. */
export function ArchFrame({ children, className = "", animate = false }: { children: ReactNode; className?: string; animate?: boolean }) {
  return <div className={`weave-frame arch ${animate ? "hero-arch" : ""} ${className}`}>{children}</div>;
}

/**
 * Every page's opening intro paragraph uses this, so all six heroes read the same.
 */
export const heroIntroClass = "hero-rise max-w-[560px] text-[17px] leading-relaxed lg:text-[18px]";

/**
 * Title block shared by all six pages: the serif title, then one small line under it
 * (the Filipino name on inner pages, the meaning of HIMAYA on Home).
 * On wide screens the size follows the screen height too, so every hero fits the first screen.
 */
export function PageTitle({ title, filipino, sublabel }: { title: string; filipino?: string; sublabel?: string }) {
  const small = filipino ?? sublabel;
  return (
    <div className="flex flex-col gap-2">
      <h1
        className="hero-rise text-[42px] leading-[1.05] sm:text-[54px] lg:text-[length:clamp(44px,min(4.4vw,7.4svh),66px)]"
        style={{ ["--i" as string]: 0 }}
      >
        {title}
      </h1>
      {small ? (
        <p
          className="hero-rise text-[15px] tracking-[0.04em] text-accent-brown"
          style={{ ["--i" as string]: 1 }}
          lang={filipino ? "fil" : undefined}
        >
          {small}
        </p>
      ) : null}
    </div>
  );
}

/** Inner-page hero: title, Filipino sublabel, intro and actions on the left; a framed feature on the right. */
export function PageHero({
  title,
  filipino,
  intro,
  actions,
  aside,
  asideRatio = { sm: 1.25, lg: 0.8 },
  asideBelow = 0,
  wideAside = false,
}: {
  title: string;
  filipino?: string;
  intro: ReactNode;
  actions?: ReactNode;
  aside: ReactNode;
  /** Width / height of the aside on phones and on wide screens, so it can be sized to the screen. */
  asideRatio?: { sm: number; lg: number };
  /** Height (px) of anything under the framed feature, such as a caption, so the hero still fits. */
  asideBelow?: number;
  /** A wide feature (the map) takes more of the row on wide screens. */
  wideAside?: boolean;
}) {
  return (
    <section className={`hero-ground hero-screen ${headerClearance}`}>
      <div className="grid grid-cols-1 items-center gap-7 px-[var(--spacing-gutter)] pb-12 lg:grid-cols-12 lg:items-start lg:gap-x-6 lg:pb-12">
        <div
          className={`hero-fit lg:order-2 ${wideAside ? "lg:col-span-6 lg:col-start-7" : "lg:col-span-5 lg:col-start-8"}`}
          style={{ ["--ratio-sm" as string]: asideRatio.sm, ["--ratio-lg" as string]: asideRatio.lg, ["--aside-below" as string]: `${asideBelow}px` }}
        >
          {aside}
        </div>
        <div className={`flex flex-col gap-6 lg:order-1 ${wideAside ? "lg:col-span-5" : "lg:col-span-7"}`}>
          <PageTitle title={title} filipino={filipino} />
          <div className={`${heroIntroClass} flex flex-col gap-4`} style={{ ["--i" as string]: 2 }}>
            {intro}
          </div>
          {actions ? (
            <div className="hero-rise flex flex-wrap items-center gap-x-4 gap-y-2" style={{ ["--i" as string]: 3 }}>
              {actions}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/** Section heading row used on rattan sections. */
export function SectionHead({ id, title, children }: { id: string; title: string; children?: ReactNode }) {
  return (
    <div data-reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
      <h2 id={id} className="text-[34px] leading-tight lg:text-[48px]">
        {title}
      </h2>
      {children ? <div className="max-w-[460px] text-[16px] leading-relaxed text-ink-soft">{children}</div> : null}
    </div>
  );
}

/** "Proposed line-up" tag for real brand names. */
export function LineupNote({ text, tone = "rattan" }: { text: string; tone?: "rattan" | "navy" }) {
  return (
    <p className={`text-[13px] leading-relaxed ${tone === "navy" ? "text-on-navy-soft" : "text-accent-brown"}`}>{text}</p>
  );
}

/** A facility line on a navy section: name, details, then its proposed price or access. */
export function FacilityRow({
  item,
  index = 0,
  stacked = false,
}: {
  item: Facility;
  index?: number;
  /** Price below the name instead of beside it, for narrow columns. */
  stacked?: boolean;
}) {
  return (
    <div
      data-reveal
      style={{ ["--i" as string]: index }}
      className={`flex flex-col gap-3 border-t border-gold/45 py-4 ${stacked ? "" : "sm:flex-row sm:items-start sm:justify-between sm:gap-6"}`}
    >
      <div className="flex flex-col gap-1">
        <h3 className="font-sans text-[16px] font-semibold leading-snug">{item.name}</h3>
        {item.detail ? <p className="text-[15px] leading-relaxed text-on-navy-soft">{item.detail}</p> : null}
        {item.access ? <p className="text-[15px] leading-relaxed">{item.access}</p> : null}
      </div>
      {item.rate ? (
        <div className="shrink-0">
          <Price rate={item.rate} note={item.rateNote} tone="navy" align="start" />
        </div>
      ) : null}
    </div>
  );
}

/** Text link with the nudging arrow. */
export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`btn btn-text min-h-[44px] w-fit ${className}`}>
      {children}
      <ArrowRight />
    </Link>
  );
}
