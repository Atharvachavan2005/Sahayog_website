import { Reveal } from "@/components/motion/Reveal";
import { localize, t, type Lang } from "@/i18n";
import { pad2 } from "@/lib/utils";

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
  const reasons = localize(REASONS, lang);
  return (
    <div className="grid border-t border-line-dark md:grid-cols-2 md:gap-x-16 xl:grid-cols-3">
      {reasons.map((r, i) => (
        <Reveal
          key={r.title}
          delay={(i % 3) * 0.06}
          className="grid grid-cols-[56px_1fr] gap-x-[18px] gap-y-2 border-b border-line-dark pb-9 pt-[34px]"
        >
          <span className="font-serif text-[34px] italic leading-none text-gold">{pad2(i + 1)}</span>
          <h3 className="text-[1.2rem] font-bold leading-[1.3] tracking-[-0.015em] text-white">{r.title}</h3>
          <p className="col-start-2 text-[15.5px] text-on-dark-muted">{r.text}</p>
        </Reveal>
      ))}
    </div>
  );
}
