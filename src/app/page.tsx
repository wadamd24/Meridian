import Globe from "@/components/Globe";
import EnquiryForm from "@/components/EnquiryForm";
import Scrubber from "@/components/Scrubber";

const FAQ = [
  {
    q: "Is 14 days real?",
    a: "Yes, for a focused product. We agree the scope in writing before we start, which is what keeps it on time.",
  },
  {
    q: "What if I need more later?",
    a: "New features after launch are quoted separately. Bug fixes are free for 30 days.",
  },
  { q: "Do I own it?", a: "Yes. The code, the product and the domain are yours." },
  { q: "How do I pay?", a: "Half when you sign the plan, half when it's live." },
  {
    q: "What can't you build yet?",
    a: "Native iOS or Android apps, payment-heavy fintech and marketplaces. We'll tell you on the first call if your idea is a fit.",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <div className="draft">Draft preview · contact details and domain to be added at launch</div>
        <div className="wrap">
          <nav aria-label="Main">
            <div className="logo">
              <svg viewBox="0 0 28 28" aria-hidden="true">
                <circle cx="14" cy="14" r="12" fill="none" stroke="#93a2b8" strokeWidth="1.5" />
                <ellipse cx="14" cy="14" rx="5" ry="12" fill="none" stroke="#f2b544" strokeWidth="2" />
              </svg>
              MERIDIAN
            </div>
            <div className="navlinks">
              <a className="hide-sm" href="#build">The 14 days</a>
              <a className="hide-sm" href="#pricing">Pricing</a>
              <a className="hide-sm" href="#work">Work</a>
              <a className="btn ghost" href="#book">Book a call</a>
            </div>
          </nav>
        </div>
      </header>

      <main id="main" className="wrap" tabIndex={-1}>
        <header className="hero">
          <div>
            <span className="eyebrow">Product studio · Nigeria</span>
            <h1>
              Your product,
              <br />
              live in <span className="gold">14&nbsp;days.</span>
            </h1>
            <p className="lead">
              Meridian builds web products for Nigerian startups and businesses. Fixed scope, fixed price, fixed date,
              and a live preview you can open from day three.
            </p>
            <div className="actions">
              <a className="btn" href="#book">Book a free call</a>
              <a className="btn ghost" href="#build">See the 14 days</a>
            </div>
            <div className="facts">
              <span>From ₦1.5M</span>
              <span>50% on delivery</span>
              <span>You own the code</span>
            </div>
          </div>
          <Globe />
        </header>

        <div className="trust">
          <div><strong>Fixed scope</strong><span>A one-page plan you sign before we start.</span></div>
          <div><strong>Fixed price</strong><span>Half upfront, half when it&apos;s live.</span></div>
          <div><strong>Fixed date</strong><span>14 days from plan to launch.</span></div>
          <div><strong>Yours</strong><span>Your domain, your code, 30 days of fixes.</span></div>
        </div>

        <section id="build" aria-labelledby="build-h">
          <div className="head">
            <span className="eyebrow">Watch it get built</span>
            <h2 id="build-h">Pick a day. See what you&apos;d see.</h2>
            <p className="muted">You never wait in the dark. Tap through the build as a client experiences it.</p>
          </div>
          <Scrubber />
        </section>

        <section aria-labelledby="plan-h">
          <div className="grid2" style={{ alignItems: "center" }}>
            <div className="head" style={{ margin: 0 }}>
              <span className="eyebrow">Day 1</span>
              <h2 id="plan-h">Everything agreed on one page.</h2>
              <p className="muted">
                Projects slip when scope keeps growing. Ours doesn&apos;t: you sign a plan that says exactly what launches
                on day 14. Anything new becomes a second phase with its own price, never a delay.
              </p>
            </div>
            <div className="card plan" aria-label="Example build plan">
              <span className="badge">Example plan</span>
              <dl>
                <dt>Product</dt><dd>Online booking for a physiotherapy clinic</dd>
                <dt>Users</dt><dd>Patients, front desk, two therapists</dd>
                <dt>Core workflow</dt><dd>Patient books a slot · clinic confirms · reminder sent</dd>
                <dt>Included</dt><dd>Sign-in, admin view, works on phones, your domain</dd>
                <dt>Not included</dt><dd>Payments, mobile app</dd>
                <dt>Price</dt><dd>₦1,500,000 · Standard</dd>
                <dt>Launch</dt><dd>Day 14</dd>
              </dl>
              <div className="sig">
                <span>CLIENT SIGNATURE ________</span>
                <span>MERIDIAN ________</span>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" aria-labelledby="pricing-h">
          <div className="head">
            <span className="eyebrow">Pricing</span>
            <h2 id="pricing-h">Two ways to build. Same 14 days.</h2>
          </div>
          <div className="grid2">
            <div className="card">
              <h3>Standard</h3>
              <div className="price">₦1,500,000</div>
              <ul>
                <li>A focused web product, live in 14 days</li>
                <li>Live preview link and two demos</li>
                <li>One round of changes</li>
                <li>Email contact during the build</li>
              </ul>
            </div>
            <div className="card featured">
              <span className="badge">Most involved</span>
              <h3>Hands-on</h3>
              <div className="price">₦2,000,000</div>
              <ul>
                <li>Everything in Standard</li>
                <li>A design session before we build</li>
                <li>A short update every working day</li>
                <li>Two rounds of changes, plus small tweaks as you go</li>
                <li>A direct chat line during the build</li>
              </ul>
            </div>
          </div>
          <p className="terms">
            Both: 50% when you sign the plan, 50% when it&apos;s live. You own the code, and bugs are fixed free for 30
            days. Not yet on offer: native mobile apps, payment-heavy fintech and marketplaces.
          </p>
        </section>

        <section aria-labelledby="engine-h">
          <div className="head">
            <span className="eyebrow">How we&apos;re this fast</span>
            <h2 id="engine-h">An AI engineering team, with a person accountable.</h2>
          </div>
          <div className="how">
            <div><span className="k">Build</span><h3>Specialist AI builders</h3><p className="muted">Separate agents for foundations, logic and screens work in parallel on your plan.</p></div>
            <div><span className="k">Check</span><h3>Every change inspected</h3><p className="muted">An independent reviewer tests each change against your plan before it reaches your preview.</p></div>
            <div><span className="k">Sign off</span><h3>A person approves</h3><p className="muted">Nothing reaches you or your customers without a human sign-off.</p></div>
            <div><span className="k">Stack</span><h3>Modern foundations</h3><p className="muted">Built on Next.js, Supabase and Vercel, the tools used by fast-growing startups.</p></div>
          </div>
        </section>

        <section id="work" aria-labelledby="work-h">
          <div className="head">
            <span className="eyebrow">Our work</span>
            <h2 id="work-h">We build our own products this way.</h2>
          </div>
          <div className="work">
            <div className="card">
              <div className="shot sephos" aria-hidden="true">
                <b>Sephos</b>
                <div className="bar" style={{ top: 60, width: "70%" }} />
                <div className="bar" style={{ top: 84, width: "50%" }} />
                <div className="bar" style={{ top: 108, width: "62%" }} />
              </div>
              <h3>Sephos</h3>
              <p className="muted">A political education app that helps young voters understand the issues, with every factual claim sourced.</p>
              <div className="tags"><span>Consumer app</span><span>Mobile-first</span></div>
            </div>
            <div className="card">
              <div className="shot merite" aria-hidden="true">
                <b>Merité</b>
                <div className="bar" style={{ top: 60, width: "66%" }} />
                <div className="bar" style={{ top: 84, width: "44%" }} />
                <div className="bar" style={{ top: 108, width: "58%" }} />
              </div>
              <h3>Merité</h3>
              <p className="muted">Skills-first hiring for Nigeria. Candidates prove their skills in an assessment, and verified employers shortlist them.</p>
              <div className="tags"><span>Two-sided platform</span><span>Low-bandwidth</span></div>
            </div>
          </div>
        </section>

        <section aria-labelledby="founder-h">
          <div className="card">
            <div style={{ display: "grid", gap: 10 }}>
              <span className="eyebrow">Who you&apos;ll work with</span>
              <h2 id="founder-h" style={{ fontSize: "1.5rem" }}>Dahiru, founder</h2>
              <p className="muted">You speak to me from the first call to launch day. I sign off every release myself.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="faq-h">
          <div className="head"><h2 id="faq-h">Questions</h2></div>
          {FAQ.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </section>

        <section id="book" aria-labelledby="book-h">
          <div className="final">
            <span className="eyebrow">Start your 14 days</span>
            <h2 id="book-h">Tell us what you need.</h2>
            <p className="muted">A free 20-minute call. You&apos;ll leave with a plan and a fixed price.</p>
            <EnquiryForm />
          </div>
        </section>
      </main>

      <footer className="wrap">
        <span>© 2026 Meridian</span>
        <span>Built in Nigeria</span>
      </footer>
    </>
  );
}
