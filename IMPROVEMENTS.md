# Improvements beyond the approved design

Each entry: what changed, why (the reasoning or evidence), and the expected effect. See DESIGN.md §3.

No price, term, promise, testimonial, client name or proof element was changed or added in any entry below. Nothing sends data anywhere: enquiries are only stored.

## Made

### Pass 1: justified improvements (December 2026)

**How it was measured.** Everything below was measured on a local production build (`next build` + `next start`).

> **Open blocker: not yet checked on the Vercel preview.** The spec's Done checks are meant to run on the preview build of this branch. The build environment could not reach Vercel, and this branch had not been pushed yet, so no preview existed to test. The PR must stay open with this blocker listed until someone with preview access runs the checks in "PR checklist" below and adds the results. Watch in particular whether Vercel Deployment Protection blocks crawlers from the `og:image` URL. If it does, share cards will show no image on previews (production is not affected).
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
- **Files:** `src/app/layout.tsx`, `src/lib/site-copy.ts`.
- **Why:** The title is what shows in search results, tabs and share cards. "Meridian" alone says nothing about the offer. The headline says it in six words. Reusing approved wording adds no new claim.
- **Proof it is word for word:** The wording lives in `src/lib/site-copy.ts`. `tests/site.test.ts` checks that the headline plus a full stop equals the approved `<h1>` text, and that the description equals the approved `<p class="lead">` in `design/approved.html` (line 209). It also checks that both appear in the built page's `<main>`, `<title>`, `description`, `og:*` and `twitter:*` tags. And it checks that the social image's text is exactly "MERIDIAN", "Product studio · Nigeria" and the approved headline, with no ₦, % or proof words.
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
  - **Email addresses the browser rejects but the server accepts:** `type="email"` brings up the email keyboard, but the browser's built-in email check is stricter than the server's. Chrome rejects `adé@biz.ng` ("A part followed by '@' should not contain the symbol 'é'"), while the server accepts it. The form now sets `noValidate` and runs the browser's checks itself on submit. Required fields, `pattern`, length and the other checks still stop the form and show the browser's usual message. Only the built-in email-type check is ignored, because the `pattern` already applies the server's own email rule. Checked in Chrome: an empty form and a bad phone number are stopped before sending, and `adé@biz.ng` now reaches the server.
  - **Focus on a contact-method error:** If the server reports a problem with the WhatsApp/Email choice, focus now moves to the selected radio. Before, nothing was focused, because the browser returns a radio group as a list, not a single field.
  - **Layout:** The selected WhatsApp/Email tile gets a gold border, and the radio no longer shrinks at 360 px (it was 13 px wide). On screens up to 480 px, the booking card's side padding goes from 24 to 16 px, so the fields are 16 px wider.
- **Files:** `src/components/EnquiryForm.tsx`, `src/lib/enquiry-rules.ts` (new; client-safe, so the form does not bundle the database client; also holds `blocksSubmit`, which decides which browser checks stop the form), `src/lib/enquiries.ts` (errors now name their field; the validation rules and the insert are unchanged), `src/lib/form-state.ts`, `src/app/actions.ts` (the error result carries the field and the typed values; the store-only path is unchanged), `src/app/globals.css`.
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
- **Files:** `src/app/fonts/naira-*.woff2`, `src/app/fonts/OFL.txt`, `src/app/fonts/README.md` (source, licence, how to rebuild), `src/app/globals.css`.
- **Licence:** All three fonts are SIL OFL 1.1. The subsets are renamed "Meridian Naira Display/Body/Mono" inside the font files themselves (name IDs 1, 3, 4 and 6), not only in CSS, so they do not use any Reserved Font Name (IBM Plex reserves "Plex"). Only the copyright notice keeps the original authors' names, as the licence requires. The full licence text and the three copyright notices are now in `src/app/fonts/OFL.txt`.
- **Evidence:** Page weight went from 427 KiB to 256 KiB. Before, six font files (275 KiB) were transferred. After, three preloaded files plus three 1 KiB files (98 KiB). At Lighthouse's simulated 1.6 Mbps, the 180 KiB saved is about 0.9 s of download.
- **Why:** DESIGN.md §3 names faster loading on Nigerian connections as a goal. The Scout's sources put average mobile speed (nPerf, about 14.7 Mbps) far below the median (Ookla, 44 Mbps), and rural speeds were not sourced. Many visitors will be on much slower links. Less data also means less cost to visitors on metered data.
- **Already in place (no change needed):** fonts are self-hosted with `next/font` and `display: swap`, using only the weights the design uses. The page is statically rendered. There are no images except the canvas. There are no third-party scripts.

