import Image from "next/image";
import { Counter, ImageReveal, Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Buttons";
import SectionHead, { Accent, accented } from "@/components/ui/SectionHead";
import PageHero from "@/components/sections/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import Gallery from "@/components/sections/Gallery";
import { getSite } from "@/data/site";
import { localize, lp, t, type Lang } from "@/i18n";

const COPY = {
  crumb: t("About Us", "आमच्याविषयी"),
  hero: [t("Four decades of", "चार दशकांचा"), t("co-operation.", "सहकार.")],
  heroLead: t(
    "Since 1985, Sahayog has helped Mumbai’s families save with confidence and borrow with dignity — owned by its members, guided by its founder, and trusted by more than 31,000 people.",
    "1985 पासून सहयोगने मुंबईतील कुटुंबांना विश्वासाने बचत करण्यास आणि सन्मानाने कर्ज घेण्यास मदत केली आहे — सभासदांच्या मालकीची, संस्थापकांच्या मार्गदर्शनाखालील आणि 31,000 हून अधिक लोकांचा विश्वास लाभलेली संस्था."
  ),
  story: {
    eyebrow: t("Our story", "आमची वाटचाल"),
    title: [t("Neighbours pooling savings, so ", "एकत्र बचत, "), t("everyone", "सर्वांची"), t(" can grow.", " प्रगती.")],
    p1: t(
      "Sahayog Co-operative Credit Society Ltd. was registered in 1985–86 under the leadership of its founder, Shri Shripad Vinayak Lotlikar, who continues to guide the society as Chairman.",
      "सहयोग को-ऑपरेटिव्ह क्रेडिट सोसायटी लि. ची नोंदणी 1985–86 मध्ये संस्थापक श्री. श्रीपाद विनायक लोटलीकर यांच्या नेतृत्वाखाली झाली. आजही ते अध्यक्ष म्हणून संस्थेला मार्गदर्शन करत आहेत."
    ),
    reg: t("Reg. No.", "नोंदणी क्र."),
    p2: t(
      "Headquartered in Kurar Village, Malad (East), the society today runs six computerised branches across Kurar, Charkop, Malwani, Goregaon, Mulund and Vasai. Our members — depositors and borrowers alike — are the pillars of the society, and every decision is taken with their interest in mind.",
      "कुरार व्हिलेज, मालाड (पूर्व) येथे मुख्य कार्यालय असलेल्या संस्थेच्या आज कुरार, चारकोप, मालवणी, गोरेगाव, मुलुंड आणि वसई येथे सहा संगणकीकृत शाखा आहेत. सभासद, ठेवीदार व कर्जदार हेच संस्थेचे आधारस्तंभ असून प्रत्येक निर्णय त्यांच्या हिताचा विचार करून घेतला जातो."
    ),
    alt: t("A grandfather and grandson smiling together", "आजोबा आणि नातू"),
  },
  milestones: [
    { k: t("1985", "1985"), t: t("Founded in Mumbai", "मुंबईत स्थापना"), d: t("Registered as a co-operative credit society.", "सहकारी पतसंस्था म्हणून नोंदणी.") },
    { k: t("6 branches", "6 शाखा"), t: t("Mumbai & Vasai", "मुंबई व वसई"), d: t("All branches computerised on a core banking system.", "सर्व शाखा कोअर बँकिंग प्रणालीवर संगणकीकृत.") },
    { k: t("31,000+", "31,000+"), t: t("Member-owned", "सभासदांची संस्था"), d: t("Families, traders, women’s groups and senior citizens.", "कुटुंबे, व्यापारी, महिला बचत गट व ज्येष्ठ नागरिक.") },
    { k: t("₹72 Cr+", "₹72 कोटी+"), t: t("Total business", "एकूण व्यवसाय"), d: t("Milestone crossed in our 41st year, 2025–26.", "41 व्या वर्षात, 2025–26 मध्ये गाठलेला टप्पा.") },
  ],
  chair: {
    eyebrow: t("From the Chairman", "अध्यक्षांचे मनोगत"),
    title: [t("You are the true ", "या यशाचे खरे "), t("architects", "शिल्पकार"), t(" of our success.", " आपणच आहात.")],
    p1: t(
      "With your invaluable co-operation and the faith you place in us, it gives me great joy to present the progress of our society’s 41st year. In this year, Sahayog crossed the milestone of ₹72 crore in total business.",
      "आपल्या अमूल्य सहकार्याने व आमच्यावरील विश्वासाने संस्थेचा 41 वा वार्षिक प्रगतीचा अहवाल सादर करताना मला अत्यंत आनंद होत आहे. या वर्षात संस्थेने ₹72 कोटींच्या संमिश्र व्यवहाराचा टप्पा गाठला आहे."
    ),
    p2: t(
      "To support women’s self-reliance, we started loans for women’s savings groups. The scheme is now active across Mumbai and Thane district — in Wada, Titwala, Karjat, Kasara, Asangaon, Ambadi and Palghar — and has received an overwhelming response.",
      "महिलांच्या स्वावलंबनासाठी संस्थेने महिला बचत गट कर्ज योजना सुरू केली. आज ही योजना संपूर्ण मुंबई व ठाणे जिल्ह्यात — वाडा, टिटवाळा, कर्जत, कसारा, आसनगाव, आंबाडी, पालघर येथे — कार्यान्वित असून तिला भरघोस प्रतिसाद मिळाला आहे."
    ),
    p3: t(
      "We have adopted a modern core banking system, through which members, depositors and borrowers receive SMS updates of their transactions. And while many institutions have sharply reduced deposit rates, your society has taken no decision against the interests of its depositors.",
      "संस्थेने अद्ययावत कोअर बँकिंग प्रणाली कार्यान्वित केली असून सभासद, ठेवीदार व कर्जदारांना व्यवहारांचे मेसेज मोबाईलवर पाठवले जातात. इतर संस्थांनी ठेवींवरील व्याजदर मोठ्या प्रमाणात कमी केले, परंतु आपल्या संस्थेने ठेवीदारांच्या हिताविरुद्ध कोणताही निर्णय घेतला नाही."
    ),
    p4: t(
      "Loan recovery is central to a healthy society. I request every borrower to repay on time. I remain deeply grateful to each one of you.",
      "कर्जवसुली हे संस्थेचे प्रमुख कार्य आहे. प्रत्येक कर्जदाराने वेळेवर परतफेड करावी, ही विनंती. मी आपणा सर्वांचा शतशः ऋणी आहे."
    ),
    sign: t("Shripad V. Lotlikar", "श्रीपाद वि. लोटलीकर"),
    jai: t("Jai Hind · Jai Maharashtra · Jai Sahakar", "जय हिंद · जय महाराष्ट्र · जय सहकार"),
  },
  fin: {
    eyebrow: t("Financial highlights · 2025–26", "आर्थिक ठळक बाबी · 2025–26"),
    title: [t("Transparent numbers, ", "पारदर्शक आकडे, "), t("audited", "लेखापरीक्षित"), t(" every year.", " दरवर्षी.")],
    lead: t(
      "As on 31 March 2026, from our 41st Annual Report. The statutory audit by M/s Tushar Karalkar & Co. awarded the society audit class ‘A’.",
      "41 व्या वार्षिक अहवालानुसार, 31 मार्च 2026 अखेर. मे. तुषार करळकर अँड कंपनी यांच्या वैधानिक लेखापरीक्षणात संस्थेस ‘अ’ वर्ग मिळाला आहे."
    ),
    cr: t("Cr", "कोटी"),
    lakh: t("Lakh", "लाख"),
    items: [
      { label: t("Deposits", "ठेवी"), to: 42.47, dec: 2, pre: "₹", unit: "cr", note: t("2024–25: ₹40.82 Cr", "2024–25: ₹40.82 कोटी"), up: "+4.1%" },
      { label: t("Net profit", "निव्वळ नफा"), to: 39.84, dec: 2, pre: "₹", unit: "lakh", note: t("2024–25: ₹28.62 Lakh", "2024–25: ₹28.62 लाख"), up: "+39.2%" },
      { label: t("Loans & advances", "कर्जे"), to: 30.72, dec: 2, pre: "₹", unit: "cr", note: t("2024–25: ₹35.29 Cr", "2024–25: ₹35.29 कोटी") },
      { label: t("Investments", "गुंतवणूक"), to: 15.31, dec: 2, pre: "₹", unit: "cr", note: t("2024–25: ₹15.02 Cr", "2024–25: ₹15.02 कोटी") },
      { label: t("Reserve fund", "राखीव निधी"), to: 1.58, dec: 2, pre: "₹", unit: "cr", note: t("2024–25: ₹1.50 Cr", "2024–25: ₹1.50 कोटी") },
      { label: t("Paid-up share capital", "वसूल भाग भांडवल"), to: 2.46, dec: 2, pre: "₹", unit: "cr", note: t("Authorised: ₹4.00 Cr", "अधिकृत: ₹4.00 कोटी") },
      { label: t("C.D. ratio", "सी.डी. रेशो"), to: 57.93, dec: 2, pre: "", unit: "%", note: t("2024–25: 54.29%", "2024–25: 54.29%") },
      { label: t("Dividend", "लाभांश"), to: 5, dec: 0, pre: "", unit: "%", note: t("Recommended to members by the Board", "संचालक मंडळाची सभासदांना शिफारस") },
    ],
  },
  board: {
    eyebrow: t("Board of Directors · 2022–23 to 2027–28", "संचालक मंडळ · 2022–23 ते 2027–28"),
    title: [t("The people who ", "सहयोगला "), t("guide", "मार्गदर्शन"), t(" Sahayog.", " करणारे.")],
    lead: t(
      "Elected by members, our Board met 12 times during the year and took every decision unanimously in the interest of the society.",
      "सभासदांनी निवडलेल्या संचालक मंडळाच्या अहवाल वर्षात 12 सभा झाल्या असून संस्थेच्या प्रगतीसाठी सर्व निर्णय एकमताने घेण्यात आले."
    ),
  },
  team: {
    eyebrow: t("Management team", "कार्यालयीन अधिकारी"),
    title: [t("At your service, ", "दररोज "), t("every", "तुमच्या"), t(" day.", " सेवेत.")],
    lead: t(
      "Our officers, together with a dedicated network of daily deposit agents, keep the society running smoothly for our members.",
      "आमचे अधिकारी आणि दैनंदिन ठेव प्रतिनिधी सभासदांसाठी संस्थेचे कामकाज सुरळीत चालवतात."
    ),
  },
  audit: {
    auditors: t("Auditors", "लेखापरीक्षक"),
    statutory: t("Statutory auditor", "वैधानिक लेखापरीक्षक"),
    internal: t("Internal auditor", "अंतर्गत लेखापरीक्षक"),
    cls: t("Audit class 2025–26", "लेखापरीक्षण वर्ग 2025–26"),
    clsValue: t("‘A’", "‘अ’"),
    loansDir: t("Loans to directors & relatives", "संचालक व नातेवाईकांना कर्जे"),
    loansDirValue: t("Nil outstanding as of March 2026", "मार्च 2026 अखेर येणे बाकी नाही"),
    bankers: t("Our bankers", "आमच्या बँका"),
  },
  gallery: {
    eyebrow: t("Gallery", "क्षणचित्रे"),
    title: [t("Moments from our 40th ", "40 व्या "), t("Annual General Meeting.", "वार्षिक सर्वसाधारण सभेची"), t("", " क्षणचित्रे.")],
    lead: t(
      "Members, directors and staff came together to review the year and plan the road ahead.",
      "वर्षाचा आढावा घेण्यासाठी व पुढील वाटचालीसाठी सभासद, संचालक व कर्मचारी एकत्र आले."
    ),
    photos: [
      t("Lamp-lighting ceremony at the 40th AGM", "40 व्या सभेतील दीपप्रज्वलन"),
      t("The dais at the 40th AGM", "40 व्या सभेतील व्यासपीठ"),
      t("Welcoming guests at the 40th AGM", "40 व्या सभेत पाहुण्यांचे स्वागत"),
      t("Felicitation at the 40th AGM", "40 व्या सभेतील सत्कार"),
      t("Members attending the 40th AGM", "40 व्या सभेस उपस्थित सभासद"),
      t("A full hall of members at the 40th AGM", "40 व्या सभेस सभासदांची भरगच्च उपस्थिती"),
    ],
  },
  cta: {
    title: [t("Become a ", "सहयोग परिवाराचे "), t("member", "सभासद"), t(" of the Sahayog family.", " व्हा.")],
    lead: t(
      "Visit your nearest branch with your KYC documents — our staff will guide you through the rest.",
      "केवायसी कागदपत्रांसह जवळच्या शाखेला भेट द्या — पुढील सर्व प्रक्रियेत आमचे कर्मचारी मदत करतील."
    ),
    branch: t("Find a branch", "शाखा शोधा"),
    rates: t("View deposit rates", "ठेव व्याजदर पहा"),
  },
};

const initials = (name: string) => {
  const words = name.replace(/^(Shri|Sau|Smt|Ku)\.?\s+/i, "").replace(/^(श्री|सौ|श्रीमती|कु)\.?\s+/, "").split(/\s+/);
  // Devanagari initials need the full first cluster, so take the first grapheme.
  const first = (w: string) => Array.from(new Intl.Segmenter("mr", { granularity: "grapheme" }).segment(w))[0]?.segment ?? "";
  return (first(words[0]) + first(words[words.length - 1])).toUpperCase();
};

export default function AboutView({ lang }: { lang: Lang }) {
  const c = localize(COPY, lang);
  const site = getSite(lang);
  const chairman = site.board.find((p) => p.lead)!;
  const board = site.board.filter((p) => !p.lead);
  const photos = c.gallery.photos.map((alt, i) => ({ src: `/img/agm/agm-${i + 1}.webp`, alt }));

  return (
    <>
      <PageHero
        lang={lang}
        crumb={c.crumb}
        image="/img/photos/mumbai-towers.webp"
        lines={[c.hero[0], <Accent key="a" gold>{c.hero[1]}</Accent>]}
        lead={c.heroLead}
      />

      {/* Story */}
      <section className="section-y bg-paper">
        <div className="container-x">
          <div className="grid items-center gap-[clamp(40px,6vw,96px)] lg:grid-cols-2">
            <div className="grid gap-6">
              <Reveal>
                <span className="eyebrow">{c.story.eyebrow}</span>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="heading text-ink">{accented(c.story.title)}</h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="lead">
                  {c.story.p1} ({c.story.reg} {site.regNo})
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="text-muted">{c.story.p2}</p>
              </Reveal>
            </div>
            <ImageReveal className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-panel)] bg-sand">
              <Image src="/img/photos/generations.webp" alt={c.story.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </ImageReveal>
          </div>

          <div className="mt-[clamp(56px,7vw,96px)] grid gap-[18px] md:grid-cols-2 lg:grid-cols-4">
            {c.milestones.map((m, i) => (
              <Reveal key={m.k} delay={i * 0.06} className="grid gap-2 border-t-2 border-ink pt-[22px]">
                <b className="text-[13px] font-extrabold uppercase tracking-[0.1em] text-crimson">{m.k}</b>
                <h3 className="text-[1.15rem] font-bold tracking-[-0.015em] text-ink">{m.t}</h3>
                <p className="text-[15px] text-muted">{m.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Chairman */}
      <section id="chairman" className="section-y scroll-mt-24" aria-labelledby="chair-title">
        <div className="container-x grid items-center gap-[clamp(32px,5vw,72px)] lg:grid-cols-[0.75fr_1.25fr]">
          <ImageReveal className="relative aspect-[4/4.6] w-full max-w-[440px] overflow-hidden rounded-[var(--radius-panel)] bg-gradient-to-br from-[#f7b733] to-[#ee6b1e]">
            <Image src={`/img/board/${chairman.img}.webp`} alt={chairman.name} fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover" />
            <div className="absolute inset-x-4 bottom-4 grid rounded-[14px] bg-ink/85 px-[18px] py-4 leading-[1.3] text-white backdrop-blur-md">
              <b className="text-[16px]">{chairman.name}</b>
              <span className="text-[13px] font-semibold text-gold">{chairman.role}</span>
            </div>
          </ImageReveal>

          <div className="grid gap-[22px]">
            <Reveal>
              <span className="eyebrow">{c.chair.eyebrow}</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="chair-title" className="heading text-ink">
                {accented(c.chair.title)}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-[clamp(1.2rem,1.8vw,1.45rem)] font-medium leading-[1.5] text-ink">{c.chair.p1}</p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-muted">{c.chair.p2}</p>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="text-muted">{c.chair.p3}</p>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="text-muted">{c.chair.p4}</p>
            </Reveal>
            <Reveal delay={0.2}>
              <span className="font-serif text-[1.8rem] italic leading-none text-ink">{c.chair.sign}</span>
              <p className="mt-1.5 text-[14px] text-muted">{c.chair.jai}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Financials */}
      <section id="financials" className="section-y scroll-mt-24 bg-ink text-on-dark" aria-labelledby="fin-title">
        <div className="container-x">
          <SectionHead dark id="fin-title" eyebrow={c.fin.eyebrow} title={accented(c.fin.title)} lead={c.fin.lead} />
          <div className="grid gap-[18px] md:grid-cols-2 lg:grid-cols-4">
            {c.fin.items.map((f, i) => (
              <Reveal
                key={f.label}
                delay={(i % 4) * 0.06}
                className="grid gap-2 rounded-[var(--radius-card)] bg-white/5 px-[26px] py-7 shadow-[inset_0_0_0_1px_var(--color-line-dark)]"
              >
                <span className="text-[13px] font-bold uppercase tracking-[0.08em] text-on-dark-muted">{f.label}</span>
                <span className="text-[clamp(2rem,3vw,2.6rem)] font-bold leading-[1.05] tracking-[-0.04em] text-white">
                  {f.pre}
                  <Counter to={f.to} decimals={f.dec} />
                  <small className="ml-1 text-[0.48em] tracking-normal text-gold">
                    {f.unit === "cr" ? c.fin.cr : f.unit === "lakh" ? c.fin.lakh : f.unit}
                  </small>
                </span>
                <span className="text-[13.5px] text-on-dark-muted">
                  {f.note}
                  {f.up && <b className="ml-1.5 font-bold text-[#8fdcaa]">{f.up}</b>}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Board */}
      <section id="board" className="section-y scroll-mt-24 bg-paper" aria-labelledby="board-title">
        <div className="container-x">
          <SectionHead id="board-title" eyebrow={c.board.eyebrow} title={accented(c.board.title)} lead={c.board.lead} />
          <div className="grid grid-cols-2 gap-x-[18px] gap-y-7 md:grid-cols-3 lg:grid-cols-4">
            {board.map((p, i) => (
              <Reveal key={p.name} delay={(i % 4) * 0.07}>
                <figure className="group grid gap-3.5">
                  <div className="relative aspect-[4/4.6] overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-br from-[#f7b733] to-[#ee6b1e]">
                    <Image
                      src={`/img/board/${p.img}.webp`}
                      alt={p.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                      className="object-cover saturate-[0.92] transition-[transform,filter] duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04] group-hover:saturate-105"
                    />
                  </div>
                  <figcaption>
                    <div className="text-[1.04rem] font-bold leading-[1.3] tracking-[-0.01em] text-ink">{p.name}</div>
                    <div className="mt-0.5 text-[13.5px] font-semibold text-crimson">{p.role}</div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="section-y scroll-mt-24" aria-labelledby="team-title">
        <div className="container-x">
          <SectionHead id="team-title" eyebrow={c.team.eyebrow} title={accented(c.team.title)} lead={c.team.lead} />
          <div className="grid border-t border-line md:grid-cols-2 md:gap-x-12 lg:grid-cols-3">
            {site.staff.map((s, i) => (
              <Reveal key={s.name} delay={(i % 3) * 0.07} className="flex items-center gap-[18px] border-b border-line py-[22px]">
                <span
                  aria-hidden="true"
                  className={
                    "grid size-[52px] shrink-0 place-items-center rounded-full text-[16px] font-bold tracking-[0.02em] " +
                    (i === 0 ? "bg-crimson text-white" : "bg-ink text-gold")
                  }
                >
                  {initials(s.name)}
                </span>
                <div>
                  <div className="font-bold leading-[1.3] text-ink">{s.name}</div>
                  <div className="text-[14px] text-muted">{s.role}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Auditors & bankers */}
      <section className="section-y-sm bg-sand">
        <div className="container-x grid gap-[18px] lg:grid-cols-2">
          <Reveal className="card grid content-start gap-4 px-[30px] py-8">
            <span className="eyebrow">{c.audit.auditors}</span>
            <dl className="grid gap-4">
              {[
                [c.audit.statutory, site.auditors.statutory],
                [c.audit.internal, site.auditors.internal],
                [c.audit.cls, c.audit.clsValue],
                [c.audit.loansDir, c.audit.loansDirValue],
              ].map(([dt, dd]) => (
                <div key={dt} className="grid gap-0.5">
                  <dt className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-muted">{dt}</dt>
                  <dd className="font-semibold text-ink">{dd}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.08} className="card grid content-start gap-4 px-[30px] py-8">
            <span className="eyebrow">{c.audit.bankers}</span>
            <ul className="gap-8 sm:columns-2">
              {site.bankers.map((b) => (
                <li key={b} className="break-inside-avoid border-b border-line py-2.5 text-[15px]">
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-y bg-paper" aria-labelledby="gal-title">
        <div className="container-x">
          <SectionHead id="gal-title" eyebrow={c.gallery.eyebrow} title={accented(c.gallery.title)} lead={c.gallery.lead} />
          <Gallery photos={photos} />
        </div>
      </section>

      <CtaBand
        title={accented(c.cta.title, true)}
        lead={c.cta.lead}
        actions={
          <>
            <ButtonLink href={lp(lang, "/contact/")}>{c.cta.branch}</ButtonLink>
            <ButtonLink href={lp(lang, "/deposits/")} variant="ghost">
              {c.cta.rates}
            </ButtonLink>
          </>
        }
      />
    </>
  );
}
