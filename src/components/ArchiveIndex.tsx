"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { drawingsData } from "@/data/projects";

/**
 * Gallery-grade interactive exhibition index of all 7 real AutoCAD 2027 works.
 * Hovering or focusing any row instantaneously flips the framed plate preview.
 */
export function ArchiveIndex() {
  const [activeSlug, setActiveSlug] = useState(drawingsData[0].slug);
  const activeProject =
    drawingsData.find((d) => d.slug === activeSlug) ?? drawingsData[0];

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Left: Crisp Hairline Catalogue Rows */}
      <div className="min-w-0 divide-y divide-hairline border-y border-hairline lg:col-span-7">
        {drawingsData.map((project, idx) => {
          const isSelected = project.slug === activeSlug;
          return (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              onMouseEnter={() => setActiveSlug(project.slug)}
              onFocus={() => setActiveSlug(project.slug)}
              className={`group flex w-full min-w-0 flex-col gap-3 py-5 transition-colors sm:flex-row sm:items-center sm:justify-between ${
                isSelected ? "bg-surface/80 px-3 sm:px-4" : "hover:bg-surface/50"
              }`}
            >
              <div className="flex min-w-0 items-baseline gap-3 sm:gap-4">
                <span
                  className={`w-7 shrink-0 font-mono text-[11px] tracking-[0.14em] transition-colors ${
                    isSelected ? "font-semibold text-bronze" : "text-muted"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="break-words font-display text-xl font-normal leading-snug tracking-tight text-foreground transition-colors group-hover:text-navy sm:text-[1.7rem]">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    {project.code} · {project.discipline} · {project.sheets.length}{" "}
                    {project.sheets.length === 1 ? "Sheet" : "Views"}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center justify-between gap-4 pl-10 sm:pl-0">
                {/* Inline mobile thumbnail */}
                <div className="h-12 w-16 overflow-hidden border border-hairline bg-white lg:hidden">
                  <Image
                    src={project.sheets[0].previewImage}
                    alt={project.title}
                    width={160}
                    height={113}
                    className="h-full w-full object-contain"
                  />
                </div>
                <ArrowUpRight
                  className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                    isSelected
                      ? "translate-x-0.5 -translate-y-0.5 text-bronze"
                      : "text-muted group-hover:text-navy"
                  }`}
                  aria-hidden="true"
                />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Right: Sticky Live Archival Preview Plate (Desktop) */}
      <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
        <div className="border border-hairline bg-surface p-4 shadow-[0_16px_40px_rgba(18,28,40,0.05)]">
          <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-muted">
            <span>{activeProject.code}</span>
            <span className="text-bronze">{activeProject.revision}</span>
          </div>
          <Link
            href={`/projects/${activeProject.slug}`}
            className="block overflow-hidden border border-hairline bg-white"
          >
            <Image
              key={activeProject.sheets[0].previewImage}
              src={activeProject.sheets[0].previewImage}
              alt={activeProject.title}
              width={900}
              height={636}
              className="reveal h-auto w-full object-contain"
            />
          </Link>
          <p className="mt-3 font-display text-lg italic leading-snug text-foreground">
            {activeProject.title}
          </p>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
            {activeProject.summary}
          </p>
        </div>
      </div>
    </div>
  );
}
