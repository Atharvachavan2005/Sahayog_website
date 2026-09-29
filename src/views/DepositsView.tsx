import { InfoIcon } from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Buttons";
import SectionHead, { Accent, accented } from "@/components/ui/SectionHead";
import PageHero from "@/components/sections/PageHero";
import SchemeNav from "@/components/sections/SchemeNav";
import RateTable from "@/components/sections/RateTable";
import CtaBand from "@/components/sections/CtaBand";
import Faq from "@/components/sections/Faq";
import { DepositCalculator } from "@/components/sections/Calculators";
import { getSite } from "@/data/site";
import { localize, lp, t, type Lang } from "@/i18n";
import { getUi } from "@/i18n/ui";
import { fmtPhone, pad2, telHref } from "@/lib/utils";

const COPY = {
  crumb: t("Deposits", "ठेव योजना"),
  hero: [t("Savings that", "तुमच्यासोबत"), t("grow", "वाढणारी"), t(" with you.", " बचत.")],
  heroLead: t(
    "Nine deposit schemes and two doorstep plans — with rates up to 10.50% p.a. and higher returns for senior citizens.",
    "नऊ ठेव योजना आणि दोन घरपोच योजना — 10.50% पर्यंत वार्षिक व्याजदर आणि ज्येष्ठ नागरिकांसाठी अधिक परतावा."
  ),
  navDoorstep: t("Doorstep", "घरपोच"),
  navCalc: t("Calculator", "कॅल्क्युलेटर"),
  notice: t(
    "All rates are per annum as per the society’s current rate card. Rates are subject to change — please confirm the applicable rate at your branch before investing.",
    "सर्व व्याजदर वार्षिक असून संस्थेच्या सध्याच्या दरपत्रकानुसार आहेत. दर बदलू शकतात — गुंतवणुकीपूर्वी कृपया शाखेत लागू दराची खात्री करा."
  ),
  door: {
    eyebrow: t("Door-to-door collection", "डोअर टू डोअर कलेक्शन"),
    title: [t("We come to ", "आम्ही येतो "), t("you.", "तुमच्या दारी.")],
    lead: t(
      "Busy running a shop or a household? Our daily deposit agents visit your doorstep to collect your savings — so small amounts add up to something big.",
      "दुकान किंवा घर सांभाळण्यात व्यस्त आहात? आमचे दैनंदिन ठेव प्रतिनिधी तुमच्या दारी येऊन बचत जमा करतात — थोड्या-थोड्या बचतीतून मोठी रक्कम उभी राहते."
    ),
    cta: t("Ask for an agent visit", "प्रतिनिधी भेटीसाठी संपर्क करा"),
  },
  calc: {
    eyebrow: t("Deposit calculator", "ठेव कॅल्क्युलेटर"),
    title: [t("See how your money ", "तुमचे पैसे कसे "), t("grows.", "वाढतात"), t("", " ते पहा.")],
    lead: t("Pick a scheme, enter an amount and get an instant estimate.", "योजना निवडा, रक्कम भरा आणि लगेच अंदाज मिळवा."),
  },
  open: {
    eyebrow: t("Getting started", "सुरुवात कशी करावी"),
    title: [t("Open a deposit in ", "फक्त "), t("three", "तीन"), t(" simple steps.", " सोप्या टप्प्यांत ठेव सुरू करा.")],
    step: t("Step", "टप्पा"),
    steps: [
      { t: t("Visit your nearest branch", "जवळच्या शाखेला भेट द्या"), d: t("Any of our six branches can help you open an account.", "आमच्या सहापैकी कोणतीही शाखा खाते उघडण्यास मदत करेल.") },
      { t: t("Complete your KYC", "केवायसी पूर्ण करा"), d: t("Bring copies of the documents listed alongside.", "शेजारी दिलेल्या कागदपत्रांच्या प्रती सोबत आणा.") },
      { t: t("Choose your scheme", "योजना निवडा"), d: t("Our staff will help you pick the scheme and tenure that suit your goal.", "तुमच्या उद्दिष्टानुसार योजना व मुदत निवडण्यास आमचे कर्मचारी मदत करतील.") },
    ],
    kycTitle: t("Please bring copies of", "कृपया यांच्या प्रती आणा"),
    kycNote: t(
      "As required under the directions of the Co-operation Department and the Income Tax Department.",
      "सहकार खाते व आयकर खात्याच्या आदेशानुसार आवश्यक."
    ),
  },
  faq: {
    eyebrow: t("Questions", "प्रश्नोत्तरे"),
    title: [t("Good to ", "हे "), t("know.", "जाणून घ्या.")],
    lead: t("Can’t find your answer? Ask our assistant or call your branch.", "उत्तर सापडले नाही? आमच्या सहाय्यकाला विचारा किंवा शाखेत फोन करा."),
    items: [
      {
        q: t("Which scheme gives the highest return?", "सर्वाधिक परतावा कोणत्या योजनेत मिळतो?"),
        a: t(
          "Sahayog Vishesh Thev offers 10.50% p.a. for 36 months and 10.00% p.a. for 24 months, for deposits of ₹5 lakh and above. The Damduppat Deposit doubles your money in 90 months.",
          "सहयोग विशेष ठेव योजनेत ₹5 लाख व त्यापेक्षा जास्त ठेवींवर 36 महिन्यांसाठी 10.50% व 24 महिन्यांसाठी 10.00% वार्षिक व्याज मिळते. दामदुप्पट ठेव योजनेत 90 महिन्यांत पैसे दुप्पट होतात."
        ),
      },
      {
        q: t("Can I receive interest every month?", "मला दरमहा व्याज मिळू शकते का?"),
        a: t(
          "Yes. The Sahayog Pension Yojana pays interest monthly — 9.50% (24 months) and 9.10% (36 months) for general depositors, and 10.00% and 9.60% for senior citizens.",
          "होय. सहयोग पेन्शन योजनेत दरमहा व्याज मिळते — सर्वसामान्यांसाठी 9.50% (24 महिने) व 9.10% (36 महिने), तर ज्येष्ठ नागरिकांसाठी 10.00% व 9.60%."
        ),
      },
      {
        q: t("How does the Cash Certificate work?", "कॅश सर्टिफिकेट योजना कशी आहे?"),
        a: t(
          "You deposit a fixed amount and receive a known amount on maturity — for example, ₹7,900 becomes ₹10,063 in 36 months, and ₹6,900 becomes ₹10,329 in 60 months.",
          "ठराविक रक्कम ठेवल्यावर मुदतपूर्तीला ठरलेली रक्कम मिळते — उदा. ₹7,900 चे 36 महिन्यांत ₹10,063 आणि ₹6,900 चे 60 महिन्यांत ₹10,329 होतात."
        ),
      },
      {
        q: t("Can someone collect my savings at home?", "माझी बचत घरी येऊन जमा केली जाऊ शकते का?"),
        a: t(
          "Yes. Under our door-to-door collection, agents collect the Griha Sanchayani R.D. and Daily Deposit at your home or shop. Call your nearest branch to arrange a visit.",
          "होय. डोअर टू डोअर योजनेत आमचे प्रतिनिधी गृह संचयनी आर.डी. व दैनंदिन ठेव तुमच्या घरी किंवा दुकानात येऊन जमा करतात. भेटीसाठी जवळच्या शाखेत फोन करा."
        ),
      },
      {
        q: t("Are these rates fixed?", "हे व्याजदर कायम आहेत का?"),
        a: t(
          "Rates shown are from the society’s current rate card and may be revised from time to time. The rate applicable to your deposit is confirmed at the branch when you invest.",
          "दाखवलेले दर संस्थेच्या सध्याच्या दरपत्रकानुसार असून वेळोवेळी बदलू शकतात. तुमच्या ठेवीस लागू दर गुंतवणुकीच्या वेळी शाखेत निश्चित केला जातो."
        ),
      },
    ],
  },
  cta: {
    title: [t("Ready to ", "गुंतवणुकीसाठी "), t("invest?", "तयार आहात?")],
    lead: t("Speak to our team for the latest rates and the right scheme for your family.", "सध्याचे दर आणि तुमच्या कुटुंबासाठी योग्य योजनेसाठी आमच्याशी बोला."),
    call: t("Call", "फोन करा"),
    branch: t("Find a branch", "शाखा शोधा"),
  },
};

