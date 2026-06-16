"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";

type Language = "es" | "en";

interface SettingsContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const SettingsContext = createContext<SettingsContextType>({
  language: "es",
  setLanguage: () => {},
});

function readStorage<T extends string>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const val = localStorage.getItem(key);
    if (val === "es" || val === "en") return val as T;
    return fallback;
  } catch {
    return fallback;
  }
}

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => readStorage<Language>("portfolio-language", "es"));

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.classList.add("dark");
    localStorage.setItem("portfolio-language", language);
  }, [language]);

  const setLanguage = useCallback((l: Language) => setLanguageState(l), []);

  return (
    <SettingsContext.Provider value={{ language, setLanguage }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
