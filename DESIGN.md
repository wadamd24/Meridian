# Meridian: the approved design, and the authority to improve it

`design/approved.html` is the owner's approved design for the Meridian website (approved 13 Nov 2026). It is the **baseline**. Build it first, faithfully, then improve it where you can justify that the change makes Meridian more likely to succeed.

## 1. Baseline: build the approved design
- **Tokens:** the `:root` variables (`--bg #070b12`, `--gold #f2b544`, `--cyan #6fd6f2`, `--good #4fd39a`, panel and edge colours).
- **Fonts:** Unbounded (display), Inter (body), IBM Plex Mono (labels), loaded with `next/font/google`.
- **Sections:** draft banner, nav, hero with the globe and build clock, trust strip, the 14-day scrubber and preview window, example plan, pricing, how we're fast, our work (Sephos, Merité), founder, FAQ, book a call, footer.
- **Behaviour:** the scrubber, and the globe with its gold meridian filling as the clock advances. Respect `prefers-reduced-motion`.
- **Stack:** Next.js (App Router, TypeScript). Same HTML and CSS, split into components.

## 2. New feature
The "Bookings open soon" placeholder becomes a short enquiry form (name, business, what you need, WhatsApp or email). It saves to the database and is listed on a private page behind `ADMIN_PASSWORD`. It sends no email or message to anyone.

## 3. Authority to improve (owner, 1 Dec 2026)
You may change the design, copy, layout or structure wherever you can **logically justify** that the change raises the likelihood of success. That means more qualified enquiries, more trust, a clearer offer, faster loading on Nigerian connections, better accessibility, or better search visibility.

For every improvement:
- Write it in `IMPROVEMENTS.md`: **what** changed, **why** (the reasoning or the evidence, such as a known conversion or usability principle, or research), and **the expected effect**.
- Name it in the pull request description.
- Keep it reversible and in its own commit where you can.

Keep the identity unless the justification is strong: dark mission-control look, one gold meridian line, the globe, and the 14-day scrubber.

## 4. Never change without the owner (these are business commitments)
- **Prices and terms:** ₦1,500,000 Standard, ₦2,000,000 Hands-on, 50% on signing and 50% at launch, 14 days, 30 days of free fixes, you own the code.
- **What is and isn't on offer** (no native apps, payment-heavy fintech or marketplaces).
- **The founder's name and promises** ("I sign off every release myself").
- **No invented proof:** no made-up clients, testimonials, logos, numbers or results. Only real work (Sephos, Merité).
- Nothing that sends messages, takes payments or adds tracking or analytics scripts.

Propose any of these as a suggestion in `IMPROVEMENTS.md` under "For the owner". Don't make the change.

## Quality bar
At 390px and 1280px it must look at least as good as the approved file, load fast on slow connections, and keep its accessibility.
