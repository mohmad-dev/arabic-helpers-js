import { toWesternDigits } from "./digits.js";

/**
 * Normalize and validate Gulf (GCC) mobile numbers beyond Saudi Arabia,
 * which has its own SaudiMobile helper: UAE, Kuwait, Qatar, Bahrain
 * and Oman.
 *
 * Local forms are ambiguous across the 8-digit countries (a bare
 * 51234567 could be Kuwaiti or Qatari), so a country code is required
 * unless the number itself carries its international prefix
 * (+971, 00965, ...). Prefix ranges follow the mobile allocations
 * regulators publish with the ITU; allocations change over time.
 */

export type GulfCountry = "AE" | "KW" | "QA" | "BH" | "OM";

const COUNTRIES: Record<
  GulfCountry,
  { code: string; length: number; prefixes: string[] }
> = {
  // 9-digit national number, dialled locally with trunk 0 (050...).
  AE: { code: "971", length: 9, prefixes: ["50", "52", "54", "55", "56", "58"] },
  // 8-digit, no trunk prefix.
  KW: { code: "965", length: 8, prefixes: ["41", "5", "6", "9"] },
  QA: { code: "974", length: 8, prefixes: ["3", "5", "6", "7"] },
  BH: {
    code: "973",
    length: 8,
    prefixes: ["32", "33", "34", "35", "36", "37", "38", "39"],
  },
  OM: {
    code: "968",
    length: 8,
    prefixes: ["71", "72", "74", "75", "76", "77", "78", "79", "9"],
  },
};

/** Supported ISO country codes. */
export function gulfCountries(): GulfCountry[] {
  return Object.keys(COUNTRIES) as GulfCountry[];
}

function parseGulfMobile(
  number: string | null | undefined,
  country?: string | null,
): { code: string; national: string; country: GulfCountry } | null {
  if (number === null || number === undefined) {
    return null;
  }

  let digits = toWesternDigits(number.trim());
  digits = digits.replace(/[ \-.()\u00A0]/g, "");

  let international = false;
  if (digits.startsWith("+")) {
    digits = digits.slice(1);
    international = true;
  } else if (digits.startsWith("00")) {
    digits = digits.slice(2);
    international = true;
  }

  if (!/^[0-9]+$/.test(digits)) {
    return null;
  }

  let candidates: GulfCountry[];
  if (country !== null && country !== undefined) {
    const iso = country.toUpperCase() as GulfCountry;
    if (!(iso in COUNTRIES)) {
      return null;
    }
    candidates = [iso];
  } else {
    if (!international) {
      return null; // bare local numbers are ambiguous
    }
    candidates = gulfCountries();
  }

  for (const iso of candidates) {
    const { code, length, prefixes } = COUNTRIES[iso];
    let national = digits;

    if (
      international ||
      (national.startsWith(code) && national.length === code.length + length)
    ) {
      if (!national.startsWith(code)) {
        continue;
      }
      national = national.slice(code.length);
    }

    // UAE local form carries a trunk 0: 0501234567 -> 501234567
    if (iso === "AE" && national.length === length + 1 && national.startsWith("0")) {
      national = national.slice(1);
    }

    if (national.length !== length) {
      continue;
    }

    if (prefixes.some((prefix) => national.startsWith(prefix))) {
      return { code, national, country: iso };
    }
  }

  return null;
}

/**
 * Normalize to E.164 (+971501234567), or null when invalid.
 * `country` is an ISO code (AE, KW, QA, BH, OM); it may be omitted
 * only when the number carries its international prefix.
 */
export function normalizeGulfMobile(
  number: string | null | undefined,
  country?: string | null,
): string | null {
  const parsed = parseGulfMobile(number, country);
  return parsed === null ? null : `+${parsed.code}${parsed.national}`;
}

export function isValidGulfMobile(
  number: string | null | undefined,
  country?: string | null,
): boolean {
  return parseGulfMobile(number, country) !== null;
}

/**
 * ISO country code for a number with an international prefix,
 * or null when it has none or is not a valid Gulf mobile.
 */
export function detectGulfCountry(
  number: string | null | undefined,
): GulfCountry | null {
  return parseGulfMobile(number, null)?.country ?? null;
}

/** Human-readable grouping, e.g. "+971 50 123 4567" / "+965 5123 4567". */
export function formatGulfMobileInternational(
  number: string | null | undefined,
  country?: string | null,
): string | null {
  const parsed = parseGulfMobile(number, country);
  if (parsed === null) {
    return null;
  }
  const { code, national } = parsed;
  return national.length === 9
    ? `+${code} ${national.slice(0, 2)} ${national.slice(2, 5)} ${national.slice(5)}`
    : `+${code} ${national.slice(0, 4)} ${national.slice(4)}`;
}

/** Namespace-style access, mirroring the PHP `GulfMobile` class. */
export const GulfMobile = {
  normalize: normalizeGulfMobile,
  isValid: isValidGulfMobile,
  detectCountry: detectGulfCountry,
  formatInternational: formatGulfMobileInternational,
  countries: gulfCountries,
} as const;
