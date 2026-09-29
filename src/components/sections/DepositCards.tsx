import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { getSite, type DepositScheme } from "@/data/site";
import { lp, type Lang } from "@/i18n";
import { getUi } from "@/i18n/ui";
import { cn, pad2 } from "@/lib/utils";

function headline(d: DepositScheme, lang: Lang) {
  const ui = getUi(lang);
  if (d.id === "damduppat") return { num: "2×", unit: "", cap: ui.in90 };
  if (d.id === "cash") return { num: "₹10,063", unit: "", cap: ui.on7900, small: true };
  return { num: d.best!.toFixed(2), unit: "%", cap: ui.upToPa };
}

export default function DepositCards({ lang, ids }: { lang: Lang; ids?: string[] }) {
  const deposits = getSite(lang).deposits;
  const list = ids ? ids.map((id) => deposits.find((d) => d.id === id)!) : deposits;

  return (
    <div className="grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
      {list.map((d, i) => {
        const h = headline(d, lang);
        const feature = i === 0;
        return (
          <Reveal key={d.id} delay={(i % 3) * 0.08} className="h-full">
            <Link
              href={lp(lang, `/deposits/#${d.id}`)}
              className={cn(
                "group relative isolate flex h-full flex-col gap-[18px] overflow-hidden rounded-[var(--radius-card)] px-7 pb-[26px] pt-[30px]",
                "card-lift after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:origin-left after:scale-x-0 after:bg-gradient-to-r after:from-crimson after:to-saffron after:transition-transform after:duration-700 after:ease-[var(--ease-out-expo)] hover:after:scale-x-100",
                feature ? "rings bg-ink text-on-dark" : "card"
              )}
            >
              <div className="flex items-start justify-between gap-3.5">
                <span className={cn("kicker", feature ? "text-gold" : "text-crimson")}>{d.tag}</span>
                <span className={cn("tnum text-[13px] font-bold opacity-60", feature ? "text-on-dark-muted" : "text-muted")}>
                  {pad2(i + 1)}
                </span>
              </div>
              <div>
                <h3 className={cn("text-[1.32rem] font-bold leading-[1.2] tracking-[-0.02em]", feature ? "text-white" : "text-ink")}>
                  {d.name}
                </h3>
                <p className={cn("mt-2 text-[15px] leading-[1.55]", feature ? "text-on-dark-muted" : "text-muted")}>{d.summary}</p>
              </div>
              <div
                className={cn(
                  "mt-auto flex items-end justify-between gap-3 border-t border-dashed pt-5",
                  feature ? "border-line-dark" : "border-line-strong"
                )}
              >
                <span
                  className={cn(
                    "tnum font-bold leading-none tracking-[-0.04em]",
                    h.small ? "text-[2rem]" : "text-[2.6rem]",
                    feature ? "text-white" : "text-ink"
                  )}
                >
                  {h.num}
                  {h.unit && (
                    <small className={cn("ml-0.5 text-[0.42em] tracking-normal", feature ? "text-gold" : "text-crimson")}>
                      {h.unit}
                    </small>
                  )}
                </span>
                <span className={cn("text-right text-[12.5px] font-semibold leading-[1.35]", feature ? "text-on-dark-muted" : "text-muted")}>
                  {h.cap}
                </span>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
