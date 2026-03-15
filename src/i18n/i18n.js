import { TRANSLATIONS } from "./translations.js";

export const DEFAULT_LOCALE = "en";
export const LOCALES = Object.keys(TRANSLATIONS);

export function createTranslator(locale) {
  const dict = TRANSLATIONS[locale] ?? TRANSLATIONS[DEFAULT_LOCALE];
  return function t(key) {
    return dict[key] ?? key;
  };
}
