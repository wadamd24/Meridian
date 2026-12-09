// Client-safe enquiry rules, shared by the form (browser checks) and the server (src/lib/enquiries.ts).
// No imports: the form bundles this file, so it must not pull in the database client.

/** The visible fields of the enquiry form. */
export const ENQUIRY_FIELDS = ["name", "business", "need", "contactMethod", "contactValue"] as const;
export type EnquiryField = (typeof ENQUIRY_FIELDS)[number];

// HTML `pattern` values that accept the same input as the server's EMAIL and PHONE checks, after trimming.
// Written to be valid under the `v` regex flag browsers use for `pattern` (hence `\(`, `\)`, `\-`).
export const EMAIL_PATTERN = "\\s*[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}\\s*";
export const PHONE_PATTERN = "\\s*\\+?[0-9][0-9 \\(\\)\\-]{6,18}[0-9]\\s*";

/** The parts of a browser `ValidityState` the form looks at. */
export type Validity = Pick<
  ValidityState,
  "valid" | "valueMissing" | "typeMismatch" | "patternMismatch" | "tooLong" | "tooShort" | "badInput" | "customError"
>;

/**
 * Should the browser stop the form being sent? Yes for any failed check except `typeMismatch`.
 * `type="email"` brings up the email keyboard, but the browser's own email check is stricter than the
 * server's (it rejects addresses like `adé@biz.ng`, which the server accepts). The `pattern` already
 * applies the server's rule, so the type check is ignored and no enquiry the server would take is blocked.
 */
export function blocksSubmit(v: Validity): boolean {
  if (v.valid) return false;
  return v.valueMissing || v.patternMismatch || v.tooLong || v.tooShort || v.badInput || v.customError;
}
