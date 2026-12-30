import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { Mail, Globe, Code2, MapPin, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Available for paid CAD projects in AutoCAD Electrical, AutoCAD Mechanical 2D, and AutoCAD Mechanical 3D modelling.",
};

export default function ContactPage() {
  return (
    <div className="reveal">
      <section className="navy-grid border-b border-white/10 bg-navy py-16 text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-bronze">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-bronze" />
            {siteConfig.availability}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-medium tracking-[-0.025em] text-white sm:text-5xl">
            Discuss a Paid CAD Project
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75">
            Send your project scope across AutoCAD Electrical, AutoCAD Mechanical 2D, or
            AutoCAD Mechanical 3D modelling for a clear quote and delivery schedule.
          </p>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="border border-hairline bg-surface p-6 lg:p-7">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze">
                  DIRECT CONTACT
                </p>
                <div className="mt-4 flex items-center gap-4">
                  <div className="h-16 w-16 shrink-0 border border-hairline bg-background p-1">
                    <Image
                      src="/images/monti-das-avatar.jpg"
                      alt="Portrait of Monti Das"
                      width={64}
                      height={64}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-medium text-foreground">
                      {siteConfig.name}
                    </h2>
                    <p className="mt-0.5 text-xs text-muted">{siteConfig.role}</p>
                  </div>
                </div>

                <dl className="mt-6 space-y-4 border-t border-hairline pt-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        Location
                      </dt>
                      <dd className="text-foreground">{siteConfig.location}</dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 space-y-2.5 border-t border-hairline pt-5">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex min-h-[44px] w-full items-center justify-between border border-navy bg-navy px-4 py-2.5 text-xs font-medium tracking-wide text-white transition-colors hover:border-bronze hover:bg-bronze"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{siteConfig.email}</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] w-full items-center justify-between border border-hairline bg-background px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-navy hover:text-navy"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Globe className="h-3.5 w-3.5 text-navy" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] w-full items-center justify-between border border-hairline bg-background px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-navy hover:text-navy"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Code2 className="h-3.5 w-3.5 text-navy" aria-hidden="true" />
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="border border-hairline bg-surface p-8 text-sm text-muted">
                    Loading enquiry form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
