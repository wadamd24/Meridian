// Checks the built home page. Needs `npm run build` first: without a build these tests fail rather than skip,
// so a run that never built the site cannot pass by testing nothing.
// Covers the static parts of the improvements pass: head tags, icons, landmarks, labels, no third-party scripts,
// and that the wording reused in the head and share image is copied word for word from the approved design.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { DESCRIPTION, HEADLINE, TITLE } from "../src/lib/site-copy.ts";

const built = ".next/server/app/index.html";
const html = existsSync(built) ? readFileSync(built, "utf8") : "";

test("the site has been built", () => {
  assert.ok(html, "no build found: run `npm run build` before `npm test`");
});

// Visible text of an HTML fragment: tags removed, entities and whitespace normalised.
function text(fragment: string): string {
  return fragment
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ")
    .replace(/<br\s*\/?>/g, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;|&#160;|\u00a0/g, " ")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
}

const approved = readFileSync("design/approved.html", "utf8");
const approvedText = text(approved.slice(approved.indexOf("<body")));

test("title and description are copied word for word from the approved design", () => {
  assert.equal(TITLE, `Meridian · ${HEADLINE}`);
  // The approved h1 is the headline plus a full stop.
  assert.equal(text(approved.match(/<h1>[\s\S]*?<\/h1>/)![0]).trim(), `${HEADLINE}.`);
  // The approved hero lead is the description.
  assert.equal(text(approved.match(/<p class="lead">[\s\S]*?<\/p>/)![0]).trim(), DESCRIPTION);
  assert.ok(approvedText.includes(DESCRIPTION));
});

test("title and description also appear in the built page's <main> and <head>", () => {
  const main = text(html.slice(html.indexOf("<main"), html.indexOf("</main>")));
  assert.ok(main.includes(`${HEADLINE}.`), "headline in <main>");
  assert.ok(main.includes(DESCRIPTION), "description in <main>");
  assert.ok(html.includes(`<title>${TITLE}</title>`), "<title>");
  for (const p of ["og:title", "twitter:title"]) assert.ok(html.includes(`"${p}" content="${TITLE}"`), p);
  for (const p of ['name="description"', 'property="og:description"', 'name="twitter:description"']) {
    assert.ok(html.includes(`${p} content="${DESCRIPTION}"`), p);
  }
});

test("social image text is copied word for word from the approved design", () => {
  // Every piece of text drawn in the share image (scripts/brand-assets.html) and its alt text.
  const src = readFileSync("scripts/brand-assets.html", "utf8");
  const og = src.slice(src.indexOf('stage.innerHTML = `<div class="og">'), src.indexOf("drawGlobe(stage"));
  assert.equal(text(og.match(/<h1>[\s\S]*?<\/h1>/)![0]).trim(), `${HEADLINE}.`);
  assert.equal(text(approved.match(/<span class="eyebrow">[\s\S]*?<\/span>/)![0]).trim(), "Product studio · Nigeria");
  // All of the image's text, in order: the wordmark, the hero eyebrow and the hero headline.
  const drawn = text(og.slice(og.indexOf("<div class=\"og\">")).replace(/\$\{mark\(\)\}/g, "")).replace(/`;?\s*$/, "").trim();
  assert.equal(drawn, `MERIDIAN Product studio · Nigeria ${HEADLINE}.`);
  for (const piece of ["Meridian", "Product studio · Nigeria", `${HEADLINE}.`]) {
    assert.ok(approvedText.toLowerCase().includes(piece.toLowerCase()), `"${piece}" not on the approved page`);
  }
  // No price, number other than the approved 14 days, guarantee or proof in the image.
  assert.doesNotMatch(text(og), /₦|%|guarantee|client|trusted/i);
  const alt = readFileSync("src/app/opengraph-image.alt.txt", "utf8").trim();
  assert.ok(alt.includes(`${HEADLINE}.`) || alt.includes(HEADLINE), "alt text uses the approved headline");
  assert.doesNotMatch(alt, /₦|%|guarantee|client|trusted/i);
});
const count = (re: RegExp) => (html.match(re) ?? []).length;

test("head has title, description, Open Graph and Twitter tags", () => {
  for (const tag of ['property="og:title"', 'property="og:description"', 'property="og:image"', 'name="twitter:card"', 'name="description"']) {
    assert.ok(html.includes(tag), tag);
  }
  assert.match(html, /<html lang="en"/);
  assert.match(html, /og:image" content="[^"]*\/opengraph-image\.png/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
});

test("favicon, icon and apple-touch-icon are linked and built", () => {
  assert.match(html, /rel="icon" href="\/favicon\.ico/);
  assert.match(html, /rel="icon" href="\/icon\.png/);
  assert.match(html, /rel="apple-touch-icon" href="\/apple-icon\.png/);
  for (const f of ["favicon.ico", "icon.png", "apple-icon.png", "opengraph-image.png"]) {
    assert.ok(existsSync(`.next/server/app/${f}.body`), f);
  }
});

test("one h1, landmarks and a skip link to main", () => {
  assert.equal(count(/<h1[\s>]/g), 1);
  assert.match(html, /<a class="skip" href="#main">/);
  assert.match(html, /<main id="main"/);
  assert.match(html, /<nav aria-label="Main"/);
  assert.equal(count(/<footer[\s>]/g), 1);
});

test("every enquiry field has a label and the right keyboard", () => {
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

test("no third-party scripts or trackers", () => {
  const srcs = [...html.matchAll(/<script[^>]*src="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(srcs.length > 0);
  for (const s of srcs) assert.ok(s.startsWith("/_next/"), s);
  assert.doesNotMatch(html, /googletagmanager|google-analytics|gtag\(|fbq\(|hotjar|plausible|clarity\.ms/i);
});

test("prices and terms are unchanged", () => {
  for (const s of ["₦1,500,000", "₦2,000,000", "From ₦1.5M", "50% on delivery", "50% when you sign the plan, 50% when it&#x27;s live", "bugs are fixed free for 30", "I sign off every release myself"]) {
    assert.ok(html.includes(s), s);
  }
});
