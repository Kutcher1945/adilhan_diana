// Shows the chats and topics that have written to the bot. Run: npm run telegram:setup
const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) {
  console.error("Сначала впишите TELEGRAM_BOT_TOKEN в файл .env.local");
  process.exit(1);
}

let data;
try {
  const response = await fetch(`https://api.telegram.org/bot${token}/getUpdates`, {
    signal: AbortSignal.timeout(15_000),
  });
  data = await response.json();
} catch {
  console.error("Не удалось связаться с Telegram. Проверьте интернет.");
  process.exit(1);
}
if (!data.ok) {
  console.error(`Telegram ответил ошибкой: ${data.description}. Проверьте токен.`);
  process.exit(1);
}

const lines = new Set(
  data.result.flatMap((update) => {
    const event = update.message ?? update.my_chat_member;
    if (!event) return [];
    const { chat } = event;
    const chatLine = `${chat.title ?? chat.first_name ?? chat.username}: TELEGRAM_CHAT_ID=${chat.id}`;
    if (!event.is_topic_message) return [chatLine];
    const topic = event.forum_topic_created ?? event.reply_to_message?.forum_topic_created;
    return [chatLine, `  топик «${topic?.name ?? "без названия"}»: ${event.message_thread_id}`];
  }),
);
if (lines.size === 0) {
  console.log("Пока пусто. Отправьте /start@имя_бота в каждый топик и запустите команду ещё раз.");
}
for (const line of lines) console.log(line);
