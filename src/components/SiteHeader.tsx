"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { bookHref, nav, site, type NavItem } from "@/content/himaya";
import { ArrowRight } from "./Icons";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLink({ item, pathname }: { item: NavItem; pathname: string }) {
  return (
    <Link href={item.href} className="nav-link" aria-current={isActive(pathname, item.href) ? "page" : undefined}>
      <span className="nav-num tabular hidden min-[1440px]:inline">{item.num}</span>
      <span>{item.label}</span>
    </Link>
  );
}

/**
 * The centred pendant header. On wide screens the numbered nav splits around
 * the pendant; below the nav breakpoint only a compact pendant shows and the
 * bottom nav takes over.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const left = nav.slice(0, 3);
  const right = nav.slice(3);

  return (
    <header className="site-header absolute inset-x-0 top-0 z-30 hidden nav:block">
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-4 px-[var(--spacing-gutter)] min-[1440px]:gap-6">
        {/* Both halves mirror each other: items spread from the page edge to the same distance from the pendant. */}
        <nav aria-label="Main, first half" className="hidden pr-6 pt-[16px] nav:block min-[1440px]:pr-10">
          <ul className="m-0 flex h-12 list-none items-center justify-between gap-[18px] p-0 text-[15px]">
            {left.map((item) => (
              <li key={item.href}>
                <NavLink item={item} pathname={pathname} />
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/"
          aria-label={`${site.name}, home`}
          className="pendant col-start-2 block px-6 pb-4 pt-2.5 [border-radius:0_0_80px_80px] nav:px-[28px] nav:pb-[30px] nav:pt-[16px] min-[1440px]:px-[34px] min-[1440px]:pb-[34px] min-[1440px]:pt-[18px] nav:[border-radius:0_0_140px_140px]"
        >
          <Image
            src="/brand/logo-compact.png"
            alt={site.name}
            width={1390}
            height={682}
            priority
            sizes="(min-width: 1440px) 220px, (min-width: 1200px) 190px, 132px"
            className="block h-auto w-[132px] nav:w-[190px] min-[1440px]:w-[220px]"
          />
        </Link>

        <nav aria-label="Main, second half" className="hidden pl-6 pt-[16px] text-[15px] nav:block min-[1440px]:pl-10">
          <ul className="m-0 flex h-12 list-none items-center justify-between gap-[18px] p-0">
            {right.map((item) => (
              <li key={item.href}>
                <NavLink item={item} pathname={pathname} />
              </li>
            ))}
            <li>
              <Link href={bookHref} className="btn btn-book px-5 min-[1440px]:px-[26px]">
                Book a stay
                <ArrowRight className="hidden min-[1440px]:block" />
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

/**
 * Phones and tablets: a slim navy bar that stays at the top while scrolling.
 * Menu on the left opens the five pages; the logo sits in the centre; Book on the right.
 */
export function MobileBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on Escape and return focus to the button; move focus into the panel when it opens.
  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="mobile-bar sticky top-0 z-40 nav:hidden">
      <div className="relative z-10 grid h-[60px] grid-cols-[1fr_auto_1fr] items-center border-b-2 border-gold-edge bg-navy px-3 text-on-navy sm:px-5">
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="-ml-2 flex size-11 items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-gold"
        >
          <svg width="24" height="24" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {open ? (
              <path d="M5 5l10 10M15 5L5 15" />
            ) : (
              <path d="M3 6h14M3 10h14M3 14h14" />
            )}
          </svg>
        </button>
        <Link href="/" aria-label={`${site.name}, home`} onClick={close} className="block">
          <Image src="/brand/logo-compact.png" alt="" width={1390} height={682} priority sizes="96px" className="block h-auto w-[96px]" />
        </Link>
        <Link href={bookHref} onClick={close} className="btn btn-book min-h-[40px] justify-self-end px-4 text-[14px]">
          Book
        </Link>
      </div>

      {open ? (
        <>
          <button type="button" aria-label="Close menu" tabIndex={-1} onClick={close} className="fixed inset-0 top-0 -z-0 cursor-default bg-ink/40" />
          <div
            id="site-menu"
            ref={panelRef}
            className="menu-panel absolute inset-x-0 top-full z-10 border-b-2 border-gold-edge bg-navy px-5 pb-6 pt-2 text-on-navy shadow-[0_18px_40px_-20px_rgb(0_0_0/0.6)]"
          >
            <nav aria-label="Main">
              <ul className="m-0 list-none p-0">
                {nav.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <li key={item.href} className="border-b border-gold/25 last:border-b-0">
                      <Link
                        href={item.href}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className="flex min-h-[56px] items-baseline gap-3 py-3 no-underline"
                      >
                        <span className={`tabular text-[13px] ${active ? "text-gold" : "text-on-navy-soft"}`}>{item.num}</span>
                        <span className={`font-serif text-[24px] leading-tight ${active ? "text-gold" : "text-on-navy"}`}>{item.label}</span>
                        <span lang="fil" className="ml-auto hidden text-[13px] text-on-navy-soft sm:inline">
                          {item.filipino}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </>
      ) : null}
    </div>
  );
}
