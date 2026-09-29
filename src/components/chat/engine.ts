/*
 * Sahayog Assistant — a rule-based help chat, in English and Marathi.
 * It answers only from the society's own data (src/data/site.ts). When it
 * doesn't know something it says so and points to a phone number, so it
 * never invents rates, timings or policies.
 */
import { getSite, type Branch, type DepositScheme, type Site } from "@/data/site";
import { localize, lp, t, type Lang } from "@/i18n";
import { branchMapUrl, fmtPhone } from "@/lib/utils";

export type Reply = { html: string; chips?: string[] };

/* ----------------------------- Copy ----------------------------- */
const C = {
  seeDetails: t("See full details", "संपूर्ण माहिती पहा"),
  loanDetails: t("Loan details", "कर्जाची माहिती"),
  directions: t("Get directions", "नकाशावर मार्ग पहा"),
  phone: t("Phone", "फोन"),
  branchWord: t("Branch", "शाखा"),
  callForRate: t("For the current rate and eligibility, please call", "सध्याचा व्याजदर व पात्रतेसाठी कृपया फोन करा"),
  orVisit: t("or visit your nearest branch.", "किंवा जवळच्या शाखेला भेट द्या."),
  fallback: t("I’m sorry, I don’t have that information. For accurate help, please call our Head Office on", "माफ करा, ही माहिती माझ्याकडे नाही. अचूक माहितीसाठी कृपया मुख्य कार्यालयात फोन करा:"),
  orEmail: t("or email", "किंवा ईमेल करा"),
  or: t("or", "किंवा"),
  welcome1: t(
    "Namaste! I’m the Sahayog Assistant. I can help you with deposit rates, loans, documents and branch details.",
    "नमस्कार! मी सहयोग सहाय्यक. ठेव व्याजदर, कर्ज, कागदपत्रे आणि शाखांविषयी मी मदत करू शकतो."
  ),
  welcome2: t("What would you like to know?", "आपल्याला काय जाणून घ्यायचे आहे?"),
  hello: t(
    "Namaste! How can I help you today? You can ask me about deposit rates, loans, branches or documents.",
    "नमस्कार! मी आपली कशी मदत करू? ठेव व्याजदर, कर्ज, शाखा किंवा कागदपत्रांबद्दल विचारा."
  ),
  ratesIntro: t("Our current deposit rates (per annum):", "आमचे सध्याचे ठेव व्याजदर (वार्षिक):"),
  rates: [
    t("Sahayog Vishesh Thev: <b>10.00%</b> (24 m), <b>10.50%</b> (36 m) — ₹5 lakh and above", "सहयोग विशेष ठेव: <b>10.00%</b> (24 म.), <b>10.50%</b> (36 म.) — ₹5 लाख व अधिक"),
    t("Pension Yojana (monthly interest): up to <b>10.00%</b>", "पेन्शन योजना (मासिक व्याज): <b>10.00%</b> पर्यंत"),
    t("Recurring Deposit: <b>8.50%–9.00%</b>, seniors up to <b>10.00%</b>", "आवर्ती ठेव: <b>8.50%–9.00%</b>, ज्येष्ठ नागरिकांना <b>10.00%</b> पर्यंत"),
    t("Special Deposit: <b>9.00%–9.05%</b>, seniors up to <b>9.55%</b>", "स्पेशल ठेव: <b>9.00%–9.05%</b>, ज्येष्ठ नागरिकांना <b>9.55%</b> पर्यंत"),
    t("Vikas Deposit (24 m): <b>9.00%</b>, seniors <b>9.15%</b>", "विकास ठेव (24 म.): <b>9.00%</b>, ज्येष्ठ नागरिक <b>9.15%</b>"),
    t("Prerna Deposit (250 days): <b>8.30%</b>", "प्रेरणा ठेव (250 दिवस): <b>8.30%</b>"),
    t("Short Term (46–364 days): <b>6.00%–7.50%</b>", "अल्प मुदती ठेव (46–364 दिवस): <b>6.00%–7.50%</b>"),
    t("Damduppat: money <b>doubles in 90 months</b>", "दामदुप्पट: <b>90 महिन्यांत पैसे दुप्पट</b>"),
  ],
  allDeposits: t("View all deposit schemes", "सर्व ठेव योजना पहा"),
  seniorIntro: t("Senior citizens earn higher rates on most schemes:", "ज्येष्ठ नागरिकांना बहुतेक योजनांवर अधिक व्याज मिळते:"),
  senior: [
    t("Recurring Deposit: <b>9.75%</b> (12–23 m), <b>10.00%</b> (24–35 m), <b>9.50%</b> (36 m+)", "आवर्ती ठेव: <b>9.75%</b> (12–23 म.), <b>10.00%</b> (24–35 म.), <b>9.50%</b> (36 म.+)"),
    t("Pension Yojana: <b>10.00%</b> (24 m), <b>9.60%</b> (36 m)", "पेन्शन योजना: <b>10.00%</b> (24 म.), <b>9.60%</b> (36 म.)"),
    t("Special Deposit: <b>9.15%</b> (12–20 m), <b>9.55%</b> (21–36 m)", "स्पेशल ठेव: <b>9.15%</b> (12–20 म.), <b>9.55%</b> (21–36 म.)"),
    t("Vikas Deposit: <b>9.15%</b> (24 m)", "विकास ठेव: <b>9.15%</b> (24 म.)"),
  ],
  monthlyPaid: t("Interest is paid to you every month.", "व्याज दर महिन्याला दिले जाते."),
  doorIntro: t("Our agents collect deposits at your doorstep:", "आमचे प्रतिनिधी तुमच्या दारी येऊन ठेव जमा करतात:"),
  doorGriha: t("<b>Griha Sanchayani R.D.</b>: 12 months <b>7.00%</b>, 24 months <b>8.50%</b>", "<b>गृह संचयनी आर.डी.</b>: 12 महिने <b>7.00%</b>, 24 महिने <b>8.50%</b>"),
  doorDaily: t("<b>Daily Deposit</b>: 12 months <b>6.00%</b>", "<b>दैनंदिन ठेव</b>: 12 महिने <b>6.00%</b>"),
  doorCall: t("Call your nearest branch to have an agent visit you.", "प्रतिनिधी भेटीसाठी जवळच्या शाखेत फोन करा."),
  savings: t(
    "Yes, you can open a <b>savings account</b> with us. Unlike banks that ask for a minimum balance of at least ₹1,000, Sahayog lets you open an account with a minimal amount.",
    "होय, आमच्याकडे <b>बचत खाते</b> उघडता येते. इतर बँकांमध्ये किमान ₹1,000 जमा करावे लागतात, परंतु सहयोगमध्ये अगदी कमी रकमेत खाते उघडता येते."
  ),
  savingsRate: t("For the current savings rate, please call", "बचत खात्याच्या सध्याच्या व्याजदरासाठी कृपया फोन करा"),
  goldIntro: t("<b>Gold Loan</b> — instant loan against your gold ornaments.", "<b>सोने तारण कर्ज</b> — सोन्याच्या दागिन्यांवर त्वरित कर्ज."),
  goldDetails: t("Gold loan details", "सोने तारण कर्जाची माहिती"),
  loansIntro: t("We offer these loans to members:", "सभासदांसाठी आमच्या कर्ज योजना:"),
  loansRate: t(
    "Apart from the Gold Loan (1.08% per month), please call a branch for current loan rates.",
    "सोने तारण कर्ज (दरमहा 1.08%) व्यतिरिक्त इतर कर्जांच्या सध्याच्या दरांसाठी शाखेत फोन करा."
  ),
  exploreLoans: t("Explore loans", "कर्ज योजना पहा"),
  shg1: t(
    "<b>Women’s Self-Help Group Loan</b> — joint-liability loans for women’s savings groups (Mahila Bachat Gat).",
    "<b>महिला बचत गट कर्ज</b> — महिला बचत गटांसाठी संयुक्त दायित्व कर्ज योजना."
  ),
  shg2: t(
    "The scheme is active across Mumbai and Thane district, including Wada, Titwala, Karjat, Kasara, Asangaon, Ambadi and Palghar.",
    "ही योजना मुंबई व ठाणे जिल्ह्यात — वाडा, टिटवाळा, कर्जत, कसारा, आसनगाव, आंबाडी, पालघर येथे — कार्यान्वित आहे."
  ),
  learnMore: t("Learn more", "अधिक माहिती"),
  rulesIntro: t("Loan guidelines:", "कर्जासंबंधी नियम:"),
  kycIntro: t("For KYC, please bring copies of:", "केवायसीसाठी कृपया यांच्या प्रती आणा:"),
  member: t(
    "Sahayog is a member-owned society with over 31,000 members. To become a member, visit any of our branches with your KYC documents and our staff will guide you through the process.",
    "सहयोग ही 31,000 हून अधिक सभासदांची संस्था आहे. सभासद होण्यासाठी केवायसी कागदपत्रांसह कोणत्याही शाखेला भेट द्या — आमचे कर्मचारी पुढील प्रक्रियेत मदत करतील."
  ),
  branchesIntro: t("We have 6 computerised branches:", "आमच्या 6 संगणकीकृत शाखा:"),
  branchesAsk: t("Tell me a branch name for its full address.", "संपूर्ण पत्त्यासाठी शाखेचे नाव लिहा."),
  headOfficeLine: t("Head Office (Kurar, Malad East)", "मुख्य कार्यालय (कुरार, मालाड पूर्व)"),
  chief: t("Chief Manager", "मुख्य व्यवस्थापक"),
  email: t("Email", "ईमेल"),
  timings: t(
    "I don’t have verified branch timings to share. Please call the branch before your visit — Head Office:",
    "शाखांच्या वेळांची खात्रीशीर माहिती माझ्याकडे नाही. भेटीपूर्वी कृपया शाखेत फोन करा — मुख्य कार्यालय:"
  ),
  safeIntro: t("Your money is in trusted hands:", "तुमचे पैसे सुरक्षित हातात आहेत:"),
  safe: [
    t("Statutory audit class <b>‘A’</b> for 2025–26", "2025–26 साठी वैधानिक लेखापरीक्षण वर्ग <b>‘अ’</b>"),
    t("₹14.83 crore of deposits kept as liquidity in reputed banks", "₹14.83 कोटी ठेवी तरलतेपोटी नामांकित बँकांमध्ये"),
    t("Net profit of ₹39.84 lakh in 2025–26", "2025–26 मध्ये ₹39.84 लाख निव्वळ नफा"),
    t("Serving members for 41 years", "41 वर्षे सभासदांच्या सेवेत"),
  ],
  finIntro: t("Highlights for the year ended 31 March 2026:", "31 मार्च 2026 अखेरची ठळक आकडेवारी:"),
  fin: [
    t("Deposits: <b>₹42.47 crore</b>", "ठेवी: <b>₹42.47 कोटी</b>"),
    t("Loans: <b>₹30.72 crore</b>", "कर्जे: <b>₹30.72 कोटी</b>"),
    t("Investments: <b>₹15.31 crore</b>", "गुंतवणूक: <b>₹15.31 कोटी</b>"),
    t("Net profit: <b>₹39.84 lakh</b>", "निव्वळ नफा: <b>₹39.84 लाख</b>"),
    t("Dividend recommended: <b>5%</b>", "शिफारस केलेला लाभांश: <b>5%</b>"),
    t("Audit class: <b>‘A’</b>", "लेखापरीक्षण वर्ग: <b>‘अ’</b>"),
  ],
  seeMore: t("See more", "अधिक पहा"),
  about: t(
    "Sahayog Co-operative Credit Society Ltd. was founded in 1985 by Shri Shripad Vinayak Lotlikar, who continues as Founder &amp; Chairman. Today we serve over 31,000 members through 6 branches across Mumbai and Vasai.",
    "सहयोग को-ऑपरेटिव्ह क्रेडिट सोसायटी लि. ची स्थापना 1985 मध्ये श्री. श्रीपाद विनायक लोटलीकर यांनी केली; आजही तेच संस्थापक-अध्यक्ष आहेत. मुंबई व वसईतील 6 शाखांमधून आम्ही 31,000 हून अधिक सभासदांची सेवा करतो."
  ),
  aboutLink: t("About us", "आमच्याविषयी"),
  calcIntro: t("Use our calculators to estimate returns and EMIs:", "परतावा व हप्त्याचा अंदाज घेण्यासाठी आमचे कॅल्क्युलेटर वापरा:"),
  calcDep: t("Deposit calculator", "ठेव कॅल्क्युलेटर"),
  calcEmi: t("Loan EMI calculator", "कर्ज हप्ता कॅल्क्युलेटर"),
  thanks: t("You’re welcome! Is there anything else I can help you with?", "धन्यवाद! आणखी काही मदत हवी आहे का?"),
};

