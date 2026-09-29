import type { Metadata } from "next";
import DepositsView from "@/views/DepositsView";

export const metadata: Metadata = {
  title: "Deposit Schemes & Interest Rates",
  description: "Current deposit rates at Sahayog: Vishesh Thev up to 10.50% p.a., Pension Yojana up to 10.00%, Recurring Deposit up to 10.00% for senior citizens, and Damduppat that doubles in 90 months.",
  alternates: { languages: { en: "/deposits/", mr: "/mr/deposits/" } },
};

export default function Page() {
  return <DepositsView lang="en" />;
}
