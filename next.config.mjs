/** @type {import('next').NextConfig} */
const nextConfig = {
  // The original site uses trailing slashes on every URL (/stores/, /catalogue/...).
  trailingSlash: true,
  async redirects() {
    return [
      { source: "/catalogue/:path*", destination: "/", permanent: true },
      // Everything under /accounts/ except the login page, which admins need to sign in.
      { source: "/accounts/:path((?!login).*)", destination: "/", permanent: true },
      { source: "/basket", destination: "/", permanent: true },
      { source: "/checkout/:path*", destination: "/", permanent: true },
      { source: "/search", destination: "/", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/stores", destination: "/#contact", permanent: true },
    ];
  },
  images: { unoptimized: true },
  experimental: {
    serverActions: {
      // admin image uploads (validated to ≤ 5 MB in src/lib/storage.ts)
      bodySizeLimit: "6mb",
    },
  },
};

export default nextConfig;
