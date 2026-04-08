"use client";

import { useCalendar } from "../lib/CalendarContext";
import { HeroSection } from "./HeroSection";
import { CalendarGrid } from "./CalendarGrid";
import { cn } from "../lib/utils";
import { YearlyView } from "./YearlyView";
import { ArchiveView } from "./ArchiveView";

export function MainCanvas() {
  const { viewMode, isLedgerOpen } = useCalendar();

  return (
    <main className={cn(
      "flex-grow xl:ml-80 p-4 sm:p-6 md:p-8 xl:p-10 relative z-0 transition-all duration-300 w-full max-w-full overflow-x-hidden",
      isLedgerOpen ? "lg:mr-[400px] xl:mr-[480px]" : "mr-0"
    )}>
      {viewMode === "monthly" && (
        <div className="relative group/canvas">
          {/* Calendar Paper Shadow/Stack Effect */}
          <div className="absolute -inset-1 bg-stone-200/50 dark:bg-stone-800/30 rounded-[2rem] blur-xl opacity-0 group-hover/canvas:opacity-100 transition-opacity duration-1000" />
          

          <div className="relative bg-white dark:bg-surface rounded-2xl sm:rounded-3xl p-1 sm:p-1.5 ring-1 ring-stone-200/50 dark:ring-stone-800/50">
            <HeroSection />
            
            {/* Spiral Binding Detail */}
            <div className="h-4 sm:h-6 -my-2 sm:-my-3 flex justify-evenly items-center relative z-20 px-8">
              {[...Array(24)].map((_, i) => (
                <div key={i} className="flex flex-col items-center gap-0.5 sm:gap-1">
                  <div className="w-1 sm:w-1.5 h-3 sm:h-4 bg-gradient-to-b from-stone-400 to-stone-500 rounded-full shadow-[1px_1px_2px_rgba(0,0,0,0.2)]" />
                  <div className="w-0.5 h-0.5 bg-stone-300 rounded-full opacity-40 shrink-0" />
                </div>
              ))}
            </div>

            <CalendarGrid />
          </div>
        </div>
      )}

      {viewMode === "yearly" && <YearlyView />}
      
      {viewMode === "archive" && <ArchiveView />}

      {/* Footer */}
      <footer className="mt-8 sm:mt-12 pb-6 text-center">
        <p className="font-sans text-xs text-on-surface-variant/40 tracking-wider">
          Interactive Calendar · Crafted with intention
        </p>
      </footer>
    </main>
  );
}
