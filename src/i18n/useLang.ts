"use client";

import { usePathname } from "next/navigation";
import { langOf, type Lang } from "./index";

/** Current language, read from the URL (/mr/… is Marathi). */
export function useLang(): Lang {
  return langOf(usePathname() ?? "/");
}
