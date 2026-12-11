import { ViewTransition } from "react";
import { MobileBar, SiteHeader } from "@/components/SiteHeader";
import { SiteFooter, TopStrip } from "@/components/SiteChrome";
import { RevealObserver } from "@/components/RevealObserver";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="weave-soft relative mx-auto min-h-screen max-w-[var(--container-page)]">
        <TopStrip />
        <MobileBar />
        <div className="relative">
          <SiteHeader />
          <ViewTransition>
            <main id="main">{children}</main>
          </ViewTransition>
        </div>
        <SiteFooter />
      </div>
      <RevealObserver />
    </>
  );
}
