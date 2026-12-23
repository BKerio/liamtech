import type { Metadata } from "next";
import { SECTORS } from "@/lib/content";
import SectorPage from "@/components/site/SectorPage";

export const metadata: Metadata = {
  title: "Construction site toilet hire",
  description: SECTORS.construction.intro,
  alternates: { canonical: SECTORS.construction.path },
};

export default function ConstructionPage() {
  return <SectorPage sector={SECTORS.construction} />;
}
