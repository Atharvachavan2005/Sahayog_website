"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { switchPath, type Lang } from "@/i18n";
import { useLang } from "@/i18n/useLang";
import { cn } from "@/lib/utils";

const OPTIONS: { lang: Lang; label: string; aria: string }[] = [
  { lang: "en", label: "English", aria: "English" },
  { lang: "mr", label: "मराठी", aria: "मराठी" },
];

/** English / मराठी toggle that keeps you on the same page. */
export default function LangSwitch() {
  const pathname = usePathname() ?? "/";
  const lang = useLang();

  return (
    <div
      role="group"
      aria-label="Language / भाषा"
      className="flex h-11 items-center rounded-[10px] border-2 border-indigo p-0.5 text-[15px] font-bold"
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
              "grid h-full place-items-center rounded-[7px] px-2.5 leading-none transition-colors sm:px-3",
              active ? "bg-indigo text-white" : "text-indigo hover:bg-tint"
            )}
          >
            {o.lang === "en" ? (
              <>
                <span className="sm:hidden">EN</span>
                <span className="hidden sm:inline">{o.label}</span>
              </>
            ) : (
              o.label
            )}
          </Link>
        );
      })}
    </div>
  );
}
