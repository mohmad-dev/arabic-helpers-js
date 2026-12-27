import { toWesternDigits } from "./digits.js";
import { normalizeEgyptianMobile } from "./egyptian-mobile.js";
import { normalizeGulfMobile } from "./gulf-mobile.js";
import { normalizeSaudiMobile } from "./saudi-mobile.js";

/**
 * Privacy masking for OTP screens, order confirmations and admin
 * lists: show enough of a phone/email/name for the owner to
 * recognize it ("أرسلنا كودًا إلى +20 10• ••• 5678") without
 * printing the whole identifier.
 */

export interface MaskMobileOptions {
  /** Digits kept visible at the end (default 4). */
  visibleEnd?: number;
  /** Mask character (default "•"). */
  maskChar?: string;
  /** Country hint for ambiguous local numbers, as in WhatsApp links. */
  country?: string | null;
}

/**
 * Mask a mobile number, keeping the country code, the first two
 * national digits and the last `visibleEnd` digits.
 * Returns `null` for a number that cannot be normalized.
 *
 * @example
 * maskMobileNumber("0101 234 5678"); // "+20 10• ••• 5678"
 * maskMobileNumber("0501234567");    // "+966 50• •• 4567"
 */
export function maskMobileNumber(
  number: string | null | undefined,
  options: MaskMobileOptions = {},
): string | null {
  const hint = options.country?.trim().toUpperCase();
  // National lengths differ (EG 10, SA/AE 9, KW/QA/BH/OM 8) and
  // cannot be inferred from the total: +20 and +966 numbers are
  // both 12 digits. Track which normalizer matched instead.
  const candidates: Array<[string | null, number]> =
    hint === "EG"
      ? [[normalizeEgyptianMobile(number), 10]]
      : hint === "SA"
        ? [[normalizeSaudiMobile(number), 9]]
        : hint
          ? [[normalizeGulfMobile(number, hint), hint === "AE" ? 9 : 8]]
          : [
              [normalizeEgyptianMobile(number), 10],
              [normalizeSaudiMobile(number), 9],
              [normalizeGulfMobile(number), 8],
            ];
  const matched = candidates.find(([candidate]) => candidate !== null);
  if (matched === undefined) {
    return null;
  }
  const [e164, nationalLength] = matched as [string, number];
  const digits = e164.slice(1);
  const countryCode = digits.slice(0, digits.length - nationalLength);
  const national = digits.slice(digits.length - nationalLength);
  const visibleEnd = Math.min(
    Math.max(0, Math.trunc(options.visibleEnd ?? 4)),
    nationalLength - 2,
  );
  const maskChar = options.maskChar ?? "•";
  const maskedMiddle = maskChar.repeat(nationalLength - 2 - visibleEnd);
  const tail = visibleEnd > 0 ? national.slice(-visibleEnd) : "";
  const prefix = `${national.slice(0, 2)}${maskedMiddle}`
    .replace(/(.{3})(?=.)/g, "$1 ")
    .trim();
  return tail === ""
    ? `+${countryCode} ${prefix}`
    : `+${countryCode} ${prefix} ${tail}`;
}

/**
 * Mask an email address, keeping the first character of the local
 * part and the full domain. Returns `null` for malformed input.
 *
 * @example
 * maskEmail("mohamed@example.com"); // "m•••@example.com"
 */
export function maskEmail(
  email: string | null | undefined,
  options: { maskChar?: string } = {},
): string | null {
  if (email === null || email === undefined) {
    return null;
  }
  const match = /^([^@\s]+)@([^@\s]+\.[^@\s]+)$/.exec(email.trim());
  if (match === null) {
    return null;
  }
  const [, local, domain] = match as unknown as [string, string, string];
  const maskChar = options.maskChar ?? "•";
  const first = Array.from(local)[0] ?? "";
  return `${first}${maskChar.repeat(3)}@${domain}`;
}

/**
 * Mask a person's name to initials: first letter of the first and
 * last word. Arabic-Indic digits in names are left alone.
 *
 * @example
 * maskArabicName("محمد أحمد مرعي"); // "م. م."
 * maskArabicName("Mohamed Ahmed");  // "M. A."
 */
export function maskArabicName(
  name: string | null | undefined,
): string | null {
  if (name === null || name === undefined) {
    return null;
  }
  const words = toWesternDigits(name).trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return null;
  }
  const initial = (word: string): string =>
    (Array.from(word)[0] ?? "").toUpperCase();
  if (words.length === 1) {
    return `${initial(words[0] as string)}.`;
  }
  return `${initial(words[0] as string)}. ${initial(words[words.length - 1] as string)}.`;
}

/** Namespace-style access. */
export const PrivacyMask = {
  mobile: maskMobileNumber,
  email: maskEmail,
  name: maskArabicName,
} as const;
