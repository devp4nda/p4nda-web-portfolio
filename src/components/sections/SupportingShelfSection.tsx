import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SUPPORTING_BUILDS } from "@/data/projects";

export function SupportingShelfSection() {
  return (
    <section
      id="more-builds"
      aria-labelledby="supporting-heading"
      className="border-b py-14 sm:py-16"
      style={{
        backgroundColor: "var(--bg-surface-alt)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeader
          id="supporting-heading"
          index="SEC. 03 — SUPPORTING BUILDS & TEACHING ARTIFACTS"
          title="Additional prototypes, utilities, and CSIT suites"
          lead="Supporting software, Google Workspace automations, and instructional materials developed alongside the five flagships."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SUPPORTING_BUILDS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col border p-5"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <StatusBadge kind={item.statusKind} label={item.statusLabel} />
              </div>

              <h3
                className="mb-1 text-lg font-semibold"
                style={{ color: "var(--ink-primary)" }}
              >
                {item.title}
              </h3>
              <p
                className="mb-3 font-mono text-[11px]"
                style={{ color: "var(--ink-muted)" }}
              >
                {item.repoNote}
              </p>
              <p
                className="mb-4 text-sm leading-relaxed"
                style={{ color: "var(--ink-secondary)" }}
              >
                {item.summary}
              </p>

              <p
                className="mb-4 border-l-2 pl-3 font-mono text-xs"
                style={{
                  borderColor: "var(--accent-ink)",
                  color: "var(--ink-primary)",
                }}
              >
                {item.verification}
              </p>

              <ul
                className="mt-auto flex flex-wrap gap-1.5 border-t pt-3"
                style={{ borderColor: "var(--border-subtle)" }}
                aria-label={`${item.title} tools`}
              >
                {item.stack.map((tech) => (
                  <li
                    key={tech}
                    className="border px-2 py-0.5 font-mono text-[11px]"
                    style={{
                      backgroundColor: "var(--bg-canvas)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--ink-secondary)",
                    }}
                  >
                    {tech}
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
