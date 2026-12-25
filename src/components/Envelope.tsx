"use client";

import { useState, type AnimationEvent, type ReactNode } from "react";
import { useLanguage } from "./LanguageProvider";

type Phase = "sealed" | "opening" | "leaving" | "opened";

/** Name of the CSS animation that fades the whole cover away. */
const LEAVE_ANIMATION = "envelope-leave";

/** Covers the invitation with a sealed envelope until the guest taps it. */
export function Envelope({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  const [phase, setPhase] = useState<Phase>("sealed");
  const isCovered = phase === "sealed" || phase === "opening";

  // The CSS drives the timing; React only follows it.
  const follow = (next: Phase) => (event: AnimationEvent) => {
    if (event.animationName === LEAVE_ANIMATION) setPhase(next);
  };

  return (
    <>
      {phase !== "opened" && (
        <div
          className={phase === "sealed" ? "cover" : "cover open"}
          onAnimationStart={follow("leaving")}
          onAnimationEnd={follow("opened")}
        >
          <button
            type="button"
            className="cover-button"
            onClick={() => setPhase((current) => (current === "sealed" ? "opening" : current))}
          >
            <span className="cover-title">{t.envelopeTitle}</span>
            <span className="envelope" aria-hidden="true">
              <span className="envelope-card">
                <span className="horn" />
                {t.groom} &amp; {t.bride}
              </span>
              <span className="envelope-pocket" />
              <span className="envelope-flap" />
              <span className="envelope-seal">
                {t.groom[0]}
                <small>&amp;</small>
                {t.bride[0]}
              </span>
            </span>
            <span className="cover-hint">{t.envelopeHint}</span>
          </button>
        </div>
      )}
      <div className={isCovered ? "sealed" : undefined} inert={isCovered}>
        {children}
      </div>
    </>
  );
}
