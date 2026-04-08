"use client";

import { useCalendar } from "../lib/CalendarContext";
import { format, isSameDay } from "date-fns";
import { cn } from "../lib/utils";
import { useState } from "react";

export function Ledger() {
  const {
    notes,
    toggleNoteCompletion,
    deleteNote,
    currentDate,
    selectedStartDate,
    selectedEndDate,
    getNotesForMonth,
    isLedgerOpen,
    closeLedger,
    selectedDate,
    clearSelection,
    openModal,
  } = useCalendar();

  const [expandedNoteId, setExpandedNoteId] = useState<string | null>(null);

  // Filter logic: If a date is selected, show only that date's notes. Otherwise show the whole month.
  const allMonthNotes = getNotesForMonth(currentDate);
  const activeNotes = selectedDate 
    ? allMonthNotes.filter(n => isSameDay(n.date, selectedDate))
    : allMonthNotes;

  const notesList = activeNotes.filter((n) => n.type === "note");
  const priorities = activeNotes.filter((n) => n.type === "priority");
  const ideas = activeNotes.filter((n) => n.type === "idea");
  const completedCount = priorities.filter((p) => p.isCompleted).length;

  return (
    <>
      {/* Mobile backdrop */}
      <div
        onClick={closeLedger}
        className={cn(
          "fixed inset-0 bg-stone-900/30 backdrop-blur-sm z-30 lg:hidden transition-opacity duration-300",
          isLedgerOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      />

      <aside
        className={cn(
          "fixed right-0 top-0 h-full w-[85vw] sm:w-[400px] xl:w-[480px] bg-surface-container-low pt-[72px] md:pt-24 pb-6 px-6 sm:px-8 xl:px-10 flex-col border-l border-outline-variant/20 shadow-[-10px_0_30px_rgba(0,0,0,0.02)] z-30 transition-transform duration-300 ease-out overflow-hidden",
          // Desktop: always visible on lg+
          "hidden lg:flex",
          // Mobile: slide in/out
          isLedgerOpen ? "!flex translate-x-0" : "lg:translate-x-0 translate-x-full"
        )}
      >
        <div className="absolute left-5 top-0 bottom-0 notebook-margin h-full pointer-events-none opacity-40" />

        <div id="ledger-section" className="relative z-10 flex flex-col h-full min-h-0 bg-transparent">
          {/* Header */}
          <header className="mb-6 border-b-2 border-primary/10 pb-4 flex items-end justify-between shrink-0">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="font-serif text-3xl xl:text-4xl text-on-surface tracking-tight">
                  Ledger
                </h2>
                {selectedDate && (
                  <button 
                    onClick={clearSelection}
                    className="text-[10px] uppercase tracking-tighter bg-primary/10 text-primary px-2 py-0.5 rounded-full hover:bg-primary/20 transition-colors"
                  >
                    Show all
                  </button>
                )}
              </div>
              <p className="font-sans text-[10px] sm:text-xs text-on-surface-variant/60 uppercase tracking-widest font-bold">
                {selectedDate ? format(selectedDate, "MMMM d, yyyy") : format(currentDate, "MMMM yyyy")}
              </p>
            </div>
            <button
              onClick={closeLedger}
              className="lg:hidden material-symbols-outlined text-on-surface-variant hover:text-primary p-1 rounded-full transition-colors"
            >
              close
            </button>
          </header>

          {/* Scrollable content */}
          <div className="flex-grow overflow-y-auto min-h-0 pr-1 space-y-8 scrollbar-thin">
            {/* ── Notes ── */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <span className="material-symbols-outlined text-secondary mr-2 text-xl">
                    stylus_note
                  </span>
                  <h3 className="font-serif text-xl">Notes</h3>
                </div>
                <button
                  onClick={() => openModal("note")}
                  className="material-symbols-outlined text-sm text-primary hover:bg-primary-container p-1.5 rounded-full transition-colors"
                >
                  add
                </button>
              </div>
              <div className="ledger-line p-3 sm:p-4 min-h-[100px] bg-surface-container-low/40 rounded-lg">
                {notesList.length === 0 ? (
                  <p className="font-sans text-on-surface-variant/60 italic text-sm">
                    No notes yet. Tap + to add one.
                  </p>
                ) : (
                  <div className="space-y-6">
                    {notesList.map((note) => (
                      <div
                        key={note.id}
                        className="group relative"
                        onClick={() =>
                          setExpandedNoteId(
                            expandedNoteId === note.id ? null : note.id
                          )
                        }
                      >
                        <div className="flex justify-between items-start">
                          <div className="text-[10px] font-bold uppercase tracking-widest text-secondary/60 mb-1">
                            {note.title} · {format(note.date, "MMM dd")}
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteNote(note.id);
                            }}
                            className="material-symbols-outlined text-sm text-stone-400 opacity-0 group-hover:opacity-100 hover:text-error transition-all p-0.5 rounded"
                          >
                            close
                          </button>
                        </div>
                        <p
                          className={cn(
                            "font-sans text-on-surface text-sm leading-relaxed italic cursor-pointer transition-all",
                            expandedNoteId !== note.id && "line-clamp-2"
                          )}
                        >
                          {note.content}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* ── Priorities ── */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <span className="material-symbols-outlined text-primary mr-2 text-xl">
                    format_list_bulleted
                  </span>
                  <h3 className="font-serif text-xl">Priorities</h3>
                  {priorities.length > 0 && (
                    <span className="ml-2 text-[10px] text-on-surface-variant font-sans">
                      {completedCount}/{priorities.length}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => openModal("priority")}
                  className="material-symbols-outlined text-sm text-primary hover:bg-primary-container p-1.5 rounded-full transition-colors"
                >
                  add
                </button>
              </div>

              {/* Progress bar */}
              {priorities.length > 0 && (
                <div className="h-1 bg-surface-container-high rounded-full mb-3 overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{
                      width: `${(completedCount / priorities.length) * 100}%`,
                    }}
                  />
                </div>
              )}

              <div className="space-y-0.5">
                {priorities.length === 0 ? (
                  <p className="font-sans text-on-surface-variant/60 italic text-sm pl-1 leading-[32px]">
                    No priorities. Tap + to add one.
                  </p>
                ) : (
                  priorities.map((note) => (
                    <div
                      key={note.id}
                      className="flex items-center py-1.5 group cursor-pointer rounded-lg hover:bg-stone-50 px-1 transition-colors"
                    >
                      <button
                        onClick={() => toggleNoteCompletion(note.id)}
                        className={cn(
                          "material-symbols-outlined mr-2.5 text-lg transition-colors shrink-0",
                          note.isCompleted
                            ? "text-primary"
                            : "text-outline-variant hover:text-primary"
                        )}
                      >
                        {note.isCompleted
                          ? "check_circle"
                          : "radio_button_unchecked"}
                      </button>
                      <span
                        className={cn(
                          "font-sans text-sm leading-snug flex-grow",
                          note.isCompleted
                            ? "text-on-surface/40 line-through"
                            : "text-on-surface"
                        )}
                      >
                        {note.content}
                      </span>
                      <span className="text-[10px] text-on-surface-variant/50 font-sans shrink-0 ml-2">
                        {format(note.date, "dd")}
                      </span>
                      <button
                        onClick={() => deleteNote(note.id)}
                        className="material-symbols-outlined text-sm text-stone-400 opacity-0 group-hover:opacity-100 hover:text-error transition-all p-0.5 rounded ml-1 shrink-0"
                      >
                        close
                      </button>
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* ── Ideas ── */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <span className="material-symbols-outlined text-secondary mr-2 text-xl">
                    lightbulb
                  </span>
                  <h3 className="font-serif text-xl">Ideas &amp; Readings</h3>
                </div>
                <button
                  onClick={() => openModal("idea")}
                  className="material-symbols-outlined text-sm text-primary hover:bg-primary-container p-1.5 rounded-full transition-colors"
                >
                  add
                </button>
              </div>
              <div className="p-4 sm:p-5 bg-surface-container-low rounded-2xl border border-outline-variant/10 min-h-[60px]">
                {ideas.length === 0 ? (
                  <p className="font-sans text-on-surface-variant/60 italic text-sm">
                    Space for thoughts...
                  </p>
                ) : (
                  <div className="space-y-3">
                    {ideas.map((note) => (
                      <div
                        key={note.id}
                        className="flex items-start group"
                      >
                        <div className="mt-1.5 w-1.5 h-1.5 bg-secondary rounded-full mr-3 shrink-0" />
                        <p className="font-sans text-sm italic flex-grow">
                          {note.content}
                        </p>
                        <button
                          onClick={() => deleteNote(note.id)}
                          className="material-symbols-outlined text-sm text-stone-400 opacity-0 group-hover:opacity-100 hover:text-error transition-all p-0.5 rounded ml-2 shrink-0"
                        >
                          close
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* ── Selection highlight ── */}
            {selectedStartDate && (
              <section className="pt-6 border-t border-outline-variant/20">
                <div className="bg-primary/5 p-4 sm:p-5 rounded-2xl border border-primary/10">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 bg-primary-container text-on-primary-container rounded-full text-[9px] font-bold mb-1 uppercase">
                        Selection
                      </span>
                      <h4 className="font-serif text-base sm:text-lg">
                        Focus Window
                      </h4>
                    </div>
                    <span className="text-[10px] sm:text-xs font-sans text-on-surface-variant font-medium">
                      {format(selectedStartDate, "MMM dd")}
                      {selectedEndDate
                        ? ` — ${format(selectedEndDate, "MMM dd")}`
                        : ""}
                    </span>
                  </div>
                  <p className="text-xs font-sans text-on-surface-variant leading-relaxed">
                    {selectedEndDate
                      ? "Click dates on the calendar to modify this range. Notes within this window are highlighted."
                      : "Click another date to create a range selection."}
                  </p>
                </div>
              </section>
            )}
          </div>

          {/* Bottom CTA */}
          <div className="mt-4 pt-4 border-t border-outline-variant/10 shrink-0">
            <button
              onClick={() => openModal("note")}
              className="w-full p-3 sm:p-3.5 bg-primary text-on-primary rounded-xl flex items-center justify-center hover:bg-primary-dim active:scale-[0.98] transition-all shadow-sm group"
            >
              <span className="material-symbols-outlined mr-2 text-lg transition-transform group-hover:scale-110">
                edit_square
              </span>
              <span className="font-sans font-medium text-sm">
                Add New Ledger Entry
              </span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
