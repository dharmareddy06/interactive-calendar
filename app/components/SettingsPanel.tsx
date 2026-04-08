"use client";

import { useCalendar } from "../lib/CalendarContext";
import { cn } from "../lib/utils";

export function SettingsPanel() {
  const { 
    isSettingsOpen, 
    toggleSettings,
    theme, setTheme,
    weekStart, setWeekStart,
    density, setDensity
  } = useCalendar();

  if (!isSettingsOpen) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      <div
        onClick={toggleSettings}
        className="absolute inset-0 bg-stone-900/30 backdrop-blur-sm animate-fadeIn"
      />

      <div className="relative bg-surface-container-lowest rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.12)] w-full max-w-sm animate-slideUp overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant/10">
          <h3 className="font-serif text-lg">Settings</h3>
          <button
            onClick={toggleSettings}
            className="material-symbols-outlined text-on-surface-variant hover:text-primary p-1 rounded-full hover:bg-stone-100 transition-colors"
          >
            close
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Theme */}
          <div>
            <label className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/60 mb-2 block">
              Appearance
            </label>
            <div className="flex gap-2">
              <button 
                onClick={() => setTheme("light")}
                className={cn(
                  "flex-1 py-2.5 text-sm font-sans font-medium rounded-lg transition-colors",
                  theme === "light" ? "bg-primary text-on-primary" : "bg-surface-container-high text-on-surface-variant hover:bg-stone-200"
                )}
              >
                Light
              </button>
              <button 
                onClick={() => setTheme("dark")}
                className={cn(
                  "flex-1 py-2.5 text-sm font-sans font-medium rounded-lg transition-colors border border-transparent",
                  theme === "dark" ? "bg-primary text-on-primary" : "bg-surface-container-high text-on-surface-variant hover:bg-stone-200/50"
                )}
              >
                Dark
              </button>
            </div>
          </div>

          {/* Week start */}
          <div>
            <label className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/60 mb-2 block">
              Week starts on
            </label>
            <div className="flex gap-2">
              <button 
                onClick={() => setWeekStart("sunday")}
                className={cn(
                  "flex-1 py-2.5 text-sm font-sans font-medium rounded-lg transition-colors",
                  weekStart === "sunday" ? "bg-primary text-on-primary" : "bg-surface-container-high text-on-surface-variant hover:bg-stone-200"
                )}
              >
                Sunday
              </button>
              <button 
                onClick={() => setWeekStart("monday")}
                className={cn(
                  "flex-1 py-2.5 text-sm font-sans font-medium rounded-lg transition-colors",
                  weekStart === "monday" ? "bg-primary text-on-primary" : "bg-surface-container-high text-on-surface-variant hover:bg-stone-200"
                )}
              >
                Monday
              </button>
            </div>
          </div>

          {/* Font size */}
          <div>
            <label className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/60 mb-2 block">
              Calendar density
            </label>
            <div className="flex gap-2">
              <button 
                onClick={() => setDensity("compact")}
                className={cn(
                  "flex-1 py-2.5 text-sm font-sans font-medium rounded-lg transition-colors",
                  density === "compact" ? "bg-primary text-on-primary" : "bg-surface-container-high text-on-surface-variant hover:bg-stone-200"
                )}
              >
                Compact
              </button>
              <button 
                onClick={() => setDensity("default")}
                className={cn(
                  "flex-1 py-2.5 text-sm font-sans font-medium rounded-lg transition-colors",
                  density === "default" ? "bg-primary text-on-primary" : "bg-surface-container-high text-on-surface-variant hover:bg-stone-200"
                )}
              >
                Default
              </button>
              <button 
                onClick={() => setDensity("spacious")}
                className={cn(
                  "flex-1 py-2.5 text-sm font-sans font-medium rounded-lg transition-colors",
                  density === "spacious" ? "bg-primary text-on-primary" : "bg-surface-container-high text-on-surface-variant hover:bg-stone-200"
                )}
              >
                Spacious
              </button>
            </div>
          </div>

          {/* About */}
          <div className="pt-3 border-t border-outline-variant/10">
            <p className="font-sans text-xs text-on-surface-variant/50 text-center">
              Interactive Calendar v1.0 · Built with intention
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
