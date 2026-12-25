import { createRateLimiter } from "@/lib/rateLimit";
import { parseRsvp } from "@/lib/rsvp";
import { formatRsvpMessage, getTopicId, sendTelegramMessage } from "@/lib/telegram";

const MAX_BODY_LENGTH = 10_000;
const isAllowed = createRateLimiter();

const fail = (status: number, error: string) =>
  Response.json({ success: false, error }, { status });

export async function POST(request: Request) {
  // Browsers can't send JSON from another site without permission (CORS).
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return fail(415, "Expected JSON");
  }
  if (Number(request.headers.get("content-length")) > MAX_BODY_LENGTH) {
    return fail(413, "Request is too large");
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!isAllowed(ip)) return fail(429, "Too many requests");

  const answer = parseRsvp(await request.json().catch(() => null));
  if (!answer) return fail(400, "Invalid answer");

  try {
    await sendTelegramMessage(formatRsvpMessage(answer), getTopicId(answer.attendance));
  } catch (error) {
    // Only the message: never log the request URL, it contains the bot token.
    console.error("RSVP not delivered:", error instanceof Error ? error.message : "unknown error");
    return fail(502, "Could not deliver the answer");
  }
  return Response.json({ success: true });
}
