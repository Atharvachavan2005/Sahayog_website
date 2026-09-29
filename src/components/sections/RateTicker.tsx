import { localize, t, type Lang } from "@/i18n";

const ITEMS = [
  [t("Sahayog Vishesh Thev", "सहयोग विशेष ठेव"), t("up to 10.50%", "10.50% पर्यंत")],
  [t("Senior Citizen R.D.", "ज्येष्ठ नागरिक आवर्ती ठेव"), t("10.00%", "10.00%")],
  [t("Sahayog Pension Yojana", "सहयोग पेन्शन योजना"), t("up to 10.00%", "10.00% पर्यंत")],
  [t("Special Deposit", "स्पेशल ठेव"), t("up to 9.55%", "9.55% पर्यंत")],
  [t("Damduppat", "दामदुप्पट"), t("Double in 90 months", "90 महिन्यांत दुप्पट")],
  [t("Prerna Deposit · 250 days", "प्रेरणा ठेव · 250 दिवस"), t("8.30%", "8.30%")],
  [t("Gold Loan", "सोने तारण कर्ज"), t("1.08% per month", "दरमहा 1.08%")],
  [t("Audit Class", "लेखापरीक्षण वर्ग"), t("‘A’", "‘अ’")],
];

function Group({ items, hidden }: { items: string[][]; hidden?: boolean }) {
  return (
    <div className="flex shrink-0" aria-hidden={hidden || undefined}>
      {items.map(([label, value]) => (
        <span
          key={label}
          className="flex items-center gap-3 whitespace-nowrap px-[30px] py-[17px] text-[14.5px] font-semibold after:ml-[30px] after:size-1.5 after:rounded-full after:bg-white/50"
        >
          {label} <b className="tnum font-extrabold">{value}</b>
        </span>
      ))}
    </div>
  );
}

/** Scrolling strip of headline rates. Pauses on hover. */
export default function RateTicker({ lang }: { lang: Lang }) {
  const items = localize(ITEMS, lang);
  return (
    <div className="group overflow-hidden bg-crimson text-white" aria-label={lang === "mr" ? "सध्याचे दर" : "Current highlights"}>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        <Group items={items} />
        <Group items={items} hidden />
      </div>
    </div>
  );
}
