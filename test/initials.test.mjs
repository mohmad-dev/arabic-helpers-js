import{test}from'node:test';import assert from'node:assert/strict';
import{arabicInitials,firstName}from'../dist/esm/initials.js';
test('builds initials from Arabic names',()=>{assert.equal(arabicInitials('محمد أحمد مرعي'),'م. أ. م.');assert.equal(arabicInitials('سارة'),'س.');assert.equal(arabicInitials('  '),'');assert.equal(firstName('محمد أحمد'),'محمد');});
