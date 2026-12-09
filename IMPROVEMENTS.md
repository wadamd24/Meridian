# Improvements beyond the approved design

Each entry: what changed, why (the reasoning or evidence), and the expected effect. See DESIGN.md §3.

No price, term, promise, testimonial, client name or proof element was changed or added in any entry below. Nothing sends data anywhere: enquiries are only stored.

## Made

### Pass 1: justified improvements (December 2026)

**How it was measured.** Everything below was measured on a local production build (`next build` + `next start`). The Vercel preview could not be reached from the build environment, so the numbers should be re-checked there.
- Lighthouse 13.7.0, mobile, default simulated throttling: 150 ms RTT, about 1.6 Mbps, 4× CPU slowdown. Three runs before and three after.
- axe-core 4 (WCAG 2.0/2.1/2.2 A and AA tags plus best practice).
- Playwright with Chrome at 390×844 and 360×800 (touch, mobile), and with `reducedMotion: 'reduce'`.

| Measure | Before (3 runs) | After (3 runs) |
|---|---|---|
| Performance score | 99 / 99 / 99 | 99 / 99 / 100 |
| Accessibility score | 98 | 100 |
| Best practices score | 96 (console error: favicon 404) | 100 |
| SEO score | 100 | 100 |
| LCP | 0.8 s | 0.8 s |
| TBT | 140 / 130 / 130 ms | 90 / 100 / 80 ms |
| CLS | 0 | 0 |
| Page weight | 427 KiB | 256 KiB (−40%) |
| `/favicon.ico` | 404 | 200 |
| Horizontal scroll at 390 / 360 | none / none | none / none |
| axe violations | 2 (`landmark-one-main`, `region`) | 0 |

All three speed targets (LCP ≤ 2.5 s, CLS ≤ 0.1, TBT ≤ 200 ms) were already met before this pass and are still met.

#### 1. Favicon, app icons and social sharing image
- **What:** Added `favicon.ico` (16, 32 and 48 px), `icon.png` (192 px), `apple-icon.png` (180 px) and a 1200×630 `opengraph-image.png` with alt text, using the App Router file conventions. I checked these conventions against the docs bundled with the installed Next.js 16.4.6. The icons are the existing nav mark (the grey circle with the gold meridian ellipse) on the page background. At 16–48 px the strokes are slightly heavier so the mark stays legible in a tab. The social image uses only approved elements: the mark, the MERIDIAN wordmark, the hero eyebrow and the hero headline word for word ("Product studio · Nigeria", "Your product, live in 14 days."), the globe frozen on day 14, and the `:root` palette. It shows no price, proof or new claim. `scripts/make-brand-assets.mjs` regenerates every asset from `scripts/brand-assets.html`.
- **Files:** `src/app/favicon.ico`, `src/app/icon.png`, `src/app/apple-icon.png`, `src/app/opengraph-image.png`, `src/app/opengraph-image.alt.txt`, `scripts/brand-assets.html`, `scripts/make-brand-assets.mjs`.
- **Why it helps win clients:** Most first contact happens through links shared on WhatsApp, LinkedIn and X. A link with a branded preview card looks like a real, established studio. A bare URL looks like a draft. A blank tab icon has the same effect, and it caused the only console error on the page.
- **Evidence:** `/favicon.ico` went from 404 to 200. Lighthouse "errors-in-console" now passes, and best practices went from 96 to 100. `og:image` and `twitter:image` resolve with `image/png` at 1200×630.

#### 2. Page metadata
- **What:** The title changed from "Meridian" to "Meridian · Your product, live in 14 days". The description is the hero lead, word for word. Added `metadataBase`, Open Graph (`og:title`, `og:description`, `og:image`, `og:type`, `og:locale` en_NG, `og:site_name`), a `summary_large_image` Twitter card, `theme-color` and `color-scheme`. `lang="en"` was already set. The old description read "…fixed date, live in 14 days". It was a paraphrase, so the exact approved sentence replaces it.
- **Files:** `src/app/layout.tsx`.
- **Why:** The title is what shows in search results, tabs and share cards. "Meridian" alone says nothing about the offer. The headline says it in six words. Reusing approved wording adds no new claim.
- **`metadataBase`:** There is no domain yet (the draft banner says it comes at launch). The order is: `NEXT_PUBLIC_SITE_URL` if set, then the Vercel production URL in production or the deployment URL on previews, then localhost. See "For the owner".

