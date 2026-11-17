"use client";

import Link from "next/link";
import { ChatCircleTextIcon, MapPinIcon, PercentIcon, PhoneIcon } from "@phosphor-icons/react";
import { OPEN_CHAT_EVENT } from "@/components/chat/Chatbot";
import { getSite } from "@/data/site";
import { lp } from "@/i18n";
import { getUi } from "@/i18n/ui";
import { useLang } from "@/i18n/useLang";
import { telHref } from "@/lib/utils";

/** Fixed bottom bar on phones: the things most visitors come for, plus help. */
export default function MobileBar() {
  const lang = useLang();
  const bar = getUi(lang).bar;
  const phone = getSite(lang).branches[0].phones[0];
  const item = "flex flex-col items-center justify-center gap-0.5 px-1 text-center text-[14px] font-bold leading-tight";

  return (
    <nav
      aria-label={bar.label}
      className="fixed inset-x-0 bottom-0 z-[120] grid h-[68px] grid-cols-4 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_-8px_rgb(16_19_58/0.25)] lg:hidden"
    >
      <a href={telHref(phone)} className={`${item} bg-crimson text-white`}>
        <PhoneIcon size={24} weight="fill" />
        {bar.call}
      </a>
      <Link href={lp(lang, "/deposits/")} className={`${item} text-indigo`}>
        <PercentIcon size={24} weight="bold" />
        {bar.rates}
      </Link>
      <Link href={lp(lang, "/contact/")} className={`${item} border-l border-line text-indigo`}>
        <MapPinIcon size={24} weight="fill" />
        {bar.branches}
      </Link>
      <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_CHAT_EVENT))} className={`${item} border-l border-line text-indigo`}>
        <ChatCircleTextIcon size={24} weight="fill" />
        {bar.help}
      </button>
    </nav>
  );
}
