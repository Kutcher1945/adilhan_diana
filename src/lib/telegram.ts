import type { Attendance, RsvpAnswer } from "./rsvp";

const TIMEOUT_MS = 10_000;

/** The notification the hosts receive. Plain text, so guests can't inject formatting. */
export function formatRsvpMessage(answer: RsvpAnswer) {
  const { name, attendance, guests, companion, message, lang } = answer;
  const lines = [
    attendance === "yes" ? "✅ Придёт" : "❌ Не сможет прийти",
    `👤 Имя: ${name}`,
    ...(companion ? [`👤 Второй гость: ${companion}`] : []),
    ...(attendance === "yes" ? [`👥 Гостей: ${guests}`] : []),
    `🌐 Язык: ${{ kz: "қазақша", ru: "русский", en: "English" }[lang]}`,
    ...(message ? ["", `💌 Пожелание:\n${message}`] : []),
  ];
  return lines.join("\n");
}

/** Topic for this kind of answer. Undefined means General, or a chat without topics. */
export function getTopicId(attendance: Attendance) {
  const id =
    attendance === "yes" ? process.env.TELEGRAM_TOPIC_YES : process.env.TELEGRAM_TOPIC_NO;
  return id ? Number(id) : undefined;
}

/** Server only: the bot token must never reach the browser. */
export async function sendTelegramMessage(text: string, topicId?: number) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    throw new Error("TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set (see .env.example)");
  }

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      message_thread_id: topicId, // left out of the JSON when undefined
      text,
      link_preview_options: { is_disabled: true },
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) {
    const details = await response.json().catch(() => null);
    throw new Error(`Telegram ${response.status}: ${details?.description ?? "unknown error"}`);
  }
}
