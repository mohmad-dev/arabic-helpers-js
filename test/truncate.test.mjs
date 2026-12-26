import{test}from'node:test';import assert from'node:assert/strict';
import{truncateArabic,graphemeLength}from'../dist/esm/truncate.js';
test('truncates without splitting combining marks',()=>{assert.equal(truncateArabic('مرحبا بالعالم',5),'مرحب…');assert.equal(truncateArabic('سلام',10),'سلام');assert.equal(graphemeLength('أَحْمَد'),4);assert.throws(()=>truncateArabic('سلام',0),RangeError);});
