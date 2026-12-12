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

const siteTitle = site.name;

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: `%s · ${siteTitle}`,
  },
  description:
    "A Filipino heritage-inspired integrated resort at Subic Bay Freeport Zone.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  openGraph: {
    title: siteTitle,
    description: "A Filipino heritage-inspired integrated resort at Subic Bay Freeport Zone.",
    siteName: siteTitle,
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
