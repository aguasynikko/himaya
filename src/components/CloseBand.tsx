import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./Icons";

/** The quiet closing section on each page: a heading, a line, and one action. */
export function CloseBand({
  id,
  title,
  body,
  href,
  action,
  secondary,
}: {
  id: string;
  title: string;
  body: string;
  href: string;
  action: string;
  secondary?: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="px-[var(--spacing-gutter)] py-16 lg:py-20">
      <div data-reveal className="mx-auto flex max-w-[680px] flex-col items-center gap-7 text-center">
        <div className="flex flex-col items-center gap-4">
          <h2 id={id} className="text-[34px] leading-tight lg:text-[44px]">
            {title}
          </h2>
          <p className="text-[16px] leading-relaxed text-ink-soft">{body}</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <Link href={href} className="btn btn-book w-fit">
            {action}
            <ArrowRight />
          </Link>
          {secondary}
        </div>
      </div>
    </section>
  );
}
