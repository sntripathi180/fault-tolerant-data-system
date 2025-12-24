/**
 * Attempt to parse a date from various common formats.
 * Returns a Date object or null if parsing fails.
 */
const parseDate = (value) => {
  if (!value) return null;

  // Already a Date
  if (value instanceof Date && !isNaN(value)) {
    return value;
  }

  // Numeric timestamp (milliseconds or seconds)
  if (typeof value === "number") {
    const date =
      value > 1e12 ? new Date(value) : new Date(value * 1000);
    return isNaN(date) ? null : date;
  }

  // String formats
  if (typeof value === "string") {
    // Try native Date parsing first
    const nativeParsed = new Date(value);
    if (!isNaN(nativeParsed)) return nativeParsed;

    // Try YYYY/MM/DD
    const slashFormat = /^(\d{4})\/(\d{2})\/(\d{2})$/;
    const match = value.match(slashFormat);

    if (match) {
      const [, year, month, day] = match;
      const date = new Date(`${year}-${month}-${day}T00:00:00Z`);
      return isNaN(date) ? null : date;
    }
  }

  return null;
};

export default parseDate;
