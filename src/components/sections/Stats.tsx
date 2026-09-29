import { Counter, Reveal } from "@/components/motion/Reveal";
import { getSite } from "@/data/site";
import { localize, t, type Lang } from "@/i18n";

const LABELS = {
  years: t("Years of serving members", "वर्षे सभासदांच्या सेवेत"),
  members: t("Members who own the society", "संस्थेचे सभासद"),
  deposits: t("Deposits held in trust", "विश्वासाने ठेवलेल्या ठेवी"),
  business: t("Total business crossed", "एकूण व्यवसायाचा टप्पा"),
  branches: t("Computerised branches", "संगणकीकृत शाखा"),
  audit: t("Statutory audit class, 2025–26", "वैधानिक लेखापरीक्षण वर्ग, 2025–26"),
  cr: t("Cr", "कोटी"),
  crPlus: t("Cr+", "कोटी+"),
  auditValue: t("‘A’", "‘अ’"),
};

function Unit({ children }: { children: React.ReactNode }) {
  return <small className="ml-0.5 text-[0.5em] font-semibold tracking-[-0.01em] text-crimson">{children}</small>;
}
function Pre({ children }: { children: React.ReactNode }) {
  return <span className="mr-0.5 text-[0.6em] font-semibold text-muted">{children}</span>;
}

export default function Stats({ lang }: { lang: Lang }) {
  const s = getSite(lang).stats;
  const l = localize(LABELS, lang);
  const stats = [
    { value: <Counter to={s.years} />, label: l.years },
    { value: <><Counter to={31000} /><Unit>+</Unit></>, label: l.members },
    { value: <><Pre>₹</Pre><Counter to={s.deposits} decimals={2} /><Unit>{l.cr}</Unit></>, label: l.deposits },
    { value: <><Pre>₹</Pre><Counter to={s.totalBusiness} /><Unit>{l.crPlus}</Unit></>, label: l.business },
    { value: <Counter to={s.branches} />, label: l.branches },
    { value: l.auditValue, label: l.audit },
  ];

  return (
    <div className="grid grid-cols-2 border-t border-line lg:grid-cols-6 lg:border-t-0">
      {stats.map((st, i) => (
        <Reveal
          key={st.label}
          delay={i * 0.06}
          className="grid content-start gap-2.5 border-line max-lg:border-b max-lg:py-8 max-lg:odd:pr-4 max-lg:even:border-l max-lg:even:pl-5 lg:border-l lg:px-6 lg:py-2 lg:first:border-l-0 lg:first:pl-0"
        >
          <span className="whitespace-nowrap text-[clamp(2.3rem,4.4vw,3.6rem)] font-bold leading-none tracking-[-0.04em] text-ink lg:text-[clamp(2rem,3.2vw,3rem)]">
            {st.value}
          </span>
          <span className="max-w-[22ch] text-[14.5px] leading-[1.45] text-muted">{st.label}</span>
        </Reveal>
      ))}
    </div>
  );
}
