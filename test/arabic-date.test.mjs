import assert from "node:assert/strict";
import { test } from "node:test";

import { Arabic, ArabicDate } from "../dist/esm/index.js";

test("Egyptian month names", () => {
  assert.strictEqual(ArabicDate.monthName(1), "يناير");
  assert.strictEqual(ArabicDate.monthName(12), "ديسمبر");
  assert.strictEqual(ArabicDate.monthName(8, "egyptian"), "أغسطس");
});

test("standard month names", () => {
  assert.strictEqual(ArabicDate.monthName(1, "standard"), "كانون الثاني");
  assert.strictEqual(ArabicDate.monthName(2, "standard"), "شباط");
  assert.strictEqual(ArabicDate.monthName(12, "standard"), "كانون الأول");
});

test("invalid month throws", () => {
  assert.throws(() => ArabicDate.monthName(13), RangeError);
  assert.throws(() => ArabicDate.monthName(0), RangeError);
});

test("unknown variant throws", () => {
  assert.throws(() => ArabicDate.monthName(1, "moroccan"), RangeError);
});

test("format Egyptian", () => {
  // Local-time construction keeps the calendar day timezone-safe.
  const date = new Date(2026, 11, 25);
  assert.strictEqual(ArabicDate.format(date), "25 ديسمبر 2026");
});

test("format with weekday", () => {
  // 2026-12-25 is a Friday.
  const date = new Date(2026, 11, 25);
  assert.strictEqual(ArabicDate.weekdayName(date), "الجمعة");
  assert.strictEqual(
    ArabicDate.format(date, { withWeekday: true }),
    "الجمعة، 25 ديسمبر 2026",
  );
});

test("format standard variant", () => {
  const date = new Date(2026, 0, 5);
  assert.strictEqual(
    ArabicDate.format(date, { variant: "standard" }),
    "5 كانون الثاني 2026",
  );
});

test("format Arabic digits", () => {
  const date = new Date(2026, 11, 25);
  assert.strictEqual(
    ArabicDate.format(date, { arabicDigits: true }),
    "٢٥ ديسمبر ٢٠٢٦",
  );
});

test("invalid date throws", () => {
  assert.throws(() => ArabicDate.format(new Date("nope")), RangeError);
});

test("facade shortcuts mirror the PHP package", () => {
  assert.strictEqual(Arabic.normalizeSaudiMobile("0501234567"), "+966501234567");
  assert.strictEqual(Arabic.arabicDate(new Date(2026, 11, 25)), "25 ديسمبر 2026");
  assert.strictEqual(
    Arabic.arabicDate(new Date(2026, 11, 25), true),
    "الجمعة، 25 ديسمبر 2026",
  );
});