/* Chip labels and the query each one sends to the matcher. */
const CHIPS = {
  rates: { label: t("Deposit rates", "ठेव व्याजदर"), q: "deposit rates" },
  senior: { label: t("Senior citizen rates", "ज्येष्ठ नागरिक दर"), q: "senior citizen" },
  monthly: { label: t("Monthly income scheme", "मासिक उत्पन्न योजना"), q: "monthly income" },
  calc: { label: t("Deposit calculator", "ठेव कॅल्क्युलेटर"), q: "calculator" },
  emi: { label: t("EMI calculator", "हप्ता कॅल्क्युलेटर"), q: "calculator" },
  door: { label: t("Doorstep collection", "घरपोच ठेव"), q: "doorstep" },
  gold: { label: t("Gold loan", "सोने तारण कर्ज"), q: "gold loan" },
  otherLoans: { label: t("Other loans", "इतर कर्जे"), q: "loans" },
  loans: { label: t("Loans", "कर्ज योजना"), q: "loans" },
  rules: { label: t("Loan eligibility", "कर्ज पात्रता"), q: "eligibility" },
  docs: { label: t("Documents needed", "आवश्यक कागदपत्रे"), q: "documents" },
  member: { label: t("How to become a member", "सभासद कसे व्हावे"), q: "membership" },
  branches: { label: t("Nearest branch", "जवळची शाखा"), q: "branches" },
  contact: { label: t("Contact", "संपर्क"), q: "contact" },
  fin: { label: t("Financial highlights", "आर्थिक माहिती"), q: "financial" },
};
type ChipKey = keyof typeof CHIPS;

