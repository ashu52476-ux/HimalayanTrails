// Apps Script treats a cell beginning with "=" as a formula. Keep the
// submitted text literal, including ordinary phone numbers prefixed by +.
export function validSheetText(value, maxLength) {
  return typeof value === "string" &&
    value.length <= maxLength &&
    !value.includes("\0") &&
    !/^[\s\u200B-\u200F\u2060]*=/.test(value);
}

export function validDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
