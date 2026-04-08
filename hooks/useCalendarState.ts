"use client";

import { useState, useCallback, useEffect } from "react";
import {
  getDaysInMonth,
  getFirstDayOfMonth,
  isDateInRange,
  isRangeEdge,
  isSameDay,
  getMonthLabel,
  DateRange,
} from "@/utils/dateHelpers";
import { getHolidaysForYear, Holiday } from "@/utils/holidays";
import { getNotes, saveNote, deleteNote, Note } from "@/utils/storage";

export const useCalendarState = () => {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [dateRange, setDateRange] = useState<DateRange>({
    start: null,
    end: null,
  });
  const [notes, setNotes] = useState<Note[]>([]);
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load data from storage on mount
  useEffect(() => {
    setNotes(getNotes());
    setHolidays(getHolidaysForYear(new Date().getFullYear()));
    setIsLoading(false);
  }, []);

  // Get all days for current month (including padding from previous/next month)
  const getCalendarDays = useCallback(() => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDayOfWeek = getFirstDayOfMonth(currentDate);
    const previousMonthDays = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      0
    ).getDate();

    const calendarDays: (Date | null)[] = [];

    // Add padding from previous month
    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      calendarDays.push(
        new Date(
          currentDate.getFullYear(),
          currentDate.getMonth() - 1,
          previousMonthDays - i
        )
      );
    }

    // Add current month days
    daysInMonth.forEach((day) => calendarDays.push(day));

    // Add padding for next month to complete the grid
    const remainingDays = 42 - calendarDays.length; // 6 weeks * 7 days
    for (let i = 1; i <= remainingDays; i++) {
      calendarDays.push(
        new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, i)
      );
    }

    return calendarDays;
  }, [currentDate]);

  // Handle date click for range selection
  const handleDateClick = useCallback((date: Date) => {
    setDateRange((prev) => {
      // First click or clicking same date
      if (!prev.start) {
        return { start: date, end: null };
      }

      // Second click
      if (!prev.end) {
        // If clicking before start date, swap
        if (date < prev.start) {
          return { start: date, end: prev.start };
        }
        // If clicking same as start, reset
        if (isSameDay(date, prev.start)) {
          return { start: null, end: null };
        }
        return { start: prev.start, end: date };
      }

      // Range already selected, start new selection
      return { start: date, end: null };
    });
  }, []);

  // Navigate to previous month
  const goToPreviousMonth = useCallback(() => {
    setCurrentDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
    );
  }, []);

  // Navigate to next month
  const goToNextMonth = useCallback(() => {
    setCurrentDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
    );
  }, []);

  // Go to today
  const goToToday = useCallback(() => {
    setCurrentDate(new Date());
    setDateRange({ start: null, end: null });
  }, []);

  // Add a note
  const addNote = useCallback(
    (content: string) => {
      if (!dateRange.start || !dateRange.end || !content.trim()) {
        return null;
      }

      const newNote = saveNote({
        content,
        dateRange: {
          start: dateRange.start.toISOString(),
          end: dateRange.end.toISOString(),
        },
      });

      setNotes((prev) => [...prev, newNote]);
      return newNote;
    },
    [dateRange]
  );

  // Remove a note
  const removeNote = useCallback((id: string) => {
    deleteNote(id);
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }, []);

  // Get notes for selected range
  const getSelectedRangeNotes = useCallback(() => {
    if (!dateRange.start || !dateRange.end) return [];
    return notes.filter((note) => {
      const noteStart = new Date(note.dateRange.start);
      const noteEnd = new Date(note.dateRange.end);
      return noteStart <= dateRange.end && noteEnd >= dateRange.start;
    });
  }, [notes, dateRange]);

  // Check if date is in current month
  const isCurrentMonth = useCallback(
    (date: Date) => {
      return date.getMonth() === currentDate.getMonth();
    },
    [currentDate]
  );

  return {
    // State
    currentDate,
    dateRange,
    notes,
    holidays,
    isLoading,

    // Derived state
    calendarDays: getCalendarDays(),
    monthLabel: getMonthLabel(currentDate),
    selectedRangeNotes: getSelectedRangeNotes(),

    // Helpers
    isDateInRange: (date: Date) => isDateInRange(date, dateRange),
    isRangeEdge: (date: Date) => isRangeEdge(date, dateRange),
    isSameDay,
    isCurrentMonth,

    // Actions
    handleDateClick,
    goToPreviousMonth,
    goToNextMonth,
    goToToday,
    addNote,
    removeNote,
  };
};