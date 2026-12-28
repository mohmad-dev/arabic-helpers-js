import assert from "node:assert/strict";
import { test } from "node:test";

import {
  ArabicCurrency,
  arabicCurrencies,
  formatArabicCurrency,
} from "../dist/esm/index.js";

test("two-decimal currencies with Arabic symbols", () => {
  assert.strictEqual(formatArabicCurrency(1234.5, "SAR"), "1,234.50 ر.س.");
  assert.strictEqual(formatArabicCurrency(99, "AED"), "99.00 د.إ.");
  assert.strictEqual(formatArabicCurrency(250, "EGP"), "250.00 ج.م.");
  assert.strictEqual(formatArabicCurrency(10, "QAR"), "10.00 ر.ق.");
  assert.strictEqual(formatArabicCurrency(10, "MAD"), "10.00 د.م.");
});

test("three-decimal currencies (dinar/rial subunits)", () => {
  assert.strictEqual(formatArabicCurrency(12.5, "KWD"), "12.500 د.ك.");
  assert.strictEqual(formatArabicCurrency(12.5, "BHD"), "12.500 د.ب.");
  assert.strictEqual(formatArabicCurrency(12.5, "OMR"), "12.500 ر.ع.");
  assert.strictEqual(formatArabicCurrency(12.5, "JOD"), "12.500 د.أ.");
});

test("options: arabic digits, ISO code, decimals override", () => {
  assert.strictEqual(
    formatArabicCurrency(99, "AED", { arabicDigits: true }),
    "٩٩٫٠٠ د.إ.",
  );
  assert.strictEqual(
    formatArabicCurrency(1234.5, "SAR", { arabicDigits: true }),
    "١٬٢٣٤٫٥٠ ر.س.",
  );
  assert.strictEqual(
    formatArabicCurrency(99, "SAR", { useCode: true }),
    "99.00 SAR",
  );
  assert.strictEqual(
    formatArabicCurrency(99.9, "SAR", { decimals: 0 }),
    "100 ر.س.",
  );
});

test("Arabic-digit string amounts parse, malformed become zero", () => {
  assert.strictEqual(formatArabicCurrency("٢٥٠", "SAR"), "250.00 ر.س.");
  assert.strictEqual(formatArabicCurrency("abc", "SAR"), "0.00 ر.س.");
});

test("unsupported currency throws; codes list is complete", () => {
  assert.throws(() => formatArabicCurrency(1, "USD"), RangeError);
  assert.deepStrictEqual(arabicCurrencies(), [
    "EGP", "SAR", "AED", "KWD", "QAR", "BHD", "OMR", "JOD", "MAD",
  ]);
});

test("namespace agrees", () => {
  assert.strictEqual(ArabicCurrency.format(1, "SAR"), "1.00 ر.س.");
});

test("inherited Object.prototype names are not currencies", () => {
  for (const code of ["constructor", "toString", "__proto__", "hasOwnProperty"]) {
    assert.throws(() => formatArabicCurrency(1, code), RangeError);
  }
});
