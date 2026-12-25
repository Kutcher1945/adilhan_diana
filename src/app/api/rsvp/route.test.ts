import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { createRateLimiter } from "@/lib/rateLimit";
import { parseRsvp } from "@/lib/rsvp";
import { POST } from "./route";

const answer = { name: "Айгүл", attendance: "yes", guests: 2, companion: "Нұрлан Серіков", message: "Бақытты болыңыздар!", lang: "kz" };
const fetchMock = vi.fn();

function post(body: unknown, headers: Record<string, string> = {}) {
  return POST(
    new Request("http://localhost/api/rsvp", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
}

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock.mockReset().mockResolvedValue(Response.json({ ok: true })));
  vi.stubEnv("TELEGRAM_BOT_TOKEN", "secret-token");
  vi.stubEnv("TELEGRAM_CHAT_ID", "42");
  vi.stubEnv("TELEGRAM_TOPIC_YES", "");
  vi.stubEnv("TELEGRAM_TOPIC_NO", "");
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("POST /api/rsvp", () => {
  test("delivers the answer to the configured chat", async () => {
    const response = await post(answer);
    expect(response.status).toBe(200);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.telegram.org/botsecret-token/sendMessage");
    const sent = JSON.parse(init.body);
    expect(sent.chat_id).toBe("42");
    expect(sent.text).toBe(
      "✅ Придёт\n👤 Имя: Айгүл\n👤 Второй гость: Нұрлан Серіков\n👥 Гостей: 2\n🌐 Язык: қазақша\n\n💌 Пожелание:\nБақытты болыңыздар!",
    );
  });

  test("sorts answers into the accepted and declined topics", async () => {
    vi.stubEnv("TELEGRAM_TOPIC_YES", "7");
    vi.stubEnv("TELEGRAM_TOPIC_NO", "9");
    await post(answer);
    await post({ ...answer, attendance: "no" });
    const topics = fetchMock.mock.calls.map(([, init]) => JSON.parse(init.body).message_thread_id);
    expect(topics).toEqual([7, 9]);
  });

  test("uses General when no topic is configured", async () => {
    await post(answer);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).not.toHaveProperty("message_thread_id");
  });

  test("omits the guest count when declining", async () => {
    await post({ ...answer, attendance: "no", message: "" });
    const { text } = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(text).toBe("❌ Не сможет прийти\n👤 Имя: Айгүл\n🌐 Язык: қазақша");
  });

  test("reports failure without leaking details when Telegram rejects", async () => {
    fetchMock.mockResolvedValue(Response.json({ description: "chat not found" }, { status: 400 }));
    const response = await post(answer);
    expect(response.status).toBe(502);
    expect(await response.text()).not.toMatch(/secret-token|chat not found/);
    expect(JSON.stringify(vi.mocked(console.error).mock.calls)).not.toContain("secret-token");
  });

  test("fails when the bot is not configured", async () => {
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "");
    expect((await post(answer)).status).toBe(502);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  test("rejects bad requests without contacting Telegram", async () => {
    expect((await post("{broken")).status).toBe(400);
    expect((await post({ ...answer, guests: 50 })).status).toBe(400);
    expect((await post(answer, { "Content-Type": "text/plain" })).status).toBe(415);
    expect((await post(answer, { "Content-Length": "999999" })).status).toBe(413);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

test("parseRsvp validates every field", () => {
  expect(parseRsvp(null)).toBeNull();
  expect(parseRsvp({ ...answer, name: "  " })).toBeNull();
  expect(parseRsvp({ ...answer, name: "a".repeat(101) })).toBeNull();
  expect(parseRsvp({ ...answer, message: "a".repeat(2001) })).toBeNull();
  expect(parseRsvp({ ...answer, attendance: "maybe" })).toBeNull();
  expect(parseRsvp({ ...answer, guests: "2" })).toBeNull();
  expect(parseRsvp({ ...answer, companion: " " })).toBeNull();
  expect(parseRsvp({ ...answer, companion: undefined })).toBeNull();
  expect(parseRsvp({ ...answer, guests: 1 })?.companion).toBe("");
  expect(parseRsvp({ ...answer, lang: "fr" })).toBeNull();
  expect(parseRsvp({ ...answer, name: " A\nB " })?.name).toBe("A B");
});

test("rate limiter blocks per key and recovers after the window", () => {
  const isAllowed = createRateLimiter(2, 1000);
  expect([isAllowed("a", 0), isAllowed("a", 1), isAllowed("a", 2)]).toEqual([true, true, false]);
  expect(isAllowed("b", 2)).toBe(true);
  expect(isAllowed("a", 1500)).toBe(true);
});
