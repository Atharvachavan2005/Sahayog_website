import Image from "next/image";
import Link from "next/link";
import { FadeUp, Line } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Buttons";
import { Accent } from "@/components/ui/SectionHead";
import { localize, lp, t, type Lang } from "@/i18n";

const COPY = {
  badge: t("41 YEARS", "41 वर्षे"),
  since: t("Serving Mumbai since 1985", "1985 पासून मुंबईच्या सेवेत"),
  line1: t("Built on trust.", "विश्वासाचा पाया,"),
  line2a: t("Grown ", "सहकारातून "),
  line2b: t("together.", "समृद्धीकडे."),
  lead: t(
    "Sahayog is a member-owned co-operative credit society trusted by more than 31,000 members — with high-yield deposits, quick loans and personal service at six branches across Mumbai and Vasai.",
    "सहयोग ही 31,000 हून अधिक सभासदांचा विश्वास लाभलेली, सभासदांच्या मालकीची सहकारी पतसंस्था आहे — आकर्षक ठेव व्याजदर, त्वरित कर्ज आणि मुंबई व वसईतील सहा शाखांमधून आपुलकीची सेवा."
  ),
  cta1: t("Explore deposit rates", "ठेव व्याजदर पहा"),
  cta2: t("Find a branch", "शाखा शोधा"),
  alt: t("Mumbai skyline at golden hour", "संध्याकाळच्या प्रकाशातील मुंबई"),
  highlights: [
    { href: "/deposits/#vishesh", num: "10.50", pct: true, title: t("Sahayog Vishesh Thev", "सहयोग विशेष ठेव"), note: t("36 months, p.a. · ₹5 lakh & above", "36 महिने, वार्षिक · ₹5 लाख व अधिक") },
    { href: "/deposits/#rd", num: "10.00", pct: true, title: t("Senior Citizen R.D.", "ज्येष्ठ नागरिक आवर्ती ठेव"), note: t("24–35 months, p.a.", "24–35 महिने, वार्षिक") },
    { href: "/deposits/#damduppat", num: "2×", pct: false, title: t("Damduppat Deposit", "दामदुप्पट ठेव"), note: t("Your money doubles in 90 months", "90 महिन्यांत पैसे दुप्पट") },
  ],
};

export default function HomeHero({ lang }: { lang: Lang }) {
  const c = localize(COPY, lang);
  return (
    <section className="relative isolate flex min-h-svh items-end overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 -z-20">
        <Image
          src="/img/photos/hero-mumbai.webp"
          alt={c.alt}
          fill
          preload
          sizes="100vw"
          className="animate-kenburns object-cover object-[60%_50%]"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(95deg,rgb(12_14_44/0.94)_0%,rgb(12_14_44/0.72)_42%,rgb(12_14_44/0.2)_100%),linear-gradient(0deg,rgb(12_14_44/0.92)_0%,rgb(12_14_44/0)_45%)]"
      />

      <div className="container-x grid w-full gap-12 pb-[clamp(40px,6vw,72px)] pt-[150px]">
        <div>
          <FadeUp delay={0.1}>
            <span className="inline-flex max-w-full items-center gap-2.5 rounded-full bg-white/8 py-2 pl-2 pr-4 text-[13.5px] font-semibold shadow-[inset_0_0_0_1px_rgb(255_255_255/0.16)] backdrop-blur-md">
              <b className="grid h-[26px] place-items-center rounded-full bg-saffron px-2.5 text-[12px] font-extrabold tracking-[0.04em] text-ink">
                {c.badge}
              </b>
              {c.since}
            </span>
          </FadeUp>

          <h1 className="display mt-7">
            <Line delay={0.2}>{c.line1}</Line>
            <Line delay={0.32}>
              {c.line2a}
              <Accent gold>{c.line2b}</Accent>
            </Line>
          </h1>

          <FadeUp delay={0.55}>
            <p className="mt-6 max-w-[52ch] text-[clamp(1.05rem,1.35vw,1.22rem)] text-white/78">{c.lead}</p>
          </FadeUp>

          <FadeUp delay={0.7} className="mt-9 flex flex-wrap items-center gap-3.5">
            <ButtonLink href={lp(lang, "/deposits/")} arrow>
              {c.cta1}
            </ButtonLink>
            <ButtonLink href={lp(lang, "/contact/")} variant="ghost">
              {c.cta2}
            </ButtonLink>
          </FadeUp>
        </div>

        <FadeUp
          delay={0.9}
          className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-white/14 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)] md:grid-cols-3"
        >
          {c.highlights.map((h) => (
            <Link
              key={h.href}
              href={lp(lang, h.href)}
              className="glass flex items-center gap-[18px] px-[22px] py-5 transition-colors duration-500 hover:bg-[rgb(14_16_50/0.78)]"
            >
              <span className="tnum text-[clamp(1.9rem,3vw,2.4rem)] font-bold leading-none tracking-[-0.03em]">
                {h.num}
                {h.pct && <sup className="ml-0.5 align-[0.9em] text-[0.45em] font-semibold text-gold">%</sup>}
              </span>
              <span className="text-[13.5px] leading-[1.4] text-white/70">
                <b className="block text-[14.5px] font-bold text-white">{h.title}</b>
                {h.note}
              </span>
            </Link>
          ))}
        </FadeUp>
      </div>

      <span
        aria-hidden="true"
        className="absolute right-[clamp(20px,4vw,44px)] top-1/2 hidden items-center gap-3.5 text-[11.5px] uppercase tracking-[0.2em] text-white/60 [writing-mode:vertical-rl] xl:flex"
      >
        Scroll
        <span className="h-[70px] w-px animate-cue bg-gradient-to-b from-white/70 to-transparent" />
      </span>
    </section>
  );
}
