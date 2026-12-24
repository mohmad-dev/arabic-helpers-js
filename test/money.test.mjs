import assert from "node:assert/strict";
import { test } from "node:test";

import { Money } from "../dist/esm/index.js";

test("formats with thousands separator", () => {
  assert.strictEqual(Money.formatEgp(1234.5), "1,234.50 ج.م.");
  assert.strictEqual(Money.formatEgp(1000000), "1,000,000.00 ج.م.");
});

test("zero and negative", () => {
  assert.strictEqual(Money.formatEgp(0), "0.00 ج.م.");
  assert.strictEqual(Money.formatEgp(-50), "-50.00 ج.م.");
});

test("decimals option", () => {
  assert.strictEqual(Money.formatEgp(99, { decimals: 0 }), "99 ج.م.");
  assert.strictEqual(Money.formatEgp(99.9, { decimals: 3 }), "99.900 ج.م.");
});

test("rounding", () => {
  assert.strictEqual(Money.formatEgp(10.006), "10.01 ج.م.");
  assert.strictEqual(Money.formatEgp(10.004), "10.00 ج.م.");
});

test("Arabic digits and separators", () => {
  assert.strictEqual(
    Money.formatEgp(1234.5, { arabicDigits: true }),
    "١٬٢٣٤٫٥٠ ج.م.",
  );
});

test("custom symbol", () => {
  assert.strictEqual(Money.formatEgp(99, { symbol: "EGP" }), "99.00 EGP");
  assert.strictEqual(Money.formatEgp(99, { symbol: "" }), "99.00");
});

test("string amount with commas and Arabic digits", () => {
  assert.strictEqual(Money.formatEgp("1,234.5"), "1,234.50 ج.م.");
  assert.strictEqual(Money.formatEgp("٢٥٠"), "250.00 ج.م.");
});

test("piasters", () => {
  assert.strictEqual(Money.formatPiasters(150), "1.50 ج.م.");
  assert.strictEqual(
    Money.formatPiasters(99, { arabicDigits: true }),
    "٠٫٩٩ ج.م.",
  );
});
