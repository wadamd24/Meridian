export type FormState = {
  status: "idle" | "ok" | "error";
  message?: string;
  /** The field the error is about, so the form can point to it (aria-describedby / aria-invalid). */
  field?: string;
  /** What the person typed, so a rejected submission does not wipe the form. Never stored or sent. */
  values?: Record<string, string>;
};

export const IDLE: FormState = { status: "idle" };

/** Copies the named text fields out of a submission, trimmed to `max` characters each. */
export function echoValues(form: FormData, names: readonly string[], max = 2000): Record<string, string> {
  const out: Record<string, string> = {};
  for (const name of names) {
    const v = form.get(name);
    if (typeof v === "string") out[name] = v.slice(0, max);
  }
  return out;
}
