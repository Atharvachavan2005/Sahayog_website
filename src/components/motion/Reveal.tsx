import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Fades its children in as they scroll into view (CSS only, see `.reveal` in globals.css). */
export function Reveal({ className, ...rest }: ComponentProps<"div">) {
  return <div className={cn("reveal", className)} {...rest} />;
}
