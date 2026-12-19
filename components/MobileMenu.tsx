"use client";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";

// Mobile navigation. Unlike a bare <details>, it closes when a link is tapped or Escape is pressed,
// and tells assistive technology whether it is open.
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="relative md:hidden">
      <button
        ref={button}
        type="button"
        className="btn btn-ghost !py-2"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <div id="mobile-menu" className="absolute right-0 mt-2 w-56 rounded-2xl border border-ink/10 bg-paper p-3 shadow-xl">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-medium hover:bg-ink/5">
              {n.label}
            </a>
          ))}
          <a
            href={site.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="btn btn-primary mt-2 w-full"
          >
            Apply
          </a>
        </div>
      )}
    </div>
  );
}
