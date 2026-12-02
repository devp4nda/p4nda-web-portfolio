import Link from "next/link";
import { ArrowRight, Film, Lock } from "lucide-react";
import { CaseStudyArchitectureDiagram } from "@/components/diagrams/CaseStudyArchitectureDiagram";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { FLAGSHIP_PROJECTS } from "@/data/projects";

export function FlagshipWorkSection() {
  const [leadProject, ...secondaryProjects] = FLAGSHIP_PROJECTS;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b py-14 sm:py-20"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeader
          id="work-heading"
          index="SEC. 02 — SELECTED FLAGSHIPS"
          title="Five documented engineering plates"
          lead="Each flagship details the operational problem, architecture tradeoffs, and exact verification baseline while keeping private source repos and media protected."
        />

        {leadProject ? (
          <article
            className="plate-card mb-8 border p-6 sm:p-8"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-strong)",
            }}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="font-mono text-xs font-semibold tracking-[0.14em]"
                  style={{ color: "var(--accent-ink)" }}
                >
                  {leadProject.plate} · LEAD FLAGSHIP
                </span>
                <StatusBadge
                  kind={leadProject.statusKind}
                  label={leadProject.statusLabel}
                />
              </div>
              <span
                className="inline-flex items-center gap-1.5 font-mono text-xs"
                style={{ color: "var(--ink-muted)" }}
              >
                <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{leadProject.repoVisibility}</span>
              </span>
            </div>

            <div className="mb-6 grid gap-6 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <h3
                  className="mb-2 text-2xl font-semibold tracking-tight sm:text-3xl"
                  style={{ color: "var(--ink-primary)" }}
                >
                  {leadProject.title}
                </h3>
                <p
                  className="mb-4 text-sm font-medium"
                  style={{ color: "var(--accent-ink)" }}
                >
                  {leadProject.subtitle}
                </p>
                <p
                  className="mb-5 text-base leading-relaxed"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  {leadProject.summary}
                </p>

                <div
                  className="mb-4 border p-3.5 font-mono text-xs"
                  style={{
                    backgroundColor: "var(--bg-surface-alt)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--ink-primary)",
                  }}
                >
                  <span
                    className="mb-1 block text-[10px] tracking-wider uppercase"
                    style={{ color: "var(--status-verified-ink)" }}
                  >
                    Verified Baseline
                  </span>
                  {leadProject.verificationHighlight}
                </div>

                {leadProject.demoWalkthroughNote ? (
                  <div
                    className="flex items-start gap-2.5 border p-3.5 text-xs"
                    style={{
                      backgroundColor: "var(--bg-canvas)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--ink-secondary)",
                    }}
                  >
                    <Film
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: "var(--accent-ink)" }}
                      aria-hidden="true"
                    />
                    <div>
                      <span
                        className="font-mono font-semibold"
                        style={{ color: "var(--ink-primary)" }}
                      >
                        Demo Video Status (Private):{" "}
                      </span>
                      <span>{leadProject.demoWalkthroughNote}</span>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="lg:col-span-6">
                <CaseStudyArchitectureDiagram project={leadProject} compact />
              </div>
            </div>

            <div
              className="flex flex-col gap-4 border-t pt-5 sm:flex-row sm:items-center sm:justify-between"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <ul className="flex flex-wrap gap-2" aria-label="PhotoGrade technologies">
                {leadProject.stack.map((tech) => (
                  <li
                    key={tech}
                    className="border px-2.5 py-1 font-mono text-xs"
                    style={{
                      backgroundColor: "var(--bg-surface-alt)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--ink-secondary)",
                    }}
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <Link
                href={`/work/${leadProject.slug}`}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 px-5 py-2.5 text-sm font-semibold transition-colors"
                style={{
                  backgroundColor: "var(--accent-solid)",
                  color: "var(--accent-on-solid)",
                }}
              >
                <span>Read {leadProject.title} case study</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ) : null}

        <div className="grid gap-6 md:grid-cols-2">
          {secondaryProjects.map((project) => (
            <article
              key={project.slug}
              className="plate-card flex flex-col border p-6"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span
                  className="font-mono text-xs font-semibold tracking-[0.14em]"
                  style={{ color: "var(--accent-ink)" }}
                >
                  {project.plate}
                </span>
                <StatusBadge
                  kind={project.statusKind}
                  label={project.statusLabel}
                />
              </div>

              <h3
                className="mb-1 text-xl font-semibold tracking-tight"
                style={{ color: "var(--ink-primary)" }}
              >
                {project.title}
              </h3>
              <p
                className="mb-3 text-sm font-medium"
                style={{ color: "var(--ink-muted)" }}
              >
                {project.subtitle}
              </p>

              <p
                className="mb-4 text-sm leading-relaxed"
                style={{ color: "var(--ink-secondary)" }}
              >
                {project.summary}
              </p>

              <div
                className="mb-4 border p-3 font-mono text-xs"
                style={{
                  backgroundColor: "var(--bg-surface-alt)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--ink-primary)",
                }}
              >
                {project.verificationHighlight}
              </div>

              <p
                className="mb-4 flex items-center gap-1.5 font-mono text-[11px]"
                style={{ color: "var(--ink-muted)" }}
              >
                <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{project.repoVisibility}</span>
              </p>

              <ul
                className="mb-5 flex flex-wrap gap-1.5"
                aria-label={`${project.title} technologies`}
              >
                {project.stack.slice(0, 5).map((tech) => (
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

              <div
                className="mt-auto border-t pt-4"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold hover:underline"
                  style={{ color: "var(--accent-ink)" }}
                >
                  <span>Read {project.title} case study</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
