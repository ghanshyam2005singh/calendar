"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface MonthNavigatorProps {
  monthLabel: string;
  onPrevious: () => void;
  onNext: () => void;
  onToday: () => void;
}

export default function MonthNavigator({
  monthLabel,
  onPrevious,
  onNext,
  onToday,
}: MonthNavigatorProps) {
  return (
    <div className="flex items-center justify-between gap-4 mb-8">
      <button
        onClick={onPrevious}
        className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
        aria-label="Previous month"
      >
        <ChevronLeft size={20} />
      </button>

      <div className="flex flex-col items-center gap-1">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          {monthLabel}
        </h2>
      </div>

      <div className="flex gap-2">
        <button
          onClick={onToday}
          className="px-4 py-1 text-sm font-medium bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          Today
        </button>
        <button
          onClick={onNext}
          className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
          aria-label="Next month"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}