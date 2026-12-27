import{test}from'node:test';import assert from'node:assert/strict';
import{compareArabic,sortArabic,sortByArabic}from'../dist/esm/arabic-sort.js';
test('sorts Arabic names without mutating input',()=>{const input=['باسم','أحمد','تامر'];assert.deepEqual(sortArabic(input),['أحمد','باسم','تامر']);assert.equal(input[0],'باسم');assert.ok(compareArabic('أحمد','باسم')<0);assert.deepEqual(sortByArabic([{n:'ب'},{n:'أ'}],x=>x.n).map(x=>x.n),['أ','ب']);});
