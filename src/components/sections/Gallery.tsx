"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { CaretLeftIcon, CaretRightIcon, XIcon } from "@phosphor-icons/react";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import { getUi } from "@/i18n/ui";
import { useLang } from "@/i18n/useLang";

export type Photo = { src: string; alt: string };

// Bento layout on desktop: first photo large, fourth wide, last row split in two.
const SPANS = ["lg:col-span-2 lg:row-span-2", "", "", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

export default function Gallery({ photos }: { photos: Photo[] }) {
  const ui = getUi(useLang()).gallery;
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;
  const go = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length]
  );

  return (
    <>
      <div className="grid grid-cols-2 gap-3.5 lg:auto-rows-[220px] lg:grid-cols-4">
        {photos.map((p, i) => (
          <Reveal key={p.src} delay={i * 0.05} className={cn("relative", SPANS[i])}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${ui.view}: ${p.alt}`}
              className="group relative block aspect-[4/3] h-full w-full cursor-zoom-in overflow-hidden rounded-[var(--radius-card)] bg-sand lg:aspect-auto"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 50vw"
                className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-b from-transparent from-55% to-ink/50 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </button>
          </Reveal>
        ))}
      </div>

      <Dialog.Root open={open} onOpenChange={(o) => !o && setIndex(null)}>
        <AnimatePresence>
          {open && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild forceMount>
                <motion.div
                  className="fixed inset-0 z-[300] bg-[rgb(8_10_32/0.94)]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />
              </Dialog.Overlay>
              <Dialog.Content
                forceMount
                className="fixed inset-0 z-[301] grid place-items-center p-6 outline-none"
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") go(-1);
                  if (e.key === "ArrowRight") go(1);
                }}
              >
                <Dialog.Title className="sr-only">{ui.viewer}</Dialog.Title>
                <Dialog.Description className="sr-only">{photos[index].alt}</Dialog.Description>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={index}
                    src={photos[index].src}
                    alt={photos[index].alt}
                    className="max-h-[84vh] w-auto rounded-xl"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  />
                </AnimatePresence>
                <LbButton className="right-5 top-5" label={ui.close} asClose>
                  <XIcon size={20} />
                </LbButton>
                <LbButton className="left-5 top-1/2 -translate-y-1/2" label={ui.prev} onClick={() => go(-1)}>
                  <CaretLeftIcon size={20} />
                </LbButton>
                <LbButton className="right-5 top-1/2 -translate-y-1/2" label={ui.next} onClick={() => go(1)}>
                  <CaretRightIcon size={20} />
                </LbButton>
                <span className="tnum absolute bottom-6 left-1/2 -translate-x-1/2 text-[14px] text-white/70">
                  {index + 1} / {photos.length}
                </span>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </>
  );
}

function LbButton({
  className,
  label,
  onClick,
  asClose,
  children,
}: {
  className: string;
  label: string;
  onClick?: () => void;
  asClose?: boolean;
  children: React.ReactNode;
}) {
  const cls = cn(
    "absolute grid size-[52px] place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/22",
    className
  );
  return asClose ? (
    <Dialog.Close className={cls} aria-label={label}>
      {children}
    </Dialog.Close>
  ) : (
    <button type="button" className={cls} aria-label={label} onClick={onClick}>
      {children}
    </button>
  );
}
