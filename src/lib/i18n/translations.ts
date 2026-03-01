/**
 * Central i18n dictionary for marketing pages and common UI labels.
 * English + Arabic. Use t(locale, key) or useT() in components.
 */

export type Locale = "en" | "ar";

export const translations = {
  // ——— App / common (used in login, dashboard, app nav) ———
  appName: { en: "Meezan", ar: "ميزان" },
  login: { en: "Sign in", ar: "تسجيل الدخول" },
  email: { en: "Email", ar: "البريد الإلكتروني" },
  password: { en: "Password", ar: "كلمة المرور" },
  forgotPassword: { en: "Forgot password?", ar: "نسيت كلمة المرور؟" },
  continueWithGoogle: { en: "Continue with Google", ar: "متابعة باستخدام Google" },
  redirectingToGoogle: { en: "Redirecting to Google…", ar: "جاري التحويل إلى Google…" },
  googleSignInFailed: {
    en: "Could not sign in with Google. Please try again.",
    ar: "تعذّر تسجيل الدخول باستخدام Google. حاول مرة أخرى.",
  },
  dashboard: { en: "Dashboard", ar: "لوحة التحكم" },
  addTransaction: { en: "Add transaction", ar: "إضافة معاملة" },
  viewAll: { en: "View all", ar: "عرض الكل" },
  income: { en: "Income", ar: "إيرادات" },
  expense: { en: "Expense", ar: "مصروفات" },
  balance: { en: "Balance", ar: "الرصيد" },
  totalIncome: { en: "Total income", ar: "إجمالي الإيرادات" },
  totalExpense: { en: "Total expense", ar: "إجمالي المصروفات" },
  transactions: { en: "Transactions", ar: "المعاملات" },
  amount: { en: "Amount (BHD)", ar: "المبلغ (د.ب)" },
  category: { en: "Category", ar: "الفئة" },
  date: { en: "Date", ar: "التاريخ" },
  note: { en: "Note", ar: "ملاحظة" },
  merchant: { en: "Merchant", ar: "التاجر" },
  parse: { en: "Parse", ar: "تحليل" },
  save: { en: "Save", ar: "حفظ" },
  type: { en: "Type", ar: "النوع" },
  signOut: { en: "Sign out", ar: "تسجيل الخروج" },
  magicLink: { en: "Send magic link", ar: "إرسال رابط الدخول" },
  from: { en: "From", ar: "من" },
  to: { en: "To", ar: "إلى" },
  all: { en: "All", ar: "الكل" },
  loading: { en: "Loading…", ar: "جاري التحميل…" },
  noTransactions: { en: "No transactions", ar: "لا توجد معاملات" },
  savedRedirecting: { en: "Saved. Redirecting…", ar: "تم الحفظ. جاري التحويل…" },
  previewConfirm: { en: "Preview — confirm and save", ar: "معاينة — تأكيد وحفظ" },
  merchantOptional: { en: "Merchant (optional)", ar: "التاجر (اختياري)" },
  merchantName: { en: "Merchant name", ar: "اسم التاجر" },
  notePlaceholder: { en: "Note", ar: "ملاحظة" },
  enterEmailFirst: { en: "Enter your email first.", ar: "أدخل بريدك الإلكتروني أولاً." },
  checkEmail: { en: "Check your email for the sign-in link.", ar: "تحقق من بريدك للحصول على رابط الدخول." },
  failedParse: { en: "Failed to parse", ar: "فشل التحليل" },
  networkError: { en: "Network error", ar: "خطأ في الشبكة" },
  failedSave: { en: "Failed to save", ar: "فشل الحفظ" },
  disciplineScore: { en: "Discipline Score", ar: "درجة الانضباط" },
  excellentDiscipline: { en: "Excellent discipline", ar: "انضباط ممتاز" },
  goodControl: { en: "Good control", ar: "تحكم جيد" },
  needsImprovement: { en: "Needs improvement", ar: "يحتاج تحسيناً" },
  spendingTooAggressive: { en: "Spending too aggressive", ar: "إنفاق مفرط" },
  monthlyInsight: { en: "Monthly insight", ar: "لمحة الشهر" },
  youSpentMostOn: { en: "You spent most on {category} ({pct}%).", ar: "الأكثر إنفاقاً على {category} ({pct}%)." },
  savingsRateThisMonth: { en: "Savings rate this month: {pct}%.", ar: "نسبة الادخار هذا الشهر: {pct}%." },
  spendingIncreased: { en: "Spending increased {pct}% vs last month.", ar: "الإنفاق زاد {pct}% عن الشهر الماضي." },
  spendingDecreased: { en: "Spending decreased {pct}% vs last month.", ar: "الإنفاق انخفض {pct}% عن الشهر الماضي." },
  transactionCountThisMonth: { en: "{count} transactions this month", ar: "{count} معاملة هذا الشهر" },
  backToLanding: { en: "Back to home", ar: "العودة للرئيسية" },
  signUp: { en: "Sign up", ar: "إنشاء حساب" },
  signingIn: { en: "Signing in…", ar: "جاري تسجيل الدخول…" },
  creatingAccount: { en: "Creating account…", ar: "جاري إنشاء الحساب…" },
  userAlreadyExists: { en: "An account with this email already exists. Sign in instead.", ar: "يوجد حساب بهذا البريد. سجّل الدخول بدلاً من ذلك." },
  invalidEmail: { en: "Please enter a valid email address.", ar: "أدخل بريداً إلكترونياً صحيحاً." },
  passwordMinLength: { en: "Password must be at least 6 characters.", ar: "كلمة المرور 6 أحرف على الأقل." },

  // ——— Start page ———
  startPageTitle: { en: "Begin With One Entry.", ar: "ابدأ بمعاملة واحدة." },
  startPageSubtitle: { en: "Track your first transaction and take control.", ar: "سجّل أول معاملة وتولّ زمام الأمور." },
  startPlaceholder: { en: "Spent 0.700 on breakfast", ar: "أنفقت 0.700 على الإفطار" },
  recordTransaction: { en: "Record Transaction", ar: "تسجيل المعاملة" },
  signInToRecord: { en: "Sign in to record transactions", ar: "سجّل الدخول لتسجيل المعاملات" },
  transactionRecorded: { en: "Transaction recorded.", ar: "تم تسجيل المعاملة." },
  goToDashboard: { en: "Go to Dashboard", ar: "لوحة التحكم" },
  addAnother: { en: "Add another", ar: "إضافة أخرى" },

  // ——— Nav / footer ———
  navFeatures: { en: "Features", ar: "الميزات" },
  navPricing: { en: "Pricing", ar: "الأسعار" },
  navAbout: { en: "About", ar: "من نحن" },
  navContact: { en: "Contact", ar: "اتصل بنا" },
  navPrivacy: { en: "Privacy", ar: "الخصوصية" },
  navTerms: { en: "Terms", ar: "الشروط" },
  navStart: { en: "Start", ar: "ابدأ" },
  footerRights: { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },

  // ——— Landing ———
  heroTitle: { en: "Balance for every fils.", ar: "توازن لكل فلس." },
  heroSubtitle: { en: "Meezan tracks what you spend and earn — then turns it into clarity and discipline, privately.", ar: "ميزان يتتبع ما تنفقه وتكسبه — ثم يحوّله إلى وضوح وانضباط، بخصوصية." },
  startTracking: { en: "Start tracking", ar: "ابدأ التتبع" },
  exploreFeatures: { en: "Explore features", ar: "استكشف الميزات" },

  // ——— Feature grid (landing) ———
  featureCapture: { en: "Capture", ar: "التقاط" },
  featureCaptureDesc: { en: "Log spending and income in plain language. Meezan understands amounts and categories so you don't have to think about forms.", ar: "سجّل المصروفات والإيرادات بلغة بسيطة. ميزان يفهم المبالغ والفئات دون الحاجة للنماذج." },
  featureClarity: { en: "Clarity", ar: "الوضوح" },
  featureClarityDesc: { en: "See monthly totals and history at a glance. One place for your money story, without spreadsheets or guesswork.", ar: "شاهد الإجماليات الشهرية والسجل في لمحة. مكان واحد لقصة أموالك، بدون جداول أو تخمين." },
  featureDiscipline: { en: "Discipline", ar: "الانضباط" },
  featureDisciplineDesc: { en: "Build consistent habits. Track every fils, review regularly, and keep your finances in balance — the way you intend.", ar: "ابنِ عادات ثابتة. تتبع كل فلس، راجع بانتظام، وحافظ على توازن مالك — كما تنوي." },
  featuresHeading: { en: "Features", ar: "الميزات" },

  // ——— How it works ———
  howItWorks: { en: "How it works", ar: "كيف يعمل" },
  step1Title: { en: "Write it", ar: "اكتبه" },
  step1Desc: { en: "Spent 0.700 on breakfast", ar: "أنفقت 0.700 على الإفطار" },
  step2Title: { en: "Confirm it", ar: "أكدّه" },
  step2Desc: { en: "Meezan organizes it", ar: "ميزان ينظّمه" },
  step3Title: { en: "See the balance", ar: "شاهد التوازن" },
  step3Desc: { en: "Monthly totals and history", ar: "الإجماليات الشهرية والسجل" },

  // ——— Trust & privacy ———
  trustHeading: { en: "Trust & privacy", ar: "الثقة والخصوصية" },
  trustPrivate: { en: "Private by default", ar: "خاص افتراضياً" },
  trustRLS: { en: "Row-level security", ar: "أمان على مستوى الصف" },
  trustNoSell: { en: "No selling your data", ar: "لا نبيع بياناتك" },

  // ——— CTA ———
  ctaHeading: { en: "Ready to find your balance?", ar: "مستعد لإيجاد توازنك؟" },
  ctaSubtitle: { en: "Start tracking in seconds. No credit card required.", ar: "ابدأ التتبع في ثوانٍ. لا حاجة لبطاقة ائتمان." },

  // ——— Features page ———
  featuresPageTitle: { en: "Features", ar: "الميزات" },
  featuresPageSubtitle: { en: "Capture, clarify, and stay disciplined — with privacy at the core.", ar: "التقط، وضّح، وحافظ على الانضباط — مع الخصوصية في القلب." },
  featureCaptureLongDesc: { en: "Log spending and income in plain language. Type \"Spent 0.700 on breakfast\" and Meezan parses amount and category. No forms, no guesswork.", ar: "سجّل المصروفات والإيرادات بلغة بسيطة. اكتب \"أنفقت 0.700 على الإفطار\" وميزان يحلل المبلغ والفئة. بدون نماذج أو تخمين." },
  featureClarityLongDesc: { en: "See monthly totals and full history in one place. Income, expenses, and balance at a glance so you always know where you stand.", ar: "شاهد الإجماليات الشهرية والسجل الكامل في مكان واحد. الإيرادات والمصروفات والرصيد في لمحة واحدة." },
  featureDisciplineLongDesc: { en: "Build consistent habits. Track every fils, review regularly, and keep your finances in balance — the way you intend.", ar: "ابنِ عادات ثابتة. تتبع كل فلس، راجع بانتظام، وحافظ على توازن مالك — كما تنوي." },
  featurePrivacyTitle: { en: "Privacy", ar: "الخصوصية" },
  featurePrivacyDesc: { en: "Your data stays yours. Row-level security, private by default, and we never sell your data. Track with confidence.", ar: "بياناتك تبقى ملكك. أمان على مستوى الصف، خاص افتراضياً، ولا نبيع بياناتك أبداً. تتبع بثقة." },
  featureCaptureMock: { en: "Spent 0.700 on breakfast", ar: "أنفقت 0.700 على الإفطار" },
  featureClarityMock: { en: "Monthly summary · Income · Expenses · Balance", ar: "ملخص الشهر · الإيرادات · المصروفات · الرصيد" },
  featureDisciplineMock: { en: "Add → Review → Adjust", ar: "أضف → راجع → عدّل" },
  featurePrivacyMock: { en: "Private · RLS · No selling data", ar: "خاص · أمان · لا بيع للبيانات" },

  // ——— Pricing page ———
  pricingTitle: { en: "Pricing", ar: "الأسعار" },
  pricingSubtitle: { en: "Start free. Upgrade when you need more.", ar: "ابدأ مجاناً. ترقّ عندما تحتاج المزيد." },
  planFree: { en: "Free", ar: "مجاني" },
  planPro: { en: "Pro", ar: "احترافي" },
  priceNow: { en: "Now", ar: "الآن" },
  comingSoon: { en: "Coming soon", ar: "قريباً" },
  priceFreeBHD: { en: "0 BHD", ar: "0 د.ب" },
  freeFeature1: { en: "Unlimited transactions", ar: "معاملات غير محدودة" },
  freeFeature2: { en: "Monthly summary", ar: "ملخص شهري" },
  freeFeature3: { en: "Full history", ar: "سجل كامل" },
  freeFeature4: { en: "Private by default", ar: "خاص افتراضياً" },
  freeFeature5: { en: "Row-level security", ar: "أمان على مستوى الصف" },
  proFeature1: { en: "Everything in Free", ar: "كل ما في المجاني" },
  proFeature2: { en: "Export & reports", ar: "تصدير وتقارير" },
  proFeature3: { en: "Categories & tags", ar: "فئات ووسوم" },
  proFeature4: { en: "Multi-currency (coming)", ar: "عملات متعددة (قريباً)" },
  proFeature5: { en: "Priority support (coming)", ar: "دعم أولوية (قريباً)" },

  // ——— About page ———
  aboutTitle: { en: "About Meezan", ar: "عن ميزان" },
  aboutIntro: { en: "Meezan is my first ever website.", ar: "ميزان هو أول موقع أبنيه على الإطلاق." },
  aboutSpending: { en: "I built it because I realized something simple: I often couldn't remember what I spent money on. Small amounts added up, but I had no clarity. I wasn't being intentional — I was just reacting.", ar: "بنيت ميزان لأني أدركت شيئاً بسيطاً: كثيراً ما لم أستطع تذكر أين أنفقت. المبالغ الصغيرة تراكمت دون وضوح. لم أكن واعياً — كنت أتفاعل فقط." },
  aboutFather: { en: "My father once told me that instead of fixing the symptoms, I should go to the root of the problem. The real issue wasn't money. It was awareness.", ar: "قال لي والدي يوماً: بدل أن تعالج الأعراض، اذهب إلى جذر المشكلة. المشكلة الحقيقية لم تكن المال. كانت الوعي." },
  aboutMeezanRepresents: { en: "Meezan is my attempt to solve that root problem. To track every fils. To build discipline. To create clarity.", ar: "ميزان هو محاولتي لحل تلك المشكلة من جذرها. تتبع كل فلس. بناء الانضباط. خلق الوضوح." },
  aboutJourney: { en: "This project is part of my journey as a young builder learning to create real tools that solve real problems.", ar: "هذا المشروع جزء من رحلتي كشاب يبني ويتعلم صنع أدوات حقيقية لحل مشاكل حقيقية." },
  aboutContactLabel: { en: "If you'd like to connect:", ar: "إن أحببت التواصل:" },
  aboutInstagram: { en: "Instagram: @hamzamahari", ar: "إنستغرام: @hamzamahari" },

  // ——— Privacy page ———
  privacyTitle: { en: "Privacy", ar: "الخصوصية" },
  privacyIntro: { en: "Meezan is built with privacy first. Your transaction data is stored under your account and is not used for advertising or sold to third parties. We use row-level security so that only you can access your own data. For full terms, see our Terms of Service.", ar: "ميزان مبني على الخصوصية أولاً. بيانات معاملاتك مخزنة تحت حسابك ولا تُستخدم للإعلان أو تُباع لجهات ثالثة. نستخدم أماناً على مستوى الصف بحيث أنت فقط من يصل لبياناتك. للشروط الكاملة، راجع شروط الخدمة." },
  privacyContact: { en: "If you have questions about how we handle your data, contact us via the Contact page.", ar: "إن كان لديك أسئلة عن كيفية تعاملنا مع بياناتك، تواصل معنا عبر صفحة اتصل بنا." },

  // ——— Terms page ———
  termsTitle: { en: "Terms of Service", ar: "شروط الخدمة" },
  termsIntro: { en: "By using Meezan you agree to use the service responsibly and in line with applicable laws. We provide the service \"as is\" and do not guarantee uninterrupted availability. We may update these terms from time to time; continued use after changes means you accept the updated terms.", ar: "باستخدام ميزان فإنك توافق على استخدام الخدمة بمسؤولية وفقاً للقوانين المعمول بها. نقدم الخدمة \"كما هي\" ولا نضمن توفراً دون انقطاع. قد نحدّث هذه الشروط من وقت لآخر؛ الاستمرار في الاستخدام بعد التغييرات يعني قبولك الشروط المحدثة." },
  termsPrivacy: { en: "For privacy practices, see our Privacy page. For any questions, use the Contact page.", ar: "لممارسات الخصوصية، راجع صفحة الخصوصية. لأي أسئلة، استخدم صفحة اتصل بنا." },

  // ——— Contact page ———
  contactTitle: { en: "Contact", ar: "اتصل بنا" },
  contactSubtitle: { en: "Questions or feedback? Send us an email.", ar: "أسئلة أو ملاحظات؟ راسلنا بالبريد." },
  contactName: { en: "Name", ar: "الاسم" },
  contactNamePlaceholder: { en: "Your name", ar: "اسمك" },
  contactEmail: { en: "Email", ar: "البريد الإلكتروني" },
  contactEmailPlaceholder: { en: "you@example.com", ar: "you@example.com" },
  contactMessage: { en: "Message", ar: "الرسالة" },
  contactMessagePlaceholder: { en: "Your message...", ar: "رسالتك..." },
  contactFormNote: { en: "Form is for UI only. For now, please email us directly:", ar: "النموذج للواجهة فقط. حالياً، راسلنا مباشرة:" },
  emailUs: { en: "Email us", ar: "راسلنا" },
  contactFormAria: { en: "Contact form", ar: "نموذج الاتصال" },
} as const;

export type TranslationKey = keyof typeof translations;

function interpolate(text: string, vars: Record<string, string>): string {
  let out = text;
  for (const [k, v] of Object.entries(vars)) out = out.replace(new RegExp(`\\{${k}\\}`, "g"), v);
  return out;
}

/**
 * Returns the translated string for the given locale and key.
 * For keys with placeholders (e.g. {category}), pass vars as third argument.
 */
export function t(
  locale: Locale,
  key: TranslationKey,
  vars?: Record<string, string>
): string {
  const raw = translations[key][locale];
  return vars ? interpolate(raw, vars) : raw;
}
