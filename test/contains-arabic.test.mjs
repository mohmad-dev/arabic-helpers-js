import{test}from'node:test';import assert from'node:assert/strict';
import{hasArabic,arabicRatio,isMostlyArabic}from'../dist/esm/contains-arabic.js';
test('detects Arabic script and its share of letters',()=>{assert.equal(hasArabic('hello مرحبا'),true);assert.equal(hasArabic('hello'),false);assert.equal(arabicRatio('مرحبا 123'),1);assert.equal(arabicRatio('hello مرحبا'),0.5);assert.equal(isMostlyArabic('مرحبا بالعالم'),true);});
