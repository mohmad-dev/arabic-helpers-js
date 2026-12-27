import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Iban, isValidIban, formatIban, normalizeIban, ibanCountry, maskIban } from '../dist/esm/index.js';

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


// Published example IBANs (Saudi/UAE/Kuwait/Qatar/Bahrain/Jordan/
// Lebanon) plus a structurally valid Egyptian example.
const VALID = [
  "SA0380000000608010167519",
  "AE070331234567890123456",
  "KW81CBKU0000000000001234560101",
  "QA58DOHB00001234567890ABCDEFG",
  "BH67BMAG00001299123456",
  "JO94CBJO0010000000000131000302",
  "LB62099900000001001901229114",
  "EG160001000100000000000000001",
];

test("valid Arab-country IBANs pass", () => {
  for (const iban of VALID) {
    assert.strictEqual(isValidIban(iban), true, iban);
  }
});

test("spaces, dashes, lowercase and Arabic digits are accepted", () => {
  assert.strictEqual(isValidIban("sa03 8000 0000 6080 1016 7519"), true);
  assert.strictEqual(isValidIban("SA03-8000-0000-6080-1016-7519"), true);
  assert.strictEqual(isValidIban("SA٠٣٨٠٠٠٠٠٠٠٦٠٨٠١٠١٦٧٥١٩"), true);
});

test("a single changed digit fails the checksum", () => {
  assert.strictEqual(isValidIban("SA0380000000608010167518"), false);
  assert.strictEqual(isValidIban("EG160001000100000000000000002"), false);
});

test("wrong length for the country fails even with a good checksum shape", () => {
  assert.strictEqual(isValidIban("SA038000000060801016751"), false);
  assert.strictEqual(isValidIban("EG16000100010000000000000001"), false);
});

test("garbage and empty input", () => {
  for (const bad of ["", "hello", "12345", null, undefined]) {
    assert.strictEqual(isValidIban(bad), false, String(bad));
  }
  assert.strictEqual(normalizeIban(""), null);
  assert.strictEqual(normalizeIban(null), null);
});

test("normalize, country and grouping", () => {
  assert.strictEqual(
    normalizeIban("eg16 0001 0001 0000 0000 0000 0000 1"),
    "EG160001000100000000000000001",
  );
  assert.strictEqual(ibanCountry("SA0380000000608010167519"), "SA");
  assert.strictEqual(ibanCountry("nope"), null);
  assert.strictEqual(
    formatIban("SA0380000000608010167519"),
    "SA03 8000 0000 6080 1016 7519",
  );
  assert.strictEqual(formatIban("SA0380000000608010167518"), null);
});

test("namespace agrees", () => {
  assert.strictEqual(Iban.isValid(VALID[0]), true);
  assert.ok(Iban.countries().includes("EG"));
});
