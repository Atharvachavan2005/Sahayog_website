import type { Lang } from "@/i18n";
import { lp } from "@/i18n";
import { getUi } from "@/i18n/ui";

export function getNav(lang: Lang) {
  const n = getUi(lang).nav;
  return [
    { href: lp(lang, "/"), label: n.home },
    { href: lp(lang, "/about/"), label: n.about },
    { href: lp(lang, "/deposits/"), label: n.deposits },
    { href: lp(lang, "/loans/"), label: n.loans },
    { href: lp(lang, "/contact/"), label: n.contact },
  ];
}

export function isActive(pathname: string, href: string) {
  const norm = (p: string) => p.replace(/\/$/, "") || "/";
  const home = href === "/" || href === "/mr/";
  return home ? norm(pathname) === norm(href) : norm(pathname).startsWith(norm(href));
}
