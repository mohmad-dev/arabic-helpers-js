import assert from "node:assert/strict";
import { test } from "node:test";

import { Ordinal, arabicOrdinal } from "../dist/esm/index.js";

test("masculine 1-10", () => {
  assert.strictEqual(arabicOrdinal(1), "الأول");
  assert.strictEqual(arabicOrdinal(2), "الثاني");
  assert.strictEqual(arabicOrdinal(3), "الثالث");
  assert.strictEqual(arabicOrdinal(10), "العاشر");
});

test("feminine 1-10", () => {
  assert.strictEqual(arabicOrdinal(1, { gender: "feminine" }), "الأولى");
  assert.strictEqual(arabicOrdinal(2, { gender: "feminine" }), "الثانية");
  assert.strictEqual(arabicOrdinal(10, { gender: "feminine" }), "العاشرة");
});

test("teens", () => {
  assert.strictEqual(arabicOrdinal(11), "الحادي عشر");
  assert.strictEqual(arabicOrdinal(12), "الثاني عشر");
  assert.strictEqual(arabicOrdinal(19), "التاسع عشر");
  assert.strictEqual(arabicOrdinal(11, { gender: "feminine" }), "الحادية عشرة");
  assert.strictEqual(arabicOrdinal(13, { gender: "feminine" }), "الثالثة عشرة");
});

test("tens and compounds", () => {
  assert.strictEqual(arabicOrdinal(20), "العشرون");
  assert.strictEqual(arabicOrdinal(21), "الحادي والعشرون");
  assert.strictEqual(arabicOrdinal(23), "الثالث والعشرون");
  assert.strictEqual(arabicOrdinal(99), "التاسع والتسعون");
  assert.strictEqual(arabicOrdinal(21, { gender: "feminine" }), "الحادية والعشرون");
  assert.strictEqual(arabicOrdinal(23, { gender: "feminine" }), "الثالثة والعشرون");
});

test("out of range throws", () => {
  for (const bad of [0, 100, -1, 1.5, NaN]) {
    assert.throws(() => arabicOrdinal(bad), RangeError, String(bad));
  }
});

test("namespace agrees", () => {
  assert.strictEqual(Ordinal.word(1), "الأول");
});
