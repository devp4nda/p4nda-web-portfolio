import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Film,
  Lock,
  ShieldAlert,
} from "lucide-react";
import { CaseStudyArchitectureDiagram } from "@/components/diagrams/CaseStudyArchitectureDiagram";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { PORTFOLIO_IDENTITY } from "@/data/profile";
import { FLAGSHIP_PROJECTS, getFlagshipBySlug } from "@/data/projects";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return FLAGSHIP_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getFlagshipBySlug(slug);

  if (!project) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: `${project.title} (${project.plate})`,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${project.plate} | ${PORTFOLIO_IDENTITY.brand}`,
      description: project.summary,
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getFlagshipBySlug(slug);

  if (!project) {
    notFound();
  }

  const index = FLAGSHIP_PROJECTS.findIndex((item) => item.slug === project.slug);
  const prevProject =
    index > 0 ? FLAGSHIP_PROJECTS[index - 1] : null;
  const nextProject =
    index >= 0 && index < FLAGSHIP_PROJECTS.length - 1
      ? FLAGSHIP_PROJECTS[index + 1]
      : null;

  return (
    <main id="main-content" tabIndex={-1} className="pb-20">
      {/* Header Band */}
      <header
        className="blueprint-grid border-b py-10 sm:py-14"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
          <Link
            href="/#work"
            className="mb-6 inline-flex min-h-[44px] items-center gap-2 font-mono text-xs font-medium hover:underline"
            style={{ color: "var(--accent-ink)" }}
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to all flagship plates</span>
          </Link>

          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span
              className="font-mono text-xs font-semibold tracking-[0.14em]"
              style={{ color: "var(--accent-ink)" }}
            >
              {project.plate}
            </span>
            <StatusBadge kind={project.statusKind} label={project.statusLabel} />
            <span
              className="inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-xs"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--ink-muted)",
              }}
            >
              <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{project.repoVisibility}</span>
            </span>
          </div>

          <h1
            className="mb-3 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ink-primary)", lineHeight: 1.12 }}
          >
            {project.title}
          </h1>

          <p
            className="mb-5 text-lg font-medium"
            style={{ color: "var(--accent-ink)" }}
          >
            {project.subtitle}
          </p>

          <p
            className="max-w-3xl text-base leading-relaxed"
            style={{ color: "var(--ink-secondary)" }}
          >
            {project.summary}
          </p>
        </div>
      </header>

      <div className="mx-auto mt-10 w-full max-w-5xl space-y-12 px-4 sm:px-6">
        {/* Schematic Figure */}
        <CaseStudyArchitectureDiagram project={project} />

        {/* PhotoGrade Private Demo Walkthrough Callout */}
        {project.demoWalkthroughNote ? (
          <section
            aria-labelledby="demo-status-heading"
            className="border p-6"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--accent-ink)",
            }}
          >
            <h2
              id="demo-status-heading"
              className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider uppercase"
              style={{ color: "var(--accent-ink)" }}
            >
              <Film className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Quick-Start Demo Walkthrough (Private — Available on Request)</span>
            </h2>
            <p
              className="mb-4 text-sm leading-relaxed"
              style={{ color: "var(--ink-secondary)" }}
            >
              {project.demoWalkthroughNote}
            </p>
            <Link
              href="/#contact"
              className="inline-flex min-h-[44px] items-center gap-2 border px-4 py-2 text-sm font-medium transition-colors"
              style={{
                borderColor: "var(--border-strong)",
                color: "var(--ink-primary)",
              }}
            >
              <span>Request private walkthrough via {PORTFOLIO_IDENTITY.email}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </section>
        ) : null}

        {/* Problem & System Summary */}
        <div className="grid gap-6 md:grid-cols-2">
          <section
            aria-labelledby="problem-heading"
            className="border p-6"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <h2
              id="problem-heading"
              className="mb-3 font-mono text-xs font-semibold tracking-[0.14em] uppercase"
              style={{ color: "var(--accent-ink)" }}
            >
              01 · Problem & Operational Context
            </h2>
            <p
              className="text-sm leading-relaxed sm:text-base"
              style={{ color: "var(--ink-secondary)" }}
            >
              {project.problem}
            </p>
          </section>

          <section
            aria-labelledby="architecture-heading"
            className="border p-6"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <h2
              id="architecture-heading"
              className="mb-3 font-mono text-xs font-semibold tracking-[0.14em] uppercase"
              style={{ color: "var(--accent-ink)" }}
            >
              02 · Architectural Direction
            </h2>
            <p
              className="text-sm leading-relaxed sm:text-base"
              style={{ color: "var(--ink-secondary)" }}
            >
              {project.architectureSummary}
            </p>
          </section>
        </div>

        {/* Detailed 4-Stage Pipeline */}
        <section aria-labelledby="pipeline-heading">
          <h2
            id="pipeline-heading"
            className="mb-5 font-mono text-xs font-semibold tracking-[0.14em] uppercase"
            style={{ color: "var(--accent-ink)" }}
          >
            03 · End-to-End Execution Pipeline
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {project.architectureFlow.map((stage) => (
              <div
                key={stage.stage}
                className="border p-5"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <h3
                  className="mb-2 font-mono text-sm font-semibold"
                  style={{ color: "var(--ink-primary)" }}
                >
                  {stage.stage}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Engineering Tradeoffs */}
        <section
          aria-labelledby="decisions-heading"
          className="border p-6"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <h2
            id="decisions-heading"
            className="mb-4 font-mono text-xs font-semibold tracking-[0.14em] uppercase"
            style={{ color: "var(--accent-ink)" }}
          >
            04 · Key Design & Engineering Tradeoffs
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed sm:text-base">
            {project.keyDecisions.map((decision) => (
              <li
                key={decision}
                className="flex items-start gap-3"
                style={{ color: "var(--ink-secondary)" }}
              >
                <span
                  className="font-mono font-bold"
                  style={{ color: "var(--accent-ink)" }}
                  aria-hidden="true"
                >
                  /
                </span>
                <span>{decision}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Verification Ledger & Honest Boundaries */}
        <section aria-labelledby="verification-heading">
          <h2
            id="verification-heading"
            className="mb-5 font-mono text-xs font-semibold tracking-[0.14em] uppercase"
            style={{ color: "var(--accent-ink)" }}
          >
            05 · Verification Ledger & Explicit Boundaries
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div
              className="border p-6"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--status-verified-border)",
              }}
            >
              <h3
                className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider uppercase"
                style={{ color: "var(--status-verified-ink)" }}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Verified Baseline</span>
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed">
                {project.verifiedEvidence.map((item) => (
                  <li key={item} style={{ color: "var(--ink-secondary)" }}>
                    • {item}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="border p-6"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--status-thesis-border)",
              }}
            >
              <h3
                className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider uppercase"
                style={{ color: "var(--status-thesis-ink)" }}
              >
                <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Honest Scope & Pending Items</span>
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed">
                {project.honestBoundaries.map((item) => (
                  <li key={item} style={{ color: "var(--ink-secondary)" }}>
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Stack */}
        <section aria-labelledby="stack-heading">
          <h2
            id="stack-heading"
            className="mb-3 font-mono text-xs font-semibold tracking-[0.14em] uppercase"
            style={{ color: "var(--accent-ink)" }}
          >
            06 · Stack & Tooling
          </h2>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="border px-3 py-1.5 font-mono text-xs"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--ink-primary)",
                }}
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        {/* Previous / Next Plate Navigation */}
        <nav
          aria-label="Flagship case study pagination"
          className="grid gap-4 border-t pt-8 sm:grid-cols-2"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          {prevProject ? (
            <Link
              href={`/work/${prevProject.slug}`}
              className="flex min-h-[64px] flex-col justify-center border p-4 transition-colors hover:underline"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <span
                className="mb-1 flex items-center gap-1.5 font-mono text-xs"
                style={{ color: "var(--ink-muted)" }}
              >
                <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Previous · {prevProject.plate}</span>
              </span>
              <span
                className="text-sm font-semibold"
                style={{ color: "var(--ink-primary)" }}
              >
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/work/${nextProject.slug}`}
              className="flex min-h-[64px] flex-col justify-center border p-4 text-left transition-colors hover:underline sm:text-right"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <span
                className="mb-1 flex items-center gap-1.5 font-mono text-xs sm:justify-end"
                style={{ color: "var(--ink-muted)" }}
              >
                <span>Next · {nextProject.plate}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </span>
              <span
                className="text-sm font-semibold"
                style={{ color: "var(--ink-primary)" }}
              >
                {nextProject.title}
              </span>
            </Link>
          ) : null}
        </nav>
      </div>
    </main>
  );
}
