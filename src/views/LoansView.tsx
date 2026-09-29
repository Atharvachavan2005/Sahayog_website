import Image from "next/image";
import type { Icon } from "@phosphor-icons/react";
import { HouseLineIcon, UserCircleIcon, VaultIcon } from "@phosphor-icons/react/ssr";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Buttons";
import SectionHead, { Accent, accented } from "@/components/ui/SectionHead";
import PageHero from "@/components/sections/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import { EmiCalculator } from "@/components/sections/Calculators";
import { getSite } from "@/data/site";
import { localize, lp, t, type Lang } from "@/i18n";
import { getUi } from "@/i18n/ui";
import { fmtPhone, telHref } from "@/lib/utils";

const ICONS: Record<string, Icon> = { property: HouseLineIcon, personal: UserCircleIcon, fd: VaultIcon };

const COPY = {
  crumb: t("Loans", "कर्ज योजना"),
  hero: [t("Credit that helps", "तुमच्या प्रगतीला"), t("you ", ""), t("move ahead.", "साथ देणारे कर्ज.")],
  heroLead: t(
    "From an instant gold loan to financing a home or a growing business — quick decisions, fair terms and people who know you.",
    "त्वरित सोने तारण कर्जापासून घर किंवा वाढत्या व्यवसायासाठी कर्जापर्यंत — जलद निर्णय, योग्य अटी आणि ओळखीची माणसे."
  ),
  gold: {
    eyebrow: t("Featured · Instant approval", "विशेष · त्वरित मंजुरी"),
    title: [t("Gold ", "सोने तारण "), t("Loan", "कर्ज")],
    extra: t("Get funds when you need them, without selling your jewellery.", "दागिने न विकता गरजेच्या वेळी पैसे मिळवा."),
    perMonth: t("interest per month", "मासिक व्याज"),
    call: t("Call", "फोन करा"),
    visit: t("Visit a branch", "शाखेला भेट द्या"),
    alt: t("Traditional Indian gold jewellery", "पारंपरिक सोन्याचे दागिने"),
  },
  list: {
    eyebrow: t("Loan schemes", "कर्ज योजना"),
    title: [t("A loan for every ", "प्रत्येक "), t("need.", "गरजेसाठी"), t("", " कर्ज.")],
    lead: t(
      "Loans are available to members of the society. For current rates, limits and tenure, please speak to your branch.",
      "कर्ज सुविधा संस्थेच्या सभासदांसाठी आहे. सध्याचे व्याजदर, मर्यादा व मुदत यासाठी कृपया शाखेशी संपर्क साधा."
    ),
  },
  rules: {
    eyebrow: t("Before you apply", "अर्ज करण्यापूर्वी"),
    title: [t("Simple rules, ", "सोपे नियम, "), t("fair", "सर्वांसाठी"), t(" for everyone.", " समान.")],
    repay: t(
      "Please repay on time. Missed instalments turn a loan into a non-performing asset, and recovery costs are recovered from the borrower.",
      "कृपया हप्ते वेळेवर भरा. हप्ते थकल्यास कर्ज एन.पी.ए. मध्ये जाते आणि वसुलीचा संपूर्ण खर्च कर्जदाराकडून वसूल केला जातो."
    ),
    kycTitle: t("Keep these ready", "ही कागदपत्रे तयार ठेवा"),
  },
  emi: {
    eyebrow: t("EMI calculator", "ईएमआय कॅल्क्युलेटर"),
    title: [t("Know your EMI ", "कर्ज घेण्याआधी "), t("before", "हप्ता"), t(" you borrow.", " जाणून घ्या.")],
    lead: t(
      "Enter the loan amount, interest rate and tenure to see your monthly instalment.",
      "कर्ज रक्कम, व्याजदर आणि मुदत भरा व तुमचा मासिक हप्ता पहा."
    ),
  },
  cta: {
    title: [t("Let’s talk about your ", "तुमच्या पुढच्या "), t("next step.", "पावलाबद्दल"), t("", " बोलूया.")],
    lead: t(
      "Our branch team will explain eligibility, rates and documents for the loan you need.",
      "तुम्हाला हव्या असलेल्या कर्जाची पात्रता, व्याजदर आणि कागदपत्रे आमचे शाखा कर्मचारी समजावून सांगतील."
    ),
    call: t("Call", "फोन करा"),
    enquiry: t("Send an enquiry", "चौकशी पाठवा"),
  },
};

