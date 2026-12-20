import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

/** Same response shape as the original select2 endpoint: { results: [{ id, text }] } */
export async function GET(req: Request) {
  const make = Number(new URL(req.url).searchParams.get("make"));
  // Missing ?make= parses as 0; out-of-range ids would make Prisma throw on the Int column.
  if (!Number.isInteger(make) || make < 1 || make > 2_147_483_647) return NextResponse.json({ results: [] });
  const models = await prisma.model.findMany({ where: { makeId: make }, orderBy: { name: "asc" } });
  return NextResponse.json({ results: models.map((m) => ({ id: m.id, text: m.name })), more: false });
}
