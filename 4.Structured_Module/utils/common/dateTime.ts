// Gives the current date and time in a form that is safe inside a file name.
// Example: 2026-11-24_10-30-15-123  (year-month-day_hour-minute-second-millisecond)
export function timestampForFileName(date: Date = new Date()): string {
  // padStart adds zeros in front, so 5 becomes "05"
  const pad = (value: number, size: number = 2) => String(value).padStart(size, '0');

  const day = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const time = `${pad(date.getHours())}-${pad(date.getMinutes())}-${pad(date.getSeconds())}`;
  return `${day}_${time}-${pad(date.getMilliseconds(), 3)}`;
}
