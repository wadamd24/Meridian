// Client-safe enquiry rules, shared by the form (browser checks) and the server (src/lib/enquiries.ts).
// No imports: the form bundles this file, so it must not pull in the database client.

/** The visible fields of the enquiry form. */
export const ENQUIRY_FIELDS = ["name", "business", "need", "contactMethod", "contactValue"] as const;
export type EnquiryField = (typeof ENQUIRY_FIELDS)[number];

// HTML `pattern` values that accept the same input as the server's EMAIL and PHONE checks, after trimming.
// Written to be valid under the `v` regex flag browsers use for `pattern` (hence `\(`, `\)`, `\-`).
export const EMAIL_PATTERN = "\\s*[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}\\s*";
export const PHONE_PATTERN = "\\s*\\+?[0-9][0-9 \\(\\)\\-]{6,18}[0-9]\\s*";
