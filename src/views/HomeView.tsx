import Image from "next/image";
import { PhoneIcon } from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink, ButtonLink } from "@/components/ui/Buttons";
import SectionHead, { accented } from "@/components/ui/SectionHead";
import HomeHero from "@/components/sections/HomeHero";
import QuickLinks from "@/components/sections/QuickLinks";
import RateSummary from "@/components/sections/RateSummary";
import Stats from "@/components/sections/Stats";
import LoanCards from "@/components/sections/LoanCards";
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
    photoAlt: t("Directors felicitating members at the society’s 40th Annual General Meeting", "संस्थेच्या 40 व्या वार्षिक सर्वसाधारण सभेत सभासदांचा सत्कार"),
    photoCaption: t("Our members and directors at the 40th Annual General Meeting", "40 व्या वार्षिक सर्वसाधारण सभेत आमचे सभासद व संचालक"),
  },
  deposits: {
    eyebrow: t("Deposit interest rates", "ठेव व्याजदर"),
    title: [t("Our ", "आमचे "), t("current", "सध्याचे"), t(" interest rates", " व्याजदर")],
    lead: t(
      "From monthly income for retirees to a deposit that doubles your money — choose the scheme that fits your goal.",
      "निवृत्तांसाठी मासिक उत्पन्नापासून पैसे दुप्पट करणाऱ्या ठेवीपर्यंत — तुमच्या उद्दिष्टाला साजेशी योजना निवडा."
    ),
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
      <QuickLinks lang={lang} />

      {/* Rates */}
      <section className="section-y bg-cream" aria-labelledby="dep-title">
        <div className="container-x">
          <SectionHead id="dep-title" eyebrow={c.deposits.eyebrow} title={accented(c.deposits.title)} lead={c.deposits.lead} />
          <RateSummary lang={lang} />
        </div>
      </section>

      {/* At a glance */}
      <section className="section-y-sm" aria-labelledby="glance-title">
        <div className="container-x">
          <SectionHead id="glance-title" eyebrow={c.glance.eyebrow} title={accented(c.glance.title)} lead={c.glance.lead} />
          <Stats lang={lang} />
        </div>
      </section>

      {/* Who we are */}
      <section className="section-y bg-cream">
        <div className="container-x grid items-center gap-[clamp(32px,5vw,72px)] lg:grid-cols-2">
          <Reveal>
            <figure className="overflow-hidden rounded-[var(--radius-panel)] border border-line bg-white shadow-[var(--shadow-soft)]">
              <div className="relative aspect-[4/3] bg-sand">
                <Image src="/img/agm/agm-4.webp" alt={c.about.photoAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="px-5 py-3.5 text-[16px] font-semibold text-muted">{c.about.photoCaption}</figcaption>
            </figure>
          </Reveal>

          <Reveal className="grid gap-5">
            <span className="eyebrow">{c.about.eyebrow}</span>
            <h2 className="heading text-ink">{accented(c.about.title)}</h2>
            <p className="lead">{c.about.lead}</p>
            <ul className="checklist">
              {c.about.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <ArrowLink href={lp(lang, "/about/")}>{c.about.link}</ArrowLink>
          </Reveal>
        </div>
      </section>

      {/* Loans */}
      <section className="section-y" aria-labelledby="loan-title">
        <div className="container-x">
          <SectionHead
            id="loan-title"
            eyebrow={c.loans.eyebrow}
            title={accented(c.loans.title)}
            lead={c.loans.lead}
            aside={<ArrowLink href={lp(lang, "/loans/")}>{c.loans.link}</ArrowLink>}
          />
          <LoanCards lang={lang} />
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" className="section-y bg-cream" aria-labelledby="calc-title">
        <div className="container-x">
          <SectionHead align="center" id="calc-title" eyebrow={c.calc.eyebrow} title={accented(c.calc.title)} lead={c.calc.lead} />
          <DepositCalculator />
        </div>
      </section>

      {/* Why Sahayog */}
      <section className="section-y" aria-labelledby="why-title">
        <div className="container-x">
          <SectionHead id="why-title" eyebrow={c.why.eyebrow} title={accented(c.why.title)} lead={c.why.lead} />
          <WhyUs lang={lang} />
        </div>
      </section>

      {/* Branches */}
      <section className="section-y bg-cream" aria-labelledby="br-title">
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
              <PhoneIcon size={20} weight="fill" />
              {c.cta.call} <span className="tnum">{fmtPhone(mainPhone)}</span>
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
