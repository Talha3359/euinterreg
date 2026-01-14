"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { t, DEFAULT_LOCALE } from "@/lib/i18n";
import { getLocaleFromDocument } from "@/lib/i18nClient";

export default function AdminLoginForm() {
  const [values, setValues] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [locale, setLocale] = useState(DEFAULT_LOCALE);

  useEffect(() => {
    setLocale(getLocaleFromDocument());
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: values.email,
          password: values.password,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data?.error || "Unable to sign in");
        setLoading(false);
        return;
      }

      const params = new URLSearchParams(window.location.search);
      const next = params.get("next") || "/admin/dashboard";
      window.location.href = next;
    } catch (e2) {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="w-full max-w-md rounded-3xl border border-brand-line bg-white p-6 shadow-soft"
    >
      <h1 className="text-2xl font-semibold tracking-tight text-brand-navy">
        {t(locale, "admin_portal_title")}
      </h1>
      <p className="mt-2 text-sm text-brand-navy/70">
        {t(locale, "admin_portal_subtitle")}
      </p>

      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        <div>
          <label className="text-sm font-medium text-brand-navy/80">{t(locale, "auth_email")}</label>
          <input
            value={values.email}
            onChange={(e) => setValues((p) => ({ ...p, email: e.target.value }))}
            className="mt-2 w-full rounded-xl border border-brand-line bg-brand-surface px-4 py-3 text-sm text-brand-navy outline-none focus:border-brand-blue/40"
            placeholder={t(locale, "auth_email")}
            autoComplete="username"
            inputMode="email"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-brand-navy/80">{t(locale, "auth_password")}</label>
          <input
            value={values.password}
            onChange={(e) => setValues((p) => ({ ...p, password: e.target.value }))}
            className="mt-2 w-full rounded-xl border border-brand-line bg-brand-surface px-4 py-3 text-sm text-brand-navy outline-none focus:border-brand-blue/40"
            placeholder={t(locale, "auth_password")}
            type="password"
            autoComplete="current-password"
          />
        </div>

        {error ? (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-white hover:bg-brand-navy2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? t(locale, "admin_signing_in") : t(locale, "admin_sign_in")}
        </button>
      </form>
    </motion.div>
  );
}
