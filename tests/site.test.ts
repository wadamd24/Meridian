// Checks the built home page (needs `npm run build` first; skipped otherwise).
// Covers the static parts of the improvements pass: head tags, icons, landmarks, labels, no third-party scripts.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const built = ".next/server/app/index.html";
const skip = existsSync(built) ? false : "run `npm run build` first";
const html = skip ? "" : readFileSync(built, "utf8");
const count = (re: RegExp) => (html.match(re) ?? []).length;

test("head has title, description, Open Graph and Twitter tags", { skip }, () => {
  for (const tag of ['property="og:title"', 'property="og:description"', 'property="og:image"', 'name="twitter:card"', 'name="description"']) {
    assert.ok(html.includes(tag), tag);
  }
  assert.match(html, /<html lang="en"/);
  assert.match(html, /og:image" content="[^"]*\/opengraph-image\.png/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
});

test("favicon, icon and apple-touch-icon are linked and built", { skip }, () => {
  assert.match(html, /rel="icon" href="\/favicon\.ico/);
  assert.match(html, /rel="icon" href="\/icon\.png/);
  assert.match(html, /rel="apple-touch-icon" href="\/apple-icon\.png/);
  for (const f of ["favicon.ico", "icon.png", "apple-icon.png", "opengraph-image.png"]) {
    assert.ok(existsSync(`.next/server/app/${f}.body`), f);
  }
});

test("one h1, landmarks and a skip link to main", { skip }, () => {
  assert.equal(count(/<h1[\s>]/g), 1);
  assert.match(html, /<a class="skip" href="#main">/);
  assert.match(html, /<main id="main"/);
  assert.match(html, /<nav aria-label="Main"/);
  assert.equal(count(/<footer[\s>]/g), 1);
});

test("every enquiry field has a label and the right keyboard", { skip }, () => {
  const form = html.slice(html.indexOf('<form'), html.indexOf("</form>"));
  // Each visible field sits inside a <label> (the honeypot is hidden from people and assistive tech).
  const fields = form.replace(/<div class="hp"[\s\S]*?<\/div>/, "").match(/<(input|textarea)(?![^>]*type="hidden")[^>]*>/g) ?? [];
  assert.equal(fields.length, 6);
  const labels = (form.replace(/<div class="hp"[\s\S]*?<\/div>/, "").match(/<label[\s>][\s\S]*?<\/label>/g) ?? []);
  assert.equal(labels.length, 6); // 4 text fields + 2 radios, each wrapping its control
  for (const l of labels) assert.match(l, /<(input|textarea)/);
  assert.match(form, /name="contactValue"[^>]*type="tel"|type="tel"[^>]*name="contactValue"/);
  assert.match(form, /All fields are required unless marked optional\./);
});

test("no third-party scripts or trackers", { skip }, () => {
  const srcs = [...html.matchAll(/<script[^>]*src="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(srcs.length > 0);
  for (const s of srcs) assert.ok(s.startsWith("/_next/"), s);
  assert.doesNotMatch(html, /googletagmanager|google-analytics|gtag\(|fbq\(|hotjar|plausible|clarity\.ms/i);
});

test("prices and terms are unchanged", { skip }, () => {
  for (const s of ["₦1,500,000", "₦2,000,000", "From ₦1.5M", "50% on delivery", "50% when you sign the plan, 50% when it&#x27;s live", "bugs are fixed free for 30", "I sign off every release myself"]) {
    assert.ok(html.includes(s), s);
  }
});
