import {
  DeviceMobileIcon,
  DoorOpenIcon,
  HandCoinsIcon,
  SealCheckIcon,
  ShieldCheckIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/motion/Reveal";
import { t, type Lang } from "@/i18n";

const ICONS = [SealCheckIcon, ShieldCheckIcon, DeviceMobileIcon, HandCoinsIcon, DoorOpenIcon, UsersThreeIcon];

const REASONS = [
  {
    title: t("Audit class ‘A’", "लेखापरीक्षण वर्ग ‘अ’"),
    text: t(
      "Our accounts are audited by M/s Tushar Karalkar & Co., Chartered Accountants, and the society holds audit class ‘A’ for 2025–26.",
      "मे. तुषार करळकर अँड कंपनी, चार्टर्ड अकाउंटंट यांनी आमचे लेखापरीक्षण केले असून 2025–26 साठी संस्थेस ‘अ’ वर्ग मिळाला आहे."
    ),
  },
  {
    title: t("Deposits kept safe", "ठेवी सुरक्षित"),
    text: t(
      "₹14.83 crore of members’ deposits is held as liquidity with reputed banks, so your money is available when you need it.",
      "सभासदांच्या ठेवींच्या सुरक्षिततेसाठी ₹14.83 कोटी रक्कम तरलतेपोटी नामांकित बँकांमध्ये गुंतवली आहे."
    ),
  },
  {
    title: t("Core banking & SMS alerts", "कोअर बँकिंग व एसएमएस सुविधा"),
    text: t(
      "All six branches run on a core banking system, and you receive an SMS for your transactions.",
      "सर्व सहा शाखा कोअर बँकिंग प्रणालीवर कार्यरत असून प्रत्येक व्यवहाराचा एसएमएस मोबाईलवर मिळतो."
    ),
  },
  {
    title: t("Fair rates, protected", "ठेवीदारांचे हित जपले"),
    text: t(
      "While many institutions cut deposit rates sharply, Sahayog chose to keep its depositors’ interests first.",
      "इतर संस्थांनी ठेवींवरील व्याजदर मोठ्या प्रमाणात कमी केले, परंतु सहयोगने ठेवीदारांचे हित जोपासले."
    ),
  },
  {
    title: t("Service at your doorstep", "घरपोच सेवा"),
    text: t(
      "Our daily deposit agents collect savings at your home or shop, so saving becomes a habit.",
      "आमचे दैनंदिन ठेव प्रतिनिधी तुमच्या घरी किंवा दुकानात येऊन बचत जमा करतात."
    ),
  },
  {
    title: t("Empowering women", "महिला सक्षमीकरण"),
    text: t(
      "Joint-liability loans for women’s savings groups, active across Mumbai and Thane district.",
      "मुंबई व ठाणे जिल्ह्यात महिला बचत गटांसाठी संयुक्त दायित्व कर्ज योजना."
    ),
  },
];

export default function WhyUs({ lang }: { lang: Lang }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {REASONS.map((r, i) => {
        const IconCmp = ICONS[i];
        return (
          <Reveal key={r.title.en} className="card flex gap-4 p-6">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-tint text-indigo">
              <IconCmp size={30} weight="duotone" />
            </span>
            <div className="grid gap-1.5">
              <h3 className="text-[1.2rem] font-extrabold leading-snug text-ink">{r.title[lang]}</h3>
              <p className="text-[16.5px] text-muted">{r.text[lang]}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
