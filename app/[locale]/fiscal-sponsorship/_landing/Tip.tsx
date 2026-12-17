"use client";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

export function Tip({
  id,
  label,
  children,
}: {
  id: string;
  label: ReactNode;
  children: ReactNode;
}) {
  const anchor = useRef<HTMLSpanElement>(null);
  const popup = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    if (!open) return;
    const trigger = anchor.current!;
    const tip = popup.current!;
    const events = new AbortController();
    const options = { signal: events.signal };
    function position() {
      const rect = trigger.getBoundingClientRect();
      tip.style.left =
        Math.max(
          12,
          Math.min(
            innerWidth - tip.offsetWidth - 12,
            rect.left + (rect.width - tip.offsetWidth) / 2,
          ),
        ) + "px";
      tip.style.top =
        (rect.top > tip.offsetHeight + 90 ? rect.top - tip.offsetHeight : rect.bottom) + "px";
    }
    position();
    window.addEventListener("resize", position, options);
    window.addEventListener("scroll", position, options);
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
      events.abort();
    };
  }, [open]);
  return (
    <span
      ref={anchor}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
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

        onClick={(e) =>
          setOpen(
            e.detail === 0 || (e.nativeEvent as PointerEvent).pointerType === "mouse" || !open,
          )
        }
      >
        {label}
      </button>
      <span ref={popup} className="hcb-tip-content" id={id} role="tooltip">
        {children}
      </span>
    </span>
  );
}
