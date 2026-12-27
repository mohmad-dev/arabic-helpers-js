import assert from "node:assert/strict";
import { test } from "node:test";

import {
  PrivacyMask,
  maskArabicName,
  maskEmail,
  maskMobileNumber,
} from "../dist/esm/index.js";

test("Egyptian and Saudi mobiles keep code, head and tail", () => {
  assert.strictEqual(maskMobileNumber("0101 234 5678"), "+20 10• ••• 5678");
  assert.strictEqual(maskMobileNumber("0501234567"), "+966 50• •• 4567");
  assert.strictEqual(maskMobileNumber("٠١٠١٢٣٤٥٦٧٨"), "+20 10• ••• 5678");
});

test("Gulf number with country hint, custom visible end", () => {
  assert.strictEqual(
    maskMobileNumber("51234567", { country: "KW" }),
    "+965 51• • 4567",
  );
  assert.strictEqual(
    maskMobileNumber("01012345678", { visibleEnd: 2 }),
    "+20 10• ••• •• 78",
  );
});

test("invalid numbers return null", () => {
  assert.strictEqual(maskMobileNumber("123"), null);
  assert.strictEqual(maskMobileNumber(null), null);
  assert.strictEqual(maskMobileNumber(undefined), null);
});

test("email masking", () => {
  assert.strictEqual(maskEmail("mohamed@example.com"), "m•••@example.com");
  assert.strictEqual(maskEmail("a@b.co"), "a•••@b.co");
  assert.strictEqual(maskEmail("not-an-email"), null);
  assert.strictEqual(maskEmail(null), null);
});

test("name initials, Arabic and Latin", () => {
  assert.strictEqual(maskArabicName("محمد أحمد مرعي"), "م. م.");
  assert.strictEqual(maskArabicName("Mohamed Ahmed"), "M. A.");
  assert.strictEqual(maskArabicName("محمد"), "م.");
  assert.strictEqual(maskArabicName("  "), null);
  assert.strictEqual(maskArabicName(null), null);
});

test("namespace agrees", () => {
  assert.strictEqual(PrivacyMask.mobile("01012345678"), "+20 10• ••• 5678");
  assert.strictEqual(PrivacyMask.email("x@y.com"), "x•••@y.com");
});
