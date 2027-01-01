interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`border-b border-hairline pb-6 ${className}`}>
      <p className="inline-flex items-center gap-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
        <span aria-hidden="true" className="h-[1px] w-5 bg-bronze" />
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
