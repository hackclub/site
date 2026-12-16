"use client";
import { useRef, useEffect, useState } from "react";
import { FUNDERS } from "@/components/fiscal-sponsorship/funders";

// Start halfway through the sequence so Coefficient Giving can be centered on first view.
const marks = [
  "longview",
  "bluedot",
  "foundersPledge",
  "goldman",
  "hewlett",
  "coefficient",
  "gates",
  "schmidt",
  "ford",
  "omidyar",
] as const;

export function FunderStrip({
  title,
  pause,
  resumeLabel,
}: {
  title: string;
  pause: string;
  resumeLabel: string;
}) {
  const [paused, setPaused] = useState(false);
  const strip = useRef<HTMLElement>(null);
  useEffect(() => {
    const viewport = strip.current!;
    const row = viewport.querySelector("ul")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Release the initial CSS snap for free scrolling, including on touch and keyboard.
    const box = row.getBoundingClientRect();
    const mark = row.querySelector('[data-mark="coefficient"]')!.getBoundingClientRect();
    const start = mark.left - box.left + (mark.width - viewport.clientWidth) / 2;
    viewport.style.scrollSnapType = "none";
    viewport.scrollLeft = start < 0 && !reduced.matches ? start + box.width : start;
  }, []);

  useEffect(() => {
    if (paused) return;
    const viewport = strip.current!;
    const row = viewport.querySelector("ul")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false,
      hovering = viewport.matches(":hover") && window.matchMedia("(hover: hover)").matches,
      touching = false;
    let frame = 0,
      previous = 0,
      position = 0,
      period = 0,
      speed = 0;
    let timer: number | undefined;
    function tick(now: number) {
      const elapsed = previous ? Math.min(now - previous, 64) : 0;
      previous = now;
      // Smoothstep keeps the speed continuous even when the pointer reverses direction.
      speed = Math.max(0, Math.min(1, speed + ((hovering ? -1 : 1) * elapsed) / 350));
      if (!speed && hovering) return;
      position = (position + (35 * speed * speed * (3 - 2 * speed) * elapsed) / 1000) % period;
      viewport.scrollLeft = position;
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (!visible) return;
      period = row.getBoundingClientRect().width;
      if (!period) return;
      if (reduced.matches || touching || viewport.matches(":focus-visible")) {
        speed = 0;
        return;
      }
      previous = 0;
      position = viewport.scrollLeft;
      frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const resize = new ResizeObserver(sync);
    observer.observe(viewport);
    resize.observe(row);
    const events = new AbortController();
    const options = { signal: events.signal };
    reduced.addEventListener("change", sync, options);
    viewport.addEventListener("focus", sync, options);
    viewport.addEventListener("blur", sync, options);
    viewport.addEventListener(
      "pointerenter",
      (e) => {
        if (e.pointerType === "mouse") {
          hovering = true;
          sync();
        }
      },
      options,
    );
    viewport.addEventListener(
      "pointerleave",
      (e) => {
        if (e.pointerType === "mouse") {
          hovering = false;
          sync();
        }
      },
      options,
    );
    viewport.addEventListener(
      "touchstart",
      () => {
        window.clearTimeout(timer);
        touching = true;
        sync();
      },
      { ...options, passive: true },
    );
    function resume() {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        touching = false;
        sync();
      }, 2500);
    }
    viewport.addEventListener("touchend", resume, options);
    viewport.addEventListener("touchcancel", resume, options);
    return () => {
      observer.disconnect();
      resize.disconnect();
      events.abort();
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [paused]);
  return (
    <section className="hcb-proof" id="funder-ready">
      <h2 className="hcb-wrap" id="hc-proof-title">
        {title}
      </h2>
      <button
        type="button"
        className="hcb-motion"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? resumeLabel : pause}
      >
        <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M3 1v14l11-7z" : "M3 2h4v12H3zm6 0h4v12H9z"} />
        </svg>
      </button>
      {/* The scrolling row must be keyboard reachable so focus pauses motion and arrow keys can pan. */}
      <section
        className="hcb-logo-strip"
        ref={strip}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        aria-labelledby="hc-proof-title"
      >
        {[0, 1].map((index) => (
          <ul className="hcb-logos" key={index} aria-hidden={index === 1}>
            {marks.map((id) => (
              <li key={id} data-mark={id}>
                <img src={FUNDERS[id].src} alt={FUNDERS[id].name} />
              </li>
            ))}
          </ul>
        ))}
      </section>
    </section>
  );
}
