import type { Metadata } from "next";
import LoansView from "@/views/LoansView";

export const metadata: Metadata = {
  title: "Loans — Gold, Home, Business, Vehicle & Women’s SHG Loans",
  description: "Sahayog offers gold loans at 1.08% per month, plus home, business, vehicle, property mortgage, personal and women’s self-help group loans for members in Mumbai.",
  alternates: { languages: { en: "/loans/", mr: "/mr/loans/" } },
};

export default function Page() {
  return <LoansView lang="en" />;
}
