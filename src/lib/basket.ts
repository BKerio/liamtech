import "server-only";
import { cookies } from "next/headers";
import prisma from "./prisma";
import { getCurrentUser } from "./auth";

export const BASKET_COOKIE = "basket_id";

/** Upper bound for a single basket line's quantity. */
export const MAX_LINE_QTY = 99;

const BASKET_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 24 * 60,
};

const lineInclude = {
  lines: {
    orderBy: { id: "asc" as const },
    include: {
      product: {
        select: {
          id: true,
          slug: true,
          name: true,
          sku: true,
          price: true,
          oldPrice: true,
          inStock: true,
          stockQty: true,
          cardImage: true,
        },
      },
    },
  },
};

export type BasketWithLines = NonNullable<Awaited<ReturnType<typeof getBasket>>>;

/** Read-only lookup of the visitor's open basket (safe to call while rendering). */
export async function getBasket() {
  const user = await getCurrentUser();
  if (user) {
    const b = await prisma.basket.findFirst({
      where: { userId: user.id, status: "open" },
      orderBy: { updatedAt: "desc" },
      include: lineInclude,
    });
    if (b) return b;
  }
  const id = (await cookies()).get(BASKET_COOKIE)?.value;
  if (!id) return null;
  const b = await prisma.basket.findUnique({ where: { id }, include: lineInclude });
  if (!b || b.status !== "open") return null;
  // A basket that belongs to an account is only usable while signed in as that account,
  // so the next person on a shared computer can't see or check out someone else's basket.
  if (b.userId && b.userId !== user?.id) return null;
  return b;
}

/** Gets or creates the open basket. Sets a cookie — server actions / route handlers only. */
export async function getOrCreateBasket() {
  const existing = await getBasket();
  if (existing) return existing;
  const user = await getCurrentUser();
  const b = await prisma.basket.create({
    data: { userId: user?.id ?? null },
    include: lineInclude,
  });
  (await cookies()).set(BASKET_COOKIE, b.id, BASKET_COOKIE_OPTIONS);
  return b;
}

/** On login, merge the anonymous basket into the user's basket. */
export async function mergeAnonymousBasket(userId: string) {
  const anonId = (await cookies()).get(BASKET_COOKIE)?.value;
  if (!anonId) return;
  const anon = await prisma.basket.findUnique({ where: { id: anonId }, include: { lines: true } });
  if (!anon || anon.status !== "open" || anon.userId === userId) return;
  const userBasket = await prisma.basket.findFirst({ where: { userId, status: "open" } });
  if (!userBasket) {
    await prisma.basket.update({ where: { id: anon.id }, data: { userId } });
    return;
  }
  const existing = await prisma.basketLine.findMany({ where: { basketId: userBasket.id } });
  const qtyByProduct = new Map(existing.map((l) => [l.productId, l.quantity]));
  await prisma.$transaction([
    ...anon.lines.map((line) => {
      const quantity = Math.min(MAX_LINE_QTY, (qtyByProduct.get(line.productId) ?? 0) + line.quantity);
      return prisma.basketLine.upsert({
        where: { basketId_productId: { basketId: userBasket.id, productId: line.productId } },
        create: { basketId: userBasket.id, productId: line.productId, quantity },
        update: { quantity },
      });
    }),
    prisma.basket.delete({ where: { id: anon.id } }),
  ]);
  (await cookies()).set(BASKET_COOKIE, userBasket.id, BASKET_COOKIE_OPTIONS);
}

export function basketTotals(basket: BasketWithLines | null) {
  const lines = basket?.lines ?? [];
  const count = lines.reduce((n, l) => n + l.quantity, 0);
  const total = lines.reduce((n, l) => n + l.quantity * l.product.price, 0);
  return { count, total };
}
