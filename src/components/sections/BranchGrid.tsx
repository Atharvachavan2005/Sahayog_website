import { ArrowSquareOutIcon, MapPinIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/motion/Reveal";
import { getSite } from "@/data/site";
import { getUi } from "@/i18n/ui";
import type { Lang } from "@/i18n";
import { branchMapUrl, cn, fmtPhone, telHref } from "@/lib/utils";

export default function BranchGrid({ lang }: { lang: Lang }) {
  const branches = getSite(lang).branches;
  // Directions always search the English address, which Google Maps resolves best.
  const enBranches = getSite("en").branches;
  const directions = getUi(lang).directions;

  return (
    <div className="grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
      {branches.map((b, i) => (
        <Reveal key={b.id} delay={(i % 3) * 0.08} className="h-full">
          <article id={b.id} className="card card-lift flex h-full scroll-mt-32 flex-col gap-4 px-7 pb-[26px] pt-[30px]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className={cn("kicker", b.main ? "text-crimson" : "text-muted")}>{b.label}</span>
                <h3 className="mt-1.5 text-[1.6rem] font-bold leading-[1.1] tracking-[-0.03em] text-ink">{b.name}</h3>
                <span className="text-[14px] font-semibold text-muted">{b.area}</span>
              </div>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cream text-crimson">
                <MapPinIcon size={20} weight="duotone" />
              </span>
            </div>
            <address className="text-[15px] not-italic leading-[1.6]">{b.address}</address>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-x-[18px] gap-y-2 border-t border-line pt-[18px]">
              <span className="grid gap-1">
                {b.phones.map((p) => (
                  <a
                    key={p}
                    href={telHref(p)}
                    className="tnum inline-flex items-center gap-2.5 text-[16px] font-extrabold tracking-[0.01em] text-ink transition-colors hover:text-crimson"
                  >
                    <PhoneIcon size={16} weight="bold" className="text-crimson" />
                    {fmtPhone(p)}
                  </a>
                ))}
              </span>
              <a
                href={branchMapUrl(enBranches[i])}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[14px] font-bold text-muted transition-colors hover:text-ink"
              >
                {directions} <ArrowSquareOutIcon size={15} />
              </a>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
