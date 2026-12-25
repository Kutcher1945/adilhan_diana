"use client";

import { HeroPhoto } from "./HeroPhoto";
import { useLanguage } from "./LanguageProvider";
import { Petals } from "./Petals";
import { Reveal } from "./Reveal";

const BOKEH_COUNT = 12;

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="hero" className="hero">
      <div className="bokeh-bg" aria-hidden="true">
        {Array.from({ length: BOKEH_COUNT }, (_, index) => (
          <span key={index} className="bokeh" />
        ))}
      </div>
      <div className="hero-rosettes" aria-hidden="true" />
      <Petals />

      <div className="hero-content">
        <Reveal as="p" className="hero-pre">{t.heroPre}</Reveal>
        <Reveal as="h1" className="hero-names delay-1">
          <span className="shimmer">{t.groom}</span> <span className="ampersand">&amp;</span>{" "}
          <span className="shimmer">{t.bride}</span>
        </Reveal>
        <Reveal as="p" className="hero-post delay-2">{t.heroPost}</Reveal>
        <Reveal className="hero-divider delay-3">
          <span className="line" />
          <span className="horn" />
          <span className="line" />
        </Reveal>
        <Reveal as="p" className="hero-date delay-4">{t.heroDate}</Reveal>
        <Reveal as="p" className="hero-time">{t.heroTime}</Reveal>
      </div>

      <HeroPhoto />
      <div className="hero-flowers" aria-hidden="true">
        <span />
        <span />
      </div>

      <div className="scroll-hint">
        <span>{t.scrollHint}</span>
        <div className="scroll-arrow">
          <span />
          <span />
        </div>
      </div>
    </section>
  );
}
