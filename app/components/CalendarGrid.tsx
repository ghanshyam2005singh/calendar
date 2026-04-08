"use client";

import { DAY_NAMES } from "@/utils/dateHelpers";
import { getHolidayForDate } from "@/utils/holidays";
import { Holiday } from "@/utils/holidays";

interface CalendarGridProps {
  calendarDays: (Date | null)[];
  dateRange: {
    start: Date | null;
    end: Date | null;
  };
  onDateClick: (date: Date) => void;
  isDateInRange: (date: Date) => boolean;
  isRangeEdge: (date: Date) => boolean;
  isCurrentMonth: (date: Date) => boolean;
  holidays: Holiday[];
}

export default function CalendarGrid({
  calendarDays,
  dateRange,
  onDateClick,
  isDateInRange,
  isRangeEdge,
  isCurrentMonth,
  holidays,
}: CalendarGridProps) {
  const isToday = (date: Date): boolean => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSameDay = (date1: Date, date2: Date): boolean => {
    return date1.toDateString() === date2.toDateString();
  };

  return (
    <div className="w-full bg-white dark:bg-gray-900 p-6 rounded-b-lg border-b-4 border-l-2 border-r-2 border-yellow-100 dark:border-gray-700">
      {/* Day names header */}
      <div className="grid grid-cols-7 gap-1 mb-4">
        {DAY_NAMES.map((dayName) => (
          <div
            key={dayName}
            className="text-center font-semibold text-gray-700 dark:text-gray-300 text-sm h-10 flex items-center justify-center"
          >
            {dayName}
          </div>
        ))}
      </div>

      {/* Calendar days grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((date, index) => {
          if (!date) {
            return (
              <div
                key={`empty-${index}`}
                className="aspect-square"
              />
            );
          }

          const holiday = getHolidayForDate(date, holidays);
          const inRange = isDateInRange(date);
          const isEdge = isRangeEdge(date);
          const isCurrent = isCurrentMonth(date);
          const isCurrentDay = isToday(date);
          const isStart = dateRange.start && isSameDay(date, dateRange.start);
          const isEnd = dateRange.end && isSameDay(date, dateRange.end);

          const dayNumber = date.getDate();

          return (
            <button
              key={date.toISOString()}
              onClick={() => onDateClick(date)}
              className={`
                aspect-square flex flex-col items-center justify-center rounded-lg text-sm font-medium
                transition-all duration-200 cursor-pointer relative overflow-hidden
                ${!isCurrent ? "text-gray-400 dark:text-gray-600" : "text-gray-900 dark:text-white"}
                ${
                  isStart || isEnd
                    ? "bg-blue-600 text-white font-bold shadow-lg scale-105 z-10"
                    : inRange
                      ? "bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100"
                      : ""
                }
                ${isCurrentDay && !inRange ? "border-2 border-blue-500 dark:border-blue-400" : ""}
                ${holiday && !inRange ? "ring-1 ring-yellow-400 dark:ring-yellow-500" : ""}
                hover:bg-gray-100 dark:hover:bg-gray-700 hover:shadow-md
              `}
              title={holiday ? holiday.name : ""}
            >
              {/* Background gradient for range visualization */}
              {inRange && !isEdge && (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 -z-10" />
              )}

              {/* Date number */}
              <span className="relative z-10">{dayNumber}</span>

              {/* Holiday indicator dot */}
              {holiday && (
                <div className="w-1 h-1 bg-yellow-500 rounded-full mt-0.5 relative z-10" />
              )}
            </button>
          );
        })}
      </div>

      {/* Date range info */}
      {(dateRange.start || dateRange.end) && (
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <span className="font-semibold">Selected Range:</span>{" "}
            {dateRange.start ? (
              <>
                {dateRange.start.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
                {dateRange.end && (
                  <>
                    {" "}
                    <span className="text-blue-600 dark:text-blue-400">→</span>{" "}
                    {dateRange.end.toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </>
                )}
              </>
            ) : (
              "Click to select dates"
            )}
          </p>
        </div>
      )}
    </div>
  );
}