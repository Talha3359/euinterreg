"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { t } from "@/lib/i18n";
import { getLocaleFromDocument } from "@/lib/i18nClient";

const LANGUAGES = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "it", label: "Italiano", flag: "🇮🇹" },
  { code: "pt", label: "Português", flag: "🇵🇹" },
  { code: "nl", label: "Nederlands", flag: "🇳🇱" },
  { code: "pl", label: "Polski", flag: "🇵🇱" },
  { code: "ro", label: "Română", flag: "🇷🇴" },
  { code: "hu", label: "Magyar", flag: "🇭🇺" },
  { code: "cs", label: "Čeština", flag: "🇨🇿" },
  { code: "sk", label: "Slovenčina", flag: "🇸🇰" },
  { code: "bg", label: "Български", flag: "🇧🇬" },
  { code: "hr", label: "Hrvatski", flag: "🇭🇷" },
  { code: "sl", label: "Slovenščina", flag: "🇸🇮" },
  { code: "el", label: "Ελληνικά", flag: "🇬🇷" },
  { code: "sv", label: "Svenska", flag: "🇸🇪" },
  { code: "da", label: "Dansk", flag: "🇩🇰" },
  { code: "fi", label: "Suomi", flag: "🇫🇮" },
  { code: "lt", label: "Lietuvių", flag: "🇱🇹" },
];

const PRODUCTS = [
  { href: "/cortex", label: "Cortex" },
  { href: "/rpc-api", label: "RPC API" },
  { href: "/smart-wallets", label: "Smart Wallets" },
  { href: "/rollups", label: "Rollups" },
  { href: "/nft-api", label: "NFT API" },
  { href: "/webhooks", label: "Webhooks" },
  { href: "/smart-websockets", label: "Websockets" },
  { href: "/transfers-api", label: "Transfers API" },
  { href: "/token-api", label: "Token API" },
  { href: "/bundler", label: "Bundler API" },
  { href: "/gas-manager", label: "Gas Manager API" },
];

