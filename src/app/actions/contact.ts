"use server";

import { z } from "zod";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { echo, type FormState } from "@/lib/forms";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please tell us your name.").max(100),
  phone: z
    .string()
    .trim()
    .min(1, "Please give a phone number we can call.")
    .max(20)
    .regex(/^\+?[\d\s()-]{9,20}$/, "Enter a valid phone number, e.g. 0712 345 678."),
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email address, or leave it blank.").max(200)]),
  body: z.string().trim().min(1, "Please tell us what you need.").max(5000),
});

const THANKS = "Thank you. We have your message and will call you back shortly.";

export async function sendContactMessage(_: FormState, form: FormData): Promise<FormState> {
  // Honeypot: the "website" field is hidden from people, so only bots fill it in. Pretend success.
  if (form.get("website")) return { message: THANKS };
  const parsed = contactSchema.safeParse({
    name: form.get("name") ?? "",
    phone: form.get("phone") ?? "",
    email: String(form.get("email") ?? "").trim(),
    body: form.get("body") ?? "",
  });
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors, values: echo(form) };
  const { name, phone, email, body } = parsed.data;
  // The message table has no phone column, so the number leads the message text.
  await prisma.contactMessage.create({ data: { name, email, body: `Phone: ${phone}\n\n${body}` } });
  return { message: THANKS };
}

const reviewSchema = z.object({
  productId: z.coerce.number().int(),
  title: z.string().trim().min(1, "This field is required.").max(255),
  score: z.coerce.number().int().min(1, "Please choose a score.").max(5),
  body: z.string().trim().min(1, "This field is required.").max(5000),
  name: z.string().trim().min(1, "This field is required.").max(255),
  email: z.string().trim().email("Enter a valid email address."),
});

export async function addReview(_: FormState, form: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  const parsed = reviewSchema.safeParse({
    productId: form.get("product_id"),
    title: form.get("title"),
    score: form.get("score") ?? 0,
    body: form.get("body"),
    name: form.get("name") || [user?.firstName, user?.lastName].filter(Boolean).join(" "),
    email: form.get("email") || user?.email,
  });
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors, values: echo(form) };
  const product = await prisma.product.findUnique({ where: { id: parsed.data.productId }, select: { id: true } });
  if (!product) return { values: echo(form), message: "This product no longer exists." };
  await prisma.review.create({ data: { ...parsed.data, userId: user?.id } });
  return { message: "Thank you for reviewing this product" };
}
