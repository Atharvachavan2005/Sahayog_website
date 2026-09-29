import type { Icon } from "@phosphor-icons/react";
import { BuildingsIcon, EnvelopeSimpleIcon, PhoneIcon, UserCircleIcon } from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/motion/Reveal";
import SectionHead, { Accent, accented } from "@/components/ui/SectionHead";
import PageHero from "@/components/sections/PageHero";
import BranchGrid from "@/components/sections/BranchGrid";
import ContactForm from "@/components/sections/ContactForm";
import { getSite } from "@/data/site";
import { localize, t, type Lang } from "@/i18n";
import { fmtPhone, telHref } from "@/lib/utils";

const COPY = {
  crumb: t("Branches & Contact", "शाखा व संपर्क"),
  hero: [t("We’re right here,", "आम्ही आहोत,"), t("whenever you need us.", "तुमच्या गरजेच्या वेळी.")],
  heroLead: t(
    "Six computerised branches across Mumbai and Vasai. Call ahead, walk in, or send us a message.",
    "मुंबई व वसईत सहा संगणकीकृत शाखा. फोन करा, प्रत्यक्ष भेटा किंवा संदेश पाठवा."
  ),
  branches: {
    eyebrow: t("Our branches", "आमच्या शाखा"),
    title: [t("Find a branch ", "तुमच्या "), t("near you.", "जवळची शाखा.")],
    lead: t("Tap a number to call, or open directions in Google Maps.", "फोन करण्यासाठी नंबरवर टॅप करा किंवा गूगल मॅप्समध्ये मार्ग पहा."),
  },
  contact: {
    eyebrow: t("Get in touch", "संपर्क साधा"),
    title: [t("Talk to ", "आपुलकीच्या "), t("real people.", "माणसांशी बोला.")],
    lead: t(
      "Questions about a scheme, a loan or your account? Our team at the Head Office in Kurar will be glad to help.",
      "योजना, कर्ज किंवा खात्याबद्दल प्रश्न आहेत? कुरार येथील मुख्य कार्यालयातील आमची टीम आनंदाने मदत करेल."
    ),
    headOffice: t("Head Office", "मुख्य कार्यालय"),
    landline: t("Office landline", "कार्यालय फोन"),
    chief: t("Chief Manager", "मुख्य व्यवस्थापक"),
    email: t("Email", "ईमेल"),
    registered: t("Registered office", "नोंदणीकृत कार्यालय"),
  },
};

type Line = { icon: Icon; label: string; value: string; href?: string };

export default function ContactView({ lang }: { lang: Lang }) {
  const c = localize(COPY, lang);
  const site = getSite(lang);
  const main = site.branches[0].phones[0];
  const lines: Line[] = [
    { icon: PhoneIcon, label: c.contact.headOffice, value: fmtPhone(main), href: telHref(main) },
    { icon: PhoneIcon, label: c.contact.landline, value: fmtPhone(site.phone), href: telHref(site.phone) },
    {
      icon: UserCircleIcon,
      label: `${c.contact.chief} · ${site.chiefManager.name.replace(/^(Shri|श्री\.) /, "")}`,
      value: fmtPhone(site.chiefManager.phone),
      href: telHref(site.chiefManager.phone),
    },
    { icon: EnvelopeSimpleIcon, label: c.contact.email, value: site.email, href: `mailto:${site.email}` },
    { icon: BuildingsIcon, label: c.contact.registered, value: site.headOffice },
  ];

  return (
    <>
      <PageHero
        lang={lang}
        crumb={c.crumb}
        image="/img/photos/mumbai-night.webp"
        imagePosition="50% 65%"
        lines={[c.hero[0], <Accent key="l2" gold>{c.hero[1]}</Accent>]}
        lead={c.heroLead}
      />

      <section className="section-y" aria-labelledby="branches-title">
        <div className="container-x">
          <SectionHead id="branches-title" eyebrow={c.branches.eyebrow} title={accented(c.branches.title)} lead={c.branches.lead} />
          <BranchGrid lang={lang} />
        </div>
      </section>

      <section id="enquiry" className="section-y scroll-mt-24 bg-paper" aria-labelledby="contact-title">
        <div className="container-x grid items-start gap-[clamp(32px,5vw,72px)] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-6">
            <Reveal>
              <span className="eyebrow">{c.contact.eyebrow}</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="contact-title" className="heading text-ink">
                {accented(c.contact.title)}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead">{c.contact.lead}</p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-2 grid border-t border-line">
                {lines.map(({ icon: IconCmp, label, value, href }) => {
                  const inner = (
                    <>
                      <span className="grid size-12 place-items-center rounded-full bg-cream text-crimson shadow-[inset_0_0_0_1px_var(--color-line)] transition-colors group-hover:bg-crimson group-hover:text-white">
                        <IconCmp size={20} weight="duotone" />
                      </span>
                      <span>
                        <small className="block text-[12.5px] font-bold uppercase tracking-[0.08em] text-muted">{label}</small>
                        <b className="tnum break-words text-[16.5px] text-ink">{value}</b>
                      </span>
                    </>
                  );
                  const cls = "group grid grid-cols-[48px_1fr] items-center gap-4 border-b border-line py-5";
                  return href ? (
                    <a key={label} href={href} className={cls}>
                      {inner}
                    </a>
                  ) : (
                    <div key={label} className={cls}>
                      {inner}
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
