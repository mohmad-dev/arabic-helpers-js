import assert from "node:assert/strict";
import { test } from "node:test";

import { NumberWords, numberToArabicWords } from "../dist/esm/index.js";

test("zero, ones and teens", () => {
  assert.strictEqual(numberToArabicWords(0), "صفر");
  assert.strictEqual(numberToArabicWords(1), "واحد");
  assert.strictEqual(numberToArabicWords(2), "اثنان");
  assert.strictEqual(numberToArabicWords(9), "تسعة");
  assert.strictEqual(numberToArabicWords(10), "عشرة");
  assert.strictEqual(numberToArabicWords(11), "أحد عشر");
  assert.strictEqual(numberToArabicWords(12), "اثنا عشر");
  assert.strictEqual(numberToArabicWords(19), "تسعة عشر");
});

test("tens put the unit first", () => {
  assert.strictEqual(numberToArabicWords(20), "عشرون");
  assert.strictEqual(numberToArabicWords(21), "واحد وعشرون");
  assert.strictEqual(numberToArabicWords(99), "تسعة وتسعون");
});

test("hundreds", () => {
  assert.strictEqual(numberToArabicWords(100), "مئة");
  assert.strictEqual(numberToArabicWords(101), "مئة وواحد");
  assert.strictEqual(numberToArabicWords(200), "مئتان");
  assert.strictEqual(numberToArabicWords(315), "ثلاثمئة وخمسة عشر");
  assert.strictEqual(numberToArabicWords(999), "تسعمئة وتسعة وتسعون");
});

test("thousands, millions, billions with correct scale forms", () => {
  assert.strictEqual(numberToArabicWords(1000), "ألف");
  assert.strictEqual(numberToArabicWords(2000), "ألفان");
  assert.strictEqual(numberToArabicWords(3000), "ثلاثة آلاف");
  assert.strictEqual(numberToArabicWords(11000), "أحد عشر ألفًا");
  assert.strictEqual(numberToArabicWords(100000), "مئة ألف");
  assert.strictEqual(numberToArabicWords(200000), "مئتا ألف");
  assert.strictEqual(numberToArabicWords(103000), "مئة وثلاثة آلاف");
  assert.strictEqual(numberToArabicWords(115000), "مئة وخمسة عشر ألفًا");
  assert.strictEqual(
    numberToArabicWords(1234),
    "ألف ومئتان وأربعة وثلاثون",
  );
  assert.strictEqual(numberToArabicWords(1000000), "مليون");
  assert.strictEqual(numberToArabicWords(2000000), "مليونان");
  assert.strictEqual(numberToArabicWords(5000000), "خمسة ملايين");
  assert.strictEqual(numberToArabicWords(1000000000), "مليار");
  assert.strictEqual(
    numberToArabicWords(1234567),
    "مليون ومئتان وأربعة وثلاثون ألفًا وخمسمئة وسبعة وستون",
  );
});

test("feminine gender affects the final group only", () => {
  assert.strictEqual(numberToArabicWords(1, { gender: "feminine" }), "واحدة");
  assert.strictEqual(numberToArabicWords(3, { gender: "feminine" }), "ثلاث");
  assert.strictEqual(
    numberToArabicWords(13, { gender: "feminine" }),
    "ثلاث عشرة",
  );
  assert.strictEqual(
    numberToArabicWords(3003, { gender: "feminine" }),
    "ثلاثة آلاف وثلاث",
  );
});

test("negatives and Arabic-digit strings", () => {
  assert.strictEqual(numberToArabicWords(-5), "سالب خمسة");
  assert.strictEqual(numberToArabicWords("١٢٣٤"), "ألف ومئتان وأربعة وثلاثون");
});

test("rejects non-integers and out-of-range values", () => {
  for (const bad of [1.5, NaN, Infinity, "abc", 1_000_000_000_000]) {
    assert.throws(() => numberToArabicWords(bad), RangeError, String(bad));
  }
});

test("namespace agrees", () => {
  assert.strictEqual(NumberWords.toWords(42), numberToArabicWords(42));
});
