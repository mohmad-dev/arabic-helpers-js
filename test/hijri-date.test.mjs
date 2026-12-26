import{test}from'node:test';import assert from'node:assert/strict';
import{formatHijri,hijriParts}from'../dist/esm/hijri-date.js';
test('converts Gregorian dates to Hijri',()=>{const date=new Date(Date.UTC(2026,11,27));const parts=hijriParts(date);assert.ok(parts.year>=1447&&parts.year<=1449);assert.ok(parts.month>=1&&parts.month<=12);assert.ok(parts.day>=1&&parts.day<=30);assert.ok(formatHijri(date).length>5);});
