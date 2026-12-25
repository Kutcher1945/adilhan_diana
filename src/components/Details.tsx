"use client";

import { wedding } from "@/config/wedding";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";

export function Details() {
  const { t } = useLanguage();

  return (
    <section id="details" className="section details-section">
      <div className="section-inner">
        <Reveal as="h2" className="section-title">{t.detailsTitle}</Reveal>
        <div className="details-grid">
          <Reveal className="detail-card delay-1">
            <h3>{t.timeTitle}</h3>
            <p>{t.timeValue}</p>
          </Reveal>
          <Reveal className="detail-card delay-2">
            <h3>{t.venueTitle}</h3>
            <p>
              {t.venueName}
              <br />
              <a href={wedding.mapUrl} target="_blank" rel="noopener noreferrer">
                {t.venueAddress}
              </a>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
