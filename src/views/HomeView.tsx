import Image from "next/image";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { ArrowLink, ButtonLink } from "@/components/ui/Buttons";
import SectionHead, { accented } from "@/components/ui/SectionHead";
import HomeHero from "@/components/sections/HomeHero";
import RateTicker from "@/components/sections/RateTicker";
import Stats from "@/components/sections/Stats";
import DepositCards from "@/components/sections/DepositCards";
import SeniorBand from "@/components/sections/SeniorBand";
import LoanBento from "@/components/sections/LoanBento";
import WhyUs from "@/components/sections/WhyUs";
import BranchGrid from "@/components/sections/BranchGrid";
import CtaBand from "@/components/sections/CtaBand";
import { DepositCalculator } from "@/components/sections/Calculators";
import { getSite } from "@/data/site";
import { localize, lp, t, type Lang } from "@/i18n";
import { fmtPhone, telHref } from "@/lib/utils";

const COPY = {
  glance: {
    eyebrow: t("At a glance", "एका नजरेत"),
    title: [t("Four decades of ", "चार दशकांची "), t("steady", "स्थिर"), t(" growth.", " प्रगती.")],
    lead: t(
      "Figures from our 41st Annual Report for the year ended 31 March 2026 — a year in which deposits grew and the society retained its ‘A’ audit class.",
      "31 मार्च 2026 रोजी संपलेल्या वर्षाच्या 41 व्या वार्षिक अहवालातील आकडेवारी — या वर्षात ठेवी वाढल्या आणि संस्थेने लेखापरीक्षणाचा ‘अ’ वर्ग कायम राखला."
    ),
  },
  about: {
    stamp: t("Since 1985", "1985 पासून"),
    stampSub: t("41 years of co-operative banking", "सहकारी पतसेवेची 41 वर्षे"),
    eyebrow: t("Who we are", "आमची ओळख"),
    title: [t("A society of its members, ", "सभासदांची, "), t("for", "सभासदांसाठी"), t(" its members.", " संस्था.")],
    lead: t(
      "Sahayog means co-operation. Founded in 1985 by Shri Shripad Vinayak Lotlikar, the society began with a simple belief — when neighbours pool their savings, everyone grows. Forty-one years on, we serve families, traders, women’s self-help groups and senior citizens with the personal attention big banks rarely offer.",
      "सहयोग म्हणजे एकमेकांना साथ. श्री. श्रीपाद विनायक लोटलीकर यांनी 1985 मध्ये एका साध्या विचारातून संस्थेची स्थापना केली — सर्वांनी मिळून बचत केली तर सर्वांची प्रगती होते. 41 वर्षांनंतरही आम्ही कुटुंबे, व्यापारी, महिला बचत गट आणि ज्येष्ठ नागरिकांना आपुलकीची सेवा देत आहोत."
    ),
    points: [
      t("Statutory audit class ‘A’ for 2025–26", "2025–26 साठी वैधानिक लेखापरीक्षण वर्ग ‘अ’"),
      t("Core banking system with SMS alerts on transactions", "कोअर बँकिंग प्रणाली व प्रत्येक व्यवहाराचा एसएमएस"),
      t("₹14.83 crore of deposits kept as liquidity in reputed banks", "₹14.83 कोटी ठेवी तरलतेपोटी नामांकित बँकांमध्ये"),
      t("Own premises at Malwani and Charkop", "मालवणी व चारकोप येथे स्वमालकीच्या जागा"),
    ],
    link: t("Read our story", "आमची वाटचाल वाचा"),
    alt1: t("A young family smiling together outdoors", "हसतमुख तरुण कुटुंब"),
    alt2: t("A grandfather and grandson smiling together", "आजोबा आणि नातू"),
  },
  deposits: {
    eyebrow: t("Deposit schemes", "ठेव योजना"),
    title: [t("Rates that make your savings ", "तुमच्या बचतीला "), t("work harder.", "अधिक बळ"), t("", " देणारे व्याजदर.")],
    lead: t(
      "From monthly income for retirees to a deposit that doubles your money — choose the scheme that fits your goal.",
      "निवृत्तांसाठी मासिक उत्पन्नापासून पैसे दुप्पट करणाऱ्या ठेवीपर्यंत — तुमच्या उद्दिष्टाला साजेशी योजना निवडा."
    ),
    link: t("See all deposit schemes", "सर्व ठेव योजना पहा"),
  },
  loans: {
    eyebrow: t("Loans", "कर्ज योजना"),
    title: [t("Credit for life’s big and small ", "आयुष्यातील लहान-मोठ्या "), t("moments.", "गरजांसाठी"), t("", " कर्ज.")],
    lead: t(
      "Whether it is a new home, a growing shop or an urgent family need — our loans come with quick decisions and people who know you.",
      "नवीन घर असो, वाढणारा व्यवसाय असो किंवा तातडीची कौटुंबिक गरज — ओळखीच्या माणसांकडून जलद निर्णय."
    ),
    link: t("Explore all loans", "सर्व कर्ज योजना पहा"),
  },
  why: {
    eyebrow: t("Why Sahayog", "सहयोगच का?"),
    title: [t("Forty-one years of ", "41 वर्षांचा "), t("earning", "जपलेला"), t(" your trust.", " विश्वास.")],
    lead: t(
      "We are governed by our members, audited independently, and run with the discipline of a society that has grown steadily since 1985.",
      "सभासदांचे संचालन, स्वतंत्र लेखापरीक्षण आणि 1985 पासूनची शिस्तबद्ध वाटचाल — हीच आमची ओळख."
    ),
  },
  calc: {
    eyebrow: t("Plan your savings", "बचतीचे नियोजन"),
    title: [t("See how your money ", "तुमचे पैसे कसे "), t("grows.", "वाढतात"), t("", " ते पहा.")],
    lead: t("Pick a scheme, enter an amount and get an instant estimate.", "योजना निवडा, रक्कम भरा आणि लगेच अंदाज मिळवा."),
  },
  branches: {
    eyebrow: t("Our branches", "आमच्या शाखा"),
    title: [t("Six branches, always ", "सहा शाखा, नेहमी "), t("close by.", "तुमच्या जवळ.")],
    lead: t(
      "Every branch is fully computerised. Walk in, call ahead, or get directions straight to our door.",
      "सर्व शाखा पूर्णपणे संगणकीकृत आहेत. प्रत्यक्ष भेट द्या, फोन करा किंवा नकाशावरून मार्ग शोधा."
    ),
  },
  cta: {
    eyebrow: t("Start today", "आजच सुरुवात करा"),
    title: [t("Your savings deserve a ", "तुमच्या बचतीसाठी "), t("trusted", "विश्वासाचे"), t(" home.", " घर.")],
    lead: t(
      "Visit any branch with your KYC documents or give us a call — our team will help you choose the right scheme.",
      "केवायसी कागदपत्रांसह कोणत्याही शाखेला भेट द्या किंवा फोन करा — योग्य योजना निवडण्यास आमची टीम मदत करेल."
    ),
    call: t("Call", "फोन करा"),
    enquiry: t("Send an enquiry", "चौकशी पाठवा"),
  },
};

