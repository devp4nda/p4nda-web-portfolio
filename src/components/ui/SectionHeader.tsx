interface SectionHeaderProps {
  id?: string;
  index: string;
  title: string;
  lead?: string;
}

export function SectionHeader({ id, index, title, lead }: SectionHeaderProps) {
  return (
    <div className="mb-10 border-b pb-6" style={{ borderColor: "var(--border-subtle)" }}>
      <p
        className="mb-2 font-mono text-xs font-medium tracking-[0.16em] uppercase"
        style={{ color: "var(--accent-ink)" }}
      >
        {index}
      </p>
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <h2
          id={id}
          className="text-2xl font-semibold tracking-tight md:text-3xl"
          style={{ color: "var(--ink-primary)" }}
        >
          {title}
        </h2>
        {lead ? (
          <p
            className="max-w-xl text-sm leading-relaxed md:text-right"
            style={{ color: "var(--ink-secondary)" }}
          >
            {lead}
          </p>
        ) : null}
      </div>
    </div>
  );
}
