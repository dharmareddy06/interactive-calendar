"use client";

import { useCalendar } from "../lib/CalendarContext";
import { format, startOfYear, addMonths, startOfWeek, endOfWeek, eachDayOfInterval, startOfMonth, endOfMonth, isSameMonth, isSameDay } from "date-fns";
import { cn } from "../lib/utils";

export function YearlyView() {
  const { currentDate, today, goToMonth, setViewMode, notes, weekStart } = useCalendar();

  const yearStart = startOfYear(currentDate);
  const months = Array.from({ length: 12 }).map((_, i) => addMonths(yearStart, i));

  // Jump to a specific month directly and switch to monthly view
  const handleGoToMonth = (date: Date) => {
    goToMonth(date);
    setViewMode("monthly");
  };

  return (
    <section className="bg-surface-container-lowest rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-[0_12px_40px_rgba(0,0,0,0.04)] animate-in fade-in zoom-in-95 duration-500">
      <div className="flex justify-between items-center mb-10">
        <h2 className="font-serif text-3xl sm:text-4xl text-primary tracking-tight">
          {format(currentDate, "yyyy")}
        </h2>
        <button
          onClick={() => goToMonth(today)}
          className="text-xs font-sans font-medium text-primary bg-primary-container/50 hover:bg-primary-container px-3 py-1.5 rounded-full transition-colors"
        >
          Bring me to Today
        </button>
      </div>

      {/* Grid of 12 months */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {months.map((monthDate, i) => {
          const monthStartDt = startOfMonth(monthDate);
          const monthEndDt = endOfMonth(monthDate);
          const weekOptions = { weekStartsOn: (weekStart === "monday" ? 1 : 0) as 0 | 1 | 2 | 3 | 4 | 5 | 6 };
          const calStart = startOfWeek(monthStartDt, weekOptions);
          const calEnd = endOfWeek(monthEndDt, weekOptions);
          const days = eachDayOfInterval({ start: calStart, end: calEnd });

          return (
            <div 
              key={i} 
              className="flex flex-col group cursor-pointer"
              onClick={() => goToMonth(monthDate)}
            >
              {/* Month Header */}
              <div className="flex items-baseline justify-between mb-3 border-b border-outline-variant/30 pb-2 group-hover:border-primary/40 transition-colors">
                <h3 className="font-serif text-lg text-secondary group-hover:text-primary transition-colors">
                  {format(monthDate, "MMMM")}
                </h3>
              </div>
              
              {/* Day Headers M T W T F S S vs S M T W T F S */}
              <div className="grid grid-cols-7 gap-1 mb-1.5">
                {(weekStart === "monday" ? ["M", "T", "W", "T", "F", "S", "S"] : ["S", "M", "T", "W", "T", "F", "S"]).map((d, index) => (
                  <div key={index} className="text-center text-[8px] font-semibold text-on-surface-variant/70 uppercase">
                    {d}
                  </div>
                ))}
              </div>

              {/* Days Grid */}
              <div className="grid grid-cols-7 gap-1">
                {days.map((day, dIdx) => {
                  const inMonth = isSameMonth(day, monthDate);
                  const isToday = isSameDay(day, today);
                  const hasNote = notes.some(n => isSameDay(n.date, day));

                  return (
                    <div
                      key={dIdx}
                      className={cn(
                        "aspect-square flex items-center justify-center text-[10px] rounded-full relative transition-colors",
                        inMonth ? "text-on-surface" : "text-transparent", // hide out-of-month dates entirely for a clean look
                        isToday && inMonth && "bg-primary text-white font-bold",
                        !isToday && inMonth && "group-hover:bg-surface-variant/40"
                      )}
                    >
                      {inMonth ? format(day, "d") : ""}
                      {/* Density dot for notes */}
                      {hasNote && inMonth && !isToday && (
                        <div className="absolute bottom-[2px] w-1 h-1 rounded-full bg-secondary/60" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
