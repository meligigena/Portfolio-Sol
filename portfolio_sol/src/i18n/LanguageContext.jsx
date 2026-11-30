/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  translateContent,
  uiText,
} from "./translations";

const STORAGE_KEY = "portfolio-language";

function readStoredLanguage() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return LANGUAGES.includes(stored) ? stored : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

function createValue(language, setLanguage) {
  return {
    language,
    setLanguage,
    t: (key, ...args) => {
      const entry = uiText[language][key] ?? uiText[DEFAULT_LANGUAGE][key] ?? key;
      return typeof entry === "function" ? entry(...args) : entry;
    },
    tc: (text) => translateContent(text, language),
  };
}

const LanguageContext = createContext(createValue(DEFAULT_LANGUAGE, () => {}));

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(readStoredLanguage);

  const setLanguage = useCallback((nextLanguage) => {
    if (!LANGUAGES.includes(nextLanguage)) return;
    setLanguageState(nextLanguage);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLanguage);
    } catch {
      // Storage can be unavailable (private mode); the choice still applies.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(
    () => createValue(language, setLanguage),
    [language, setLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
