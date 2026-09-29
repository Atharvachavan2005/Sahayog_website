import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/motion/Reveal";
import { localize, lp, t, type Lang } from "@/i18n";
import { getUi } from "@/i18n/ui";
import { cn } from "@/lib/utils";

const TILES = [
  {
    id: "gold",
    kicker: t("Instant approval", "त्वरित मंजुरी"),
    title: t("Gold Loan", "सोने तारण कर्ज"),
    text: t(
      "Get funds quickly against your gold ornaments, with simple documentation.",
      "सोन्याच्या दागिन्यांवर सोप्या कागदपत्रांसह त्वरित कर्ज मिळवा."
    ),
    img: "gold-loan",
    alt: t("Traditional Indian gold jewellery", "पारंपरिक सोन्याचे दागिने"),
    rate: "1.08%",
    big: true,
  },
  { id: "home", kicker: t("Home", "गृह"), title: t("Home Loan", "गृह कर्ज"), img: "home-loan", alt: t("Hand holding house keys", "घराच्या किल्ल्या") },
  {
    id: "business",
    kicker: t("Business", "व्यवसाय"),
    title: t("Business Loan", "व्यवसाय कर्ज"),
    img: "business",
    alt: t("A smiling shopkeeper at his store", "आपल्या दुकानात हसतमुख दुकानदार"),
    pos: "35% 40%",
  },
  {
    id: "vehicle",
    kicker: t("Vehicle", "वाहन"),
    title: t("Vehicle & Rickshaw Loan", "वाहन व रिक्षा कर्ज"),
    img: "vehicle",
    alt: t("Auto-rickshaw driver on a city road", "रस्त्यावर रिक्षाचालक"),
    pos: "50% 40%",
  },
  {
    id: "shg",
    kicker: t("Mahila Bachat Gat", "महिला बचत गट"),
    title: t("Women’s Self-Help Group Loan", "महिला बचत गट कर्ज"),
    img: "women-group",
    alt: t("Women and children smiling together", "हसतमुख महिला व मुले"),
  },
];

export default function LoanBento({ lang }: { lang: Lang }) {
  const tiles = localize(TILES, lang);
  const perMonth = getUi(lang).perMonth;

  return (
    <div className="grid gap-[18px] md:grid-cols-2 lg:auto-rows-[minmax(300px,auto)] lg:grid-cols-4">
      {tiles.map((tile, i) => (
        <Reveal key={tile.id} delay={i * 0.06} className={cn(tile.big && "md:col-span-2 lg:row-span-2")}>
          <Link
            href={lp(lang, `/loans/#${tile.id}`)}
            className={cn(
              "group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-[var(--radius-card)] bg-ink-2 p-7 text-white",
              tile.big ? "min-h-[420px]" : "min-h-[300px]"
            )}
          >
            <Image
              src={`/img/photos/${tile.img}.webp`}
              alt={tile.alt}
              fill
              sizes={tile.big ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"}
              className="-z-20 object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
              style={{ objectPosition: tile.pos ?? "50% 50%" }}
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(12_14_44/0.35)_0%,rgb(12_14_44/0.05)_32%,rgb(12_14_44/0.9)_100%)]"
            />
            <span className="absolute right-[22px] top-[22px] grid size-11 place-items-center rounded-full bg-white/14 backdrop-blur-md transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45 group-hover:bg-crimson">
              <ArrowUpRightIcon size={18} weight="bold" />
            </span>
            <span className="kicker mb-2.5 text-gold">{tile.kicker}</span>
            <h3
              className={cn(
                "font-bold leading-[1.12] tracking-[-0.02em]",
                tile.big ? "text-[clamp(1.8rem,3vw,2.6rem)]" : "text-[clamp(1.4rem,2.2vw,1.9rem)]"
              )}
            >
              {tile.title}
            </h3>
            {tile.text && <p className="mt-2.5 max-w-[42ch] text-[15px] text-white/78">{tile.text}</p>}
            {tile.rate && (
              <span className="mt-5 inline-flex w-fit items-baseline gap-2 rounded-full bg-white/12 px-4 py-2.5 text-[14px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.2)] backdrop-blur-md">
                <b className="text-[20px] tracking-[-0.02em]">{tile.rate}</b> {perMonth}
              </span>
            )}
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
