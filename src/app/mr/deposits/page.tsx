import type { Metadata } from "next";
import DepositsView from "@/views/DepositsView";

export const metadata: Metadata = {
  title: { absolute: "ठेव योजना व व्याजदर — सहयोग को-ऑप. क्रेडिट सोसायटी, मुंबई" },
  description: "सहयोगचे सध्याचे ठेव व्याजदर: विशेष ठेव 10.50% पर्यंत, पेन्शन योजना 10.00% पर्यंत, ज्येष्ठ नागरिकांसाठी आवर्ती ठेव 10.00% पर्यंत आणि 90 महिन्यांत दामदुप्पट.",
  alternates: { languages: { en: "/deposits/", mr: "/mr/deposits/" } },
};

export default function Page() {
  return <DepositsView lang="mr" />;
}
