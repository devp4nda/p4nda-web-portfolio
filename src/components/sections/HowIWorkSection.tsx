import { SectionHeader } from "@/components/ui/SectionHeader";
import { WORKING_PRINCIPLES } from "@/data/profile";

export function HowIWorkSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b py-14 sm:py-16"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeader
          id="process-heading"
          index="SEC. 04 — COLLABORATION & WORKFLOW"
          title="How I plan, verify, and ship"
          lead="Built for remote, output-driven engineering and async collaboration—reducing ambiguity before writing code."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WORKING_PRINCIPLES.map((step) => (
            <article
              key={step.number}
              className="border p-5"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <p
                className="mb-3 font-mono text-2xl font-semibold"
                style={{ color: "var(--accent-ink)" }}
              >
                {step.number}
              </p>
              <h3
                className="mb-2 text-base font-semibold"
                style={{ color: "var(--ink-primary)" }}
              >
                {step.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--ink-secondary)" }}
              >
                {step.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
