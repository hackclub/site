"use client";
import { useEffect, useRef, type ReactNode } from "react";

export function SectionNav({ label, children }: { label: string; children: ReactNode }) {
  const nav = useRef<HTMLElement>(null);
  useEffect(() => trackSections(nav.current!), []);
  return (
    <nav className="hcb-subnav" ref={nav} aria-label={label}>
      {children}
    </nav>
  );
}

function trackSections(nav: HTMLElement) {
  const links = nav.querySelectorAll<HTMLAnchorElement>('.hcb-sub-links a[href^="#"]');
  const sections = new Map<Element, HTMLAnchorElement>();
  for (const link of links) {
    const section = document.getElementById(link.hash.slice(1));
    if (section) sections.set(section, link);
  }
  let observer: IntersectionObserver;
  function watch() {
    observer?.disconnect();
    // Use a narrow band just below the sticky headers, so tall sections
    // and short neighbors don't compete for the active link.
    if (!nav.isConnected || innerHeight < 2) return;
    const inset = (parseFloat(getComputedStyle(nav).top) || 0) + nav.offsetHeight;
    const y = Math.min(innerHeight - 2, Math.round(inset + (innerHeight - inset) * 0.22));
    const visible = new Set<Element>();
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        const current = Array.from(sections.keys())
          .reverse()
          .find((section) => visible.has(section));
        for (const [section, link] of sections) {
          if (section === current) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        }
      },
      { rootMargin: "-" + y + "px 0px -" + (innerHeight - y - 1) + "px 0px" },
    );
    for (const section of sections.keys()) observer.observe(section);
  }
  const resize = new ResizeObserver(watch);
  resize.observe(nav);
  window.addEventListener("resize", watch);
  return () => {
    observer?.disconnect();
    resize.disconnect();
    window.removeEventListener("resize", watch);
  };
}
