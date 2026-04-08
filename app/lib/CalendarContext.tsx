"use client";

import { createContext, useContext, useState, useCallback, ReactNode, useEffect } from "react";
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  isSameDay,
  isSameMonth,
  isWithinInterval,
  addMonths,
  subMonths,
  startOfWeek,
  endOfWeek,
} from "date-fns";

/* ─── Types ────────────────────────────────────── */

export type NoteType = "note" | "priority" | "idea";

export type Note = {
  id: string;
  date: Date;
  title: string;
  content: string;
  type: NoteType;
  isCompleted?: boolean;
  createdAt: Date;
};

export type ViewMode = "yearly" | "monthly" | "archive";

export type SideNavSection = "notes" | "deadlines" | "collections";

export type ModalState = {
  isOpen: boolean;
  type: NoteType;
};

type CalendarContextType = {
  // Date state
  currentDate: Date;
  today: Date;
  selectedDate: Date | null;
  selectedStartDate: Date | null;
  selectedEndDate: Date | null;

  // Notes
  notes: Note[];
  addNote: (note: Omit<Note, "id" | "createdAt">) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  toggleNoteCompletion: (id: string) => void;
  deleteNote: (id: string) => void;
  getNotesForDate: (date: Date) => Note[];
  getNotesForMonth: (date: Date) => Note[];

  // Navigation
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  nextMonth: () => void;
  prevMonth: () => void;
  goToToday: () => void;
  goToMonth: (date: Date) => void;

  // Selection
  selectDate: (date: Date) => void;
  clearSelection: () => void;

  // UI state
  isSideNavOpen: boolean;
  toggleSideNav: () => void;
  closeSideNav: () => void;
  sideNavSection: SideNavSection;
  setSideNavSection: (section: SideNavSection) => void;
  isLedgerOpen: boolean;
  toggleLedger: () => void;
  closeLedger: () => void;

  // Modal
  modal: ModalState;
  openModal: (type: NoteType) => void;
  closeModal: () => void;

  // Search
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  isSearchOpen: boolean;
  toggleSearch: () => void;

  // Settings
  isSettingsOpen: boolean;
  toggleSettings: () => void;
  theme: "light" | "dark" | "auto";
  setTheme: (t: "light" | "dark" | "auto") => void;
  weekStart: "sunday" | "monday";
  setWeekStart: (w: "sunday" | "monday") => void;
  density: "compact" | "default" | "spacious";
  setDensity: (d: "compact" | "default" | "spacious") => void;

  // Custom Images
  customHeroImages: Record<number, string>;
  setCustomHeroImage: (month: number, imageUrl: string | null) => void;
};

const CalendarContext = createContext<CalendarContextType | undefined>(undefined);

/* ─── Seed data ────────────────────────────────── */

/* ─── Provider ─────────────────────────────────── */

const STORAGE_KEYS = {
  NOTES: "ephemera_notes",
  SETTINGS: "ephemera_settings",
  IMAGES: "ephemera_custom_images",
};

