/*
 * Sahayog Co-operative Credit Society Ltd. — site data
 * -----------------------------------------------------
 * Single source of truth for rates, branches and people, in English and
 * Marathi: t("English", "मराठी"). Every page and the chat assistant read from
 * here, so update a rate or phone number once and it changes everywhere.
 *
 * Sources: the society's rate card (2026) and the 41st Annual Report 2025–26.
 */
import { localize, t, type Lang, type Localized, type Tx } from "@/i18n";

type Cell = string | Tx;

export type DepositSchemeRaw = {
  id: string;
  name: Tx;
  tag: Tx;
  summary: Tx;
  cols: Tx[];
  rows: Cell[][];
  note?: Tx;
  best?: number;
};

// map: the branch's own Google Maps link once it has a listing; otherwise Directions searches the street address.
type BranchRaw = { id: string; name: Tx; label: Tx; area: Tx; address: Tx; phones: string[]; main?: boolean; map?: string };
type LoanRaw = { id: string; name: Tx; summary: Tx; img?: string; points?: Tx[] };
type PersonRaw = { name: Tx; role: Tx; img?: string; lead?: boolean };
type CalcPresetRaw = {
  label: Tx;
  kind: "fd" | "rd" | "mis" | "double";
  months: number;
  general: number;
  senior: number;
  min?: number;
};

const GEN = t("General", "सर्वसामान्य");
const SR = t("Senior Citizen", "ज्येष्ठ नागरिक");
const PERIOD = t("Period", "मुदत");
const RATE = t("Rate (p.a.)", "व्याज दर (वार्षिक)");
const CAT = t("Category", "प्रकार");
const m = (n: string) => t(`${n} months`, `${n} महिने`);
const d = (n: string) => t(`${n} days`, `${n} दिवस`);

