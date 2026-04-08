"use client";

import { useCalendar } from "../lib/CalendarContext";
import {
  format,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  startOfMonth,
  endOfMonth,
  isSameMonth,
  isSameDay,
  isWithinInterval,
  getDay,
  differenceInCalendarDays,
} from "date-fns";
import { cn } from "../lib/utils";

export function CalendarGrid() {
  const {
    currentDate,
    today,
    nextMonth,
    prevMonth,
    selectedDate,
    selectedStartDate,
    selectedEndDate,
    selectDate,
    clearSelection,
    notes,
    goToToday,
    weekStart,
    density,
  } = useCalendar();

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const options = { weekStartsOn: (weekStart === "monday" ? 1 : 0) as 0 | 1 | 2 | 3 | 4 | 5 | 6 };
  const calStart = startOfWeek(monthStart, options);
  const calEnd = endOfWeek(monthEnd, options);

  const days = eachDayOfInterval({ start: calStart, end: calEnd });

  const hasNote = (day: Date) =>
    notes.some((n) => isSameDay(n.date, day));

  const isRangeStart = (day: Date) =>
    selectedStartDate && selectedEndDate && isSameDay(day, selectedStartDate);
  const isRangeEnd = (day: Date) =>
    selectedStartDate && selectedEndDate && isSameDay(day, selectedEndDate);
  const isInRange = (day: Date) => {
    if (selectedStartDate && selectedEndDate) {
      return isWithinInterval(day, {
        start: selectedStartDate,
        end: selectedEndDate,
      });
    }
    return false;
  };
  const isSingleSelected = (day: Date) =>
    selectedStartDate &&
    !selectedEndDate &&
    isSameDay(day, selectedStartDate);

  return (
    <section 
      key={currentDate.toLocaleString('en-US', { month: 'long', year: 'numeric' })}
      id="calendar-section" 
      className="bg-surface-container-lowest rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-10 shadow-[0_12px_40px_rgba(0,0,0,0.04)] animate-page-flip"
    >
      {/* Month navigation */}
      <div className="flex justify-between items-center mb-5 sm:mb-6 px-1 sm:px-4">
        <button
          onClick={prevMonth}
          aria-label="Previous month"
          className="material-symbols-outlined text-primary hover:bg-stone-100 active:bg-stone-200 p-2 rounded-full transition-colors"
        >
          chevron_left
        </button>

        <div className="flex items-center gap-3">
          <h2 className="font-serif text-lg sm:text-xl select-none">
            {format(currentDate, "MMMM yyyy")}
          </h2>
          {!isSameMonth(currentDate, today) && (
            <button
              onClick={goToToday}
              className="text-[10px] uppercase tracking-widest font-bold text-primary bg-primary-container/50 hover:bg-primary-container px-2 py-1 rounded-full transition-colors"
            >
              Today
            </button>
          )}
        </div>

        <button
          onClick={nextMonth}
          aria-label="Next month"
          className="material-symbols-outlined text-primary hover:bg-stone-100 active:bg-stone-200 p-2 rounded-full transition-colors"
        >
          chevron_right
        </button>
      </div>

      {/* Selected range indicator */}
      {selectedStartDate && selectedEndDate && (
        <div className="mb-4 sm:mb-6 animate-in fade-in slide-in-from-top-2 flex flex-wrap items-center justify-between bg-primary-container/40 p-2 sm:p-3 rounded-xl border border-primary/10">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-sm sm:text-base">
              date_range
            </span>
            <span className="text-xs sm:text-sm font-medium text-primary">
              {format(selectedStartDate, "MMM d")} -{" "}
              {format(selectedEndDate, "MMM d")}
            </span>
            <span className="text-xs text-primary/70 ml-1">
              ({differenceInCalendarDays(selectedEndDate, selectedStartDate) + 1} days)
            </span>
          </div>
          <button
            onClick={clearSelection}
            className="text-xs text-secondary hover:text-error font-sans flex items-center gap-1 transition-colors"
          >
            <span className="material-symbols-outlined text-sm">close</span>
            Clear selection
          </button>
        </div>
      )}

      {/* Day-of-week headers */}
      <div className={cn(
        "calendar-grid border-b border-outline-variant/15 mb-3 sm:mb-6",
        density === "compact" ? "pb-2" : density === "spacious" ? "pb-4" : "pb-3 sm:pb-6"
      )}>
        {(weekStart === "monday" ? ["M", "T", "W", "T", "F", "S", "S"] : ["S", "M", "T", "W", "T", "F", "S"]).map((d, i) => (
          <div
            key={i}
            className="text-center font-sans text-[10px] sm:text-xs uppercase tracking-widest text-on-surface-variant font-semibold"
          >
            <span className="sm:hidden">{d}</span>
            <span className="hidden sm:inline">
              {weekStart === "monday" 
                ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i] 
                : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][i]
              }
            </span>
          </div>
        ))}
      </div>

      {/* Calendar dates */}
      <div className={cn(
        "calendar-grid gap-y-1 sm:gap-y-2",
        density === "compact" ? "lg:gap-y-2" : density === "spacious" ? "lg:gap-y-10" : "lg:gap-y-6"
      )}>
        {days.map((day) => {
          const inMonth = isSameMonth(day, monthStart);
          const isToday = isSameDay(day, today);
          const rangeStart = isRangeStart(day);
          const rangeEnd = isRangeEnd(day);
          const inRange = isInRange(day);
          const singleSel = isSingleSelected(day);
          const dayHasNote = hasNote(day);

          return (
            <div
              key={day.toISOString()}
              onClick={() => selectDate(day)}
              className={cn(
                "relative flex flex-col items-center justify-start cursor-pointer transition-all duration-150 select-none",
                "h-10 sm:h-16 md:h-20 lg:h-28 pt-1 sm:pt-2",
                // Range backgrounds
                inRange &&
                  !rangeStart &&
                  !rangeEnd &&
                  "bg-primary-container",
                rangeStart && "bg-primary-container rounded-l-full",
                rangeEnd && "bg-primary-container rounded-r-full",
                // Non-range hover
                !inRange &&
                  !singleSel &&
                  inMonth &&
                  "hover:bg-stone-50 rounded-lg"
              )}
            >
              <span
                className={cn(
                  "relative z-10 flex items-center justify-center rounded-full font-serif transition-all duration-150",
                  "w-7 h-7 sm:w-9 sm:h-9 lg:w-11 lg:h-11 text-sm sm:text-base lg:text-xl",
                  // Base text
                  !inMonth && "text-on-surface-variant/25",
                  inMonth &&
                    !inRange &&
                    !singleSel &&
                    "text-on-surface",
                  // Range endpoints
                  (rangeStart || rangeEnd) &&
                    "bg-primary text-on-primary shadow-sm",
                  // In range (not endpoint)
                  inRange &&
                    !rangeStart &&
                    !rangeEnd &&
                    "text-on-primary-container",
                  // Single select
                  singleSel &&
                    "bg-primary text-on-primary shadow-sm scale-110",
                  // Today indicator
                  isToday &&
                    !singleSel &&
                    !rangeStart &&
                    !rangeEnd &&
                    "ring-2 ring-secondary ring-offset-1"
                )}
              >
                {format(day, "d")}
              </span>

              {/* Note indicator dot */}
              {dayHasNote && inMonth && !rangeStart && !rangeEnd && !singleSel && (
                <div className="absolute bottom-1 sm:bottom-2 lg:bottom-4 flex gap-0.5">
                  <div className="h-1 w-1 sm:h-1.5 sm:w-1.5 rounded-full bg-secondary" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
