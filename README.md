# LiamTech Mobile Toilet Hire

Website for LiamTech Enterprise Limited: mobile toilet hire for weddings, events and construction sites in Nairobi and across Kenya.

## Pages

| Path | What it is |
| --- | --- |
| `/` | Home: units, toilet calculator, events vs. construction, how a hire works, rate card, delivery areas, FAQ |
| `/units/` and `/units/<slug>/` | The four unit types, each with its own page |
| `/events/`, `/construction/` | Pages for the two main kinds of customer |
| `/contact/` | WhatsApp quote builder and a call-back form (messages appear in the admin under **Messages**) |
| `/admin/` | Admin area (sign in at `/accounts/login/`) |

`/sitemap.xml` and `/robots.txt` are generated automatically.

## Editing the content

- **Phone, WhatsApp, email, company name:** [src/lib/site.ts](src/lib/site.ts)
- **Units, prices, rate card, FAQs, delivery areas, events and construction copy:** [src/lib/content.ts](src/lib/content.ts)
- **Styles for the public site:** [public/static/site.css](public/static/site.css) (the admin keeps its own Bootstrap styles)
- **Photos:** `public/static/img/photos/`

Set `NEXT_PUBLIC_SITE_URL` (for example `https://www.example.co.ke`) so canonical links, the sitemap and social previews use your real domain. On Vercel the production domain is picked up automatically if it is not set.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Technology

Next.js, Prisma and Neon Postgres. See [.env.example](.env.example) for the environment variables.
