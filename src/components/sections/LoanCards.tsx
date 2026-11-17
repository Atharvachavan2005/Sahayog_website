import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/motion/Reveal";
import { getSite } from "@/data/site";
import { localize, lp, t, type Lang } from "@/i18n";
import { getUi } from "@/i18n/ui";

const COPY = {
  more: t("Know more", "अधिक माहिती"),
  otherTitle: t("More loans", "इतर कर्ज योजना"),
  all: t("See all loans", "सर्व कर्ज योजना पहा"),
};

const POS: Record<string, string> = { vehicle: "50% 35%", business: "35% 35%" };

/** Photo cards for loans that have a picture, plus one card listing the rest. */
export default function LoanCards({ lang }: { lang: Lang }) {
  const c = localize(COPY, lang);
  const perMonth = getUi(lang).perMonth;
  const loans = getSite(lang).loans;
  const withPhoto = loans.filter((l) => l.img);
  const rest = loans.filter((l) => !l.img);

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {withPhoto.map((l) => (
        <Reveal key={l.id}>
          <Link href={lp(lang, `/loans/#${l.id}`)} className="card card-lift group flex h-full flex-col overflow-hidden">
            <div className="relative aspect-[16/9] bg-sand">
              <Image
                src={`/img/photos/${l.img}.webp`}
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
                style={{ objectPosition: POS[l.id] ?? "50% 50%" }}
              />
              {l.id === "gold" && (
                <span className="absolute left-3 top-3 rounded-lg bg-white px-3 py-1.5 text-[15px] font-bold text-ink shadow">
                  <b className="text-crimson">1.08%</b> {perMonth}
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <h3 className="text-[1.3rem] font-extrabold leading-snug text-ink">{l.name}</h3>
              <p className="text-[16.5px] text-muted">{l.summary}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-2 font-bold text-indigo group-hover:underline">
                {c.more} <ArrowRightIcon size={18} weight="bold" />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}

      <Reveal className="card flex h-full flex-col gap-4 bg-cream p-6">
        <h3 className="text-[1.3rem] font-extrabold text-ink">{c.otherTitle}</h3>
        <ul className="checklist">
          {rest.map((l) => (
            <li key={l.id}>
              <Link href={lp(lang, `/loans/#${l.id}`)} className="font-bold text-ink hover:text-crimson hover:underline">
                {l.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link href={lp(lang, "/loans/")} className="btn mt-auto">
          {c.all}
        </Link>
      </Reveal>
    </div>
  );
}
