"use client";

import { useActionState, useState } from "react";
import { submitEnquiry } from "@/app/actions";
import { IDLE } from "@/lib/form-state";

// Enquiry form (DESIGN.md §2). Stores only: it sends no email or message to anyone.
export default function EnquiryForm() {
  const [state, action, pending] = useActionState(submitEnquiry, IDLE);
  const [method, setMethod] = useState<"whatsapp" | "email">("whatsapp");

  if (state.status === "ok") {
    return (
      <p className="enquiry-done" role="status">
        Thanks. Your enquiry is in.
      </p>
    );
  }

  return (
    <form action={action} className="enquiry">
      <label>
        <span>Your name</span>
        <input name="name" required maxLength={120} autoComplete="name" />
      </label>
      <label>
        <span>Business <em>(optional)</em></span>
        <input name="business" maxLength={160} autoComplete="organization" />
      </label>
      <label>
        <span>What do you need built?</span>
        <textarea name="need" required maxLength={2000} rows={4} placeholder="The product, who uses it, and the one thing it must do." />
      </label>

      <fieldset className="method">
        <legend>How should we reach you?</legend>
        <label className="choice">
          <input
            type="radio"
            name="contactMethod"
            value="whatsapp"
            checked={method === "whatsapp"}
            onChange={() => setMethod("whatsapp")}
          />
          <span>WhatsApp</span>
        </label>
        <label className="choice">
          <input
            type="radio"
            name="contactMethod"
            value="email"
            checked={method === "email"}
            onChange={() => setMethod("email")}
          />
          <span>Email</span>
        </label>
      </fieldset>

      <label>
        <span>{method === "whatsapp" ? "WhatsApp number" : "Email address"}</span>
        <input
          key={method}
          name="contactValue"
          required
          maxLength={160}
          inputMode={method === "whatsapp" ? "tel" : "email"}
          autoComplete={method === "whatsapp" ? "tel" : "email"}
          placeholder={method === "whatsapp" ? "+234 800 000 0000" : "you@business.ng"}
        />
      </label>

      {/* Honeypot: hidden from people, filled in by bots. */}
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {state.status === "error" && state.message ? (
        <p className="enquiry-error" role="alert">{state.message}</p>
      ) : null}

      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send my enquiry"}
      </button>
    </form>
  );
}
