import Link from "next/link";
import {
  BankIcon,
  CalculatorIcon,
  CalendarCheckIcon,
  CaretRightIcon,
  CoinsIcon,
  DoorOpenIcon,
  HandCoinsIcon,
  HouseLineIcon,
  IdentificationCardIcon,
  MapPinIcon,
  PiggyBankIcon,
  QuestionIcon,
  ReceiptIcon,
  StorefrontIcon,
  TaxiIcon,
  VaultIcon,
} from "@phosphor-icons/react/ssr";
import { lp, t, type Lang } from "@/i18n";
import { cn } from "@/lib/utils";

/* Grouped like the boards at a branch counter: save, borrow, help. */
const GROUPS = [
  {
    id: "save",
    icon: HandCoinsIcon,
    border: "border-t-indigo",
    color: "text-indigo",
    title: t("Save money", "बचत करा"),
    items: [
      { href: "/deposits/#special", icon: VaultIcon, label: t("Fixed Deposit", "मुदत ठेव") },
      { href: "/deposits/#pension", icon: CalendarCheckIcon, label: t("Monthly Interest Income", "दरमहा व्याज उत्पन्न") },
      { href: "/deposits/#rd", icon: PiggyBankIcon, label: t("Recurring Deposit (RD)", "आवर्ती ठेव (RD)") },
      { href: "/deposits/#doorstep", icon: DoorOpenIcon, label: t("Daily Savings at Home / Shop", "घरी / दुकानात दैनंदिन ठेव") },
    ],
  },
  {
    id: "loan",
    icon: BankIcon,
    border: "border-t-crimson",
    color: "text-crimson",
    title: t("Take a loan", "कर्ज घ्या"),
    items: [
      { href: "/loans/#gold", icon: CoinsIcon, label: t("Gold Loan", "सोने तारण कर्ज") },
      { href: "/loans/#vehicle", icon: TaxiIcon, label: t("Rickshaw / Vehicle Loan", "रिक्षा / वाहन कर्ज") },
      { href: "/loans/#home", icon: HouseLineIcon, label: t("Home Loan", "गृह कर्ज") },
      { href: "/loans/#business", icon: StorefrontIcon, label: t("Business / Shop Loan", "व्यवसाय / दुकान कर्ज") },
    ],
  },
  {
    id: "help",
    icon: QuestionIcon,
    border: "border-t-saffron",
    color: "text-[#b85f00]",
    title: t("Help & information", "मदत व माहिती"),
    items: [
      { href: "/deposits/#calculator", icon: CalculatorIcon, label: t("Deposit Interest Calculator", "ठेव व्याज कॅल्क्युलेटर") },
      { href: "/loans/#emi", icon: ReceiptIcon, label: t("Loan EMI Calculator", "कर्ज हप्ता कॅल्क्युलेटर") },
      { href: "/deposits/#open", icon: IdentificationCardIcon, label: t("How to Open an Account", "खाते कसे उघडावे") },
      { href: "/contact/", icon: MapPinIcon, label: t("Branch Address & Phone", "शाखांचा पत्ता व फोन") },
    ],
  },
];

const TITLE = t("What would you like to do?", "आपल्याला काय करायचे आहे?");

export default function QuickLinks({ lang }: { lang: Lang }) {
  return (
    <section className="section-y-sm pt-[clamp(48px,6vw,72px)]" aria-labelledby="quick-title">
      <div className="container-x">
        <h2 id="quick-title" className="mb-6 text-[clamp(1.6rem,2.8vw,2.1rem)] font-extrabold text-ink">
          {TITLE[lang]}
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {GROUPS.map(({ id, icon: GroupIcon, border, color, title, items }) => (
            <nav
              key={id}
              aria-labelledby={`quick-${id}`}
              className={cn("overflow-hidden rounded-[var(--radius-card)] border border-t-[5px] border-line bg-white", border)}
            >
              <h3 id={`quick-${id}`} className="flex items-center gap-3 px-5 pb-3 pt-4 text-[21px] font-extrabold">
                <GroupIcon size={30} weight="fill" className={color} />
                <span className="text-ink">{title[lang]}</span>
              </h3>
              <ul>
                {items.map(({ href, icon: ItemIcon, label }) => (
                  <li key={href} className="border-t border-line">
                    <Link
                      href={lp(lang, href)}
                      className="group flex min-h-[60px] items-center gap-3.5 px-5 py-3 text-[18px] font-semibold leading-snug text-ink transition-colors hover:bg-cream"
                    >
                      <ItemIcon size={26} weight="duotone" className={cn("shrink-0", color)} />
                      <span className="flex-1 group-hover:underline">{label[lang]}</span>
                      <CaretRightIcon size={20} weight="bold" className="shrink-0 text-muted" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
    </section>
  );
}
