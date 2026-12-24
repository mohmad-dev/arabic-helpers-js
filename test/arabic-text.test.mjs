import assert from "node:assert/strict";
import { test } from "node:test";

import { ArabicText } from "../dist/esm/index.js";

test("normalizes alef forms", () => {
  assert.strictEqual(
    ArabicText.normalize("أحمد إبراهيم آمن"),
    "احمد ابراهيم امن",
  );
});

test("normalizes ya", () => {
  assert.strictEqual(ArabicText.normalize("على مصطفى"), "علي مصطفي");
});

test("ta marbuta kept by default", () => {
  assert.strictEqual(ArabicText.normalize("مدرسة"), "مدرسة");
});

test("ta marbuta optional", () => {
  assert.strictEqual(
    ArabicText.normalize("مدرسة", { normalizeTaMarbuta: true }),
    "مدرسه",
  );
});

test("removes diacritics", () => {
  assert.strictEqual(
    ArabicText.normalize("بِسْمِ اللَّهِ الرَّحْمَٰنِ"),
    "بسم الله الرحمن",
  );
  assert.strictEqual(ArabicText.removeDiacritics("كِتَابٌ"), "كتاب");
});

test("removes tatweel", () => {
  assert.strictEqual(ArabicText.normalize("محمـــد"), "محمد");
});

test("normalizes hamza", () => {
  assert.strictEqual(ArabicText.normalize("مؤمن سائل"), "مومن سايل");
});

test("options can be disabled", () => {
  assert.strictEqual(
    ArabicText.normalize("أحمد على", {
      normalizeAlef: false,
      normalizeYa: false,
    }),
    "أحمد على",
  );
});

test("digits optional", () => {
  assert.strictEqual(ArabicText.normalize("سنة ٢٠٢٦"), "سنة ٢٠٢٦");
  assert.strictEqual(
    ArabicText.normalize("سنة ٢٠٢٦", { normalizeDigits: true }),
    "سنة 2026",
  );
});

test("collapses whitespace", () => {
  assert.strictEqual(
    ArabicText.normalize("  أهلاً \n  وسهلاً  "),
    "اهلا وسهلا",
  );
});

test("containsArabic", () => {
  assert.strictEqual(ArabicText.containsArabic("hello مرحبا"), true);
  assert.strictEqual(ArabicText.containsArabic("hello 123"), false);
});

test("arabicRatio", () => {
  assert.strictEqual(ArabicText.arabicRatio("مرحبا"), 1.0);
  assert.strictEqual(ArabicText.arabicRatio("hello"), 0.0);
  assert.strictEqual(ArabicText.arabicRatio("123 !"), 0.0);
  assert.ok(Math.abs(ArabicText.arabicRatio("اب cd") - 0.5) < 0.001);
});
