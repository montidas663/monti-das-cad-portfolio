import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { drawingsData } from "@/data/projects";
import { ProjectLightboxGallery } from "@/components/ProjectLightboxGallery";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return drawingsData.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = drawingsData.find((d) => d.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.code} — ${project.title}`,
    description: project.summary,
  };
}

export default async function DrawingDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const index = drawingsData.findIndex((d) => d.slug === slug);
  if (index === -1) notFound();

  const project = drawingsData[index];
  const nextProject = drawingsData[(index + 1) % drawingsData.length];

  const enquiryCategory =
    project.discipline === "Electrical CAD"
      ? "AutoCAD Electrical"
      : project.discipline === "Mechanical 2D CAD"
      ? "AutoCAD Mechanical 2D"
      : "AutoCAD Mechanical 3D";

  return (
    <div className="reveal">
      <section className="cad-grid border-b border-hairline bg-background py-12">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted transition-colors hover:text-navy"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-medium tracking-[0.16em] text-bronze">
              {project.code} · {project.discipline}
            </span>
            <span className="border border-hairline bg-surface px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
              {project.revision} · {project.software}
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-medium tracking-[-0.02em] text-foreground sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
            {project.summary}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-hairline pt-5 font-mono text-xs sm:grid-cols-4">
            <div>
              <span className="block text-[10px] text-muted">PROJECT</span>
              <span className="font-medium text-foreground">{project.code}</span>
            </div>
            <div>
              <span className="block text-[10px] text-muted">DRAWING NO.</span>
              <span className="font-medium text-foreground">{project.drawingNo}</span>
            </div>
            <div>
              <span className="block text-[10px] text-muted">SHEET SIZE</span>
              <span className="font-medium text-foreground">{project.sheetSize}</span>
            </div>
            <div>
              <span className="block text-[10px] text-muted">SCALE</span>
              <span className="font-medium text-foreground">{project.scale}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-14">
        <div className="mx-auto max-w-5xl space-y-12 px-5 sm:px-6 lg:px-8">
          <ProjectLightboxGallery sheets={project.sheets} />

          <p className="border-l-2 border-bronze pl-4 text-xs leading-relaxed text-muted">
            <strong className="font-medium text-foreground">Disclaimer: </strong>
            {project.disclaimer}
          </p>

          <div className="grid gap-10 border-t border-hairline pt-10 md:grid-cols-2">
            <div>
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-bronze">
                Technical Highlights
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground">
                {project.technicalHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-bronze"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-navy">
                Package Deliverables
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 border-t border-hairline pt-10 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Next Project
              </p>
              <Link
                href={`/projects/${nextProject.slug}`}
                className="mt-1 inline-flex items-center gap-2 font-display text-xl font-medium text-foreground transition-colors hover:text-navy"
              >
                <span>
                  {nextProject.code}: {nextProject.title}
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <Link
              href={`/contact?category=${encodeURIComponent(enquiryCategory)}`}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 border border-navy bg-navy px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-bronze hover:bg-bronze"
            >
              <span>Discuss Similar Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
