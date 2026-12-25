"use client";

import { Fragment } from "react";
import { LANGUAGES } from "@/i18n/translations";
import { useLanguage } from "./LanguageProvider";

export function LanguageSwitcher() {
  const { lang, selectLang } = useLanguage();

  return (
    <div className="lang-switcher">
      {LANGUAGES.map(({ code, label, name }, index) => (
        <Fragment key={code}>
          {index > 0 && <span className="lang-sep">·</span>}
          <button
            type="button"
            className={code === lang ? "lang-btn active" : "lang-btn"}
            aria-label={name}
            aria-pressed={code === lang}
            onClick={() => selectLang(code)}
          >
            {label}
          </button>
        </Fragment>
      ))}
    </div>
  );
}
