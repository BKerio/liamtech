import type { Metadata, Viewport } from "next";
import { Archivo, Public_Sans } from "next/font/google";
import { Suspense } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ShopChrome from "@/components/layout/ShopChrome";
import Toasts from "@/components/Toasts";
import ScrollToTop from "@/components/ScrollToTop";
import { JsonLd } from "@/components/site/Faq";
import { SERVICE_AREAS } from "@/lib/content";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display", display: "swap" });
const body = Public_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const description =
  "VIP toilet trailers, portable toilets and handwash stations for weddings, events and construction sites in Nairobi and across Kenya.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.shortName} | Mobile toilet hire in ${SITE.city}`,
    template: `%s | ${SITE.shortName}`,
  },
  description,
  icons: [{ rel: "icon", type: "image/svg+xml", url: "/static/img/mobile-toilet-icon.svg" }],
  openGraph: {
    title: `${SITE.shortName} | Mobile toilet hire`,
    description,
    type: "website",
    siteName: SITE.name,
    locale: "en_KE",
    images: ["/static/img/kenya/nairobi-skyline.jpg"],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#173f34",
};

const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  description,
  url: SITE.url,
  telephone: SITE.phoneTel,
  image: `${SITE.url}/static/img/kenya/nairobi-skyline.jpg`,
  address: { "@type": "PostalAddress", addressLocality: SITE.city, addressCountry: SITE.country },
  areaServed: SERVICE_AREAS.map((a) => a.region),
  ...(SITE.email ? { email: SITE.email } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-KE" className={`${display.variable} ${body.variable}`}>
      <head>
        <link rel="stylesheet" href="/static/site.css" />
      </head>
      <body>
        <ShopChrome header={<Header />} footer={<Footer />}>
          {children}
        </ShopChrome>
        <Toasts />
        <Suspense>
          <ScrollToTop />
        </Suspense>
        <JsonLd data={business} />
      </body>
    </html>
  );
}
