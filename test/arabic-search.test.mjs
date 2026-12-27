import assert from "node:assert/strict";
import { test } from "node:test";

import {
  ArabicSearch,
  filterArabicSearch,
  matchesArabicSearch,
  scoreArabicSearch,
  tokenizeArabicSearch,
} from "../dist/esm/index.js";

test("tokenize normalizes alef, ta marbuta and digits", () => {
  assert.deepStrictEqual(tokenizeArabicSearch("عيادات الأسنان، ٢٠٢٦"), [
    "عيادات",
    "الاسنان",
    "2026",
  ]);
  assert.deepStrictEqual(tokenizeArabicSearch("  "), []);
});

test("matches across spelling variants", () => {
  assert.strictEqual(matchesArabicSearch("عيادات الأسنان الحديثة", "اسنان"), true);
  assert.strictEqual(matchesArabicSearch("مدرسة النور", "مدرسه"), true);
  assert.strictEqual(matchesArabicSearch("أحمد إبراهيم", "احمد"), true);
  assert.strictEqual(matchesArabicSearch("عيادة 2026", "عيادة ٢٠٢٦"), true);
  assert.strictEqual(matchesArabicSearch("عيادات الأسنان", "عيون"), false);
});

test("all tokens required by default, any with option", () => {
  assert.strictEqual(matchesArabicSearch("عيادات الأسنان", "عيادات عيون"), false);
  assert.strictEqual(
    matchesArabicSearch("عيادات الأسنان", "عيادات عيون", {
      requireAllTokens: false,
    }),
    true,
  );
});

test("empty query matches everything", () => {
  assert.strictEqual(matchesArabicSearch("أي نص", ""), true);
  assert.strictEqual(scoreArabicSearch("أي نص", ""), 0);
});

test("whole word scores above prefix above substring", () => {
  const exact = scoreArabicSearch("مركز اسنان", "اسنان");
  const prefix = scoreArabicSearch("اسنانية", "اسنان");
  const substring = scoreArabicSearch("بالاسنان", "اسنان");
  assert.ok(exact > prefix && prefix > substring && substring > 0);
});

test("filter ranks best first and keeps order on ties", () => {
  const clinics = [
    { name: "عيادة النور" },
    { name: "عيادات الأسنان الحديثة" },
    { name: "مركز اسنان" },
    { name: "مستشفى عام" },
  ];
  const result = filterArabicSearch(clinics, "اسنان", (c) => c.name);
  assert.deepStrictEqual(
    result.map((c) => c.name),
    ["مركز اسنان", "عيادات الأسنان الحديثة"],
  );
  assert.deepStrictEqual(filterArabicSearch(clinics, "", (c) => c.name), clinics);
});

test("namespace agrees", () => {
  assert.strictEqual(ArabicSearch.matches("مدرسة", "مدرسه"), true);
});
