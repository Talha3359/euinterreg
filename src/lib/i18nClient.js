import { DEFAULT_LOCALE, LOCALE_COOKIE, normalizeLocale } from "@/lib/i18n";

export function getLocaleFromDocument() {
  if (typeof document === "undefined") return DEFAULT_LOCALE;
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${LOCALE_COOKIE.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&")}=([^;]*)`)
  );
  const value = match ? decodeURIComponent(match[1]) : DEFAULT_LOCALE;
  return normalizeLocale(value || DEFAULT_LOCALE);
}
