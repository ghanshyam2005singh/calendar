"use client";

import { useCalendarState } from "@/hooks/useCalendarState";
import MonthNavigator from "./MonthNavigator";
import HeroImage from "./HeroImage";
import CalendarGrid from "./CalendarGrid";
import NotesSection from "./NotesSection";

export default function Calendar() {
  const {
    currentDate,
    dateRange,
    notes,
    holidays,
    isLoading,
    calendarDays,
    monthLabel,
    selectedRangeNotes,
    isDateInRange,
    isRangeEdge,
    isCurrentMonth,
    handleDateClick,
    goToPreviousMonth,
    goToNextMonth,
    goToToday,
    addNote,
    removeNote,
  } = useCalendarState();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
      </div>
    );
  }

  const isRangeSelected = dateRange.start !== null && dateRange.end !== null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-2">
            📅 Calendar
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Click dates to select a range, then add your notes
          </p>
        </div>

        {/* Main Calendar Container */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Calendar (2 columns on desktop) */}
          <div className="lg:col-span-2 space-y-4">
            {/* Calendar Card with Wall Aesthetic */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden border-4 border-yellow-100 dark:border-gray-700 transition-shadow hover:shadow-2xl">
              {/* Hero Image */}
              <HeroImage monthLabel={monthLabel} />

              {/* Month Navigator */}
              <div className="px-6 pt-6">
                <MonthNavigator
                  monthLabel={monthLabel}
                  onPrevious={goToPreviousMonth}
                  onNext={goToNextMonth}
                  onToday={goToToday}
                />
              </div>

              {/* Calendar Grid */}
              <div className="px-2 pb-4">
                <CalendarGrid
                  calendarDays={calendarDays}
                  dateRange={dateRange}
                  onDateClick={handleDateClick}
                  isDateInRange={isDateInRange}
                  isRangeEdge={isRangeEdge}
                  isCurrentMonth={isCurrentMonth}
                  holidays={holidays}
                />
              </div>
            </div>

            {/* Mobile Notes Section (appears below calendar on mobile) */}
            <div className="lg:hidden">
              <NotesSection
                dateRange={dateRange}
                notes={selectedRangeNotes}
                onAddNote={addNote}
                onDeleteNote={removeNote}
                isRangeSelected={isRangeSelected}
              />
            </div>
          </div>

          {/* Right Column: Notes Section (sidebar on desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-8">
              <NotesSection
                dateRange={dateRange}
                notes={selectedRangeNotes}
                onAddNote={addNote}
                onDeleteNote={removeNote}
                isRangeSelected={isRangeSelected}
              />
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-12 text-center text-sm text-gray-600 dark:text-gray-400">
          <p>
            💡 Tip: Click two dates to select a range. Your notes are saved locally in your browser.
          </p>
        </div>
      </div>
    </div>
  );
}