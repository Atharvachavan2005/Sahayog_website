import type { Metadata } from "next";
import HomeView from "@/views/HomeView";

export const metadata: Metadata = {
  description: "Sahayog Co-operative Credit Society Ltd., Mumbai — serving 31,000+ members since 1985. Deposit rates up to 10.50% p.a., gold loans, home and business loans across six branches.",
  alternates: { languages: { en: "/", mr: "/mr/" } },
};

export default function Page() {
  return <HomeView lang="en" />;
}
