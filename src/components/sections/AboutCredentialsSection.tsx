import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  CREDENTIALS,
  STACK_CALIBRATION_NOTE,
  STACK_GROUPS,
  TIMELINE_ENTRIES,
} from "@/data/profile";

export function AboutCredentialsSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b py-14 sm:py-16"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeader
          id="about-heading"
          index="SEC. 05 — BACKGROUND, CREDENTIALS & STACK"
          title="Teaching, graduate study, and calibrated tooling"
          lead="Grounded CS fundamentals paired with hands-on software delivery and formal database/public-service credentials."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Timeline Column */}
          <div className="lg:col-span-7">
            <h3
              className="mb-4 font-mono text-xs font-semibold tracking-[0.14em] uppercase"
              style={{ color: "var(--accent-ink)" }}
            >
              Experience & Education
            </h3>
            <ol
              className="space-y-4 border-l pl-5"
              style={{ borderColor: "var(--border-strong)" }}
            >
              {TIMELINE_ENTRIES.map((entry) => (
                <li
                  key={`${entry.period}-${entry.title}`}
                  className="border p-5"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  <p
                    className="mb-1 font-mono text-xs font-semibold"
                    style={{ color: "var(--accent-ink)" }}
                  >
                    {entry.period}
                  </p>
                  <h4
                    className="text-base font-semibold"
                    style={{ color: "var(--ink-primary)" }}
                  >
                    {entry.title}
                  </h4>
                  <p
                    className="mb-2 text-xs font-medium"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {entry.organization}
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    {entry.summary}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Credentials & Calibrated Stack Column */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <h3
                className="mb-4 font-mono text-xs font-semibold tracking-[0.14em] uppercase"
                style={{ color: "var(--accent-ink)" }}
              >
                Verified Credentials
              </h3>
              <div className="space-y-4">
                {CREDENTIALS.map((cred) => (
                  <article
                    key={cred.title}
                    className="border p-5"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <p
                      className="mb-1.5 font-mono text-[11px] font-semibold"
                      style={{ color: "var(--status-verified-ink)" }}
                    >
                      {cred.badge}
                    </p>
                    <h4
                      className="mb-1 text-base font-semibold"
                      style={{ color: "var(--ink-primary)" }}
                    >
                      {cred.title}
                    </h4>
                    <p
                      className="mb-2 font-mono text-xs"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      {cred.issuer} · {cred.issued}
                    </p>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      {cred.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h3
                className="mb-4 font-mono text-xs font-semibold tracking-[0.14em] uppercase"
                style={{ color: "var(--accent-ink)" }}
              >
                Calibrated Tech Stack
              </h3>
              <div
                className="space-y-5 border p-5"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                {STACK_GROUPS.map((group) => (
                  <div key={group.tier}>
                    <h4
                      className="mb-2 font-mono text-xs font-medium"
                      style={{ color: "var(--ink-primary)" }}
                    >
                      {group.tier}
                    </h4>
                    <ul className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="border px-2.5 py-1 font-mono text-[11px]"
                          style={{
                            backgroundColor: "var(--bg-canvas)",
                            borderColor: "var(--border-subtle)",
                            color: "var(--ink-secondary)",
                          }}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <p
                  className="border-t pt-3 text-xs leading-relaxed"
                  style={{
                    borderColor: "var(--border-subtle)",
                    color: "var(--ink-muted)",
                  }}
                >
                  {STACK_CALIBRATION_NOTE}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
