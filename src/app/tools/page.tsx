import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, FileText } from "lucide-react";
import { standardsData } from "@/data/tools";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "CAD Standards & Deliverables",
  description:
    "Drafting standards, layering discipline, accepted inputs, and DWG/DXF/PDF/PNG deliverable formats for AutoCAD Electrical, Mechanical 2D, and Mechanical 3D.",
};

export default function StandardsPage() {
  return (
    <div className="reveal">
      <section className="cad-grid border-b border-hairline bg-background py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-bronze">
            SOFTWARE &amp; STANDARDS
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-medium tracking-[-0.025em] text-foreground sm:text-5xl">
            CAD Disciplines, Standards &amp; Deliverables
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            Every drawing and 3D model is produced in AutoCAD with clean layers, calibrated
            scales, and structured title blocks ready for review or fabrication.
          </p>
        </div>
      </section>

      <section className="border-b border-hairline bg-background py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {standardsData.software.map((sw) => (
              <div key={sw.name} className="border border-hairline bg-surface p-7">
                <div className="border-b border-hairline pb-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-bronze">
                    {sw.formats}
                  </span>
                  <h2 className="mt-1 font-display text-xl font-medium text-foreground">
                    {sw.name}
                  </h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{sw.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-secondary/50 py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="QUALITY CONTROL"
            title="Drafting Standards Applied to Every Deliverable"
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {standardsData.draftingChecklist.map((item) => (
              <div key={item.code} className="border border-hairline bg-surface p-6">
                <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-bronze">
                  {item.code}
                </span>
                <h3 className="mt-2 font-display text-lg font-medium text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2">
            <div className="border border-hairline bg-surface p-7">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-bronze">
                ACCEPTED INPUTS
              </p>
              <ul className="mt-5 space-y-3 text-sm text-foreground">
                {standardsData.acceptedInputs.map((input) => (
                  <li key={input} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                    <span>{input}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-hairline bg-surface p-7">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-navy">
                DELIVERABLE FORMATS
              </p>
              <ul className="mt-5 space-y-4">
                {standardsData.deliverableFormats.map((item) => (
                  <li
                    key={item.format}
                    className="flex items-baseline justify-between gap-4 border-b border-hairline pb-3 last:border-b-0 last:pb-0"
                  >
                    <span className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-navy">
                      <FileText className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                      {item.format}
                    </span>
                    <span className="text-right text-xs text-muted">{item.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-8">
            <p className="text-sm text-muted">
              Have a custom client title block or layer template? Share it with your brief.
            </p>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center gap-2 border border-navy bg-navy px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-bronze hover:bg-bronze"
            >
              <span>Discuss a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