#### 3. Landmarks and a skip link
- **What:** The page now has a `<header>` (the draft banner and nav), a `<main id="main">`, and a `<footer>` outside main. The nav is labelled "Main". A "Skip to content" link appears first in the tab order. It is visible only on keyboard focus and jumps to `#main`. Before, the hero was the page's only `<header>`, which made it the banner landmark, and there was no `<main>`.
- **Files:** `src/app/page.tsx`, `src/app/globals.css`.
- **Why:** Screen-reader and keyboard users can skip straight to the offer. Before, they had to pass the banner and nav on every visit.
- **Evidence:** WCAG 2.4.1 Bypass Blocks and 1.3.1 Info and Relationships. axe `landmark-one-main` and `region` went from failing to passing.
- **Visual change:** none, except the skip link while it has keyboard focus.

#### 4. Contrast fixes (smallest change that passes)
Ratios were computed against the actual composited backgrounds. axe missed these three because they come from opacity and alpha.

| Element | Old | Old ratio | New | New ratio | Criterion |
|---|---|---|---|---|---|
| Form field and choice borders | `--edge-strong` rgba(176,198,230,0.28) | 1.96:1 | new `--field-edge` rgba(176,198,230,0.5) | 3.45:1 | 1.4.11 Non-text Contrast (3:1) |
| Placeholder text | rgba(147,162,184,0.6) | 3.23:1 | `--muted` #93a2b8 | 6.58:1 | 1.4.3 Contrast (4.5:1) |
| "(optional)" hint | `--muted` at 0.7 opacity | 3.46:1 | `--muted` | 5.48:1 or better | 1.4.3 |

- `--edge-strong` itself is unchanged, so cards, the preview window and the scrubber look exactly as approved. Only form fields use the new token.
- I checked every other text and token pair. Muted on the page background is 7.60:1, gold is 10.76:1, the dark button text on gold is 10.01:1, and the cyan focus ring on the panels is 11.06:1. All pass.
- **Files:** `src/app/globals.css`.
- **Why:** On a phone outdoors in bright light, a 2:1 field border makes the form look like loose text, not boxes to tap. The form is the only conversion point on the page.

#### 5. Visible focus everywhere
- **What:** The cyan `:focus-visible` ring the approved design used on links and buttons now also covers FAQ `<summary>` elements, inputs and textareas. Text fields also get a cyan border. For the WhatsApp/Email choice, the whole choice tile gets the ring, not just the 20 px radio.
- **Files:** `src/app/globals.css`.
- **Evidence:** WCAG 2.4.7 Focus Visible. Tabbing through the page in Playwright gave 29 stops, starting with the skip link, and each showed a visible ring. The nav is not sticky, so nothing can hide focus (2.4.11 Focus Not Obscured).

#### 6. Accessible names on the scrubber's day buttons
- **What:** The day buttons show "01"…"14" but were named "Day 1"…"Day 14". The names are now "Day 01"…"Day 14", so the visible text is part of the name.
- **Files:** `src/components/Scrubber.tsx`.
- **Evidence:** WCAG 2.5.3 Label in Name. Lighthouse `label-content-name-mismatch` went from failing to passing. A voice-control user saying "click 05" now hits the button.

#### 7. Enquiry form: right keyboard, required fields stated in text, errors tied to fields, nothing lost on error
- **What:**
  - **Keyboard:** The contact field is now `type="tel"` for WhatsApp and `type="email"` for email, not just `inputmode`.
  - **Browser checks:** `pattern` attributes apply the same rules as the server, so a mistyped number or email is caught before the round trip. Tests prove the browser and server rules agree.
  - **Required fields:** A line at the top says "All fields are required unless marked optional." Before, required fields were not marked at all.
  - **Errors:** The server now reports which field an error is about. That field gets `aria-invalid` and `aria-describedby` pointing at the message, and focus moves to it. The message keeps `role="alert"`, so it is announced.
  - **Nothing lost on error:** React 19 resets a form after each server action. A rejected submission, such as a database hiccup, used to wipe the whole brief someone had typed on their phone. The server now hands back what was typed, and the form refills it. These values are only echoed back to the same browser. Nothing extra is stored or sent.
  - **Layout:** The selected WhatsApp/Email tile gets a gold border, and the radio no longer shrinks at 360 px (it was 13 px wide). On screens up to 480 px, the booking card's side padding goes from 24 to 16 px, so the fields are 16 px wider.
