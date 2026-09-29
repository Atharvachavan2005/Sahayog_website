"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { PhoneIcon } from "@phosphor-icons/react";
import { getSite } from "@/data/site";
import { lp, type Lang } from "@/i18n";
import { getUi } from "@/i18n/ui";
import { useLang } from "@/i18n/useLang";
import { cn, fmtPhone, pad2, telHref } from "@/lib/utils";
import { EASE } from "@/components/motion/Reveal";
import LangSwitch from "./LangSwitch";
import { getNav, isActive } from "./nav";

/** Round logo + the society's Marathi wordmark "सहयोग". */
export function Brand({ lang, light, compact }: { lang: Lang; light: boolean; compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 sm:gap-3">
      <Image
        src="/img/logo.png"
        alt=""
        width={50}
        height={50}
        className={cn(
          "rounded-full bg-white shadow-[0_4px_14px_-4px_rgb(0_0_0/0.35)] transition-all duration-500",
          compact ? "size-10 sm:size-11" : "size-10 sm:size-[50px]"
        )}
      />
      <span className="grid gap-[5px]">
        <span className="relative block h-[20px] w-[103px] sm:h-[26px] sm:w-[134px]">
          <Image
            src="/img/wordmark-white.png"
            alt="सहयोग"
            fill
            sizes="134px"
            className={cn("object-contain object-left transition-opacity duration-500", light ? "opacity-100" : "opacity-0")}
          />
          <Image
            src="/img/wordmark-red.png"
            alt=""
            fill
            sizes="134px"
            className={cn("object-contain object-left transition-opacity duration-500", light ? "opacity-0" : "opacity-100")}
          />
        </span>
        <span className="hidden text-[10.5px] font-semibold uppercase leading-none tracking-[0.08em] opacity-75 sm:block">
          {getUi(lang).brandSub}
        </span>
      </span>
    </span>
  );
}

export default function Header() {
  const pathname = usePathname() ?? "/";
  const lang = useLang();
  const ui = getUi(lang);
  const site = getSite(lang);
  const nav = getNav(lang);
  const mainPhone = site.branches[0].phones[0];

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const lenis = useLenis(({ scroll }) => {
    setScrolled(scroll > 40);
    setHidden(scroll > lastY.current && scroll > 480);
    lastY.current = scroll;
  });

  // Close the menu whenever the route changes (state adjusted during render, per React docs).
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setOpen(false);
  }

  // Keep <html lang> in step when switching language without a full reload.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Let sticky page elements (e.g. the deposits sub-nav) follow the header.
  useEffect(() => {
    document.documentElement.dataset.header = hidden && !open ? "hidden" : "shown";
    document.documentElement.dataset.menu = open ? "open" : "closed";
  }, [hidden, open]);

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  const solid = scrolled && !open;

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-[-60px] z-[200] rounded-lg bg-ink px-4 py-2.5 text-white transition-[top] focus:top-4"
      >
        {ui.skip}
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[100] transition-all duration-500 ease-[var(--ease-soft)]",
          solid
            ? "h-[70px] bg-cream/85 text-ink shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl backdrop-saturate-150"
            : "h-[84px] text-white",
          hidden && !open && "-translate-y-full"
        )}
      >
        <div className="container-x flex h-full items-center justify-between gap-4">
          <Link href={lp(lang, "/")} aria-label={`${site.name} — ${ui.nav.home}`} className="shrink-0">
            <Brand lang={lang} light={!solid} compact={solid} />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
            {nav.map((n) => {
              const active = isActive(pathname, n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group relative whitespace-nowrap px-3 py-2.5 text-[15px] font-semibold transition-opacity xl:px-3.5",
                    active ? "opacity-100" : "opacity-85 hover:opacity-100"
                  )}
                >
                  {n.label}
                  <span
                    className={cn(
                      "absolute inset-x-3 bottom-1 h-[1.5px] origin-right scale-x-0 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:origin-left group-hover:scale-x-100 xl:inset-x-3.5",
                      active ? "origin-left scale-x-100 bg-saffron" : "bg-current"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LangSwitch solid={solid} />
            <a href={telHref(mainPhone)} className="hidden items-center gap-2.5 text-[14.5px] font-bold 2xl:flex">
              <span className="grid size-[38px] place-items-center rounded-full shadow-[inset_0_0_0_1.5px_currentColor]">
                <PhoneIcon size={16} />
              </span>
              <span className="leading-tight">
                <small className="block text-[11px] font-semibold uppercase tracking-[0.04em] opacity-65">{ui.callUs}</small>
                {fmtPhone(mainPhone)}
              </span>
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? ui.closeMenu : ui.openMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={cn(
                "grid size-[42px] place-items-center rounded-full sm:size-[46px] lg:hidden",
                solid ? "shadow-[inset_0_0_0_1.5px_var(--color-line-strong)]" : "shadow-[inset_0_0_0_1.5px_rgb(255_255_255/0.35)]"
              )}
            >
              <span className="relative block h-[14px] w-[18px]">
                <span
                  className={cn(
                    "absolute left-0 top-[2px] h-[1.75px] w-full bg-current transition-transform duration-500 ease-[var(--ease-out-expo)]",
                    open && "top-[6px] rotate-45"
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-[2px] left-0 h-[1.75px] w-full bg-current transition-transform duration-500 ease-[var(--ease-out-expo)]",
                    open && "bottom-[6px] -rotate-45"
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[99] flex flex-col justify-between bg-ink px-[clamp(20px,4vw,44px)] pb-8 pt-[118px] text-on-dark"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <nav aria-label="Mobile" className="grid gap-1">
              {nav.map((n, i) => (
                <motion.div
                  key={n.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.18 + i * 0.05 }}
                >
                  <Link
                    href={n.href}
                    className={cn(
                      "flex items-baseline gap-4 text-[clamp(2rem,8vw,3rem)] font-bold leading-[1.25] tracking-[-0.03em] transition-colors hover:text-gold",
                      isActive(pathname, n.href) && "text-gold"
                    )}
                  >
                    <small className="text-[13px] font-semibold tracking-[0.1em] text-gold">{pad2(i + 1)}</small>
                    {n.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              className="grid gap-1.5 border-t border-line-dark pt-6 text-[15px] text-on-dark-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
            >
              <span>{ui.headOfficeShort}</span>
              <a href={telHref(mainPhone)} className="font-bold text-white">
                {fmtPhone(mainPhone)}
              </a>
              <a href={`mailto:${site.email}`} className="font-bold text-white">
                {site.email}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
