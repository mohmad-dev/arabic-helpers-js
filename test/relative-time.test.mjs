import{test}from'node:test';import assert from'node:assert/strict';
import{formatRelativeArabic,relativeFromNow}from'../dist/esm/relative-time.js';
test('formats relative times in Arabic',()=>{assert.match(formatRelativeArabic(-1,'day'),/أمس|يوم/);assert.match(formatRelativeArabic(2,'hour'),/ساع/);const now=new Date('2026-12-27T00:00:00Z');assert.match(relativeFromNow(new Date('2026-12-26T00:00:00Z'),now),/أمس|يوم/);});
