"use client";

import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";

export function Hosts() {
  const { t } = useLanguage();

  return (
    <section id="hosts" className="section hosts-section">
      <div className="section-inner">
        <Reveal as="h2" className="section-title">{t.hostsTitle}</Reveal>
        <Reveal as="p" className="hosts-names delay-1">{t.hostsNames}</Reveal>
      </div>
    </section>
  );
}
