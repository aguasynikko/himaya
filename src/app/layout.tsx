import type { Metadata, Viewport } from "next";
import { Young_Serif, Work_Sans } from "next/font/google";
import { site } from "@/content/himaya";
import "./globals.css";

const youngSerif = Young_Serif({
  variable: "--font-young-serif",
  weight: "400",
  subsets: ["latin"],
});

// latin-ext carries the peso sign (U+20B1).
const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin", "latin-ext"],
});

const conceptTitle = `${site.name}, Proposed Concept`;

export const metadata: Metadata = {
  title: {
    default: conceptTitle,
    template: `%s · ${conceptTitle}`,
  },
  description:
    "A proposed Filipino heritage-inspired integrated resort at Subic Bay Freeport Zone. Concept website for an academic project; all rates are proposed.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  openGraph: {
    title: conceptTitle,
    description: "Concept website for a proposed resort at Subic Bay Freeport Zone. Academic project; all rates are proposed.",
    siteName: conceptTitle,
    type: "website",
    locale: "en_PH",
  },
};

export const viewport: Viewport = {
  themeColor: "#141b3d",
};

// Hides below-the-fold content for its scroll reveal only when JavaScript runs.
const motionFlag = "document.documentElement.classList.add('js-motion')";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${youngSerif.variable} ${workSans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
