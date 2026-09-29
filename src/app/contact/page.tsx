import type { Metadata } from "next";
import ContactView from "@/views/ContactView";

export const metadata: Metadata = {
  title: "Branches & Contact",
  description: "Visit Sahayog Co-operative Credit Society at Kurar (Head Office), Charkop, Malwani, Goregaon, Mulund or Vasai. Phone numbers, addresses and directions.",
  alternates: { languages: { en: "/contact/", mr: "/mr/contact/" } },
};

export default function Page() {
  return <ContactView lang="en" />;
}
