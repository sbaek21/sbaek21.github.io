import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Dates in the content files are plain days, so read them as UTC.
// Otherwise "2026-06-01" becomes May when built west of UTC.
function monthYear(date: Date) {
  return date.toLocaleString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
}

export function dateRange(startDate: Date, endDate: Date | string): string {
  const end = typeof endDate === "string" ? endDate : monthYear(endDate);
  return `${monthYear(startDate)} – ${end}`;
}