const raw = {
  name: t("Sahayog Co-operative Credit Society Ltd.", "सहयोग को-ऑपरेटिव्ह क्रेडिट सोसायटी लि."),
  shortSub: t("Co-op. Credit Society Ltd.", "को-ऑप. क्रेडिट सोसायटी लि."),
  founded: 1985,
  regNo: "BOM/W/P/RSR(CR)-1093/85-86",
  founder: t("Shri Shripad Vinayak Lotlikar", "श्री. श्रीपाद विनायक लोटलीकर"),
  email: "sahayogsociety123@gmail.com",
  emailAlt: "sahayogsociety123@yahoo.in",
  phone: "9821569215",
  chiefManager: { name: t("Shri Pravin Narsing Chavan", "श्री. प्रविण नरसिंग चव्हाण"), phone: "7045359461" },
  headOffice: t(
    "B-1/2, Rishabh Apartment, Hawa Hira Park, Behind Jain Mandir, Kurar Village, Malad (East), Mumbai – 400 097",
    "बी-१/२, ऋषभ अपार्टमेंट, हवा हिरा पार्क, जैन मंदिराच्या मागे, कुरार व्हिलेज, मालाड (पूर्व), मुंबई – ४०० ०९७"
  ),

  /* Figures from the 41st Annual Report (financial year ended 31 March 2026) */
  stats: {
    years: 41,
    members: 31254,
    deposits: 42.47, // ₹ crore
    loans: 30.72, // ₹ crore
    investments: 15.31, // ₹ crore
    totalBusiness: 72, // ₹ crore
    netProfit: 39.84, // ₹ lakh
    netProfitPrev: 28.62, // ₹ lakh
    depositsPrev: 40.82, // ₹ crore
    reserveFund: 1.58, // ₹ crore
    shareCapital: 2.46, // ₹ crore
    liquidity: 14.83, // ₹ crore held in reputed banks
    cdRatio: 57.93,
    dividend: 5,
    auditClass: "A",
    branches: 6,
  },

  /* ----------------------------- Deposits ----------------------------- */
  deposits: [
    {
      id: "vishesh",
      name: t("Sahayog Vishesh Thev", "सहयोग विशेष ठेव योजना"),
      tag: t("Highest return", "सर्वाधिक परतावा"),
      summary: t("Our best rate, for deposits of ₹5 lakh and above.", "आमचा सर्वोत्तम व्याज दर — ₹5 लाख व त्यापेक्षा जास्त ठेवींसाठी."),
      cols: [PERIOD, RATE],
      rows: [
        [m("24"), "10.00%"],
        [m("36"), "10.50%"],
      ],
      note: t("Only for deposits of ₹5,00,000 and above.", "फक्त ₹5,00,000 व त्यापेक्षा जास्त ठेवींसाठी."),
      best: 10.5,
    },
    {
      id: "pension",
      name: t("Sahayog Pension Yojana", "सहयोग पेन्शन योजना"),
      tag: t("Monthly interest", "मासिक व्याज"),
      summary: t(
        "Earn interest every month — a steady income for your household.",
        "दर महिन्याला व्याज मिळवा — घरखर्चासाठी नियमित उत्पन्न."
      ),
      cols: [CAT, m("24"), m("36")],
      rows: [
        [GEN, "9.50%", "9.10%"],
        [SR, "10.00%", "9.60%"],
      ],
      best: 10.0,
    },
    {
      id: "special",
      name: t("Sahayog Special Deposit", "सहयोग स्पेशल ठेव"),
      tag: t("Fixed deposit", "मुदत ठेव"),
      summary: t("Flexible fixed-deposit terms from 12 to 36 months.", "12 ते 36 महिन्यांपर्यंत सोयीस्कर मुदत ठेव."),
      cols: [CAT, m("12–20"), m("21–36")],
      rows: [
        [GEN, "9.00%", "9.05%"],
        [SR, "9.15%", "9.55%"],
      ],
      best: 9.55,
    },
    {
      id: "rd",
      name: t("Recurring Deposit", "आवर्ती ठेव योजना"),
      tag: t("Monthly savings", "मासिक बचत"),
      summary: t("Build a habit — save a fixed amount every month.", "बचतीची सवय लावा — दरमहा ठराविक रक्कम जमा करा."),
      cols: [PERIOD, GEN, SR],
      rows: [
        [m("12–23"), "8.75%", "9.75%"],
        [m("24–35"), "9.00%", "10.00%"],
        [t("36 months & above", "36 महिने व अधिक"), "8.50%", "9.50%"],
      ],
      best: 10.0,
    },
    {
      id: "vikas",
      name: t("Sahayog Vikas Deposit", "सहयोग विकास ठेव योजना"),
      tag: t("Cumulative · 24 months", "संचयी · 24 महिने"),
      summary: t(
        "Interest is added to your deposit and paid on maturity.",
        "व्याज ठेवीत जमा होते आणि मुदतपूर्तीला एकत्र मिळते."
      ),
      cols: [PERIOD, GEN, SR],
      rows: [[m("24"), "9.00%", "9.15%"]],
      best: 9.15,
    },
    {
      id: "prerna",
      name: t("Prerna Deposit", "प्रेरणा ठेव योजना"),
      tag: t("250 days", "250 दिवस"),
      summary: t("A short, fixed 250-day term with an attractive return.", "250 दिवसांची अल्प मुदत, आकर्षक परताव्यासह."),
      cols: [PERIOD, RATE],
      rows: [[d("250"), "8.30%"]],
      best: 8.3,
    },
    {
      id: "short",
      name: t("Short Term Deposit", "अल्प मुदती ठेव"),
      tag: t("46 to 364 days", "46 ते 364 दिवस"),
      summary: t("Park surplus funds for a few weeks or months.", "जादा रक्कम काही आठवडे किंवा महिन्यांसाठी गुंतवा."),
      cols: [PERIOD, RATE],
      rows: [
        [d("46–90"), "6.00%"],
        [d("91–179"), "6.50%"],
        [d("180–364"), "7.50%"],
      ],
      best: 7.5,
    },
    {
      id: "damduppat",
      name: t("Damduppat Deposit", "दामदुप्पट ठेव योजना"),
      tag: t("Double your money", "पैसे दुप्पट"),
      summary: t("Your deposit doubles in 90 months.", "तुमची ठेव 90 महिन्यांत दुप्पट होते."),
      cols: [PERIOD, t("Return", "परतावा")],
      rows: [[m("90"), t("Amount doubles · 13.40% p.a. rate of return", "रक्कम दुप्पट · 13.40% वार्षिक परतावा")]],
      best: 13.4,
    },
    {
      id: "cash",
      name: t("Cash Certificate", "कॅश सर्टिफिकेट"),
      tag: t("Known maturity value", "ठरलेली मुदतपूर्ती रक्कम"),
      summary: t(
        "Invest a fixed amount today and know exactly what you get back.",
        "आज ठराविक रक्कम गुंतवा आणि परत किती मिळेल ते आधीच जाणून घ्या."
      ),
      cols: [t("You deposit", "ठेव रक्कम"), PERIOD, t("You receive", "मुदतपूर्ती रक्कम")],
      rows: [
        ["₹7,900", m("36"), "₹10,063"],
        ["₹79,000", m("36"), "₹1,00,634"],
        ["₹6,900", m("60"), "₹10,329"],
        ["₹69,000", m("60"), "₹1,03,287"],
      ],
    },
  ] as DepositSchemeRaw[],

  /* Door-to-door collection schemes */
  doorstep: [
    {
      id: "griha",
      name: t("Griha Sanchayani R.D.", "गृह संचयनी आर.डी."),
      summary: t(
        "Our agent collects your recurring deposit at your doorstep.",
        "आमचे प्रतिनिधी तुमच्या दारात येऊन आवर्ती ठेव जमा करतात."
      ),
      rows: [
        [m("12"), "7.00%"],
        [m("24"), "8.50%"],
      ],
    },
    {
      id: "daily",
      name: t("Daily Deposit", "दैनंदिन ठेव योजना"),
      summary: t(
        "Save a small amount every day, collected at your shop or home.",
        "दररोज थोडी बचत — तुमच्या दुकानात किंवा घरी येऊन जमा केली जाते."
      ),
      rows: [[m("12"), "6.00%"]],
    },
  ],

  /* Presets for the deposit calculator (rate in % p.a., tenure in months) */
  calcPresets: [
    { label: t("Sahayog Vishesh Thev · 36 months", "सहयोग विशेष ठेव · 36 महिने"), kind: "fd", months: 36, general: 10.5, senior: 10.5, min: 500000 },
    { label: t("Sahayog Vishesh Thev · 24 months", "सहयोग विशेष ठेव · 24 महिने"), kind: "fd", months: 24, general: 10.0, senior: 10.0, min: 500000 },
    { label: t("Sahayog Special Deposit · 36 months", "सहयोग स्पेशल ठेव · 36 महिने"), kind: "fd", months: 36, general: 9.05, senior: 9.55 },
    { label: t("Sahayog Special Deposit · 12 months", "सहयोग स्पेशल ठेव · 12 महिने"), kind: "fd", months: 12, general: 9.0, senior: 9.15 },
    { label: t("Sahayog Vikas Deposit · 24 months", "सहयोग विकास ठेव · 24 महिने"), kind: "fd", months: 24, general: 9.0, senior: 9.15 },
    { label: t("Sahayog Pension Yojana · 24 months", "सहयोग पेन्शन योजना · 24 महिने"), kind: "mis", months: 24, general: 9.5, senior: 10.0 },
    { label: t("Sahayog Pension Yojana · 36 months", "सहयोग पेन्शन योजना · 36 महिने"), kind: "mis", months: 36, general: 9.1, senior: 9.6 },
    { label: t("Recurring Deposit · 24 months", "आवर्ती ठेव · 24 महिने"), kind: "rd", months: 24, general: 9.0, senior: 10.0 },
    { label: t("Recurring Deposit · 12 months", "आवर्ती ठेव · 12 महिने"), kind: "rd", months: 12, general: 8.75, senior: 9.75 },
    { label: t("Recurring Deposit · 36 months", "आवर्ती ठेव · 36 महिने"), kind: "rd", months: 36, general: 8.5, senior: 9.5 },
    { label: t("Damduppat Deposit · 90 months", "दामदुप्पट ठेव · 90 महिने"), kind: "double", months: 90, general: 13.4, senior: 13.4 },
  ] as CalcPresetRaw[],

  /* ------------------------------- Loans ------------------------------- */
  loans: [
    {
      id: "gold",
      name: t("Gold Loan", "सोने तारण कर्ज"),
      summary: t("Instant loan against your gold ornaments.", "तुमच्या सोन्याच्या दागिन्यांवर त्वरित कर्ज."),
      img: "gold-loan",
      points: [
        t("Instant disbursal against gold", "सोने तारणावर त्वरित कर्ज मिळेल"),
        t("Interest at 1.08% per month", "मासिक व्याज दर 1.08%"),
        t("Interest on the reducing balance (cut-interest method)", "कट व्याज पद्धतीने व्याज आकारणी"),
        t("PAN card and electricity bill / Aadhaar card required", "पॅन कार्ड आणि इलेक्ट्रिक बिल / आधार कार्ड आवश्यक"),
      ],
    },
    {
      id: "home",
      name: t("Home Loan", "गृह कर्ज योजना"),
      summary: t("Finance to buy or build the home your family deserves.", "कुटुंबासाठी घर घेण्यासाठी किंवा बांधण्यासाठी कर्ज."),
      img: "home-loan",
    },
    {
      id: "business",
      name: t("Business Loan", "व्यवसाय कर्ज योजना"),
      summary: t(
        "Working capital and growth funding for shops and small enterprises.",
        "दुकाने व लघु उद्योगांसाठी खेळते भांडवल आणि व्यवसाय वाढीसाठी कर्ज."
      ),
      img: "business",
    },
    {
      id: "vehicle",
      name: t("Vehicle Loan", "वाहन तारण कर्ज योजना"),
      summary: t(
        "Hypothecation loans for personal vehicles and auto-rickshaws.",
        "खाजगी वाहने व ऑटो-रिक्षांसाठी वाहन तारण कर्ज."
      ),
      img: "vehicle",
    },
    {
      id: "shg",
      name: t("Women’s Self-Help Group Loan", "संयुक्त दायित्व महिला बचत गट कर्ज योजना"),
      summary: t(
        "Joint-liability loans for women’s savings groups (Mahila Bachat Gat).",
        "महिला बचत गटांसाठी संयुक्त दायित्व कर्ज."
      ),
      img: "women-group",
    },
    {
      id: "property",
      name: t("Property Mortgage Loan", "मालमत्ता तारण कर्ज योजना"),
      summary: t("Unlock the value of your property for larger needs.", "मोठ्या गरजांसाठी तुमच्या मालमत्तेवर कर्ज."),
    },
    {
      id: "personal",
      name: t("Personal Loan", "वैयक्तिक जामिनकी कर्ज योजना"),
      summary: t(
        "Guarantor-backed loans for family needs, education and emergencies.",
        "कौटुंबिक गरजा, शिक्षण व तातडीच्या खर्चासाठी जामीनदारांसह कर्ज."
      ),
    },
    {
      id: "fd",
      name: t("Loan Against Deposit", "ठेव तारण कर्ज"),
      summary: t("Borrow against your fixed deposit without breaking it.", "मुदत ठेव न मोडता तिच्यावर कर्ज घ्या."),
    },
  ] as LoanRaw[],

  loanRules: [
    t("You must be a member of the society to apply for a loan.", "कर्ज घेण्यासाठी संस्थेचे सभासद असणे आवश्यक आहे."),
    t(
      "Neither the borrower nor either of the two guarantors should have any overdue dues with the society.",
      "कर्ज मागणी करणारा सभासद व त्याचे दोन्ही जामीनदार थकबाकीदार नसावेत."
    ),
    t(
      "The borrower must keep deposits of at least 10% of the loan amount with the society.",
      "कर्ज मागणी करणाऱ्या सभासदाची किमान 10% रक्कम संस्थेकडे जमा असणे आवश्यक आहे."
    ),
    t(
      "Applicants who give an undertaking for EMI deduction from salary are given priority.",
      "कर्जाचे हप्ते पगारातून कापून देण्याबाबत हमीपत्र देणाऱ्या सभासदास कर्ज मंजुरीस प्राधान्य दिले जाईल."
    ),
    t(
      "Borrow for genuine needs, after assessing your repayment capacity.",
      "कर्ज आवश्यक गरजेसाठी व परतफेडीची क्षमता आजमावून घ्यावे."
    ),
  ],

  kyc: [
    t("Recent passport-size photographs", "अलीकडील पासपोर्ट आकाराचे फोटो"),
    t("PAN card", "पॅन कार्ड"),
    t("Aadhaar card", "आधार कार्ड"),
    t("Ration card", "रेशन कार्ड"),
    t("Electricity bill (address proof)", "लाईट बिल (पत्त्याचा पुरावा)"),
  ],

  /* ------------------------------ Branches ----------------------------- */
  branches: [
    {
      id: "kurar",
      main: true,
      name: t("Kurar", "कुरार"),
      label: t("Main Branch & Head Office", "मुख्य शाखा व मुख्य कार्यालय"),
      area: t("Malad (East)", "मालाड (पूर्व)"),
      address: t(
        "B-1/2, Rishabh Apartment, Hawa Hira Park, Behind Jain Mandir, Kurar Village, Malad (East), Mumbai – 400 097",
        "बी-१/२, ऋषभ अपार्टमेंट, हवा हिरा पार्क, जैन मंदिराच्या मागे, कुरार व्हिलेज, मालाड (पूर्व), मुंबई – ४०० ०९७"
      ),
      phones: ["8692042272", "9821569215"],
      map: "https://www.google.com/maps/search/?api=1&query=Sahayog+Co-Operative+Credit+Society+Limited+Hawa+Hira+Park+Kurar+Village+Malad+East+400097",
    },
    {
      id: "charkop",
      name: t("Charkop", "चारकोप"),
      label: t("Branch", "शाखा"),
      area: t("Kandivali (West)", "कांदिवली (पश्चिम)"),
      address: t(
        "Shop No. E/34, Rock Avenue, Opp. ICICI Bank, Hindustan Naka, Charkop, Kandivali (West), Mumbai – 400 067",
        "शॉप नं. ई/३४, रॉक अ‍ॅव्हेन्यू, आय.सी.आय.सी.आय. बँकेसमोर, हिंदुस्तान नाका, चारकोप, कांदिवली (प.), मुंबई – ४०० ०६७"
      ),
      phones: ["9004745635"],
    },
    {
      id: "malwani",
      name: t("Malwani", "मालवणी"),
      label: t("Branch", "शाखा"),
      area: t("Malad (West)", "मालाड (पश्चिम)"),
      address: t(
        "Municipal Colony, Block No. 5/1138, Malwani, Malad (West), Mumbai – 400 095",
        "म्युनिसिपल कॉलनी, ब्लॉक नं. ५/११३८, मालवणी, मालाड (प.), मुंबई – ४०० ०९५"
      ),
      phones: ["9869421149"],
    },
    {
      id: "goregaon",
      name: t("Goregaon", "गोरेगाव"),
      label: t("Branch", "शाखा"),
      area: t("Goregaon (West)", "गोरेगाव (पश्चिम)"),
      address: t(
        "Shop No. 11, Madhuban Premises Co-op. Hsg. Society, Near Patkar College, S.V. Road, Goregaon (West), Mumbai – 400 062",
        "शॉप नं. ११, मधुबन प्रिमायसेस को-ऑप. हौ. सोसायटी, पाटकर कॉलेजजवळ, एस.व्ही. रोड, गोरेगाव (प.), मुंबई – ४०० ०६२"
      ),
      phones: ["9594899741"],
    },
    {
      id: "mulund",
      name: t("Mulund", "मुलुंड"),
      label: t("Branch", "शाखा"),
      area: t("Mulund (West)", "मुलुंड (पश्चिम)"),
      address: t(
        "Shop No. 10, Neona Tower, Near Apna Bazaar, Opp. Ambika Nagar, Jain Road, Mulund (West), Mumbai – 400 080",
        "शॉप नं. १०, नीओना टॉवर, अपना बाजारजवळ, अंबिका नगरसमोर, जैन रोड, मुलुंड (प.), मुंबई – ४०० ०८०"
      ),
      phones: ["9222270005"],
    },
    {
      id: "vasai",
      name: t("Vasai", "वसई"),
      label: t("Branch", "शाखा"),
      area: t("Vasai (West)", "वसई (पश्चिम)"),
      address: t(
        "101, Ambika Niwas, 1st Floor, Tungareshwar Galli, Vasai (West) – 401 202",
        "१०१, अंबिका निवास, पहिला मजला, तुंगारेश्वर गल्ली, वसई (प.) – ४०१ २०२"
      ),
      phones: ["9960489432"],
    },
  ] as BranchRaw[],

  /* ------------------------------- People ------------------------------ */
  board: [
    { name: t("Shri Shripad Vinayak Lotlikar", "श्री. श्रीपाद विनायक लोटलीकर"), role: t("Founder & Chairman", "संस्थापक / अध्यक्ष"), img: "shripad-lotlikar", lead: true },
    { name: t("Shri Kalapi Gautam Soni", "श्री. कलापी गौतम सोनी"), role: t("Vice Chairman", "उपाध्यक्ष"), img: "kalapi-soni" },
    { name: t("Shri Prakash Narsing Chavan", "श्री. प्रकाश नरसिंग चव्हाण"), role: t("Hon. Secretary", "मानद सचिव"), img: "prakash-chavan" },
    { name: t("Sau. Sayali Sanjay Sugdare", "सौ. सायली संजय सुगदरे"), role: t("Joint Secretary", "सहसचिव"), img: "sayali-sugdare" },
    { name: t("Shri Shripat Ganpat Pujari", "श्री. श्रीपत गणपत पुजारी"), role: t("Treasurer", "कोषाध्यक्ष"), img: "shripat-pujari" },
    { name: t("Shri Shashikant G. Bhosale", "श्री. शशिकांत गु. भोसले"), role: t("Director", "संचालक"), img: "shashikant-bhosale" },
    { name: t("Shri Satish Vilas Lotlikar", "श्री. सतिश विलास लोटलीकर"), role: t("Director", "संचालक"), img: "satish-lotlikar" },
    { name: t("Shri Tanaji Ganpati Mohite", "श्री. तानाजी गणपती मोहिते"), role: t("Director", "संचालक"), img: "tanaji-mohite" },
    { name: t("Smt. Malati M. Salunkhe", "श्रीमती मालती म. साळुंखे"), role: t("Director", "संचालिका"), img: "malti-salunkhe" },
    { name: t("Shri Sanjay Ramnath Daund", "श्री. संजय रामनाथ दौंड"), role: t("Director", "संचालक"), img: "sanjay-dound" },
    { name: t("Shri Ramdas Bhikaji Kokane", "श्री. रामदास भिकाजी कोकणे"), role: t("Expert Director", "तज्ज्ञ संचालक"), img: "ramdas-kokane" },
    { name: t("Shri Pramod Ganesh Shirali", "श्री. प्रमोद गणेश शिराली"), role: t("Expert Director", "तज्ज्ञ संचालक"), img: "pramod-shirali" },
    { name: t("Shri Pradip S. Desai", "श्री. प्रदिप शं. देसाई"), role: t("Chief Advisor", "प्रमुख सल्लागार"), img: "pradip-desai" },
  ] as PersonRaw[],

  staff: [
    { name: t("Shri Pravin Narsing Chavan", "श्री. प्रविण नरसिंग चव्हाण"), role: t("Chief Manager", "मुख्य व्यवस्थापक") },
    { name: t("Shri Rahul Tukaram Kasbe", "श्री. राहुल तुकाराम कसबे"), role: t("Branch Officer", "शाखा अधिकारी") },
    { name: t("Ku. Varsha Narayan Rao", "कु. वर्षा नारायण राव"), role: t("Recovery Officer", "वसुली अधिकारी") },
    { name: t("Shri Lalit Tukaram Kamble", "श्री. ललित तुकाराम कांबळे"), role: t("Officer", "अधिकारी") },
    { name: t("Sau. Roshani Rakesh Vichare", "सौ. रोशनी राकेश विचारे"), role: t("Officer", "अधिकारी") },
    { name: t("Shri Pradip Jagannath Bhamle", "श्री. प्रदिप जगन्नाथ भामले"), role: t("Officer", "अधिकारी") },
  ] as PersonRaw[],

  auditors: {
    statutory: t("M/s Tushar Karalkar & Co., Chartered Accountants", "मे. तुषार करळकर अँड कंपनी, चार्टर्ड अकाउंटंट"),
    internal: t(
      "Shri Navnath P. Pawar, Certified Auditor (Co-operative Societies)",
      "श्री. नवनाथ प. पवार, प्रमाणित लेखापरीक्षक (सहकारी संस्था)"
    ),
  },

  bankers: [
    t("The Mumbai District Central Co-op. Bank Ltd.", "दि मुंबई जिल्हा मध्यवर्ती सहकारी बँक लि."),
    t("The Thane District Central Co-op. Bank Ltd.", "दि ठाणे जिल्हा मध्यवर्ती सह. बँक लि."),
    t("The Abhyudaya Co-op. Bank Ltd.", "दि अभ्युदय को-ऑप. बँक लि."),
    t("The Apna Sahakari Bank Ltd.", "दि अपना सहकारी बँक लि."),
    t("The Vasai Janata Sahakari Bank Ltd.", "दि वसई जनता सहकारी बँक लि."),
    t("The Jankalyan Sahakari Bank Ltd.", "दि जनकल्याण सह. बँक लि."),
    t("The Satara Sahakari Bank Ltd.", "दि सातारा सहकारी बँक लि."),
    t("DMK Jaoli Sahakari Bank Ltd.", "डी.एम.के. जावळी सह. बँक लि."),
    t("State Bank of India", "स्टेट बँक ऑफ इंडिया"),
    t("Bank of Maharashtra", "बँक ऑफ महाराष्ट्र"),
    t("Bank of Baroda, Vasai", "बँक ऑफ बडोदा, वसई"),
  ],
};

export type Site = Localized<typeof raw>;
export type DepositScheme = Site["deposits"][number];
export type Branch = Site["branches"][number];
export type Loan = Site["loans"][number];
export type CalcPreset = Site["calcPresets"][number];

const cache: Partial<Record<Lang, Site>> = {};

/** The whole site data with every text field in one language. */
export function getSite(lang: Lang): Site {
  return (cache[lang] ??= localize(raw, lang));
}

