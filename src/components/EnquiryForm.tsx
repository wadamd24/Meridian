"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitEnquiry } from "@/app/actions";
import { blocksSubmit, EMAIL_PATTERN, PHONE_PATTERN } from "@/lib/enquiry-rules";
import { IDLE } from "@/lib/form-state";

const ERROR_ID = "enquiry-error";

// Enquiry form (DESIGN.md §2). Stores only: it sends no email or message to anyone.
export default function EnquiryForm() {
  const [state, action, pending] = useActionState(submitEnquiry, IDLE);
  const [method, setMethod] = useState<"whatsapp" | "email">("whatsapp");
  const formRef = useRef<HTMLFormElement>(null);

  // After a rejected submission, refill what was typed and point to the field the error is about.
  const values = state.status === "error" ? state.values : undefined;
  const errorField = state.status === "error" ? state.field : undefined;
  const invalid = (name: string) =>
    errorField === name ? { "aria-invalid": true as const, "aria-describedby": ERROR_ID } : {};

  useEffect(() => {
    if (state.status !== "error" || !state.field) return;
    const el = formRef.current?.elements.namedItem(state.field);
    // A radio group comes back as a RadioNodeList: focus the checked radio (or the first one).
    const target = el instanceof RadioNodeList ? (Array.from(el).find((r) => (r as HTMLInputElement).checked) ?? el[0]) : el;
    if (target instanceof HTMLElement) target.focus();
  }, [state]);

  // The form sets noValidate so it can run the browser's checks itself, minus the strict built-in email
  // check (see blocksSubmit). The first field that fails gets the browser's usual message and focus.
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    for (const el of Array.from(e.currentTarget.elements)) {
      if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) || el.name === "website") continue;
      if (blocksSubmit(el.validity)) {
        e.preventDefault();
        el.reportValidity();
        el.focus();
        return;
      }
    }
  }

  if (state.status === "ok") {
    return (
      <p className="enquiry-done" role="status">
        Thanks. Your enquiry is in.
      </p>
    );
  }

  const whatsapp = method === "whatsapp";

  return (
    <form action={action} className="enquiry" ref={formRef} noValidate onSubmit={onSubmit}>
      <p className="form-note">All fields are required unless marked optional.</p>
      <label>
        <span>Your name</span>
        <input name="name" required maxLength={120} autoComplete="name" defaultValue={values?.name} {...invalid("name")} />
      </label>
      <label>
        <span>Business <em>(optional)</em></span>
        <input
          name="business"
          maxLength={160}
          autoComplete="organization"
          defaultValue={values?.business}
          {...invalid("business")}
        />
      </label>
      <label>
        <span>What do you need built?</span>
        <textarea
          name="need"
          required
          maxLength={2000}
          rows={4}
          placeholder="The product, who uses it, and the one thing it must do."
          defaultValue={values?.need}
          {...invalid("need")}
        />
      </label>

      <fieldset className="method">
        <legend>How should we reach you?</legend>
        <label className="choice">
          <input
            type="radio"
            name="contactMethod"
            value="whatsapp"
            checked={whatsapp}
            onChange={() => setMethod("whatsapp")}
          />
          <span>WhatsApp</span>
        </label>
        <label className="choice">
          <input
            type="radio"
            name="contactMethod"
            value="email"
            checked={!whatsapp}
            onChange={() => setMethod("email")}
          />
          <span>Email</span>
        </label>
      </fieldset>

      <label>
        <span>{whatsapp ? "WhatsApp number" : "Email address"}</span>
        <input
          key={method}
          name="contactValue"
          type={whatsapp ? "tel" : "email"}
          required
          maxLength={160}
          pattern={whatsapp ? PHONE_PATTERN : EMAIL_PATTERN}
          title={whatsapp ? "A WhatsApp number with country code, e.g. +234 800 000 0000" : "An email address, e.g. you@business.ng"}
          inputMode={whatsapp ? "tel" : "email"}
          autoComplete={whatsapp ? "tel" : "email"}
          placeholder={whatsapp ? "+234 800 000 0000" : "you@business.ng"}
          defaultValue={values?.contactMethod === method ? values?.contactValue : undefined}
          {...invalid("contactValue")}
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
        <p className="enquiry-error" id={ERROR_ID} role="alert">{state.message}</p>
      ) : null}

      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send my enquiry"}
      </button>
    </form>
  );
}
