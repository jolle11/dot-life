import type { ViewMode } from "./types";

/** Parse a YYYY-MM-DD string as a local date (not UTC). */
export function parseLocalDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/** Format a Date as YYYY-MM-DD using local calendar values, not UTC. */
export function formatLocalDateISO(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getUnitsBetween(
  start: Date,
  end: Date,
  mode: ViewMode,
): number {
  const msPerDay = 1000 * 60 * 60 * 24;
  const days = (end.getTime() - start.getTime()) / msPerDay;

  switch (mode) {
    case "weeks":
      return Math.floor(days / 7);
    case "months":
      return (
        (end.getFullYear() - start.getFullYear()) * 12 +
        (end.getMonth() - start.getMonth())
      );
    case "years":
      return end.getFullYear() - start.getFullYear();
  }
}

export function getColumnsForMode(mode: ViewMode): number {
  switch (mode) {
    case "weeks":
      return 52;
    case "months":
      return 12;
    case "years":
      return 10;
  }
}

export function addUnits(date: Date, units: number, mode: ViewMode): Date {
  const next = new Date(date);
  switch (mode) {
    case "weeks":
      next.setDate(next.getDate() + units * 7);
      break;
    case "months":
      next.setMonth(next.getMonth() + units);
      break;
    case "years":
      next.setFullYear(next.getFullYear() + units);
      break;
  }
  return next;
}

/** Whole calendar days between two local dates, immune to DST changes. */
function daysBetween(start: Date, end: Date): number {
  const utc = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  return Math.round((utc(end) - utc(start)) / 86_400_000);
}

/** Column of a date inside its calendar-year row. */
export function getColumnInYear(date: Date, mode: "weeks" | "months"): number {
  if (mode === "months") return date.getMonth();
  const day = daysBetween(new Date(date.getFullYear(), 0, 1), date);
  return Math.min(51, Math.floor(day / 7));
}

/**
 * Start of a cell in a calendar-year row. Weeks restart every January 1st and
 * the 52nd takes the one or two days left over, so rows never drift from the
 * year they are labelled with. Passing `column + 1` gives the end of the cell.
 */
export function getCellStart(
  year: number,
  column: number,
  mode: "weeks" | "months",
): Date {
  if (mode === "months") return new Date(year, column, 1);
  return column >= 52
    ? new Date(year + 1, 0, 1)
    : new Date(year, 0, 1 + column * 7);
}

export function formatDate(date: Date, dateLocale = "es-ES"): string {
  return date.toLocaleDateString(dateLocale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** One date, or a localized range when there is an end date. */
export function formatDateRange(
  start: string,
  end: string | undefined,
  dateLocale: string,
): string {
  const from = parseLocalDate(start);
  if (!end || end < start) return formatDate(from, dateLocale);
  return new Intl.DateTimeFormat(dateLocale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).formatRange(from, parseLocalDate(end));
}

export function getStats(birthDate: Date, lifeExpectancy: number) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const endDate = addUnits(birthDate, lifeExpectancy, "years");

  const daysLived = daysBetween(birthDate, today);
  const daysRemaining = Math.max(0, daysBetween(today, endDate));

  const birthdayIn = (year: number) =>
    new Date(year, birthDate.getMonth(), birthDate.getDate());
  const thisYear = birthdayIn(today.getFullYear());
  const nextBirthday =
    thisYear >= today ? thisYear : birthdayIn(today.getFullYear() + 1);

  return {
    age:
      today.getFullYear() -
      birthDate.getFullYear() -
      (thisYear > today ? 1 : 0),
    daysLived,
    weeksLived: Math.floor(daysLived / 7),
    weeksRemaining: Math.floor(daysRemaining / 7),
    percentLived: Math.min(
      100,
      (daysLived / daysBetween(birthDate, endDate)) * 100,
    ),
    daysUntilBirthday: daysBetween(today, nextBirthday),
  };
}
