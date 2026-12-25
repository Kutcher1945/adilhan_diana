import { isLang, type Lang } from "@/i18n/translations";

export type Attendance = "yes" | "no";

export interface RsvpAnswer {
  name: string;
  attendance: Attendance;
  /** 0 when the guest declines. */
  guests: number;
  message: string;
  lang: Lang;
}

export const MAX_NAME_LENGTH = 100;
export const MAX_MESSAGE_LENGTH = 2000;
export const MAX_GUESTS = 2;

/** Validates untrusted input. Returns null if anything is wrong. */
export function parseRsvp(input: unknown): RsvpAnswer | null {
  if (typeof input !== "object" || input === null) return null;
  const { name, attendance, guests, message, lang } = input as Record<string, unknown>;

  if (typeof name !== "string" || typeof message !== "string" || !isLang(lang)) return null;
  // Single line, so a name can't imitate the other lines of the notification.
  const cleanName = name.replace(/\s+/g, " ").trim();
  const cleanMessage = message.trim();
  if (!cleanName || cleanName.length > MAX_NAME_LENGTH) return null;
  if (cleanMessage.length > MAX_MESSAGE_LENGTH) return null;

  const base = { name: cleanName, message: cleanMessage, lang };
  if (attendance === "no") return { ...base, attendance, guests: 0 };
  if (attendance !== "yes") return null;
  if (typeof guests !== "number" || !Number.isInteger(guests)) return null;
  if (guests < 1 || guests > MAX_GUESTS) return null;
  return { ...base, attendance, guests };
}

/** Called in the browser. Rejects unless the answer was really delivered. */
export async function sendRsvp(answer: RsvpAnswer) {
  const response = await fetch("/api/rsvp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(answer),
  });
  if (!response.ok) throw new Error(`RSVP request failed with status ${response.status}`);
}
