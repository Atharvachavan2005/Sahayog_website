"use client";

import Image from "next/image";
import Link from "next/link";
import { EnvelopeSimpleIcon, MapPinIcon, PhoneIcon } from "@phosphor-icons/react";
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
  const links = [
    ...getNav(lang),
    { href: lp(lang, "/deposits/#calculator"), label: f.depCalc },
    { href: lp(lang, "/loans/#emi"), label: f.emiCalc },
  ];

  return (
    <footer className="bg-indigo-dk pt-[clamp(48px,6vw,72px)] text-[16px] text-on-dark-muted">
      <div className="container-x">
        <div className="grid gap-10 border-b border-line-dark pb-10 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.7fr_1.1fr]">
          <div className="grid max-w-[380px] content-start gap-4">
            <Link href={lp(lang, "/")} className="flex items-center gap-3">
              <Image src="/img/logo.png" alt="" width={52} height={52} className="size-[52px] rounded-full bg-white" />
              <span className="grid gap-1.5">
                <Image src="/img/wordmark-white.png" alt="सहयोग" width={134} height={26} className="h-[26px] w-auto" />
                <span className="text-[13px] font-semibold text-white/80">{ui.brandSubFull}</span>
              </span>
            </Link>
            <p>{f.about}</p>
            <p className="text-[14px]">
              {f.regNo} {site.regNo}
            </p>
          </div>

          <FooterCol title={f.explore}>
            {links.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white hover:underline">
                  {n.label}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title={f.branches}>
            {site.branches.map((b) => (
              <li key={b.id}>
                <Link href={lp(lang, `/contact/#${b.id}`)} className="hover:text-white hover:underline">
                  {b.name}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title={f.headOffice}>
            <li className="grid grid-cols-[22px_1fr] gap-2.5">
              <MapPinIcon size={20} weight="fill" className="mt-1 text-gold" />
              {site.headOffice}
            </li>
            {[site.branches[0].phones[0], site.phone].map((p) => (
              <li key={p}>
                <a href={telHref(p)} className="grid grid-cols-[22px_1fr] items-center gap-2.5 font-bold text-white hover:underline">
                  <PhoneIcon size={20} weight="fill" className="text-gold" />
                  <span className="tnum">{fmtPhone(p)}</span>
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.email}`} className="grid grid-cols-[22px_1fr] items-center gap-2.5 break-all font-bold text-white hover:underline">
                <EnvelopeSimpleIcon size={20} weight="fill" className="text-gold" />
                {site.email}
              </a>
            </li>
          </FooterCol>
        </div>

        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 py-6 text-[14px]">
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
      <h2 className="mb-4 text-[18px] font-bold text-white">{title}</h2>
      <ul className="grid gap-3">{children}</ul>
    </div>
  );
}