const TOP_LINKS = [
  { href: "/docs", key: "nav_docs" },
  { href: "/pricing", key: "nav_pricing" },
  { href: "/company", key: "nav_company" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState(LANGUAGES[0]);

  const locale = selectedLang.code;

  const mobileLinks = useMemo(() => {
    return [
      { href: "/", label: t(locale, "nav_home") },
      { href: "/docs", label: t(locale, "nav_docs") },
      { href: "/pricing", label: t(locale, "nav_pricing") },
      { href: "/company", label: t(locale, "nav_company") },
      { href: "/admin/login", label: t(locale, "nav_admin_portal") },
      ...PRODUCTS,
      { href: "/login", label: t(locale, "nav_login") },
      { href: "/signup", label: t(locale, "nav_signup") },
    ];
  }, [locale]);

  useEffect(() => {
    const initial = getLocaleFromDocument();
    const match = LANGUAGES.find((l) => l.code === initial) || LANGUAGES[0];
    setSelectedLang(match);
  }, []);

  async function persistLocale(nextLocale) {
    try {
      await fetch("/api/i18n/locale", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale: nextLocale }),
      });
    } finally {
      window.location.reload();
    }
  }

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setProductsOpen(false);
        setLangOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-line bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative h-12 w-12">
              <Image 
                src="/logo.png" 
                alt="EU Interreg" 
                fill 
                className="object-contain"
                priority
              />
            </div>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <div className="relative">
              <button
                type="button"
                className="text-sm font-medium text-brand-navy/80 hover:text-brand-navy"
                onClick={() => setProductsOpen((v) => !v)}
                aria-expanded={productsOpen}
                aria-haspopup="true"
              >
                {t(locale, "nav_products")}
              </button>
              {productsOpen ? (
                <div
                  className="absolute left-0 mt-3 w-[340px] rounded-2xl border border-brand-line bg-white p-3 shadow-soft"
                  onMouseLeave={() => setProductsOpen(false)}
                >
                  <div className="grid grid-cols-2 gap-1">
                    {PRODUCTS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="rounded-xl px-3 py-2 text-sm text-brand-navy/80 hover:bg-brand-surface hover:text-brand-navy"
                        onClick={() => setProductsOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            {TOP_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-brand-navy/80 hover:text-brand-navy"
              >
                {t(locale, item.key)}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div className="relative">
            <button
              type="button"
              className="flex items-center gap-2 rounded-full border border-brand-line px-3 py-2 text-sm font-medium text-brand-navy/80 hover:bg-brand-surface hover:text-brand-navy"
              onClick={() => setLangOpen((v) => !v)}
              aria-expanded={langOpen}
              aria-haspopup="true"
            >
              <span className="text-base">{selectedLang.flag}</span>
              <span>{selectedLang.code.toUpperCase()}</span>
              <svg
                className={`h-4 w-4 transition-transform ${langOpen ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {langOpen ? (
              <div
                className="absolute right-0 mt-2 max-h-80 w-48 overflow-y-auto rounded-2xl border border-brand-line bg-white p-2 shadow-soft"
                onMouseLeave={() => setLangOpen(false)}
              >
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm hover:bg-brand-surface ${
                      selectedLang.code === lang.code
                        ? "bg-brand-surface font-medium text-brand-navy"
                        : "text-brand-navy/80"
                    }`}
                    onClick={() => {
                      setSelectedLang(lang);
                      setLangOpen(false);
                      persistLocale(lang.code);
                    }}
                  >
                    <span className="text-base">{lang.flag}</span>
                    <span>{lang.label}</span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <Link
            href="/admin/login"
            className="rounded-full px-4 py-2 text-sm font-medium text-brand-navy/80 hover:text-brand-navy"
          >
            {t(locale, "nav_admin_portal")}
          </Link>
          <Link
            href="/login"
            className="rounded-full px-4 py-2 text-sm font-medium text-brand-navy/80 hover:text-brand-navy"
          >
            {t(locale, "nav_login")}
          </Link>
          <Link
            href="/signup"
            className="rounded-full bg-brand-navy px-4 py-2 text-sm font-semibold text-white hover:bg-brand-navy2"
          >
            {t(locale, "nav_signup")}
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl border border-brand-line bg-brand-surface px-3 py-2 text-sm font-medium text-brand-navy md:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          {t(locale, "nav_menu")}
        </button>
      </div>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 bg-brand-navy/40 backdrop-blur md:hidden">
          <div className="absolute right-0 top-0 h-full w-full max-w-sm border-l border-brand-line bg-white">
            <div className="flex items-center justify-between px-4 py-4">
              <div className="relative h-10 w-10">
                <Image 
                  src="/logo.png" 
                  alt="EU Interreg" 
                  fill 
                  className="object-contain"
                />
              </div>
              <button
                type="button"
                className="rounded-xl border border-brand-line bg-brand-surface px-3 py-2 text-sm font-medium text-brand-navy"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                {t(locale, "nav_close")}
              </button>
            </div>
            <div className="px-2 pb-6">
              {/* Language Selector for Mobile */}
              <div className="mb-4 border-b border-brand-line pb-4">
                <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-brand-navy/60">
                  {t(locale, "nav_language")}
                </p>
                <div className="grid grid-cols-2 gap-1">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      className={`flex items-center gap-2 rounded-xl px-3 py-2 text-left text-sm ${
                        selectedLang.code === lang.code
                          ? "bg-brand-surface font-medium text-brand-navy"
                          : "text-brand-navy/80 hover:bg-brand-surface"
                      }`}
                      onClick={() => {
                        setSelectedLang(lang);
                        persistLocale(lang.code);
                      }}
                    >
                      <span>{lang.flag}</span>
                      <span className="truncate">{lang.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              {mobileLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-xl px-3 py-3 text-sm font-medium text-brand-navy/80 hover:bg-brand-surface hover:text-brand-navy"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
