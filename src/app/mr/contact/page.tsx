import type { Metadata } from "next";
import ContactView from "@/views/ContactView";

export const metadata: Metadata = {
  title: { absolute: "शाखा व संपर्क — सहयोग को-ऑप. क्रेडिट सोसायटी, मुंबई" },
  description: "कुरार (मुख्य कार्यालय), चारकोप, मालवणी, गोरेगाव, मुलुंड व वसई शाखांचे पत्ते, फोन नंबर आणि नकाशा.",
  alternates: { languages: { en: "/contact/", mr: "/mr/contact/" } },
};

export default function Page() {
  return <ContactView lang="mr" />;
}
