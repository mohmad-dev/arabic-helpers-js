import { toArabicIndicDigits, toWesternDigits } from "./digits.js";
import { formatNumber } from "./format.js";

/**
 * Egyptian pound (EGP) amount formatting for invoices, receipts and
 * storefronts. Formatting only — amounts stay number/string in your code;
 * use integer piasters or a money library for arithmetic.
 */

export interface FormatEgpOptions {
  /** Decimal places (default 2) */
  decimals?: number;
  /** Use Arabic-Indic digits and Arabic separators ٬ ٫ (default false) */
  arabicDigits?: boolean;
  /** Currency symbol appended after the amount (default "ج.م.") */
  symbol?: string;
}

export interface FormatPiastersOptions {
  /** Use Arabic-Indic digits and Arabic separators ٬ ٫ (default false) */
  arabicDigits?: boolean;
}

/**
 * Format an amount in EGP.
 *
 * @example
 * formatEgp(1234.5); // "1,234.50 ج.م."
 * formatEgp(1234.5, { arabicDigits: true }); // "١٬٢٣٤٫٥٠ ج.م."
 * formatEgp(99, { decimals: 0 }); // "99 ج.م."
 * formatEgp(99, { symbol: "EGP" }); // "99.00 EGP"
 * formatEgp(-50); // "-50.00 ج.م."
 */
export function formatEgp(
  amount: number | string,
  options: FormatEgpOptions = {},
): string {
  const { decimals = 2, arabicDigits = false, symbol = "ج.م." } = options;

  const parsed = parseFloat(
    toWesternDigits(String(amount).replace(/,/g, "")),
  );
  const value = Number.isNaN(parsed) ? 0 : parsed;
  const places = Math.max(0, Math.trunc(decimals));

  let formatted: string;
  if (arabicDigits) {
    // Arabic thousands separator ٬ (U+066C) and decimal separator ٫ (U+066B).
    formatted = formatNumber(value, places, "\u066B", "\u066C");
    formatted = toArabicIndicDigits(formatted);
  } else {
    formatted = formatNumber(value, places, ".", ",");
  }

  return symbol === "" ? formatted : `${formatted} ${symbol}`;
}

/**
 * Convert piasters (قرش) to a formatted EGP string.
 * 100 piasters = 1 EGP.
 */
export function formatPiasters(
  piasters: number,
  options: FormatPiastersOptions | boolean = {},
): string {
  const arabicDigits =
    typeof options === "boolean" ? options : (options.arabicDigits ?? false);
  return formatEgp(piasters / 100, { arabicDigits });
}

/** Namespace-style access, mirroring the PHP `Money` class. */
export const Money = {
  formatEgp,
  formatPiasters,
} as const;
