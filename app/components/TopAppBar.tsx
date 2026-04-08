"use client";

import { useCalendar, ViewMode } from "../lib/CalendarContext";
import { cn } from "../lib/utils";
import { DownloadPdfButton } from "./DownloadPdfButton";
import { useState, useEffect } from "react";

export function TopAppBar() {
  const {
    toggleSideNav,
    isSideNavOpen,
    viewMode,
    setViewMode,
    toggleSearch,
    toggleSettings,
    setSideNavSection,
    toggleLedger,
    isLedgerOpen,
    goToToday,
  } = useCalendar();
  
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  
  if (!mounted) return null;

  const navItems: { label: string; mode: ViewMode }[] = [
    { label: "Yearly", mode: "yearly" },
    { label: "Monthly", mode: "monthly" },
    { label: "Archive", mode: "archive" },
  ];

  return (
    <header className="bg-stone-50/80 backdrop-blur-xl top-0 z-50 fixed w-full border-b border-outline-variant/10">
      <div className="flex justify-between items-center px-6 sm:px-10 md:px-16 lg:px-24 py-4 md:py-6 w-full max-w-screen-2xl mx-auto">
        {/* Left: hamburger + logo */}
        <div className="flex items-center gap-2 md:gap-4 shrink-0">
          <button
            onClick={() => {
              toggleSideNav();
              setSideNavSection("notes");
            }}
            aria-label="Toggle sidebar"
            className="xl:hidden material-symbols-outlined text-primary hover:bg-stone-200/60 active:bg-stone-300/60 p-2 rounded-full transition-colors"
          >
            {isSideNavOpen ? "close" : "menu"}
          </button>
          <div className="text-lg sm:text-2xl font-serif font-medium text-primary tracking-tight select-none">
            Interactive Calendar
          </div>
        </div>

        {/* Center: nav tabs */}
        <nav className="hidden md:flex items-center space-x-8 lg:space-x-12">
          {navItems.map((item) => (
            <button
              key={item.mode}
              onClick={() => setViewMode(item.mode)}
              className={cn(
                "font-sans font-medium pb-1 transition-colors duration-300",
                viewMode === item.mode
                  ? "text-primary border-b-2 border-primary"
                  : "text-stone-500 hover:text-primary border-b-2 border-transparent"
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right: actions */}
        <div className="flex items-center gap-1 sm:gap-2 md:gap-4 shrink-0">
          <DownloadPdfButton />
          <button
            onClick={goToToday}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-sans font-medium text-primary bg-primary-container/50 hover:bg-primary-container px-3 py-1.5 rounded-full transition-colors"
          >
            <span className="material-symbols-outlined text-base">today</span>
            Today
          </button>
          <button
            onClick={toggleSearch}
            aria-label="Search"
            className="material-symbols-outlined text-on-surface-variant hover:text-primary hover:bg-stone-100 active:bg-stone-200 p-2 rounded-full transition-colors"
          >
            search
          </button>
          <button
            onClick={toggleSettings}
            aria-label="Settings"
            className="material-symbols-outlined text-on-surface-variant hover:text-primary hover:bg-stone-100 active:bg-stone-200 p-2 rounded-full transition-colors"
          >
            settings
          </button>
          <button
            onClick={toggleLedger}
            aria-label="Toggle Ledger"
            className="material-symbols-outlined text-primary hover:bg-stone-200/60 active:bg-stone-300/60 p-2 rounded-full transition-colors"
          >
            {isLedgerOpen ? "close" : "format_list_bulleted"}
          </button>

        </div>
      </div>

      {/* Mobile bottom nav for view modes */}
      <div className="md:hidden flex border-t border-outline-variant/10">
        {navItems.map((item) => (
          <button
            key={item.mode}
            onClick={() => setViewMode(item.mode)}
            className={cn(
              "flex-1 py-3 font-sans text-sm font-medium transition-colors",
              viewMode === item.mode
                ? "text-primary border-b-2 border-primary bg-primary/5"
                : "text-stone-500"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  );
}
