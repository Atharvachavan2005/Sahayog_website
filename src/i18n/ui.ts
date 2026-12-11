/* Interface copy shared across pages: navigation, buttons, calculators, footer. */
import { localize, t, type Lang } from "./index";

const raw = {
  nav: {
    home: t("Home", "मुख्यपृष्ठ"),
    about: t("About Us", "आमच्याविषयी"),
    deposits: t("Deposits", "ठेव योजना"),
    loans: t("Loans", "कर्ज योजना"),
    contact: t("Branches & Contact", "शाखा व संपर्क"),
  },
  brandSub: t("Co-op. Credit Society Ltd.", "को-ऑप. क्रेडिट सोसायटी लि."),
  brandSubFull: t("Co-op. Credit Society Ltd., Mumbai", "को-ऑपरेटिव्ह क्रेडिट सोसायटी लि., मुंबई"),
  skip: t("Skip to content", "मुख्य मजकुराकडे जा"),
  callUs: t("Call us", "संपर्क करा"),
  callNow: t("Call Now", "फोन करा"),
  headOffice: t("Head Office", "मुख्य कार्यालय"),
  bar: {
    label: t("Quick actions", "त्वरित सेवा"),
    call: t("Call", "फोन"),
    rates: t("Interest Rates", "व्याजदर"),
    branches: t("Branches", "शाखा"),
    help: t("Ask / Help", "मदत"),
  },
  openMenu: t("Open menu", "मेनू उघडा"),
  closeMenu: t("Close menu", "मेनू बंद करा"),
  headOfficeShort: t("Head Office · Kurar, Malad (East)", "मुख्य कार्यालय · कुरार, मालाड (पूर्व)"),
  language: t("Language", "भाषा"),
  switchTo: t("मराठी मध्ये पहा", "View in English"),
  breadcrumbHome: t("Home", "मुख्यपृष्ठ"),
  directions: t("Get Directions", "नकाशावर मार्ग पहा"),
  perMonth: t("per month", "दरमहा"),
  footer: {
    about: t(
      "A member-owned co-operative credit society serving Mumbai’s families, traders and senior citizens since 1985. Founded by Shri Shripad Vinayak Lotlikar.",
      "1985 पासून मुंबईतील कुटुंबे, व्यापारी आणि ज्येष्ठ नागरिकांची सेवा करणारी सभासदांच्या मालकीची सहकारी पतसंस्था. संस्थापक — श्री. श्रीपाद विनायक लोटलीकर."
    ),
    regNo: t("Reg. No.", "नोंदणी क्र."),
    explore: t("Quick Links", "महत्त्वाच्या लिंक्स"),
    depCalc: t("Deposit Calculator", "ठेव कॅल्क्युलेटर"),
    emiCalc: t("Loan EMI Calculator", "कर्ज हप्ता कॅल्क्युलेटर"),
    branches: t("Branches", "शाखा"),
    headOffice: t("Contact Us", "संपर्क"),
    rights: t("All rights reserved.", "सर्व हक्क राखीव."),
    ratesNote: t(
      "Interest rates are subject to change. Please confirm current rates at your branch.",
      "व्याजदर बदलू शकतात. कृपया सध्याचे दर आपल्या शाखेत निश्चित करा."
    ),
  },
  calc: {
    scheme: t("Deposit scheme", "ठेव योजना"),
    category: t("Depositor category", "ठेवीदार प्रकार"),
    general: t("General", "सर्वसामान्य"),
    senior: t("Senior citizen", "ज्येष्ठ नागरिक"),
    amount: t("Deposit amount", "ठेव रक्कम"),
    instalment: t("Monthly instalment", "मासिक हप्ता"),
    adjust: t("Adjust amount", "रक्कम बदला"),
    minimum: t("Minimum deposit for this scheme is", "या योजनेसाठी किमान ठेव"),
    maturityEst: t("Estimated maturity value", "अंदाजे मुदतपूर्ती रक्कम"),
    monthlyPayout: t("Monthly interest payout", "दरमहा मिळणारे व्याज"),
    maturity: t("Maturity value", "मुदतपूर्ती रक्कम"),
    principalBack: t("Principal returned on maturity", "मुदतपूर्तीला परत मिळणारी मुद्दल"),
    rate: t("Interest rate", "व्याज दर"),
    doubles: t("Doubles in 90 months", "90 महिन्यांत दुप्पट"),
    tenure: t("Tenure", "मुदत"),
    months: t("months", "महिने"),
    pa: t("p.a.", "वार्षिक"),
    invest: t("You invest", "तुमची गुंतवणूक"),
    earned: t("Interest earned", "मिळणारे व्याज"),
    principal: t("Principal", "मुद्दल"),
    interest: t("Interest", "व्याज"),
    depositNote: t(
      "This is an estimate that assumes quarterly compounding. Actual maturity values are calculated by the society and confirmed at the branch.",
      "हा त्रैमासिक चक्रवाढ गृहीत धरून काढलेला अंदाज आहे. प्रत्यक्ष मुदतपूर्ती रक्कम संस्थेकडून निश्चित केली जाते व शाखेत कळवली जाते."
    ),
    loanAmount: t("Loan amount", "कर्ज रक्कम"),
    adjustLoan: t("Adjust loan amount", "कर्ज रक्कम बदला"),
    adjustRate: t("Adjust interest rate", "व्याज दर बदला"),
    adjustTenure: t("Adjust tenure", "मुदत बदला"),
    goldHint: t(
      "Pre-filled with the Gold Loan rate (1.08% per month = 12.96% p.a.). For other loans, ask your branch for the current rate.",
      "सोने तारण कर्जाचा दर आधीच भरलेला आहे (दरमहा 1.08% = वार्षिक 12.96%). इतर कर्जांसाठी सध्याचा दर शाखेत विचारा."
    ),
    emi: t("Monthly EMI", "मासिक हप्ता (EMI)"),
    totalInterest: t("Total interest", "एकूण व्याज"),
    totalPayable: t("Total payable", "एकूण परतफेड"),
    emiNote: t(
      "Indicative EMI on a reducing-balance basis. Final terms depend on the loan scheme and are confirmed by the society.",
      "कमी होत जाणाऱ्या शिल्लक रकमेवर आधारित अंदाजे हप्ता. अंतिम अटी कर्ज योजनेनुसार संस्थेकडून निश्चित केल्या जातात."
    ),
  },
  gallery: {
    view: t("View photo", "फोटो पहा"),
    viewer: t("Photo viewer", "फोटो दर्शक"),
    close: t("Close", "बंद करा"),
    prev: t("Previous photo", "मागील फोटो"),
    next: t("Next photo", "पुढील फोटो"),
  },
  form: {
    title: t("Send us an enquiry", "आम्हाला चौकशी पाठवा"),
    sub: t("Fill in this form and our office will call you back.", "हा फॉर्म भरा, आमचे कार्यालय तुम्हाला परत फोन करेल."),
    name: t("Your name", "तुमचे नाव"),
    phone: t("Mobile number", "मोबाईल नंबर"),
    topic: t("Topic", "विषय"),
    branch: t("Preferred branch", "पसंतीची शाखा"),
    anyBranch: t("Any branch", "कोणतीही शाखा"),
    message: t("Message", "संदेश"),
    placeholder: t("How can we help you?", "आम्ही तुमची कशी मदत करू शकतो?"),
    send: t("Send enquiry", "चौकशी पाठवा"),
    sending: t("Sending…", "पाठवत आहे…"),
    sent: t(
      "Thank you! We have received your enquiry and our office will call you back soon. For urgent help, call",
      "धन्यवाद! तुमची चौकशी आम्हाला मिळाली आहे, आमचे कार्यालय लवकरच तुम्हाला फोन करेल. तातडीच्या मदतीसाठी फोन करा:"
    ),
    failed: t(
      "Sorry, your message could not be sent. Please check your internet and try again, or call us on",
      "क्षमस्व, संदेश पाठवता आला नाही. कृपया इंटरनेट तपासून पुन्हा प्रयत्न करा, किंवा या नंबरवर फोन करा:"
    ),
    topics: [
      t("Deposits", "ठेव योजना"),
      t("Loans", "कर्ज योजना"),
      t("Gold Loan", "सोने तारण कर्ज"),
      t("Membership", "सभासदत्व"),
      t("Doorstep collection", "घरपोच ठेव संकलन"),
      t("Other", "इतर"),
    ],
  },
  chat: {
    open: t("Ask Sahayog", "सहयोगला विचारा"),
    openSr: t("Open chat assistant", "मदत सहाय्यक उघडा"),
    title: t("Sahayog Assistant", "सहयोग सहाय्यक"),
    subtitle: t("Answers from official society information", "संस्थेच्या अधिकृत माहितीवर आधारित उत्तरे"),
    close: t("Close chat", "चॅट बंद करा"),
    placeholder: t("Ask about rates, loans, branches…", "व्याजदर, कर्ज, शाखांबद्दल विचारा…"),
    inputLabel: t("Type your question", "तुमचा प्रश्न लिहा"),
    send: t("Send", "पाठवा"),
    typing: t("Assistant is typing", "सहाय्यक उत्तर लिहित आहे"),
    disclaimer: t("Rates are indicative. Please confirm at your branch.", "व्याजदर माहितीसाठी आहेत. कृपया शाखेत खात्री करा."),
  },
  kycTitle: t("KYC documents", "केवायसी कागदपत्रे"),
};

export type Ui = ReturnType<typeof getUi>;

const cache: Partial<Record<Lang, ReturnType<typeof build>>> = {};
const build = (lang: Lang) => localize(raw, lang);

export function getUi(lang: Lang) {
  return (cache[lang] ??= build(lang));
}
