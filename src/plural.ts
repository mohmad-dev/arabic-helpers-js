import { toArabicIndicDigits } from "./digits.js";
import { formatNumber } from "./format.js";

/**
 * Arabic pluralization following the CLDR plural categories for Arabic:
 *
 *   zero   n = 0                 "لا منتجات" / "0 منتج"
 *   one    n = 1                 "منتج واحد"
 *   two    n = 2                 "منتجان"
 *   few    n % 100 in 3..10      "5 منتجات"
 *   many   n % 100 in 11..99     "25 منتجًا"
 *   other  everything else       "100 منتج"
 */

export type PluralCategory = "zero" | "one" | "two" | "few" | "many" | "other";

/**
 * Word forms per plural category. `few`, `many` and `other` are
 * required; `zero`, `one` and `two` fall back to `other` when omitted.
 */
export interface PluralForms {
  zero?: string;
  one?: string;
  two?: string;
  few: string;
  many: string;
  other: string;
}

export interface PluralLabelOptions {
  /** Render the count with Arabic-Indic digits (default false) */
  arabicDigits?: boolean;
  /**
   * Always show the number, even for one/two/zero forms that
   * already imply it (default false)
   */
  alwaysShowCount?: boolean;
}

/** The CLDR plural category for a count: zero|one|two|few|many|other. */
export function pluralCategory(count: number): PluralCategory {
  const n = Math.abs(count);

  if (n === 0) {
    return "zero";
  }
  if (n === 1) {
    return "one";
  }
  if (n === 2) {
    return "two";
  }

  if (Math.floor(n) !== n) {
    return "other";
  }

  const mod100 = Math.trunc(n) % 100;

  if (mod100 >= 3 && mod100 <= 10) {
    return "few";
  }
  if (mod100 >= 11 && mod100 <= 99) {
    return "many";
  }

  return "other";
}

/**
 * Pick the right word form for a count, without the number.
 *
 * `forms` must provide at least `few`, `many` and `other`;
 * `zero`, `one` and `two` fall back to `other` when omitted.
 *
 * @throws Error when a required form is missing.
 */
export function pluralForm(count: number, forms: PluralForms): string {
  for (const required of ["few", "many", "other"] as const) {
    if (forms[required] === undefined || forms[required] === null) {
      throw new Error(`Plural forms must include '${required}'.`);
    }
  }

  return forms[pluralCategory(count)] ?? forms.other;
}

/**
 * A full count label, e.g. "منتج واحد", "منتجان", "5 منتجات",
 * "25 منتجًا", "100 منتج".
 *
 * For one/two the number is omitted when the form already implies it
 * (pass `{ alwaysShowCount: true }` to force "1 منتج" style output).
 */
export function pluralLabel(
  count: number,
  forms: PluralForms,
  options: PluralLabelOptions = {},
): string {
  const { arabicDigits = false, alwaysShowCount = false } = options;
  const category = pluralCategory(count);
  const form = pluralForm(count, forms);

  if (
    !alwaysShowCount &&
    (category === "one" ||
      category === "two" ||
      (category === "zero" && forms.zero !== undefined))
  ) {
    return form;
  }

  return `${formatCount(count, arabicDigits)} ${form}`;
}

function formatCount(count: number, arabicDigits: boolean): string {
  let formatted =
    Math.floor(count) === count
      ? formatNumber(count, 0, ".", ",")
      : formatNumber(count, 2, ".", ",")
          .replace(/0+$/, "")
          .replace(/\.$/, "");

  if (arabicDigits) {
    formatted = formatted.replace(/,/g, "\u066C");
    formatted = formatted.replace(/\./g, "\u066B");
    formatted = toArabicIndicDigits(formatted);
  }

  return formatted;
}

/** Namespace-style access, mirroring the PHP `Plural` class. */
export const Plural = {
  category: pluralCategory,
  form: pluralForm,
  label: pluralLabel,
} as const;
