import assert from "node:assert/strict";
import { test } from "node:test";

import { Plural } from "../dist/esm/index.js";

const forms = {
  zero: "لا منتجات",
  one: "منتج واحد",
  two: "منتجان",
  few: "منتجات",
  many: "منتجًا",
  other: "منتج",
};

const categories = [
  ["zero", 0, "zero"],
  ["one", 1, "one"],
  ["two", 2, "two"],
  ["three", 3, "few"],
  ["ten", 10, "few"],
  ["eleven", 11, "many"],
  ["ninety-nine", 99, "many"],
  ["hundred", 100, "other"],
  ["hundred and one", 101, "other"],
  ["hundred and three", 103, "few"],
  ["hundred and eleven", 111, "many"],
  ["two hundred", 200, "other"],
  ["thousand", 1000, "other"],
  ["fraction", 1.5, "other"],
  ["negative few", -5, "few"],
];

for (const [name, count, expected] of categories) {
  test(`category: ${name}`, () => {
    assert.strictEqual(Plural.category(count), expected);
  });
}

test("labels", () => {
  assert.strictEqual(Plural.label(0, forms), "لا منتجات");
  assert.strictEqual(Plural.label(1, forms), "منتج واحد");
  assert.strictEqual(Plural.label(2, forms), "منتجان");
  assert.strictEqual(Plural.label(5, forms), "5 منتجات");
  assert.strictEqual(Plural.label(25, forms), "25 منتجًا");
  assert.strictEqual(Plural.label(100, forms), "100 منتج");
  assert.strictEqual(Plural.label(1000, forms), "1,000 منتج");
});

test("label with Arabic digits", () => {
  assert.strictEqual(
    Plural.label(5, forms, { arabicDigits: true }),
    "٥ منتجات",
  );
  assert.strictEqual(
    Plural.label(1000, forms, { arabicDigits: true }),
    "١٬٠٠٠ منتج",
  );
});

test("alwaysShowCount", () => {
  assert.strictEqual(
    Plural.label(1, forms, { alwaysShowCount: true }),
    "1 منتج واحد",
  );
  assert.strictEqual(
    Plural.label(2, forms, { alwaysShowCount: true }),
    "2 منتجان",
  );
});

test("optional forms fall back to other", () => {
  const minimal = { few: "منتجات", many: "منتجًا", other: "منتج" };
  assert.strictEqual(Plural.form(1, minimal), "منتج");
  assert.strictEqual(Plural.label(0, minimal), "0 منتج");
});

test("missing required form throws", () => {
  assert.throws(
    () => Plural.form(5, { many: "منتجًا", other: "منتج" }),
    /Plural forms must include 'few'\./,
  );
});
