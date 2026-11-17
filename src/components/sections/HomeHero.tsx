import Image from "next/image";
import { CheckCircleIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import { ButtonLink } from "@/components/ui/Buttons";
import { Accent } from "@/components/ui/SectionHead";
import { getSite } from "@/data/site";
import { localize, lp, t, type Lang } from "@/i18n";
import { getUi } from "@/i18n/ui";
import { fmtPhone, telHref } from "@/lib/utils";

const COPY = {
  since: t("Serving Mumbai since 1985", "1985 पासून मुंबईच्या सेवेत"),
  line1: t("Built on trust. ", "विश्वासाचा पाया, "),
  line2: t("Grown together.", "सहकारातून समृद्धी."),
  lead: t(
    "A member-owned co-operative credit society trusted by more than 31,000 members — good deposit rates, quick loans and personal service at six branches across Mumbai and Vasai.",
    "31,000 हून अधिक सभासदांचा विश्वास लाभलेली, सभासदांच्या मालकीची सहकारी पतसंस्था — चांगले ठेव व्याजदर, त्वरित कर्ज आणि मुंबई व वसईतील सहा शाखांमधून आपुलकीची सेवा."
  ),
  cta1: t("See interest rates", "व्याजदर पहा"),
  trust: [t("Audit class ‘A’", "लेखापरीक्षण वर्ग ‘अ’"), t("31,000+ members", "31,000+ सभासद"), t("6 branches", "6 शाखा")],
  alt: t("A young family smiling together", "हसतमुख तरुण कुटुंब"),
  rateLabel: t("Deposit interest up to", "ठेवीवर व्याज"),
  rateNote: t("per year · Vishesh Thev, ₹5 lakh & above", "वार्षिक · विशेष ठेव, ₹5 लाख व अधिक"),
};

export default function HomeHero({ lang }: { lang: Lang }) {
  const c = localize(COPY, lang);
  const ui = getUi(lang);
  const site = getSite(lang);
  const phone = site.branches[0].phones[0];
  const best = site.deposits.find((d) => d.id === "vishesh")!.best!;

  return (
    <section className="bg-cream">
      <div className="container-x grid items-center gap-10 py-[clamp(36px,6vw,80px)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <span className="inline-block rounded-full bg-tint px-4 py-1.5 text-[15px] font-bold text-indigo">{c.since}</span>
          <h1 className="display mt-5 text-ink">
            {c.line1}
            <Accent>{c.line2}</Accent>
          </h1>
          <p className="lead mt-5">{c.lead}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={lp(lang, "/deposits/")} arrow>
              {c.cta1}
            </ButtonLink>
            <ButtonLink href={telHref(phone)} variant="outline">
              <PhoneIcon size={20} weight="fill" />
              {ui.callNow} · <span className="tnum">{fmtPhone(phone)}</span>
            </ButtonLink>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[16px] font-bold text-ink">
            {c.trust.map((x) => (
              <li key={x} className="flex items-center gap-2">
                <CheckCircleIcon size={22} weight="fill" className="text-[#1d8a4a]" />
                {x}
              </li>
            ))}
          </ul>
        </div>

        <figure className="overflow-hidden rounded-[var(--radius-panel)] border border-line bg-white shadow-[var(--shadow-soft)]">
          <div className="relative aspect-[3/2] bg-sand">
            <Image
              src="/img/photos/family.webp"
              alt={c.alt}
              fill
              preload
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-[50%_35%]"
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 bg-indigo px-5 py-4 text-white">
            <span className="grid leading-tight">
              <span className="text-[16px] font-semibold text-white/85">{c.rateLabel}</span>
              <span className="text-[15px] text-white/75">{c.rateNote}</span>
            </span>
            <b className="tnum text-[2.3rem] font-extrabold leading-none text-gold">{best.toFixed(2)}%</b>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
