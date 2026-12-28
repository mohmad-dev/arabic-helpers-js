import assert from "node:assert/strict";
import { test } from "node:test";
import { formatEgp, normalizeEgyptianMobile } from "@mohmad-dev/arabic-helpers-js";

test("React Native example accepts a complete number and formats the order total", () => {
  assert.equal(normalizeEgyptianMobile(""), null);
  assert.equal(normalizeEgyptianMobile("٠١٠١"), null);
  assert.equal(normalizeEgyptianMobile("٠١٠١ ٢٣٤ ٥٦٧٨"), "+201012345678");
  assert.equal(formatEgp(125.5, { arabicDigits: true }), "١٢٥٫٥٠ ج.م.");
});