/* --------------------------- Helpers --------------------------- */
type Copy = ReturnType<typeof localizeCopy>;
type Ctx = { lang: Lang; site: Site; c: Copy };
const localizeCopy = (lang: Lang) => localize(C, lang);

const tel = (p: string) => `<a href="tel:+91${p}">${fmtPhone(p)}</a>`;
const ul = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
const link = (href: string, label: string) => `<p><a href="${href}">${label}</a></p>`;

const rowsList = (d: DepositScheme) =>
  ul(
    d.rows.map((r) =>
      d.cols.length === 2
        ? `${r[0]}: <b>${r[1]}</b>`
        : `${r[0]} — ${d.cols
            .slice(1)
            .map((col, i) => `${col}: <b>${r[i + 1]}</b>`)
            .join(", ")}`
    )
  );

function depositAnswer(x: Ctx, id: string, extra = "") {
  const d = x.site.deposits.find((dd) => dd.id === id)!;
  return `<p><b>${d.name}</b> — ${d.summary}</p>${rowsList(d)}${d.note ? `<p>${d.note}</p>` : ""}${extra}${link(
    lp(x.lang, `/deposits/#${d.id}`),
    x.c.seeDetails
  )}`;
}

function loanAnswer(x: Ctx, id: string) {
  const l = x.site.loans.find((ll) => ll.id === id)!;
  return `<p><b>${l.name}</b> — ${l.summary}</p><p>${x.c.callForRate} ${tel(x.site.branches[0].phones[0])} ${x.c.orVisit}</p>${link(
    lp(x.lang, `/loans/#${l.id}`),
    x.c.loanDetails
  )}`;
}

function branchAnswer(x: Ctx, b: Branch) {
  const en = getSite("en").branches.find((e) => e.id === b.id)!;
  return `<p><b>${b.name} ${b.main ? "— " + b.label : x.c.branchWord}</b></p><p>${b.address}</p><p>${x.c.phone}: ${b.phones
    .map(tel)
    .join(", ")}</p><p><a href="${branchMapUrl(en)}" target="_blank" rel="noopener noreferrer">${x.c.directions}</a></p>`;
}

/* --------------------------- Intents --------------------------- */
type Intent = { k: string[]; a: (x: Ctx) => string; chips?: ChipKey[] };

const INTENTS: Intent[] = [
  {
    k: ["hi", "hello", "hey", "namaste", "namaskar", "good morning", "good evening", "good afternoon", "नमस्कार", "नमस्ते", "हॅलो"],
    a: (x) => `<p>${x.c.hello}</p>`,
    chips: ["rates", "gold", "branches"],
  },
  {
    k: ["rate", "rates", "interest", "fd", "fixed deposit", "deposit", "deposits", "scheme", "schemes", "invest", "investment", "best", "highest", "return", "returns", "व्याज", "व्याजदर", "ठेव", "ठेवी", "योजना", "गुंतवणूक", "मुदत ठेव", "परतावा"],
    a: (x) => `<p>${x.c.ratesIntro}</p>${ul(x.c.rates)}${link(lp(x.lang, "/deposits/"), x.c.allDeposits)}`,
    chips: ["senior", "monthly", "calc"],
  },
  {
    k: ["senior", "senior citizen", "old age", "retired", "retirement", "elderly", "pensioner", "ज्येष्ठ", "ज्येष्ठ नागरिक", "निवृत्त"],
    a: (x) => `<p>${x.c.seniorIntro}</p>${ul(x.c.senior)}`,
    chips: ["monthly", "docs"],
  },
  { k: ["vishesh", "5 lakh", "five lakh", "10.5", "10.50", "विशेष", "5 लाख"], a: (x) => depositAnswer(x, "vishesh") },
  {
    k: ["pension", "monthly income", "monthly interest", "mis", "samruddhi", "samrudhi", "every month", "पेन्शन", "मासिक व्याज", "मासिक उत्पन्न", "दरमहा", "समृद्धी"],
    a: (x) => depositAnswer(x, "pension", `<p>${x.c.monthlyPaid}</p>`),
  },
  { k: ["special deposit", "special", "स्पेशल"], a: (x) => depositAnswer(x, "special") },
  { k: ["rd", "recurring", "monthly saving", "monthly savings", "आवर्ती", "आर.डी", "आरडी"], a: (x) => depositAnswer(x, "rd"), chips: ["door"] },
  { k: ["vikas", "cumulative", "विकास"], a: (x) => depositAnswer(x, "vikas") },
  { k: ["prerna", "250", "प्रेरणा"], a: (x) => depositAnswer(x, "prerna") },
  { k: ["short term", "short", "days", "46", "90 days", "अल्प", "अल्प मुदत"], a: (x) => depositAnswer(x, "short") },
  { k: ["damduppat", "double", "doubles", "dam duppat", "twice", "2x", "दामदुप्पट", "दुप्पट"], a: (x) => depositAnswer(x, "damduppat") },
  { k: ["cash certificate", "certificate", "7900", "6900", "79000", "69000", "कॅश", "सर्टिफिकेट"], a: (x) => depositAnswer(x, "cash") },
  {
    k: ["daily", "doorstep", "door to door", "agent", "collection", "griha", "sanchayani", "pigmy", "दैनंदिन", "घरपोच", "प्रतिनिधी", "गृह संचयनी", "संचयनी", "डोअर"],
    a: (x) => `<p>${x.c.doorIntro}</p>${ul([x.c.doorGriha, x.c.doorDaily])}<p>${x.c.doorCall}</p>`,
    chips: ["branches"],
  },
  {
    k: ["saving account", "savings account", "saving", "savings", "open account", "account opening", "minimum balance", "बचत खाते", "खाते", "बचत"],
    a: (x) => `<p>${x.c.savings}</p><p>${x.c.savingsRate} ${tel(x.site.branches[0].phones[0])}.</p>`,
    chips: ["docs", "member"],
  },
  {
    k: ["gold", "jewellery", "jewelry", "ornament", "ornaments", "sona", "सोने", "सोन्याचे", "सोनं", "दागिने", "सोने तारण"],
    a: (x) => {
      const g = x.site.loans.find((l) => l.id === "gold")!;
      return `<p>${x.c.goldIntro}</p>${ul(g.points!)}${link(lp(x.lang, "/loans/#gold"), x.c.goldDetails)}`;
    },
    chips: ["otherLoans", "emi"],
  },
  {
    k: ["loan", "loans", "borrow", "credit", "finance", "emi", "कर्ज", "कर्जे", "हप्ता"],
    a: (x) =>
      `<p>${x.c.loansIntro}</p>${ul(x.site.loans.map((l) => `<b>${l.name}</b> — ${l.summary}`))}<p>${x.c.loansRate}</p>${link(
        lp(x.lang, "/loans/"),
        x.c.exploreLoans
      )}`,
    chips: ["rules", "gold", "emi"],
  },
  { k: ["home loan", "housing", "house", "flat", "home", "गृह कर्ज", "घर", "फ्लॅट"], a: (x) => loanAnswer(x, "home") },
  { k: ["business", "shop", "trader", "working capital", "vyavsay", "व्यवसाय", "धंदा", "दुकान", "व्यापार"], a: (x) => loanAnswer(x, "business") },
  { k: ["vehicle", "rickshaw", "auto", "car", "bike", "two wheeler", "scooter", "वाहन", "रिक्षा", "गाडी", "कार"], a: (x) => loanAnswer(x, "vehicle") },
  {
    k: ["women", "woman", "mahila", "bachat gat", "self help", "shg", "joint liability", "jlg", "group loan", "महिला", "बचत गट", "बचतगट"],
    a: (x) => `<p>${x.c.shg1}</p><p>${x.c.shg2}</p>${link(lp(x.lang, "/loans/#shg"), x.c.learnMore)}`,
  },
  { k: ["property", "mortgage", "मालमत्ता", "जागा"], a: (x) => loanAnswer(x, "property") },
  { k: ["personal loan", "personal", "guarantor", "surety", "वैयक्तिक", "जामीन", "जामिनकी"], a: (x) => loanAnswer(x, "personal") },
  { k: ["against deposit", "against fd", "loan on fd", "lad", "ठेव तारण"], a: (x) => loanAnswer(x, "fd") },
  {
    k: ["eligibility", "eligible", "rules", "condition", "conditions", "criteria", "qualify", "apply", "पात्रता", "नियम", "अटी"],
    a: (x) => `<p>${x.c.rulesIntro}</p>${ul(x.site.loanRules)}`,
    chips: ["docs"],
  },
  {
    k: ["document", "documents", "kyc", "papers", "proof", "aadhaar", "aadhar", "pan", "required", "कागदपत्र", "कागदपत्रे", "केवायसी", "आधार", "पॅन", "पुरावा"],
    a: (x) => `<p>${x.c.kycIntro}</p>${ul(x.site.kyc)}`,
  },
  {
    k: ["member", "membership", "join", "become", "share", "shares", "sabhasad", "सभासद", "सदस्य", "सभासदत्व"],
    a: (x) => `<p>${x.c.member}</p>`,
    chips: ["docs", "branches"],
  },
  {
    k: ["branch", "branches", "address", "location", "where", "office", "nearest", "near", "visit", "map", "directions", "शाखा", "पत्ता", "कुठे", "कार्यालय", "जवळ", "नकाशा"],
    a: (x) =>
      `<p>${x.c.branchesIntro}</p>${ul(x.site.branches.map((b) => `<b>${b.name}</b> (${b.area}) — ${tel(b.phones[0])}`))}<p>${x.c.branchesAsk}</p>`,
  },
  {
    k: ["contact", "phone", "call", "number", "mobile", "email", "mail", "reach", "talk", "manager", "helpline", "संपर्क", "फोन", "नंबर", "मोबाईल", "ईमेल", "व्यवस्थापक"],
    a: (x) =>
      `<p>${x.c.headOfficeLine}: ${tel(x.site.branches[0].phones[0])}, ${tel(x.site.phone)}</p><p>${x.c.chief} — ${
        x.site.chiefManager.name
      }: ${tel(x.site.chiefManager.phone)}</p><p>${x.c.email}: <a href="mailto:${x.site.email}">${x.site.email}</a></p>`,
  },
  {
    k: ["timing", "timings", "time", "hours", "open", "close", "holiday", "sunday", "working", "वेळ", "वेळा", "सुट्टी", "रविवार"],
    a: (x) => `<p>${x.c.timings} ${tel(x.site.branches[0].phones[0])}.</p>`,
    chips: ["branches"],
  },
  {
    k: ["safe", "safety", "secure", "trust", "audit", "rating", "grade", "class", "reliable", "risk", "सुरक्षित", "सुरक्षा", "विश्वास", "लेखापरीक्षण", "ऑडिट"],
    a: (x) => `<p>${x.c.safeIntro}</p>${ul(x.c.safe)}`,
    chips: ["fin"],
  },
  {
    k: ["financial", "financials", "profit", "balance sheet", "annual report", "performance", "growth", "dividend", "turnover", "business", "नफा", "लाभांश", "अहवाल", "आर्थिक", "ताळेबंद"],
    a: (x) => `<p>${x.c.finIntro}</p>${ul(x.c.fin)}${link(lp(x.lang, "/about/#financials"), x.c.seeMore)}`,
  },
  {
    k: ["about", "history", "founder", "founded", "chairman", "since", "who", "sahayog", "board", "director", "directors", "अध्यक्ष", "संस्थापक", "संचालक", "माहिती", "इतिहास", "सहयोग"],
    a: (x) => `<p>${x.c.about}</p>${link(lp(x.lang, "/about/"), x.c.aboutLink)}`,
  },
  {
    k: ["calculator", "calculate", "maturity", "how much will i get", "कॅल्क्युलेटर", "हिशोब", "मुदतपूर्ती"],
    a: (x) =>
      `<p>${x.c.calcIntro}</p>${ul([
        `<a href="${lp(x.lang, "/deposits/#calculator")}">${x.c.calcDep}</a>`,
        `<a href="${lp(x.lang, "/loans/#emi")}">${x.c.calcEmi}</a>`,
      ])}`,
  },
  {
    k: ["thank", "thanks", "thank you", "dhanyavad", "ok", "okay", "great", "bye", "धन्यवाद", "आभार", "ठीक"],
    a: (x) => `<p>${x.c.thanks}</p>`,
    chips: ["rates", "loans", "contact"],
  },
];

/** Generic words count for less, so "gold loan interest" is about gold, not rates. */
const WEAK = new Set([
  "rate", "rates", "interest", "deposit", "deposits", "scheme", "schemes", "invest", "investment", "best",
  "highest", "return", "returns", "loan", "loans", "credit", "finance", "time", "open", "near", "where", "who",
  "number", "required", "class", "business", "home", "monthly", "days",
  "व्याज", "ठेव", "योजना", "कर्ज", "माहिती", "सहयोग", "जवळ", "खाते",
]);

/** Topics the society does not offer. Answering these from a near match would mislead. */
const OUT_OF_SCOPE =
  /\b(insurance|credit card|debit card|mutual fund|stock|share market|crypto|bitcoin|forex|upi|net ?banking|mobile app|locker|demat|nri)\b|विमा|इन्शुरन्स|लॉकर|क्रेडिट कार्ड|शेअर बाजार|म्युच्युअल/;

const isDevanagari = (s: string) => /[ऀ-ॿ]/.test(s);

/* ----------------------------- API ----------------------------- */
function ctx(lang: Lang): Ctx {
  return { lang, site: getSite(lang), c: localizeCopy(lang) };
}

const chips = (keys: ChipKey[] | undefined, lang: Lang) => keys?.map((k) => localize(CHIPS[k].label, lang));

/** Maps a chip label (in either language) back to its query. */
export function chipQuery(label: string) {
  const hit = Object.values(CHIPS).find((ch) => ch.label.en === label || ch.label.mr === label);
  return hit?.q ?? label;
}

export function welcome(lang: Lang): Reply {
  const x = ctx(lang);
  return { html: `<p>${x.c.welcome1}</p><p>${x.c.welcome2}</p>`, chips: chips(["rates", "senior", "gold", "branches", "docs"], lang) };
}

export function fallback(lang: Lang): Reply {
  const x = ctx(lang);
  return {
    html: `<p>${x.c.fallback} ${tel(x.site.branches[0].phones[0])} ${x.c.or} ${tel(x.site.phone)}, ${x.c.orEmail} <a href="mailto:${x.site.email}">${x.site.email}</a>.</p>`,
    chips: chips(["rates", "loans", "contact"], lang),
  };
}

export function reply(input: string, lang: Lang): Reply {
  const q = " " + input.toLowerCase().replace(/[^a-z0-9.\sऀ-ॿ]/g, " ").replace(/\s+/g, " ").trim() + " ";
  const x = ctx(lang);

  if (OUT_OF_SCOPE.test(q)) return fallback(lang);

  // A specific branch, named in English or Marathi.
  const enBranches = getSite("en").branches;
  const mrBranches = getSite("mr").branches;
  const hit = enBranches.findIndex((b, i) => q.includes(" " + b.name.toLowerCase()) || q.includes(mrBranches[i].name));
  if (hit >= 0) return { html: branchAnswer(x, x.site.branches[hit]) };

  let best: Intent | null = null;
  let bestScore = 0;
  for (const it of INTENTS) {
    let score = 0;
    for (const k of it.k) {
      // Marathi words take suffixes (कर्जाची, ठेवीवर), so match them as substrings.
      const matched = isDevanagari(k) ? q.includes(k) : q.includes(` ${k} `) || (k.length > 4 && q.includes(k));
      if (matched) score += WEAK.has(k) ? 1 : k.split(" ").length * 2 + (k.length > 6 ? 1 : 0);
    }
    if (score > bestScore) {
      bestScore = score;
      best = it;
    }
  }
  return best ? { html: best.a(x), chips: chips(best.chips, lang) } : fallback(lang);
}
