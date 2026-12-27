import assert from "node:assert/strict";
import { test } from "node:test";

import {
  ArabicTextMetrics,
  arabicReadingTimeLabel,
  arabicReadingTimeMinutes,
  countArabicWords,
  truncateArabicText,
} from "../dist/esm/index.js";

test("word count ignores punctuation", () => {
  assert.strictEqual(countArabicWords("بسم الله الرحمن الرحيم"), 4);
  assert.strictEqual(countArabicWords("مرحبا، بالعالم!"), 2);
  assert.strictEqual(countArabicWords(""), 0);
  assert.strictEqual(countArabicWords("..."), 0);
});

test("reading time minutes and label", () => {
  assert.strictEqual(arabicReadingTimeMinutes(""), 0);
  assert.strictEqual(arabicReadingTimeMinutes("كلمة واحدة"), 1);
  assert.strictEqual(arabicReadingTimeMinutes("كلمة ".repeat(360)), 2);
  assert.strictEqual(arabicReadingTimeLabel("كلمة واحدة"), "دقيقة قراءة");
  assert.strictEqual(
    arabicReadingTimeLabel("كلمة ".repeat(900)),
    "5 دقائق قراءة",
  );
  assert.strictEqual(arabicReadingTimeLabel(""), "أقل من دقيقة قراءة");
});

test("truncate at a word boundary with ellipsis", () => {
  assert.strictEqual(
    truncateArabicText("عيادات الأسنان الحديثة في بني سويف", 12),
    "عيادات…",
  );
  assert.strictEqual(truncateArabicText("قصير", 10), "قصير");
  assert.strictEqual(
    truncateArabicText("عيادات الأسنان", 6, { wordBoundary: false }),
    "عيادا…",
  );
});

test("truncate never splits a letter from its diacritics", () => {
  const result = truncateArabicText("بِسْمِ اللَّهِ الرَّحْمَٰنِ", 4, {
    wordBoundary: false,
  });
  // 3 grapheme clusters + ellipsis, diacritics still attached.
  assert.strictEqual(result, "بِسْمِ…");
});

test("truncate validates the limit", () => {
  assert.throws(() => truncateArabicText("نص", 0), RangeError);
  assert.throws(() => truncateArabicText("نص", 2.5), RangeError);
});

test("namespace agrees", () => {
  assert.strictEqual(ArabicTextMetrics.countWords("واحد اثنان"), 2);
});