export default function LoansView({ lang }: { lang: Lang }) {
  const c = localize(COPY, lang);
  const site = getSite(lang);
  const mainPhone = site.branches[0].phones[0];
  const gold = site.loans.find((l) => l.id === "gold")!;
  const others = site.loans.filter((l) => l.id !== "gold");
  const withPhoto = others.filter((l) => l.img);
  const textOnly = others.filter((l) => !l.img);

  return (
    <>
      <PageHero
        lang={lang}
        crumb={c.crumb}
        image="/img/photos/business.webp"
        imagePosition="35% 40%"
        lines={[
          c.hero[0],
          <span key="l2">
            {c.hero[1]}
            <Accent gold>{c.hero[2]}</Accent>
          </span>,
        ]}
        lead={c.heroLead}
      />

      {/* Gold loan spotlight */}
      <section id="gold" className="section-y scroll-mt-24">
        <div className="container-x">
          <Reveal className="grid overflow-hidden rounded-[var(--radius-panel)] bg-ink text-on-dark lg:grid-cols-2">
            <ImageReveal radius={0} className="relative min-h-[340px] overflow-hidden">
              <Image src="/img/photos/gold-loan.webp" alt={c.gold.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </ImageReveal>
            <div className="rings relative isolate grid content-center gap-[22px] overflow-hidden p-[clamp(32px,5vw,64px)]">
              <span className="eyebrow eyebrow-light">{c.gold.eyebrow}</span>
              <h2 className="heading text-white">{accented(c.gold.title, true)}</h2>
              <p className="lead lead-light">
                {gold.summary} {c.gold.extra}
              </p>
              <div className="flex flex-wrap items-baseline gap-3.5">
                <b className="tnum text-[clamp(3.4rem,6vw,5rem)] font-bold leading-none tracking-[-0.05em] text-white">1.08%</b>
                <span className="text-[15px] text-on-dark-muted">{c.gold.perMonth}</span>
              </div>
              <ul className="checklist checklist-gold">
                {gold.points!.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <ButtonLink href={telHref(mainPhone)}>
                  {c.gold.call} {fmtPhone(mainPhone)}
                </ButtonLink>
                <ButtonLink href={lp(lang, "/contact/")} variant="ghost">
                  {c.gold.visit}
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Other loans */}
      <section className="section-y bg-paper" aria-labelledby="loans-title">
        <div className="container-x">
          <SectionHead id="loans-title" eyebrow={c.list.eyebrow} title={accented(c.list.title)} lead={c.list.lead} />
          <div className="grid gap-[18px] md:grid-cols-2">
            {withPhoto.map((l, i) => (
              <Reveal key={l.id} delay={(i % 2) * 0.08} className="h-full">
                <article id={l.id} className="card card-lift group flex h-full scroll-mt-28 flex-col overflow-hidden">
                  <div className="relative aspect-[16/8] overflow-hidden bg-sand">
                    <Image
                      src={`/img/photos/${l.img}.webp`}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-105"
                      style={{ objectPosition: l.id === "vehicle" ? "50% 35%" : l.id === "business" ? "35% 35%" : "50% 50%" }}
                    />
                  </div>
                  <div className="grid content-start gap-2.5 px-7 pb-7 pt-[26px]">
                    <h3 className="text-[1.35rem] font-bold tracking-[-0.02em] text-ink">{l.name}</h3>
                    <p className="text-muted">{l.summary}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-[18px] grid gap-[18px] md:grid-cols-3">
            {textOnly.map((l, i) => {
              const IconCmp = ICONS[l.id] ?? VaultIcon;
              return (
                <Reveal key={l.id} delay={i * 0.08} className="h-full">
                  <article id={l.id} className="card card-lift grid h-full scroll-mt-28 content-start gap-2.5 px-7 pb-7 pt-[26px]">
                    <span className="mb-2 grid size-[52px] place-items-center rounded-[14px] bg-cream text-crimson">
                      <IconCmp size={26} weight="duotone" />
                    </span>
                    <h3 className="text-[1.35rem] font-bold tracking-[-0.02em] text-ink">{l.name}</h3>
                    <p className="text-muted">{l.summary}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="section-y" aria-labelledby="elig-title">
        <div className="container-x grid items-start gap-[clamp(40px,6vw,96px)] lg:grid-cols-2">
          <div className="grid gap-6">
            <Reveal>
              <span className="eyebrow">{c.rules.eyebrow}</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="elig-title" className="heading text-ink">
                {accented(c.rules.title)}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="checklist mt-2">
                {site.loanRules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="rounded-[14px] bg-saffron/12 px-5 py-4 text-[14.5px] text-ink">{c.rules.repay}</p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="card grid content-start gap-4 px-[30px] py-8">
            <span className="eyebrow">{getUi(lang).kycTitle}</span>
            <h3 className="text-[1.5rem] font-bold tracking-[-0.02em] text-ink">{c.rules.kycTitle}</h3>
            <ul className="checklist">
              {site.kyc.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* EMI calculator */}
      <section id="emi" className="section-y scroll-mt-24 bg-paper" aria-labelledby="emi-title">
        <div className="container-x">
          <SectionHead align="center" id="emi-title" eyebrow={c.emi.eyebrow} title={accented(c.emi.title)} lead={c.emi.lead} />
          <Reveal>
            <EmiCalculator />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title={accented(c.cta.title, true)}
        lead={c.cta.lead}
        actions={
          <>
            <ButtonLink href={telHref(mainPhone)}>
              {c.cta.call} {fmtPhone(mainPhone)}
            </ButtonLink>
            <ButtonLink href={lp(lang, "/contact/#enquiry")} variant="ghost">
              {c.cta.enquiry}
            </ButtonLink>
          </>
        }
      />
    </>
  );
}
