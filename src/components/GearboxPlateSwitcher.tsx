"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { CadDrawingProject } from "@/data/projects";

const roman = ["I", "II", "III", "IV"];

interface GearboxPlateSwitcherProps {
  project: CadDrawingProject;
}

export function GearboxPlateSwitcher({ project }: GearboxPlateSwitcherProps) {
  const plates = project.sheets.slice(0, 4);
  const [active, setActive] = useState(0);
  const current = plates[active];

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Left: Editorial Selector Rail */}
      <div className="lg:col-span-5">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
          PLATE II · SIGNATURE 3D STUDY
        </p>
        <h2 className="mt-3 font-display text-4xl font-normal leading-[1.08] tracking-tight text-foreground sm:text-5xl">
          Industrial Helical Gearbox <em className="italic text-bronze">in four plates.</em>
        </h2>
        <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
          Two-stage parallel-shaft reducer modelled natively as AutoCAD 2027 3D solids
          (module 3.0 mm, helix angle 15°, total ratio 7.80 : 1, identical 111.81 mm
          centre distances).
        </p>

        {/* Interactive Roman-Numeral Plate Selector */}
        <div
          role="tablist"
          aria-label="Select gearbox plate view"
          className="mt-8 divide-y divide-hairline border-y border-hairline"
        >
          {plates.map((plate, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={plate.sheetNo}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActive(idx)}
                className={`group flex w-full items-center justify-between py-4 text-left transition-colors ${
                  isActive ? "text-foreground" : "text-muted hover:text-foreground"
                }`}
              >
                <div className="flex items-baseline gap-4">
                  <span
                    className={`font-display text-lg italic transition-colors ${
                      isActive ? "text-bronze" : "text-muted/60 group-hover:text-bronze"
                    }`}
                  >
                    {roman[idx]}.
                  </span>
                  <span className="font-sans text-sm font-medium tracking-wide">
                    {plate.title.replace(/^(Component View — |Derived )/, "")}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className={`h-px transition-all duration-300 ${
                    isActive ? "w-8 bg-bronze" : "w-3 bg-hairline-strong group-hover:w-6"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="mt-8">
          <Link
            href={`/projects/${project.slug}`}
            className="rule-link inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.16em] text-navy"
          >
            <span>Open Complete 7-View Monograph</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Right: Museum-Framed Active Plate */}
      <div className="lg:col-span-7">
        <div className="relative border border-hairline bg-surface p-4 shadow-[0_20px_50px_rgba(18,28,40,0.06)] sm:p-6">
          {/* Classic Drafting Registration Corner Marks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1.5 -left-1.5 h-3.5 w-3.5 border-t border-l border-bronze"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1.5 -right-1.5 h-3.5 w-3.5 border-t border-r border-bronze"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-3.5 w-3.5 border-b border-l border-bronze"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 border-b border-r border-bronze"
          />

          <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-muted">
            <span>
              PLATE II.{roman[active]} — {current.sheetNo}
            </span>
            <span className="text-bronze">M04 · 3D SOLID</span>
          </div>

          <Link
            href={`/projects/${project.slug}`}
            className="block overflow-hidden border border-hairline bg-white"
          >
            <Image
              key={current.previewImage}
              src={current.previewImage}
              alt={current.title}
              width={1400}
              height={990}
              className="reveal h-auto w-full object-contain"
            />
          </Link>

          <div className="mt-3 flex items-center justify-between text-xs text-muted">
            <span className="font-display italic">{current.title}</span>
            <span className="font-mono text-[10px] uppercase tracking-wider">
              {active + 1} / {plates.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
