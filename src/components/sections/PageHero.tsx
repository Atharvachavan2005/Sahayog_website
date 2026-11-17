import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CaretRightIcon } from "@phosphor-icons/react/ssr";
import { lp, type Lang } from "@/i18n";
import { getUi } from "@/i18n/ui";

type Props = {
  lang: Lang;
  crumb: string;
  title: ReactNode;
  lead: string;
  image: string;
  imagePosition?: string;
};

/** Page banner: breadcrumb, title and summary, with a supporting photo on wide screens. */
export default function PageHero({ lang, crumb, title, lead, image, imagePosition = "50% 50%" }: Props) {
  return (
    <section className="border-b border-line bg-cream">
      <div className="container-x grid items-center gap-8 py-[clamp(32px,5vw,64px)] lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-[15px] text-muted">
            <Link href={lp(lang, "/")} className="font-semibold text-indigo hover:underline">
              {getUi(lang).breadcrumbHome}
            </Link>
            <CaretRightIcon size={14} weight="bold" />
            <span aria-current="page">{crumb}</span>
          </nav>
          <h1 className="display text-ink">{title}</h1>
          <p className="lead mt-4">{lead}</p>
        </div>
        <div className="relative hidden aspect-[4/3] overflow-hidden rounded-[var(--radius-panel)] bg-sand lg:block">
          <Image src={image} alt="" fill sizes="30vw" className="object-cover" style={{ objectPosition: imagePosition }} />
        </div>
      </div>
    </section>
  );
}