- **Files:** `src/components/EnquiryForm.tsx`, `src/lib/enquiry-rules.ts` (new; client-safe, so the form does not bundle the database client), `src/lib/enquiries.ts` (errors now name their field; the validation rules and the insert are unchanged), `src/lib/form-state.ts`, `src/app/actions.ts` (the error result carries the field and the typed values; the store-only path is unchanged), `src/app/globals.css`.
- **Why it helps win clients:** This form is the only way a first client can reach Meridian. A phone keypad for the number, early correction of typos, and never losing a typed brief all directly reduce abandoned enquiries.
- **Evidence:** WCAG 3.3.1 Error Identification, 3.3.2 Labels or Instructions, 4.1.3 Status Messages and 1.3.5 Identify Input Purpose (`autocomplete` was already present). In Chrome, a bad number is blocked before submit, and a server-side failure keeps every field's text (Playwright test).

**Before and after at 390 px (form):**
- *Before:* field borders were barely visible against the card. Nothing said which fields were required. The contact field was a plain text input with a phone keypad hint. A server error cleared every field.
- *After:* fields have clearly visible borders, and a line under the intro states the rule for required fields. The contact field is a real tel or email input. A server error keeps the text, and focus goes to the field at fault.

#### 8. Reduced motion covers everything
- **What:** Under `prefers-reduced-motion: reduce`, all CSS animations and transitions are off and `scroll-behavior` is `auto`. Before, only the progress bar and preview blocks were covered. The globe was already static in this mode (frozen on day 14), as DESIGN.md §1 requires.
- **Files:** `src/app/globals.css`.
- **Evidence:** WCAG 2.3.3 Animation from Interactions. With reduced motion emulated, `document.getAnimations().length` is 0 and every transition duration is 0 s.

#### 9. Phone layout: the preview window's sidebar now hides below 520 px as intended
- **What:** The approved CSS had a rule to hide the fake app's sidebar on phones (`.side { display: none }` at ≤520 px). The later `.side { display: grid }` rule overrode it, so on phones four grey bars stacked above the preview. I moved the phone rule after the base rule.
- **Files:** `src/app/globals.css`.
- **Before (390 px):** the preview window opened with four stacked grey lines, then the "PREVIEW · DAY 5" stamp, about 150 px of extra scrolling.
- **After:** the window opens straight on the stamp and the app blocks, as the approved CSS intended. Desktop is unchanged; the sidebar still shows at 1280 px.

#### 10. Speed: the ₦ sign no longer pulls in 180 KiB of fonts
- **What:** Google's "latin" font subset does not contain ₦ (U+20A6). Because the prices use it, every visitor downloaded the full latin-ext file of all three fonts: Inter 83 KiB, Unbounded 88 KiB and IBM Plex Mono 9 KiB. Three tiny fonts now contain only the ₦ glyph, about 1 KiB each, cut from the same font files. They come first in each font stack with `unicode-range: U+20A6`. The glyph looks identical. Any other latin-ext character added later still falls back to the full files, so nothing breaks.
- **Files:** `src/app/fonts/naira-*.woff2`, `src/app/fonts/README.md` (source, OFL licence, how to rebuild), `src/app/globals.css`.
- **Licence:** All three fonts are SIL OFL 1.1. The subsets are renamed "Meridian Naira …" so they do not use any Reserved Font Name.
- **Evidence:** Page weight went from 427 KiB to 256 KiB. Before, six font files (275 KiB) were transferred. After, three preloaded files plus three 1 KiB files (98 KiB). At Lighthouse's simulated 1.6 Mbps, the 180 KiB saved is about 0.9 s of download.
- **Why:** DESIGN.md §3 names faster loading on Nigerian connections as a goal. The Scout's sources put average mobile speed (nPerf, about 14.7 Mbps) far below the median (Ookla, 44 Mbps), and rural speeds were not sourced. Many visitors will be on much slower links. Less data also means less cost to visitors on metered data.
- **Already in place (no change needed):** fonts are self-hosted with `next/font` and `display: swap`, using only the weights the design uses. The page is statically rendered. There are no images except the canvas. There are no third-party scripts.

#### 11. Speed: the globe stops drawing when it is off screen
- **What:** The globe used to redraw about 60 times a second, with glow effects, for as long as the page was open, including while someone was filling in the form far below it. An `IntersectionObserver` now pauses it off screen and resumes it when it scrolls back.
- **Files:** `src/components/Globe.tsx`.
- **Why:** On low-end Android phones, a constant canvas loop makes scrolling and typing janky and drains battery. Lighthouse cannot show this, because the globe is in view during its test. Expected effect: smoother form entry on budget phones.

