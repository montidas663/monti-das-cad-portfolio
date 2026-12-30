import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { siteConfig } from "@/data/site";
import { servicesData } from "@/data/services";
import { drawingsData } from "@/data/projects";
import { SectionHeader } from "@/components/SectionHeader";

export default function HomePage() {
  const flagshipGearbox = drawingsData.find((p) => p.code === "M04")!;
  const otherProjects = drawingsData.filter((p) => p.code !== "M04");

  return (
    <div className="reveal">
      {/* 1. HERO — PREMIUM ENGINEERING DESIGN STUDIO */}
      <section className="cad-grid border-b border-hairline bg-background">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-bronze">
                <span aria-hidden="true" className="h-[1px] w-6 bg-bronze" />
                {siteConfig.hero.eyebrow}
              </p>

              <h1 className="mt-5 font-display text-4xl font-medium leading-[1.06] tracking-[-0.025em] text-foreground sm:text-5xl lg:text-[3.4rem]">
                {siteConfig.hero.headlineLine1}
                <br />
                <span className="text-navy">{siteConfig.hero.headlineLine2}</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
                {siteConfig.hero.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href={siteConfig.hero.primaryCta.href}
                  className="inline-flex min-h-[46px] items-center gap-2 border border-navy bg-navy px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-bronze hover:bg-bronze"
                >
                  <span>{siteConfig.hero.primaryCta.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href={siteConfig.hero.secondaryCta.href}
                  className="inline-flex min-h-[46px] items-center gap-2 border border-hairline-strong bg-surface px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-foreground transition-colors hover:border-navy hover:text-navy"
                >
                  <span>{siteConfig.hero.secondaryCta.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-10 flex items-center gap-3.5 border-t border-hairline pt-5">
                <div className="h-10 w-10 shrink-0 overflow-hidden border border-hairline bg-surface p-0.5">
                  <Image
                    src="/images/monti-das-avatar.jpg"
                    alt="Portrait of Monti Das"
                    width={40}
                    height={40}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <p className="font-mono text-[11px] leading-relaxed text-muted">
                  <span className="font-semibold text-foreground">{siteConfig.name}</span> ·{" "}
                  {siteConfig.academicSummary}
                </p>
              </div>
            </div>

            {/* Right Column: Flagship Industrial 3D Gearbox Visual */}
            <div className="lg:col-span-6">
              <div className="border border-hairline bg-surface p-3 shadow-[0_12px_40px_rgba(23,37,54,0.06)] sm:p-4">
                <Link
                  href={`/projects/${flagshipGearbox.slug}`}
                  className="block overflow-hidden border border-hairline bg-white"
                >
                  <Image
                    src={flagshipGearbox.sheets[0].previewImage}
                    alt="M04 — Industrial Helical Gearbox 3D Assembly created in AutoCAD 2027"
                    width={1400}
                    height={990}
                    priority
                    className="h-auto w-full object-contain transition-transform duration-700 hover:scale-[1.02]"
                  />
                </Link>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-wider text-muted">
                  <span>M04 · HELICAL GEARBOX 3D ASSEMBLY</span>
                  <span className="text-bronze">AUTOCAD 2027</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THREE SERVICE PILLARS STRIP */}
      <section aria-label="Three CAD service pillars" className="border-b border-hairline bg-secondary">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid divide-y divide-hairline-strong sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {siteConfig.servicePillars.map((pillar) => (
              <Link
                key={pillar.num}
                href={pillar.href}
                className="group flex items-center justify-between px-4 py-5 transition-colors hover:bg-surface/60"
              >
                <span className="font-mono text-xs tracking-[0.14em] text-foreground">
                  <span className="font-semibold text-bronze">{pillar.num}</span> —{" "}
                  {pillar.label}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-1 group-hover:text-navy"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. FLAGSHIP 3D PROJECT SHOWCASE (DARK MIDNIGHT NAVY BAND) */}
      <section className="navy-grid border-b border-white/10 bg-navy py-20 text-white lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-bronze">
                FLAGSHIP 3D PROJECT · M04
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.02em] text-white sm:text-4xl">
                {flagshipGearbox.title}
              </h2>
            </div>
            <Link
              href={`/projects/${flagshipGearbox.slug}`}
              className="inline-flex items-center gap-1.5 border border-bronze px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors hover:bg-bronze"
            >
              <span>Inspect All 7 Views</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            {flagshipGearbox.summary}
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {flagshipGearbox.sheets.slice(0, 4).map((view) => (
              <Link
                key={view.sheetNo}
                href={`/projects/${flagshipGearbox.slug}`}
                className="group border border-white/15 bg-white/5 p-3 transition-colors hover:border-bronze"
              >
                <div className="overflow-hidden border border-white/10 bg-white">
                  <Image
                    src={view.previewImage}
                    alt={view.title}
                    width={800}
                    height={566}
                    className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-bronze">
                  {view.sheetNo}
                </p>
                <p className="mt-0.5 text-xs text-white/85">{view.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. THREE CORE SERVICES */}
      <section className="border-b border-hairline bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="SERVICES"
            title="Three Focused CAD Disciplines"
            description="Paid freelance projects accepted exclusively in AutoCAD Electrical, AutoCAD Mechanical 2D, and AutoCAD Mechanical 3D."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {servicesData.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col justify-between border border-hairline bg-surface p-6 transition-colors hover:border-bronze"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between border-b border-hairline pb-3">
                    <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-bronze">
                      {service.code}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      {service.fileFormats.join(" · ")}
                    </span>
                  </div>

                  <div className="mb-5 overflow-hidden border border-hairline bg-white">
                    <Image
                      src={service.visualImage}
                      alt={service.visualAlt}
                      width={900}
                      height={636}
                      className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>

                  <h3 className="font-display text-2xl font-medium text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2 text-sm text-foreground">
                    {service.scopeItems.slice(0, 5).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-bronze"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-hairline pt-4">
                  <Link
                    href={`/services#${service.id}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-navy transition-colors hover:text-bronze"
                  >
                    <span>Explore Scope</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SELECTED 2D ELECTRICAL & MECHANICAL PROJECTS */}
      <section className="border-b border-hairline bg-secondary/50 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-bronze">
                PORTFOLIO · E01–E03 &amp; M01–M03
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.02em] text-foreground sm:text-4xl">
                Electrical &amp; Mechanical 2D Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-navy hover:text-bronze"
            >
              <span>View All 7 Projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((project) => (
              <article
                key={project.slug}
                className="group flex flex-col justify-between border border-hairline bg-surface p-5 transition-colors hover:border-bronze"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-navy">
                      {project.code} · {project.discipline}
                    </span>
                    <span className="font-mono text-[10px] text-muted">
                      {project.sheets.length}{" "}
                      {project.sheets.length === 1 ? "Sheet" : "Sheets"}
                    </span>
                  </div>

                  <Link
                    href={`/projects/${project.slug}`}
                    className="block overflow-hidden border border-hairline bg-white"
                  >
                    <Image
                      src={project.sheets[0].previewImage}
                      alt={`${project.code} — ${project.title}`}
                      width={900}
                      height={636}
                      className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </Link>

                  <h3 className="mt-4 font-display text-base font-medium leading-snug text-foreground">
                    <Link href={`/projects/${project.slug}`} className="hover:text-navy">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-4 border-t border-hairline pt-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-navy hover:text-bronze"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WORKFLOW */}
      <section className="border-b border-hairline bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="PROCESS"
            title="Disciplined Studio Workflow"
            description="Every project follows a clear four-step sequence from initial brief to final verified CAD deliverables."
          />

          <div className="mt-10 grid gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.workflowSteps.map((item) => (
              <div key={item.step} className="bg-surface p-6 lg:p-7">
                <span className="font-mono text-xs font-medium tracking-[0.18em] text-bronze">
                  STEP {item.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-medium text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FINAL CTA */}
      <section className="navy-grid bg-navy text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-16 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bronze">
              {siteConfig.availability}
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.02em] text-white">
              Ready to discuss your CAD drawing or 3D model?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/75">
              Share your sketch, redlined PDF, or specification for a clear project quote.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[46px] shrink-0 items-center gap-2 border border-bronze bg-bronze px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-bronze-hover"
          >
            <span>Discuss a Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
