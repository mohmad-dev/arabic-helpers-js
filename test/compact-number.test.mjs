import{test}from'node:test';import assert from'node:assert/strict';
import{formatCompactArabic,formatPercentArabic}from'../dist/esm/compact-number.js';
test('formats compact numbers and percents',()=>{assert.match(formatCompactArabic(1200),/ألف/);assert.equal(formatCompactArabic(1200,'en'),'1.2K');assert.match(formatPercentArabic(0.5),/٥٠|50/);});
