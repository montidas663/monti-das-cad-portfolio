import Link from "next/link";
import { Mail, ArrowUpRight, Globe, Code2 } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="navy-grid border-t border-white/10 bg-navy text-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center border border-bronze bg-bronze/20 font-mono text-[10px] font-medium text-white">
                MD
              </span>
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-white">
                {siteConfig.brandMark}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              {siteConfig.role} · {siteConfig.academicSummary}
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-bronze">
              {siteConfig.availability}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white/45">
              Studio
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white/45">
              Direct Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 text-white transition-colors hover:text-bronze"
                >
                  <Mail className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/70 transition-colors hover:text-white"
                >
                  <Globe className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/70 transition-colors hover:text-white"
                >
                  <Code2 className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>© 2026 {siteConfig.name} — Electrical CAD · Mechanical 2D · Mechanical 3D.</p>
          <p className="font-mono text-[11px] tracking-wider text-white/50">
            PRECISION · ENGINEERING · SIMPLICITY
          </p>
        </div>
      </div>
    </footer>
  );
}
