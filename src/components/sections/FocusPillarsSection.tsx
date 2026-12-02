import { SectionHeader } from "@/components/ui/SectionHeader";
import { FOCUS_PILLARS } from "@/data/profile";

export function FocusPillarsSection() {
  return (
    <section
      aria-labelledby="focus-heading"
      className="border-b py-14 sm:py-16"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeader
          id="focus-heading"
          index="SEC. 01 — ENGINEERING SCOPE"
          title="Three overlapping tracks I build across"
          lead="Combining hands-on CSIT teaching needs with local-first software architecture and auditable AI workflows."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {FOCUS_PILLARS.map((pillar) => (
            <article
              key={pillar.code}
              className="flex flex-col border p-6"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <p
                className="mb-2 font-mono text-xs font-medium tracking-wider"
                style={{ color: "var(--accent-ink)" }}
              >
                {pillar.code}
              </p>
              <h3
                className="mb-3 text-lg font-semibold"
                style={{ color: "var(--ink-primary)" }}
              >
                {pillar.title}
              </h3>
              <p
                className="mb-5 text-sm leading-relaxed"
                style={{ color: "var(--ink-secondary)" }}
              >
                {pillar.summary}
              </p>
              <ul
                className="mt-auto space-y-2 border-t pt-4 text-xs"
                style={{
                  borderColor: "var(--border-subtle)",
                  color: "var(--ink-secondary)",
                }}
              >
                {pillar.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      className="font-mono"
                      style={{ color: "var(--accent-ink)" }}
                      aria-hidden="true"
                    >
                      +
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