export function CalendarProvider({ children }: { children: ReactNode }) {
  // Use a stable initial date for SSR to prevent hydration mismatches
  const [today, setToday] = useState<Date>(new Date(2026, 3, 8)); // Fixed date for initial render
  const [currentDate, setCurrentDate] = useState<Date>(new Date(2026, 3, 1));
  
  // Update to real dates on mount
  useEffect(() => {
    const now = new Date();
    setToday(now);
    setCurrentDate(new Date(now.getFullYear(), now.getMonth(), 1));
  }, []);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedStartDate, setSelectedStartDate] = useState<Date | null>(null);
  const [selectedEndDate, setSelectedEndDate] = useState<Date | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [viewMode, setViewMode] = useState<ViewMode>("monthly");

  // UI toggles
  const [isSideNavOpen, setIsSideNavOpen] = useState(false);
  const [sideNavSection, setSideNavSection] =
    useState<SideNavSection>("deadlines");
  const [isLedgerOpen, setIsLedgerOpen] = useState(true);
  const [modal, setModal] = useState<ModalState>({
    isOpen: false,
    type: "note",
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [customHeroImages, setCustomHeroImages] = useState<Record<number, string>>({});

  // Settings state
  const [theme, setTheme] = useState<"light" | "dark" | "auto">("light");
  const [weekStart, setWeekStart] = useState<"sunday" | "monday">("sunday");
  const [density, setDensity] = useState<"compact" | "default" | "spacious">("default");

  // Load from LocalStorage on mount
  useEffect(() => {
    const savedNotes = localStorage.getItem(STORAGE_KEYS.NOTES);
    if (savedNotes) {
      try {
        const parsed = JSON.parse(savedNotes);
        // Revive date objects and migrate "memo" to "note"
        const revived = parsed.map((n: any) => ({
          ...n,
          type: n.type === "memo" ? "note" : n.type,
          date: new Date(n.date),
          createdAt: new Date(n.createdAt),
        }));
        setNotes(revived);
      } catch (e) {
        console.error("Failed to parse notes", e);
      }
    }

    const savedSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (savedSettings) {
      try {
        const { theme, weekStart, density } = JSON.parse(savedSettings);
        if (theme) setTheme(theme);
        if (weekStart) setWeekStart(weekStart);
        if (density) setDensity(density);
      } catch (e) {}
    }

    const savedImages = localStorage.getItem(STORAGE_KEYS.IMAGES);
    if (savedImages) {
      try {
        setCustomHeroImages(JSON.parse(savedImages));
      } catch (e) {}
    }
  }, []);

  // Set default side nav section
  useEffect(() => {
    setSideNavSection("notes");
  }, []);

  // Persistence Effects
  useEffect(() => {
    if (notes.length > 0 || localStorage.getItem(STORAGE_KEYS.NOTES)) {
      localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
    }
  }, [notes]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify({ theme, weekStart, density }));
  }, [theme, weekStart, density]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.IMAGES, JSON.stringify(customHeroImages));
  }, [customHeroImages]);

  // Apply theme to document element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark" || (theme === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      root.classList.add("dark");
      root.style.setProperty("color-scheme", "dark");
    } else {
      root.classList.remove("dark");
      root.style.setProperty("color-scheme", "light");
    }
  }, [theme]);

  // Navigation
  const nextMonth = useCallback(
    () => setCurrentDate((d) => addMonths(d, 1)),
    []
  );
  const prevMonth = useCallback(
    () => setCurrentDate((d) => subMonths(d, 1)),
    []
  );
  const goToToday = useCallback(() => {
    setCurrentDate(new Date());
    setSelectedDate(new Date());
    setSelectedStartDate(null);
    setSelectedEndDate(null);
  }, []);
  const goToMonth = useCallback((date: Date) => setCurrentDate(date), []);

  // Selection
  const selectDate = useCallback(
    (date: Date) => {
      setSelectedDate(date);
      if (!selectedStartDate || (selectedStartDate && selectedEndDate)) {
        setSelectedStartDate(date);
        setSelectedEndDate(null);
      } else {
        if (date < selectedStartDate) {
          setSelectedEndDate(selectedStartDate);
          setSelectedStartDate(date);
        } else if (isSameDay(date, selectedStartDate)) {
          setSelectedEndDate(null);
        } else {
          setSelectedEndDate(date);
        }
      }
    },
    [selectedStartDate, selectedEndDate]
  );

  const clearSelection = useCallback(() => {
    setSelectedDate(null);
    setSelectedStartDate(null);
    setSelectedEndDate(null);
  }, []);

  // Notes
  const addNote = useCallback((note: Omit<Note, "id" | "createdAt">) => {
    setNotes((prev) => [
      ...prev,
      {
        ...note,
        id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
        createdAt: new Date(),
      },
    ]);
  }, []);

  const updateNote = useCallback((id: string, updates: Partial<Note>) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, ...updates } : note))
    );
  }, []);

  const toggleNoteCompletion = useCallback((id: string) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, isCompleted: !note.isCompleted } : note
      )
    );
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }, []);

  const getNotesForDate = useCallback(
    (date: Date) => notes.filter((n) => isSameDay(n.date, date)),
    [notes]
  );

  const getNotesForMonth = useCallback(
    (date: Date) => notes.filter((n) => isSameMonth(n.date, date)),
    [notes]
  );

  // UI toggles
  const toggleSideNav = useCallback(
    () => setIsSideNavOpen((v) => !v),
    []
  );
  const closeSideNav = useCallback(() => setIsSideNavOpen(false), []);
  const toggleLedger = useCallback(() => setIsLedgerOpen((v) => !v), []);
  const closeLedger = useCallback(() => setIsLedgerOpen(false), []);
  const openModal = useCallback(
    (type: NoteType) => setModal({ isOpen: true, type }),
    []
  );
  const closeModal = useCallback(
    () => setModal({ isOpen: false, type: "note" }),
    []
  );
  const toggleSearch = useCallback(() => setIsSearchOpen((v) => !v), []);
  const toggleSettings = useCallback(
    () => setIsSettingsOpen((v) => !v),
    []
  );
  
  const setCustomHeroImage = useCallback((month: number, imageUrl: string | null) => {
    setCustomHeroImages((prev) => {
      const next = { ...prev };
      if (imageUrl === null) {
        delete next[month];
      } else {
        next[month] = imageUrl;
      }
      return next;
    });
  }, []);

  return (
    <CalendarContext.Provider
      value={{
        currentDate,
        today,
        selectedDate,
        selectedStartDate,
        selectedEndDate,
        notes,
        addNote,
        updateNote,
        toggleNoteCompletion,
        deleteNote,
        getNotesForDate,
        getNotesForMonth,
        viewMode,
        setViewMode,
        nextMonth,
        prevMonth,
        goToToday,
        goToMonth,
        selectDate,
        clearSelection,
        isSideNavOpen,
        toggleSideNav,
        closeSideNav,
        sideNavSection,
        setSideNavSection,
        isLedgerOpen,
        toggleLedger,
        closeLedger,
        modal,
        openModal,
        closeModal,
        searchQuery,
        setSearchQuery,
        isSearchOpen,
        toggleSearch,
        isSettingsOpen,
        toggleSettings,
        theme,
        setTheme,
        weekStart,
        setWeekStart,
        density,
        setDensity,
        customHeroImages,
        setCustomHeroImage,
      }}
    >
      {children}
    </CalendarContext.Provider>
  );
}

export function useCalendar() {
  const context = useContext(CalendarContext);
  if (!context)
    throw new Error("useCalendar must be used within a CalendarProvider");
  return context;
}
