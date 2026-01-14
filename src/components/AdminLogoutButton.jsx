"use client";

import { useEffect, useState } from "react";
import { t, DEFAULT_LOCALE } from "@/lib/i18n";
import { getLocaleFromDocument } from "@/lib/i18nClient";

export default function AdminLogoutButton() {
  const [loading, setLoading] = useState(false);
  const [locale, setLocale] = useState(DEFAULT_LOCALE);

  useEffect(() => {
    setLocale(getLocaleFromDocument());
  }, []);

  async function onLogout() {
    setLoading(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      window.location.href = "/admin/login";
    }
  }

  return (
    <button
      type="button"
      onClick={onLogout}
      disabled={loading}
      className="rounded-full border border-brand-line bg-white px-5 py-2.5 text-sm font-semibold text-brand-navy hover:bg-brand-surface disabled:opacity-60"
    >
      {loading ? t(locale, "admin_logging_out") : t(locale, "admin_logout")}
    </button>
  );
}
