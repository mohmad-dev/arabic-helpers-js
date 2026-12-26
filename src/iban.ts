/** IBAN helpers for Egypt (EG, 29 chars) and Saudi Arabia (SA, 24 chars). */
const LENGTHS: Record<string, number> = { EG: 29, SA: 24, AE: 23, KW: 30, QA: 29 };

export function normalizeIban(input: string): string {
  return input.replace(/[\s-]/g, '').toUpperCase();
}

export function formatIban(input: string): string {
  return normalizeIban(input).replace(/(.{4})/g, '$1 ').trim();
}

export function isValidIban(input: string): boolean {
  const iban = normalizeIban(input);
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(iban)) return false;
  const expected = LENGTHS[iban.slice(0, 2)];
  if (expected !== undefined && iban.length !== expected) return false;
  const rearranged = iban.slice(4) + iban.slice(0, 4);
  let remainder = 0;
  for (const ch of rearranged) {
    const digits = ch >= 'A' && ch <= 'Z' ? String(ch.charCodeAt(0) - 55) : ch;
    for (const d of digits) remainder = (remainder * 10 + Number(d)) % 97;
  }
  return remainder === 1;
}

export function ibanCountry(input: string): string | null {
  const iban = normalizeIban(input);
  return /^[A-Z]{2}/.test(iban) ? iban.slice(0, 2) : null;
}

export function maskIban(input: string): string {
  const iban = normalizeIban(input);
  if (iban.length <= 8) return iban;
  return formatIban(iban.slice(0, 4) + '*'.repeat(iban.length - 8) + iban.slice(-4));
}
