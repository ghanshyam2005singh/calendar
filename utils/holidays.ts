export interface Holiday {
  date: Date;
  name: string;
  color: string;
}

/**
 * Get US holidays for a given year
 */
export const getHolidaysForYear = (year: number): Holiday[] => {
  return [
    {
      date: new Date(year, 0, 1),
      name: "New Year's Day",
      color: "bg-red-100 dark:bg-red-900",
    },
    {
      date: new Date(year, 1, 14),
      name: "Valentine's Day",
      color: "bg-pink-100 dark:bg-pink-900",
    },
    {
      date: new Date(year, 2, 17),
      name: "St. Patrick's Day",
      color: "bg-green-100 dark:bg-green-900",
    },
    {
      date: new Date(year, 6, 4),
      name: "Independence Day",
      color: "bg-blue-100 dark:bg-blue-900",
    },
    {
      date: new Date(year, 9, 31),
      name: "Halloween",
      color: "bg-orange-100 dark:bg-orange-900",
    },
    {
      date: new Date(year, 11, 25),
      name: "Christmas",
      color: "bg-red-100 dark:bg-red-900",
    },
  ];
};

/**
 * Check if a date is a holiday
 */
export const getHolidayForDate = (
  date: Date,
  holidays: Holiday[]
): Holiday | undefined => {
  return holidays.find((holiday) => holiday.date.toDateString() === date.toDateString());
};