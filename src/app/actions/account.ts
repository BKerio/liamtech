"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { cookies } from "next/headers";
import { BASKET_COOKIE } from "@/lib/basket";
import { createSession, destroySession, getCurrentUser, verifyPassword } from "@/lib/auth";
import { mergeAnonymousBasket } from "@/lib/basket";
import { echo, type FormState } from "@/lib/forms";
import { safeRedirectPath } from "@/lib/redirects";

export type { FormState };

/** Bcrypt hash of a random string: compared against when the email is unknown so response time doesn't reveal which emails have accounts. */
const DUMMY_HASH = "$2a$10$DC/wmGHq4FpvJD.5rjhKU.MTnLOpiO8IPtJUIWA2BNbLKwEoZc7sK";

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address."),
  password: z.string().min(1, "This field is required."),
});

export async function login(_: FormState, form: FormData): Promise<FormState> {
  const parsed = loginSchema.safeParse({ email: form.get("email"), password: form.get("password") });
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors, values: echo(form) };
  const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  const ok = await verifyPassword(parsed.data.password, user?.hashedPassword ?? DUMMY_HASH);
  if (!user || !ok) {
    return { values: echo(form), message: "Please enter a correct username and password. Note that both fields may be case-sensitive." };
  }
  await mergeAnonymousBasket(user.id);
  await createSession(user.id);
  redirect(safeRedirectPath(form.get("next")));
}

export async function logout() {
  await destroySession();
  // The basket cookie points at the account's basket after login; drop it with the session.
  (await cookies()).delete(BASKET_COOKIE);
  redirect("/");
}

const profileSchema = z.object({
  firstName: z.string().trim().max(255),
  lastName: z.string().trim().max(255),
  phone: z
    .string()
    .transform((s) => s.replace(/[\s-]/g, ""))
    .pipe(z.union([z.literal(""), z.string().regex(/^(\+?254|0)[17]\d{8}$/, "Enter a valid Kenyan phone number, e.g. 0712 345678.")])),
});

export async function updateProfile(_: FormState, form: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) redirect("/accounts/login/");
  const parsed = profileSchema.safeParse({
    firstName: form.get("first_name") ?? "",
    lastName: form.get("last_name") ?? "",
    phone: form.get("phone") ?? "",
  });
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors, values: echo(form) };
  await prisma.user.update({ where: { id: user.id }, data: parsed.data });
  return { message: "Profile updated", values: echo(form) };
}
