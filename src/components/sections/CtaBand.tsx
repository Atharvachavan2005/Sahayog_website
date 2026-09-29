import Image from "next/image";
import type { ReactNode } from "react";
import { Parallax, Reveal } from "@/components/motion/Reveal";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  lead: string;
  actions: ReactNode;
};

/** Full-bleed photo band used to close each page. */
export default function CtaBand({ eyebrow, title, lead, actions }: Props) {
  return (
    <section className="relative isolate overflow-hidden py-[clamp(96px,12vw,170px)] text-white">
      <Parallax speed={0.1} className="absolute inset-0 -z-20">
        <Image
          src="/img/photos/mumbai-night.webp"
          alt=""
          fill
          sizes="100vw"
          className="scale-125 object-cover object-[50%_60%]"
        />
      </Parallax>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(12_14_44/0.94)_0%,rgb(12_14_44/0.7)_60%,rgb(12_14_44/0.45)_100%)]"
      />
      <div className="container-x">
        <div className="grid max-w-[760px] gap-8">
          {eyebrow && (
            <Reveal>
              <span className="eyebrow eyebrow-light">{eyebrow}</span>
            </Reveal>
          )}
          <Reveal delay={0.05}>
            <h2 className="display text-[clamp(2.4rem,5.4vw,4.4rem)]">{title}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead text-white/78">{lead}</p>
          </Reveal>
          <Reveal delay={0.15} className="flex flex-wrap items-center gap-3.5">
            {actions}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
