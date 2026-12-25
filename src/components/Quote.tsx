"use client";

import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";

export function Quote() {
  const { t } = useLanguage();

  return (
    <section className="section quote-section">
      <div className="section-inner">
        <Reveal className="quote-block">
          <span className="quote-mark">&quot;</span>
          <p className="quote-text">{t.quote}</p>
          <span className="quote-mark closing">&quot;</span>
        </Reveal>
      </div>
    </section>
  );
}
