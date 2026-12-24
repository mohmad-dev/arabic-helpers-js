/**
 * Internal number formatting that mirrors PHP's number_format():
 * thousands grouping, a fixed number of decimals, and rounding
 * half away from zero with PHP's rounding fuzz, so 1.005 formats
 * to "1.01" and 2.675 to "2.68" (not "1.00" / "2.67" as a naive
 * toFixed() would produce). A value that rounds to zero never
 * gets a minus sign, matching PHP ("0.00", not "-0.00").
 */
export function formatNumber(
  value: number,
  decimals: number,
  decimalSeparator: string,
  thousandsSeparator: string,
): string {
  const places = Math.max(0, Math.trunc(decimals));
  const factor = 10 ** places;
  const roundedScaled = Math.floor(
    Math.abs(value) * factor + 0.5 + 0.0000000000005,
  );
  const rounded = roundedScaled / factor;
  const sign = value < 0 && rounded !== 0 ? "-" : "";

  const [integerPart, fractionPart = ""] = rounded
    .toFixed(places)
    .split(".");
  const grouped = (integerPart as string).replace(
    /\B(?=(\d{3})+(?!\d))/g,
    thousandsSeparator,
  );

  return places === 0
    ? sign + grouped
    : sign + grouped + decimalSeparator + fractionPart;
}
