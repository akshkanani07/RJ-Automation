export const supportedLocales = ["en"] as const;
export type Locale = (typeof supportedLocales)[number];
export const defaultLocale: Locale = "en";

const dictionaries = {
  en: {
    brand: "RJ Automation",
    navigation: {
      services: "Services",
      process: "How it works",
      work: "Work",
      about: "About",
      contact: "Contact",
    },
  },
} as const;

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
