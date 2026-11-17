import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Extra content under the lead, e.g. a link. */
  aside?: ReactNode;
  align?: "split" | "center";
  dark?: boolean;
  id?: string;
  className?: string;
};

export default function SectionHead({ eyebrow, title, lead, aside, align = "split", dark, id, className }: Props) {
  const center = align === "center";
  return (
    <Reveal
      className={cn(
        "mb-[clamp(32px,4vw,52px)] grid gap-3",
        center ? "justify-items-center text-center" : "lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-x-14",
        className
      )}
    >
      <div className={cn("grid gap-2", center && "justify-items-center")}>
        <span className={cn("eyebrow", dark && "eyebrow-light")}>{eyebrow}</span>
        <h2 id={id} className={cn("heading", dark ? "text-white" : "text-ink")}>
          {title}
        </h2>
      </div>
      {(lead || aside) && (
        <div className={cn("grid gap-3", center && "justify-items-center")}>
          {lead && <p className={cn("lead", center && "mx-auto", dark && "lead-light")}>{lead}</p>}
          {aside}
        </div>
      )}
    </Reveal>
  );
}

/** One highlighted phrase inside a heading. `light` is for dark backgrounds. */
export function Accent({ children, light }: { children: ReactNode; light?: boolean }) {
  return <span className={light ? "accent-light" : "accent"}>{children}</span>;
}

/** Builds a headline with one highlighted phrase: [before, accent, after]. */
export function accented(parts: readonly string[], light = false) {
  const [before, accent, after = ""] = parts;
  return (
    <>
      {before}
      <Accent light={light}>{accent}</Accent>
      {after}
    </>
  );
}
