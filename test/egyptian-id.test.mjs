import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeEgyptianId, isValidEgyptianIdFormat, egyptianIdBirthDate,
  egyptianIdGovernorate, egyptianIdGender, egyptianIdAge,
  isEgyptianIdAdult, maskEgyptianId, formatEgyptianId, parseEgyptianId,
} from '../dist/esm/index.js';

// Synthetic IDs: 1990-01-15 Cairo male; 2005-06-20 Giza female.
const MALE = '29001150112315';
const FEMALE = '30506202112325';
const ON = new Date(Date.UTC(2026, 11, 27));

test('format validation', () => {
  assert.equal(isValidEgyptianIdFormat(MALE), true);
  assert.equal(isValidEgyptianIdFormat(FEMALE), true);
  assert.equal(isValidEgyptianIdFormat('29002300112315'), false); // Feb 30
  assert.equal(isValidEgyptianIdFormat('29001159912315'), false); // governorate 99
  assert.equal(isValidEgyptianIdFormat('123'), false);
});

test('birth date, governorate, gender, age', () => {
  assert.equal(egyptianIdBirthDate(MALE).toISOString().slice(0, 10), '1990-01-15');
  assert.equal(egyptianIdGovernorate(MALE), 'Cairo');
  assert.equal(egyptianIdGovernorate(FEMALE), 'Giza');
  assert.equal(egyptianIdGender(MALE), 'male');
  assert.equal(egyptianIdGender(FEMALE), 'female');
  assert.equal(egyptianIdAge(MALE, ON), 36);
  assert.equal(egyptianIdAge(FEMALE, ON), 21);
  assert.equal(isEgyptianIdAdult(FEMALE, ON), true);
});

test('normalize Arabic digits, mask, format, parse', () => {
  assert.equal(normalizeEgyptianId('٢٩٠٠١١٥٠١١٢٣١٥'), MALE);
  assert.equal(maskEgyptianId(MALE), '290*******2315');
  assert.equal(formatEgyptianId(MALE), '2 900115 01 12315');
  const info = parseEgyptianId(FEMALE, ON);
  assert.equal(info.governorateCode, '21');
  assert.equal(info.age, 21);
  assert.equal(parseEgyptianId('nope'), null);
});
