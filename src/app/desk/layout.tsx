import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/content/himaya";

export const metadata: Metadata = {
  title: "Reservations desk",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

/** Plain staff layout: same palette and fonts, none of the public site's chrome. */
export default function DeskLayout({ children }: LayoutProps<"/desk">) {
  return (
    <div className="min-h-screen bg-rattan">
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 bg-navy px-4 py-3 text-on-navy sm:px-8">
        <div className="flex items-center gap-3">
          <Image src="/brand/emblem-only.png" alt="" width={720} height={347} className="h-auto w-[44px]" />
          <span className="whitespace-nowrap font-serif text-[20px] leading-none">Reservations desk</span>
        </div>
        <span className="basis-full text-[12px] uppercase tracking-[0.08em] text-on-navy-soft sm:basis-auto">Student demo · not real bookings</span>
      </header>
      <main id="main" className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8">
        {children}
      </main>
      <footer className="border-t border-hairline px-4 py-5 text-center text-[13px] text-ink-soft sm:px-8">{site.footerNote}</footer>
    </div>
  );
}
