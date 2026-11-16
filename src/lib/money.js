/**
 * Formats a taka amount for display only. Calculations and API payloads must
 * continue to use the original numeric value.
 */
export function formatMoney(value, fallback = "0") {
  const amount = Number(value);

  if (!Number.isFinite(amount)) return fallback;

  return Math.round(amount).toLocaleString("en-BD", {
    maximumFractionDigits: 0,
  });
}
