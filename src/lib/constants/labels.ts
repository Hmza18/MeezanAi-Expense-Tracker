import { t, type Locale } from "@/lib/i18n/translations";

export type { Locale };

/** App-only label keys (login, dashboard, transactions, etc.). Use getLabel for backward compatibility. */
const appLabelKeys = [
  "appName", "login", "email", "password", "forgotPassword", "dashboard", "addTransaction",
  "viewAll", "income", "expense", "balance", "totalIncome", "totalExpense", "transactions",
  "amount", "category", "date", "note", "merchant", "parse", "save", "type", "signOut",
  "magicLink", "from", "to", "all", "loading", "noTransactions", "savedRedirecting",
  "previewConfirm", "merchantOptional", "merchantName", "notePlaceholder", "enterEmailFirst",
  "checkEmail", "failedParse", "networkError", "failedSave", "disciplineScore",
  "excellentDiscipline", "goodControl", "needsImprovement", "spendingTooAggressive",
  "monthlyInsight", "youSpentMostOn", "savingsRateThisMonth", "spendingIncreased",
  "spendingDecreased", "transactionCountThisMonth", "backToLanding",
  "signUp", "signingIn", "creatingAccount", "userAlreadyExists", "invalidEmail", "passwordMinLength",
  "startPageTitle", "startPageSubtitle", "startPlaceholder", "recordTransaction", "signInToRecord",
  "transactionRecorded", "goToDashboard", "addAnother",
  "continueWithGoogle", "redirectingToGoogle", "googleSignInFailed",
] as const;

export type LabelKey = (typeof appLabelKeys)[number];

export function getLabel(key: LabelKey, locale: Locale = "en"): string {
  return t(locale, key);
}
