"use client";

import { useState, type FormEvent } from "react";
import {
  MAX_MESSAGE_LENGTH,
  MAX_NAME_LENGTH,
  sendRsvp,
  type Attendance,
} from "@/lib/rsvp";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";

/** At least two words: first and last name. */
const FULL_NAME_PATTERN = "\\s*\\S+\\s+\\S.*";

type Status = "idle" | "sending" | "error";

export function RsvpForm() {
  const { t } = useLanguage();
  const [isSent, setIsSent] = useState(false);
  const { before, deadline, after } = t.rsvpSubtitle;

  return (
    <section id="rsvp" className="section rsvp-section">
      <div className="section-inner">
        <Reveal as="h2" className="section-title">{t.rsvpTitle}</Reveal>
        <Reveal as="p" className="section-subtitle delay-1">
          {before}
          <strong>{deadline}</strong>
          {after}
        </Reveal>
        <Reveal className="delay-2">
          <div aria-live="polite">
            {isSent && (
              <div className="form-success show">
                <div className="success-icon">✦</div>
                <p>{t.success}</p>
                <p className="success-sub">{t.successSub}</p>
              </div>
            )}
          </div>
          {!isSent && <RsvpFields onSent={() => setIsSent(true)} />}
        </Reveal>
      </div>
    </section>
  );
}

function RsvpFields({ onSent }: { onSent: () => void }) {
  const { lang, t } = useLanguage();
  const [attendance, setAttendance] = useState<Attendance | null>(null);
  const [guests, setGuests] = useState("1");
  const [companion, setCompanion] = useState("");
  const hasCompanion = attendance === "yes" && guests === "2";
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!attendance || status === "sending") return;
    const data = new FormData(event.currentTarget);

    setStatus("sending");
    try {
      await sendRsvp({
        name: String(data.get("name") ?? ""),
        attendance,
        guests: attendance === "yes" ? Number(guests) : 0,
        companion: hasCompanion ? companion : "",
        message: String(data.get("message") ?? ""),
        lang,
      });
      onSent();
    } catch (error) {
      console.error("RSVP submit failed:", error);
      setStatus("error");
    }
  };

  const options = [
    { value: "yes", label: `🥂 ${t.attendYes}` },
    { value: "no", label: `💌 ${t.attendNo}` },
  ] as const;

  return (
    <form className="rsvp-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="guest-name">{t.nameLabel}</label>
        <input
          id="guest-name"
          type="text"
          name="name"
          placeholder={t.namePlaceholder}
          maxLength={MAX_NAME_LENGTH}
          pattern={FULL_NAME_PATTERN}
          title={t.namePlaceholder}
          required
          autoComplete="name"
        />
      </div>

      <div className="form-group" role="radiogroup" aria-labelledby="attendance-label">
        <span id="attendance-label" className="group-label">{t.attendanceLabel}</span>
        <div className="radio-group">
          {options.map(({ value, label }) => (
            <label
              key={value}
              className={attendance === value ? "radio-option selected" : "radio-option"}
            >
              <input
                type="radio"
                name="attendance"
                value={value}
                checked={attendance === value}
                onChange={() => setAttendance(value)}
                required
              />
              <span className="radio-custom" />
              <span className="radio-label">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {attendance === "yes" && (
        <div className="form-group guests-field">
          <label htmlFor="guest-count">{t.guestsLabel}</label>
          <select
            id="guest-count"
            name="guests"
            value={guests}
            onChange={(event) => setGuests(event.target.value)}
          >
            <option value="1">{t.guests1}</option>
            <option value="2">{t.guests2}</option>
          </select>
        </div>
      )}

      {hasCompanion && (
        <div className="form-group guests-field">
          <label htmlFor="companion-name">{t.companionLabel}</label>
          <input
            id="companion-name"
            type="text"
            name="companion"
            value={companion}
            onChange={(event) => setCompanion(event.target.value)}
            placeholder={t.namePlaceholder}
            maxLength={MAX_NAME_LENGTH}
            pattern={FULL_NAME_PATTERN}
            title={t.namePlaceholder}
            required
            autoComplete="off"
          />
        </div>
      )}

      <div className="form-group">
        <label htmlFor="guest-message">{t.messageLabel}</label>
        <textarea
          id="guest-message"
          name="message"
          placeholder={t.messagePlaceholder}
          maxLength={MAX_MESSAGE_LENGTH}
          rows={3}
        />
      </div>

      <button type="submit" className="submit-btn" disabled={status === "sending"}>
        <span>{status === "sending" ? "..." : t.submit}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
        </svg>
      </button>
      {status === "error" && (
        <p className="form-error" role="alert">⚠ {t.submitError}</p>
      )}
    </form>
  );
}
