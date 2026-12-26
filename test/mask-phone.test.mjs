import{test}from'node:test';import assert from'node:assert/strict';
import{maskPhone}from'../dist/esm/mask-phone.js';
test('masks the middle of a phone number',()=>{assert.equal(maskPhone('+201012345678'),'+20********78');assert.equal(maskPhone('01012345678',3),'01******678');assert.equal(maskPhone('123'),'***');});
