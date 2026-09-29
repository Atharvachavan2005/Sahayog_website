import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { cn } from "@/lib/utils";

type Variant = "primary" | "light" | "ghost" | "outline";

const variantClass: Record<Variant, string> = {
  primary: "",
  light: "btn-light",
  ghost: "btn-ghost",
  outline: "btn-outline",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
};

/** Pill button. Internal paths use next/link; tel:, mailto: and external URLs use <a>. */
export function ButtonLink({ href, children, variant = "primary", arrow, className }: Props) {
  const cls = cn("btn", variantClass[variant], className);
  const content = (
    <>
      {children}
      {arrow && <ArrowRightIcon size={18} weight="bold" />}
    </>
  );
  return href.startsWith("/") ? (
    <Link href={href} className={cls}>
      {content}
    </Link>
  ) : (
    <a href={href} className={cls}>
      {content}
    </a>
  );
}

export function ArrowLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("link-arrow w-fit text-ink", className)}>
      {children}
      <ArrowRightIcon size={16} weight="bold" />
    </Link>
  );
}
