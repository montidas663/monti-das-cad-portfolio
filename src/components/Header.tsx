"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
          onClick={() => setMobileOpen(false)}
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center border border-navy bg-navy font-mono text-[10px] font-medium tracking-tighter text-white transition-colors group-hover:border-bronze group-hover:bg-bronze"
          >
            MD
          </span>
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-foreground">
            {siteConfig.brandMark}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {siteConfig.nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-[13px] tracking-wide transition-colors ${
                  active
                    ? "font-medium text-navy"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-bronze"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center md:flex">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 border border-navy bg-navy px-4 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:border-bronze hover:bg-bronze"
          >
            <span>Discuss a Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center border border-hairline bg-surface text-foreground md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-hairline bg-background px-5 py-5 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col space-y-0.5">
            {siteConfig.nav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center justify-between border-b border-hairline px-1 text-sm ${
                    active ? "font-medium text-navy" : "text-muted hover:text-foreground"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="font-mono text-[10px] uppercase tracking-widest text-bronze">
                      Active
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
          <div className="mt-5">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 border border-navy bg-navy px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-white"
            >
              <span>Discuss a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
