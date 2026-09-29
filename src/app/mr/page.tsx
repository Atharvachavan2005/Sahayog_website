import type { Metadata } from "next";
import HomeView from "@/views/HomeView";

export const metadata: Metadata = {
  title: { absolute: "सहयोग को-ऑपरेटिव्ह क्रेडिट सोसायटी लि., मुंबई" },
  description: "1985 पासून 31,000 हून अधिक सभासदांच्या सेवेत. 10.50% पर्यंत ठेव व्याजदर, सोने तारण, गृह व व्यवसाय कर्ज — मुंबई व वसईतील सहा शाखा.",
  alternates: { languages: { en: "/", mr: "/mr/" } },
};

export default function Page() {
  return <HomeView lang="mr" />;
}
