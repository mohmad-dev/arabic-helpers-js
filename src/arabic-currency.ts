import { parseArabicNumber, toArabicIndicDigits } from "./digits.js";
import { formatNumber } from "./format.js";

/**
 * Formatting for Arab currencies beyond the Egyptian pound
 * (which `Money.formatEgp` already covers): Saudi riyal, UAE
 * dirham, Kuwaiti dinar, Qatari riyal, Bahraini dinar, Omani
 * rial, Jordanian dinar and Moroccan dirham — with each
 * currency's real subunit decimals (KWD/BHD/OMR/JOD use three).
 */

export type ArabicCurrencyCode =
  | "EGP" | "SAR" | "AED" | "KWD" | "QAR"
  | "BHD" | "OMR" | "JOD" | "MAD";

interface CurrencyInfo {
  symbol: string;
  decimals: number;
}

const CURRENCIES: Readonly<Record<ArabicCurrencyCode, CurrencyInfo>> = {
  EGP: { symbol: "ج.م.", decimals: 2 },
  SAR: { symbol: "ر.س.", decimals: 2 },
  AED: { symbol: "د.إ.", decimals: 2 },
  KWD: { symbol: "د.ك.", decimals: 3 },
  QAR: { symbol: "ر.ق.", decimals: 2 },
  BHD: { symbol: "د.ب.", decimals: 3 },
  OMR: { symbol: "ر.ع.", decimals: 3 },
  JOD: { symbol: "د.أ.", decimals: 3 },
  MAD: { symbol: "د.م.", decimals: 2 },
};

export interface FormatArabicCurrencyOptions {
  /** Override the currency's default decimal places. */
  decimals?: number;
  /** Use Arabic-Indic digits and Arabic separators ٬ ٫. */
  arabicDigits?: boolean;
  /** Show the ISO code ("SAR") instead of the Arabic symbol. */
  useCode?: boolean;
}

/** Supported currency codes. */
export function arabicCurrencies(): ArabicCurrencyCode[] {
  return Object.keys(CURRENCIES) as ArabicCurrencyCode[];
}

/**
 * Format an amount in an Arab currency. String amounts in Arabic
 * digits are parsed like `formatEgp`; malformed strings format as
 * zero. Throws RangeError for an unsupported currency code.
 *
 * @example
 * formatArabicCurrency(1234.5, "SAR");                       // "1,234.50 ر.س."
 * formatArabicCurrency(12.5, "KWD");                         // "12.500 د.ك."
 * formatArabicCurrency(99, "AED", { arabicDigits: true });   // "٩٩٫٠٠ د.إ."
 * formatArabicCurrency(99, "SAR", { useCode: true });        // "99.00 SAR"
 */
export function formatArabicCurrency(
  amount: number | string,
  currency: ArabicCurrencyCode,
  options: FormatArabicCurrencyOptions = {},
): string {
  // Own-property check only: a plain lookup resolves inherited
  // Object.prototype members ("constructor", "toString", ...) and would
  // format with an undefined symbol instead of throwing.
  const info = Object.hasOwn(CURRENCIES, currency)
    ? CURRENCIES[currency]
    : undefined;
  if (info === undefined) {
    throw new RangeError(
      `Unsupported currency '${currency}', expected one of ${arabicCurrencies().join(", ")}.`,
    );
  }
  const parsed = parseArabicNumber(amount);
  const value = parsed === null ? 0 : parsed;
  const decimals = Math.max(
    0,
    Math.trunc(options.decimals ?? info.decimals),
  );

  let formatted: string;
  if (options.arabicDigits) {
    formatted = formatNumber(value, decimals, "٫", "٬");
    formatted = toArabicIndicDigits(formatted);
  } else {
    formatted = formatNumber(value, decimals, ".", ",");
  }
  const label = options.useCode ? currency : info.symbol;
  return `${formatted} ${label}`;
}

/** Namespace-style access. */
export const ArabicCurrency = {
  format: formatArabicCurrency,
  codes: arabicCurrencies,
} as const;
