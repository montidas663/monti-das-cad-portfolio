"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { drawingsData, type CadDiscipline } from "@/data/projects";

const filterOptions: CadDiscipline[] = [
  "All",
  "Electrical CAD",
  "Mechanical 2D CAD",
  "Mechanical 3D CAD",
];

export function DrawingsGallery() {
  const [discipline, setDiscipline] = useState<CadDiscipline>("All");

  const filtered =
    discipline === "All"
      ? drawingsData
      : drawingsData.filter((d) => d.discipline === discipline);

  return (
    <div>
      {/* Discipline Tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by CAD category"
        className="flex flex-wrap gap-2"
      >
        {filterOptions.map((opt) => {
          const active = discipline === opt;
          const count =
            opt === "All"
              ? drawingsData.length
              : drawingsData.filter((d) => d.discipline === opt).length;
          return (
            <button
              key={opt}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setDiscipline(opt)}
              className={`min-h-[38px] border px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                active
                  ? "border-navy bg-navy text-white"
                  : "border-hairline bg-surface text-muted hover:border-navy hover:text-navy"
              }`}
            >
              {opt} ({count})
            </button>
          );
        })}
      </div>

      {/* Project Cards */}
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.slug}
            className={`group flex flex-col justify-between border bg-surface p-5 transition-colors hover:border-bronze sm:p-6 ${
              project.featured ? "border-bronze/60 md:col-span-2" : "border-hairline"
            }`}
          >
            <div
              className={
                project.featured
                  ? "grid items-center gap-6 lg:grid-cols-12"
                  : ""
              }
            >
              <div className={project.featured ? "lg:col-span-7" : ""}>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-navy">
                    {project.code} · {project.discipline}
                  </span>
                  {project.featured ? (
                    <span className="border border-bronze bg-bronze/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-bronze">
                      Flagship 3D Project · {project.sheets.length} Views
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      {project.sheets.length}{" "}
                      {project.sheets.length === 1 ? "Sheet" : "Sheets"}
                    </span>
                  )}
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="block overflow-hidden border border-hairline bg-white"
                >
                  <Image
                    src={project.sheets[0].previewImage}
                    alt={`${project.code} — ${project.title}`}
                    width={1400}
                    height={990}
                    className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                </Link>
              </div>

              <div className={project.featured ? "lg:col-span-5" : "mt-5"}>
                <h2
                  className={`font-display font-medium tracking-[-0.015em] text-foreground ${
                    project.featured ? "text-2xl sm:text-3xl" : "text-xl"
                  }`}
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-navy"
                  >
                    {project.title}
                  </Link>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {project.summary}
                </p>

                {project.featured && (
                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {project.sheets.slice(1, 4).map((thumb) => (
                      <Link
                        key={thumb.sheetNo}
                        href={`/projects/${project.slug}`}
                        className="overflow-hidden border border-hairline bg-white"
                      >
                        <Image
                          src={thumb.previewImage}
                          alt={thumb.title}
                          width={400}
                          height={283}
                          className="h-auto w-full object-cover"
                        />
                      </Link>
                    ))}
                  </div>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    {project.drawingNo} · {project.revision}
                  </span>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 border border-navy bg-navy px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:border-bronze hover:bg-bronze"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
