import type { Metadata } from "next";
import LoansView from "@/views/LoansView";

export const metadata: Metadata = {
  title: { absolute: "कर्ज योजना — सोने तारण, गृह, व्यवसाय, वाहन व महिला बचत गट कर्ज — सहयोग को-ऑप. क्रेडिट सोसायटी, मुंबई" },
  description: "सहयोगमध्ये दरमहा 1.08% दराने सोने तारण कर्ज, तसेच गृह, व्यवसाय, वाहन, मालमत्ता तारण, वैयक्तिक व महिला बचत गट कर्ज.",
  alternates: { languages: { en: "/loans/", mr: "/mr/loans/" } },
};

export default function Page() {
  return <LoansView lang="mr" />;
}
