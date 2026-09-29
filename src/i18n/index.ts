/*
 * Bilingual support (English / मराठी).
 * English lives at "/", Marathi at "/mr/". Every piece of copy is written as
 * t("English", "मराठी") right next to where it is used, and `localize` turns a
 * whole object of such pairs into plain strings for one language.
 */

export type Lang = "en" | "mr";
export const LANGS: Lang[] = ["en", "mr"];

export type Tx = { readonly __tx: true; en: string; mr: string };

/** A piece of copy in both languages. */
export const t = (en: string, mr: string): Tx => ({ __tx: true, en, mr });

/** Recursively replaces every Tx with the string for one language. */
export type Localized<T> = T extends Tx
  ? string
  : T extends readonly (infer U)[]
    ? Localized<U>[]
    : T extends object
      ? { [K in keyof T]: Localized<T[K]> }
      : T;

function isTx(v: unknown): v is Tx {
  return typeof v === "object" && v !== null && (v as Tx).__tx === true;
}

export function localize<T>(value: T, lang: Lang): Localized<T> {
  if (isTx(value)) return value[lang] as Localized<T>;
  if (Array.isArray(value)) return value.map((v) => localize(v, lang)) as Localized<T>;
  if (value && typeof value === "object" && !((value as object) instanceof Date)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = localize(v, lang);
    return out as Localized<T>;
  }
  return value as Localized<T>;
}

/** Prefix an internal path with the language: ("/deposits/", "mr") → "/mr/deposits/". */
export function lp(lang: Lang, path: string) {
  if (lang === "en") return path;
  return path === "/" ? "/mr/" : `/mr${path}`;
}

/** Language of a pathname. */
export const langOf = (pathname: string): Lang => (/^\/mr(\/|$)/.test(pathname) ? "mr" : "en");

/** The same page in the other language. */
export function switchPath(pathname: string, to: Lang) {
  const base = pathname.replace(/^\/mr(?=\/|$)/, "") || "/";
  return lp(to, base.endsWith("/") ? base : `${base}/`);
}
