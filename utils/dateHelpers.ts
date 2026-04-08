export interface DateRange {
  start: Date | null;
  end: Date | null;
}

/**
 * Get all days in a given month
 */
export const getDaysInMonth = (date: Date): Date[] => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();

  const days: Date[] = [];
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(new Date(year, month, i));
  }
  return days;
};

/**
 * Get the starting day of week (0-6) for the first day of month
 */
export const getFirstDayOfMonth = (date: Date): number => {
  return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
};

/**
 * Check if date is within range (inclusive)
 */
export const isDateInRange = (
  date: Date,
  range: DateRange
): boolean => {
  if (!range.start || !range.end) return false;
  return date >= range.start && date <= range.end;
};

/**
 * Check if date is start or end of range
 */
export const isRangeEdge = (date: Date, range: DateRange): boolean => {
  const dateStr = date.toDateString();
  const startStr = range.start?.toDateString();
  const endStr = range.end?.toDateString();
  return dateStr === startStr || dateStr === endStr;
};

/**
 * Format date to readable string
 */
export const formatDate = (date: Date): string => {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

/**
 * Check if two dates are the same day
 */
export const isSameDay = (date1: Date, date2: Date): boolean => {
  return date1.toDateString() === date2.toDateString();
};

/**
 * Get month and year label
 */
export const getMonthLabel = (date: Date): string => {
  return date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
};

/**
 * Array of day names
 */
export const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];