// Unit tests for the enquiry rules. Run with `npm test` (Node's built-in test runner, no extra dependencies).
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseEnquiry } from "../src/lib/enquiries.ts";
import { blocksSubmit, EMAIL_PATTERN, ENQUIRY_FIELDS, PHONE_PATTERN } from "../src/lib/enquiry-rules.ts";
import { echoValues } from "../src/lib/form-state.ts";

function form(fields: Record<string, string>): FormData {
  const f = new FormData();
  for (const [k, v] of Object.entries(fields)) f.set(k, v);
  return f;
}

const valid = { name: "Ada", business: "", need: "A booking tool", contactMethod: "whatsapp", contactValue: "+234 800 000 0000" };

test("a valid enquiry parses", () => {
  assert.equal(parseEnquiry(form(valid)).kind, "ok");
});

test("a filled honeypot is treated as spam", () => {
  assert.equal(parseEnquiry(form({ ...valid, website: "x" })).kind, "spam");
});

test("each error names the field it is about", () => {
  const cases: [Record<string, string>, string][] = [
    [{ ...valid, name: "" }, "name"],
    [{ ...valid, business: "x".repeat(161) }, "business"],
    [{ ...valid, need: " " }, "need"],
    [{ ...valid, contactMethod: "sms" }, "contactMethod"],
    [{ ...valid, contactValue: "12" }, "contactValue"],
    [{ ...valid, contactMethod: "email", contactValue: "a@b" }, "contactValue"],
  ];
  for (const [input, field] of cases) {
    const r = parseEnquiry(form(input));
    assert.equal(r.kind, "invalid");
    if (r.kind === "invalid") assert.equal(r.field, field);
  }
});

// The browser `pattern` must never block input the server would accept, nor let through input it would reject.
// Browsers compile `pattern` as ^(?:...)$ with the `v` flag.
const htmlPattern = (p: string) => new RegExp(`^(?:${p})$`, "v");

test("the email pattern agrees with the server", () => {
  const samples = ["you@business.ng", " you@business.ng ", "a@b", "a@b.c", "a b@c.ng", "no-at.ng", "x@y.com", "@b.ng"];
  for (const s of samples) {
    const server = parseEnquiry(form({ ...valid, contactMethod: "email", contactValue: s })).kind === "ok";
    assert.equal(htmlPattern(EMAIL_PATTERN).test(s), server, s);
  }
});

test("the phone pattern agrees with the server", () => {
  const samples = ["+234 800 000 0000", "08000000000", " +234 (800) 000-0000 ", "12", "+234", "phone", "+234 800 000 0000 0000 0000", "+2348000000000"];
  for (const s of samples) {
    const server = parseEnquiry(form({ ...valid, contactValue: s })).kind === "ok";
    assert.equal(htmlPattern(PHONE_PATTERN).test(s), server, s);
  }
});

test("echoValues copies only the named text fields, capped in length", () => {
  const f = form({ ...valid, website: "bot", need: "x".repeat(5000) });
  const out = echoValues(f, ENQUIRY_FIELDS);
  assert.deepEqual(Object.keys(out).sort(), [...ENQUIRY_FIELDS].sort());
  assert.equal(out.need.length, 2000);
  assert.equal(out.website, undefined);
});

test("the browser's strict email check never blocks an address the server accepts", () => {
  const none = { valid: false, valueMissing: false, typeMismatch: false, patternMismatch: false, tooLong: false, tooShort: false, badInput: false, customError: false };
  // Chrome flags `adé@biz.ng` as typeMismatch for type="email"; the server accepts it.
  assert.equal(blocksSubmit({ ...none, typeMismatch: true }), false);
  const accented = { ...valid, contactMethod: "email", contactValue: "adé@biz.ng" };
  assert.equal(parseEnquiry(form(accented)).kind, "ok");
  assert.ok(new RegExp(`^(?:${EMAIL_PATTERN})$`, "v").test("adé@biz.ng"));
  // Every other failed check still stops the form.
  for (const k of ["valueMissing", "patternMismatch", "tooLong", "tooShort", "badInput", "customError"] as const) {
    assert.equal(blocksSubmit({ ...none, [k]: true }), true, k);
  }
  assert.equal(blocksSubmit({ ...none, valid: true }), false);
});
