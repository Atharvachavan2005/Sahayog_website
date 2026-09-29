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
  if (align === "center") {
    return (
      <div className={cn("mb-[clamp(44px,6vw,72px)] grid justify-items-center gap-5 text-center", className)}>
        <Reveal>
          <span className={cn("eyebrow", dark && "eyebrow-light")}>{eyebrow}</span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 id={id} className={cn("heading", dark ? "text-white" : "text-ink")}>
            {title}
          </h2>
        </Reveal>
        {lead && (
          <Reveal delay={0.1}>
            <p className={cn("lead mx-auto", dark && "lead-light")}>{lead}</p>
          </Reveal>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "mb-[clamp(44px,6vw,72px)] grid items-end gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-[60px]",
        className
      )}
    >
      <Reveal>
        <span className={cn("eyebrow", dark && "eyebrow-light")}>{eyebrow}</span>
        <h2 id={id} className={cn("heading mt-[18px]", dark ? "text-white" : "text-ink")}>
          {title}
        </h2>
      </Reveal>
      {(lead || aside) && (
        <Reveal delay={0.1} className="grid gap-4">
          {lead && <p className={cn("lead", dark && "lead-light")}>{lead}</p>}
          {aside}
        </Reveal>
      )}
    </div>
  );
}

/** Italic serif accent word inside headings. */
export function Accent({ children, gold }: { children: ReactNode; gold?: boolean }) {
  return <span className={cn("accent", gold && "text-gold")}>{children}</span>;
}

/** Builds a headline with one italic accent phrase: [before, accent, after]. */
export function accented(parts: readonly string[], gold = false) {
  const [before, accent, after = ""] = parts;
  return (
    <>
      {before}
      <Accent gold={gold}>{accent}</Accent>
      {after}
    </>
  );
}
