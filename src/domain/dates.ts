const EARLIEST_YEAR = 2000;

/** Local calendar date as YYYY-MM-DD. */
export function toIsoDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/** YYYY-MM-DD to DD/MM/YYYY. */
export function formatIsoDate(isoDate: string): string {
  return isoDate.split('-').reverse().join('/');
}

/** DD/MM/YYYY to YYYY-MM-DD; null when the date is invalid or in the future. */
export function parseDisplayDate(displayDate: string): string | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(displayDate);
  if (!match) return null;

  const [day, month, year] = match.slice(1).map(Number);
  const date = new Date(year, month - 1, day);
  const isRealDate = date.getDate() === day && date.getMonth() === month - 1;
  if (!isRealDate || year < EARLIEST_YEAR) return null;

  const isoDate = toIsoDate(date);
  return isoDate > toIsoDate(new Date()) ? null : isoDate;
}

/** Inserts the slashes of DD/MM/YYYY while the user types. */
export function maskDisplayDate(input: string): string {
  const digits = input.replace(/\D/g, '').slice(0, 8);
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)].filter(Boolean).join('/');
}
