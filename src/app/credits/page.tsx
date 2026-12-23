import type { Metadata } from "next";
import { PHOTOS } from "@/lib/content";
import PageHead from "@/components/site/PageHead";

export const metadata: Metadata = {
  title: "Photo credits",
  alternates: { canonical: "/credits/" },
};

export default function CreditsPage() {
  return (
    <>
      <PageHead
        crumbs={[{ label: "Photo credits" }]}
        title="Photo credits"
        lede="Photos of Kenya on this site come from Wikimedia Commons and are used under the licences below. Some have been cropped and resized."
      />
      <section className="section section--flush-top">
        <div className="wrap">
          <ul className="credits">
            {Object.values(PHOTOS).map((p) => (
              <li key={p.slug}>
                <img src={`/static/img/kenya/${p.slug}.jpg`} alt="" loading="lazy" width={160} height={107} />
                <div>
                  <strong>{p.alt}</strong>
                  <span>
                    {p.place} · by{" "}
                    <a href={p.source} target="_blank" rel="noreferrer">
                      {p.artist}
                    </a>{" "}
                    ·{" "}
                    <a href={p.licenseUrl} target="_blank" rel="noreferrer">
                      {p.license}
                    </a>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
