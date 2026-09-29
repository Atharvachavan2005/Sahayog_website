"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export type FaqItem = { q: string; a: string };

export default function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<string>("");

  return (
    <Accordion.Root type="single" collapsible value={open} onValueChange={setOpen} className="border-t border-line">
      {items.map((it, i) => {
        const value = `q${i}`;
        const isOpen = open === value;
        return (
          <Accordion.Item key={value} value={value} className="border-b border-line">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center justify-between gap-6 py-[26px] text-left text-[clamp(1.05rem,1.4vw,1.2rem)] font-bold tracking-[-0.01em] text-ink">
                {it.q}
                <span
                  aria-hidden="true"
                  className="relative grid size-9 shrink-0 place-items-center rounded-full shadow-[inset_0_0_0_1.5px_var(--color-line-strong)] transition-all duration-500 ease-[var(--ease-out-expo)] group-data-[state=open]:rotate-180 group-data-[state=open]:bg-crimson group-data-[state=open]:shadow-none"
                >
                  <span className="absolute h-[1.75px] w-3 bg-ink transition-colors group-data-[state=open]:bg-white" />
                  <span className="absolute h-3 w-[1.75px] bg-ink transition-all duration-500 group-data-[state=open]:scale-y-0 group-data-[state=open]:bg-white" />
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <AnimatePresence initial={false}>
              {isOpen && (
                <Accordion.Content forceMount asChild>
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-[75ch] pb-7 pr-[60px] text-muted">{it.a}</p>
                  </motion.div>
                </Accordion.Content>
              )}
            </AnimatePresence>
          </Accordion.Item>
        );
      })}
    </Accordion.Root>
  );
}
