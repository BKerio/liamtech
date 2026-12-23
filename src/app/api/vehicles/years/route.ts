import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

/** Years for a model, derived from the year ranges of products that fit it (newest first). */
export async function GET(req: Request) {
  const model = Number(new URL(req.url).searchParams.get("model"));
  // Missing ?model= parses as 0 (which returned a made-up year list); out-of-range ids made Prisma throw.
  if (!Number.isInteger(model) || model < 1 || model > 2_147_483_647) return NextResponse.json({ results: [] });
  const now = new Date().getFullYear();
  const ranges = await prisma.productVehicle.findMany({
    where: { modelId: model },
    select: { yearFrom: true, yearTo: true },
  });
  const years = new Set<number>();
  for (const r of ranges) {
    const from = r.yearFrom ?? r.yearTo;
    const to = r.yearTo ?? (r.yearFrom ? now : null);
    if (from && to) for (let y = Math.max(from, 1970); y <= Math.min(to, now); y++) years.add(y);
  }
  if (years.size === 0) for (let y = now; y >= 1990; y--) years.add(y);
  return NextResponse.json({ results: Array.from(years).sort((a, b) => b - a) });
}
