"use client";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

export function Tip({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  const anchor = useRef<HTMLSpanElement>(null);
  const popup = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    if (!open) return;
    const trigger = anchor.current!;
    const tip = popup.current!;
    const results = trigger.closest("dl, table")!;
    function position() {
      const bounds = results.getBoundingClientRect();
      const rect = trigger.getBoundingClientRect();
      tip.style.setProperty("--tip-width", bounds.width + "px");
      const center = rect.left + rect.width / 2;
      const left = Math.max(
        bounds.left,
        Math.min(center - tip.offsetWidth / 2, bounds.right - tip.offsetWidth),
      );
      tip.style.setProperty("--offset", left - rect.left + "px");
      tip.style.setProperty("--pointer", center - left + "px");
      trigger.classList.toggle("below", window.innerHeight - rect.bottom > tip.offsetHeight + 16);
    }
    position();
    const observer = new ResizeObserver(position);
    observer.observe(results);
    const events = new AbortController();
    const options = { signal: events.signal };
    document.addEventListener(
      "pointerdown",
      (e) => {
        if (!trigger.contains(e.target as Node)) setOpen(false);
      },
      options,
    );
    document.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Escape") setOpen(false);
      },
      options,
    );
    return () => {
      observer.disconnect();
      events.abort();
    };
  }, [open]);
  return (
    <span
      ref={anchor}
      className={open ? "hcb-tip-wrap is-open" : "hcb-tip-wrap"}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setOpen(false);
      }}
    >
      <button
        type="button"
        className="hcb-tip"
        aria-describedby={id}
        aria-expanded={open}
        onFocus={(e) => {
          if (e.currentTarget.matches(":focus-visible")) setOpen(true);
        }}
        onBlur={() => setOpen(false)}
        onClick={(e) =>
          setOpen(
            e.detail === 0 || (e.nativeEvent as PointerEvent).pointerType === "mouse" || !open,
          )
        }
      >
        {label}
      </button>
      <span ref={popup} className="hcb-tip-pop" id={id} role="tooltip">
        {children}
      </span>
    </span>
  );
}
