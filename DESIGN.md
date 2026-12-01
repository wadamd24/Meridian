# Meridian: the approved design

`design/approved.html` is the owner's approved design for the Meridian website (approved 13 Nov 2026). Open it in a browser to see it.

**The rule for every agent:** build the site to look and behave exactly like `design/approved.html`. Do not redesign it, restyle it, reword it, or "improve" its layout or colours. The copy, sections, order, tokens, fonts, the rotating globe with the gold meridian, and the 14-day scrubber are all approved.

What to carry over exactly:
- **Tokens:** the `:root` variables (`--bg #070b12`, `--gold #f2b544`, `--cyan #6fd6f2`, `--good #4fd39a`, panel and edge colours).
- **Fonts:** Unbounded (display), Inter (body), IBM Plex Mono (labels), loaded with `next/font/google`.
- **Sections, in order:** draft banner, nav, hero with the globe canvas and build-clock readout, trust strip, "Watch it get built" (14-day scrubber plus the preview window), example plan, pricing, "How we're this fast", our work (Sephos, Merité), founder, FAQ, book a call, footer.
- **Behaviour:** the scrubber's DAYS data and block reveal, and the globe's projection and gold meridian that fills as the build clock advances. Respect `prefers-reduced-motion` as the original does.

Allowed differences:
- Port to Next.js (App Router, TypeScript). Split the page into components, but render the same HTML and CSS. Global CSS or CSS modules are fine; don't swap in a different design system.
- **The only new feature:** the "Book a call" section's "Bookings open soon" placeholder becomes a short enquiry form (name, business, what you need, WhatsApp or email). It saves to the database and is styled with the existing tokens. It sends no email or message to anyone. Enquiries are listed on a private page behind a password (`ADMIN_PASSWORD`).
- Keep the gold draft banner until the owner removes it.

Quality bar: it must match the approved file side by side at 390px (phone) and 1280px (desktop), load fast on slow connections, and keep its accessibility (labels, focus rings, reduced motion).
