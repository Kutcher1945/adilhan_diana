import { describe, expect, test } from "vitest";
import { isLang } from "@/i18n/translations";
import { getTimeLeft } from "./countdown";

describe("getTimeLeft", () => {
  test("splits the remaining time into units", () => {
    const ms = (((2 * 24 + 3) * 60 + 4) * 60 + 5) * 1000 + 999;
    expect(getTimeLeft(ms, 0)).toEqual({ days: 2, hours: 3, minutes: 4, seconds: 5 });
  });
  test("returns null at and after the target", () => {
    expect(getTimeLeft(1000, 1000)).toBeNull();
    expect(getTimeLeft(1000, 2000)).toBeNull();
  });
});

test("isLang only accepts supported languages", () => {
  expect(isLang("kz")).toBe(true);
  expect(isLang("fr")).toBe(false);
  expect(isLang(null)).toBe(false);
});
