"use client";

import { useState } from "react";

type Day = { tag: string; title: string; text: string };

// Copy for each day of the 14-day build (approved design, DESIGN.md §1).
const DAYS: Record<number, Day> = {
  1: { tag: "Plan", title: "You sign the plan", text: "One page: what launches on day 14, what doesn't, and the fixed price." },
  2: { tag: "Building", title: "Foundations go in", text: "Sign-in, database and hosting are set up from our tested base." },
  3: { tag: "Preview", title: "Your preview link is live", text: "Open it on your phone. The first screens are already there." },
  4: { tag: "Building", title: "Screens take shape", text: "Your core workflow starts to appear in the preview." },
  5: { tag: "Demo", title: "First demo, your changes", text: "We walk you through it and take your round of changes." },
  6: { tag: "Building", title: "Your changes land", text: "Feedback from the demo goes straight into the preview." },
  7: { tag: "Building", title: "Data starts flowing", text: "Real records move through your workflow." },
  8: { tag: "Building", title: "Admin view", text: "Your team gets the controls they need." },
  9: { tag: "Preview", title: "Full workflow working", text: "Every step of the plan works end to end in your preview." },
  10: { tag: "Demo", title: "Final demo and sign-off", text: "You confirm everything on the plan is there." },
  11: { tag: "Launch prep", title: "Checks and polish", text: "Testing on real phones and slow connections." },
  12: { tag: "Launch prep", title: "Your domain connected", text: "We point your domain at the product." },
  13: { tag: "Launch prep", title: "Handover", text: "Code, logins and a short guide for your team." },
  14: { tag: "Live", title: "Live on your domain", text: "Your customers can use it. Bug fixes are free for 30 days." },
};

const KEY_DAYS = [1, 3, 5, 9, 10, 14];

// Preview blocks: `at` is the first day each block appears.
const SIDE = [
  { at: 3, width: "80%" },
  { at: 3, width: "60%" },
  { at: 6, width: "70%" },
  { at: 9, width: "55%" },
];
const STATS = [6, 7, 9];
const ROWS: number[][] = [
  [3, 5, 8],
  [3, 5, 8],
  [4, 6, 9],
  [4, 7, 9],
];

function blockClass(at: number, day: number, base = "blk") {
  const real = day >= at && day < 14 ? " real" : "";
  const done = day >= 14 ? " done" : "";
  return base + real + done;
}

export default function Scrubber() {
  const [day, setDay] = useState(5);
  const copy = DAYS[day];
  const stamp = day >= 14 ? "LIVE" : day >= 3 ? `PREVIEW · DAY ${day}` : "PLAN";
  const url = day >= 12 ? "yourbusiness.ng" : "preview.meridian.ng/your-product";
  const opacity = (at: number) => (day >= at ? 1 : 0.35);

  return (
    <div className="console">
      <div>
        <div className="daylist" role="group" aria-label="Choose a day">
          {Array.from({ length: 14 }, (_, i) => i + 1).map((d) => (
            <button
              key={d}
              type="button"
              aria-label={`Day ${String(d).padStart(2, "0")}`}
              aria-pressed={d === day}
              className={KEY_DAYS.includes(d) ? "key" : undefined}
              onClick={() => setDay(d)}
            >
              {String(d).padStart(2, "0")}
            </button>
          ))}
        </div>
        <div className="daycopy" aria-live="polite">
          <span className="tag">{`Day ${day} · ${copy.tag}`}</span>
          <h3>{copy.title}</h3>
          <p className="muted">{copy.text}</p>
        </div>
      </div>

      <div className="window" aria-hidden="true">
        <div className="chrome">
          <i />
          <i />
          <i />
          <span className="url">{url}</span>
        </div>
        <div className="progress">
          <div style={{ width: `${(day / 14) * 100}%` }} />
        </div>
        <div className="app">
          <div className="side">
            {SIDE.map((b, i) => (
              <div
                key={i}
                className={blockClass(b.at, day, "blk line")}
                style={{ width: b.width, opacity: opacity(b.at) }}
              />
            ))}
          </div>
          <div className="mainpane">
            <span className={day >= 14 ? "stamp live" : "stamp"}>{stamp}</span>
            <div className={blockClass(2, day, "blk line")} style={{ width: "45%", height: 16, opacity: opacity(2) }} />
            <div className="stats">
              {STATS.map((at) => (
                <div key={at} className={blockClass(at, day)} style={{ opacity: opacity(at) }} />
              ))}
            </div>
            <div className="rows">
              {ROWS.map((cells, r) => (
                <div className="row" key={r}>
                  {cells.map((at, c) => (
                    <div key={c} className={blockClass(at, day)} style={{ opacity: opacity(at) }} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
