"use client";

import { useEffect, useRef } from "react";

// Rotating globe with one gold meridian that fills as the build clock advances (DESIGN.md §1).
export default function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const clockRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const clock = clockRef.current;
    if (!canvas || !clock) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let rot = 0.6;
    let day = 1;
    let last = 0;
    let raf = 0;
    let visible = true;
    let pausedAt = 0;

    function size() {
      if (!canvas || !ctx) return;
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function proj(lat: number, lon: number): [number, number, number] {
      const R = w * 0.4;
      const c = w / 2;
      const tilt = 0.35;
      const x = Math.cos(lat) * Math.sin(lon + rot);
      const y = Math.sin(lat);
      const z = Math.cos(lat) * Math.cos(lon + rot);
      const y2 = y * Math.cos(tilt) - z * Math.sin(tilt);
      const z2 = y * Math.sin(tilt) + z * Math.cos(tilt);
      return [c + x * R, c - y2 * R, z2];
    }

    function line(points: [number, number, number][], color: string, width: number) {
      if (!ctx) return;
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        const front = (a[2] + b[2]) / 2;
        ctx.strokeStyle = color;
        ctx.globalAlpha = front > 0 ? 1 : 0.18;
        ctx.lineWidth = width;
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, w);
      const g = ctx.createRadialGradient(w * 0.42, w * 0.38, w * 0.05, w / 2, w / 2, w * 0.42);
      g.addColorStop(0, "rgba(111,214,242,0.10)");
      g.addColorStop(1, "rgba(111,214,242,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(w / 2, w / 2, w * 0.4, 0, Math.PI * 2);
      ctx.fill();

      const grid = "rgba(176,198,230,0.35)";
      for (let la = -60; la <= 60; la += 30) {
        const pts: [number, number, number][] = [];
        for (let lo = 0; lo <= 360; lo += 6) pts.push(proj((la * Math.PI) / 180, (lo * Math.PI) / 180));
        line(pts, grid, 0.8);
      }
      for (let lo = 0; lo < 360; lo += 30) {
        const pts: [number, number, number][] = [];
        for (let la = -90; la <= 90; la += 6) pts.push(proj((la * Math.PI) / 180, (lo * Math.PI) / 180));
        line(pts, grid, 0.8);
      }

      // The meridian: gold, filling up as the build clock advances
      const full: [number, number, number][] = [];
      const lit: [number, number, number][] = [];
      for (let la = -90; la <= 90; la += 3) {
        const p = proj((la * Math.PI) / 180, 0);
        full.push(p);
        if ((la + 90) / 180 <= day / 14) lit.push(p);
      }
      line(full, "rgba(242,181,68,0.25)", 2);
      ctx.shadowColor = "rgba(242,181,68,0.8)";
      ctx.shadowBlur = 12;
      line(lit, "#f2b544", 3);
      ctx.shadowBlur = 0;
      if (lit.length) {
        const t = lit[lit.length - 1];
        ctx.fillStyle = "#f2b544";
        ctx.beginPath();
        ctx.arc(t[0], t[1], 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function frame(t: number) {
      if (!reduce) rot += 0.0025;
      if (t - last > 900) {
        day = day >= 14 ? 1 : day + 1;
        last = t;
        if (clock) clock.textContent = "DAY " + String(day).padStart(2, "0") + " / 14";
      }
      draw();
      if (!reduce && visible) raf = requestAnimationFrame(frame);
    }

    // Stop drawing while the globe is scrolled out of view: saves CPU and battery on low-end phones.
    const observer = new IntersectionObserver(([entry]) => {
      const wasVisible = visible;
      visible = entry.isIntersecting;
      if (reduce) return;
      if (visible && !wasVisible) {
        // Shift the clock by the time spent off screen, so the day counter carries on instead of jumping.
        last += performance.now() - pausedAt;
        raf = requestAnimationFrame(frame);
      }
      if (!visible && wasVisible) {
        pausedAt = performance.now();
        cancelAnimationFrame(raf);
      }
    });
    observer.observe(canvas);

    function onResize() {
      size();
      draw();
    }

    size();
    window.addEventListener("resize", onResize);
    if (reduce) {
      day = 14;
      clock.textContent = "DAY 14 / 14";
      draw();
    } else {
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="globe">
      <canvas ref={canvasRef} aria-label="A rotating globe with one highlighted meridian line" role="img" />
      <div className="readout">
        BUILD CLOCK · <b ref={clockRef}>DAY 01 / 14</b>
      </div>
    </div>
  );
}
