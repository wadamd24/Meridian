"use server";

import { cookies } from "next/headers";
import { ADMIN_COOKIE, passwordMatches, sessionToken } from "@/lib/admin";
import { parseEnquiry, saveEnquiry } from "@/lib/enquiries";
import type { FormState } from "@/lib/form-state";

export async function submitEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = parseEnquiry(formData);
  if (parsed.kind === "spam") return { status: "ok" };
  if (parsed.kind === "invalid") return { status: "error", message: parsed.error };
  try {
    await saveEnquiry(parsed.value);
  } catch {
    return { status: "error", message: "We couldn't save that. Please try again in a minute." };
  }
  return { status: "ok" };
}

export async function loginAdmin(_prev: FormState, formData: FormData): Promise<FormState> {
  const password = String(formData.get("password") ?? "");
  if (!passwordMatches(password)) return { status: "error", message: "Wrong password." };
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, sessionToken(), {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/admin",
    maxAge: 60 * 60 * 12,
  });
  return { status: "ok" };
}
