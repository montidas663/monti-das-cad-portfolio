"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, ZoomIn, ZoomOut, FileText, Download, Maximize2 } from "lucide-react";
import type { DrawingSheet } from "@/data/projects";

interface ProjectLightboxGalleryProps {
  sheets: DrawingSheet[];
}

export function ProjectLightboxGallery({ sheets }: ProjectLightboxGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === "Escape") {
        setActiveIndex(null);
        setZoom(1);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % sheets.length
        );
        setZoom(1);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + sheets.length) % sheets.length
        );
        setZoom(1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, sheets.length]);

  const activeSheet = activeIndex !== null ? sheets[activeIndex] : null;

  return (
    <>
      <div className="space-y-8">
        {sheets.map((sheet, idx) => (
          <figure
            key={sheet.sheetNo}
            className="border border-hairline bg-surface p-4 sm:p-6"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-3">
              <div>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-bronze">
                  {sheet.sheetNo}
                </span>
                <h2 className="font-display text-lg font-medium text-foreground">
                  {sheet.title}
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setZoom(1);
                  }}
                  className="inline-flex items-center gap-1.5 border border-hairline bg-background px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-navy hover:text-navy"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Zoom View</span>
                </button>
                {sheet.pdfUrl && (
                  <>
                    <a
                      href={sheet.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-hairline bg-background px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-navy hover:text-navy"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open PDF</span>
                    </a>
                    <a
                      href={sheet.pdfUrl}
                      download
                      className="inline-flex items-center gap-1.5 border border-navy bg-navy px-3 py-1.5 font-mono text-xs text-white transition-colors hover:bg-bronze hover:border-bronze"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download</span>
                    </a>
                  </>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setZoom(1);
              }}
              aria-label={`Open full-screen zoom view of ${sheet.title}`}
              className="group relative block w-full cursor-zoom-in overflow-hidden border border-hairline bg-white"
            >
              <Image
                src={sheet.previewImage}
                alt={`${sheet.sheetNo} — ${sheet.title}`}
                width={1600}
                height={1131}
                className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.01]"
              />
            </button>
          </figure>
        ))}
      </div>

      {/* Fullscreen Zoom Modal */}
      {activeSheet && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeSheet.title}
          className="fixed inset-0 z-[100] flex flex-col bg-navy/95 backdrop-blur-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 px-5 py-3 text-white">
            <div className="min-w-0">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-bronze">
                {activeSheet.sheetNo}
              </span>
              <p className="truncate font-display text-sm font-medium sm:text-base">
                {activeSheet.title}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
                aria-label="Zoom out"
                className="inline-flex h-9 w-9 items-center justify-center border border-white/20 text-white hover:border-bronze"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="min-w-[48px] text-center font-mono text-xs text-white/80">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)))}
                aria-label="Zoom in"
                className="inline-flex h-9 w-9 items-center justify-center border border-white/20 text-white hover:border-bronze"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveIndex(null);
                  setZoom(1);
                }}
                aria-label="Close zoom preview"
                className="ml-2 inline-flex h-9 w-9 items-center justify-center border border-white/30 bg-white/10 text-white hover:bg-bronze hover:border-bronze"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-4 sm:p-8">
            <div className="flex min-h-full items-center justify-center">
              <img
                src={activeSheet.previewImage}
                alt={activeSheet.title}
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: "center center",
                }}
                className="max-h-[82vh] w-auto bg-white shadow-2xl transition-transform duration-200"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
