import { getSite } from "@/data/site";
import { localize, t, type Lang } from "@/i18n";
import { inr } from "@/lib/utils";

const LABELS = {
  years: t("Years of service", "वर्षे सेवेत"),
  members: t("Members", "सभासद"),
  deposits: t("Deposits", "ठेवी"),
  business: t("Total business", "एकूण व्यवसाय"),
  branches: t("Branches", "शाखा"),
  audit: t("Audit class 2025–26", "लेखापरीक्षण वर्ग 2025–26"),
  cr: t("Cr", "कोटी"),
  crPlus: t("Cr+", "कोटी+"),
  auditValue: t("‘A’", "‘अ’"),
};

export default function Stats({ lang }: { lang: Lang }) {
  const s = getSite(lang).stats;
  const l = localize(LABELS, lang);
  const stats = [
    { value: String(s.years), label: l.years },
    { value: "31,000+", label: l.members },
    { value: `₹${inr(s.deposits, 2)} ${l.cr}`, label: l.deposits },
    { value: `₹${inr(s.totalBusiness)} ${l.crPlus}`, label: l.business },
    { value: String(s.branches), label: l.branches },
    { value: l.auditValue, label: l.audit },
  ];

  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] bg-white/20 md:grid-cols-3 lg:grid-cols-6">
      {stats.map((st) => (
        <div key={st.label} className="flex flex-col-reverse justify-end gap-1 bg-indigo px-5 py-6 text-center">
          <dt className="text-[15px] text-on-dark-muted">{st.label}</dt>
          <dd className="tnum whitespace-nowrap text-[clamp(1.6rem,2.6vw,2.1rem)] font-extrabold leading-tight text-white">
            {st.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
