/**
 * Formats the clock time from a standard ISO 8601 UTC timestamp.
 * Date.toISOString always produces YYYY-MM-DDTHH:mm:ss.sssZ.
 */
export function formatUtcClockTime(isoTimestamp: string): string {
  return `${isoTimestamp.slice(11, 19)} UTC`;
}
