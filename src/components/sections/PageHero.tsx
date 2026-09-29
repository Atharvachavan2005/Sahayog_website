import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CaretRightIcon } from "@phosphor-icons/react/ssr";
import { FadeUp, Line } from "@/components/motion/Reveal";
import { lp, type Lang } from "@/i18n";
import { getUi } from "@/i18n/ui";

type Props = {
  lang: Lang;
  crumb: string;
  lines: ReactNode[];
  lead: string;
  image: string;
  imagePosition?: string;
};

export default function PageHero({ lang, crumb, lines, lead, image, imagePosition = "50% 50%" }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pb-[clamp(64px,8vw,110px)] pt-[calc(84px+clamp(70px,10vw,130px))] text-white">
      <div className="absolute inset-0 -z-20">
        <Image
          src={image}
          alt=""
          fill
          preload
          sizes="100vw"
          className="animate-kenburns object-cover"
          style={{ objectPosition: imagePosition }}
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(12_14_44/0.95)_0%,rgb(12_14_44/0.78)_50%,rgb(12_14_44/0.45)_100%)]"
      />
      <div className="container-x">
        <FadeUp>
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2.5 text-[13.5px] text-white/60">
            <Link href={lp(lang, "/")} className="hover:text-white">
              {getUi(lang).breadcrumbHome}
            </Link>
            <CaretRightIcon size={12} />
            <span aria-current="page">{crumb}</span>
          </nav>
        </FadeUp>
        <h1 className="display max-w-[16ch] text-[clamp(2.5rem,5.6vw,4.8rem)]">
          {lines.map((l, i) => (
            <Line key={i} delay={0.1 + i * 0.12}>
              {l}
            </Line>
          ))}
        </h1>
        <FadeUp delay={0.45}>
          <p className="lead mt-6 text-white/76">{lead}</p>
        </FadeUp>
      </div>
    </section>
  );
}
