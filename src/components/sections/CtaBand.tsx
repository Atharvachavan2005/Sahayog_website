import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  lead: string;
  actions: ReactNode;
};

/** Solid brand band used to close each page with a clear next step. */
export default function CtaBand({ eyebrow, title, lead, actions }: Props) {
  return (
    <section className="bg-indigo py-[clamp(48px,6vw,80px)] text-white">
      <div className="container-x grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="grid gap-3">
          {eyebrow && <span className="eyebrow eyebrow-light">{eyebrow}</span>}
          <h2 className="heading">{title}</h2>
          <p className="lead lead-light">{lead}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">{actions}</div>
      </div>
    </section>
  );
}
