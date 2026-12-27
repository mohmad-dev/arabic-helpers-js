import{test}from'node:test';import assert from'node:assert/strict';
import{formatHijri,hijriParts}from'../dist/esm/hijri-date.js';
import { HijriDate, formatHijriDate, hijriDateParts, hijriMonthName } from '../dist/esm/index.js';
test('converts Gregorian dates to Hijri',()=>{const date=new Date(Date.UTC(2026,11,27));const parts=hijriParts(date);assert.ok(parts.year>=1447&&parts.year<=1449);assert.ok(parts.month>=1&&parts.month<=12);assert.ok(parts.day>=1&&parts.day<=30);assert.ok(formatHijri(date).length>5);});


// 1 Ramadan 1445 AH (Umm al-Qura) fell on 11 March 2024.
const ramadan = new Date(Date.UTC(2024, 2, 11, 12));

test("parts of a known Ramadan date", () => {
  assert.deepStrictEqual(hijriDateParts(ramadan, { timeZone: "UTC" }), {
    day: 1,
    month: 9,
    monthName: "رمضان",
    year: 1445,
  });
});

test("formatted with era, without era, Arabic digits", () => {
  assert.strictEqual(
    formatHijriDate(ramadan, { timeZone: "UTC" }),
    "1 رمضان 1445 هـ",
  );
  assert.strictEqual(
    formatHijriDate(ramadan, { timeZone: "UTC", withEra: false }),
    "1 رمضان 1445",
  );
  assert.strictEqual(
    formatHijriDate(ramadan, { timeZone: "UTC", arabicDigits: true }),
    "١ رمضان ١٤٤٥ هـ",
  );
});

test("month names 1-12 and range errors", () => {
  assert.strictEqual(hijriMonthName(1), "محرم");
  assert.strictEqual(hijriMonthName(12), "ذو الحجة");
  assert.throws(() => hijriMonthName(0), RangeError);
  assert.throws(() => hijriMonthName(13), RangeError);
});

test("invalid dates throw", () => {
  assert.throws(() => formatHijriDate(new Date("nope")), RangeError);
  assert.throws(() => hijriDateParts(null), RangeError);
});

test("namespace agrees", () => {
  assert.strictEqual(
    HijriDate.format(ramadan, { timeZone: "UTC" }),
    formatHijriDate(ramadan, { timeZone: "UTC" }),
  );
});
