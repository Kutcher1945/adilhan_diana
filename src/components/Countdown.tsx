"use client";

import { Fragment, useEffect, useState } from "react";
import { wedding } from "@/config/wedding";
import { getTimeLeft } from "@/lib/countdown";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";

const UNITS = ["days", "hours", "minutes", "seconds"] as const;

export function Countdown() {
  const { t } = useLanguage();
  // null until mounted: the server can't know the visitor's clock.
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);

  const timeLeft = now === null ? null : getTimeLeft(Date.parse(wedding.startsAt), now);
  const isDone = now !== null && timeLeft === null;

  return (
    <section id="countdown-section" className="section countdown-section">
      <div className="section-inner">
        <Reveal as="p" className="section-label">{t.countdownLabel}</Reveal>
        <Reveal className="countdown delay-1">
          {isDone ? (
            <p className="countdown-done">{t.countdownDone}</p>
          ) : (
            UNITS.map((unit, index) => {
              const value = String(timeLeft?.[unit] ?? 0).padStart(2, "0");
              return (
                <Fragment key={unit}>
                  {index > 0 && <div className="countdown-dot">:</div>}
                  <div className="countdown-item">
                    {/* The key restarts the tick animation when the number changes. */}
                    <span key={value} className="count-num">{value}</span>
                    <span className="count-label">{t[unit]}</span>
                  </div>
                </Fragment>
              );
            })
          )}
        </Reveal>
      </div>
    </section>
  );
}
