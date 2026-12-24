import assert from "node:assert/strict";
import { test } from "node:test";

import { EgyptianMobile } from "../dist/esm/index.js";

const validNumbers = [
  ["vodafone local", "01012345678", "+201012345678"],
  ["etisalat local", "01112345678", "+201112345678"],
  ["orange local", "01212345678", "+201212345678"],
  ["we local", "01512345678", "+201512345678"],
  ["international spaced", "+20 101 234 5678", "+201012345678"],
  ["international dashed", "+20-101-234-5678", "+201012345678"],
  ["0020 prefix", "00201012345678", "+201012345678"],
  ["bare country code", "201012345678", "+201012345678"],
  ["bare national", "1012345678", "+201012345678"],
  ["parentheses", "(010) 1234 5678", "+201012345678"],
  ["arabic-indic digits", "٠١٠١٢٣٤٥٦٧٨", "+201012345678"],
  ["surrounding whitespace", "  01012345678  ", "+201012345678"],
];

for (const [name, input, expected] of validNumbers) {
  test(`normalize valid number: ${name}`, () => {
    assert.strictEqual(EgyptianMobile.normalize(input), expected);
    assert.strictEqual(EgyptianMobile.isValid(input), true);
  });
}

const invalidNumbers = [
  ["null", null],
  ["empty", ""],
  ["too short", "0101234567"],
  ["too long", "010123456789"],
  ["unknown prefix 013", "01312345678"],
  ["unknown prefix 014", "01412345678"],
  ["landline cairo", "0223456789"],
  ["letters", "0101234567a"],
  ["foreign number", "+966501234567"],
  ["starts with 02", "02123456789"],
];

for (const [name, input] of invalidNumbers) {
  test(`rejects invalid number: ${name}`, () => {
    assert.strictEqual(EgyptianMobile.normalize(input), null);
    assert.strictEqual(EgyptianMobile.toLocal(input), null);
    assert.strictEqual(EgyptianMobile.isValid(input), false);
    assert.strictEqual(EgyptianMobile.operator(input), null);
  });
}

test("toLocal", () => {
  assert.strictEqual(
    EgyptianMobile.toLocal("+20 101 234 5678"),
    "01012345678",
  );
});

test("operator", () => {
  assert.strictEqual(EgyptianMobile.operator("01012345678"), "Vodafone Egypt");
  assert.strictEqual(EgyptianMobile.operator("01112345678"), "e& Egypt");
  assert.strictEqual(EgyptianMobile.operator("01212345678"), "Orange Egypt");
  assert.strictEqual(EgyptianMobile.operator("01512345678"), "WE");
});

test("formatting", () => {
  assert.strictEqual(
    EgyptianMobile.formatLocal("+201012345678"),
    "0101 234 5678",
  );
  assert.strictEqual(
    EgyptianMobile.formatInternational("01012345678"),
    "+20 101 234 5678",
  );
  assert.strictEqual(EgyptianMobile.formatLocal("123"), null);
  assert.strictEqual(EgyptianMobile.formatInternational(null), null);
});
