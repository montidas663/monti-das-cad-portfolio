import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, FileCheck } from "lucide-react";
import { servicesData } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AutoCAD Electrical Design & Drafting, AutoCAD Mechanical 2D Drafting, and AutoCAD Mechanical 3D Modelling & Assembly Design.",
};

export default function ServicesPage() {
  return (
    <div className="reveal">
      <section className="cad-grid border-b border-hairline bg-background py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-bronze">
            SERVICES
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-medium tracking-[-0.025em] text-foreground sm:text-5xl">
            Three Specialised CAD Design &amp; Drafting Disciplines
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            I accept paid freelance projects exclusively in AutoCAD Electrical, AutoCAD
            Mechanical 2D, and AutoCAD Mechanical 3D modelling.
          </p>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-6xl space-y-12 px-5 sm:px-6 lg:px-8">
          {servicesData.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 border border-hairline bg-surface"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-hairline bg-secondary/60 px-6 py-5 sm:flex-row sm:items-center lg:px-8">
                <div>
                  <span className="font-mono text-xs font-medium tracking-[0.18em] text-bronze">
                    {service.code}
                  </span>
                  <h2 className="mt-1.5 font-display text-3xl font-medium text-foreground">
                    {service.title}
                  </h2>
                  <p className="mt-1 text-sm text-muted">{service.tagline}</p>
                </div>

                <Link
                  href={`/contact?category=${encodeURIComponent(service.enquiryCategory)}`}
                  className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 border border-navy bg-navy px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-bronze hover:bg-bronze"
                >
                  <span>Discuss a Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid gap-8 p-6 lg:grid-cols-12 lg:p-8">
                <div className="lg:col-span-5">
                  <div className="overflow-hidden border border-hairline bg-white">
                    <Image
                      src={service.visualImage}
                      alt={service.visualAlt}
                      width={1000}
                      height={707}
                      className="h-auto w-full object-contain"
                    />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {service.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.fileFormats.map((fmt) => (
                      <span
                        key={fmt}
                        className="inline-flex items-center gap-1 border border-hairline bg-background px-2.5 py-1 font-mono text-xs text-navy"
                      >
                        <FileCheck className="h-3 w-3 text-bronze" aria-hidden="true" />
                        {fmt}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
                  <div>
                    <h3 className="border-b border-hairline pb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                      Included Scope
                    </h3>
                    <ul className="mt-4 space-y-3 text-sm text-foreground">
                      {service.scopeItems.map((item) => (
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
                    <h3 className="border-b border-hairline pb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                      Deliverables
                    </h3>
                    <ul className="mt-4 space-y-3 text-sm text-muted">
                      {service.deliverables.map((item) => (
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
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
