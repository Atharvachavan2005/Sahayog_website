"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Item = { id: string; label: string };

/**
 * Sticky pill navigation that highlights the section currently in view.
 * It sits right under the sticky site header (72px, 80px on desktop).
 */
export default function SchemeNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const listRef = useRef<HTMLDivElement>(null);

  // The active section is the last one whose top has passed 40% of the viewport.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = items[0]?.id;
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items]);

  // Keep the active pill visible on narrow screens.
  useEffect(() => {
    const list = listRef.current;
    const el = list?.querySelector<HTMLAnchorElement>(`a[href="#${active}"]`);
    if (list && el) list.scrollTo({ left: el.offsetLeft - list.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav
      aria-label="Deposit schemes"
      className="sticky top-[72px] z-20 border-b border-line bg-white lg:top-[80px]"
    >
      <div className="container-x">
        <div ref={listRef} className="no-scrollbar flex gap-1.5 overflow-x-auto py-3">
          {items.map((it) => (
            <a
              key={it.id}
              href={`#${it.id}`}
              aria-current={active === it.id ? "true" : undefined}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-[16px] font-bold transition-colors",
                active === it.id ? "bg-indigo text-white" : "text-ink hover:bg-tint"
              )}
            >
              {it.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
