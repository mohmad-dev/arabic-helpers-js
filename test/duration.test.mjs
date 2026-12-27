import assert from "node:assert/strict";
import { test } from "node:test";

import { Duration, formatArabicDuration } from "../dist/esm/index.js";

test("seconds and minutes with correct plurals", () => {
  assert.strictEqual(formatArabicDuration(0), "0 ثانية");
  assert.strictEqual(formatArabicDuration(1), "ثانية");
  assert.strictEqual(formatArabicDuration(2), "ثانيتان");
  assert.strictEqual(formatArabicDuration(45), "45 ثانية");
  assert.strictEqual(formatArabicDuration(60), "دقيقة");
  assert.strictEqual(formatArabicDuration(120), "دقيقتان");
  assert.strictEqual(formatArabicDuration(300), "5 دقائق");
});

test("hours and days, two units by default", () => {
  assert.strictEqual(formatArabicDuration(3600), "ساعة");
  assert.strictEqual(formatArabicDuration(5400), "ساعة و30 دقيقة");
  assert.strictEqual(formatArabicDuration(7200), "ساعتان");
  assert.strictEqual(formatArabicDuration(86400), "يوم");
  assert.strictEqual(formatArabicDuration(90061), "يوم وساعة");
  assert.strictEqual(
    formatArabicDuration(90061, { maxUnits: 4 }),
    "يوم وساعة ودقيقة وثانية",
  );
  assert.strictEqual(formatArabicDuration(259200), "3 أيام");
});

test("options: arabic digits, no seconds, negative, rounding", () => {
  assert.strictEqual(
    formatArabicDuration(5400, { arabicDigits: true }),
    "ساعة و٣٠ دقيقة",
  );
  assert.strictEqual(formatArabicDuration(90, { includeSeconds: false }), "دقيقة");
  assert.strictEqual(formatArabicDuration(-120), "سالب دقيقتان");
  assert.strictEqual(formatArabicDuration(59.6), "دقيقة");
});

test("non-finite throws", () => {
  assert.throws(() => formatArabicDuration(NaN), RangeError);
  assert.throws(() => formatArabicDuration(Infinity), RangeError);
});

test("namespace agrees", () => {
  assert.strictEqual(Duration.format(60), "دقيقة");
});
