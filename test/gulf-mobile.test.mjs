import assert from "node:assert/strict";
import { test } from "node:test";

import { GulfMobile } from "../dist/esm/index.js";

const validNumbers = [
  ["uae local trunk", "0501234567", "AE", "+971501234567"],
  ["uae du prefix", "0581234567", "AE", "+971581234567"],
  ["uae international no country arg", "+971 52 123 4567", null, "+971521234567"],
  ["kuwait local", "51234567", "KW", "+96551234567"],
  ["kuwait 41 range", "41234567", "kw", "+96541234567"],
  ["kuwait 00965", "0096591234567", null, "+96591234567"],
  ["qatar local", "31234567", "QA", "+97431234567"],
  ["qatar international", "+97471234567", null, "+97471234567"],
  ["bahrain local", "39123456", "BH", "+97339123456"],
  ["oman 9 range", "91234567", "OM", "+96891234567"],
  ["oman 71 range", "71234567", "OM", "+96871234567"],
  ["arabic-indic digits", "٠٥٠١٢٣٤٥٦٧", "AE", "+971501234567"],
  ["bare calling code with country", "96551234567", "KW", "+96551234567"],
];

for (const [name, input, country, expected] of validNumbers) {
  test(`normalize valid Gulf number: ${name}`, () => {
    assert.strictEqual(GulfMobile.normalize(input, country), expected);
    assert.strictEqual(GulfMobile.isValid(input, country), true);
  });
}

const invalidNumbers = [
  ["null", null, "AE"],
  ["undefined", undefined, "AE"],
  ["empty", "", "KW"],
  ["bare local without country is ambiguous", "51234567", null],
  ["uae unknown prefix", "0511234567", "AE"],
  ["kuwait fixed line range", "21234567", "KW"],
  ["qatar wrong length", "3123456", "QA"],
  ["bahrain outside mobile blocks", "17123456", "BH"],
  ["oman unallocated 73", "73123456", "OM"],
  ["saudi handled elsewhere", "+966501234567", null],
  ["unsupported country", "0501234567", "EG"],
  ["letters", "050123456a", "AE"],
  ["mismatched country arg", "+971501234567", "KW"],
];

for (const [name, input, country] of invalidNumbers) {
  test(`reject invalid Gulf number: ${name}`, () => {
    assert.strictEqual(GulfMobile.normalize(input, country), null);
    assert.strictEqual(GulfMobile.isValid(input, country), false);
  });
}

test("detectCountry", () => {
  assert.strictEqual(GulfMobile.detectCountry("+971501234567"), "AE");
  assert.strictEqual(GulfMobile.detectCountry("0096551234567"), "KW");
  assert.strictEqual(GulfMobile.detectCountry("+96891234567"), "OM");
  assert.strictEqual(GulfMobile.detectCountry("51234567"), null);
  assert.strictEqual(GulfMobile.detectCountry("+201012345678"), null);
});

test("formatting", () => {
  assert.strictEqual(
    GulfMobile.formatInternational("0501234567", "AE"),
    "+971 50 123 4567",
  );
  assert.strictEqual(
    GulfMobile.formatInternational("51234567", "KW"),
    "+965 5123 4567",
  );
  assert.strictEqual(GulfMobile.formatInternational("123", "KW"), null);
});

test("countries list", () => {
  assert.deepStrictEqual(GulfMobile.countries(), ["AE", "KW", "QA", "BH", "OM"]);
});
