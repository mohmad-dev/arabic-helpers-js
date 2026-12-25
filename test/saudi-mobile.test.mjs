import assert from "node:assert/strict";
import { test } from "node:test";

import { SaudiMobile } from "../dist/esm/index.js";

const validNumbers = [
  ["stc local", "0501234567", "+966501234567"],
  ["mobily local", "0541234567", "+966541234567"],
  ["zain local", "0581234567", "+966581234567"],
  ["virgin local", "0571234567", "+966571234567"],
  ["international spaced", "+966 50 123 4567", "+966501234567"],
  ["00966 prefix", "00966501234567", "+966501234567"],
  ["bare country code", "966501234567", "+966501234567"],
  ["bare national", "501234567", "+966501234567"],
  ["arabic-indic digits", "٠٥٠١٢٣٤٥٦٧", "+966501234567"],
];

for (const [name, input, expected] of validNumbers) {
  test(`normalize valid Saudi number: ${name}`, () => {
    assert.strictEqual(SaudiMobile.normalize(input), expected);
    assert.strictEqual(SaudiMobile.isValid(input), true);
  });
}

const invalidNumbers = [
  ["null", null],
  ["undefined", undefined],
  ["empty", ""],
  ["egyptian number", "01012345678"],
  ["unknown prefix 051", "0511234567"],
  ["unknown prefix 052", "0521234567"],
  ["too short", "050123456"],
  ["landline", "0112345678"],
  ["letters", "050123456a"],
];

for (const [name, input] of invalidNumbers) {
  test(`invalid Saudi number: ${name}`, () => {
    assert.strictEqual(SaudiMobile.normalize(input), null);
    assert.strictEqual(SaudiMobile.isValid(input), false);
    assert.strictEqual(SaudiMobile.operator(input), null);
  });
}

test("Saudi operator lookup", () => {
  assert.strictEqual(SaudiMobile.operator("0551234567"), "STC");
  assert.strictEqual(SaudiMobile.operator("0561234567"), "Mobily");
  assert.strictEqual(SaudiMobile.operator("0591234567"), "Zain");
  assert.strictEqual(SaudiMobile.operator("0571234567"), "Virgin Mobile");
});

test("Saudi formatting", () => {
  assert.strictEqual(SaudiMobile.formatLocal("0501234567"), "0501 234 567");
  assert.strictEqual(
    SaudiMobile.formatInternational("0501234567"),
    "+966 50 123 4567",
  );
  assert.strictEqual(SaudiMobile.formatLocal("123"), null);
  assert.strictEqual(SaudiMobile.toLocal("+966501234567"), "0501234567");
});
