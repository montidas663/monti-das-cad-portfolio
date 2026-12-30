import type { Metadata } from "next";
import { DrawingsGallery } from "@/components/DrawingsGallery";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "AutoCAD Electrical (E01–E03), Mechanical 2D (M01–M03), and flagship Mechanical 3D Industrial Helical Gearbox Assembly (M04).",
};

export default function ProjectsPage() {
  return (
    <div className="reveal">
      <section className="cad-grid border-b border-hairline bg-background py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-bronze">
            PORTFOLIO · 7 VERIFIED CAD PROJECTS
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-medium tracking-[-0.025em] text-foreground sm:text-5xl">
            Electrical, Mechanical 2D &amp; 3D CAD Projects
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            All previews and downloadable PDFs below are exported directly from native
            AutoCAD 2027 project files. Click any project to inspect zoomed sheets, component
            views, and technical highlights.
          </p>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <DrawingsGallery />
        </div>
      </section>
    </div>
  );
}
