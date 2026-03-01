/**
 * Quick Add templates: click to fill input with a suggested phrase.
 * User can edit before parsing/saving.
 */

export interface QuickAddTemplate {
  id: string;
  labelEn: string;
  labelAr: string;
  /** Suggested phrase to insert, e.g. "Spent 0.700 on breakfast" */
  phrase: string;
}

export const QUICK_ADD_TEMPLATES: QuickAddTemplate[] = [
  { id: "breakfast", labelEn: "Breakfast", labelAr: "إفطار", phrase: "Spent 0.700 on breakfast" },
  { id: "grocery", labelEn: "Grocery", labelAr: "بقالة", phrase: "Spent 0 on grocery" },
  { id: "transport", labelEn: "Transport", labelAr: "مواصلات", phrase: "Spent 0 on transport" },
  { id: "training", labelEn: "Training income", labelAr: "دخل تدريب", phrase: "Earned 3 BHD from run" },
  { id: "coffee", labelEn: "Coffee", labelAr: "قهوة", phrase: "Spent 0.500 on coffee" },
  { id: "freelance", labelEn: "Freelance", labelAr: "عمل حر", phrase: "Earned 0 BHD freelance" },
];
