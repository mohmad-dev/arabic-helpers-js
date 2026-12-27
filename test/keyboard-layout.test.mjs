import assert from "node:assert/strict";
import { test } from "node:test";

import {
  KeyboardLayout,
  arabicToEnglishKeyboard,
  englishToArabicKeyboard,
} from "../dist/esm/index.js";

test("English layout accident back to Arabic", () => {
  assert.strictEqual(englishToArabicKeyboard("hgl]vsi"), "المدرسه");
  assert.strictEqual(englishToArabicKeyboard("sghl"), "سلام");
  assert.strictEqual(englishToArabicKeyboard("lvpfh"), "مرحبا");
});

test("Arabic layout accident back to English", () => {
  assert.strictEqual(arabicToEnglishKeyboard("اثممخ"), "hello");
  assert.strictEqual(arabicToEnglishKeyboard("سلام"), "sghl");
});

test("digits, spaces and punctuation pass through", () => {
  assert.strictEqual(englishToArabicKeyboard("sghl 123!"), "سلام 123!");
  assert.strictEqual(arabicToEnglishKeyboard("اثممخ 123"), "hello 123");
  assert.strictEqual(englishToArabicKeyboard(""), "");
});

test("uppercase maps like lowercase", () => {
  assert.strictEqual(englishToArabicKeyboard("SGHL"), "سلام");
});

test("round trip for single-key letters", () => {
  // "b" is excluded: it maps to the two-letter "لا" key.
  const original = "the quick red fox jumps";
  assert.strictEqual(
    arabicToEnglishKeyboard(englishToArabicKeyboard(original)),
    original,
  );
});

test("namespace agrees", () => {
  assert.strictEqual(KeyboardLayout.englishToArabic("sghl"), "سلام");
  assert.strictEqual(KeyboardLayout.arabicToEnglish("سلام"), "sghl");
});
