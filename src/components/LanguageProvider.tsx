"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  DEFAULT_LANG,
  LANGUAGES,
  isLang,
  translations,
  type Lang,
  type Translation,
} from "@/i18n/translations";

const STORAGE_KEY = "wedding-lang";
const FADE_MS = 150;

interface LanguageContextValue {
  lang: Lang;
  t: Translation;
  selectLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readSavedLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return isLang(saved) ? saved : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG; // storage blocked by the browser
  }
}

function saveLang(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Storage blocked: the choice simply isn't remembered.
  }
}

const subscribeToNothing = () => () => {};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const savedLang = useSyncExternalStore(subscribeToNothing, readSavedLang, () => DEFAULT_LANG);
  const [chosenLang, setChosenLang] = useState<Lang | null>(null);
  const [pendingLang, setPendingLang] = useState<Lang | null>(null);
  const lang = chosenLang ?? savedLang;

  useEffect(() => {
    const match = LANGUAGES.find(({ code }) => code === lang);
    if (match) document.documentElement.lang = match.htmlLang;
  }, [lang]);

  // Dim the page briefly, then swap the text.
  useEffect(() => {
    if (!pendingLang) return;
    const timer = setTimeout(() => {
      saveLang(pendingLang);
      setChosenLang(pendingLang);
      setPendingLang(null);
    }, FADE_MS);
    return () => clearTimeout(timer);
  }, [pendingLang]);

  const selectLang = useCallback((next: Lang) => setPendingLang(next), []);

  const value = useMemo(
    () => ({ lang, t: translations[lang], selectLang }),
    [lang, selectLang],
  );

  return (
    <LanguageContext value={value}>
      <div className={pendingLang ? "page switching" : "page"}>{children}</div>
    </LanguageContext>
  );
}

export function useLanguage(): LanguageContextValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}
