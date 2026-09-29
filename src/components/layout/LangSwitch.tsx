"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { switchPath, type Lang } from "@/i18n";
import { useLang } from "@/i18n/useLang";
import { cn } from "@/lib/utils";

const OPTIONS: { lang: Lang; label: string; aria: string }[] = [
  { lang: "en", label: "EN", aria: "English" },
  { lang: "mr", label: "मराठी", aria: "मराठी" },
];

/** English / मराठी pill toggle that keeps you on the same page. */
export default function LangSwitch({ solid, className }: { solid?: boolean; className?: string }) {
  const pathname = usePathname() ?? "/";
  const lang = useLang();

  return (
    <div
      role="group"
      aria-label="Language / भाषा"
      className={cn(
        "relative flex h-[34px] items-center rounded-full p-[3px] text-[12.5px] font-bold transition-colors duration-500 sm:h-[38px] sm:text-[13px]",
        solid ? "bg-sand shadow-[inset_0_0_0_1px_var(--color-line)]" : "bg-white/10 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.22)] backdrop-blur-md",
        className
      )}
    >
      {OPTIONS.map((o) => {
        const active = o.lang === lang;
        return (
          <Link
            key={o.lang}
            href={switchPath(pathname, o.lang)}
            hrefLang={o.lang}
            lang={o.lang}
            aria-label={o.aria}
            aria-current={active ? "true" : undefined}
            className={cn(
              "relative z-10 grid h-full place-items-center rounded-full px-2.5 leading-none transition-colors duration-300 sm:px-3",
              o.lang === "mr" && "font-semibold",
              active ? (solid ? "text-white" : "text-ink") : solid ? "text-muted hover:text-ink" : "text-white/75 hover:text-white"
            )}
          >
            {active && (
              <motion.span
                layoutId="lang-pill"
                className={cn("absolute inset-0 -z-10 rounded-full", solid ? "bg-ink" : "bg-white")}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            {o.label}
          </Link>
        );
      })}
    </div>
  );
}
