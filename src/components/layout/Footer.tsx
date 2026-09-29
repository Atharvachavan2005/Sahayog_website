"use client";

import Image from "next/image";
import Link from "next/link";
import { getSite } from "@/data/site";
import { lp } from "@/i18n";
import { getUi } from "@/i18n/ui";
import { useLang } from "@/i18n/useLang";
import { fmtPhone, telHref } from "@/lib/utils";
import { getNav } from "./nav";

export default function Footer() {
  const lang = useLang();
  const ui = getUi(lang);
  const f = ui.footer;
  const site = getSite(lang);

  return (
    <footer className="relative overflow-hidden bg-night pt-[clamp(72px,8vw,110px)] text-[15px] text-on-dark-muted">
      <div className="container-x">
        <div className="grid gap-12 border-b border-line-dark pb-[clamp(56px,6vw,80px)] md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.7fr_1fr] lg:gap-10">
          <div className="grid max-w-[380px] content-start gap-5">
            <Link href={lp(lang, "/")} className="flex items-center gap-3.5">
              <Image src="/img/logo.png" alt="" width={50} height={50} className="size-[50px] rounded-full bg-white" />
              <span className="grid gap-1.5">
                <Image src="/img/wordmark-white.png" alt="सहयोग" width={134} height={26} className="h-[26px] w-auto" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.06em]">{ui.brandSubFull}</span>
              </span>
            </Link>
            <p>{f.about}</p>
            <p className="text-[13.5px]">
              {f.regNo} {site.regNo}
            </p>
          </div>

          <FooterCol title={f.explore}>
            {getNav(lang).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition-colors hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title={f.branches}>
            {site.branches.map((b) => (
              <li key={b.id}>
                <Link href={lp(lang, `/contact/#${b.id}`)} className="transition-colors hover:text-white">
                  {b.name}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title={f.headOffice}>
            <li>{site.headOffice}</li>
            <li>
              <a href={telHref(site.phone)} className="tnum font-bold text-white hover:text-gold">
                {fmtPhone(site.phone)}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="break-all font-bold text-white hover:text-gold">
                {site.email}
              </a>
            </li>
          </FooterCol>
        </div>

        <div
          aria-hidden="true"
          className="select-none whitespace-nowrap pt-12 text-center text-[clamp(4.5rem,17vw,15rem)] font-extrabold leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgb(244_241_234/0.12)]"
        >
          SAHAYOG
        </div>

        <div className="flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-line-dark pb-8 pt-7 text-[13.5px]">
          <span>
            © {new Date().getFullYear()} {site.name} {f.rights}
          </span>
          <span>{f.ratesNote}</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-[18px] text-[12.5px] font-bold uppercase tracking-[0.14em] text-white">{title}</h2>
      <ul className="grid gap-2.5">{children}</ul>
    </div>
  );
}
