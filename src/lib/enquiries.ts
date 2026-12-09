import { neon } from "@neondatabase/serverless";
import type { EnquiryField } from "./enquiry-rules";

export type ContactMethod = "whatsapp" | "email";

export type EnquiryInput = {
  name: string;
  business: string;
  need: string;
  contactMethod: ContactMethod;
  contactValue: string;
};

export type ParseResult =
  | { kind: "ok"; value: EnquiryInput }
  | { kind: "spam" }
  | { kind: "invalid"; error: string; field: EnquiryField };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9][0-9 ()-]{6,18}[0-9]$/;

function field(form: FormData, name: string) {
  return String(form.get(name) ?? "").trim();
}

// Validates a submitted enquiry. A filled honeypot field ("website") marks it as spam and it is dropped silently.
export function parseEnquiry(form: FormData): ParseResult {
  if (field(form, "website")) return { kind: "spam" };

  const name = field(form, "name");
  const business = field(form, "business");
  const need = field(form, "need");
  const method = field(form, "contactMethod");
  const contactValue = field(form, "contactValue");

  if (!name || name.length > 120) return { kind: "invalid", error: "Add your name.", field: "name" };
  if (business.length > 160) return { kind: "invalid", error: "Business name is too long.", field: "business" };
  if (!need || need.length > 2000) return { kind: "invalid", error: "Tell us what you need, in a few lines.", field: "need" };
  if (method !== "whatsapp" && method !== "email") {
    return { kind: "invalid", error: "Choose WhatsApp or email.", field: "contactMethod" };
  }
  if (method === "email" && !EMAIL.test(contactValue)) {
    return { kind: "invalid", error: "Enter a valid email address.", field: "contactValue" };
  }
  if (method === "whatsapp" && !PHONE.test(contactValue)) {
    return {
      kind: "invalid",
      error: "Enter a WhatsApp number with country code, e.g. +234 800 000 0000.",
      field: "contactValue",
    };
  }

  return {
    kind: "ok",
    value: { name, business, need, contactMethod: method, contactValue },
  };
}

// Connection is created lazily so the build does not need DATABASE_URL.
function sql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  return neon(url);
}

export async function saveEnquiry(e: EnquiryInput): Promise<void> {
  await sql()`
    insert into meridian.enquiries (name, business, need, contact_method, contact_value)
    values (${e.name}, ${e.business}, ${e.need}, ${e.contactMethod}, ${e.contactValue})
  `;
}

export type EnquiryRow = {
  id: number;
  created_at: string;
  name: string;
  business: string;
  need: string;
  contact_method: ContactMethod;
  contact_value: string;
};

export async function listEnquiries(): Promise<EnquiryRow[]> {
  const rows = await sql()`
    select id, created_at, name, business, need, contact_method, contact_value
    from meridian.enquiries
    order by created_at desc
    limit 200
  `;
  return rows as EnquiryRow[];
}
