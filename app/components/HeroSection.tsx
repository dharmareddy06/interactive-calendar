"use client";

import { useCalendar } from "../lib/CalendarContext";
import { format } from "date-fns";
import { useRef } from "react";

const MONTH_IMAGE_PATHS: Record<number, string> = {
  0: "/images/jan.png",
  1: "/images/feb.png",
  2: "/images/mar.png",
  3: "/images/apr.png",
  4: "/images/may.png",
  5: "/images/jun.png",
  6: "/images/jul.png",
  7: "/images/aug.png",
  8: "/images/sep.png",
  9: "/images/oct.png",
  10: "/images/nov.png",
  11: "/images/dec.png",
};

export function HeroSection() {
  const { currentDate, nextMonth, prevMonth, customHeroImages, setCustomHeroImage } = useCalendar();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const monthIndex = currentDate.getMonth();
  const defaultImage = MONTH_IMAGE_PATHS[monthIndex] || MONTH_IMAGE_PATHS[9];
  const customImage = customHeroImages[monthIndex];
  const imgSrc = customImage || defaultImage;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCustomHeroImage(monthIndex, event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const clearCustomImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCustomHeroImage(monthIndex, null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <section 
      key={currentDate.toLocaleString('en-US', { month: 'long', year: 'numeric' })}
      id="hero-section" 
      className="relative rounded-2xl sm:rounded-3xl overflow-hidden aspect-[16/7] sm:aspect-[21/9] mb-6 sm:mb-8 lg:mb-12 shadow-sm group select-none bg-stone-100 dark:bg-stone-800/20 animate-page-flip"
    >
      {/* Background image */}
      <img
        key={imgSrc}
        src={imgSrc}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        alt={`${format(currentDate, "MMMM")} landscape`}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/10" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center">
        <div className="flex items-center gap-4 sm:gap-8">
          <button
            onClick={prevMonth}
            aria-label="Previous month"
            className="material-symbols-outlined text-white/80 hover:text-white hover:bg-white/20 p-2 rounded-full transition-all text-2xl sm:text-3xl active:scale-90"
          >
            chevron_left
          </button>
          <div>
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight mb-1 drop-shadow-lg text-white">
              {format(currentDate, "MMMM")}
            </h1>
            <p className="font-sans text-sm sm:text-lg md:text-xl uppercase tracking-[0.3em] sm:tracking-[0.4em] opacity-90 drop-shadow text-white/90">
              {format(currentDate, "yyyy")}
            </p>
          </div>
          <button
            onClick={nextMonth}
            aria-label="Next month"
            className="material-symbols-outlined text-white/80 hover:text-white hover:bg-white/20 p-2 rounded-full transition-all text-2xl sm:text-3xl active:scale-90"
          >
            chevron_right
          </button>
        </div>
      </div>

      {/* Custom image overlay button */}
      <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        {customImage && (
          <button
            onClick={clearCustomImage}
            title="Reset to default image"
            className="bg-black/40 hover:bg-black/60 text-white p-2 sm:p-2.5 rounded-full backdrop-blur-md transition-colors flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-sm sm:text-base">restart_alt</span>
          </button>
        )}
        <button
          onClick={() => fileInputRef.current?.click()}
          title="Change month image"
          className="bg-black/40 hover:bg-black/60 text-white p-2 sm:p-2.5 rounded-full backdrop-blur-md transition-colors flex items-center justify-center"
        >
          <span className="material-symbols-outlined text-sm sm:text-base">add_photo_alternate</span>
        </button>
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
    </section>
  );
}
