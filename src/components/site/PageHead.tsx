import { JsonLd } from "./Faq";
import { SITE } from "@/lib/site";

type Crumb = { href?: string; label: string };

/** Title block for inner pages, with breadcrumbs (and their schema.org markup). */
export default function PageHead({ crumbs, title, lede }: { crumbs: Crumb[]; title: string; lede?: string }) {
  const trail = [{ href: "/", label: "Home" }, ...crumbs];
  return (
    <div className="page-head">
      <div className="wrap">
        <nav aria-label="Breadcrumb">
          <ol className="crumbs">
            {trail.map((c, i) => (
              <li key={c.label}>
                {c.href && i < trail.length - 1 ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <h1>{title}</h1>
        {lede && <p className="page-head__lede">{lede}</p>}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            ...(c.href ? { item: `${SITE.url}${c.href}` } : {}),
          })),
        }}
      />
    </div>
  );
}
