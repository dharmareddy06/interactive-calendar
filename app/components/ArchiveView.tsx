"use client";

import { useCalendar, NoteType } from "../lib/CalendarContext";
import { format } from "date-fns";
import { cn } from "../lib/utils";
import { useMemo } from "react";

const TYPE_ICONS: Record<NoteType, string> = {
  note: "edit_note",
  priority: "flag",
  idea: "lightbulb",
};

export function ArchiveView() {
  const { notes, toggleNoteCompletion, deleteNote } = useCalendar();

  // Sort notes by date descending
  const sortedNotes = useMemo(() => {
    return [...notes].sort((a, b) => b.date.getTime() - a.date.getTime());
  }, [notes]);

  return (
    <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8 pl-2">
        <h2 className="font-serif text-3xl sm:text-4xl text-primary tracking-tight mb-2">
          Your Archive
        </h2>
        <p className="font-sans text-on-surface-variant">
          Every thought, priority, and idea you've captured.
        </p>
      </div>

      {sortedNotes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 opacity-60">
          <span className="material-symbols-outlined text-6xl mb-4 text-outline">
            inventory_2
          </span>
          <p className="font-sans font-medium text-lg">Your archive is empty.</p>
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {sortedNotes.map((note) => (
            <div
              key={note.id}
              className="break-inside-avoid bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all group relative"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex flex-col">
                  {/* Date Badge */}
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-secondary/80 mb-1">
                    {format(note.date, "MMMM d, yyyy")}
                  </span>
                  
                  {/* Type Icon & Title */}
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "material-symbols-outlined text-lg",
                        note.type === "note" && "text-secondary",
                        note.type === "priority" && "text-primary",
                        note.type === "idea" && "text-orange-400"
                      )}
                    >
                      {note.type === "note"
                        ? "edit_note"
                        : note.type === "priority"
                        ? "task_alt"
                        : "lightbulb"}
                    </span>
                    <h3
                      className={cn(
                        "font-serif text-lg text-primary",
                        note.isCompleted && "line-through opacity-60"
                      )}
                    >
                      {note.title}
                    </h3>
                  </div>
                </div>

                {/* Status Toggle (For Priorities) */}
                {note.type === "priority" && (
                  <button
                    onClick={() => toggleNoteCompletion(note.id)}
                    className={cn(
                      "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors",
                      note.isCompleted
                        ? "bg-primary border-primary"
                        : "border-outline hover:border-primary"
                    )}
                  >
                    {note.isCompleted && (
                      <span className="material-symbols-outlined text-[12px] text-white font-bold">
                        check
                      </span>
                    )}
                  </button>
                )}
              </div>

              {note.content && (
                <p 
                  className={cn(
                    "font-sans text-sm text-on-surface-variant leading-relaxed whitespace-pre-wrap",
                    note.isCompleted && "opacity-60"
                  )}
                >
                  {note.content}
                </p>
              )}

              {/* Hover Actions */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                {note.type !== "priority" && (
                   <button
                   onClick={() => deleteNote(note.id)}
                   className="material-symbols-outlined text-sm text-error/70 hover:text-error bg-error-container/30 hover:bg-error-container/60 p-1.5 rounded-full transition-colors"
                 >
                   delete
                 </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
