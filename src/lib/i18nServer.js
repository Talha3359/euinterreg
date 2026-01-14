import { cookies } from "next/headers";
import { DEFAULT_LOCALE, LOCALE_COOKIE, normalizeLocale } from "@/lib/i18n";

export function getLocaleFromCookies(cookieStore) {
  const store = cookieStore || cookies();
  const value = store.get(LOCALE_COOKIE)?.value;
  return normalizeLocale(value || DEFAULT_LOCALE);
}
