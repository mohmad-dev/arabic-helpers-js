import assert from "node:assert/strict";
import { test } from "node:test";

import { Arabic } from "../dist/esm/index.js";

test("shortcuts", () => {
  assert.strictEqual(Arabic.normalizeText("أحمد"), "احمد");
  assert.strictEqual(Arabic.slug("أفضل عيادات"), "afdl-ayadat");
  assert.strictEqual(Arabic.westernDigits("٢٠٢٦"), "2026");
  assert.strictEqual(Arabic.arabicDigits("2026"), "٢٠٢٦");
  assert.strictEqual(Arabic.normalizeMobile("0101 234 5678"), "+201012345678");
  assert.strictEqual(Arabic.isValidMobile("01512345678"), true);
  assert.strictEqual(Arabic.isValidMobile("01312345678"), false);
  assert.strictEqual(Arabic.egp(250), "250.00 ج.م.");
  assert.strictEqual(
    Arabic.plural(3, { few: "منتجات", many: "منتجًا", other: "منتج" }),
    "3 منتجات",
  );
});
