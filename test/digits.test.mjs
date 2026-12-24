import assert from "node:assert/strict";
import { test } from "node:test";

import { Digits } from "../dist/esm/index.js";

test("Arabic-Indic to Western", () => {
  assert.strictEqual(Digits.toWestern("٠١٢٣٤٥٦٧٨٩"), "0123456789");
});

test("Extended Arabic-Indic to Western", () => {
  assert.strictEqual(Digits.toWestern("۰۱۲۳۴۵۶۷۸۹"), "0123456789");
});

test("Western to Arabic-Indic", () => {
  assert.strictEqual(Digits.toArabicIndic("0123456789"), "٠١٢٣٤٥٦٧٨٩");
});

test("Western to Extended Arabic-Indic", () => {
  assert.strictEqual(
    Digits.toExtendedArabicIndic("0123456789"),
    "۰۱۲۳۴۵۶۷۸۹",
  );
});

test("mixed text is preserved", () => {
  assert.strictEqual(Digits.toWestern("السعر ٢٥٠ جنيه"), "السعر 250 جنيه");
  assert.strictEqual(Digits.toArabicIndic("السعر 250 جنيه"), "السعر ٢٥٠ جنيه");
  assert.strictEqual(Digits.toWestern("no digits here"), "no digits here");
  assert.strictEqual(Digits.toWestern(""), "");
});

test("round trip", () => {
  const original = "Order 12345 في 2026";
  assert.strictEqual(
    Digits.toWestern(Digits.toArabicIndic(original)),
    original,
  );
});

test("containsArabicDigits", () => {
  assert.strictEqual(Digits.containsArabicDigits("رقم ٥"), true);
  assert.strictEqual(Digits.containsArabicDigits("۵"), true);
  assert.strictEqual(Digits.containsArabicDigits("number 5"), false);
  assert.strictEqual(Digits.containsArabicDigits(""), false);
});
