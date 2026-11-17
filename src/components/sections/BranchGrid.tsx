import { MapPinIcon, NavigationArrowIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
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
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {branches.map((b, i) => (
        <Reveal key={b.id} className="h-full">
          <article id={b.id} className={cn("card flex h-full flex-col gap-3 p-6", b.main && "border-2 border-indigo")}>
            <div className="flex items-start gap-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-tint text-indigo">
                <MapPinIcon size={26} weight="fill" />
              </span>
              <div>
                <h3 className="text-[1.45rem] font-extrabold leading-tight text-ink">{b.name}</h3>
                <span className="text-[15px] font-semibold text-muted">
                  {b.area} · <span className={b.main ? "text-crimson" : undefined}>{b.label}</span>
                </span>
              </div>
            </div>
            <address className="text-[16.5px] not-italic leading-[1.6]">{b.address}</address>
            <div className="mt-auto grid gap-2 pt-2">
              {b.phones.map((p) => (
                <a key={p} href={telHref(p)} className="btn min-h-12 w-full text-[18px]">
                  <PhoneIcon size={20} weight="fill" />
                  <span className="tnum">{fmtPhone(p)}</span>
                </a>
              ))}
              <a
                href={branchMapUrl(enBranches[i])}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline min-h-12 w-full"
              >
                <NavigationArrowIcon size={20} weight="fill" />
                {directions}
              </a>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
