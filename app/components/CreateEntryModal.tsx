"use client";

import { useCalendar, NoteType } from "../lib/CalendarContext";
import { useState, useEffect, useRef } from "react";
import { format } from "date-fns";
import { cn } from "../lib/utils";

const TYPE_META: Record<NoteType, { label: string; icon: string; placeholder: string }> = {
  note: {
    label: "New Note",
    icon: "edit_note",
    placeholder: "Write your thoughts, observations, reflections…",
  },
  priority: {
    label: "New Priority",
    icon: "add_task",
    placeholder: "What needs to be done?",
  },
  idea: {
    label: "New Idea",
    icon: "lightbulb",
    placeholder: "Capture your idea or reading note…",
  },
};

export function CreateEntryModal() {
  const { modal, closeModal, addNote, selectedDate, currentDate } = useCalendar();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [noteDate, setNoteDate] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const meta = TYPE_META[modal.type];

  // Reset fields when modal opens
  useEffect(() => {
    if (modal.isOpen) {
      setTitle("");
      setContent("");
      const d = selectedDate || currentDate;
      setNoteDate(format(d, "yyyy-MM-dd"));
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [modal.isOpen, selectedDate, currentDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    addNote({
      title: title.trim() || meta.label,
      content: content.trim(),
      type: modal.type,
      date: new Date(noteDate),
    });
    closeModal();
  };

  if (!modal.isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={closeModal}
        className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm animate-fadeIn"
      />

      {/* Modal */}
      <div className="relative bg-surface-container-lowest rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.12)] w-full max-w-md animate-slideUp overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant/10">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-xl">
              {meta.icon}
            </span>
            <h3 className="font-serif text-lg">{meta.label}</h3>
          </div>
          <button
            onClick={closeModal}
            className="material-symbols-outlined text-on-surface-variant hover:text-primary p-1 rounded-full hover:bg-stone-100 transition-colors"
          >
            close
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Title (optional for priorities) */}
          {modal.type !== "priority" && (
            <div>
              <label className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/60 mb-1 block">
                Title
              </label>
              <input
                ref={inputRef}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Give it a name…"
                className="w-full bg-transparent border-b border-outline-variant/30 focus:border-primary py-2 font-sans text-on-surface outline-none transition-colors placeholder:text-stone-400"
              />
            </div>
          )}

          {/* Content */}
          <div>
            <label className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/60 mb-1 block">
              {modal.type === "priority" ? "Task" : "Content"}
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={meta.placeholder}
              rows={modal.type === "priority" ? 2 : 4}
              className="w-full bg-surface-container-low/40 rounded-lg p-3 font-sans text-on-surface text-sm leading-relaxed outline-none border border-outline-variant/10 focus:border-primary/30 resize-none transition-colors placeholder:text-stone-400"
            />
          </div>

          {/* Date picker */}
          <div>
            <label className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/60 mb-1 block">
              Date
            </label>
            <input
              type="date"
              value={noteDate}
              onChange={(e) => setNoteDate(e.target.value)}
              className="bg-transparent border-b border-outline-variant/30 focus:border-primary py-2 font-sans text-on-surface text-sm outline-none transition-colors"
            />
          </div>

          {/* Type pills (quick switch) */}
          <div>
            <label className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/60 mb-2 block">
              Type
            </label>
            <div className="flex gap-2">
              {(["memo", "priority", "idea"] as NoteType[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    /* We can't change modal type directly, but we can use the type for the note */
                  }}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-medium font-sans transition-colors capitalize",
                    t === modal.type
                      ? "bg-primary text-on-primary"
                      : "bg-surface-container-high text-on-surface-variant hover:bg-stone-200"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={closeModal}
              className="flex-1 py-3 rounded-xl border border-outline-variant/30 text-on-surface-variant font-sans font-medium text-sm hover:bg-stone-50 active:bg-stone-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!content.trim()}
              className={cn(
                "flex-1 py-3 rounded-xl font-sans font-medium text-sm transition-all",
                content.trim()
                  ? "bg-primary text-on-primary hover:bg-primary-dim active:scale-[0.98] shadow-sm"
                  : "bg-stone-200 text-stone-400 cursor-not-allowed"
              )}
            >
              Save Entry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
