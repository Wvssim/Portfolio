"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Locale, LOCALES, RTL_LOCALES, translations, TranslationShape } from "@/lib/i18n/translations";

const STORAGE_KEY = "lang";

function detectInitialLocale(): Locale {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored && (LOCALES as string[]).includes(stored)) return stored as Locale;
  const nav = window.navigator.language?.slice(0, 2).toLowerCase();
  if (nav === "fr" || nav === "ar") return nav;
  return "en";
}

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  dir: "ltr" | "rtl";
  t: <K1 extends keyof TranslationShape>(
    section: K1,
    key: keyof TranslationShape[K1]
  ) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  // Starts "en" on the server and on first client render (matches the
  // static lang/dir baked into layout.tsx) — the real locale is applied
  // right after mount so SSR and client markup agree on first paint.
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    setLocaleState(detectInitialLocale());
  }, []);

  const dir = useMemo<"ltr" | "rtl">(
    () => (RTL_LOCALES.includes(locale) ? "rtl" : "ltr"),
    [locale]
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const t = useCallback(
    <K1 extends keyof TranslationShape>(section: K1, key: keyof TranslationShape[K1]) => {
      const dict = translations[locale][section] as Record<string, string>;
      const fallback = translations.en[section] as Record<string, string>;
      return dict[key as string] ?? fallback[key as string] ?? String(key);
    },
    [locale]
  );

  const value = useMemo(() => ({ locale, setLocale, dir, t }), [locale, setLocale, dir, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}
