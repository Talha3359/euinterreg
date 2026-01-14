"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { loginSchema, signupSchema } from "@/lib/validators";
import { t, DEFAULT_LOCALE } from "@/lib/i18n";
import { getLocaleFromDocument } from "@/lib/i18nClient";

export default function AuthForm({ mode }) {
  const isSignup = mode === "signup";
  const schema = isSignup ? signupSchema : loginSchema;

  const [locale, setLocale] = useState(DEFAULT_LOCALE);

  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const parsed = useMemo(() => schema.safeParse(values), [schema, values]);

  const fieldErrors = useMemo(() => {
    if (parsed.success) return {};
    const errs = {};
    for (const issue of parsed.error.issues || []) {
      const key = issue.path && issue.path.length ? String(issue.path[0]) : "form";
      if (!errs[key]) errs[key] = issue.message;
    }
    return errs;
  }, [parsed]);

  const canSubmit = parsed.success && !submitting;

  useEffect(() => {
    setLocale(getLocaleFromDocument());
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setServerError("");
    setTouched({ name: true, email: true, password: true });

    const nowParsed = schema.safeParse(values);
    if (!nowParsed.success) return;

    setSubmitting(true);
    try {
      const res = await fetch(isSignup ? "/api/auth/signup" : "/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nowParsed.data),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setServerError(data?.error || "Something went wrong");
        setSubmitting(false);
        return;
      }

      const params = new URLSearchParams(window.location.search);
      const next = params.get("next") || "/dashboard";
      window.location.href = next;
    } catch (err) {
      setServerError("Network error. Please try again.");
      setSubmitting(false);
    }
  }

  function setField(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  function markTouched(field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="w-full max-w-md rounded-3xl border border-brand-line bg-white p-6 shadow-soft"
    >
      <h1 className="text-2xl font-semibold tracking-tight text-brand-navy">
        {isSignup ? t(locale, "auth_signup_title") : t(locale, "auth_login_title")}
      </h1>
      <p className="mt-2 text-sm text-brand-navy/70">
        {isSignup
          ? t(locale, "auth_signup_subtitle")
          : t(locale, "auth_login_subtitle")}
      </p>

      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        {isSignup ? (
          <div>
            <label className="text-sm font-medium text-brand-navy/80">{t(locale, "auth_name")}</label>
            <input
              value={values.name}
              onChange={(e) => setField("name", e.target.value)}
              onBlur={() => markTouched("name")}
              className="mt-2 w-full rounded-xl border border-brand-line bg-brand-surface px-4 py-3 text-sm text-brand-navy outline-none focus:border-brand-blue/40"
              placeholder={t(locale, "auth_name_placeholder")}
              autoComplete="name"
            />
            {touched.name && fieldErrors.name ? (
              <p className="mt-2 text-sm text-red-300">{fieldErrors.name}</p>
            ) : null}
          </div>
        ) : null}

        <div>
          <label className="text-sm font-medium text-brand-navy/80">{t(locale, "auth_email")}</label>
          <input
            value={values.email}
            onChange={(e) => setField("email", e.target.value)}
            onBlur={() => markTouched("email")}
            className="mt-2 w-full rounded-xl border border-brand-line bg-brand-surface px-4 py-3 text-sm text-brand-navy outline-none focus:border-brand-blue/40"
            placeholder={t(locale, "auth_email_placeholder")}
            autoComplete="email"
            inputMode="email"
          />
          {touched.email && fieldErrors.email ? (
            <p className="mt-2 text-sm text-red-300">{fieldErrors.email}</p>
          ) : null}
        </div>

        <div>
          <label className="text-sm font-medium text-brand-navy/80">{t(locale, "auth_password")}</label>
          <input
            value={values.password}
            onChange={(e) => setField("password", e.target.value)}
            onBlur={() => markTouched("password")}
            className="mt-2 w-full rounded-xl border border-brand-line bg-brand-surface px-4 py-3 text-sm text-brand-navy outline-none focus:border-brand-blue/40"
            placeholder={
              isSignup
                ? t(locale, "auth_password_placeholder_signup")
                : t(locale, "auth_password_placeholder_login")
            }
            type="password"
            autoComplete={isSignup ? "new-password" : "current-password"}
          />
          {touched.password && fieldErrors.password ? (
            <p className="mt-2 text-sm text-red-300">{fieldErrors.password}</p>
          ) : null}
        </div>

        {serverError ? (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {serverError}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={!canSubmit}
          className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-white hover:bg-brand-navy2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting
            ? isSignup
              ? t(locale, "auth_creating")
              : t(locale, "auth_logging_in")
            : isSignup
              ? t(locale, "auth_create_account")
              : t(locale, "auth_log_in")}
        </button>

        <div className="pt-2 text-center text-sm text-brand-navy/70">
          {isSignup ? (
            <a href="/login" className="font-semibold text-brand-blue hover:underline">
              {t(locale, "auth_have_account")}
            </a>
          ) : (
            <a href="/signup" className="font-semibold text-brand-blue hover:underline">
              {t(locale, "auth_new_here")}
            </a>
          )}
        </div>
      </form>
    </motion.div>
  );
}
