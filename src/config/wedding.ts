/** Everything that isn't translated text. Wording lives in src/i18n/translations.ts. */
export const wedding = {
  /** Local time of the visitor's device, as on the original site. */
  startsAt: "2027-03-21T18:00:00",
  numericDate: "21 · 03 · 2027",
  mapUrl: "https://2gis.kz/almaty/search/%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%9C%D0%B0%D0%BD%D0%B0%D1%82%2C%2027",
  musicSrc: "/audio/music.mp3",
  musicVolume: 0.25,
  heroImage: { src: "/images/couple-smile.png", width: 1920, height: 1080 },
  /** Preview picture shown when the link is sent in WhatsApp, Telegram, etc. */
  shareImage: { url: "/images/og.jpeg", width: 1920, height: 1080 },
} as const;
