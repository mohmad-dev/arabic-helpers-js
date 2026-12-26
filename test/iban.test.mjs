import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isValidIban, formatIban, normalizeIban, ibanCountry, maskIban } from '../dist/esm/index.js';

const EG = 'EG380019000500000000263180002';
const SA = 'SA0380000000608010167519';

test('valid EG and SA IBANs pass mod-97', () => {
  assert.equal(isValidIban(EG), true);
  assert.equal(isValidIban(SA), true);
  assert.equal(isValidIban(formatIban(EG)), true);
});

test('invalid IBANs are rejected', () => {
  assert.equal(isValidIban('EG380019000500000000263180003'), false);
  assert.equal(isValidIban('EG123'), false);
  assert.equal(isValidIban('not-an-iban'), false);
  assert.equal(isValidIban(''), false);
});

test('normalize, format, country and mask', () => {
  assert.equal(normalizeIban('eg38 0019-0005'), 'EG3800190005');
  assert.equal(formatIban(SA), 'SA03 8000 0000 6080 1016 7519');
  assert.equal(ibanCountry(EG), 'EG');
  assert.equal(ibanCountry('123'), null);
  assert.ok(maskIban(EG).startsWith('EG38'));
  assert.ok(maskIban(EG).replace(/ /g, '').endsWith('0002'));
  assert.ok(maskIban(EG).includes('*'));
});
