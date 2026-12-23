import type { Metadata } from "next";
import { SECTORS } from "@/lib/content";
import SectorPage from "@/components/site/SectorPage";

export const metadata: Metadata = {
  title: "Toilet hire for weddings and events",
  description: SECTORS.events.intro,
  alternates: { canonical: SECTORS.events.path },
};

export default function EventsPage() {
  return <SectorPage sector={SECTORS.events} />;
}
