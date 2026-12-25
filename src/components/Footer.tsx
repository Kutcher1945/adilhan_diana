"use client";

import { wedding } from "@/config/wedding";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-names">{t.groom} &amp; {t.bride}</p>
        <p className="footer-date">{wedding.numericDate}</p>
        <p className="footer-note">{t.footerNote}</p>
      </div>
    </footer>
  );
}
