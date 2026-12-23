export const SITE = {
  name: "LiamTech Enterprise Limited",
  shortName: "LiamTech",
  legalName: "LiamTech Enterprise Limited",
  tagline: "Mobile Toilet Hire",
  phoneDisplay: "0701 630 805",
  phoneTel: "+254701630805",
  whatsapp: "254701630805",
  /** Public address of the site, for canonical links, the sitemap and social previews. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")).replace(/\/$/, ""),
  city: "Nairobi",
  country: "KE",
  /** Set to show the email in the footer / contact page. */
  email: null as string | null,
  /** Add LiamTech's profile URLs to show them in the footer (empty = hidden). */
  social: {} as Partial<Record<"facebook" | "twitter" | "linkedin" | "instagram" | "youtube", string>>,
};

/** wa.me link to the business WhatsApp number, optionally with a prefilled message. */
export function whatsappLink(message?: string) {
  return `https://wa.me/${SITE.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}
