import type { Metadata } from "next";
import AboutView from "@/views/AboutView";

export const metadata: Metadata = {
  title: { absolute: "आमच्याविषयी — सहयोग को-ऑप. क्रेडिट सोसायटी, मुंबई" },
  description: "श्री. श्रीपाद विनायक लोटलीकर यांनी 1985 मध्ये स्थापन केलेली सहयोग पतसंस्था. संचालक मंडळ, अधिकारी आणि 2025–26 ची आर्थिक माहिती.",
  alternates: { languages: { en: "/about/", mr: "/mr/about/" } },
};

export default function Page() {
  return <AboutView lang="mr" />;
}
