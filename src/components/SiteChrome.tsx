import Image from "next/image";
import Link from "next/link";
import { location, site } from "@/content/himaya";

/** The navy strip at the very top of every page: the proposed-concept marker. */
export function TopStrip() {
  return (
    <div className="relative z-40 flex justify-center whitespace-nowrap bg-navy px-[var(--spacing-gutter)] py-2 text-[11px] uppercase tracking-[0.08em] text-on-navy sm:justify-between sm:py-2.5 sm:text-[13px]">
      {/* Phones show the short marker so it stays on one line. */}
      <span className="sm:hidden">Proposed concept</span>
      <span className="hidden sm:inline">{site.conceptMarker}</span>
      <span className="hidden sm:inline">{site.locationShort}</span>
    </div>
  );
}

/** Bold solihiya band. Slides a few pixels sideways the first time it enters view. */
export function WeaveBand() {
  return <div className="weave-band" data-reveal="band" aria-hidden="true" />;
}

export function SiteFooter() {
  return (
    <footer>
      <WeaveBand />
      <div className="on-navy bg-navy px-[var(--spacing-gutter)] py-12 text-on-navy md:py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-10">
          <Link href="/" aria-label={`${site.name}, home`} className="shrink-0">
            <Image
              src="/brand/logo-compact.png"
              alt={site.name}
              width={1390}
              height={682}
              sizes="220px"
              className="h-auto w-[180px] md:w-[220px]"
            />
          </Link>
          <p className="max-w-[420px] text-[15px] leading-relaxed">{location.addressOneLine}</p>
          <p className="text-[14px] text-on-navy-soft">{site.footerNote}</p>
        </div>
      </div>
    </footer>
  );
}