#### 11. Speed: the globe stops drawing when it is off screen
- **What:** The globe used to redraw about 60 times a second, with glow effects, for as long as the page was open, including while someone was filling in the form far below it. An `IntersectionObserver` now pauses it off screen and resumes it when it scrolls back. The build clock is shifted by the time spent off screen, so the day counter carries on from where it stopped instead of jumping ahead.
- **Files:** `src/components/Globe.tsx`.
- **Why:** On low-end Android phones, a constant canvas loop makes scrolling and typing janky and drains battery. Lighthouse cannot show this, because the globe is in view during its test. Expected effect: smoother form entry on budget phones.

#### 12. Tests
- **What:** Added `npm test`, which uses Node's built-in test runner and adds no dependencies.
  - `tests/enquiry.test.ts`: validation, honeypot, each error's field, and browser/server pattern agreement.
  - `tests/site.test.ts`: checks the built page for head tags, icons, one `<h1>`, landmarks, skip link, a label on every field, no third-party scripts, and that the prices and terms text is unchanged.
  - Without a build, the site tests now **fail** with "run `npm run build` before `npm test`". Before, they were skipped, so a run that never built the site passed while testing nothing.
- **Node version:** The tests run TypeScript directly with Node's built-in type stripping, which is on by default from Node 22.18. `package.json` now declares `"engines": { "node": ">=22.18.0" }`, so an older Node gives a clear warning, not a confusing failure.
- **Files:** `tests/*`, `package.json` (test script, `engines`), `tsconfig.json` (`allowImportingTsExtensions`, so the tests run on Node's native TypeScript support).

#### 13. README: how to run the tests and rebuild the brand assets
- **What:** The README now says that `npm test` must pass along with the build and type check, and that it needs a build first. It also says that `scripts/make-brand-assets.mjs` regenerates the icons and social image.
- **Files:** `README.md`, `scripts/brand-assets.html` (header note).
- **Why:** The next person, or agent, can rerun the checks and rebuild the assets without having to work out how. Documentation only; no behaviour change.
- **Generation-time fonts:** `scripts/brand-assets.html` loads Unbounded and IBM Plex Mono from fonts.googleapis.com, but only while someone is generating the assets on their own machine. The live site never loads that page. This is now noted in the file's header.

### Checked, no change needed
- **Sending (DESIGN.md §2):** No code sends anything. I searched for `fetch(`, mail, SMS, webhook, WhatsApp and `wa.me` calls and found none. `submitEnquiry` only inserts into `meridian.enquiries`.
- **Cookies and trackers:** No analytics, trackers or third-party scripts. The only cookie is `meridian_admin`, an httpOnly, strict, `/admin`-scoped session cookie set only when the owner signs in. It is strictly necessary, so it needs no consent banner.
- **Images:** The page has no `<img>` elements, so `next/image` does not apply. The work "screenshots" are CSS drawings marked `aria-hidden`.
- **Headings:** One `<h1>`, and no skipped levels.
- **Tap targets:** Every visible control is at least 24×24 CSS px (WCAG 2.5.8). Buttons and fields are 44–48 px tall. The 20 px radios sit inside 48 px tall label tiles, which are the actual tap target.

### Where this pass and its spec differed from DESIGN.md
- **Section name:** The task spec asks for a section named "Owner decisions". DESIGN.md §4 says to raise these "under 'For the owner'". The heading below carries both names. That meets both documents and keeps DESIGN.md's wording.
- **Social image headline:** The spec says the image may show a timeline only if it appears word for word on the approved page. "Your product, live in 14 days." is the approved hero headline, word for word, so it is used unchanged.

## PR checklist (for the pull request description)

Status of each spec item for this pass. Copy this into the PR description.

| # | Spec item | Status | Where |
|---|---|---|---|
| 1 | Favicon and icons | **Done** (local build). `/favicon.ico` 404 → 200. | Made §1 |
| 2 | Metadata and social image | **Done** (local build). Title, description and image text are tested word for word against `design/approved.html`. | Made §1, §2 |
| 3 | Phone layout at 390 / 360 px | **Done** (local build). No horizontal scroll at either width; preview sidebar fix; form padding and radio fix. | Made §7, §9 |
| 4 | Accessibility (contrast, focus, labels, reduced motion, structure) | **Done** (local build). axe 0 violations, Lighthouse accessibility 98 → 100. | Made §3–§8 |
| 5 | Load speed on slow mobile | **Done** (local build). See the Lighthouse table under "How it was measured". | Made §10, §11 |
| 6 | Enquiry form honesty | **Done: checked, nothing sends.** Confirmation wording not edited; the next-step gap goes to the owner. | "Checked, no change needed"; Owner decisions 1 |
| 7 | Privacy and cookies | **Checked**: no trackers or non-essential cookies. **Privacy notice: Red, not added** (no approved text). | "Checked, no change needed"; Owner decisions 2 |
| 8 | IMPROVEMENTS.md | **Done**: this file. | — |
| — | Done checks on the Vercel preview | **Blocked**: no preview was reachable from the build environment. | Below |

**Lighthouse mobile (default simulated throttling, local production build), before → after:** Performance 99 → 99–100, LCP 0.8 s → 0.8 s, TBT 130–140 ms → 80–100 ms, CLS 0 → 0, page weight 427 KiB → 256 KiB.

**Still to run on the preview (`$PREVIEW` = the branch's Vercel URL):**
1. `curl -sI $PREVIEW/favicon.ico` returns 200.
2. `curl -s $PREVIEW | grep -E 'og:title|og:description|og:image|twitter:card'` shows all four, and `curl -sI` on the `og:image` URL returns 200 `image/png`. If Deployment Protection returns 401, note it: share cards only work on unprotected URLs.
3. At 390×844 and 360×800, `document.documentElement.scrollWidth <= innerWidth`.
4. axe scan: 0 violations. Tab through: visible focus on every stop, skip link first.
5. With reduced motion emulated, `document.getAnimations().length === 0`.
6. Lighthouse mobile, recorded in the PR.

**Diff honesty:** `git diff main...HEAD` changes no price, term, promise, testimonial, client name or proof string (`tests/site.test.ts` guards the prices and terms). The grep `fetch\(|axios|nodemailer|resend|sendgrid|twilio|webhook|wa\.me|whatsapp|<script` finds no new outbound call or third-party script in the site code. Its only matches on added lines are: the form's WhatsApp/email field logic (labels, keyboard, pattern), regexes in the tests, and the inline `<script>` in `scripts/brand-assets.html`. That page is the asset generator; the site never serves it. It also loads the Google Fonts stylesheet, but only when the assets are generated.

## Owner decisions (DESIGN.md §4: "For the owner")

These touch promises, data-handling statements or contact routes. Not made.

1. **What happens after an enquiry.** The booking section says "A free 20-minute call. You'll leave with a plan and a fixed price.", and the buttons say "Book a free call" and "Book a call". The form only stores the enquiry. No call is booked, and nothing tells the person what happens next. The confirmation ("Thanks. Your enquiry is in.") promises nothing false, so it is not a mismatch. It just leaves the next step open. *Suggested*, if you are happy to commit to it: "Thanks. Your enquiry is in. Dahiru will reply on WhatsApp or email to set up your free call." Add a reply time ("within one working day") only if you will keep it.
2. **Privacy notice near the form.** There is no approved privacy text, so nothing was added. The form collects a name, business, a WhatsApp number or email, and a project description. The Scout's research cites the NDPA 2023 and the NDPC's GAID 2025, which expect a notice where data is collected. Suggest one or two lines under the form saying what is collected, why, how long it is kept and who to contact, plus a full notice page. **Have a lawyer review the wording.**
3. **A named contact route (WhatsApp number or email).** The research lists this as a must-have for trust, and the draft banner says contact details come at launch. Not added, because it is a contact promise and a route for messages.
4. **The domain.** When the domain is ready, set `NEXT_PUBLIC_SITE_URL` (for example `https://meridian.ng`) in Vercel. Share cards and canonical URLs will then use it, not the `*.vercel.app` address.

## Suggestions noticed, not acted on

- **CLAUDE.md: name the test commands.** CLAUDE.md says "Run `npm run build` (and tests if present) before finishing." Now that `npm test` and `npm run typecheck` exist, it could say "Run `npm run build`, then `npm test` and `npm run typecheck`, before finishing." An earlier draft of this pass made that edit. It was reverted because CLAUDE.md holds the standing instructions for agents, and changing them is the owner's call.

- **Founder photo.** The approved CSS has an `.avatar` style, but the founder card has no photo. A real photo of Dahiru would add trust. It must be a real photo, so it is your call.
- **Hero facts and terms wording.** The hero says "50% on delivery" and the pricing terms say "50% when it's live". They mean the same thing. Using one phrase in both places would read more clearly, but these are terms, so they are not touched.
- **Structured data.** JSON-LD for an `Organization` or `ProfessionalService` could help search. It needs the final domain and contact details, so it should wait until launch.
- **Globe on reduced data.** On phones with Data Saver on, the globe could be static. This is not done because the globe is part of the approved identity and costs no extra download.
- **Re-measure on the Vercel preview.** The numbers above come from a local production build, not from Vercel's edge. Run them again on the preview and after launch.
