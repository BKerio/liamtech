import type { Metadata, Viewport } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Suspense } from "react";
import Toasts from "@/components/Toasts";
import ScrollToTop from "@/components/ScrollToTop";
import ShopChrome from "@/components/layout/ShopChrome";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: `${SITE.shortName} | Mobile Toilet Hire`,
    template: `%s | ${SITE.name}`,
  },
  description: `${SITE.shortName} mobile toilet hire. Get in touch to discuss availability and arrange facilities for your event or work site.`,
  icons: [{ rel: "icon", type: "image/svg+xml", url: "/static/img/mobile-toilet-icon.svg" }],
  openGraph: {
    title: `${SITE.shortName} | Mobile Toilet Hire`,
    description: "Mobile toilet hire enquiries for events, work sites, and private functions.",
    type: "website",
    siteName: SITE.name,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 0.25,
  maximumScale: 1.6,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
        {/* Existing shared styles are retained for the admin area and legacy routes. */}
        <link type="text/css" href="/static/webpack_bundles/main.css" rel="stylesheet" />
        <link type="text/css" href="/static/app.css" rel="stylesheet" />
      </head>
      <body id="default">
        <ShopChrome header={<Header />} footer={<Footer />}>
          {children}
        </ShopChrome>
        <Toasts />
        <Suspense>
          <ScrollToTop />
        </Suspense>
      </body>
    </html>
  );
}