#### 12. Tests
- **What:** Added `npm test`, which uses Node's built-in test runner and adds no dependencies.
  - `tests/enquiry.test.ts`: validation, honeypot, each error's field, and browser/server pattern agreement.
  - `tests/site.test.ts`: checks the built page for head tags, icons, one `<h1>`, landmarks, skip link, a label on every field, no third-party scripts, and that the prices and terms text is unchanged.
- **Files:** `tests/*`, `package.json`, `tsconfig.json` (`allowImportingTsExtensions`, so the tests run on Node's native TypeScript support).

### Checked, no change needed
- **Sending (DESIGN.md §2):** No code sends anything. I searched for `fetch(`, mail, SMS, webhook, WhatsApp and `wa.me` calls and found none. `submitEnquiry` only inserts into `meridian.enquiries`.
- **Cookies and trackers:** No analytics, trackers or third-party scripts. The only cookie is `meridian_admin`, an httpOnly, strict, `/admin`-scoped session cookie set only when the owner signs in. It is strictly necessary, so it needs no consent banner.
- **Images:** The page has no `<img>` elements, so `next/image` does not apply. The work "screenshots" are CSS drawings marked `aria-hidden`.
- **Headings:** One `<h1>`, and no skipped levels.
- **Tap targets:** Every visible control is at least 24×24 CSS px (WCAG 2.5.8). Buttons and fields are 44–48 px tall. The 20 px radios sit inside 48 px tall label tiles, which are the actual tap target.

### Where this pass and its spec differed from DESIGN.md
- **Section name:** The task spec asked for an "Owner decisions" section. DESIGN.md §4 calls it "For the owner". DESIGN.md wins, so the heading below is "For the owner (owner decisions)".
- **Social image headline:** The spec says the image may show a timeline only if it appears word for word on the approved page. "Your product, live in 14 days." is the approved hero headline, word for word, so it is used unchanged.

## For the owner (owner decisions)

These touch promises, data-handling statements or contact routes. Not made.

1. **What happens after an enquiry.** The booking section says "A free 20-minute call. You'll leave with a plan and a fixed price.", and the buttons say "Book a free call" and "Book a call". The form only stores the enquiry. No call is booked, and nothing tells the person what happens next. The confirmation ("Thanks. Your enquiry is in.") promises nothing false, so it is not a mismatch. It just leaves the next step open. *Suggested*, if you are happy to commit to it: "Thanks. Your enquiry is in. Dahiru will reply on WhatsApp or email to set up your free call." Add a reply time ("within one working day") only if you will keep it.
2. **Privacy notice near the form.** There is no approved privacy text, so nothing was added. The form collects a name, business, a WhatsApp number or email, and a project description. The Scout's research cites the NDPA 2023 and the NDPC's GAID 2025, which expect a notice where data is collected. Suggest one or two lines under the form saying what is collected, why, how long it is kept and who to contact, plus a full notice page. **Have a lawyer review the wording.**
3. **A named contact route (WhatsApp number or email).** The research lists this as a must-have for trust, and the draft banner says contact details come at launch. Not added, because it is a contact promise and a route for messages.
4. **The domain.** When the domain is ready, set `NEXT_PUBLIC_SITE_URL` (for example `https://meridian.ng`) in Vercel. Share cards and canonical URLs will then use it, not the `*.vercel.app` address.

## Suggestions noticed, not acted on

- **Founder photo.** The approved CSS has an `.avatar` style, but the founder card has no photo. A real photo of Dahiru would add trust. It must be a real photo, so it is your call.
- **Hero facts and terms wording.** The hero says "50% on delivery" and the pricing terms say "50% when it's live". They mean the same thing. Using one phrase in both places would read more clearly, but these are terms, so they are not touched.
- **Structured data.** JSON-LD for an `Organization` or `ProfessionalService` could help search. It needs the final domain and contact details, so it should wait until launch.
- **Globe on reduced data.** On phones with Data Saver on, the globe could be static. This is not done because the globe is part of the approved identity and costs no extra download.
- **Re-measure on the Vercel preview.** The numbers above come from a local production build, not from Vercel's edge. Run them again on the preview and after launch.
