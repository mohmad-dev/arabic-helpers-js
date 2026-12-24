import assert from "node:assert/strict";
import { test } from "node:test";

import { Slug } from "../dist/esm/index.js";

test("Arabic title", () => {
  assert.strictEqual(
    Slug.slugify("أفضل عيادات الأسنان"),
    "afdl-ayadat-alasnan",
  );
});

test("mixed Arabic and Latin", () => {
  assert.strictEqual(Slug.slugify("Laravel شرح كامل"), "laravel-shrh-kaml");
});

test("digits and Arabic digits", () => {
  assert.strictEqual(Slug.slugify("عيادة ٢٠٢٦"), "ayada-2026");
  assert.strictEqual(Slug.slugify("خصم 50%"), "khsm-50");
});

test("punctuation collapses", () => {
  assert.strictEqual(Slug.slugify("أهلاً... وسهلاً بكم!"), "ahla-wshla-bkm");
});

test("custom separator", () => {
  assert.strictEqual(Slug.slugify("أفضل عيادات", "_"), "afdl_ayadat");
});

test("Latin lowercased", () => {
  assert.strictEqual(Slug.slugify("Hello World"), "hello-world");
});

test("empty and symbols only", () => {
  assert.strictEqual(Slug.slugify(""), "");
  assert.strictEqual(Slug.slugify("!!! ؟؟؟"), "");
});

test("diacritics and tatweel ignored", () => {
  assert.strictEqual(Slug.slugify("مُحَمَّــد"), "mhmd");
});

test("slug is ASCII", () => {
  const slug = Slug.slugify(
    "شركة مطرحي للتسويق العقاري في بني سويف الجديدة ٢٠٢٦",
  );
  assert.match(slug, /^[a-z0-9-]+$/);
});
