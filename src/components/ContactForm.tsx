"use client";

import { useState, useEffect, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, Copy, Check, Info } from "lucide-react";
import { siteConfig } from "@/data/site";
import { servicesData } from "@/data/services";

export function ContactForm() {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category") ?? "";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState(
    urlCategory || servicesData[0].enquiryCategory
  );
  const [deliverables, setDeliverables] = useState("");
  const [budget, setBudget] = useState("₹2,500 – ₹6,000 / $50 – $150");
  const [description, setDescription] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (urlCategory) setCategory(urlCategory);
  }, [urlCategory]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `[Paid CAD Project Enquiry] ${category} — ${name || "Client"}`
    );
    const bodyLines = [
      `Name: ${name}`,
      `Reply-To Email: ${email}`,
      `Project Category: ${category}`,
      `Expected Deliverables: ${deliverables || "To be confirmed"}`,
      `Budget Range: ${budget}`,
      "",
      "Project Description:",
      description,
      "",
      "---",
      "Please attach any reference sketches, redlined PDFs, or existing DWG files directly before sending.",
    ];

    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${encodeURIComponent(
      bodyLines.join("\n")
    )}`;
    setStatusMessage(
      "Your email client has been opened with a pre-filled project brief. Attach any sketches or reference PDFs before sending."
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setStatusMessage(`Direct email: ${siteConfig.email}`);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-hairline bg-surface p-6 lg:p-8"
    >
      <div className="border-b border-hairline pb-4">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-bronze">
          PAID PROJECT ENQUIRY
        </p>
        <h2 className="mt-1 font-display text-2xl font-medium text-foreground">
          Submit a CAD Project Brief
        </h2>
      </div>

      <div className="mt-5 flex items-start gap-2.5 border border-hairline bg-background p-3.5 text-xs leading-relaxed text-muted">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
        <span>
          This static portfolio has no backend form server. Submitting composes a
          pre-filled email to{" "}
          <strong className="font-medium text-foreground">{siteConfig.email}</strong> in
          your default mail app, where you can also attach sketches, redlines, or DWG
          references.
        </span>
      </div>

      <div className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted"
            >
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="mt-2 w-full border border-hairline bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-navy focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="mt-2 w-full border border-hairline bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-navy focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-category"
              className="block font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted"
            >
              Project Category
            </label>
            <select
              id="contact-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-2 w-full border border-hairline bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-navy focus:outline-none"
            >
              <option value="AutoCAD Electrical">AutoCAD Electrical</option>
              <option value="AutoCAD Mechanical 2D">AutoCAD Mechanical 2D</option>
              <option value="AutoCAD Mechanical 3D">AutoCAD Mechanical 3D</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-budget"
              className="block font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted"
            >
              Budget Range
            </label>
            <select
              id="contact-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="mt-2 w-full border border-hairline bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-navy focus:outline-none"
            >
              <option value="₹1,000 – ₹2,500 / $25 – $50">
                ₹1,000 – ₹2,500 / $25 – $50
              </option>
              <option value="₹2,500 – ₹6,000 / $50 – $150">
                ₹2,500 – ₹6,000 / $50 – $150
              </option>
              <option value="₹6,000 – ₹15,000 / $150 – $350">
                ₹6,000 – ₹15,000 / $150 – $350
              </option>
              <option value="₹15,000+ / $350+">₹15,000+ / $350+</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-deliverables"
            className="block font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted"
          >
            Expected Deliverables
          </label>
          <input
            id="contact-deliverables"
            type="text"
            value={deliverables}
            onChange={(e) => setDeliverables(e.target.value)}
            placeholder="e.g. DWG + A3 PDF schematic, 3D assembly + exploded renders"
            className="mt-2 w-full border border-hairline bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-navy focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-description"
            className="block font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted"
          >
            Project Description
          </label>
          <textarea
            id="contact-description"
            required
            rows={5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Outline your drawing scope, sheet count, source inputs, standards, and deadline."
            className="mt-2 w-full border border-hairline bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-navy focus:outline-none"
          />
        </div>
      </div>

      {statusMessage && (
        <p
          role="status"
          className="mt-4 border border-bronze/40 bg-bronze/10 px-3.5 py-2.5 text-xs text-foreground"
        >
          {statusMessage}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-hairline pt-6">
        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center gap-2 border border-navy bg-navy px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-bronze hover:bg-bronze"
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Open Pre-Filled Email</span>
        </button>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex min-h-[44px] items-center gap-2 border border-hairline bg-background px-4 py-3 font-mono text-xs text-foreground transition-colors hover:border-navy hover:text-navy"
        >
          {copiedEmail ? (
            <>
              <Check className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
              <span>Copied {siteConfig.email}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy Email Address</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
