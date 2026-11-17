"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EnvelopeSimpleIcon, ListIcon, MapPinIcon, PhoneIcon, XIcon } from "@phosphor-icons/react";
import { getSite } from "@/data/site";
import { lp } from "@/i18n";
import { getUi } from "@/i18n/ui";
import { useLang } from "@/i18n/useLang";
import { cn, fmtPhone, telHref } from "@/lib/utils";
import LangSwitch from "./LangSwitch";
import { getNav, isActive } from "./nav";

export default function Header() {
  const pathname = usePathname() ?? "/";
  const lang = useLang();
  const ui = getUi(lang);
  const site = getSite(lang);
  const nav = getNav(lang);
  const mainPhone = site.branches[0].phones[0];
  const [open, setOpen] = useState(false);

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

  // The chat button hides while the mobile menu is open.
  useEffect(() => {
    document.documentElement.dataset.menu = open ? "open" : "closed";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-[-60px] z-[200] rounded-lg bg-ink px-4 py-2.5 text-white transition-[top] focus:top-4"
      >
        {ui.skip}
      </a>

      {/* Contact strip */}
      <div className="hidden bg-indigo text-[15px] text-white md:block">
        <div className="container-x flex h-11 items-center justify-between gap-6">
          <span className="flex min-w-0 items-center gap-2">
            <MapPinIcon size={18} weight="fill" className="shrink-0 text-gold" />
            <span className="truncate">{ui.headOfficeShort}</span>
          </span>
          <span className="flex shrink-0 items-center gap-6">
            <a href={`mailto:${site.email}`} className="hidden items-center gap-2 hover:underline lg:flex">
              <EnvelopeSimpleIcon size={18} weight="fill" className="text-gold" />
              {site.email}
            </a>
            <a href={telHref(mainPhone)} className="flex items-center gap-2 font-bold hover:underline">
              <PhoneIcon size={18} weight="fill" className="text-gold" />
              <span className="tnum">{fmtPhone(mainPhone)}</span>
            </a>
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-[100] border-b border-line bg-white shadow-[0_2px_10px_-6px_rgb(16_19_58/0.2)]">
        <div className="container-x flex h-[72px] items-center justify-between gap-3 lg:h-[80px]">
          <Link href={lp(lang, "/")} aria-label={`${site.name} — ${ui.nav.home}`} className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Image src="/img/logo.png" alt="" width={52} height={52} className="size-10 rounded-full sm:size-[52px]" />
            <span className="grid gap-1">
              <Image src="/img/wordmark-red.png" alt="सहयोग" width={134} height={26} className="h-[18px] w-auto min-[400px]:h-[22px] sm:h-[26px]" />
              <span className="hidden text-[12.5px] font-semibold leading-none text-muted sm:block">{ui.brandSub}</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center lg:flex">
            {nav.map((n) => {
              const active = isActive(pathname, n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "whitespace-nowrap border-b-[3px] px-3 py-2 text-[17px] font-bold transition-colors xl:px-4",
                    active ? "border-crimson text-crimson" : "border-transparent text-ink hover:text-crimson"
                  )}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <LangSwitch />
            <a href={telHref(mainPhone)} className="btn hidden min-h-11 px-4 text-[16px] xl:inline-flex">
              <PhoneIcon size={18} weight="fill" />
              {ui.callNow}
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? ui.closeMenu : ui.openMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid size-11 place-items-center rounded-[10px] border-2 border-line-strong text-ink sm:size-12 lg:hidden"
            >
              {open ? <XIcon size={24} weight="bold" /> : <ListIcon size={24} weight="bold" />}
            </button>
          </div>
        </div>

        {open && (
          // Dims the page; tapping it closes the menu.
          <div aria-hidden="true" onClick={() => setOpen(false)} className="fixed inset-0 -z-10 bg-ink/40 lg:hidden" />
        )}
        {open && (
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-white shadow-[0_20px_40px_-20px_rgb(16_19_58/0.4)] lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x grid py-2">
              {nav.map((n) => {
                const active = isActive(pathname, n.href);
                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "border-b border-line py-4 text-[19px] font-bold last:border-b-0",
                      active ? "text-crimson" : "text-ink"
                    )}
                  >
                    {n.label}
                  </Link>
                );
              })}
            </nav>
            <div className="container-x grid gap-3 border-t border-line bg-cream py-5">
              <span className="text-[15px] text-muted">{ui.headOfficeShort}</span>
              <a href={telHref(mainPhone)} className="btn w-full">
                <PhoneIcon size={20} weight="fill" />
                {ui.callNow} · <span className="tnum">{fmtPhone(mainPhone)}</span>
              </a>
              <a href={`mailto:${site.email}`} className="break-all text-[16px] font-bold text-indigo">
                {site.email}
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
