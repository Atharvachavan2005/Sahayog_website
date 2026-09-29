import Image from "next/image";
import { Parallax, Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Buttons";
import { accented } from "@/components/ui/SectionHead";
import { localize, lp, t, type Lang } from "@/i18n";

const COPY = {
  eyebrow: t("For senior citizens", "ज्येष्ठ नागरिकांसाठी"),
  title: [t("Higher returns for those who ", "आयुष्यभर शहर घडवणाऱ्यांसाठी "), t("built", "अधिक"), t(" our city.", " परतावा.")],
  lead: t(
    "Senior citizens earn up to 1% more on Recurring Deposits, and enjoy better rates on our Pension Yojana, Special and Vikas deposits.",
    "ज्येष्ठ नागरिकांना आवर्ती ठेवीवर 1% पर्यंत जास्त व्याज, तसेच पेन्शन योजना, स्पेशल व विकास ठेवींवर अधिक दर मिळतो."
  ),
  scheme: t("Scheme", "योजना"),
  general: t("General", "सर्वसामान्य"),
  senior: t("Senior", "ज्येष्ठ"),
  cta: t("View all rates", "सर्व दर पहा"),
  alt: t("An elderly couple with their grandchild", "नातवासोबत ज्येष्ठ दांपत्य"),
  rows: [
    [t("Recurring Deposit · 24–35 months", "आवर्ती ठेव · 24–35 महिने"), "9.00%", "10.00%"],
    [t("Pension Yojana · 24 months", "पेन्शन योजना · 24 महिने"), "9.50%", "10.00%"],
    [t("Special Deposit · 21–36 months", "स्पेशल ठेव · 21–36 महिने"), "9.05%", "9.55%"],
    [t("Vikas Deposit · 24 months", "विकास ठेव · 24 महिने"), "9.00%", "9.15%"],
  ],
};

export default function SeniorBand({ lang }: { lang: Lang }) {
  const c = localize(COPY, lang);
  return (
    <Reveal className="card grid overflow-hidden rounded-[var(--radius-panel)] lg:grid-cols-[0.9fr_1.1fr]">
      <Parallax speed={0.06} className="relative min-h-[380px] overflow-hidden">
        <Image
          src="/img/photos/senior-citizens.webp"
          alt={c.alt}
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="scale-[1.14] object-cover object-[50%_30%]"
        />
      </Parallax>
      <div className="grid content-center gap-6 p-[clamp(32px,5vw,64px)]">
        <span className="eyebrow">{c.eyebrow}</span>
        <h2 className="heading text-[clamp(2rem,3.6vw,3rem)] text-ink">{accented(c.title)}</h2>
        <p className="lead">{c.lead}</p>
        <div className="tnum overflow-hidden rounded-[var(--radius-card)] shadow-[inset_0_0_0_1px_var(--color-line)]">
          <div className="grid grid-cols-[1.4fr_0.8fr_0.8fr] bg-cream px-5 py-3.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-muted">
            <span>{c.scheme}</span>
            <span className="text-right">{c.general}</span>
            <span className="text-right">{c.senior}</span>
          </div>
          {c.rows.map(([name, g, s]) => (
            <div key={name} className="grid grid-cols-[1.4fr_0.8fr_0.8fr] items-center border-t border-line px-5 py-3.5 text-[15px]">
              <span>{name}</span>
              <span className="text-right font-semibold text-muted">{g}</span>
              <span className="text-right text-[17px] font-extrabold text-crimson">{s}</span>
            </div>
          ))}
        </div>
        <div>
          <ButtonLink href={lp(lang, "/deposits/")} arrow>
            {c.cta}
          </ButtonLink>
        </div>
      </div>
    </Reveal>
  );
}
