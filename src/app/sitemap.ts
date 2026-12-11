import type { MetadataRoute } from "next";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const PAGES = ["/", "/deposits/", "/loans/", "/about/", "/contact/"];

export const dynamic = "force-static";

/** Every page in English and Marathi, each pointing at its other-language twin. */
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((p) => {
    const languages = { en: SITE + p, mr: SITE + "/mr" + p };
    return [
      { url: languages.en, alternates: { languages } },
      { url: languages.mr, alternates: { languages } },
    ];
  });
}
