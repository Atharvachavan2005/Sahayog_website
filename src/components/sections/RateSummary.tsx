import Image from "next/image";
import { ButtonLink } from "@/components/ui/Buttons";
import { getSite, type CalcPreset } from "@/data/site";
import { localize, lp, t, type Lang } from "@/i18n";
import { getUi } from "@/i18n/ui";
import { rupees } from "@/lib/utils";

const COPY = {
  scheme: t("Scheme", "योजना"),
  general: t("General", "सर्वसामान्य"),
  senior: t("Senior Citizen", "ज्येष्ठ नागरिक"),
  minimum: t("Minimum", "किमान"),
  doubles: t("Money doubles in 90 months", "90 महिन्यांत पैसे दुप्पट"),
  note: t("Rates are per year. Please confirm the current rate at your branch.", "दर वार्षिक आहेत. कृपया सध्याचा दर शाखेत निश्चित करा."),
  all: t("See all deposit rates", "सर्व ठेव व्याजदर पहा"),
  srTitle: t("Senior citizens earn more", "ज्येष्ठ नागरिकांना जास्त व्याज"),
  srText: t(
    "Up to 1% extra interest on Recurring Deposit, and higher rates on Pension Yojana, Special and Vikas deposits.",
    "आवर्ती ठेवीवर 1% पर्यंत जास्त व्याज, तसेच पेन्शन योजना, स्पेशल व विकास ठेवींवर अधिक दर."
  ),
  alt: t("An elderly couple with their grandchild", "नातवासोबत ज्येष्ठ दांपत्य"),
};

/** The best-paying period of each scheme, taken from the calculator presets. */
function bestPerScheme(presets: CalcPreset[]) {
  const best = new Map<string, CalcPreset>();
  for (const p of presets) {
    const name = p.label.split(" · ")[0];
    const cur = best.get(name);
    if (!cur || p.senior > cur.senior) best.set(name, p);
  }
  return [...best.entries()];
}

export default function RateSummary({ lang }: { lang: Lang }) {
  const c = localize(COPY, lang);
  const ui = getUi(lang).calc;
  const rows = bestPerScheme(getSite(lang).calcPresets);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <div className="grid content-start gap-4">
        <div className="card overflow-x-auto">
          <table className="tnum w-full border-collapse text-left">
            <thead>
              <tr className="bg-indigo text-white">
                <th scope="col" className="px-4 py-3.5 text-[16px] font-bold sm:px-6">{c.scheme}</th>
                <th scope="col" className="px-3 py-3.5 text-right text-[16px] font-bold sm:px-6">{c.general}</th>
                <th scope="col" className="px-4 py-3.5 text-right text-[16px] font-bold sm:px-6">{c.senior}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([name, p]) => (
                <tr key={name} className="border-t border-line even:bg-cream">
                  <th scope="row" className="px-4 py-4 font-normal sm:px-6">
                    <b className="block text-[17px] leading-snug text-ink">{name}</b>
                    <span className="text-[15px] text-muted">
                      {p.months} {ui.months}
                      {p.min ? ` · ${c.minimum} ${rupees(p.min)}` : ""}
                    </span>
                  </th>
                  {p.kind === "double" ? (
                    <td colSpan={2} className="px-4 py-4 text-right text-[17px] font-extrabold text-crimson sm:px-6">
                      {c.doubles}
                    </td>
                  ) : (
                    <>
                      <td className="px-3 py-4 text-right text-[19px] font-bold text-ink sm:px-6">{p.general.toFixed(2)}%</td>
                      <td className="px-4 py-4 text-right text-[19px] font-extrabold text-crimson sm:px-6">{p.senior.toFixed(2)}%</td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[15px] text-muted">{c.note}</p>
        <div>
          <ButtonLink href={lp(lang, "/deposits/")} arrow>
            {c.all}
          </ButtonLink>
        </div>
      </div>

      <aside className="card flex flex-col overflow-hidden">
        {/* Portrait photo: keep the frame tall so faces are never cropped. */}
        <div className="relative aspect-[4/3] bg-sand sm:aspect-[3/2] lg:aspect-auto lg:min-h-[300px] lg:flex-1">
          <Image
            src="/img/photos/senior-citizens.webp"
            alt={c.alt}
            fill
            sizes="(min-width: 1024px) 35vw, 100vw"
            className="object-cover object-[50%_6%]"
          />
        </div>
        <div className="grid gap-2 border-t-4 border-saffron p-6">
          <h3 className="text-[1.35rem] font-extrabold text-ink">{c.srTitle}</h3>
          <p className="text-muted">{c.srText}</p>
        </div>
      </aside>
    </div>
  );
}
