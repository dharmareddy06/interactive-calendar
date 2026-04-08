"use client";

import { useState } from "react";
import { toPng } from "html-to-image";
import jsPDF from "jspdf";

export function DownloadPdfButton() {
  const [isExporting, setIsExporting] = useState(false);

  const exportPdf = async () => {
    setIsExporting(true);
    try {
      const heroEl = document.getElementById("hero-section");

      if (!heroEl) throw new Error("Hero section not found");

      // Set up PDF (A4 size portrait)
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const margin = 10;
      let currentY = margin;

      // Ensure elements are fully rendered before capture
      const captureOptions = {
        pixelRatio: 2,
        backgroundColor: "transparent",
      };

      // 1. Capture Hero using html-to-image
      const heroImgData = await toPng(heroEl, captureOptions);

      // We need aspect ratio. We can get it from bounding box
      const heroRect = heroEl.getBoundingClientRect();
      const heroRatio = heroRect.width / heroRect.height;
      const heroPdfWidth = pdfWidth - 2 * margin;
      const heroPdfHeight = heroPdfWidth / heroRatio;

      pdf.addImage(heroImgData, "PNG", margin, currentY, heroPdfWidth, heroPdfHeight);
      currentY += heroPdfHeight + 10;

      // 2. Capture Calendar
      const calendarEl = document.getElementById("calendar-section");
      if (calendarEl) {
        const calendarImgData = await toPng(calendarEl, captureOptions);
        
        const calendarRect = calendarEl.getBoundingClientRect();
        const calendarRatio = calendarRect.width / calendarRect.height;
        const calendarPdfWidth = pdfWidth - 2 * margin;
        const calendarPdfHeight = calendarPdfWidth / calendarRatio;

        // Add new page if it doesn't fit
        if (currentY + calendarPdfHeight > pdfHeight - margin) {
          pdf.addPage();
          currentY = margin;
        }

        pdf.addImage(calendarImgData, "PNG", margin, currentY, calendarPdfWidth, calendarPdfHeight);
      }

      pdf.save("ephemera-calendar-export.pdf");
    } catch (error) {
      console.error("PDF Export failed:", error);
      alert("Failed to export PDF. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <button
      onClick={exportPdf}
      disabled={isExporting}
      title="Download as PDF"
      className="hidden sm:flex items-center gap-2 text-xs font-sans font-medium text-primary bg-primary-container/50 hover:bg-primary-container px-3 py-1.5 rounded-full transition-colors disabled:opacity-50"
    >
      <span className="material-symbols-outlined text-base">
        {isExporting ? "hourglass_empty" : "picture_as_pdf"}
      </span>
      {isExporting ? "Exporting..." : "Export"}
    </button>
  );
}