export default function DepositsView({ lang }: { lang: Lang }) {
  const c = localize(COPY, lang);
  const site = getSite(lang);
  const mainPhone = site.branches[0].phones[0];
  const navItems = [
    ...site.deposits.map((d) => ({ id: d.id, label: d.name.replace(/^(Sahayog|सहयोग) /, "").replace(/ योजना$/, "") })),
    { id: "doorstep", label: c.navDoorstep },
    { id: "calculator", label: c.navCalc },
  ];

  return (
    <>
      <PageHero
        lang={lang}
        crumb={c.crumb}
        image="/img/photos/family.webp"
        imagePosition="50% 35%"
        lines={[
          c.hero[0],
          <span key="l2">
            <Accent gold>{c.hero[1]}</Accent>
            {c.hero[2]}
          </span>,
        ]}
        lead={c.heroLead}
      />

      <SchemeNav items={navItems} />

      <section className="pb-[clamp(84px,10vw,150px)] pt-[clamp(48px,6vw,80px)]">
        <div className="container-x">
          <Reveal className="card flex items-start gap-3.5 px-5 py-[18px] text-[14.5px] text-muted">
            <InfoIcon size={20} weight="duotone" className="mt-px shrink-0 text-saffron" />
            {c.notice}
          </Reveal>

          <div className="mt-[clamp(24px,3vw,40px)]">
            {site.deposits.map((d, i) => (
              <article
                key={d.id}
                id={d.id}
                className="grid scroll-mt-36 gap-7 border-t border-line py-[clamp(44px,5vw,64px)] first:border-t-0 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16"
              >
                <Reveal className="grid min-w-0 gap-3.5">
                  <span className="text-[13px] font-bold tracking-[0.1em] text-crimson">
                    {pad2(i + 1)} — {d.tag}
                  </span>
                  <h2 className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-bold leading-[1.15] tracking-[-0.02em] text-ink">{d.name}</h2>
                  <p className="text-muted">{d.summary}</p>
                  {d.note && (
                    <p className="flex w-fit items-start gap-2.5 rounded-[10px] bg-saffron/12 px-3.5 py-2.5 text-[14px] text-ink">
                      <InfoIcon size={16} weight="bold" className="mt-[3px] shrink-0 text-saffron" />
                      {d.note}
                    </p>
                  )}
                </Reveal>
                <Reveal delay={0.1} className="min-w-0">
                  <RateTable cols={d.cols} rows={d.rows} />
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Doorstep */}
      <section id="doorstep" className="section-y scroll-mt-32 bg-ink text-on-dark" aria-labelledby="door-title">
        <div className="container-x grid items-start gap-[clamp(40px,6vw,96px)] lg:grid-cols-2">
          <div className="grid gap-6">
            <Reveal>
              <span className="eyebrow eyebrow-light">{c.door.eyebrow}</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="door-title" className="heading text-white">
                {accented(c.door.title, true)}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead lead-light">{c.door.lead}</p>
            </Reveal>
            <Reveal delay={0.15}>
              <ButtonLink href={lp(lang, "/contact/")} variant="light" arrow>
                {c.door.cta}
              </ButtonLink>
            </Reveal>
          </div>
          <div className="grid gap-[18px]">
            {site.doorstep.map((d, i) => (
              <Reveal
                key={d.id}
                delay={i * 0.1}
                className="grid gap-4 rounded-[var(--radius-card)] bg-white/6 p-[30px] shadow-[inset_0_0_0_1px_var(--color-line-dark)]"
              >
                <h3 className="text-[1.3rem] font-bold tracking-[-0.02em] text-white">{d.name}</h3>
                <p className="text-on-dark-muted">{d.summary}</p>
                <div className="flex flex-wrap gap-2.5">
                  {d.rows.map(([period, rate]) => (
                    <span key={period} className="inline-flex items-baseline gap-2.5 rounded-xl bg-white/6 px-4 py-2.5 text-[14px] text-on-dark-muted">
                      {period} <b className="tnum text-[20px] tracking-[-0.02em] text-gold">{rate}</b>
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" className="section-y scroll-mt-32 bg-paper" aria-labelledby="calc-title">
        <div className="container-x">
          <SectionHead align="center" id="calc-title" eyebrow={c.calc.eyebrow} title={accented(c.calc.title)} lead={c.calc.lead} />
          <Reveal>
            <DepositCalculator />
          </Reveal>
        </div>
      </section>

      {/* Getting started */}
      <section className="section-y" aria-labelledby="open-title">
        <div className="container-x grid items-start gap-[clamp(40px,6vw,96px)] lg:grid-cols-2">
          <div className="grid gap-6">
            <Reveal>
              <span className="eyebrow">{c.open.eyebrow}</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="open-title" className="heading text-ink">
                {accented(c.open.title)}
              </h2>
            </Reveal>
            <div className="mt-2 grid gap-7">
              {c.open.steps.map((s, i) => (
                <Reveal key={s.t} delay={0.1 + i * 0.06} className="grid gap-2 border-t-2 border-ink pt-[22px]">
                  <b className="text-[13px] font-extrabold uppercase tracking-[0.1em] text-crimson">
                    {c.open.step} {pad2(i + 1)}
                  </b>
                  <h3 className="text-[1.15rem] font-bold tracking-[-0.015em] text-ink">{s.t}</h3>
                  <p className="text-[15px] text-muted">{s.d}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={0.1} className="card grid content-start gap-4 px-[30px] py-8 lg:sticky lg:top-40">
            <span className="eyebrow">{getUi(lang).kycTitle}</span>
            <h3 className="text-[1.5rem] font-bold tracking-[-0.02em] text-ink">{c.open.kycTitle}</h3>
            <ul className="checklist">
              {site.kyc.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
            <p className="text-[13px] text-muted">{c.open.kycNote}</p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-y bg-paper" aria-labelledby="faq-title">
        <div className="container-x grid items-start gap-[clamp(40px,6vw,96px)] lg:grid-cols-[0.8fr_1.2fr]">
          <div className="grid gap-6">
            <Reveal>
              <span className="eyebrow">{c.faq.eyebrow}</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="faq-title" className="heading text-ink">
                {accented(c.faq.title)}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead">{c.faq.lead}</p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Faq items={c.faq.items} />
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
            <ButtonLink href={lp(lang, "/contact/")} variant="ghost">
              {c.cta.branch}
            </ButtonLink>
          </>
        }
      />
    </>
  );
}
