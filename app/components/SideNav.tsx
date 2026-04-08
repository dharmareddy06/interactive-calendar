"use client";

import { useCalendar, SideNavSection } from "../lib/CalendarContext";
import { cn } from "../lib/utils";
import { format } from "date-fns";
import { useState, useEffect } from "react";

const NAV_ITEMS: { label: string; icon: string; section: SideNavSection }[] = [
  { label: "Notes", icon: "edit_note", section: "notes" },
];

export function SideNav() {
  const {
    isSideNavOpen,
    closeSideNav,
    toggleSideNav,
    openModal,
    currentDate,
    sideNavSection,
    setSideNavSection,
    notes,
    getNotesForMonth,
  } = useCalendar();
  
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  
  if (!mounted) return null;


  const monthNotes = getNotesForMonth(currentDate);
  const noteCount = monthNotes.filter((n) => n.type === "note").length;
  const priorityCount = monthNotes.filter((n) => n.type === "priority").length;
  const ideaCount = monthNotes.filter((n) => n.type === "idea").length;

  const countMap: Record<SideNavSection, number> = {
    notes: noteCount,
    deadlines: priorityCount,
    collections: ideaCount,
  };

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={closeSideNav}
        className={cn(
          "fixed inset-0 bg-stone-900/30 backdrop-blur-sm z-40 xl:hidden transition-opacity duration-300",
          isSideNavOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      />

      {/* Sidebar */}
      <aside
        className={cn(
          "bg-stone-100 fixed left-0 top-0 h-full flex flex-col pt-32 pb-6 w-72 sm:w-80 z-40 transition-transform duration-300 ease-out shadow-xl xl:shadow-none border-r border-outline-variant/10",
          isSideNavOpen
            ? "translate-x-0"
            : "-translate-x-full xl:translate-x-0"
        )}
      >
        {/* Brand block */}
        <div className="px-6 sm:px-8 mb-8">
          <div className="flex items-center space-x-3 mb-5">
            <div className="h-11 w-11 rounded-xl bg-primary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary text-xl">
                auto_stories
              </span>
            </div>
            <div className="min-w-0">
              <div className="text-lg font-serif italic text-stone-800 truncate">
                The Notes Desk
              </div>
              <div className="text-[10px] uppercase tracking-widest text-on-surface-variant">
                Intentional Living
              </div>
            </div>
          </div>

          {/* Create entry dropdown */}
          <div className="relative group">
            <button
              onClick={() => {
                openModal("note");
                closeSideNav();
              }}
              className="w-full py-3 bg-primary text-on-primary rounded-lg font-medium hover:bg-primary-dim active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-lg">add</span>
              Create Entry
            </button>
          </div>

          {/* Quick add buttons */}
          <div className="flex gap-2 mt-3">
            <button
              onClick={() => {
                openModal("priority");
                closeSideNav();
              }}
              className="flex-1 py-2 text-xs font-medium text-primary bg-primary-container/60 hover:bg-primary-container rounded-lg transition-colors flex items-center justify-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">
                add_task
              </span>
              Task
            </button>
            <button
              onClick={() => {
                openModal("idea");
                closeSideNav();
              }}
              className="flex-1 py-2 text-xs font-medium text-primary bg-primary-container/60 hover:bg-primary-container rounded-lg transition-colors flex items-center justify-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">
                lightbulb
              </span>
              Idea
            </button>
          </div>
        </div>

        {/* Month label */}
        <div className="px-6 sm:px-8 mb-2">
          <span className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/60">
            {format(currentDate, "MMMM yyyy")}
          </span>
        </div>

        {/* Nav items */}
        <nav className="flex-grow px-2">
          <div className="space-y-0.5">
            {NAV_ITEMS.map((item) => {
              const active = sideNavSection === item.section;
              return (
                <button
                  key={item.section}
                  onClick={() => {
                    setSideNavSection(item.section);
                    closeSideNav();
                  }}
                  className={cn(
                    "w-full flex items-center px-6 py-3.5 rounded-r-full transition-all duration-200 font-sans text-sm",
                    active
                      ? "bg-white text-primary font-bold shadow-sm"
                      : "text-stone-500 hover:bg-stone-200/50 hover:text-stone-700"
                  )}
                >
                  <span
                    className={cn(
                      "material-symbols-outlined mr-3 text-xl",
                      active ? "text-primary" : ""
                    )}
                  >
                    {item.icon}
                  </span>
                  <span className="flex-grow text-left">{item.label}</span>
                  {countMap[item.section] > 0 && (
                    <span
                      className={cn(
                        "text-[10px] font-bold px-2 py-0.5 rounded-full",
                        active
                          ? "bg-primary text-on-primary"
                          : "bg-stone-200 text-stone-600"
                      )}
                    >
                      {countMap[item.section]}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Bottom links */}
        <div className="px-6 sm:px-8 mt-auto space-y-0.5 border-t border-outline-variant/10 pt-4">
          <button className="w-full flex items-center px-3 py-2.5 text-stone-500 hover:text-primary hover:bg-stone-200/40 rounded-lg transition-colors font-sans text-sm">
            <span className="material-symbols-outlined mr-3 text-lg">
              help_outline
            </span>
            Help
          </button>
          <button className="w-full flex items-center px-3 py-2.5 text-stone-500 hover:text-primary hover:bg-stone-200/40 rounded-lg transition-colors font-sans text-sm">
            <span className="material-symbols-outlined mr-3 text-lg">
              inventory_2
            </span>
            Archive
          </button>
        </div>
      </aside>
    </>
  );
}
