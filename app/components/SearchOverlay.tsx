"use client";

import { useCalendar } from "../lib/CalendarContext";
import { useRef, useEffect } from "react";
import { format, isSameDay } from "date-fns";
import { cn } from "../lib/utils";

export function SearchOverlay() {
  const {
    isSearchOpen,
    toggleSearch,
    searchQuery,
    setSearchQuery,
    notes,
    selectDate,
    goToMonth,
  } = useCalendar();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setSearchQuery("");
    }
  }, [isSearchOpen, setSearchQuery]);

  // Filter notes
  const filtered = searchQuery.trim()
    ? notes.filter(
        (n) =>
          n.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
          n.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center pt-20 sm:pt-28 px-4">
      <div
        onClick={toggleSearch}
        className="absolute inset-0 bg-stone-900/30 backdrop-blur-sm animate-fadeIn"
      />

      <div className="relative bg-surface-container-lowest rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.12)] w-full max-w-lg animate-slideUp overflow-hidden">
        {/* Search input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-outline-variant/10">
          <span className="material-symbols-outlined text-on-surface-variant text-xl">
            search
          </span>
          <input
            ref={inputRef}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search notes, priorities, ideas…"
            className="flex-grow bg-transparent outline-none font-sans text-on-surface placeholder:text-stone-400"
          />
          <button
            onClick={toggleSearch}
            className="material-symbols-outlined text-on-surface-variant hover:text-primary p-1 rounded-full transition-colors text-lg"
          >
            close
          </button>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto">
          {searchQuery.trim() && filtered.length === 0 && (
            <div className="p-6 text-center text-on-surface-variant font-sans text-sm">
              No results found for &ldquo;{searchQuery}&rdquo;
            </div>
          )}
          {filtered.map((note) => (
            <button
              key={note.id}
              onClick={() => {
                goToMonth(note.date);
                selectDate(note.date);
                toggleSearch();
              }}
              className="w-full text-left px-5 py-3 hover:bg-stone-50 transition-colors border-b border-outline-variant/5 last:border-none flex items-start gap-3"
            >
              <span
                className={cn(
                  "material-symbols-outlined text-lg mt-0.5 shrink-0",
                  note.type === "note"
                    ? "text-secondary"
                    : note.type === "priority"
                    ? "text-primary"
                    : "text-secondary"
                )}
              >
                {note.type === "note"
                  ? "edit_note"
                  : note.type === "priority"
                  ? "task_alt"
                  : "lightbulb"}
              </span>
              <div className="min-w-0">
                <div className="font-sans text-sm text-on-surface truncate">
                  {note.content}
                </div>
                <div className="font-sans text-[10px] text-on-surface-variant/60 uppercase tracking-widest mt-0.5">
                  {note.type} · {format(note.date, "MMM dd, yyyy")}
                </div>
              </div>
            </button>
          ))}
          {!searchQuery.trim() && (
            <div className="p-6 text-center text-on-surface-variant/60 font-sans text-sm italic">
              Start typing to search your notes…
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
