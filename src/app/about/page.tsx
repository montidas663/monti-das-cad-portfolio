import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { aboutData } from "@/data/about";
import { siteConfig } from "@/data/site";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "About",
  description:
    "Monti Das — CAD Design & Drafting Engineer, B.E. Electrical Engineering, Jadavpur University, Kolkata, India.",
};

export default function AboutPage() {
  return (
    <div className="reveal">
      <section className="cad-grid border-b border-hairline bg-background py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-bronze">
            ABOUT
          </p>
          <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="h-24 w-24 shrink-0 border border-hairline bg-surface p-1.5 sm:h-28 sm:w-28">
              <Image
                src="/images/monti-das-avatar.jpg"
                alt="Portrait of Monti Das"
                width={112}
                height={112}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div>
              <h1 className="font-display text-4xl font-medium tracking-[-0.025em] text-foreground sm:text-5xl">
                {siteConfig.name}
              </h1>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-navy">
                {siteConfig.role}
              </p>
              <p className="mt-1 text-sm text-muted">
                {aboutData.education.degree} · {aboutData.education.institution}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-background py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 text-base leading-relaxed text-foreground lg:col-span-8">
              {aboutData.introduction.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <aside className="border border-hairline bg-surface p-6 lg:col-span-4">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze">
                STUDIO PROFILE
              </p>
              <dl className="mt-4 space-y-3.5 text-sm">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    Designation
                  </dt>
                  <dd className="mt-0.5 font-medium text-foreground">
                    {siteConfig.role}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    Education
                  </dt>
                  <dd className="mt-0.5 text-muted">
                    {aboutData.education.degree}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    Institution
                  </dt>
                  <dd className="mt-0.5 text-muted">
                    {aboutData.education.institution}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    Status
                  </dt>
                  <dd className="mt-0.5 font-mono text-xs text-bronze">
                    {siteConfig.availability}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-secondary/50 py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="SPECIALISATIONS"
            title="Three Core CAD Disciplines"
          />

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {aboutData.specializations.map((spec) => (
              <div key={spec.title} className="border border-hairline bg-surface p-7">
                <h3 className="font-display text-xl font-medium text-foreground">
                  {spec.title}
                </h3>
                <ul className="mt-5 space-y-2.5 text-sm text-muted">
                  {spec.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="APPROACH" title="Studio Principles" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {aboutData.principles.map((item) => (
              <div key={item.title} className="border border-hairline bg-surface p-6">
                <h3 className="font-display text-lg font-medium text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-8">
            <p className="text-sm text-muted">{siteConfig.availability}</p>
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
