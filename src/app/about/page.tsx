import type { Metadata } from "next";
import AboutView from "@/views/AboutView";

export const metadata: Metadata = {
  title: "About Us",
  description: "Founded in 1985 by Shri Shripad Vinayak Lotlikar, Sahayog Co-operative Credit Society serves 31,000+ members in Mumbai. Meet our Board, management team and 2025–26 financial highlights.",
  alternates: { languages: { en: "/about/", mr: "/mr/about/" } },
};

export default function Page() {
  return <AboutView lang="en" />;
}