export default function HomeView({ lang }: { lang: Lang }) {
  const c = localize(COPY, lang);
  const site = getSite(lang);
  const mainPhone = site.branches[0].phones[0];

  return (
    <>
      <HomeHero lang={lang} />
      <RateTicker lang={lang} />

      {/* At a glance */}
      <section className="section-y-sm" aria-labelledby="glance-title">
        <div className="container-x">
          <SectionHead
            id="glance-title"
            eyebrow={c.glance.eyebrow}
            title={accented(c.glance.title)}
            lead={c.glance.lead}
            className="mb-[clamp(36px,4vw,56px)]"
          />
          <Stats lang={lang} />
        </div>
      </section>

      {/* Who we are */}
      <section className="section-y bg-paper">
        <div className="container-x grid items-center gap-[clamp(40px,6vw,96px)] lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative pb-[12%]">
            <ImageReveal className="relative aspect-[5/4] overflow-hidden rounded-[var(--radius-panel)] bg-sand">
              <Image src="/img/photos/family.webp" alt={c.about.alt1} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </ImageReveal>
            <Reveal
              delay={0.2}
              className="absolute left-[22px] top-[22px] grid rounded-[14px] bg-white/92 px-[18px] py-3.5 leading-[1.2] text-ink shadow-sm backdrop-blur-md"
            >
              <b className="text-[28px] tracking-[-0.03em]">{c.about.stamp}</b>
              <span className="text-[12.5px] font-semibold text-muted">{c.about.stampSub}</span>
            </Reveal>
            <Reveal
              delay={0.35}
              className="absolute bottom-0 right-[-4%] aspect-[4/5] w-[46%] overflow-hidden rounded-[var(--radius-card)] border-[6px] border-paper shadow-[var(--shadow-deep)]"
            >
              <Image src="/img/photos/generations.webp" alt={c.about.alt2} fill sizes="(min-width: 1024px) 25vw, 45vw" className="object-cover" />
            </Reveal>
          </div>

          <div className="grid gap-6">
            <Reveal>
              <span className="eyebrow">{c.about.eyebrow}</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="heading text-ink">{accented(c.about.title)}</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead">{c.about.lead}</p>
            </Reveal>
            <Reveal delay={0.15}>
              <ul className="checklist">
                {c.about.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.2}>
              <ArrowLink href={lp(lang, "/about/")}>{c.about.link}</ArrowLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Deposits */}
      <section className="section-y" aria-labelledby="dep-title">
        <div className="container-x">
          <SectionHead
            id="dep-title"
            eyebrow={c.deposits.eyebrow}
            title={accented(c.deposits.title)}
            lead={c.deposits.lead}
            aside={<ArrowLink href={lp(lang, "/deposits/")}>{c.deposits.link}</ArrowLink>}
          />
          <DepositCards lang={lang} ids={["vishesh", "pension", "special", "rd", "damduppat", "cash"]} />
        </div>
      </section>

      {/* Senior citizens */}
      <section className="section-y bg-paper">
        <div className="container-x">
          <SeniorBand lang={lang} />
        </div>
      </section>

      {/* Loans */}
      <section className="section-y bg-sand" aria-labelledby="loan-title">
        <div className="container-x">
          <SectionHead
            id="loan-title"
            eyebrow={c.loans.eyebrow}
            title={accented(c.loans.title)}
            lead={c.loans.lead}
            aside={<ArrowLink href={lp(lang, "/loans/")}>{c.loans.link}</ArrowLink>}
          />
          <LoanBento lang={lang} />
        </div>
      </section>

      {/* Why Sahayog */}
      <section className="section-y bg-ink text-on-dark" aria-labelledby="why-title">
        <div className="container-x">
          <SectionHead dark id="why-title" eyebrow={c.why.eyebrow} title={accented(c.why.title)} lead={c.why.lead} />
          <WhyUs lang={lang} />
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" className="section-y scroll-mt-24 bg-paper" aria-labelledby="calc-title">
        <div className="container-x">
          <SectionHead align="center" id="calc-title" eyebrow={c.calc.eyebrow} title={accented(c.calc.title)} lead={c.calc.lead} />
          <Reveal>
            <DepositCalculator />
          </Reveal>
        </div>
      </section>

      {/* Branches */}
      <section className="section-y" aria-labelledby="br-title">
        <div className="container-x">
          <SectionHead id="br-title" eyebrow={c.branches.eyebrow} title={accented(c.branches.title)} lead={c.branches.lead} />
          <BranchGrid lang={lang} />
        </div>
      </section>

      <CtaBand
        eyebrow={c.cta.eyebrow}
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
