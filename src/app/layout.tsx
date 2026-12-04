import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Instrument_Sans, IBM_Plex_Mono } from "next/font/google";
import { SiteHeader, SiteFooter } from "@/components/structure";
import { PageTransition } from "@/components/page-transition";
import { Arrival } from "@/components/arrival";
import { TabAway } from "@/components/tab-away";
import { SessionEntrance } from "@/components/session-entrance";
import { SectionRules } from "@/components/section-rules";
import { OrganizationData, WebsiteData } from "@/components/structured-data";
import "./globals.css";

const instrument = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500"], display: "swap", preload: true, variable: "--font-instrument" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", preload: true, variable: "--font-plex" });

// Site-wide defaults; each page sets its own title, description and canonical (lib/metadata.ts).
// Icons come from app/icon.png and app/apple-icon.png; share images from each route's
// opengraph-image.tsx. Google Search Console: set GOOGLE_SITE_VERIFICATION in Vercel to the code
// Search Console gives you (the "HTML tag" method), and it is added to every page.
export const metadata: Metadata = {
 metadataBase: new URL("https://besideyou.io"),
 title: "BesideYou",
 description: "BesideYou books sales calls with your buyers through cold email. You keep the system. From month two: no qualified calls, no base fee.",
 applicationName: "BesideYou",
 ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
};
export const viewport: Viewport = { themeColor: "#F4F2ED" };

// Umami analytics (lib/analytics.ts). Set NEXT_PUBLIC_UMAMI_WEBSITE_ID in Vercel (Production) to the
// Website ID from cloud.umami.is; without it no script loads. data-domains: only besideyou.io counts.
const umamiId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${instrument.variable} ${plex.variable}`}><body><OrganizationData /><WebsiteData /><SessionEntrance /><SectionRules /><SiteHeader /><main id="main-content" className="by-wrap"><PageTransition>{children}</PageTransition></main><SiteFooter /><Arrival /><TabAway />{umamiId && <Script src="https://cloud.umami.is/script.js" data-website-id={umamiId} data-domains="besideyou.io" strategy="afterInteractive" />}</body></html>;
}
