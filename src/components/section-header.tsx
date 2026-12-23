type SectionHeaderProps = {
  label: string;
  count?: string;
};

export function SectionHeader({ label, count }: SectionHeaderProps) {
  return (
    <h2 className="t-section section-header sticky top-[var(--nav-h)] z-30 mb-5 flex items-baseline justify-between border-b border-foreground pt-3 pb-2">
      <span>
        <span className="text-muted-foreground">/ </span>
        {label}
      </span>
      {count && <span className="t-label text-muted-foreground">{count}</span>}
    </h2>
  );
}
