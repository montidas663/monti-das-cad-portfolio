import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { servicesData } from "@/data/services";
import { drawingsData } from "@/data/projects";
import { GearboxPlateSwitcher } from "@/components/GearboxPlateSwitcher";
import { ArchiveIndex } from "@/components/ArchiveIndex";

const romanServices = ["I", "II", "III"];

export default function HomePage() {
  const flagshipGearbox = drawingsData.find((p) => p.code === "M04")!;

  return (
    <div className="reveal">
      {/* PLATE I — PROLOGUE / HERO */}
      <section className="cad-grid relative border-b border-hairline bg-background">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
          {/* Tiny Monograph Header Rail */}
          <div className="mb-12 flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
            <span>
              <span className="text-bronze">PLATE I</span> — MONOGRAPH EDITION 2027
            </span>
            <span>KOLKATA, INDIA · 22.57° N</span>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Monumental Classic Serif Hero */}
            <div className="lg:col-span-6">
              <h1 className="font-display text-6xl font-normal leading-[0.98] tracking-[-0.02em] text-foreground sm:text-7xl lg:text-[5.25rem]">
                Precision,
                <br />
                <em className="italic text-bronze">Drawn.</em>
              </h1>

              <p className="mt-7 max-w-lg text-base leading-relaxed text-muted">
                {siteConfig.hero.description}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-7">
                <Link
                  href="/projects"
                  className="inline-flex min-h-[46px] items-center gap-2 border border-navy bg-navy px-7 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:border-bronze hover:bg-bronze"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="rule-link inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-foreground hover:text-bronze"
                >
                  <span>Discuss a Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-12 flex items-center gap-4 border-t border-hairline pt-6">
                <div className="h-11 w-11 shrink-0 overflow-hidden border border-hairline bg-surface p-0.5">
                  <Image
                    src="/images/monti-das-avatar.jpg"
                    alt="Portrait of Monti Das"
                    width={44}
                    height={44}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="font-mono text-[11px] leading-relaxed text-muted">
                  <p className="font-semibold tracking-[0.08em] text-foreground">
                    {siteConfig.name}
                  </p>
                  <p>{siteConfig.academicSummary}</p>
                </div>
              </div>
            </div>

            {/* Right: Museum-Matted Hero CAD Plate */}
            <div className="lg:col-span-6">
              <div className="relative border border-hairline bg-surface p-4 shadow-[0_24px_60px_rgba(18,28,40,0.07)] sm:p-6">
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
                  <span>FIG. 01 — M04</span>
                  <span className="text-bronze">AUTOCAD 2027 · 3DSOLID</span>
                </div>

                <Link
                  href={`/projects/${flagshipGearbox.slug}`}
                  className="block overflow-hidden border border-hairline bg-white"
                >
                  <Image
                    src={flagshipGearbox.sheets[0].previewImage}
                    alt="M04 — Industrial Helical Gearbox 3D Assembly"
                    width={1400}
                    height={990}
                    priority
                    className="h-auto w-full object-contain transition-transform duration-700 hover:scale-[1.02]"
                  />
                </Link>

                <div className="mt-3 flex items-center justify-between text-xs text-muted">
                  <span className="font-display italic">
                    Industrial Helical Gearbox 3D Assembly
                  </span>
                  <span className="font-mono text-[10px] tracking-wider">7.80 : 1</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUIET THREE-DISCIPLINE RAIL */}
      <section aria-label="Service index" className="border-b border-hairline bg-secondary/70">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid divide-y divide-hairline-strong/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {siteConfig.servicePillars.map((pillar, i) => (
              <Link
                key={pillar.num}
                href={pillar.href}
                className="group flex items-center justify-between px-4 py-5 transition-colors hover:bg-surface/60"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-display text-lg italic text-bronze">
                    {romanServices[i]}.
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground">
                    {pillar.label}
                  </span>
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-1 group-hover:text-bronze"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PLATE II — INTERACTIVE 3D GEARBOX PLATE SWITCHER */}
      <section className="border-b border-hairline bg-background py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <GearboxPlateSwitcher project={flagshipGearbox} />
        </div>
      </section>

      {/* PLATE III — INTERACTIVE ARCHIVE INDEX OF ALL 7 PROJECTS */}
      <section className="border-b border-hairline bg-secondary/45 py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
                PLATE III · ARCHIVE OF DRAWINGS
              </p>
              <h2 className="mt-3 font-display text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
                Seven Selected <em className="italic text-bronze">Works.</em>
              </h2>
            </div>
            <Link
              href="/projects"
              className="rule-link inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-navy"
            >
              <span>Full Gallery &amp; Filters</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <ArchiveIndex />
        </div>
      </section>

      {/* PLATE IV — THREE DISCIPLINES */}
      <section className="border-b border-hairline bg-background py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="mb-12 border-b border-hairline pb-6">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
              PLATE IV · CAPABILITIES
            </p>
            <h2 className="mt-3 font-display text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
              Three Disciplines. <em className="italic text-bronze">Nothing Unnecessary.</em>
            </h2>
          </div>

          <div className="grid gap-px border border-hairline bg-hairline md:grid-cols-3">
            {servicesData.map((service, idx) => (
              <div key={service.id} className="flex flex-col justify-between bg-surface p-8 lg:p-10">
                <div>
                  <span className="font-display text-5xl font-normal italic text-bronze/80">
                    {romanServices[idx]}
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-medium text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.summary}
                  </p>
                  <ul className="mt-6 space-y-2 border-t border-hairline pt-5 text-xs text-foreground">
                    {service.scopeItems.slice(0, 4).map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span aria-hidden="true" className="h-1 w-1 bg-bronze" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Link
                    href={`/services#${service.id}`}
                    className="rule-link inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-navy"
                  >
                    <span>View Scope</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLATE V — MONOGRAPH BACK COVER / COMMISSION */}
      <section className="navy-grid bg-navy text-white">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-6 lg:px-8 lg:py-28">
          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze">
                PLATE V · {siteConfig.availability}
              </p>
              <h2 className="mt-4 max-w-2xl font-display text-5xl font-normal leading-[1.04] tracking-tight text-white sm:text-6xl">
                Commission a <em className="italic text-bronze">precise</em> CAD drawing.
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/70">
                Available for paid freelance AutoCAD Electrical, AutoCAD Mechanical 2D, and
                AutoCAD Mechanical 3D modelling assignments.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center gap-2 border border-bronze bg-bronze px-7 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-bronze-hover"
              >
                <span>Discuss a Project</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-mono text-xs tracking-wider text-white/70 transition-colors hover:text-bronze"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
