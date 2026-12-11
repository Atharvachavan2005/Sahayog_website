import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Branch } from "@/data/site";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const inr = (n: number, digits = 0) =>
  Number(n).toLocaleString("en-IN", { minimumFractionDigits: digits, maximumFractionDigits: digits });

export const rupees = (n: number) => "₹" + inr(Math.round(n));

/** 9876543210 → "98765 43210" */
export const fmtPhone = (p: string) => p.replace(/(\d{5})(\d{5})/, "$1 $2");

export const telHref = (p: string) => `tel:+91${p}`;

// Address only, never the name: other "Sahayog" societies on Maps would hijack a name search.
export const branchMapUrl = (b: Branch) =>
  b.map ?? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(b.address);

export const pad2 = (n: number) => String(n).padStart(2, "0");
