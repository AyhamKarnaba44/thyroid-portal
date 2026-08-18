/**
 * Formats a number the way the Stitch designs display numbers (e.g. "1,245",
 * "42") — Western/Latin digits with thousands separators, not Eastern
 * Arabic-Indic numerals (٥, ٠...) which the original mockups never use and
 * which can visually read as different digits (e.g. "٥" resembles "0").
 */
export function formatNumber(value: number): string {
  return value.toLocaleString("en-US");
}

/**
 * Formats an ISO date string the way the Stitch designs display dates
 * (e.g. "15 مايو 2024") — Arabic month name, but Latin/Western digits
 * rather than Eastern Arabic-Indic numerals (which the original mockups
 * never use).
 */
export function formatArabicDate(iso: string): string {
  return new Date(iso).toLocaleDateString("ar-EG-u-nu-latn", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
