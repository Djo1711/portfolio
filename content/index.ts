import { en } from "./en";
import { fr } from "./fr";
import type { Locale, SiteContent } from "./types";

export const contentByLocale: Record<Locale, SiteContent> = { en, fr };

export function getContent(locale: Locale): SiteContent {
  return contentByLocale[locale];
}
